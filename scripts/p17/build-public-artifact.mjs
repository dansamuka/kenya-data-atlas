import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const exact = new Set([
 'index.html','nakuru-revenue.html','county-dashboard.html','404.html','robots.txt','sitemap.xml','manifest.webmanifest','sw.js','.nojekyll','README.md','LICENSE','DATA-NOTICE.md',
 'data/distribution/manifest.json','data/distribution/checksums.sha256',
 'data/indicators/registry/worldbank-display.json','data/indicators/registry/cross-level-eligibility.json',
 'data/geography/reference/geography-subsets.json','data/indicators/seed/placeholder-taxonomy.json',
 'data/ui/initial-pulse.json','data/countyiq/county-summary.json','data/opportunities/opportunity-registry.json',
 'data/completeness/local-54-reason-catalogue.json','data/release/v1.0.0.json',
 'data/sprint1/gcp-2020-2024.csv','data/sprint1/county-budget-fy2024-25.csv','data/sprint1/voters-2022.csv',
 ...['country','counties','constituencies','wards'].map(x=>'data/geography/geometry/'+x+'.geojson')
]);
export function allowed(p, products=new Set()) {
 if (!/^[A-Za-z0-9_.\/-]+$/.test(p) || p.split('/').some(x=>!x||x==='..'||x==='.'||x.startsWith('.')&&x!=='.nojekyll')) return false;
 return exact.has(p)||products.has(p)||/^assets\/[A-Za-z0-9_-]+\.(js|css|svg|png|webp|jpg|ico|woff2)$/.test(p);
}
export function footprint(files) {
 const byType=Object.create(null);
 let bytes=0,largest=null;
 for(const {name,size} of files){
  assert(Number.isSafeInteger(size)&&size>=0,'Invalid byte count');
  const type=path.extname(name).slice(1)||'other';
  byType[type]=(byType[type]||0)+size;
  bytes+=size;
  if(!largest||largest.bytes<size)largest={path:name,bytes:size};
 }
 return {files:files.length,bytes,byType,largest};
}
export function build(root,out) {
 const tracked=execFileSync('git',['ls-files','-z'],{cwd:root,maxBuffer:64*1024*1024}).toString().split('\0').filter(Boolean);
 const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
 const manifest=read('data/distribution/manifest.json');
 const products=new Set();
 function add(p) {
  if(typeof p!=='string'||!/^data\/(?:distribution\/(?:schemas|csv|ndjson|subsets\/(?:counties|indicators))|(?:indicators|geography|catalogue)\/registry|results|evidence|policy)\/[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\.(?:json|csv|ndjson)$/.test(p)) throw Error('Invalid public product: '+p);
  products.add(p);
 }
 for(const product of manifest.products){if(product.schema)add(product.schema);for(const format of Object.values(product.formats))add(format.path);}
 for(const subset of Object.values(manifest.subsets)){add(subset.index.path);for(const row of read(subset.index.path))add(row.path);}
 const selected=tracked.filter(p=>allowed(p,products));
 for(const p of [...products,'index.html','nakuru-revenue.html','sw.js','data/distribution/manifest.json'])assert(selected.includes(p),'Missing public file: '+p);
 fs.mkdirSync(out,{recursive:false});
 for(const p of selected){
  const src=path.join(root,p),dest=path.join(out,p);
  assert(fs.lstatSync(src).isFile()&&fs.realpathSync(src)===src,'Nonregular or linked file: '+p);
  fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(src,dest,fs.constants.COPYFILE_EXCL);
 }
 const report=footprint(selected.map(name=>({name,size:fs.statSync(path.join(out,name)).size})));
 console.log('PUBLIC_ARTIFACT_FOOTPRINT '+JSON.stringify(report));
 console.log('PUBLIC_ARTIFACT_OK files='+selected.length);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 if(process.argv[2]==='--self-test'){
  for(const p of ['.git/config','.github/workflows/a.yml','data/raw/a.json','data/staged/a.json','data/p42/sae-pilot.json','docs/production/a.md','scripts/a.js','assets/../secret.js','assets/.env','assets/a.js.map'])assert(!allowed(p),p);
  for(const p of ['index.html','nakuru-revenue.html','assets/app.js','data/ui/initial-pulse.json'])assert(allowed(p),p);
  assert(allowed('data/distribution/ndjson/units.ndjson',new Set(['data/distribution/ndjson/units.ndjson'])));
  const sample=footprint([{name:'a.json',size:11},{name:'b.json',size:13},{name:'index.html',size:7}]);
  assert.equal(sample.bytes,31);assert.equal(sample.byType.json,24);
  assert.deepEqual(sample.largest,{path:'b.json',bytes:13});
  assert.equal(footprint([]).largest,null);
  assert.throws(()=>footprint([{name:'bad',size:-1}]));
  console.log('PUBLIC_ALLOWLIST_SELF_TEST_OK');
 }else build(fs.realpathSync(process.cwd()),path.resolve(process.argv[2]));
}
