// Exercise the real distribution validator against a same-size, valid-JSON byte mutation.
// Restore the exact original bytes even when the test fails; never publish the mutation.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const target = 'data/indicators/registry/units.json';
const original = fs.readFileSync(target);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const run = () => spawnSync(process.execPath,['scripts/distribution/validate-distribution.mjs'],{encoding:'utf8',maxBuffer:4*1024*1024});
const receipt = {target,original_sha256:sha(original),positive_exit:null,mutation_exit:null,restored_exit:null,status:'FAIL'};
try {
  const baseline=run(); receipt.positive_exit=baseline.status;
  assert.equal(baseline.status,0,baseline.stderr||baseline.error?.message);
  const changed=Buffer.from(original);
  assert.equal(changed.at(-1),10,'expected trailing LF for a semantics-preserving mutation');
  changed[changed.length-1]=32;
  assert.deepEqual(JSON.parse(changed.toString()),JSON.parse(original.toString()));
  assert.notEqual(sha(changed),sha(original));
  receipt.mutated_sha256=sha(changed);
  try {
    fs.writeFileSync(target,changed);
    const negative=run(); receipt.mutation_exit=negative.status;
    receipt.mutation_diagnostic=negative.stderr.trim();
    assert.equal(negative.status,1,'mutated input must exit 1');
    assert.ok(negative.stderr.includes('manifest checksum drift for '+target),'failure must identify the deliberately corrupted target, not an unrelated error');
  } finally { fs.writeFileSync(target,original); }
  assert.equal(sha(fs.readFileSync(target)),receipt.original_sha256);
  const restored=run(); receipt.restored_exit=restored.status;
  assert.equal(restored.status,0,restored.stderr||restored.error?.message);
  receipt.status='PASS';
} finally {
  fs.mkdirSync('artifacts/ci',{recursive:true});
  fs.writeFileSync('artifacts/ci/checksum-mutation.json',JSON.stringify(receipt,null,2)+'\n');
  console.log(JSON.stringify(receipt));
}
