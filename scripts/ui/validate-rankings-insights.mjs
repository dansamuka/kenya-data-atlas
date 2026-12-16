import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
const read=p=>fs.readFileSync(p,'utf8');
const html=read('index.html'),js=read('assets/rankings-insights.js'),css=read('assets/rankings-insights.css'),visual=read('assets/rankings-visual-v2.js'),visualCss=read('assets/rankings-visual-v2.css'),siteV2=read('assets/site-v2.js'),lazy=read('assets/lazy-integrations.js'),router=read('assets/router.js');
const out=JSON.parse(read('data/results/county-results.json'));
const assert=(ok,msg)=>{if(!ok)throw new Error(`Rankings UI validation: ${msg}`);};
for(const token of ['#/rankings','data-view="rankings"','County Rankings &amp; Insights','Execution &amp; living conditions','id="ri-snapshot-method"','Fiscal delivery','Indicator rankings','Strengths &amp; gaps','Administration scorecards','Recognition','Official evidence'])assert(html.includes(token),`missing UI token ${token}`);
assert(!html.includes('Methods &amp; Comparability')&&!html.includes('Indicator policy catalogue')&&!html.includes('Cross-level decisions'),'backend/methods copy still exposed in main UI');
assert(router.includes("'rankings'")&&router.includes('County Rankings & Insights'),'rankings route missing');
assert(lazy.includes('assets/rankings-insights.js')&&lazy.includes("view==='rankings'"),'rankings UI not lazy-loaded');
assert(router.includes('assets/rankings-visual-v2.js')&&router.includes("next.view==='rankings'"),'rankings visual v2 is not route-lazy-loaded');
for(const token of ['development_snapshot','fiscal_delivery','indicator_rankings','strengths_and_gaps','administration','recognition','evidence'])assert(js.includes(token),`rankings UI missing data surface ${token}`);
for(const token of ['data/results/county-results.json','ri-development-spectrum','v2-dev-beeswarm','plausible_min_rank','plausible_max_rank','ri-score-sparkbar','data-ri-sort','data-v2-tooltip','prefers-reduced-motion'])assert(visual.includes(token)||visualCss.includes(token),`rankings visual v2 missing ${token}`);
assert(visual.includes('diagnostic_rank')&&visual.includes('rankPct'),'development spectrum must use diagnostic rank for the uncertainty axis');
assert(visual.includes("KDA.loadStyle('assets/rankings-visual-v2.css'")&&visualCss.includes('.ri-spectrum-whisker'),'rankings visual v2 style contract missing');
assert(visual.includes("visual.outerHTML=html")&&siteV2.includes("$('#v2-dev-beeswarm')"),'development v2 must replace, not duplicate, the preliminary site-v2 beeswarm');
assert(visual.includes('window.KDAV2?.pin?.'),'rankings development dots must reuse the shared v2 county pin state');
assert(siteV2.includes('current-(Number.isFinite(a)?a:0)'),'preliminary administration slope approximation changed unexpectedly; review the suppression contract');
assert(visual.includes('suppressUnsupportedAdministrationSlopes')&&visual.includes("marker.dataset.suppressed='incompatible-units'")&&visual.includes("existing?.matches('svg')"),'rankings v2 must suppress the incompatible fiscal-score/absorption-change slope approximation');
assert(css.includes('.rankings-route')&&css.includes('.ri-table'),'rankings styles missing');
assert(visualCss.includes('@media(prefers-reduced-motion:reduce)'),'rankings visual v2 must respect reduced motion');
const syntax=spawnSync(process.execPath,['--check','assets/rankings-visual-v2.js'],{encoding:'utf8'});
assert(syntax.status===0,`rankings visual v2 syntax invalid: ${syntax.stderr||syntax.stdout}`);
assert(out.coverage.counties===47&&out.coverage.fiscal_scores===46&&out.coverage.evidence_profiles===47,'public results coverage is not release-ready');
assert(out.indicator_rankings.length>0&&out.recognition.length===6,'ranking/recognition outputs incomplete');
// S03 P54-03: CountyIQ names the snapshot by what it measures and lists its inputs and weights.
{const ciq=fs.readFileSync(new URL('../../assets/countyiq-view.js',import.meta.url),'utf8');
 if(!ciq.includes('Budget execution &amp; living-conditions snapshot')||/County development snapshot/i.test(ciq)||!ciq.includes('Inputs and equal-domain weights'))throw new Error('CountyIQ snapshot panel must use the measured-construct name and list inputs and weights (P54-03)');}
console.log(`RANKINGS_INSIGHTS_UI_VALID counties=${out.coverage.counties} indicators=${out.coverage.ranked_indicators} fiscal=${out.coverage.fiscal_scores} visual_v2=ok`);
