#!/usr/bin/env node
// S04 P59-08 / R-14: prove scheduled workflows actually run, and say so loudly when they do not.
//
// For every workflow under .github/workflows that declares `schedule:`, reads its state and its most
// recent completed scheduled run from the GitHub API and raises an alert when the workflow is disabled, has no
// scheduled run on record, is overdue for its cadence, or its latest scheduled run failed.
// Runs inside kda-status, which also fires on every push to main, so a schedule that has silently
// stopped is still caught.
//
// Usage: node scripts/ops/check-schedules.mjs [--json out.json] [--now ISO]
// Env:   GITHUB_TOKEN, GITHUB_REPOSITORY (owner/repo)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = name => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
const now = arg('--now') ? new Date(arg('--now')) : new Date();
const HOUR = 3600e3, DAY = 24 * HOUR;

// Longest gap the cron expression allows between runs (coarse but conservative).
export function cadenceMs(cron) {
  const [, , dom, mon, dow] = cron.trim().split(/\s+/);
  if (mon !== '*') {
    const months = mon.split(',').map(Number).filter(Number.isFinite).sort((a, b) => a - b);
    if (months.length <= 1) return 366 * DAY;
    const gaps = months.map((m, i) => ((months[(i + 1) % months.length] - m + 12) % 12) || 12);
    return Math.max(...gaps) * 31 * DAY;
  }
  if (dom !== '*') return 31 * DAY;
  if (dow !== '*') return 7 * DAY;
  return DAY;
}
// Allowed delay before an overdue alert: one and a half cadences plus 12 hours for GitHub queueing.
export const overdueAfterMs = cron => cadenceMs(cron) * 1.5 + 12 * HOUR;

export function scheduledWorkflows(dir = path.join(root, '.github/workflows')) {
  return fs.readdirSync(dir).filter(f => /\.ya?ml$/.test(f)).flatMap(file => {
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    if (!/^\s*schedule:\s*$/m.test(text)) return [];
    const crons = [...text.matchAll(/^\s*-\s*cron:\s*['"]([^'"]+)['"]/gm)].map(m => m[1]);
    return crons.length ? [{ file, crons }] : [];
  });
}

export function assess(wf, state, lastRun, at = now) {
  const problems = [];
  if (state !== 'active') problems.push(`workflow state is ${state || 'unknown'} (schedules do not fire)`);
  const limit = Math.min(...wf.crons.map(overdueAfterMs));
  if (!lastRun) problems.push('no scheduled run on record');
  else {
    const age = at - new Date(lastRun.created_at);
    if (!Number.isFinite(age) || age < 0) problems.push('invalid scheduled run timestamp');
    if (age > limit) problems.push(`last scheduled run ${lastRun.created_at.slice(0, 10)} is ${Math.round(age / DAY)} days old (allowed ${Math.round(limit / DAY * 10) / 10})`);
    if (lastRun.conclusion !== 'success') problems.push(`last scheduled run ${lastRun.created_at.slice(0, 10)} ended ${lastRun.conclusion}`);
  }
  return problems;
}

async function api(p) {
  const res = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}${p}`, {
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' }
  });
  if (!res.ok) throw new Error(`GitHub API ${p} → ${res.status}`);
  return res.json();
}

async function main() {
  if (!process.env.GITHUB_TOKEN || !process.env.GITHUB_REPOSITORY) throw new Error('GITHUB_TOKEN and GITHUB_REPOSITORY are required');
  const results = [];
  for (const wf of scheduledWorkflows()) {
    const meta = await api(`/actions/workflows/${wf.file}`);
    const runs = await api(`/actions/workflows/${wf.file}/runs?event=schedule&status=completed&per_page=1`);
    const last = runs.workflow_runs?.[0] || null;
    const problems = assess(wf, meta.state, last);
    results.push({ workflow: wf.file, name: meta.name, crons: wf.crons, state: meta.state, last_scheduled_run: last ? { created_at: last.created_at, conclusion: last.conclusion, url: last.html_url } : null, problems });
  }
  const alerts = results.filter(r => r.problems.length);
  const out = { checked_at: now.toISOString(), checked: results.length, alerts: alerts.length, results };
  if (arg('--json')) fs.writeFileSync(arg('--json'), JSON.stringify(out, null, 2));
  for (const r of results) console.log(`${r.problems.length ? 'ALERT' : 'OK   '} ${r.workflow} [${r.state}] ${r.problems.join('; ')}`);
  console.log(`KDA_SCHEDULE_CHECK checked=${results.length} alerts=${alerts.length}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error(e.message || e); process.exit(1); });
