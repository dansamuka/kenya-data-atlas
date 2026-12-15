#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const file = path.join(root, 'index.html');
let html = await readFile(file, 'utf8');

// The current shell intentionally lazy-loads optional integrations. Never
// reinsert them on the cold path when the route-aware loader owns them.
const lazy = await readFile(path.join(root, 'assets/lazy-integrations.js'), 'utf8');
const lazyWired = html.includes('assets/lazy-integrations.js') &&
  lazy.includes("KDA.loadStyle('assets/worldbank-integration.css'") &&
  lazy.includes("KDA.loadScript('assets/worldbank-integration.js'") &&
  lazy.includes('loadOptionalIntegrations()');
if (lazyWired) {
  console.log('World Bank UI assets already wired via route-aware loader.');
  process.exit(0);
}

if (!html.includes('assets/worldbank-integration.css')) {
  const marker = '  <link rel="stylesheet" href="assets/unit-system.css">';
  if (!html.includes(marker)) throw new Error('CSS insertion marker not found in index.html');
  html = html.replace(marker, `${marker}\n  <link rel="stylesheet" href="assets/worldbank-integration.css">`);
}
if (!html.includes('assets/worldbank-integration.js')) {
  const marker = '  <script src="assets/unit-system.js"></script>';
  if (!html.includes(marker)) throw new Error('JS insertion marker not found in index.html');
  html = html.replace(marker, `${marker}\n  <script src="assets/worldbank-integration.js"></script>`);
}
await writeFile(file, html);
console.log('World Bank UI assets wired into index.html.');
