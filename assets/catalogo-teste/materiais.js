/* Materiais de consulta: página interna de cada cadeia material.
   Os dados abaixo são editados pelo painel (admin/), em "Materiais de consulta — cadeias materiais".
   Enquanto "fichas" estiver vazio, a página mostra o catálogo em preparação e os campos previstos. */
(() => {
  const materiais = [
    {
      id: 'ceramicas',
      nome: 'Cerâmicas',
      status: 'Em preparação',
      intro: 'Fragmentos e recipientes cerâmicos, com atributos de pasta, antiplástico, técnica de manufatura, queima, tratamento de superfície e forma.',
      aviso: 'As fichas de referência serão inseridas gradualmente, após a conferência das informações, das imagens e das fontes.',
      campos: ['Parte do recipiente', 'Pasta', 'Antiplástico', 'Técnica de manufatura', 'Queima', 'Tratamento de superfície', 'Decoração', 'Forma', 'Espessura e dimensões', 'Imagem', 'Referências'],
      organizacao: [
        { termo: 'Técnica de manufatura', texto: 'Modelagem, acordelamento ou torno, conforme os vestígios preservados na parede e na base.' },
        { termo: 'Tratamento de superfície', texto: 'Alisamento, polimento, banho ou engobo, observados nas faces interna e externa.' },
        { termo: 'Decoração', texto: 'Técnicas plásticas, como incisão, escovado e ponteado, e técnicas pintadas.' },
        { termo: 'Forma', texto: 'Reconstituição a partir de bordas e bases, apenas quando o fragmento permitir.' }
      ],
      observar: [
        { termo: 'Borda e lábio', texto: 'Perfil, inclinação, espessura e diâmetro estimado, quando possível.' },
        { termo: 'Parede', texto: 'Espessura, marcas de roletes ou de torno e fraturas de união.' },
        { termo: 'Base', texto: 'Perfil de assentamento: plana, côncava, convexa ou com pé.' },
        { termo: 'Pasta e antiplástico', texto: 'Cor, textura e tipo de antiplástico, como mineral, caco moído ou carvão.' },
        { termo: 'Queima', texto: 'Coloração do núcleo e das faces, indicando condições de queima.' },
        { termo: 'Superfície', texto: 'Tratamento, decoração e marcas de uso, como fuligem e desgaste.' }
      ],
      referencias: [],
      fichas: []
    },
    {
      id: 'loucas',
      nome: 'Louças brancas',
      status: 'Em preparação',
      intro: 'Faianças, faianças finas e porcelanas, com classificação por pasta, vidrado, técnica decorativa, forma e marcas de fabricante.',
      aviso: 'As fichas de referência serão inseridas gradualmente, após a conferência das informações, das imagens e das fontes.',
      campos: ['Classe de louça', 'Pasta', 'Vidrado', 'Técnica decorativa', 'Motivo e cores', 'Forma', 'Parte da peça', 'Marca de fabricante', 'Imagem', 'Referências'],
      organizacao: [
        { termo: 'Faiança', texto: 'Pasta porosa, recoberta por vidrado opaco.' },
        { termo: 'Faiança fina', texto: 'Pasta clara e vidrado transparente; inclui variedades identificadas pela cor do vidrado e pela decoração.' },
        { termo: 'Porcelana', texto: 'Pasta vitrificada, compacta e, em geral, translúcida.' },
        { termo: 'Técnicas decorativas', texto: 'Pintura à mão, impressão por transferência, borda decorada (shell edge), faixas e frisos, esponjado e carimbo.' }
      ],
      observar: [
        { termo: 'Pasta', texto: 'Cor, porosidade e compacidade na fratura.' },
        { termo: 'Vidrado', texto: 'Opacidade, cor e acúmulos nas reentrâncias e na base.' },
        { termo: 'Decoração', texto: 'Técnica, motivo, cores e posição na peça.' },
        { termo: 'Forma e parte', texto: 'Borda, corpo ou base de pratos, tigelas, xícaras, pires e outras peças.' },
        { termo: 'Marcas', texto: 'Carimbos, impressões ou inscrições de fabricante, geralmente no fundo.' }
      ],
      referencias: [],
      fichas: []
    },
    {
      id: 'gres',
      nome: 'Grés',
      status: 'Em preparação',
      intro: 'Recipientes de grés, como botijas e garrafas, com atributos de pasta, vidrado, técnica de fabrico, forma e marcas ou carimbos de fabricante.',
      aviso: 'As fichas de referência serão inseridas gradualmente, após a conferência das informações, das imagens e das fontes.',
      campos: ['Forma do recipiente', 'Parte do recipiente', 'Pasta', 'Vidrado interno', 'Vidrado externo', 'Técnica de fabrico', 'Marcas e carimbos', 'Dimensões', 'Imagem', 'Referências'],
      organizacao: [
        { termo: 'Forma', texto: 'Botijas, garrafas, potes e outros recipientes, identificados pelo perfil preservado.' },
        { termo: 'Vidrado', texto: 'Tipo, cor e textura do vidrado, nas faces interna e externa, quando identificável.' },
        { termo: 'Fabrico', texto: 'Torno ou molde, conforme as marcas preservadas.' },
        { termo: 'Marcas', texto: 'Carimbos, selos e inscrições de fabricante ou de conteúdo.' }
      ],
      observar: [
        { termo: 'Pasta', texto: 'Cor, compacidade e grau de vitrificação na fratura.' },
        { termo: 'Vidrado', texto: 'Cor, brilho, textura e extensão da cobertura.' },
        { termo: 'Gargalo e boca', texto: 'Perfil do lábio e do anel, e indícios de tampa ou rolha.' },
        { termo: 'Corpo e base', texto: 'Perfil, alças, linhas de torno e marcas de apoio na queima.' },
        { termo: 'Marcas', texto: 'Carimbos, inscrições e numerações.' }
      ],
      referencias: [],
      fichas: []
    },
    {
      id: 'vidros',
      nome: 'Vidros',
      status: 'Em preparação',
      intro: 'Recipientes e fragmentos de vidro, com atributos de cor, técnica de fabrico, forma, acabamento do gargalo, base e marcas.',
      aviso: 'As fichas de referência serão inseridas gradualmente, após a conferência das informações, das imagens e das fontes.',
      campos: ['Família cromática', 'Forma do recipiente', 'Parte do recipiente', 'Técnica de fabrico', 'Acabamento do gargalo', 'Base', 'Marcas e inscrições', 'Dimensões', 'Imagem', 'Referências'],
      organizacao: [
        { termo: 'Famílias cromáticas', texto: 'Agrupamento visual por cor, sem atribuir função, composição ou datação pela cor isolada.' },
        { termo: 'Formas de recipiente', texto: 'Frascos, garrafas, potes, cantis e outras formas identificadas.' },
        { termo: 'Técnica de fabrico', texto: 'Sopro livre, sopro em molde ou fabrico mecânico, conforme as marcas preservadas.' },
        { termo: 'Outras categorias', texto: 'Vidro de mesa, vidro plano e fechos, segundo a terminologia de Jones e Sullivan (1989).' }
      ],
      observar: [
        { termo: 'Lábio e acabamento', texto: 'Boca, perfil do anel, indícios de rolha ou tampa, rebarbas e acabamento por ferramenta.' },
        { termo: 'Gargalo', texto: 'Perfil cilíndrico ou afunilado, extensão, espessura, costuras e união com o ombro.' },
        { termo: 'Ombro e corpo', texto: 'Seção circular, oval ou quadrangular; painéis, relevos, inscrições e marcas de molde.' },
        { termo: 'Calcanhar e base', texto: 'Perfil de assentamento, fundo elevado (push-up), cicatriz de pontel, marcas de válvula, letras, números e símbolos.' },
        { termo: 'Posição indeterminada', texto: 'Registrar como parede ou vidro curvo, ou vidro plano não determinado, descrevendo apenas o que está preservado.' }
      ],
      referencias: [
        'JONES, Olive; SULLIVAN, Catherine. **The Parks Canada glass glossary**: for the description of containers, tableware, flat glass, and closures. Revised edition. Ottawa: National Historic Parks and Sites, Canadian Parks Service, Environment Canada, 1989.',
        'LINDSEY, Bill. **Historic Glass Bottle Identification & Information Website**. [S. l.]: Society for Historical Archaeology, 2026. Disponível em: https://secure-sha.org/bottle/. Acesso em: 24 out. 2026.'
      ],
      fichas: []
    },
    {
      id: 'metais',
      nome: 'Metais',
      status: 'Em preparação',
      intro: 'Objetos e fragmentos metálicos, com identificação do material, técnica de fabrico, função, estado de conservação e marcas.',
      aviso: 'As fichas de referência serão inseridas gradualmente, após a conferência das informações, das imagens e das fontes.',
      campos: ['Material', 'Objeto', 'Categoria funcional', 'Técnica de fabrico', 'Estado de conservação', 'Marcas e inscrições', 'Dimensões e peso', 'Imagem', 'Referências'],
      organizacao: [
        { termo: 'Metais ferrosos', texto: 'Ferro e aço, como cravos, pregos, ferragens e ferramentas.' },
        { termo: 'Ligas de cobre', texto: 'Bronze e latão, como botões, fivelas, dedais e adornos.' },
        { termo: 'Chumbo e estanho', texto: 'Projéteis, chumbadas, selos e utensílios.' },
        { termo: 'Outros metais', texto: 'Peças de outros metais e ligas, identificadas quando possível.' }
      ],
      observar: [
        { termo: 'Material', texto: 'Cor do metal e dos produtos de corrosão, e resposta ao ímã.' },
        { termo: 'Técnica de fabrico', texto: 'Forjamento, fundição, laminação ou estampagem.' },
        { termo: 'Função', texto: 'Categoria funcional, quando identificável: construção, vestuário, armamento, utensílios e outras.' },
        { termo: 'Conservação', texto: 'Corrosão, fragmentação e intervenções anteriores.' },
        { termo: 'Marcas', texto: 'Inscrições, carimbos, numerações e decoração.' }
      ],
      referencias: [],
      fichas: []
    },
    {
      id: 'liticos',
      nome: 'Líticos',
      status: 'Em preparação',
      intro: 'Artefatos lascados e polidos, com matéria-prima, técnica, categoria tecnológica e atributos de lascamento.',
      aviso: 'As fichas de referência serão inseridas gradualmente, após a conferência das informações, das imagens e das fontes.',
      campos: ['Matéria-prima', 'Técnica', 'Categoria tecnológica', 'Atributos de lascamento', 'Córtex', 'Marcas de uso', 'Alterações', 'Dimensões', 'Imagem', 'Referências'],
      organizacao: [
        { termo: 'Lascados', texto: 'Núcleos, lascas, instrumentos e resíduos de lascamento.' },
        { termo: 'Polidos', texto: 'Lâminas, mãos de pilão e outros artefatos com superfícies polidas.' },
        { termo: 'Pederneiras', texto: 'Peças usadas em armas de fogo de pederneira, em contextos históricos.' }
      ],
      observar: [
        { termo: 'Matéria-prima', texto: 'Tipo de rocha, cor, textura e presença de córtex.' },
        { termo: 'Técnica', texto: 'Percussão, pressão ou polimento, conforme os negativos e as superfícies.' },
        { termo: 'Categoria tecnológica', texto: 'Núcleo, lasca, instrumento ou resíduo.' },
        { termo: 'Atributos de lascamento', texto: 'Talão, bulbo, negativos e retoques.' },
        { termo: 'Uso e alterações', texto: 'Marcas de uso, fraturas e alterações térmicas.' }
      ],
      referencias: [],
      fichas: []
    }
  ];

  const host = document.getElementById('cat-reference-host');
  if (!host) return;
  // Na versão de teste, catalogo.js já colocou aqui o catálogo de vidros e o exemplo de louças brancas.
  const reference = host.querySelector('#cat-reference');
  const fullCatalog = !reference ? {} : { vidros: ['reference', 'Disponível'], loucas: ['whiteware', 'Exemplo em teste'] };

  const section = document.createElement('section');
  section.id = 'cat-material-prep';
  section.className = 'cat-material-prep';
  section.setAttribute('aria-labelledby', 'cat-material-title');
  section.hidden = true;
  host.append(section);

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const arr = value => Array.isArray(value) ? value : [];
  // Referências: texto simples; **trecho** vira negrito e endereços viram links.
  const referencia = text => esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/https?:\/\/[^\s<]+?(?=[.,;]?(?:\s|$))/g, url => `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}<span class="sr-only"> (abre em nova aba)</span></a>`);
  const localImage = src => typeof src === 'string' && /^assets\/[\w/ .()-]+\.(?:webp|jpe?g|png)$/i.test(src) && !src.includes('..');
  const lista = itens => `<dl>${arr(itens).filter(i => i && i.termo).map(i => `<dt>${esc(i.termo)}</dt><dd>${esc(i.texto)}</dd>`).join('')}</dl>`;
  const nav = atual => `<nav class="cat-type-tabs cat-material-nav" aria-label="Cadeias materiais">${materiais.map(m => {
    const [view, status] = m.id === atual ? [] : fullCatalog[m.id] || [];
    const atributo = view ? `data-cat-view="${view}"` : `data-material-open="${esc(m.id)}"`;
    return `<button type="button" ${atributo}${m.id === atual ? ' aria-current="true"' : ''}>${esc(m.nome)}<span>${esc(status || m.status || 'Em preparação')}</span></button>`;
  }).join('')}</nav>`;
  const ficha = f => `<article class="lec-card cat-material-ficha">${localImage(f.imagem) && f.alt ? `<figure><img src="${esc(f.imagem)}" alt="${esc(f.alt)}" loading="lazy" decoding="async">${f.legenda ? `<figcaption class="cat-source">${esc(f.legenda)}</figcaption>` : ''}</figure>` : ''}
    <h4>${esc(f.titulo)}</h4>${lista(arr(f.atributos).map(a => ({ termo: a.campo, texto: a.valor })))}${f.fonte ? `<p class="cat-source">Fonte: ${esc(f.fonte)}</p>` : ''}</article>`;

  function render(id) {
    const m = materiais.find(item => item.id === id) || materiais[0];
    const fichas = arr(m.fichas).filter(f => f && f.titulo);
    const status = m.status || 'Em preparação';
    section.innerHTML = `<nav class="cat-breadcrumb" aria-label="Caminho de navegação"><ol><li><a href="#pesquisa" data-cat-view="research">Pesquisa</a></li><li><a href="#pesquisa" data-cat-view="materials">Materiais de consulta</a></li><li aria-current="page">${esc(m.nome)}</li></ol></nav>
      <header class="cat-section-head"><h2 id="cat-material-title">${esc(m.nome)}</h2><p class="cat-intro">${esc(m.intro)}</p></header>
      ${nav(m.id)}
      <section class="lec-card lc-empty" aria-label="${esc('Catálogo — ' + status)}"><div><span class="lec-status">Catálogo — ${esc(status.toLowerCase())}</span><p>${esc(m.aviso)}</p>${fichas.length ? `<p>${fichas.length === 1 ? '1 ficha disponível' : fichas.length + ' fichas disponíveis'}.</p>` : ''}</div><div class="lc-field-preview"><h3>Campos previstos por ficha</h3><ul>${arr(m.campos).map(campo => `<li>${esc(campo)}</li>`).join('')}</ul></div></section>
      ${fichas.length ? `<section class="cat-material-fichas" aria-labelledby="cat-material-fichas"><h3 id="cat-material-fichas">Fichas de referência</h3><div class="cat-material-fichas-grid">${fichas.map(ficha).join('')}</div></section>` : ''}
      <section class="cat-guide" aria-labelledby="cat-material-org"><h3 id="cat-material-org">Organização do catálogo</h3>${lista(m.organizacao)}</section>
      <section class="cat-guide" aria-labelledby="cat-material-obs"><h3 id="cat-material-obs">O que observar no fragmento</h3>${lista(m.observar)}</section>
      <section class="cat-bibliography" aria-labelledby="cat-material-ref"><h3 id="cat-material-ref">Referências bibliográficas</h3>${arr(m.referencias).length ? arr(m.referencias).map(ref => `<p>${referencia(ref)}</p>`).join('') : '<p class="cat-source">Em preparação. As referências serão indicadas com as fichas do catálogo.</p>'}</section>`;
  }

  function sync() {
    const [, id, fichas] = location.hash.match(/^#consulta\/([a-z-]+)(\/fichas)?$/) || [];
    const material = materiais.find(item => item.id === id)
      || (reference ? materiais.find(item => item.id === 'vidros') : materiais[0]);
    const view = !fichas && fullCatalog[material.id]?.[0];
    section.hidden = Boolean(view);
    if (reference) reference.hidden = !view;
    if (view) {
      window.LECSetReferenceMaterial(view === 'whiteware' ? 'whiteware' : 'glass');
    } else {
      render(material.id);
    }
  }

  function open(id, { keepFocus = false } = {}) {
    go('consulta', navFor('pesquisa'), {
      fragment: `consulta/${id}`, focusHeading: false, scroll: !keepFocus
    });
    if (!keepFocus) {
      const heading = host.querySelector(section.hidden ? '#cat-glass-title' : '#cat-material-title');
      if (!heading) return; // um arquivo por seção: o navegador já está indo para a página dos materiais
      heading.tabIndex = -1;
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-material-open]');
    if (!button) return;
    event.preventDefault();
    open(button.dataset.materialOpen);
  });
  window.LECMaterials = { open, sync };
  // O primeiro go() acontece antes de carregar os scripts dos catálogos.
  if (document.getElementById('consulta').classList.contains('active')) sync();
})();
