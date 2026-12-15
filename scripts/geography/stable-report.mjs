// Write a generated JSON report without wall-clock churn.
// If the file already exists and its content is identical apart from
// `generated_at`, the existing timestamp is kept so rebuilds are byte-stable.
// Any real content change still writes a fresh timestamp.
import { readFile, writeFile } from 'node:fs/promises';

export async function writeStableReport(file, report) {
  let previous = null;
  try { previous = JSON.parse(await readFile(file, 'utf8')); } catch { previous = null; }
  const strip = value => { const { generated_at, ...rest } = value ?? {}; return JSON.stringify(rest); };
  const next = previous && typeof previous.generated_at === 'string' && strip(previous) === strip(report)
    ? { ...report, generated_at: previous.generated_at }
    : report;
  await writeFile(file, JSON.stringify(next, null, 2) + '\n');
}
