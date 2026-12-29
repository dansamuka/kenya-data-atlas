// S03 unit tests for sw.js (P45-01, P45-02), run in Node with a minimal service-worker shim.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function loadWorker({ networkUp, cached = {}, cacheNames = [] }) {
  const listeners = {};
  const stores = new Map(cacheNames.map(name => [name, new Map()]));
  const caches = {
    async keys() { return [...stores.keys()]; },
    async delete(name) { return stores.delete(name); },
    async open(name) { if (!stores.has(name)) stores.set(name, new Map()); const m = stores.get(name); return { async put(req, res) { m.set(String(req.url ?? req), res); }, async addAll() {} }; },
    async match(req) { const key = typeof req === 'string' ? req : req.url; return cached[key] ?? null; }
  };
  const self = { location: { origin: 'https://dansamuka.github.io' }, clients: { claim: async () => {} }, addEventListener: (type, fn) => { listeners[type] = fn; } };
  const context = vm.createContext({ self, caches, Response, URL, JSON, Promise,
    fetch: async () => { if (!networkUp) throw new TypeError('Failed to fetch'); return new Response('{}', { status: 200 }); } });
  vm.runInContext(readFileSync(new URL('../../sw.js', import.meta.url), 'utf8'), context);
  return { listeners, stores };
}

async function dispatchFetch(worker, request) {
  let responded = null;
  worker.listeners.fetch({ request, respondWith(p) { responded = p; } });
  return responded;
}

test('P45-01: an offline data request is a typed 503, never the HTML shell', async () => {
  const shell = new Response('<!doctype html>', { headers: { 'Content-Type': 'text/html' } });
  const w = loadWorker({ networkUp: false, cached: { './index.html': shell } });
  const res = await dispatchFetch(w, { method: 'GET', mode: 'cors', url: 'https://dansamuka.github.io/kenya-data-atlas/data/indicators/registry/series.json' });
  assert.equal(res.status, 503);
  assert.match(res.headers.get('content-type'), /application\/json/);
});

test('P45-01: an offline navigation still falls back to the cached shell', async () => {
  const shell = new Response('<!doctype html>', { headers: { 'Content-Type': 'text/html' } });
  const w = loadWorker({ networkUp: false, cached: { './index.html': shell } });
  const res = await dispatchFetch(w, { method: 'GET', mode: 'navigate', url: 'https://dansamuka.github.io/kenya-data-atlas/' });
  assert.equal(res, shell);
});

test('P45-02: activation deletes only this app\'s outdated caches', async () => {
  const w = loadWorker({ networkUp: true, cacheNames: ['kenya-data-atlas-v2-20260901-pulse', 'sibling-project-site-v1', 'workbox-precache-v2'] });
  let done;
  w.listeners.activate({ waitUntil(p) { done = p; } });
  await done;
  assert.deepEqual([...w.stores.keys()].sort(), ['sibling-project-site-v1', 'workbox-precache-v2']);
});

test('Nakuru Revenue: offline first-open returns an explicit offline document (not the parent shell)', async () => {
  const shell = new Response('<!doctype html><title>Atlas</title>', { headers: { 'Content-Type': 'text/html' } });
  const w = loadWorker({ networkUp: false, cached: { './index.html': shell } });
  const request = { method: 'GET', mode: 'navigate', url: 'https://dansamuka.github.io/kenya-data-atlas/nakuru-revenue.html' };
  const res = await dispatchFetch(w, request);
  assert.equal(res.status, 503);
  assert.match(await res.text(), /Revenue map unavailable offline/);
});
