/* Repertório experimental. A numeração dos arquivos preserva a rastreabilidade
   interna das imagens recebidas; não constitui atribuição de proveniência. */
(() => {
  const specimens = window.LECReferenceSpecimens || [];
  const root = document.getElementById('catalogo-teste');
  root.classList.add('catalogue-surface');
  // Versão publicada: mesma estrutura de projetos e coleções, sem catálogos de referência e com seções em estruturação.
  const publicMode = root.dataset.mode === 'publicacao';
  // Exemplo visual autorizado; não é registro de uma coleção nem desenho mensurado.
  const whitewareSample = window.LECWhitewareSample || { title:'', material:'', decoration:'', image:'', alt:'' };
  const projects = [
    { id:'cuo', name:'Projeto Casa Forte do Cuó', coordinator:'Prof. Dr. Abrahão Sanderson Nunes Fernandes da Silva', description:"Pesquisa arqueológica histórica sobre a Casa Forte do Cuó, em Caicó/RN, sítio associado ao início do povoamento colonizador no interior da então Capitania do Rio Grande. O registro dos materiais documentados será disponibilizado após conferência.", about:["Título oficial: Contribuições da Arqueologia Histórica para os Estudos e Socialização da Casa Forte do Cuó, Caicó/RN.","As ruínas da Casa Forte do Cuó correspondem a um sítio arqueológico histórico associado ao início do povoamento colonizador no interior da então Capitania do Rio Grande. A historiografia norte-rio-grandense do período colonial posiciona o monumento como já conhecido em 1683 (Macedo, 2004/2005) e indica que a casa forte teria funcionado como espaço de aquartelamento de tropas e de defesa e/ou ponto de partida de incursões contra os grupos indígenas da época (Medeiros Filho, 1984).","O projeto busca compreender o espaço da antiga fortificação e a estrutura de uma possível igreja, por meio de técnicas de escavação arqueológica, e prospectar uma área contígua ao sítio histórico, até a área da Ilha de Sant'Ana, para localizar e identificar outros sítios arqueológicos, relacionados ou não ao povoamento histórico do Seridó.","Objetivo geral: contribuir para o conhecimento histórico e arqueológico sobre a região de implantação da Casa Forte do Cuó, oportunizando informações que possam fomentar ações de gestão e socialização desse bem cultural.","Projeto de pesquisa em execução, registrado na UFRN sob o código PVF24288-2025, vinculado ao grupo de pesquisa Arqueologias, Territórios e Patrimônios e à linha de pesquisa Arqueologia e Territórios."], sites:["Casa Forte do Cuó, bairro Penedo, Caicó/RN","Área contígua ao sítio, até a Ilha de Sant'Ana (prospecção)"], period:"01/12/2025 a 30/11/2027", team:["Prof. Dr. Abrahão Sanderson Nunes Fernandes da Silva — Coordenação","Profa. Ma. Hozana Danize Lopes de Souza — Coordenação adjunta","Prof. Me. Kayann Gomes Batista — Coordenação adjunta","Roberto Airon Silva — Coordenação adjunta","Luciano de Souza Silva — Colaboração"], modalidade:'tipologias', collection:{typologies:[{id:'ceramicas',label:'Cerâmicas'},{id:'loucas',label:'Louças brancas',description:'Louças brancas: faiança, faiança fina e porcelana'},{id:'gres',label:'Grés'},{id:'vidros',label:'Vidros',reference:'glass'},{id:'metais',label:'Metais'},{id:'liticos',label:'Líticos'}],records:[],filters:[{key:'site',label:'Sítio'},{key:'form',label:'Forma'}]} },
    { id:'epigrafia', name:'Epigrafia latina - Lusitânia romana', coordinator:'Profa. Dra. Airan dos Santos Borges de Oliveira', description:"Pesquisa sobre mobilidade humana, circulação de materiais pétreos e epigrafia funerária na Lusitânia romana, entre os séculos I a.C. e III d.C., em parceria com a Universidade do Minho. Os registros da coleção estão em atualização.", about:["Título oficial: Mobilidade Regional, Cultura Material e Epigrafia Funerária na Hispania Romana: O Espaço Provincial da Lusitânia entre os Séculos I a.C. e III d.C.","O projeto investiga a mobilidade humana, a circulação de materiais construtivos e o fluxo de saberes artesanais no espaço provincial da Lusitânia entre os séculos I a.C. e III d.C. Afasta-se de interpretações historiográficas que concebiam as províncias ocidentais como periferias passivas e isoladas e fundamenta-se na História Antiga Global, na virada da mobilidade (mobility turn) e nas teorias da cultura material (emaranhamento cultural e agência dos objetos).","A fonte prioritária é o registro epigráfico funerário dos corpora digitais e impressos (Hispania Epigraphica Online — HEpOL; Epigraphik-Datenbank Clauss-Slaby — EDCS; Corpus Inscriptionum Latinarum, vol. II — CIL II; Ficheiro Epigráfico — FE), integrado a fontes geográfico-literárias antigas (Estrabão, Plínio, o Velho, e o Itinerário de Antonino) e a evidências litológicas, com ênfase na exploração de mármores do Anticlinal de Estremoz. O método prevê prospectar marcadores territoriais diretos (origo, domicilium, topônimos e etnônimos), georreferenciar trajetórias individuais e mapear as cadeias operatórias dos suportes pétreos.","Objetivo geral: mapear, catalogar e analisar a mobilidade humana, a circulação de materiais pétreos e o fluxo de saberes técnicos no espaço provincial da Lusitânia entre os séculos I a.C. e III d.C., a partir do exame integrado de fontes epigráficas funerárias, corpora geográfico-literários e evidências arqueométricas, no horizonte da História Antiga Global.","O projeto é desenvolvido no âmbito do LECMARQ/UFRN e integra o acordo de cooperação científica firmado entre a UFRN e a Universidade do Minho, com a participação da Profa. Dra. Fernanda Eugénia Puga de Magalhães (Departamento de História).","Projeto de pesquisa registrado na UFRN sob o código PVF25921-2026, vinculado ao grupo de pesquisa Arqueologias, Territórios e Patrimônios."], period:"01/12/2026 a 31/12/2028 (vigência planejada)", team:["Profa. Dra. Airan dos Santos Borges de Oliveira — Coordenação","Profa. Dra. Fernanda Eugénia Puga de Magalhães (Departamento de História) — Participação, no âmbito do acordo com a Universidade do Minho"], modalidade:'corpus-epigrafico', collection:{records:[],bilingual:false,bilingualToggle:false,filters:[{key:'inscriptionType',label:'Tipo de inscrição'},{key:'support',label:'Suporte'},{key:'findspot',label:'Local de achado'},{key:'chronology',label:'Cronologia'}]} },
    { id:'timbauba', name:'Projeto Timbaúba dos Gorgônios', coordinator:'Profa. Ma. Hozana Danize Lopes de Souza', description:"Pesquisa arqueológica histórica sobre a Fazenda Timbaúba dos Gorgônios, em Ouro Branco/RN, voltada à compreensão das transformações sociais, das práticas cotidianas e da construção da paisagem sertaneja a partir do século XIX. O registro dos materiais documentados será disponibilizado após conferência.", about:["Título oficial: Uma correlação entre local e global: a Fazenda Timbaúba dos Gorgônios e as transformações sociais no sertão do Seridó a partir do século XIX.","A Fazenda Timbaúba dos Gorgônios constitui um contexto de interesse para a Arqueologia Histórica do Seridó Potiguar, reunindo estruturas associadas aos espaços de habitação, trabalho e produção econômica sertaneja. O conjunto compreende a casa-sede e estruturas relacionadas às atividades produtivas, incluindo o beneficiamento do algodão e a criação de gado.","A pesquisa busca compreender as transformações sociais ocorridas no sertão do Seridó a partir do século XIX, considerando as relações entre as dinâmicas locais e os processos históricos de maior abrangência. A abordagem da Arqueologia da Paisagem contempla a implantação das edificações, sua relação com os recursos naturais e a distribuição espacial dos vestígios arqueológicos.","Objetivo geral: compreender, a partir da cultura material e da paisagem arqueológica da Fazenda Timbaúba dos Gorgônios, as transformações sociais e as relações entre os contextos local e global no sertão do Seridó a partir do século XIX.","Projeto de pesquisa de doutorado iniciado em 2025, vinculado ao Programa de Pós-Graduação em Arqueologia do Museu Nacional da Universidade Federal do Rio de Janeiro (PPGArq/MN/UFRJ), sob orientação do Prof. Dr. Marcos André Torres de Souza.","A pesquisa possui autorização do IPHAN publicada por meio da Portaria nº 5, de 19 de janeiro de 2026, com apoio institucional do Museu Câmara Cascudo da Universidade Federal do Rio Grande do Norte (MCC/UFRN).","Pesquisas anteriores: a Fazenda Timbaúba dos Gorgônios integrou o projeto \"Arqueologia em casas de fazenda na região Seridó: espacialidades, temporalidades e sociabilidades no sertão do Rio Grande do Norte\", coordenado pelo Prof. Dr. Abrahão Sanderson Nunes Fernandes da Silva, vinculado à UFRN e registrado sob os códigos PIF14762-2017 e PVF15135-2018. Os levantamentos realizados no âmbito desse projeto documentaram vestígios arqueológicos em superfície, contribuindo para o conhecimento da materialidade histórica das fazendas sertanejas."], sites:["Fazenda Timbaúba dos Gorgônios — Ouro Branco/RN"], period:"Iniciado em 2025", team:["Profa. Ma. Hozana Danize Lopes de Souza — Coordenação","Prof. Dr. Marcos André Torres de Souza — Orientação de doutorado"], modalidade:'tipologias', collection:{typologies:[{id:'ceramicas',label:'Cerâmicas'},{id:'loucas',label:'Louças brancas',description:'Louças brancas: faiança, faiança fina e porcelana'},{id:'gres',label:'Grés'},{id:'vidros',label:'Vidros',reference:'glass'},{id:'metais',label:'Metais'},{id:'liticos',label:'Líticos'}],records:[],filters:[{key:'site',label:'Sítio'},{key:'form',label:'Forma'}]} }
  ];
  function projectCard(p, compact=false) {
    const category=p.id==='epigrafia'?'lec-card--blue':'lec-card--green';
    const title=`<span class="lec-card__title">${p.name}</span>`;
    const status='<span class="lec-status">Ativo</span>';
    const coordinator=`Coordenação: ${p.coordinator}${compact&&p.id==='epigrafia'?' — Internacionalização — Parceria: UMinho':''}`;
    return `<button type="button" class="lec-card lec-card--interactive ${category} ${compact?'lec-card--compact cat-project-row':'cat-project-choice'}" data-cat-project="${p.id}"><span class="lec-card__content">${compact?title:`<span class="lec-card__heading">${title}${status}</span>`}<span class="lec-card__description">${coordinator}</span></span>${compact?status:''}<span class="lec-card__action">Ver projeto e coleção <span class="lec-card__arrow" aria-hidden="true">→</span></span></button>`;
  }
  const projectButtons = projects.map(p=>projectCard(p)).join('');
  root.innerHTML = `
    <section id="cat-project-index">
      <div class="cat-section-head"><h2 id="catalogo-title">Coleções dos projetos</h2>
      <p class="cat-intro">Cada projeto reúne sua apresentação e o acesso aos registros documentados. Selecione a coleção que deseja consultar.</p></div>
      <div class="cat-project-list">${projectButtons}</div>
      <p class="cat-notice">${publicMode?'<strong>Coleções em estruturação</strong> — Os registros serão disponibilizados gradualmente, após a conferência das informações.':'<strong>Coleções em organização</strong> — Versão de teste, com registros e informações em revisão.'}</p>
    </section>
    <section id="cat-project-detail" hidden aria-labelledby="cat-project-title"></section>
    <section id="cat-site-collection" hidden aria-labelledby="cat-collection-title"></section>
    <section id="cat-reference" hidden aria-labelledby="cat-glass-title">
    <nav class="cat-breadcrumb" aria-label="Caminho de navegação"><ol><li><a href="#pesquisa" data-cat-view="research">Pesquisa</a></li><li><a href="#pesquisa" data-cat-view="materials">Materiais de consulta</a></li><li aria-current="page">Vidros</li></ol></nav>
    <header class="cat-section-head"><h2 id="cat-glass-title">Vidros</h2>
    <p class="cat-intro cat-glass-intro">Catálogos visuais e bibliografia de apoio à análise macroscópica. Os exemplares permitem comparar atributos e aprender a descrevê-los, sem vinculação automática aos sítios ou projetos do laboratório.</p>
    <p class="cat-intro cat-glass-intro">Amostra de nove famílias cromáticas, com fotografias de recipientes e fichas de consulta. Compare as formas, observe os tons presentes nas imagens e abra os detalhes para conhecer os atributos de cada exemplar.</p>
    <p class="cat-intro cat-whiteware-intro" hidden>Exemplo de apresentação de fragmentos de faiança fina com decoração <span lang="en">shell edge</span>, em ilustração esquemática sem escala.</p></header>
    <nav class="cat-type-tabs" aria-label="Cadeias materiais">
      <button type="button" data-material-open="ceramicas">Cerâmicas<span>Em preparação</span></button>
      <button type="button" id="cat-tab-whiteware" aria-controls="cat-whiteware-panel" title="Louças brancas: faiança, faiança fina e porcelana">Louças brancas<span>Exemplo em teste</span></button>
      <button type="button" data-material-open="gres">Grés<span>Em preparação</span></button>
      <button type="button" id="cat-tab-glass" aria-current="true" aria-controls="cat-glass-panel">Vidros<span>Disponível</span></button>
      <button type="button" data-material-open="metais">Metais<span>Em preparação</span></button>
      <button type="button" data-material-open="liticos">Líticos<span>Em preparação</span></button>
    </nav>
    <p class="cat-type-note">Louças brancas possui um exemplo visual em teste; as demais cadeias materiais estão em preparação.</p>
    <section id="cat-glass-panel" class="cat-glass" aria-labelledby="cat-glass-title">
    <details class="cat-method"><summary aria-expanded="false">Como ler este catálogo</summary><div class="cat-details-content">
    <p class="cat-intro">Para a descrição morfológica, adotamos a terminologia sistematizada por Jones e Sullivan (1989). As famílias cromáticas são organizadas com apoio no repertório de Bill Lindsey, reunindo um exemplar de referência por família, utilizado provisoriamente como “peça-tipo” visual (Lindsey, 2026). A consulta articula cor, forma e atributos preservados, sem atribuir função ou cronologia ao fragmento pela cor isolada.</p>
    <p class="cat-intro">As fotografias apresentam exemplares comparativos, sem atribuição às coleções dos projetos do laboratório. As faixas apresentam aproximações visuais: água-marinha utiliza tons esquemáticos azul-esverdeados; as demais reproduzem tons da fotografia, sujeitos a reflexos e iluminação. Nenhuma faixa constitui escala calibrada da cor do vidro. Selecione a fotografia para ampliá-la.</p>
    </div></details>
    <p id="cat-color-legend" class="cat-color-legend">As faixas de cor são aproximações visuais, não escala calibrada. As variações de tom são descritivas e seguem a nomenclatura de Lindsey (2026); a cor isolada não determina função, composição química ou datação.</p>
    <details id="cat-filter-panel" class="cat-filter-panel" open><summary aria-expanded="true">Filtrar referências <span id="cat-filter-summary-count"></span></summary>
    <div class="cat-filter-content"><div class="cat-filters">
      <label>Buscar no repertório<input id="cat-search" type="search" placeholder="Cor, recipiente ou atributo"></label>
      <label>Família cromática<select id="cat-family"><option value="">Todas as famílias</option>${specimens.map(s=>`<option>${s.family}</option>`).join('')}</select></label>
      <label>Forma do recipiente<select id="cat-form"><option value="">Todas as formas</option>${['Frasco','Garrafa','Pote','Cantil'].map(s=>`<option>${s}</option>`).join('')}</select></label>
    </div>
    <div class="cat-filter-footer"><p id="cat-count" class="cat-count" role="status" aria-live="polite" aria-atomic="true"></p><button type="button" id="cat-clear">Limpar filtros</button></div></div></details>
    <div class="cat-grid" id="cat-results"></div>
    <section class="cat-guide" aria-labelledby="cat-morphology"><h3 id="cat-morphology">Morfologia: o que observar no fragmento</h3>
      <dl><dt>Lábio e acabamento</dt><dd>Boca, perfil do anel, indícios de rolha ou tampa, rebarbas e acabamento por ferramenta.</dd><dt>Gargalo</dt><dd>Perfil cilíndrico ou afunilado, extensão, espessura, costuras e união com o ombro.</dd><dt>Ombro e corpo</dt><dd>Seção circular, oval ou quadrangular; painéis, relevos, inscrições e marcas de molde.</dd><dt>Calcanhar e base</dt><dd>Perfil de assentamento, fundo elevado (push-up), cicatriz de pontel, marcas de válvula, letras, números e símbolos.</dd><dt>Posição indeterminada</dt><dd>Registrar como parede/vidro curvo ou vidro plano não determinado, descrevendo apenas o que está preservado.</dd></dl>
    </section><section class="lec-card cat-macroscopy" aria-labelledby="cat-macroscopy-title"><h3 id="cat-macroscopy-title">Consulta macroscópica</h3><p>Compare sob iluminação neutra, observando luz refletida e, quando possível, transmitida. Registre espessura, transparência, bolhas, estrias e alterações superficiais. A tela e as fotografias oferecem uma aproximação visual; não constituem uma escala cromática calibrada. A cor isolada não determina função, composição química ou datação.</p>
      <p class="cat-source">Base bibliográfica: Jones e Sullivan (1989), para terminologia e descrição morfológica; Lindsey (2026), para consulta comparativa de cores, formas e recipientes históricos. A procedência iconográfica individual dos exemplares permanece em conferência.</p>
    </section>
    <section class="cat-bibliography" aria-labelledby="cat-bibliography-title"><h3 id="cat-bibliography-title">Referências bibliográficas</h3>
      <p>JONES, Olive; SULLIVAN, Catherine. <strong>The Parks Canada glass glossary</strong>: for the description of containers, tableware, flat glass, and closures. Revised edition. Ottawa: National Historic Parks and Sites, Canadian Parks Service, Environment Canada, 1989.</p>
      <p>LINDSEY, Bill. <strong>Historic Glass Bottle Identification &amp; Information Website</strong>. [S. l.]: Society for Historical Archaeology, 2026. Disponível em: <a href="https://secure-sha.org/bottle/" target="_blank" rel="noopener noreferrer">https://secure-sha.org/bottle/<span class="sr-only"> (abre em nova aba)</span></a>. Acesso em: 24 out. 2026.</p>
      <p class="cat-source">Consulta temática: <a href="https://secure-sha.org/bottle/colors.htm" target="_blank" rel="noopener noreferrer">Bottle/Glass Colors, de Bill Lindsey<span class="sr-only"> (abre em nova aba)</span></a>.</p>
    </section><footer class="cat-catalog-footer"><p class="cat-source">Base de consulta: Jones e Sullivan (1989); Lindsey (2026). Referência visual comparativa.</p><p class="cat-source">Tons da fotografia — aproximação visual. Água-marinha — tons esquemáticos, não calibrados.</p></footer></section>
    <section id="cat-whiteware-panel" aria-labelledby="cat-glass-title" hidden>
      <article class="lec-card cat-whiteware-sample" aria-labelledby="cat-whiteware-title">
        <figure><a class="cat-photo" href="${whitewareSample.image}" data-cat-sample-photo aria-haspopup="dialog" aria-label="Ampliar ilustração esquemática de faiança fina shell edge"><img src="${whitewareSample.image}" alt="${whitewareSample.alt}" loading="lazy" decoding="async"></a><figcaption class="cat-source">Ilustração esquemática — sem escala gráfica.</figcaption></figure>
        <div class="cat-whiteware-content"><span class="lec-status">Em teste</span><h3 id="cat-whiteware-title">Faiança fina — <span lang="en">shell edge</span></h3>
          <p class="cat-intro">Quatro fragmentos representados em desenho, com decoração azul, vermelha e verde.</p>
          <p class="cat-source">Imagem ilustrativa gerada a partir da fotografia fornecida. As formas e cores são aproximações visuais, sem equivalência dimensional.</p>
          <details class="cat-specimen-details"><summary aria-expanded="false">Sobre este exemplo visual</summary><div class="cat-details-content"><dl><dt>Materialidade</dt><dd>Louças brancas — ${whitewareSample.material}</dd><dt>Decoração</dt><dd><span lang="en">${whitewareSample.decoration}</span></dd><dt>Representação</dt><dd>Ilustração esquemática de quatro fragmentos.</dd><dt>Escala e dimensões</dt><dd>Não disponíveis neste exemplo.</dd></dl></div></details>
        </div>
      </article>
    </section></section>`;
  const activeProjects = document.getElementById('cat-active-projects');
  activeProjects.innerHTML = ['cuo','epigrafia','timbauba'].map(id=>projects.find(p=>p.id===id)).map(p=>projectCard(p,true)).join('');
  const reference=document.getElementById('cat-reference');
  if(!publicMode){
    const whitewareAccess=document.createElement('button');
    whitewareAccess.type='button';
    whitewareAccess.className='lec-card lec-card--interactive cat-access-body';
    whitewareAccess.dataset.catView='whiteware';
    whitewareAccess.innerHTML='<svg class="cat-material-icon" viewBox="0 0 32 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 10h26c0 11.5-5.8 20-13 20S3 21.5 3 10z"/><path d="M11 30l-1 6h12l-1-6"/><path d="M6 15q2.5 2 5 0t5 0t5 0t5 0"/><path d="M10 22h12"/></svg><span class="lec-card__content"><span class="lec-card__title">Louças brancas</span><span class="lec-card__description">Faianças, faianças finas e porcelanas, com classificação por pasta, vidrado, técnica decorativa, forma e marcas de fabricante. Disponível: exemplo de faiança fina <span lang="en">shell edge</span>.</span></span><span class="lec-card__action">Explorar catálogo <span class="lec-card__arrow" aria-hidden="true">→</span></span>';
    (document.querySelector('.cat-material-grid [data-material="gres"]')||document.querySelector('.cat-material-grid [data-cat-view="reference"]')).before(whitewareAccess);
    document.getElementById('cat-reference-host').append(reference);
    reference.hidden=false;
  }
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const categoryClass=p=>p.id==='epigrafia'?'lec-card--blue':'lec-card--green';
  const archiveIcon='<svg class="cat-material-icon" viewBox="0 0 32 40" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 5h24v7H4zM6 12v22h20V12M12 19h8M16 23v6M13 26l3 3 3-3"/></svg>';
  // Galerias só aceitam imagens locais WebP com descrição. Coordenadas não são renderizadas.
  const localWebp=src=>typeof src==='string'&&/^assets\/(?:[\w-]+\/)*[\w-]+\.webp$/i.test(src);
  function galleryItems(p) {
    return (p.gallery||[]).filter(item=>localWebp(item.src)&&typeof item.alt==='string'&&item.alt.trim()).map(item=>({
      src:item.src,alt:item.alt,title:item.title||'Registro fotográfico',
      caption:[item.site&&`Sítio: ${item.site}`,item.municipality&&`Município/região: ${item.municipality}`,item.panel&&`Suporte/painel: ${item.panel}`,item.photographer&&`Fotografia: ${item.photographer}`,item.scale&&`Escala: ${item.scale}`].filter(Boolean).join(' — '),
      enhancedSrc:localWebp(item.enhancedSrc)?item.enhancedSrc:null,
      enhancedAlt:item.enhancedAlt||`${item.alt} — tratamento digital da imagem`
    }));
  }
  function projectGallery(p) {
    const items=galleryItems(p);
    if(!items.length)return '';
    return `<section class="cat-project-module" aria-labelledby="cat-gallery-title"><div class="cat-section-head"><h3 id="cat-gallery-title">Galeria</h3></div><div class="cat-gallery-grid">${items.map((item,index)=>`<figure class="lec-card ${categoryClass(p)} cat-gallery-item"><a href="${escapeHtml(item.src)}" data-cat-gallery="${p.id}" data-cat-image="${index}" aria-haspopup="dialog" aria-label="${escapeHtml('Ampliar fotografia: '+item.alt)}"><img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async"></a><figcaption><strong>${escapeHtml(item.title)}</strong>${item.caption?`<span>${escapeHtml(item.caption)}</span>`:''}</figcaption></figure>`).join('')}</div></section>`;
  }
  function projectModules(p) {
    const content=value=>(Array.isArray(value)?value:[value]).filter(text=>typeof text==='string'&&text.trim());
    const section=(title,body)=>body?`<section class="cat-project-module"><div class="cat-section-head"><h3>${title}</h3></div>${body}</section>`:'';
    const paragraphs=value=>content(value).map(text=>`<p class="cat-intro">${escapeHtml(text)}</p>`).join('');
    const list=value=>content(value).length?`<ul class="cat-project-listing">${content(value).map(text=>`<li>${escapeHtml(text)}</li>`).join('')}</ul>`:'';
    return [p.about&&section('Sobre o projeto',paragraphs(p.about)),
      p.sites?.length&&section('Sítios abrangidos',list(p.sites)),
      p.period&&section('Período',paragraphs(p.period)),
      p.team?.length&&section('Equipe',list(p.team)),projectGallery(p)].filter(Boolean).join('');
  }
  function otherCollections(p,suffix='project') {
    return `<nav class="cat-other-collections" aria-labelledby="cat-other-${suffix}"><div class="cat-section-head"><h3 id="cat-other-${suffix}">Outras coleções</h3></div><div>${projects.filter(other=>other.id!==p.id).map(other=>`<button type="button" data-cat-project="${other.id}"><span>${other.name}</span><span aria-hidden="true">→</span></button>`).join('')}</div></nav>`;
  }
  function projectBreadcrumb(p,collection) {
    return `<nav class="cat-breadcrumb" aria-label="Caminho de navegação"><ol><li><a href="#acervo" data-cat-view="index">Coleções</a></li>${collection?`<li><a href="#acervo" data-cat-project="${p.id}">${p.name}</a></li><li aria-current="page">Coleção</li>`:`<li aria-current="page">${p.name}</li>`}</ol></nav>`;
  }
  function show(view, focus=true) {
    const views = { index:'cat-project-index', project:'cat-project-detail', collection:'cat-site-collection' };
    if(!document.getElementById(views[view]))return;
    Object.entries(views).forEach(([key,id])=>document.getElementById(id).hidden=key!==view);
    document.querySelector('.cat-collection-intro').hidden=view!=='index';
    if (focus) {
      const section=document.getElementById(views[view]);
      const heading=section.querySelector('h2');
      heading.setAttribute('tabindex','-1');
      heading.focus({preventScroll:true});
      section.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  document.getElementById('navMenu').addEventListener('click',event=>{
    if(event.target.closest('[data-page="acervo"]'))show('index',false);
  });
  function openProject(id, collection=false) {
    const p=projects.find(p=>p.id===id); if(!p)return;
    // Um arquivo por seção: o projeto abre na página de Coleções.
    if(!document.getElementById('cat-project-detail')){window.location.assign(`${window.LEC_FILES.acervo}#${collection?'colecao':'projeto'}/${id}`);return;}
    const collectionIntro=p.modalidade==='tipologias'?'Acesse os registros das peças e dos fragmentos vinculados a este projeto, com identificação de proveniência e atributos descritivos.':'Acesse os registros vinculados a este projeto, com identificação de proveniência e atributos descritivos.';
    const recordCount=Number.isInteger(p.recordCount)&&p.recordCount>=0?`<span class="cat-record-count">${p.recordCount} registros</span>`:'';
    const previews=(p.previews||[]).filter(item=>localWebp(item.src)&&item.alt).slice(0,3);
    document.getElementById('cat-project-detail').innerHTML=`${projectBreadcrumb(p,false)}
      <header class="lec-card ${categoryClass(p)} cat-project-header"><div class="cat-project-heading"><h2 id="cat-project-title">${p.name}</h2><span class="lec-status">Ativo</span></div>
      <dl class="cat-project-metadata"><div><dt>Coordenação:</dt><dd>${p.coordinator}</dd></div>${p.id==='epigrafia'?'<div><dt>Internacionalização</dt><dd>Parceria: UMinho</dd></div>':''}</dl>
      <div class="cat-project-description"><span class="cat-update-status">${publicMode?'Em estruturação':'Em atualização'}</span><p class="cat-intro">${p.description}</p></div></header>
      ${projectModules(p)}
      <button type="button" class="lec-card lec-card--interactive ${categoryClass(p)} cat-collection-callout" data-cat-collection="${p.id}">${archiveIcon}<span class="lec-card__content"><span class="lec-card__title">Coleção do projeto</span><span class="lec-card__description">${collectionIntro}</span>${recordCount}</span>${previews.length?`<span class="cat-collection-previews">${previews.map(item=>`<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async">`).join('')}</span>`:''}<span class="lec-card__action">Acessar coleção do projeto <span class="lec-card__arrow" aria-hidden="true">→</span></span></button>
      ${otherCollections(p)}`;
    document.getElementById('cat-site-collection').innerHTML=`${projectBreadcrumb(p,true)}<header class="cat-section-head cat-collection-header"><p class="cat-collection-eyebrow" aria-hidden="true">COLEÇÃO</p><h2 id="cat-collection-title"><span class="sr-only">Coleção: </span>${p.name}</h2><dl class="cat-project-metadata"><div><dt>Coordenação:</dt><dd>${p.coordinator}</dd></div></dl></header><div id="cat-collection-body"></div>${otherCollections(p,'collection')}`;
    if(collection)LECCollections.mount(document.getElementById('cat-collection-body'),p,{openPhotos,onDetail:(label)=>{
      const nav=document.querySelector('#cat-site-collection>.cat-breadcrumb');
      nav.outerHTML=label?projectBreadcrumb(p,true).replace('<li aria-current="page">Coleção</li>',`<li><a href="#acervo" data-cat-collection="${p.id}">Coleção</a></li><li aria-current="page">${escapeHtml(label)}</li>`):projectBreadcrumb(p,true);
    }});
    go('acervo',navFor('acervo'),{focusHeading:false,scroll:false});
    show(collection?'collection':'project');
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-cat-project],[data-cat-collection],[data-cat-view]'); if(!button)return;
    const view=button.dataset.catView;
    if(view==='reference'||view==='whiteware'){
      if(button.matches('a')&&(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey))return;
      event.preventDefault();
      window.LECMaterials.open(view==='whiteware'?'loucas':'vidros');
      return;
    }
    event.preventDefault();
    if(button.dataset.catProject)openProject(button.dataset.catProject);
    else if(button.dataset.catCollection)openProject(button.dataset.catCollection,true);
    else {
      if(view==='research') { go('pesquisa',navFor('pesquisa')); return; }
      if(view==='materials') { go('pesquisa',navFor('pesquisa'),{focusHeading:false,scroll:false});const heading=document.getElementById('research-reference-title');if(!heading)return;heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'center',behavior:'instant'});return; }
      show(view);
    }
  });
  const search = document.getElementById('cat-search');
  const family = document.getElementById('cat-family');
  const form = document.getElementById('cat-form');
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const referenceHeights = window.LECReferenceHeights || {};
  // Três cores quantizadas do recorte central (40–60% x 40–72%) de cada imagem.
  // Dados fotográficos, sem inferência de composição ou calibração do objeto.
  const photoTones = {18:['#282724','#6a6762','#98938e'],22:['#30239f','#362aae','#3d33ac'],24:['#8c6302','#977302','#9f7d0b'],26:['#775a11','#9c8420','#a28d2d'],30:['#58a429','#5aab29','#67ac3a'],32:['#dfddda','#fbf9f9','#fefdfd'],34:['#a9a9a5','#aeaca8','#b2b0ac'],36:['#836a91','#886f96','#8f769c'],37:['#cdb3ac','#e1cbc3','#f0dbd7']};
  // Água-marinha: representação esquemática, não amostragem nem padrão calibrado.
  const aquaTones = ['#70b6b5','#9bcbc7','#cee7df'];
  const familyAccents = {18:photoTones[18][0],22:photoTones[22][1],24:photoTones[24][1],26:photoTones[26][1],30:photoTones[30][1],32:photoTones[32][0],34:aquaTones[0],36:photoTones[36][1],37:'var(--gray-muted)'};
  const toneFamilyIds={37:'incolor',34:'agua-marinha',32:'vidro-leite',30:'verdes-nao-oliva',26:'verdes-oliva-ambar-oliva',24:'ambar',22:'azul',36:'roxo-ametista-vermelho',18:'vidro-negro'};
  const toneVariations=window.LECGlassToneVariations||[];
  const variationsFor=s=>toneVariations.filter(v=>v.familia===toneFamilyIds[s.page]);
  const toneMatches=(v,query)=>Boolean(query)&&normalize(`${v.nome_pt} ${v.termo_en||''}`).includes(query);
  function variationImage(v) {
    const path=typeof v.imagem==='string'?v.imagem.replace(/^\/+/, ''):'';
    return new RegExp(`^(?:assets/)?imagens/vidros/${v.familia}/${v.id}\\.(webp|jpg)$`,'i').test(path)?path:null;
  }
  // Mistura dos canais sRGB com branco (+35%) e preto (-30%): aproximação esquemática.
  function variationTones(hex) {
    const rgb=hex.match(/[a-f\d]{2}/gi).map(channel=>parseInt(channel,16));
    const mix=amount=>'#'+rgb.map(channel=>Math.round(amount>0?channel+(255-channel)*amount:channel*(1+amount)).toString(16).padStart(2,'0')).join('');
    return [mix(.35),hex,mix(-.30)];
  }
  function variationLabel(v) {return `${v.nome_pt}${v.termo_en?` (${v.termo_en})`:''}`;}
  function variationAccordion(s,query) {
    const variations=variationsFor(s),hasMatch=variations.some(v=>toneMatches(v,query));
    return `<details class="cat-tone-variations"${hasMatch?' open':''}><summary role="button" aria-expanded="${hasMatch}" aria-controls="cat-tones-${toneFamilyIds[s.page]}">Variações de tom (${variations.length})</summary><div class="cat-details-content" id="cat-tones-${toneFamilyIds[s.page]}"><ul class="cat-variation-list">${variations.map(v=>{
      const match=toneMatches(v,query),photo=variationImage(v);
      return `<li class="cat-tone-variation" data-tone-id="${v.familia}/${v.id}"${match?' data-tone-match="true"':''}><strong class="cat-variation-name">${match?'<span class="sr-only">Correspondência da busca: </span>':''}${escapeHtml(v.nome_pt)}${v.termo_en?` <span lang="en">(${escapeHtml(v.termo_en)})</span>`:''}</strong><div class="cat-tone-strip cat-tone-strip--compact" aria-hidden="true">${variationTones(v.hex_base).map(color=>`<span style="background-color:${color}"></span>`).join('')}</div><span class="sr-only">Faixa esquemática: claro, médio e escuro, nesta ordem.</span><p class="cat-variation-source">${photo?'Tons da fotografia — aproximação visual':'tom esquemático — sem fotografia'}</p>${photo?`<figure class="cat-variation-photo"><a href="${escapeHtml(photo)}" data-cat-tone-photo="${v.familia}/${v.id}" aria-haspopup="dialog" aria-label="${escapeHtml('Ampliar fotografia: '+variationLabel(v))}"><img src="${escapeHtml(photo)}" alt="${escapeHtml(variationLabel(v)+', variação da família '+s.family)}" loading="lazy" decoding="async" data-tone-image></a><figcaption>${escapeHtml(variationLabel(v))}</figcaption></figure>`:''}</li>`;
    }).join('')}</ul></div></details>`;
  }
  function render() {
    const query=normalize(search.value.trim());
    const visible = specimens.filter(s => (!family.value || s.family===family.value) && (!form.value || s.form===form.value) && (normalize(Object.values(s).join(' ')).includes(query)||variationsFor(s).some(v=>toneMatches(v,query))));
    const variationCount=visible.reduce((total,s)=>total+variationsFor(s).length,0);
    const count=`${visible.length} de ${specimens.length} referências — ${variationCount} ${variationCount===1?'variação':'variações'} de tom`;
    document.getElementById('cat-count').textContent = count;
    document.getElementById('cat-filter-summary-count').textContent = count;
    document.getElementById('cat-results').innerHTML = visible.length ? visible.map(s=>`<article class="lec-card cat-entry" style="--card-accent:${familyAccents[s.page]}">
      <div class="cat-entry-title"><h3>${s.family}</h3><p>${s.name}</p></div>
      <figure><a class="cat-photo" data-cat-photo="${s.page}" href="assets/catalogo-teste/pagina-${s.page}.jpg" aria-haspopup="dialog" aria-label="Ampliar fotografia: ${s.name}"><img src="assets/catalogo-teste/pagina-${s.page}.jpg" alt="${s.name}, referência de ${s.tone}" loading="lazy" decoding="async"></a>
      <figcaption class="cat-tones"><div class="cat-tone-strip" aria-hidden="true">${(s.page===34?aquaTones:photoTones[s.page]).map(c=>`<span style="background-color:${c}"></span>`).join('')}</div><span class="cat-family">${s.tone}</span></figcaption></figure>
      <div class="cat-entry-body">${variationAccordion(s,query)}<details class="cat-specimen-details"><summary aria-expanded="false">Consultar ficha do exemplar</summary><div class="cat-details-content"><dl><dt>Forma</dt><dd>${s.form}</dd><dt>Altura indicada do exemplar</dt><dd>${referenceHeights[s.page]} — referência documental, sem aferição direta.</dd><dt>Morfologia</dt><dd>${s.shape}</dd><dt>Marcas e elementos visíveis</dt><dd>${s.marks}</dd><dt>Variantes da família</dt><dd>${s.variants}</dd><dt>Observação</dt><dd>${s.note}</dd></dl></div></details></div></article>`).join('') : '<p class="cat-empty-results">Nenhuma referência corresponde aos filtros. Altere a busca ou selecione todas as famílias e formas.</p>';
  }
  document.getElementById('cat-results').addEventListener('error',event=>{
    if(!event.target.matches('[data-tone-image]'))return;
    const row=event.target.closest('.cat-tone-variation');
    row.querySelector('.cat-variation-photo').remove();
    row.querySelector('.cat-variation-source').textContent='tom esquemático — sem fotografia';
  },true);
  search.addEventListener('input',render);
  family.addEventListener('change',render);
  form.addEventListener('change',render);
  document.getElementById('cat-clear').addEventListener('click',()=>{ search.value=''; family.value=''; form.value=''; render(); search.focus({preventScroll:true}); });
  const filterPanel=document.getElementById('cat-filter-panel');
  const compactFilters=window.matchMedia('(max-width: 640px)');
  function syncFilters(){ filterPanel.open=!compactFilters.matches; filterPanel.querySelector('summary').setAttribute('aria-expanded',String(filterPanel.open)); }
  compactFilters.addEventListener('change',syncFilters);
  syncFilters();
  document.addEventListener('toggle',event=>{
    const d=event.target;
    if(d instanceof HTMLDetailsElement && d.closest('#cat-reference'))d.querySelector('summary')?.setAttribute('aria-expanded',String(d.open));
  },true);
  const tabs=document.querySelector('.cat-type-tabs');
  const materialTabs=[document.getElementById('cat-tab-glass'),document.getElementById('cat-tab-whiteware')];
  function centerActiveTab() {
    const activeTab=tabs.querySelector('[aria-current="true"]');
    if(!tabs.clientWidth)return;
    const tabLeft=activeTab.getBoundingClientRect().left-tabs.getBoundingClientRect().left+tabs.scrollLeft;
    tabs.scrollLeft=Math.max(0,tabLeft-(tabs.clientWidth-activeTab.clientWidth)/2);
  }
  function setReferenceMaterial(material) {
    const whiteware=material==='whiteware';
    materialTabs.forEach(tab=>{if(tab.id===(whiteware?'cat-tab-whiteware':'cat-tab-glass'))tab.setAttribute('aria-current','true');else tab.removeAttribute('aria-current');});
    document.getElementById('cat-glass-panel').hidden=whiteware;
    document.getElementById('cat-whiteware-panel').hidden=!whiteware;
    reference.querySelectorAll('.cat-glass-intro').forEach(p=>p.hidden=whiteware);
    reference.querySelector('.cat-whiteware-intro').hidden=!whiteware;
    document.getElementById('cat-glass-title').textContent=whiteware?'Louças brancas':'Vidros';
    reference.querySelector('.cat-breadcrumb [aria-current]').textContent=whiteware?'Louças brancas':'Vidros';
    reference.querySelector('.cat-type-note').textContent=whiteware?'Exemplo de apresentação em teste. As demais materialidades serão disponibilizadas conforme a documentação.':'Louças brancas possui um exemplo visual em teste; as demais cadeias materiais estão em preparação.';
    requestAnimationFrame(centerActiveTab);
  }
  if(!publicMode)window.LECSetReferenceMaterial=setReferenceMaterial;
  materialTabs.forEach(tab=>tab.addEventListener('click',()=>{
    window.LECMaterials.open(tab.id==='cat-tab-whiteware'?'loucas':'vidros',{keepFocus:true});
  }));
  const tabObserver=new ResizeObserver(centerActiveTab);
  tabObserver.observe(tabs);
  // A ampliação usa o diálogo nativo: foco contido e Escape para fechar.
  const lightbox=document.createElement('dialog');
  lightbox.className='cat-lightbox';
  lightbox.setAttribute('aria-labelledby','cat-lightbox-title');
  lightbox.setAttribute('aria-describedby','cat-lightbox-caption');
  lightbox.innerHTML='<div class="cat-lightbox-head"><h2 id="cat-lightbox-title"></h2><button type="button" data-photo-close aria-label="Fechar fotografia ampliada" autofocus>Fechar ×</button></div><img class="cat-lightbox-image" alt=""><p id="cat-lightbox-caption" aria-live="polite" aria-atomic="true"></p><p class="cat-lightbox-error" role="alert" hidden>Não foi possível carregar a fotografia. Feche esta janela e tente novamente.</p><div class="cat-lightbox-tools"><div class="cat-lightbox-navigation" hidden><button type="button" data-photo-prev aria-label="Fotografia anterior">← Anterior</button><span class="cat-photo-count"></span><button type="button" data-photo-next aria-label="Próxima fotografia">Próxima →</button></div><button type="button" data-photo-enhance aria-pressed="false" hidden>Ver realçada — tratamento digital</button><p class="cat-treatment-note" hidden>Tratamento digital da imagem — representação realçada.</p></div>';
  document.body.append(lightbox);
  let photoOpener=null, previousOverflow='', album=[], photoIndex=0;
  const image=lightbox.querySelector('img');
  const enhance=lightbox.querySelector('[data-photo-enhance]');
  function displayPhoto(realce=false) {
    const item=album[photoIndex];
    document.getElementById('cat-lightbox-title').textContent=item.title;
    lightbox.querySelector('.cat-lightbox-error').hidden=true;
    image.hidden=false;
    image.alt=realce?item.enhancedAlt:item.alt;
    image.src=realce?item.enhancedSrc:item.src;
    document.getElementById('cat-lightbox-caption').textContent=item.caption||item.alt;
    lightbox.querySelector('.cat-photo-count').textContent=`${photoIndex+1} de ${album.length}`;
    lightbox.querySelector('.cat-lightbox-navigation').hidden=album.length<2;
    enhance.hidden=!item.enhancedSrc;
    if(enhance.hidden&&document.activeElement===enhance)lightbox.querySelector('[data-photo-close]').focus();
    enhance.setAttribute('aria-pressed',String(realce));
    enhance.textContent=realce?'Ver original':'Ver realçada — tratamento digital';
    lightbox.querySelector('.cat-treatment-note').hidden=!realce;
  }
  function openPhotos(items,index,trigger) {
    if(!items[index])return;
    album=items;photoIndex=index;photoOpener=trigger;
    displayPhoto();
    previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    lightbox.showModal();
    lightbox.querySelector('[data-photo-close]').focus();
  }
  function stepPhoto(step) {photoIndex=(photoIndex+step+album.length)%album.length;displayPhoto();}
  image.onerror=()=>{image.hidden=true;lightbox.querySelector('.cat-lightbox-error').hidden=false;};
  reference.addEventListener('click',event=>{
    const link=event.target.closest('[data-cat-sample-photo]');
    if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    openPhotos([{title:whitewareSample.title,alt:whitewareSample.alt,src:whitewareSample.image,caption:'Ilustração esquemática gerada a partir da fotografia fornecida — sem escala gráfica. Formas e cores aproximadas.'}],0,link);
  });
  document.getElementById('cat-results').addEventListener('click',event=>{
    const link=event.target.closest('[data-cat-photo],[data-cat-tone-photo]');
    if(!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    event.preventDefault();
    if(link.dataset.catTonePhoto) {
      const variation=toneVariations.find(v=>`${v.familia}/${v.id}`===link.dataset.catTonePhoto);
      if(!variation)return;
      const familyPhotos=toneVariations.filter(v=>v.familia===variation.familia&&variationImage(v));
      openPhotos(familyPhotos.map(v=>({title:variationLabel(v),alt:variationLabel(v),src:variationImage(v),caption:`${variationLabel(v)} — Tons da fotografia — aproximação visual. As faixas de cor são aproximações visuais, não escala calibrada.`})),familyPhotos.indexOf(variation),link);
      return;
    }
    const s=specimens.find(s=>s.page===Number(link.dataset.catPhoto));
    if(!s)return;
    openPhotos([{title:s.name,alt:`${s.name}, referência de ${s.tone}`,src:link.getAttribute('href'),caption:`${s.family} — ${s.tone}. As faixas de cor são aproximações visuais, não escala calibrada.`}],0,link);
  });
  root.addEventListener('click',event=>{
    const link=event.target.closest('[data-cat-gallery]');
    if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const p=projects.find(p=>p.id===link.dataset.catGallery);if(!p)return;
    event.preventDefault();openPhotos(galleryItems(p),Number(link.dataset.catImage),link);
  });
  lightbox.querySelector('[data-photo-close]').addEventListener('click',()=>lightbox.close());
  lightbox.querySelector('[data-photo-prev]').addEventListener('click',()=>stepPhoto(-1));
  lightbox.querySelector('[data-photo-next]').addEventListener('click',()=>stepPhoto(1));
  enhance.addEventListener('click',()=>displayPhoto(enhance.getAttribute('aria-pressed')!=='true'));
  lightbox.addEventListener('keydown',event=>{
    if(album.length>1&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();stepPhoto(event.key==='ArrowLeft'?-1:1);}
    if(event.key==='Tab') {
      const buttons=[...lightbox.querySelectorAll('button')].filter(button=>!button.disabled&&button.checkVisibility());
      const first=buttons[0],last=buttons[buttons.length-1],active=document.activeElement;
      if(!buttons.includes(active)||(event.shiftKey&&active===first)||(!event.shiftKey&&active===last)) {
        event.preventDefault();(event.shiftKey?last:first).focus();
      }
    }
  });
  lightbox.addEventListener('click',event=>{if(event.target===lightbox)lightbox.close();});
  lightbox.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;if(photoOpener?.isConnected)photoOpener.focus({preventScroll:true});});
  render();
  const direto=window.location.hash.match(/^#(projeto|colecao)\/([a-z]+)$/);
  // Troca o endereço antes de abrir, para o botão voltar sair da página com um clique só.
  if(direto){window.history.replaceState(null,'','#acervo');openProject(direto[2],direto[1]==='colecao');}
})();
