#!/usr/bin/env node
// Contract for the Final Human Gate register (owner amendment 2026-12-16).
import fs from 'node:fs';
const r = JSON.parse(fs.readFileSync('data/final-human-gate.json', 'utf8'));
const fail = m => { console.error(`FINAL_HUMAN_GATE: ${m}`); process.exit(1); };
if (r.schema_version !== 'kda.final-human-gate.v1') fail('unexpected schema_version');
const ids = new Set();
for (const e of r.entries || []) {
  for (const k of ['id', 'session', 'decision', 'default_applied', 'if_reversed', 'status', 'raised']) if (!e[k]) fail(`${e.id || '?'} missing ${k}`);
  if (!Array.isArray(e.tickets) || !e.tickets.length) fail(`${e.id} needs tickets`);
  if (ids.has(e.id)) fail(`duplicate ${e.id}`); ids.add(e.id);
  if (!['pending', 'accepted', 'reversed', 'escalated'].includes(e.status)) fail(`${e.id} invalid status ${e.status}`);
  if (e.status !== 'pending' && !(e.resolved_by && e.resolved_at)) fail(`${e.id} resolved without resolved_by and resolved_at`);
}
const md = fs.readFileSync('docs/production/FINAL-HUMAN-GATE.md', 'utf8');
for (const id of ids) if (!md.includes(`| ${id} |`)) fail(`${id} missing from docs/production/FINAL-HUMAN-GATE.md`);
console.log(`FINAL_HUMAN_GATE_OK entries=${ids.size} pending=${r.entries.filter(e => e.status === 'pending').length}`);
