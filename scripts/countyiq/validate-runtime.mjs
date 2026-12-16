import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=process.cwd();
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const exists=p=>fs.existsSync(path.join(root,p));
const assert=(condition,message)=>{if(!condition)throw new Error(`CountyIQ runtime validation: ${message}`);};

function parseCsv(text){
  const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/);
  const head=(lines.shift()||'').split(',');
  return lines.filter(Boolean).map(line=>{
    const cells=[];let cur='';let quoted=false;
    for(let i=0;i<line.length;i++){
      const ch=line[i];
      if(ch==='"'){if(quoted&&line[i+1]==='"'){cur+='"';i++;}else quoted=!quoted;}
      else if(ch===','&&!quoted){cells.push(cur);cur='';}
      else cur+=ch;
    }
    cells.push(cur);return Object.fromEntries(head.map((h,i)=>[h,cells[i]??'']));
  });
}
function validateIntegratedRuntime(){
  const js=read('assets/countyiq-view.js'),lazy=read('assets/lazy-integrations.js'),html=read('index.html');
  assert(html.includes('data-view="countyiq"')&&html.includes('id="countyiq-view"'),'CountyIQ is not an Atlas routed view');
  assert(lazy.includes("KDA.loadScript('assets/countyiq-view.js'")&&lazy.includes("view==='countyiq'"),'CountyIQ route is not lazy loaded');
  assert(js.includes("mode='production'")&&!js.includes('FALLBACK=[')&&!js.includes("mode='sample'"),'CountyIQ must not render a bundled county fallback when the mart fails (S03 P45-17)');
  for(const kind of ['offline','http','invalid','incomplete','unavailable'])assert(js.includes(`${kind}:'`),`CountyIQ typed failure lacks the ${kind} kind`);
  assert(js.includes('data-ciq-retry')&&js.includes("dataset.countyiqError=kind"),'CountyIQ failure must expose its kind and a retry');
  for(const gone of ['assets/countyiq.js','assets/countyiq-sample.js','assets/countyiq.css'])assert(!exists(gone),`retired synthetic CountyIQ asset ${gone} must not be published`);
  assert(js.includes("const MART='data/countyiq/county-summary.json'")&&js.includes('KDA.fetchJson(MART,{required:true})'),'integrated runtime is not grounded in canonical CountyIQ mart');
  assert(!js.includes('data/sprint1/')&&!js.includes('KDA.csv('),'integrated CountyIQ still directly joins Sprint CSV files');
  assert(!js.includes('roadmap.json')&&!js.includes('window.d3'),'integrated CountyIQ retains independent roadmap/D3 dependency');
  assert(js.includes('renderFailure')&&lazy.includes('countyIqFailure'),'CountyIQ route has no nonfatal failure path');
  assert(lazy.includes('hardenCountyIQMart')&&lazy.includes('ranking.eligible===true')&&lazy.includes('ranking.peer_group=null'),'CountyIQ loader must neutralise null ranking percentiles before rendering');
  assert(!exists('county-dashboard.html'),'retired standalone County Dashboard page must not exist');
  console.log('COUNTYIQ_INTEGRATED_MART_NONFATAL_OK null_percentile_guard=on');
}
try{validateIntegratedRuntime();console.log('COUNTYIQ_RUNTIME_ALL_OK');}catch(error){console.error(error.message||error);process.exit(1);}
