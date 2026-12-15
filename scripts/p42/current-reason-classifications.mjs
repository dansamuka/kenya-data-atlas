import { REASON_CLASSIFICATIONS } from '../p40/reason-classifications.mjs';
// IDs are snapshot-local. Match the complete evidence identity, never the number alone.
export function currentClassifications(current, frozen) {
  const key = r => JSON.stringify([r.source, r.refresh_trigger, r.indicator_codes, r.levels]);
  const index = new Map(frozen.rows.map(r => [key(r), r.reason_id]));
  if (index.size !== frozen.rows.length) throw new Error('Ambiguous frozen reason identity');
  const result = {};
  for (const row of current.rows) {
    const id = index.get(key(row));
    if (!id || !REASON_CLASSIFICATIONS[id]) throw new Error('Unreviewed current reason identity: ' + row.reason_id);
    if (Object.hasOwn(result, row.reason_id)) throw new Error('Duplicate current reason ID: ' + row.reason_id);
    result[row.reason_id] = REASON_CLASSIFICATIONS[id];
  }
  return result;
}
