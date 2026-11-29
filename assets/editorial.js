/* Catálogo de referências. Os dados editoriais permanecem em pubData, no HTML. */
(() => {
  'use strict';
  const categories={artigos:'Artigos em Periódicos',livros:'Livros e Coletâneas',anais:'Trabalhos em Anais de Eventos',academicos:'Monografias, Dissertações e Teses'};
  const eventTypes=new Set(['Resumo simples','Resumo expandido','Trabalho completo']);
  const make=(tag,className,text)=>{const node=document.createElement(tag);if(className)node.className=className;if(text)node.textContent=text;return node;};
  const webURL=value=>{try{const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:null;}catch{return null;}};
  window.publicationURL=d=>webURL(d.url)||(d.doi?(webURL(d.doi)||(/^10\.\d{4,9}\/\S+$/.test(d.doi)?'https://doi.org/'+d.doi:null)):null);
  function externalLink(url,className='pub-consult'){
    const a=make('a',className,'Consultar publicação ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';
    a.append(make('span','sr-only',' (abre em nova aba)'));return a;
  }
  function reference(d,className){
    return make('p',className,d.referencia);
  }
  // Busca e filtros: o estado vive aqui; os chips de categoria chamam applyPubFilters via filterPub().
  const norm=value=>String(value??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
  const memberName=id=>(typeof bios!=='undefined'&&bios[id]?.name)||id;
  const year=d=>Number.parseInt(d.ano,10)||0;
  const byName=name=>name.replace(/^(Profa?\.\s*)?((Dra?|Ma|Me)\.\s*)?/,'');
  const state={categoria:'todas',q:'',assunto:'',membro:'',de:'',ate:''};
  const $=id=>document.getElementById(id);
  const valid=()=>Object.entries(pubData).filter(([,d])=>typeof d.referencia==='string'&&d.referencia.trim()&&categories[d.categoria]);
  // Palavras juntas = todas; OU separa alternativas; -termo ou NÃO termo exclui; "aspas" = expressão exata.
  function parseQuery(query){
    const groups=[[]];let negateNext=false;
    for(const m of query.matchAll(/(-?)"([^"]*)"|(\S+)/g)){
      let term=m[2]??m[3],neg=!!m[1]||negateNext;negateNext=false;
      if(m[3]){const word=norm(m[3]);
        if(['ou','or','|'].includes(word)){groups.push([]);continue;}
        if(['e','and','&'].includes(word))continue;
        if(['nao','not'].includes(word)){negateNext=true;continue;}
        if(term.length>1&&term.startsWith('-')){neg=true;term=term.slice(1);}
      }
      term=norm(term).trim();if(term)groups[groups.length-1].push({neg,term});
    }
    return groups.filter(group=>group.length);
  }
  function haystack(d){
    return norm([d.title,d.autor,d.orientador,d.instituicao,d.curso,d.tipo,d.subtipo,d.ano,d.referencia,d.resumo,...(d.palavrasChave||[]),...(d.assuntos||[]),...(d.membros||[]).map(memberName)].filter(Boolean).join(' '));
  }
  function matches(d,groups){
    if(state.categoria!=='todas'&&d.categoria!==state.categoria)return false;
    if(state.assunto&&!(d.assuntos||[]).includes(state.assunto))return false;
    if(state.membro&&!(d.membros||[]).includes(state.membro))return false;
    if(state.de&&year(d)<Number(state.de))return false;
    if(state.ate&&year(d)>Number(state.ate))return false;
    if(!groups.length)return true;
    const text=haystack(d);
    return groups.some(group=>group.every(({neg,term})=>text.includes(term)!==neg));
  }
  function sorted(entries){
    const order=$('pub-ordem')?.value||'recentes',byTitle=(a,b)=>a[1].title.localeCompare(b[1].title,'pt-BR');
    return entries.sort(order==='titulo'?byTitle:(a,b)=>(order==='antigos'?year(a[1])-year(b[1]):year(b[1])-year(a[1]))||byTitle(a,b));
  }
  function row(key,d){
    const visualType=d.tipo==='TCC'?'tcc':/dissertação|tese/i.test(d.tipo||'')?'tese':d.categoria==='artigos'?'art':null;
    const article=make('article','pub-row'+(visualType?' '+visualType:''));article.dataset.tipo=d.categoria;article.setAttribute('aria-label',d.title);
    const meta=make('div','pub-header');meta.append(make('span','pub-type-badge'+(visualType?' pt-'+visualType:''),d.tipo||categories[d.categoria]));
    if(d.ano)meta.append(make('span','pub-year',d.ano));
    if(d.categoria==='anais'&&eventTypes.has(d.subtipo))meta.append(make('span','pub-event-type',d.subtipo));
    article.append(meta);
    const url=publicationURL(d);
    if(url){
      article.append(make('h3','pub-title',d.title));
      const metadata=make('p','pub-meta');
      const parts=[d.autor,d.orientador?'Orientação: '+d.orientador:null,d.curso,d.instituicao].filter(Boolean);
      if(parts.length)metadata.append(document.createTextNode(parts.join(' — ')+' '));
      metadata.append(externalLink(url,'doi'));article.append(metadata);
    }else article.append(reference(d,'pub-reference'));
    if(d.assuntos?.length)article.append(make('p','pub-subjects','Assuntos: '+d.assuntos.join(', ')));
    const button=make('button','read-more pub-detail-btn','Ver resumo e detalhes →');button.type='button';button.dataset.pubKey=key;button.addEventListener('click',()=>openPubDetail(key));article.append(button);
    return article;
  }
  function fillSelect(id,options){
    const select=$(id);if(!select)return;const current=select.value;
    select.replaceChildren(select.options[0]);
    for(const [value,label] of options)select.append(new Option(label,value));
    select.value=options.some(([value])=>value===current)?current:'';
  }
  function fillControls(entries){
    const data=entries.map(([,d])=>d);
    fillSelect('pub-assunto',[...new Set(data.flatMap(d=>d.assuntos||[]))].sort((a,b)=>a.localeCompare(b,'pt-BR')).map(a=>[a,a]));
    fillSelect('pub-membro',[...new Set(data.flatMap(d=>d.membros||[]))].map(id=>[id,memberName(id)]).sort((a,b)=>byName(a[1]).localeCompare(byName(b[1]),'pt-BR')));
    const years=[...new Set(data.map(year).filter(Boolean))].sort((a,b)=>a-b).map(y=>[String(y),String(y)]);
    fillSelect('pub-ano-de',years);fillSelect('pub-ano-ate',[...years].reverse());
  }
  window.applyPubFilters=tipo=>{
    if(tipo)state.categoria=tipo;
    const host=$('publication-list');if(!host)return;
    const entries=valid(),groups=parseQuery(state.q),shown=sorted(entries.filter(([,d])=>matches(d,groups)));
    host.replaceChildren(...shown.map(([key,d])=>row(key,d)));
    const total=entries.length,searching=Boolean(state.q.trim()||state.assunto||state.membro||state.de||state.ate);
    $('pub-count').textContent=`${shown.length} de ${total} ${total===1?'referência':'referências'}`;
    const empty=$('pub-no-results');empty.hidden=shown.length!==0;
    empty.querySelector('h2').textContent=searching?'Nenhuma referência encontrada':'Nenhum registro nesta categoria';
    empty.querySelector('p').textContent=searching?'Revise os termos da busca ou limpe os filtros.':'Novas referências serão incluídas após a conferência dos dados.';
    const clear=$('pub-limpar');if(clear)clear.hidden=!searching&&state.categoria==='todas';
  };
  window.renderPublications=()=>{
    const entries=valid();fillControls(entries);
    $('pub-catalog-summary').textContent=`${entries.length} ${entries.length===1?'referência cadastrada':'referências cadastradas'}.`;
    applyPubFilters();
  };
  const bind=(id,key,event='change')=>$(id)?.addEventListener(event,e=>{state[key]=e.target.value;applyPubFilters();});
  bind('pub-q','q','input');bind('pub-assunto','assunto');bind('pub-membro','membro');bind('pub-ano-de','de');bind('pub-ano-ate','ate');
  $('pub-ordem')?.addEventListener('change',()=>applyPubFilters());
  $('pub-limpar')?.addEventListener('click',()=>{
    Object.assign(state,{q:'',assunto:'',membro:'',de:'',ate:''});
    for(const id of ['pub-q','pub-assunto','pub-membro','pub-ano-de','pub-ano-ate'])if($(id))$(id).value='';
    if($('pub-ordem'))$('pub-ordem').value='recentes';
    const all=document.querySelector('.pub-chip[data-filter="todas"]');filterPub(all,'todas');
    $('pub-q')?.focus();
  });
  window.renderPublicationDetail=key=>{
    const d=pubData[key];if(!d)return;
    lastFocusedElement=document.activeElement;
    document.getElementById('pubModalTitle').textContent=d.title;
    const body=document.getElementById('pubModalBody');body.replaceChildren();
    const meta=make('div','pub-meta-row');
    if(d.tipo)meta.append(make('span','pub-meta-tag tipo',d.tipo));if(d.ano)meta.append(make('span','pub-meta-tag ano',d.ano));
    if(d.categoria==='anais'&&eventTypes.has(d.subtipo))meta.append(make('span','pub-event-type',d.subtipo));
    body.append(meta);
    const fields=make('div','pub-details-fields');
    for(const [label,value] of [['Autoria',d.autor],['Orientador',d.orientador],['Instituição',d.instituicao],['Curso',d.curso],['Data',d.data],['Assuntos',d.assuntos?.join(', ')],['Membros do LECMARQ',d.membros?.map(memberName).join(', ')]])if(value){const line=make('p');line.append(make('strong','',label+': '),document.createTextNode(value));fields.append(line);}
    if(fields.childElementCount)body.append(fields);
    if(d.palavrasChave?.length){const keywords=make('div','pub-keywords');d.palavrasChave.forEach(word=>keywords.append(make('span','pub-meta-tag',word)));body.append(keywords);}
    if(d.referencia)body.append(make('h3','pub-resumo-label','Referência'),reference(d,'pub-citation'));
    body.append(make('div','modal-divider'),make('h3','pub-resumo-label','Resumo'));
    if(d.resumo){
      body.append(make('div','pub-resumo',d.resumo));
      if(d.resumoOrigem==='sintese')body.append(make('p','pub-resumo-note','Síntese elaborada pelo LECMARQ a partir do resumo original. Consulte a publicação para o texto integral.'));
    }else body.append(make('p','pub-resumo-note','Resumo em preparação. Consulte a publicação para mais informações.'));
    const url=publicationURL(d);if(url){const links=make('div','pub-link-row');links.append(externalLink(url));body.append(links);}
    const modal=document.getElementById('pubModal');setDialogState(modal,true);modal.querySelector('.modal-close').focus();document.addEventListener('keydown',trapPubModal);
  };
  renderPublications();
})();
