import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../../assets/router.js', import.meta.url), 'utf8');
const shell = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
const moduleHtml = readFileSync(new URL('../../nakuru-revenue.html', import.meta.url), 'utf8');

function loadRouter(hash='#/') {
  const location = { hash };
  const body = { dataset: {}, hidden: true };
  const frame = { dataset: { src: 'nakuru-revenue.html' }, attrs: {}, loads: 0,
    hasAttribute(k) { return k in this.attrs; },
    setAttribute(k, v) { this.attrs[k] = v; this.loads++; }
  };
  const views = ['home', 'explore', 'countyiq', 'nakuru-revenue'].map(view => ({ dataset: { view }, hidden: true }));
  const links = views.map(v => ({ dataset: { viewLink: v.dataset.view }, classList: { toggle() {} },
    attrs: {}, setAttribute(k,v) { this.attrs[k]=v; }, removeAttribute(k){delete this.attrs[k];} }));
  const history = { pushState(_s,_t,h) { location.hash=h; }, replaceState(_s,_t,h) { location.hash=h; } };
  const document = { body, title: '', querySelectorAll(s) { return s==='main [data-view]'?views:links; },
    getElementById(id) { return id==='nakuru-revenue-frame'?frame:null; },
    querySelector(s) { return s==='link[data-kda-site-v2]'?{}:null; }, addEventListener() {} };
  const window = { addEventListener() {}, dispatchEvent() {}, scrollTo() {} };
  vm.runInNewContext(source, { window, document, history, location, URLSearchParams, queueMicrotask,
    CustomEvent: class {}, MutationObserver: class { observe(){} }, console });
  return { router: window.KDARouter, frame, views, links, body, document };
}

test('Nakuru Revenue is a standalone, lazy-loaded route and keeps its map document on return', () => {
  const { router, frame, views, links, document } = loadRouter();
  assert.equal(router.current().view,'home'); assert.equal(frame.loads,0);
  assert.equal(router.build('nakuru-revenue'),'#/nakuru-revenue');
  router.navigate('nakuru-revenue');
  assert.equal(router.current().view,'nakuru-revenue');
  assert.equal(document.title,'Nakuru Revenue Atlas — Kenya Data Atlas');
  assert.equal(frame.attrs.src,'nakuru-revenue.html'); assert.equal(frame.loads,1);
  assert.equal(views.find(v=>v.dataset.view==='nakuru-revenue').hidden,false);
  assert.equal(links.find(v=>v.dataset.viewLink==='nakuru-revenue').attrs['aria-current'],'page');
  router.navigate('explore'); assert.equal(views.find(v=>v.dataset.view==='nakuru-revenue').hidden,true);
  router.navigate('nakuru-revenue'); assert.equal(frame.loads,1);
});

test('Nakuru Revenue direct link and legacy hash resolve while unmatched routes retain Home fallback', () => {
  const {router,frame}=loadRouter('#/nakuru-revenue');
  assert.equal(router.current().view,'nakuru-revenue'); assert.equal(frame.loads,1);
  assert.equal(router.parse('#nakuru-revenue').view,'nakuru-revenue');
  assert.equal(router.parse('#/not-found').view,'home');
  assert.equal(router.parse('#/countyiq').view,'countyiq');
});

test('Shell links to the public standalone module without eager loading, and module preserves provenance', () => {
  assert.match(shell, /href="#\/nakuru-revenue" data-view-link="nakuru-revenue"/);
  assert.match(shell, /<iframe id="nakuru-revenue-frame" data-src="nakuru-revenue.html" title="Interactive Nakuru County revenue atlas"/);
  assert.match(moduleHtml, /Illustrative, not a forecast/);
  assert.match(moduleHtml, /NCG-ANNUAL-REVENUE-REPORT-FY-2025-2026\.pdf/);
  assert.match(moduleHtml, /HDX \/ American Red Cross/);
  assert.match(moduleHtml, /nakuru\.revenue\.overlays\.v1/);
});
