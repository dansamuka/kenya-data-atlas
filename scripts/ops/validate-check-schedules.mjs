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
console.log('KDA_SCHEDULE_CHECK_CONTRACT_OK');
