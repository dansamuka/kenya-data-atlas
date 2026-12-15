// Execute every existing top-level npm test constituent, even after failure.
// This is diagnostic orchestration, not a replacement or relaxation of validators.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const command = pkg.scripts.test;
const parts = command.split(' && ');
const names = parts.map(part => {
  const match = /^npm run ([a-zA-Z0-9:_-]+)$/.exec(part);
  if (!match || !Object.hasOwn(pkg.scripts, match[1])) {
    throw new Error('Unrecognised test constituent: ' + part);
  }
  return match[1];
});
if (!names.length || new Set(names).size !== names.length) throw new Error('Empty or duplicate test suite');
const rows = [];
for (const name of names) {
  const start = performance.now();
  console.log('\n=== npm run ' + name + ' ===');
  const result = spawnSync('npm', ['run', name], { stdio: 'inherit', shell: process.platform === 'win32' });
  rows.push({ command: 'npm run ' + name, exit_code: result.status, signal: result.signal,
    error: result.error?.message ?? null, duration_ms: Math.round(performance.now() - start),
    status: result.status === 0 && !result.error ? 'PASS' : 'FAIL' });
}
mkdirSync('artifacts/ci', { recursive: true });
writeFileSync('artifacts/ci/validator-results.json', JSON.stringify({ revision: process.env.GITHUB_SHA ?? null, results: rows }, null, 2) + '\n');
const failed = rows.filter(row => row.status !== 'PASS');
console.log('KDA_ALL_VALIDATORS total=' + rows.length + ' failed=' + failed.length);
for (const row of failed) console.error(row.command + ' failed: ' + row.exit_code + ' ' + (row.signal ?? '') + ' ' + (row.error ?? ''));
if (failed.length) process.exitCode = 1;
