// Offline refresh of the P38 workflow inventory, run by `npm run build:data`.
// Keeps every existing entry exactly as recorded (P38 classified the historical files before
// P39 archived them, so re-classifying live files would rewrite that evidence). Only files
// that were added or removed since the snapshot change. New historical_one_off workflows are
// reconciled into the P39 archival report as retained/not archived, never archived.
// Writes nothing when the inventory is already complete, so rebuilds stay byte-stable.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { classifyWorkflow } from './workflow-classifier.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const workflowDir = path.join(root, '.github/workflows');
const inventoryPath = path.join(root, 'data/p38/workflow-inventory.json');
const archivalPath = path.join(root, 'data/p39/workflow-archival-report.json');

const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));
const liveFiles = fs.readdirSync(workflowDir).filter(f => f.endsWith('.yml') || f.endsWith('.yaml'));
const live = new Set(liveFiles);
const known = new Map(inventory.workflows.map(w => [w.file, w]));

const added = liveFiles.filter(f => !known.has(f)).sort();
const removed = inventory.workflows.filter(w => !live.has(w.file)).map(w => w.file);

if (!added.length && !removed.length) {
  console.log(`P38_WORKFLOW_REFRESH_OK unchanged workflows=${inventory.workflows.length}`);
  process.exit(0);
}

const addedEntries = added.map(file => {
  const text = fs.readFileSync(path.join(workflowDir, file), 'utf8');
  const nameMatch = text.match(/^name:\s*(.+)$/m);
  return { file, workflow_name: nameMatch ? nameMatch[1].trim() : null, ...classifyWorkflow(text, file) };
});
const workflows = [...inventory.workflows.filter(w => live.has(w.file)), ...addedEntries]
  .sort((a, b) => a.file.localeCompare(b.file));
const byClass = {};
for (const w of workflows) byClass[w.classification] = (byClass[w.classification] || 0) + 1;
const next = { ...inventory, total_workflows: workflows.length, by_classification: byClass, workflows };
fs.writeFileSync(inventoryPath, JSON.stringify(next, null, 2) + '\n');

const newOneOffs = addedEntries.filter(w => w.classification === 'historical_one_off');
const removedSet = new Set(removed);
if (fs.existsSync(archivalPath)) {
  const report = JSON.parse(fs.readFileSync(archivalPath, 'utf8'));
  // Only entries this script created may be dropped; P39's own records are never removed.
  report.results = report.results.filter(r => !(removedSet.has(r.file) && r.status === 'retained_active_new'));
  const reported = new Set(report.results.map(r => r.file));
  for (const w of newOneOffs) {
    if (reported.has(w.file)) continue;
    report.results.push({
      file: w.file,
      status: 'retained_active_new',
      original_triggers: w.triggers,
      original_paths: w.paths ?? [],
      reason: 'Added after the P39 archival; recorded by p38:refresh-workflows. Not archived; any archival needs its own reviewed change.'
    });
  }
  report.total_candidates = workflows.filter(w => w.classification === 'historical_one_off').length;
  const byStatus = {};
  for (const r of report.results) byStatus[r.status] = (byStatus[r.status] || 0) + 1;
  report.by_status = byStatus;
  fs.writeFileSync(archivalPath, JSON.stringify(report, null, 2) + '\n');
}
console.log(`P38_WORKFLOW_REFRESH_OK added=${added.join(',') || '-'} removed=${removed.join(',') || '-'} workflows=${workflows.length}`);
