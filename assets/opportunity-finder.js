/* Kenya Data Atlas — Action & Opportunity Finder. */
(function(){
  'use strict';
  const KDA=window.KDAData;if(!KDA)return;
  const REGISTRY='data/opportunities/opportunity-registry.json',MART='data/countyiq/county-summary.json';
  const $=(s,r=document)=>r.querySelector(s);
  const esc=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot',"'":'&#39;'}[ch]));
  let registry=null,mart=null,bootPromise=null,currentCode='KEN-C032',type='all',matchedOnly=false,paused=false;

  function ensureStyles(){if(!document.querySelector('link[data-opportunities]')){const link=document.createElement('link');link.rel='stylesheet';link.href='assets/opportunity-finder.css';link.dataset.opportunities='true';document.head.appendChild(link);}if(!document.querySelector('link[data-countyiq-ux]')){const ux=document.createElement('link');ux.rel='stylesheet';ux.href='assets/countyiq-ux.css';ux.dataset.countyiqUx='true';document.head.appendChild(ux);}if(!document.querySelector('script[data-countyiq-ux]')){const script=document.createElement('script');script.src='assets/countyiq-ux.js';script.defer=true;script.dataset.countyiqUx='true';script.addEventListener('load',()=>window.KDACountyIQUX?.boot?.(),{once:true});document.head.appendChild(script);}else{window.KDACountyIQUX?.boot?.();}}
  function ensureSurface(){let root=$('#ciq-opportunity-finder');if(root)return root;const anchor=$('#ciq-evidence-hub');if(!anchor)return null;const card=document.createElement('article');card.className='ciq-card opportunity-finder-card';card.id='ciq-opportunity-finder';card.innerHTML=`
    <div class="ciq-card-head"><div><small>Programmes &amp; support</small><h2>Action &amp; Opportunity Finder</h2></div><p>Explore verified programmes that may be relevant to conditions in the selected county. Eligibility depends on each programme's own rules.</p></div>
    <div class="opportunity-tools"><label>Opportunity type<select id="opportunity-type"><option value="all">All types</option></select></label><label class="opportunity-check"><input id="opportunity-matched-only" type="checkbox"> Relevant to a measured gap</label></div>
    <div class="opportunity-summary" id="opportunity-summary"><div class="source-note">Loading programme information…</div></div>
    <div class="opportunity-list" id="opportunity-list"><div class="source-note">Programme matches load with CountyIQ.</div></div>
    <p class="opportunity-disclaimer"><strong>Before applying.</strong> County context can surface potentially relevant programmes, but it does not confirm that you, your group or your business qualifies. Check the latest eligibility rules and terms on the official source.</p>`;
    anchor.insertAdjacentElement('afterend',card);return card;
  }
  function dateToday(){return new Date().toISOString().slice(0,10);}
  function effectiveState(p){if(p.status!=='live')return p.status;if(p.next_review_at&&p.next_review_at<dateToday())return'review_due';return'live';}
  function county(code){return mart?.counties?.find(c=>c.geography?.geo_code===code)||mart?.counties?.[0]||null;}
  function negativeGapMap(c){return new Map((c?.gaps?.items||[]).filter(g=>g.favourable_to_county===false).map(g=>[g.indicator_code,g]));}
  function matchFor(p,c){
    if(p.relevance?.mode==='contextual')return{kind:'contextual',label:p.relevance.label||'Available nationally',gap:null};
    const gaps=negativeGapMap(c);for(const code of p.relevance?.trigger_indicators||[]){const gap=gaps.get(code);if(gap)return{kind:'gap',label:p.relevance.label||'Relevant county gap',gap};}
    return null;
  }
  function fmtGap(g){if(!g)return'';const unit=g.unit_code==='percent'?'%':g.unit_code?` ${g.unit_code}`:'';const county=Number.isFinite(Number(g.county_value))?Number(g.county_value).toLocaleString('en-KE',{maximumFractionDigits:2}):'—';const benchmark=Number.isFinite(Number(g.benchmark_value))?Number(g.benchmark_value).toLocaleString('en-KE',{maximumFractionDigits:2}):'—';return `${g.indicator_name}: ${county}${unit} vs ${benchmark}${unit} ${g.benchmark_source==='peer_group'?'peer median':'national median'} (${g.period}).`;}
  function stateMeta(state){return({live:['Open / verified','live'],review_due:['Check current status','review'],paused:['Paused','muted'],closed:['Closed','muted'],expired:['Expired','muted'],unknown:['Check status','review']}[state]||['Check status','review']);}
  function amountText(p){return p.amount?.label||p.terms_note||'No headline amount shown; confirm current terms on the official source.';}
  function card(p,match,c){const state=effectiveState(p),[stateLabel,stateTone]=stateMeta(state),usable=state==='live';const rationale=match?.kind==='gap'?fmtGap(match.gap):'Available nationally; not presented as evidence of a county-specific gap.';const sourceGap=match?.gap?.source_url;return `<article class="opportunity-card ${usable?'':'not-live'}">
    <div class="opportunity-card-top"><span class="opportunity-type">${esc(p.opportunity_type.replaceAll('_',' '))}</span><span class="opportunity-state ${esc(stateTone)}">${esc(stateLabel)}</span></div>
    <h3>${esc(p.name)}</h3><p class="opportunity-provider">${esc(p.provider)}</p>
    <p class="opportunity-rationale"><strong>${esc(match?.label||'Programme context')}:</strong> ${esc(rationale)} ${sourceGap?`<a href="${esc(sourceGap)}" target="_blank" rel="noopener">county data ↗</a>`:''}</p>
    <dl class="opportunity-details"><div><dt>Who it is for</dt><dd>${esc(p.beneficiaries.join(' · '))}</dd></div><div><dt>Published terms</dt><dd>${esc(amountText(p))}</dd></div><div><dt>Application window</dt><dd>${esc(p.window_note)}</dd></div><div><dt>How to apply</dt><dd>${esc(p.application_method)}</dd></div></dl>
    <div class="opportunity-card-foot"><small>Checked ${esc(p.verified_at)} · review due ${esc(p.next_review_at)} · ${esc(c?.geography?.name||'selected county')}</small><span>${usable&&p.application_url?`<a class="opportunity-apply" href="${esc(p.application_url)}" target="_blank" rel="noopener">Official application ↗</a>`:`<a href="${esc(p.primary_url)}" target="_blank" rel="noopener">Official source ↗</a>`}</span></div>
  </article>`;}
  function populateTypes(){const select=$('#opportunity-type');if(!select||!registry)return;const types=[...new Set(registry.programmes.map(p=>p.opportunity_type))].sort();select.innerHTML='<option value="all">All types</option>'+types.map(t=>`<option value="${esc(t)}">${esc(t.replaceAll('_',' '))}</option>`).join('');select.addEventListener('change',()=>{type=select.value;render(currentCode);});const check=$('#opportunity-matched-only');if(check)check.addEventListener('change',()=>{matchedOnly=check.checked;render(currentCode);});}
  function render(code){if(paused){const root=$('#ciq-opportunity-finder');if(root)renderPaused(root);return;}if(!registry||!mart)return;const c=county(code);if(!c)return;currentCode=c.geography.geo_code;const candidates=registry.programmes.map(p=>({p,match:matchFor(p,c)})).filter(x=>type==='all'||x.p.opportunity_type===type).filter(x=>!matchedOnly||x.match?.kind==='gap');const matched=candidates.filter(x=>x.match?.kind==='gap'),context=candidates.filter(x=>x.match?.kind==='contextual'),unmatched=candidates.filter(x=>!x.match);const display=[...matched,...context,...unmatched].slice(0,12);const sum=$('#opportunity-summary'),list=$('#opportunity-list');if(sum)sum.innerHTML=`<div><strong>${esc(matched.length)}</strong><span>county-relevant</span></div><div><strong>${esc(context.length)}</strong><span>available nationally</span></div><div><strong>${esc(registry.programmes.filter(p=>effectiveState(p)==='live').length)}</strong><span>open when last checked</span></div><div><strong>${esc(registry.meta?.verification_date||'—')}</strong><span>last checked</span></div>`;if(list)list.innerHTML=display.length?display.map(x=>card(x.p,x.match,c)).join(''):'<div class="opportunity-empty"><strong>No programmes match this filter.</strong><span>Try all opportunity types or clear the county-gap filter.</span></div>';window.KDACountyIQUX?.enhance?.();}
  function wireCounty(){const picker=$('#ciq-county-select');if(!picker)return;picker.addEventListener('change',()=>render(picker.value));const initial=()=>{if(/^KEN-C\d{3}$/.test(picker.value)){render(picker.value);return true;}return false;};if(!initial()){const observer=new MutationObserver(()=>{if(initial())observer.disconnect();});observer.observe(picker,{childList:true,subtree:true});setTimeout(()=>{observer.disconnect();initial();},5000);}}
  function renderPaused(root){
    paused=true;const m=registry.meta||{},o=m.offering||{};
    const list=$('#opportunity-list');
    const controls=root.querySelectorAll('select,input,button:not([data-opportunity-archive])');controls.forEach(el=>{el.disabled=true;el.closest('label')?.setAttribute('hidden','');});
    if(list)list.innerHTML=`<div class="opportunity-empty opportunity-paused" role="status"><strong>The Opportunity Finder is paused.</strong><span>${esc(o.reason||'Programme records are overdue for review.')} No programme is presented as open, and no eligibility or application claim is shown.</span><span><a data-opportunity-archive href="${esc(REGISTRY)}" download>Download the archived records (last checked ${esc(m.verification_date||'—')})</a></span></div>`;
    root.dataset.ready='paused';
  }
  async function boot(){if(bootPromise)return bootPromise;bootPromise=(async()=>{ensureStyles();const root=ensureSurface();if(!root)return null;const results=await Promise.all([KDA.fetchJson(REGISTRY,{required:false}),KDA.fetchJson(MART,{required:true})]);registry=results[0];mart=results[1];
    if(!registry){
      // fetchJson(...,{required:false}) returns null only when the network
      // request, HTTP status or JSON parse failed. This is a data-fetch
      // problem, not a governed "zero verified programmes" result, so it must
      // read and look different from the empty-registry case below.
      const list=$('#opportunity-list');if(list)list.innerHTML='<div class="opportunity-empty opportunity-error"><strong>Programme data could not be loaded.</strong><span>This is a data-fetch problem, not an empty result — reload the page or try again shortly.</span></div>';
      root.dataset.ready='error';return null;
    }
    if(!registry.programmes?.length){
      // The registry loaded successfully but currently governs zero verified
      // programmes. This is a real, deliberate empty state — it must not be
      // worded like a transient error.
      const list=$('#opportunity-list');if(list)list.innerHTML='<div class="opportunity-empty"><strong>No verified current programmes are published.</strong><span>The Atlas has not verified any active programme for this release. This is not a loading error.</span></div>';
      root.dataset.ready='empty';return null;
    }
    // S04 P56-06 (R-22): not offered without a refresh owner, or when every record is past review.
    const live=registry.programmes.filter(p=>p.status==='live');
    if(registry.meta?.offering?.offered===false||(live.length&&live.every(p=>effectiveState(p)==='review_due'))){renderPaused(root);return null;}
    if(mart?.meta?.county_count!==47||!Array.isArray(mart.counties))throw new Error('County opportunity data is incomplete.');populateTypes();wireCounty();const picker=$('#ciq-county-select');render(/^KEN-C\d{3}$/.test(picker?.value||'')?picker.value:'KEN-C032');root.dataset.ready='true';window.KDACountyIQUX?.enhance?.();return registry;
  })().catch(error=>{const list=$('#opportunity-list');if(list)list.innerHTML='<div class="opportunity-empty opportunity-error"><strong>Opportunity Finder is temporarily unavailable.</strong><span>This is a data-fetch/rendering problem, not an empty result — please try again later.</span></div>';const root=$('#ciq-opportunity-finder');if(root)root.dataset.ready='error';console.warn('Opportunity Finder:',error?.message||error);return null;});return bootPromise;}
  window.KDAOpportunityFinder={boot,render};
})();