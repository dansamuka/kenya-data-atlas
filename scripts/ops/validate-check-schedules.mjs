#!/usr/bin/env node
// Offline contract for scripts/ops/check-schedules.mjs (no network).
import assert from 'node:assert/strict';
import { cadenceMs, overdueAfterMs, scheduledWorkflows, assess } from './check-schedules.mjs';

const DAY = 864e5;
assert.equal(cadenceMs('17 4 * * *'), DAY, 'daily cadence');
assert.equal(cadenceMs('0 6 * * 1'), 7 * DAY, 'weekly cadence');
assert.equal(cadenceMs('15 6 1 1,4,7,10 *'), 93 * DAY, 'quarterly cadence');
assert.equal(overdueAfterMs('17 4 * * *'), 1.5 * DAY + 12 * 36e5, 'daily overdue window is 48 h');

const found = scheduledWorkflows().map(w => w.file);
for (const f of ['kda-status.yml', 'worldbank-national-integration.yml']) assert.ok(found.includes(f), `${f} must be discovered`);

const daily = { file: 'x.yml', crons: ['17 4 * * *'] }, at = new Date('2026-12-16T12:00:00Z');
assert.deepEqual(assess(daily, 'active', { created_at: '2026-12-16T04:20:00Z', conclusion: 'success' }, at), [], 'fresh run is healthy');
assert.match(assess(daily, 'active', { created_at: '2026-11-27T04:20:00Z', conclusion: 'success' }, at)[0], /19 days old/, 'stale schedule alerts');
assert.match(assess(daily, 'disabled_inactivity', { created_at: '2026-12-16T04:20:00Z', conclusion: 'success' }, at)[0], /disabled_inactivity/, 'disabled schedule alerts');
assert.match(assess(daily, 'active', null, at)[0], /no scheduled run/, 'missing run alerts');
assert.match(assess(daily, 'active', { created_at: '2026-12-16T04:20:00Z', conclusion: 'failure' }, at)[0], /ended failure/, 'failed run alerts');
for (const conclusion of ['skipped', 'neutral', 'cancelled', null]) {
  assert.equal(assess(daily, 'active', { created_at: '2026-12-16T04:20:00Z', conclusion }, at).length, 1, 'only success proves a refresh');
}
assert.match(assess(daily, 'active', { created_at: 'invalid', conclusion: 'success' }, at)[0], /invalid/);
const quarterly = { file: 'wdi.yml', crons: ['15 6 1 1,4,7,10 *'] };
const october = { created_at: '2026-10-01T06:15:00Z', conclusion: 'failure' };
assert.match(assess(quarterly, 'active', october, at)[0], /ended failure/);
assert.deepEqual(assess(quarterly, 'active', { ...october, conclusion: 'success' }, at), []);
// The daily monitor can see its own in-progress run. It must not displace a failure.
const { spawnSync } = await import('node:child_process');
const mock = `globalThis.fetch = async url => {
  const u = new URL(url);
  if (!u.pathname.endsWith('/runs')) return Response.json({ state: 'active' });
  if (u.searchParams.get('event') !== 'schedule' || u.searchParams.get('status') !== 'completed')
    throw new Error('Expected completed scheduled runs only');
  return Response.json({ workflow_runs: [{ created_at: '2026-12-16T04:20:00Z', conclusion: 'failure' }] });
};`;
const { fileURLToPath } = await import('node:url');
const probe = spawnSync(process.execPath, [
  '--import', 'data:text/javascript,' + encodeURIComponent(mock),
  fileURLToPath(new URL('./check-schedules.mjs', import.meta.url)), '--now', at.toISOString()
], { encoding: 'utf8', env: { GITHUB_REPOSITORY: 'fixture/atlas', GITHUB_TOKEN: 'fixture' } });
assert.equal(probe.status, 0, probe.stderr);
assert.match(probe.stdout, /ALERT kda-status\.yml .*ended failure/);
console.log('KDA_SCHEDULE_CHECK_CONTRACT_OK');
