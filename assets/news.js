/* Enriquece apenas as notícias existentes. O HTML continua sendo a fonte de dados. */
(() => {
  'use strict';
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const text = node => node ? node.textContent.trim() : '';
  const sources = [...document.querySelectorAll('.page[id^="news-"] .news-article')];
  const posts = sources.map(article => {
    const page = article.closest('.page');
    const heading = article.querySelector('.news-article-title');
    const date = article.querySelector('time[datetime]');
    const cover = article.querySelector('.news-article-cover, .news-cover');
    const card = [...document.querySelectorAll('#home .card-item')].find(item =>
      [...item.querySelectorAll('a[href]')].some(a => ['#' + page.id, window.LEC_FILES?.[page.id]].includes(a.getAttribute('href'))));
    return {
      page, article, heading, id: page.id, title: text(heading),
      category: text(article.querySelector('.news-article-kicker')),
      date: date ? date.getAttribute('datetime') : '', dateText: text(date),
      author: text(article.querySelector('[rel="author"]')),
      summary: text(article.querySelector('.news-article-summary')) || text(card?.querySelector('.card-desc')),
      body: article.querySelector('.news-article-body'), cover,
      links: [...article.querySelectorAll('.news-article-footer > a')],
      tags: (text(article.querySelector('.news-tags')).match(/#[^\s#]+/g) || []),
    };
  }).filter(post => post.heading && post.body);
  // Página Notícias: os mesmos blocos dos Destaques, já ordenados do mais recente ao mais antigo.
  const newsList = document.getElementById('news-list');
  if (newsList) {
    const cards = [...document.querySelectorAll('#home .news-card')].map(card => card.cloneNode(true));
    if (cards.length) newsList.append(...cards);
    else newsList.append(make('p', 'sobre-text', 'Nenhuma notícia publicada até o momento.'));
  }
  if (!posts.length) return;
  const ordered = [...posts].sort((a,b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
  const originalMeta = new Map();
  const metaKeys = ['description','og:title','og:description','og:type','og:image','og:image:alt'];
  for (const key of metaKeys) {
    const node = document.head.querySelector(key.startsWith('og:') ? `meta[property="${key}"]` : `meta[name="${key}"]`);
    originalMeta.set(key, node ? node.getAttribute('content') : null);
  }
  function setMeta(key, value) {
    const attr = key.startsWith('og:') ? 'property' : 'name';
    let node = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!value) { if (node) node.remove(); return; }
    if (!node) { node = document.createElement('meta'); node.setAttribute(attr,key); document.head.append(node); }
    node.setAttribute('content',value);
  }
  function formattedDate(post) {
    // Meio-dia local evita deslocamento de dia ao interpretar uma data sem horário.
    const date = /^\d{4}-\d{2}-\d{2}$/.test(post.date) ? new Date(post.date+'T12:00:00') : new Date(post.date);
    return Number.isNaN(date.valueOf()) ? post.dateText : date.toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'});
  }
  function time(post, className) {
    if (!post.date && !post.dateText) return null;
    const node = make('time',className,formattedDate(post));
    if (post.date) node.dateTime = post.date;
    return node;
  }
  function link(post, className) {
    const a = make('a',className);
    a.href = '#' + post.id;
    a.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault(); go(post.id,navFor('home'));
    });
    return a;
  }
  function homeLink(label, className) {
    const a = make('a',className,label); a.href='#home';
    a.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault(); go('home',navFor('home'));
    });
    return a;
  }
  function arrow(label) {
    const span=make('span','',label+' '), glyph=make('span','news-arrow','→');
    glyph.setAttribute('aria-hidden','true'); span.append(glyph); return span;
  }
  function thumbnail(post) {
    const source=post.cover?.querySelector('img');
    if (!source) return null;
    const img=source.cloneNode(false); img.removeAttribute('id'); img.alt='';
    img.loading='lazy'; img.removeAttribute('width'); img.removeAttribute('height');
    return img;
  }
  function navigationCard(post, label) {
    const a=link(post,'lec-card lec-card--interactive');
    a.append(make('span','lec-card__action',label),make('span','lec-card__title',post.title));
    return a;
  }
  function recentModule(items) {
    if (items.length < 2) return null;
    const aside=make('aside','news-aside'); aside.setAttribute('aria-label','Mais notícias');
    const module=make('section','lec-card');
    module.append(make('h2','news-section-title','Mais notícias'));
    const list=make('ul','news-recent-list'); list.setAttribute('role','list');
    for (const post of items) {
      const li=make('li'), a=link(post,'news-recent-link'), img=thumbnail(post), label=make('span');
      if (img) a.append(img);
      const date=time(post,'news-link-date'); if(date) label.append(date);
      label.append(make('span','news-recent-title',post.title));
      const glyph=make('span','news-arrow','→'); glyph.setAttribute('aria-hidden','true');
      a.append(label,glyph); li.append(a); list.append(li);
    }
    const all=make('a','news-all'); all.href='#noticias'; all.append(arrow('Ver todas as notícias'));
    all.addEventListener('click',event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault(); go('noticias',navFor('home'));
    });
    module.append(list,all); aside.append(module); return aside;
  }
  for (const post of posts) {
    SITE_PAGES.add(post.id);
    post.page.classList.add('news-detail');
    // A faixa da seção não compete com o único h1 do artigo.
    post.page.querySelectorAll(':scope > .page-header h1').forEach(old => {
      const label=make('p',old.className,old.textContent); old.replaceWith(label);
    });
    const wrap=post.page.querySelector('.news-article-wrap');
    const layout=make('div','news-layout');
    const article=post.article;
    const header=make('header','news-article-header');
    const breadcrumb=make('nav','news-breadcrumb'); breadcrumb.setAttribute('aria-label','Breadcrumb');
    const current=make('span','',post.title); current.setAttribute('aria-current','page');
    const separator=make('span','','›'); separator.setAttribute('aria-hidden','true');
    breadcrumb.append(homeLink('Início'),separator,current);
    article.replaceChildren(breadcrumb,header);
    if(post.category) header.append(make('p','news-article-kicker',post.category));
    const h1=make('h1','news-article-title',post.title); h1.id=post.heading.id||post.id+'-title'; h1.tabIndex=-1;
    article.setAttribute('aria-labelledby',h1.id); header.append(h1);
    if(post.summary) header.append(make('p','news-article-summary',post.summary));
    const meta=make('div','news-meta'), date=time(post,'news-article-date');
    if(date) meta.append(date);
    if(post.author) meta.append(make('span','','Por '+post.author));
    const words=text(post.body).split(/\s+/u).filter(Boolean).length;
    if(words) meta.append(make('span','',`${Math.max(1,Math.ceil(words/200))} min de leitura`));
    if(meta.childElementCount) header.append(meta);
    if(post.cover) {post.cover.classList.add('news-cover'); header.append(post.cover);}
    article.append(post.body);
    if(post.tags.length || post.links.length) {
      const footer=make('footer','news-article-footer'), tags=make('div','news-tags');
      footer.append(...post.links);
      tags.setAttribute('aria-label','Temas');
      tags.append(make('span','news-tags-label','Temas:'));
      for(const tag of post.tags) tags.append(make('span','news-tag',tag));
      if(post.tags.length) footer.append(tags);
      article.append(footer);
    }
    const index=ordered.indexOf(post), previous=ordered[index+1], next=ordered[index-1];
    const reserved=new Set([post,previous,next].filter(Boolean));
    const available=ordered.filter(p=>!reserved.has(p));
    // Reserva cartões distintos para Continue lendo quando há notícias suficientes.
    const sideCount=available.length>=4 ? Math.min(5,available.length-2) : available.length>=2 ? available.length : 0;
    const sidePosts=available.slice(0,sideCount);
    const related=available.filter(p=>!sidePosts.includes(p)).sort((a,b)=> {
      const affinity=p=>(post.category&&p.category===post.category?1:0)+p.tags.filter(t=>post.tags.includes(t)).length;
      return affinity(b)-affinity(a);
    }).slice(0,3);
    if(previous||next) {
      const nav=make('nav','news-neighbors'); nav.setAttribute('aria-label','Navegação entre notícias');
      if(previous) nav.append(navigationCard(previous,'← Anterior'));
      if(next) nav.append(navigationCard(next,'Próxima →'));
      article.append(nav);
    }
    if(related.length>=2) {
      const section=make('section','news-continue'), title=make('h2','news-section-title','Continue lendo');
      const grid=make('div','news-continue-grid');
      for(const item of related) {
        const a=link(item,'lec-card lec-card--interactive'), img=thumbnail(item), date=time(item,'news-link-date');
        if(img) a.append(img); if(date) a.append(date);
        a.append(make('span','lec-card__title',item.title)); grid.append(a);
      }
      section.append(title,grid); article.append(section);
    }
    // Saída clara ao fim da leitura, mesmo quando só existe uma notícia.
    const back=homeLink('','news-back-link'), backGlyph=make('span','','←');
    backGlyph.setAttribute('aria-hidden','true'); back.append(backGlyph,'Voltar para o início'); article.append(back);
    layout.append(article);
    const aside=recentModule(sidePosts); if(aside) layout.append(aside);
    wrap.replaceChildren(layout);
    post.body.querySelectorAll('table').forEach(table=> {
      const scroller=make('div','news-table-scroll'); scroller.tabIndex=0;
      scroller.setAttribute('role','region'); scroller.setAttribute('aria-label',text(table.querySelector('caption'))||'Tabela do artigo — rolagem horizontal');
      table.before(scroller); scroller.append(table);
    });
    post.body.querySelectorAll('.references,.referencias').forEach(node=>node.lang='pt-BR');
  }
  // O mesmo padrão de diálogo nativo do catálogo, independente na entrada principal.
  const photoLinks=[];
  for(const post of posts) for(const img of post.article.querySelectorAll('.news-cover img,.news-article-body img')) {
    if(!img.getAttribute('alt')) continue;
    img.loading='lazy';
    const existing=img.closest('a');
    if(existing && existing.getAttribute('href')!==img.getAttribute('src')) continue;
    const a=existing||make('a'); a.classList.add('news-photo'); a.href=img.getAttribute('src');
    a.setAttribute('aria-label','Ampliar imagem: '+img.alt);
    if(!existing) {img.before(a); a.append(img);}
    photoLinks.push(a);
  }
  if(photoLinks.length) {
    const dialog=make('dialog','news-lightbox'); dialog.setAttribute('aria-labelledby','news-photo-title'); dialog.setAttribute('aria-describedby','news-photo-caption');
    const head=make('div','news-lightbox-head'), title=make('h2','','Imagem do artigo'), close=make('button','','Fechar ×'), image=make('img'), caption=make('p');
    const error=make('p','','Não foi possível carregar a imagem. Feche esta janela e tente novamente.'); error.hidden=true; error.setAttribute('role','alert');
    title.id='news-photo-title'; caption.id='news-photo-caption'; close.type='button'; close.setAttribute('aria-label','Fechar imagem ampliada');
    head.append(title,close); dialog.append(head,image,caption,error); document.body.append(dialog);
    let opener=null;
    for(const a of photoLinks) a.addEventListener('click',event=> {
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
      event.preventDefault(); opener=a; const source=a.querySelector('img');
      image.hidden=false; error.hidden=true; image.alt=source.alt; image.src=a.href;
      caption.textContent=text(a.closest('figure')?.querySelector('figcaption'))||source.alt;
      dialog.showModal(); close.focus();
    });
    image.addEventListener('error',()=>{image.hidden=true;error.hidden=false;});
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('keydown',event=>{if(event.key==='Tab'){event.preventDefault();close.focus();}});
    dialog.addEventListener('close',()=>{image.removeAttribute('src');if(opener?.isConnected)opener.focus();});
  }
  function syncMetadata() {
    const page=document.querySelector('.page.active'), post=posts.find(p=>p.page===page);
    if(post) {
      const description=post.summary||text(post.body.querySelector('p'));
      document.title=post.title+' — Notícias — LECMARQ';
      setMeta('description',description);setMeta('og:title',post.title);setMeta('og:description',description);setMeta('og:type','article');
      const img=post.cover?.querySelector('img');
      setMeta('og:image',img?new URL(img.getAttribute('src'),document.baseURI).href:null);
      setMeta('og:image:alt',img?.alt||null);
    } else {
      for(const [key,value] of originalMeta) setMeta(key,value);
    }
  }
  new MutationObserver(syncMetadata).observe(document.getElementById('main'),{subtree:true,attributes:true,attributeFilter:['class']});
  syncMetadata();
})();
