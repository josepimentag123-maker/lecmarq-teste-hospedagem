/* Coleções por modalidade. O cadastro de produção começa vazio; exemplos pertencem apenas aos testes. */
(() => {
  'use strict';
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const has=value=>(typeof value==='string'&&value.trim())||typeof value==='number';
  const list=value=>Array.isArray(value)?value:[];
  const normalize=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const webp=src=>typeof src==='string'&&/^assets\/(?:[\w-]+\/)*[\w-]+\.webp$/i.test(src);
  const category=p=>p.modalidade==='corpus-epigrafico'?'lec-card--blue':'lec-card--green';
  const fields={
    tipologias:[['site','Sítio'],['provenance','Proveniência'],['inventory','Número de inventário'],['typology','Tipologia'],['form','Forma'],['dimensions','Dimensões'],['color','Cor'],['morphology','Morfologia'],['marks','Marcas'],['images','Fotografia'],['references','Referências']],
    'sitios-registros':[['name','Denominação do sítio'],['municipality','Município'],['type','Tipo de sítio'],['support','Suporte'],['technique','Técnica'],['description','Descrição'],['images','Fotografias'],['references','Referências']],
    'corpus-epigrafico':[['support','Suporte'],['findspot','Local de achado'],['conservationLocation','Local de conservação'],['chronology','Datação'],['transcription','Transcrição'],['translation','Tradução'],['inscriptionType','Tipo de inscrição'],['images','Fotografia'],['comment','Comentário'],['bibliography','Bibliografia']]
  };
  const emptyTexts={
    tipologias:'As peças deste projeto ainda não possuem fichas disponíveis nesta versão. Cada registro reunirá sítio e proveniência, número de inventário, tipologia, forma, dimensões, cor, morfologia, marcas, fotografia e referências, conforme as informações documentadas.',
    'sitios-registros':'Os sítios e registros visuais deste projeto ainda não possuem fichas disponíveis nesta versão. Cada registro reunirá denominação do sítio, município, tipo de sítio, suporte, técnica, descrição, fotografias e referências, conforme as informações documentadas.',
    'corpus-epigrafico':'As inscrições deste projeto ainda não possuem fichas disponíveis nesta versão. Cada registro reunirá suporte, local de achado e de conservação, datação, texto (transcrição e tradução), tipo de inscrição, fotografia e bibliografia, conforme as informações documentadas.'
  };
  const english={support:'Support',findspot:'Findspot',conservationLocation:'Current location',chronology:'Date',transcription:'Transcription',translation:'Translation',inscriptionType:'Inscription type',images:'Photograph',comment:'Commentary',bibliography:'Bibliography'};
  // Na versão publicada, as coleções aparecem em estruturação e sem atalho para catálogos de referência.
  const publicMode=()=>document.getElementById('catalogo-teste')?.dataset.mode==='publicacao';
  const titleOf=record=>record.title||record.name||record.inventory||record.id;
  const imagesOf=record=>list(record.images).filter(i=>webp(i.src)&&has(i.alt)).map(i=>({src:i.src,alt:i.alt,title:i.title||titleOf(record)||'Registro visual',caption:[i.site&&`Sítio: ${i.site}`,i.municipality&&`Município/região: ${i.municipality}`,i.panel&&`Suporte/painel: ${i.panel}`,i.photographer&&`Fotografia: ${i.photographer}`,i.scale&&`Escala: ${i.scale}`].filter(Boolean).join(' — '),enhancedSrc:webp(i.enhancedSrc)?i.enhancedSrc:null,enhancedAlt:i.enhancedAlt||`${i.alt} — tratamento digital da imagem`}));
  function emptyState(p) {
    return `<section class="lec-card ${category(p)} lc-empty" aria-label="${publicMode()?'Coleção em estruturação':'Registros em organização'}"><div><span class="lec-status">${publicMode()?'Coleção em estruturação':'Registros em organização'}</span><p>${emptyTexts[p.modalidade]||'Registros em organização.'}</p></div><div class="lc-field-preview"><h3>Campos previstos por registro</h3><ul>${(fields[p.modalidade]||[]).map(([,label])=>`<li>${label}</li>`).join('')}</ul></div></section>`;
  }
  function gallery(state,items,all=false) {
    if(!items.length)return '';
    const group=state.albums.push(items)-1;
    const visible=all?items:items.slice(0,1);
    return `<div class="lc-image-grid${all?'':' lc-image-single'}">${visible.map((item,index)=>`<figure><a href="${esc(item.src)}" data-lc-photo="${group}" data-lc-index="${index}" aria-haspopup="dialog" aria-label="${esc('Ampliar fotografia: '+item.alt)}"><img src="${esc(item.src)}" alt="${esc(item.alt)}" loading="lazy" decoding="async"></a>${all&&item.caption?`<figcaption>${esc(item.caption)}</figcaption>`:''}</figure>`).join('')}</div>`;
  }
  function fieldList(record,definitions,bilingual=false) {
    const visible=definitions.filter(([key])=>key!=='images'&&(has(record[key])||list(record[key]).some(has)));
    return visible.length?`<dl class="lc-record-fields">${visible.map(([key,label])=>`<div><dt>${label}${bilingual&&english[key]?` <span lang="en">/ ${english[key]}</span>`:''}</dt><dd${key==='transcription'?' class="lc-transcription" lang="la"':''}>${Array.isArray(record[key])?record[key].filter(has).map(text=>`<p>${esc(text)}</p>`).join(''):esc(record[key])}</dd></div>`).join('')}</dl>`:'';
  }
  function filtersMarkup(p,data) {
    const configured=list(p.collection?.filters).filter(f=>/^[A-Za-z][A-Za-z0-9]*$/.test(f.key)&&has(f.label));
    const selects=configured.map(f=>({ ...f,values:[...new Set(data.map(r=>r[f.key]).filter(has).map(String))].sort((a,b)=>a.localeCompare(b,'pt-BR'))})).filter(f=>f.values.length);
    return `<div class="lc-filters" aria-label="Filtros da coleção"><div class="lc-filter-fields"><label for="lc-search">Buscar registros<input id="lc-search" type="search" placeholder="Buscar nos dados documentados"${data.length?'':' disabled'}></label>${selects.map(f=>`<label>${esc(f.label)}<select data-lc-filter="${f.key}"><option value="">Todas as opções</option>${f.values.map(value=>`<option value="${esc(value)}">${esc(value)}</option>`).join('')}</select></label>`).join('')}</div><div class="lc-filter-footer"><p id="lc-count" role="status" aria-live="polite" aria-atomic="true"></p><button type="button" data-lc-reset${data.length?'':' disabled'}>Limpar filtros</button></div></div>`;
  }
  function matches(state,record) {
    const known=(fields[state.p.modalidade]||[]).map(([key])=>record[key]).filter(has);
    const searchable=[titleOf(record),record.id,...known].join(' ');
    return normalize(searchable).includes(normalize(state.query))&&Object.entries(state.filters).every(([key,value])=>!value||String(record[key]??'')===value);
  }
  function materialCard(state,record) {
    return `<article class="lec-card ${category(state.p)} lc-record-card"><h3>${esc(titleOf(record))}</h3>${gallery(state,imagesOf(record))}<details class="cat-specimen-details"><summary aria-expanded="false">Consultar registro</summary>${fieldList(record,fields.tipologias)}</details></article>`;
  }
  function referenceShortcut(state) {
    const types=list(state.p.collection?.typologies),selected=types.find(t=>t.id===state.active);
    const show=!publicMode()&&(selected?.reference==='glass'||(!state.active&&types.some(t=>t.reference==='glass')));
    return show?'<aside class="lc-reference-shortcut"><a href="#consulta/vidros" data-cat-view="reference">Material de consulta: Vidros <span aria-hidden="true">→</span></a></aside>':'';
  }
  function materialView(state) {
    const types=list(state.p.collection?.typologies).filter(t=>has(t.id)&&has(t.label));
    state.active=types.find(t=>state.data.some(r=>r.typology===t.id))?.id||null;
    return `<section aria-labelledby="lc-types-title"><div class="cat-section-head"><h3 id="lc-types-title">Tipologias arqueológicas</h3></div>${types.length?`<div class="cat-type-tabs lc-type-tabs" role="tablist" aria-label="Tipologias da coleção">${types.map((type,index)=>{const n=state.data.filter(r=>r.typology===type.id).length;return `<button type="button" role="tab" id="lc-tab-${index}" data-lc-type="${esc(type.id)}" aria-controls="lc-type-panel" aria-selected="${type.id===state.active}" tabindex="${type.id===state.active?'0':'-1'}"${n?'':' disabled'}${type.description?` title="${esc(type.description)}"`:''}>${esc(type.label)}<span>${n?`${n} ${n===1?'registro':'registros'}`:(publicMode()?'Em estruturação':'0 registros — Em breve')}</span></button>`;}).join('')}</div>`:''}<div id="lc-type-panel"${state.active?' role="tabpanel" aria-labelledby="'+`lc-tab-${types.findIndex(t=>t.id===state.active)}`+'"':''}><div data-lc-reference>${referenceShortcut(state)}</div>${filtersMarkup(state.p,state.data)}<div data-lc-results></div></div></section>`;
  }
  function coverageMap(p,sites) {
    const coverage=p.collection?.coverage;
    const municipalities=new Set(sites.map(s=>s.municipality).filter(has));
    const regions=list(coverage?.regions).filter(r=>municipalities.has(r.municipality)&&typeof r.path==='string'&&/^[MmLlHhVvCcSsQqTtAaZz0-9eE.,+\-\s]+$/.test(r.path));
    if(!regions.length||!/^[-\d.]+\s+[-\d.]+\s+[\d.]+\s+[\d.]+$/.test(coverage.viewBox||''))return '';
    return `<section class="lc-coverage" aria-labelledby="lc-coverage-title"><div class="cat-section-head"><h3 id="lc-coverage-title">Abrangência por município/região</h3></div><svg viewBox="${esc(coverage.viewBox)}" role="img" aria-label="Municípios e regiões documentados, sem localização exata dos sítios">${regions.map(r=>`<path d="${esc(r.path)}"><title>${esc(r.municipality)}</title></path>`).join('')}</svg><p>${[...new Set(regions.map(r=>r.municipality))].map(esc).join(' — ')}</p></section>`;
  }
  function sitesView(state) {
    return `<section aria-labelledby="lc-sites-title"><div class="cat-section-head"><h3 id="lc-sites-title">Sítios e registros visuais</h3></div>${coverageMap(state.p,state.data)}${filtersMarkup(state.p,state.data)}<div data-lc-results></div></section>`;
  }
  function siteCard(state,site) {
    const cover=site.cover&&webp(site.cover.src)&&has(site.cover.alt)?[{...site.cover,title:site.name}]:imagesOf(site).slice(0,1);
    const count=list(site.records).length;
    return `<article class="lec-card ${category(state.p)} lc-record-card">${gallery(state,cover)}<h3>${esc(site.name)}</h3>${has(site.municipality)?`<p>${esc(site.municipality)}</p>`:''}<p>${count} ${count===1?'registro':'registros'}</p><button type="button" class="lc-text-action" data-lc-site="${esc(site.id)}">Consultar sítio <span aria-hidden="true">→</span></button></article>`;
  }
  function focusDetail(state,label) {
    state.api.onDetail?.(label);
    const heading=state.root.querySelector('[data-lc-detail-title]');
    heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'center',behavior:'instant'});
  }
  function openSite(state,site) {
    state.albums=[];
    const records=list(site.records).filter(r=>r&&has(r.id));
    const photos=[...imagesOf(site),...records.flatMap(imagesOf)];
    state.root.innerHTML=`<section class="lc-site-detail"><div class="cat-section-head"><h3 data-lc-detail-title>${esc(site.name)}</h3></div>${fieldList(site,fields['sitios-registros'].filter(([key])=>key!=='name'))}${photos.length?`<section aria-label="Fotografias documentadas">${gallery(state,photos,true)}</section>`:''}${records.length?`<div class="lc-record-grid">${records.map(record=>`<article class="lec-card ${category(state.p)} lc-record-card"><h4>${esc(titleOf(record))}</h4>${fieldList(record,fields['sitios-registros'].filter(([key])=>!['name','municipality'].includes(key)))}</article>`).join('')}</div>`:''}</section>`;
    focusDetail(state,site.name);
  }
  function corpusView(state) {
    return `<section aria-labelledby="lc-corpus-title"><div class="cat-section-head"><h3 id="lc-corpus-title">Corpus epigráfico</h3></div>${filtersMarkup(state.p,state.data)}<div class="lc-view-tools" role="group" aria-label="Visualização das inscrições"><button type="button" data-lc-view="table" aria-pressed="true">Tabela</button><button type="button" data-lc-view="grid" aria-pressed="false">Grade</button>${state.p.collection?.bilingualToggle?`<button type="button" data-lc-bilingual aria-pressed="${state.bilingual}" lang="pt-BR">Rótulos PT/EN</button>`:''}</div><div data-lc-results></div></section>`;
  }
  function corpusResults(state,records) {
    const definitions=fields['corpus-epigrafico'].filter(([key])=>['inscriptionType','support','findspot','chronology'].includes(key)&&records.some(record=>has(record[key])));
    const label=([key,name])=>name+(state.bilingual?` <span lang="en">/ ${english[key]}</span>`:'');
    return `<div class="lc-corpus-table" tabindex="0" role="region" aria-label="Tabela de inscrições"${state.view==='table'?'':' hidden'}><table><caption>Inscrições documentadas</caption><thead><tr><th scope="col">Inscrição${state.bilingual?' <span lang="en">/ Inscription</span>':''}</th>${definitions.map(d=>`<th scope="col">${label(d)}</th>`).join('')}</tr></thead><tbody>${records.map(record=>`<tr><td><button type="button" class="lc-text-action" data-lc-record="${esc(record.id)}">${esc(titleOf(record))} <span aria-hidden="true">→</span></button></td>${definitions.map(([key])=>`<td>${has(record[key])?esc(record[key]):'—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="lc-record-grid"${state.view==='grid'?'':' hidden'}>${records.map(record=>`<article class="lec-card ${category(state.p)} lc-record-card"><h3>${esc(titleOf(record))}</h3>${gallery(state,imagesOf(record))}${fieldList(record,definitions,state.bilingual)}<button type="button" class="lc-text-action" data-lc-record="${esc(record.id)}">Consultar inscrição <span aria-hidden="true">→</span></button></article>`).join('')}</div>`;
  }
  function openInscription(state,record) {
    state.albums=[];
    state.root.innerHTML=`<section class="lc-inscription-detail"><div class="cat-section-head"><h3 data-lc-detail-title>${esc(titleOf(record))}</h3></div>${gallery(state,imagesOf(record),true)}${fieldList(record,fields['corpus-epigrafico'],state.bilingual)}</section>`;
    focusDetail(state,titleOf(record));
  }
  function update(state) {
    state.albums=[];
    const candidates=state.active?state.data.filter(r=>r.typology===state.active):state.data;
    const visible=candidates.filter(record=>matches(state,record));
    const singular=candidates.length===1;
    const unit=state.p.modalidade==='sitios-registros'?(singular?'sítio':'sítios'):state.p.modalidade==='corpus-epigrafico'?(singular?'inscrição':'inscrições'):(singular?'registro':'registros');
    state.root.querySelector('#lc-count').textContent=`${visible.length} de ${candidates.length} ${unit}`;
    const results=state.root.querySelector('[data-lc-results]');
    if(!state.data.length){results.innerHTML=emptyState(state.p);return;}
    if(!visible.length){results.innerHTML='<p class="lc-no-results">Nenhum registro corresponde aos filtros. Altere a busca ou limpe os filtros.</p>';return;}
    const renderCard=state.p.modalidade==='sitios-registros'?siteCard:materialCard;
    results.innerHTML=state.p.modalidade==='corpus-epigrafico'?corpusResults(state,visible):`<div class="lc-record-grid">${visible.map(record=>renderCard(state,record)).join('')}</div>`;
  }
  function selectType(state,button) {
    state.active=button.dataset.lcType;
    state.root.querySelectorAll('[data-lc-type]').forEach(tab=>{const selected=tab===button;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;});
    const panel=state.root.querySelector('#lc-type-panel');panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',button.id);
    state.root.querySelector('[data-lc-reference]').innerHTML=referenceShortcut(state);
    button.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    update(state);
  }
  const renderers={tipologias:materialView,'sitios-registros':sitesView,'corpus-epigrafico':corpusView};
  function mount(root,p,api) {
    const render=renderers[p.modalidade];
    if(!render){root.innerHTML='<p>Registros em organização.</p>';return;}
    const source=p.modalidade==='sitios-registros'?p.collection?.sites:p.collection?.records;
    const state={root,p,api,data:list(source).filter(record=>record&&has(record.id)&&has(titleOf(record))),query:'',filters:{},active:null,albums:[],view:'table',bilingual:p.collection?.bilingual===true};
    root.innerHTML=render(state);update(state);
    root.oninput=event=>{if(event.target.id==='lc-search'){state.query=event.target.value.trim();update(state);}};
    root.onchange=event=>{if(event.target.dataset.lcFilter){state.filters[event.target.dataset.lcFilter]=event.target.value;update(state);}};
    root.onclick=event=>{
      const target=event.target.closest('button,a');if(!target)return;
      if(target.matches('[data-lc-photo]')){
        if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        event.preventDefault();api.openPhotos(state.albums[Number(target.dataset.lcPhoto)]||[],Number(target.dataset.lcIndex),target);
      }else if(target.matches('[data-lc-type]'))selectType(state,target);
      else if(target.matches('[data-lc-reset]')){
        state.query='';state.filters={};root.querySelector('#lc-search').value='';root.querySelectorAll('[data-lc-filter]').forEach(input=>input.value='');update(state);root.querySelector('#lc-search').focus();
      }else if(target.dataset.lcSite){const site=state.data.find(r=>String(r.id)===target.dataset.lcSite);if(site)openSite(state,site);}
      else if(target.dataset.lcRecord){const record=state.data.find(r=>String(r.id)===target.dataset.lcRecord);if(record)openInscription(state,record);}
      else if(target.dataset.lcView){
        state.view=target.dataset.lcView;root.querySelectorAll('[data-lc-view]').forEach(button=>button.setAttribute('aria-pressed',String(button===target)));update(state);
      }else if(target.matches('[data-lc-bilingual]')){state.bilingual=!state.bilingual;target.setAttribute('aria-pressed',String(state.bilingual));update(state);}
    };
    root.onkeydown=event=>{
      const current=event.target.closest('[data-lc-type]');
      if(!current||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();const tabs=[...root.querySelectorAll('[data-lc-type]:not(:disabled)')];
      const index=tabs.indexOf(current),next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      tabs[next].focus();selectType(state,tabs[next]);
    };
    root.addEventListener('toggle',event=>{if(event.target instanceof HTMLDetailsElement)event.target.querySelector('summary')?.setAttribute('aria-expanded',String(event.target.open));},true);
  }
  window.LECCollections={mount};
})();
