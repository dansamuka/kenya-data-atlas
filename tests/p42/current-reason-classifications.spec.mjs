import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { currentClassifications } from '../../scripts/p42/current-reason-classifications.mjs';
import { REASON_CLASSIFICATIONS } from '../../scripts/p40/reason-classifications.mjs';

const read = p => JSON.parse(fs.readFileSync(new URL('../../'+p, import.meta.url),'utf8'));
const frozen = read('data/p40/frozen-local-54-reaudit-queue.json');
const current = read('data/audit/local-54-reaudit-queue.json');
test('current queue is fully classified without treating sequential IDs as persistent', () => {
  const result = currentClassifications(current,frozen);
  assert.equal(Object.keys(result).length,current.rows.length);
  const road = current.rows.find(r=>r.indicator_codes.includes('IND-CLASS-C-RURAL-ROAD-LENGTH')&&r.levels.includes('ward'));
  assert.ok(road);
  assert.equal(result[road.reason_id].classification,'already_attempted_rejected');
  const teacher = current.rows.find(r=>r.indicator_codes.includes('IND-PRIMARY-CLASSROOM-TEACHERS')&&r.levels.includes('constituency'));
  assert.ok(teacher);
  assert.equal(result[teacher.reason_id].classification,'publication_pending');
});
test('renumbering changes the key but not the evidence classification', () => {
  const row = frozen.rows.find(r=>r.reason_id==='R056');
  assert.ok(row);
  const result = currentClassifications({rows:[{...row,reason_id:'R999'}]},frozen);
  assert.deepEqual(result.R999,REASON_CLASSIFICATIONS.R056);
});
test('unreviewed source or refresh trigger fails closed', () => {
  const row = frozen.rows[0];
  for (const field of ['source','refresh_trigger']) {
    assert.throws(()=>currentClassifications({rows:[{...row,[field]:'unreviewed change'}]},frozen),/Unreviewed current reason identity/);
  }
});
test('ambiguous historical identity and duplicate current IDs fail closed', () => {
  const row = frozen.rows[0];
  assert.throws(()=>currentClassifications({rows:[row]},{rows:[row,{...row,reason_id:'R999'}]}),/Ambiguous frozen reason identity/);
  assert.throws(()=>currentClassifications({rows:[row,row]},frozen),/Duplicate current reason ID/);
});
