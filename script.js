const FRETE_GRATIS_MINIMO = 299.9;
const FRETE_PADRAO = 24.9;
const DESCONTO_PIX = 0.05;

const chuteiras = [
  {
    id: 'nike-mercurial-zoom-vapor-16',
    nome: 'Nike Mercurial Zoom Vapor 16 Elite',
    marca: 'Nike',
    categoria: 'Campo',
    badge: 'Mais vendida',
    descricao: 'Modelo focado em velocidade máxima com unidade Air Zoom responsiva e cabedal Gripknit ultrafino.',
    specs: ['Unidade Air Zoom 3/4 no antepé', 'Cabedal Nike Gripknit para toque preciso', 'Travas tri-star para aceleração explosiva'],
    preco: 699.9,
    precoOriginal: 849.9,
    imagem: './assets/zoom16.jpg',
    alt: 'Chuteira Nike Mercurial Zoom Vapor 16 azul e rosa',
    estoque: 25,
    tamanhos: [38, 39, 40, 41, 42, 43]
  },
  {
    id: 'adidas-predator-elite-fg',
    nome: 'Adidas Predator Elite Campo',
    marca: 'Adidas',
    categoria: 'Campo',
    badge: 'Lançamento',
    descricao: 'Projetada para finalizações precisas com aletas Strikeskin em borracha e cabedal HybridTouch 2.0.',
    specs: ['Cabedal HybridTouch 2.0 maleável', 'Elementos Strikeskin para efeito e controle', 'Solado Controlframe 2.0 estável'],
    preco: 749.9,
    precoOriginal: 899.9,
    imagem: './assets/predator-elite.jpg',
    alt: 'Chuteira Adidas Predator Elite branca, preta e verde-limão',
    estoque: 42,
    tamanhos: [38, 39, 40, 41, 42, 43, 44]
  },
  {
    id: 'mizuno-morelia-neo-4-beta',
    nome: 'Mizuno Morelia Neo IV Beta Japan',
    marca: 'Mizuno',
    categoria: 'Campo',
    badge: 'Couro Premium',
    descricao: 'Artesanato japonês com antepé em couro de canguru macio, gola em knit e solado ultraleve.',
    specs: ['Couro natural de alta sensibilidade', 'Gola BareFoot Knit sem costuras', 'Solado em nylon reforçado com travas cônicas'],
    preco: 899.9,
    precoOriginal: null,
    imagem: './assets/morelia-neo4.jpg',
    alt: 'Chuteira Mizuno Morelia Neo IV Beta branca e dourada',
    estoque: 18,
    tamanhos: [39, 40, 41, 42, 43]
  },
  {
    id: 'puma-future-ultimate',
    nome: 'Puma Future Ultimate "Eclipse Pack"',
    marca: 'Puma',
    categoria: 'Campo',
    badge: 'Oferta',
    descricao: 'Cabedal FUZIONFIT360 com reforço PWRTAPE para ajuste anatômico e agilidade em cortes rápidos.',
    specs: ['Malha FUZIONFIT360 adaptável', 'Fita PWRTAPE de sustentação lateral', 'Solado Dynamic Motion System de dupla densidade'],
    preco: 599.9,
    precoOriginal: 729.9,
    imagem: './assets/puma2.webp',
    alt: 'Chuteira Puma Future Ultimate FG preta',
    estoque: 60,
    tamanhos: [37, 38, 39, 40, 41, 42]
  },
  {
    id: 'nike-phantom-gx-2-elite',
    nome: 'Nike Phantom GX 2 Elite FG',
    marca: 'Nike',
    categoria: 'Campo',
    badge: 'Controle',
    descricao: 'Desenvolvida para armadores e artilheiros com textura aderente ampliada e placa Nike Cyclone 360.',
    specs: ['Zona de chute ampliada em Gripknit', 'Placa Cyclone 360 para giros rápidos', 'Ajuste assimétrico no cadarço'],
    preco: 729.9,
    precoOriginal: 829.9,
    imagem: './assets/phantom-gx2.jpg',
    alt: 'Chuteira Nike Phantom GX 2 branca e vermelha',
    estoque: 34,
    tamanhos: [38, 39, 40, 41, 42, 43]
  },
  {
    id: 'adidas-f50-elite-fg',
    nome: 'Adidas F50 Elite Speed Campo',
    marca: 'Adidas',
    categoria: 'Campo',
    badge: 'Velocidade',
    descricao: 'O retorno do ícone da velocidade: cabedal Fibertouch com textura Sprintweb 3D e solado Sprintframe 360.',
    specs: ['Cabedal ultraleve Fibertouch', 'Textura 3D Sprintweb para drible em alta velocidade', 'Solado Sprintframe 360 anatômico'],
    preco: 719.9,
    precoOriginal: null,
    imagem: './assets/f50-elite.jpg',
    alt: 'Chuteira Adidas F50 Elite azul e verde-limão',
    estoque: 48,
    tamanhos: [38, 39, 40, 41, 42, 44]
  },
  {
    id: 'puma-ultra-5-ultimate-coral',
    nome: 'Puma Ultra 5 Ultimate Coral',
    marca: 'Puma',
    categoria: 'Campo',
    badge: 'Ultraleve',
    descricao: 'Estrutura inspirada em fibra de carbono e solado SPEEDSYSTEM para arrancadas explosivas.',
    specs: ['Chassi SPEEDSYSTEM de alta resposta', 'Reforço PWRTAPE SQD para estabilidade', 'Revestimento GripControl Pro no cabedal'],
    preco: 649.9,
    precoOriginal: 769.9,
    imagem: './assets/ultra-5.jpg',
    alt: 'Chuteira Puma Ultra 5 Ultimate branca e laranja coral',
    estoque: 52,
    tamanhos: [38, 39, 40, 41, 42]
  },
  {
    id: 'adidas-x-speedflow',
    nome: 'Adidas X Speedflow.1 Campo',
    marca: 'Adidas',
    categoria: 'Campo',
    badge: 'Desconto',
    descricao: 'Leveza e fluidez em campo com cabedal Speedskin translúcido e calcanhar moldado em 3D.',
    specs: ['Cabedal Speedskin de quatro direções', 'Gola Primeknit de calce rápido', 'Inserto em carbono no antepé'],
    preco: 499.9,
    precoOriginal: 629.9,
    imagem: './assets/adildas2.webp',
    alt: 'Chuteira Adidas X Speedflow azul e rosa',
    estoque: 85,
    tamanhos: [37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: 'puma-ultra-5-carbon',
    nome: 'Puma Ultra 5 Carbon Edition',
    marca: 'Puma',
    categoria: 'Campo',
    badge: 'Edição Limitada',
    descricao: 'Visual escuro com detalhes neon e travas FastTrax desenhadas para máxima tração em campo seco.',
    specs: ['Placa com alta rigidez torsional', 'Travas FastTrax multidirecionais', 'Palmilha NanoGrip antiderrapante'],
    preco: 669.9,
    precoOriginal: null,
    imagem: './assets/ultra-5-carbon.jpg',
    alt: 'Chuteira Puma Ultra 5 Carbon grafite e verde-limão',
    estoque: 22,
    tamanhos: [39, 40, 41, 42, 43]
  },
  {
    id: 'nike-tiempo-legend-10-society',
    nome: 'Nike Tiempo Legend 10 Society',
    marca: 'Nike',
    categoria: 'Society',
    badge: 'Top Society',
    descricao: 'Cabedal FlyTouch Lite mais macio que o couro tradicional, com micro-travas de borracha para grama sintética.',
    specs: ['Cabedal FlyTouch Lite que não laceia em excesso', 'Micropontos em relevo para controle', 'Solado TF de borracha para grama sintética'],
    preco: 429.9,
    precoOriginal: 499.9,
    imagem: './assets/tiempo-society.jpg',
    alt: 'Chuteira Nike Tiempo Legend 10 Society preta',
    estoque: 65,
    tamanhos: [37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: 'umbro-pro-5-bump-society',
    nome: 'Umbro Pro 5 Bump Club Society',
    marca: 'Umbro',
    categoria: 'Society',
    badge: 'Custo-benefício',
    descricao: 'Clássico das quadras sintéticas com biqueira reforçada em camurça e entressola macia.',
    specs: ['Biqueira em camurça resistente a atrito', 'Solado Hyper Grip com micro-travas', 'Costuras reforçadas no cabedal'],
    preco: 299.9,
    precoOriginal: 349.9,
    imagem: './assets/umbro-society.webp',
    alt: 'Chuteira Umbro Pro 5 Bump Club Society amarela e preta',
    estoque: 74,
    tamanhos: [37, 38, 39, 40, 41, 42, 43, 44]
  },
  {
    id: 'umbro-pro-5-bump-futsal',
    nome: 'Umbro Pro 5 Bump Futsal',
    marca: 'Umbro',
    categoria: 'Futsal',
    badge: 'Rei da Quadra',
    descricao: 'A queridinha do futsal brasileiro com tecnologia BUMP de amortecimento e solado indoor de alta aderência.',
    specs: ['Entressola BUMP com retorno de energia', 'Cabedal em couro natural e mesh respirável', 'Solado em borracha non-marking'],
    preco: 379.9,
    precoOriginal: 439.9,
    imagem: './assets/umbro-pro5-futsal.webp',
    alt: 'Chuteira Umbro Pro 5 Bump Futsal amarela e preta',
    estoque: 40,
    tamanhos: [37, 38, 39, 40, 41, 42, 43]
  },
  {
    id: 'umbro-pro-5-bump-shark-futsal',
    nome: 'Umbro Pro 5 Bump Shark Futsal',
    marca: 'Umbro',
    categoria: 'Futsal',
    badge: 'Edição Shark',
    descricao: 'Versão especial Shark com grafismo exclusivo, biqueira em camurça e amortecimento superior em quadra.',
    specs: ['Tecnologia BUMP em toda a extensão', 'Reforço frontal para bicos e arrastos', 'Sola translúcida antiderrapante'],
    preco: 399.9,
    precoOriginal: null,
    imagem: './assets/umbro-futsal-shark.webp',
    alt: 'Chuteira Umbro Pro 5 Bump Shark Futsal branca e cinza',
    estoque: 30,
    tamanhos: [38, 39, 40, 41, 42]
  }
];

const state = {
  busca: '',
  categoria: 'todas',
  marca: 'todas',
  ordenacao: 'destaque',
  tamanhosSelecionados: {},
  carrinho: carregarCarrinho()
};

const elContent = document.getElementById('content');
const elContagem = document.getElementById('contagemProdutos');
const elBusca = document.getElementById('buscaProduto');
const elFiltroMarca = document.getElementById('filtroMarca');
const elOrdenacao = document.getElementById('ordenacao');
const elCarrinhoBadge = document.getElementById('carrinhoBadge');
const elCarrinhoItens = document.getElementById('carrinhoItens');
const elCarrinhoResumo = document.getElementById('carrinhoResumo');
const elFreteStatus = document.getElementById('freteStatus');
const elToastContainer = document.getElementById('toastContainer');

let modalProdutoAtual = null;
let modalTamanhoAtual = null;

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function carregarCarrinho() {
  try {
    return JSON.parse(localStorage.getItem('jotag_cart') || '[]');
  } catch {
    return [];
  }
}

function salvarCarrinho() {
  localStorage.setItem('jotag_cart', JSON.stringify(state.carrinho));
}

function obterTamanhoPadrao(produto) {
  if (state.tamanhosSelecionados[produto.id]) {
    return state.tamanhosSelecionados[produto.id];
  }
  return produto.tamanhos.includes(40) ? 40 : produto.tamanhos[0];
}

function filtrarProdutos() {
  const termo = state.busca.trim().toLowerCase();

  const filtrados = chuteiras.filter((item) => {
    const bateCat = state.categoria === 'todas' || item.categoria === state.categoria;
    const bateMarca = state.marca === 'todas' || item.marca === state.marca;
    const bateBusca =
      !termo ||
      item.nome.toLowerCase().includes(termo) ||
      item.marca.toLowerCase().includes(termo) ||
      item.categoria.toLowerCase().includes(termo) ||
      item.descricao.toLowerCase().includes(termo);

    return bateCat && bateMarca && bateBusca;
  });

  if (state.ordenacao === 'menor-preco') {
    filtrados.sort((a, b) => a.preco - b.preco);
  } else if (state.ordenacao === 'maior-preco') {
    filtrados.sort((a, b) => b.preco - a.preco);
  } else if (state.ordenacao === 'nome') {
    filtrados.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  }

  return filtrados;
}

function renderizarCatalogo() {
  const lista = filtrarProdutos();
  elContagem.textContent = `Exibindo ${lista.length} de ${chuteiras.length} chuteiras disponíveis`;

  if (lista.length === 0) {
    elContent.innerHTML = `
      <div class="estado-vazio">
        <i class="bi bi-search fs-2 text-warning d-block mb-2"></i>
        <h3>Nenhuma chuteira encontrada</h3>
        <p class="mb-3 opacity-75">Tente limpar os filtros ou buscar por outra marca ou piso.</p>
        <button type="button" class="btn btn-warning fw-bold" id="btnLimparFiltros">Limpar filtros</button>
      </div>`;
    document.getElementById('btnLimparFiltros').addEventListener('click', resetarFiltros);
    return;
  }

  elContent.innerHTML = lista
    .map((item) => {
      const corBarra = item.estoque < 30 ? 'bg-danger' : 'bg-warning';
      const textoEstoque = item.estoque < 30 ? `Últimas unidades (${item.estoque}%)` : `Estoque disponível (${item.estoque}%)`;
      const precoPix = item.preco * (1 - DESCONTO_PIX);
      const valorParcela = item.preco / 10;
      const tamSelecionado = obterTamanhoPadrao(item);

      const tamanhosHtml = item.tamanhos
        .map(
          (tam) => `
          <button type="button" class="btn-tam ${tam === tamSelecionado ? 'ativo' : ''}"
            data-tam-card="${item.id}" data-tam="${tam}" aria-label="Tamanho ${tam}">
            ${tam}
          </button>`
        )
        .join('');

      return `
        <article class="card produto h-100" id="${item.id}">
          <div class="foto">
            <div class="produto-badges">
              <span class="badge-piso">${item.categoria}</span>
              ${item.badge ? `<span class="badge-destaque">${item.badge}</span>` : ''}
            </div>
            <img src="${item.imagem}" class="card-img-top" alt="${item.alt}" loading="lazy">
          </div>
          <div class="card-body corpo">
            <span class="produto-marca-linha">${item.marca} • ${item.categoria}</span>
            <h3 class="card-title">${item.nome}</h3>
            <p class="card-text descricao">${item.descricao}</p>

            <div class="bloco-preco">
              ${item.precoOriginal ? `<span class="preco-antigo">${formatarMoeda(item.precoOriginal)}</span>` : ''}
              <p class="preco">${formatarMoeda(item.preco)}</p>
              <span class="preco-pix">${formatarMoeda(precoPix)} no Pix (5% OFF)</span>
              <span class="preco-parcela">ou 10x de ${formatarMoeda(valorParcela)} sem juros</span>
            </div>

            <div>
              <small class="d-block mb-1 opacity-75">Tamanho (BR):</small>
              <div class="tamanhos-rapidos">${tamanhosHtml}</div>
            </div>

            <div class="estoque-box">
              <small class="opacity-75">${textoEstoque}</small>
              <div class="progress" role="progressbar" aria-label="Estoque de ${item.nome}"
                aria-valuenow="${item.estoque}" aria-valuemin="0" aria-valuemax="100">
                <div class="progress-bar ${corBarra}" style="width: ${item.estoque}%"></div>
              </div>
            </div>

            <div class="acoes">
              <button type="button" class="btn btn-warning fw-bold btn-carrinho" data-id="${item.id}">
                <i class="bi bi-bag-plus-fill me-1"></i> Adicionar
              </button>
              <button type="button" class="btn btn-outline-warning fw-semibold btn-detalhes" data-id="${item.id}"
                title="Ver detalhes e especificações">
                Detalhes
              </button>
            </div>
          </div>
        </article>`;
    })
    .join('');
}

function resetarFiltros() {
  state.busca = '';
  state.categoria = 'todas';
  state.marca = 'todas';
  state.ordenacao = 'destaque';

  elBusca.value = '';
  elFiltroMarca.value = 'todas';
  elOrdenacao.value = 'destaque';
  atualizarPillsCategoria('todas');
  renderizarCatalogo();
}

function atualizarPillsCategoria(categoriaAtiva) {
  document.querySelectorAll('.pill-cat').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.cat === categoriaAtiva);
  });
}

function abrirModalProduto(produtoId) {
  const produto = chuteiras.find((c) => c.id === produtoId);
  if (!produto) return;

  modalProdutoAtual = produto;
  modalTamanhoAtual = obterTamanhoPadrao(produto);

  document.getElementById('modalMarcaCat').textContent = `${produto.marca} • ${produto.categoria}`;
  document.getElementById('modalTitulo').textContent = produto.nome;
  const img = document.getElementById('modalImagem');
  img.src = produto.imagem;
  img.alt = produto.alt;

  document.getElementById('modalDescricao').textContent = produto.descricao;
  document.getElementById('modalDestaques').innerHTML = produto.specs.map((s) => `<li>${s}</li>`).join('');

  const elAntigo = document.getElementById('modalPrecoAntigo');
  if (produto.precoOriginal) {
    elAntigo.textContent = formatarMoeda(produto.precoOriginal);
    elAntigo.classList.remove('d-none');
  } else {
    elAntigo.classList.add('d-none');
  }

  document.getElementById('modalPreco').textContent = formatarMoeda(produto.preco);
  document.getElementById('modalPix').textContent = `${formatarMoeda(produto.preco * (1 - DESCONTO_PIX))} à vista no Pix (5% OFF)`;
  document.getElementById('modalParcelas').textContent = `ou até 10x de ${formatarMoeda(produto.preco / 10)} sem juros no cartão`;

  renderizarTamanhosModal();

  const modalEl = document.getElementById('produtoModal');
  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function renderizarTamanhosModal() {
  if (!modalProdutoAtual) return;
  const container = document.getElementById('modalTamanhos');
  container.innerHTML = modalProdutoAtual.tamanhos
    .map(
      (tam) => `
      <button type="button" class="btn-tam ${tam === modalTamanhoAtual ? 'ativo' : ''}" data-modal-tam="${tam}">
        ${tam}
      </button>`
    )
    .join('');
}

function adicionarAoCarrinho(produtoId, tamanho) {
  const produto = chuteiras.find((c) => c.id === produtoId);
  if (!produto) return;

  const tam = tamanho || obterTamanhoPadrao(produto);
  const existente = state.carrinho.find((item) => item.id === produtoId && item.tamanho === tam);

  if (existente) {
    existente.qtd += 1;
  } else {
    state.carrinho.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      imagem: produto.imagem,
      tamanho: tam,
      qtd: 1
    });
  }

  salvarCarrinho();
  renderizarCarrinho();
  mostrarToast(`${produto.nome} (Tam. ${tam}) adicionada ao carrinho!`);
}

function alterarQuantidade(index, delta) {
  const item = state.carrinho[index];
  if (!item) return;

  item.qtd += delta;
  if (item.qtd <= 0) {
    state.carrinho.splice(index, 1);
  }
  salvarCarrinho();
  renderizarCarrinho();
}

function renderizarCarrinho() {
  const totalItens = state.carrinho.reduce((acc, item) => acc + item.qtd, 0);
  elCarrinhoBadge.textContent = totalItens;

  const subtotal = state.carrinho.reduce((acc, item) => acc + item.preco * item.qtd, 0);
  const faltaFrete = Math.max(0, FRETE_GRATIS_MINIMO - subtotal);
  const progressoFrete = Math.min(100, (subtotal / FRETE_GRATIS_MINIMO) * 100);

  if (subtotal === 0) {
    elFreteStatus.innerHTML = `
      <div>Frete grátis a partir de <strong>${formatarMoeda(FRETE_GRATIS_MINIMO)}</strong></div>`;
  } else if (faltaFrete > 0) {
    elFreteStatus.innerHTML = `
      <div class="mb-1">Faltam <strong>${formatarMoeda(faltaFrete)}</strong> para ganhar <strong>Frete Grátis</strong>!</div>
      <div class="progress" style="height:6px;background:#141913;">
        <div class="progress-bar bg-warning" style="width:${progressoFrete.toFixed(0)}%"></div>
      </div>`;
  } else {
    elFreteStatus.innerHTML = `
      <div class="text-success fw-semibold"><i class="bi bi-check-circle-fill me-1"></i>Parabéns! Você ganhou Frete Grátis.</div>`;
  }

  if (state.carrinho.length === 0) {
    elCarrinhoItens.innerHTML = `
      <div class="text-center py-5 opacity-75">
        <i class="bi bi-bag fs-1 d-block mb-2 text-warning"></i>
        <p class="mb-0">Seu carrinho está vazio.</p>
        <small>Escolha uma chuteira e selecione sua numeração para começar.</small>
      </div>`;
    elCarrinhoResumo.classList.add('d-none');
    return;
  }

  elCarrinhoItens.innerHTML = state.carrinho
    .map(
      (item, idx) => `
      <div class="carrinho-item">
        <img src="${item.imagem}" alt="${item.nome}">
        <div>
          <div class="carrinho-item-titulo">${item.nome}</div>
          <div class="carrinho-item-meta">Tamanho ${item.tamanho} • ${formatarMoeda(item.preco)}</div>
          <div class="qtd-controle">
            <button type="button" class="btn btn-sm btn-outline-warning" data-cart-dec="${idx}" aria-label="Diminuir quantidade">-</button>
            <span class="fw-bold small px-1">${item.qtd}</span>
            <button type="button" class="btn btn-sm btn-outline-warning" data-cart-inc="${idx}" aria-label="Aumentar quantidade">+</button>
          </div>
        </div>
        <div class="text-end">
          <div class="fw-bold text-warning small mb-1">${formatarMoeda(item.preco * item.qtd)}</div>
          <button type="button" class="btn btn-sm btn-link text-danger p-0" data-cart-rem="${idx}" aria-label="Remover item">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>`
    )
    .join('');

  const frete = subtotal >= FRETE_GRATIS_MINIMO ? 0 : FRETE_PADRAO;
  const totalCartao = subtotal + frete;
  const totalPix = subtotal * (1 - DESCONTO_PIX) + frete;

  document.getElementById('carrinhoSubtotal').textContent = formatarMoeda(subtotal);
  document.getElementById('carrinhoFrete').textContent = frete === 0 ? 'Grátis' : formatarMoeda(frete);
  document.getElementById('carrinhoTotal').textContent = formatarMoeda(totalCartao);
  document.getElementById('carrinhoPix').textContent = formatarMoeda(totalPix);

  elCarrinhoResumo.classList.remove('d-none');
}

function mostrarToast(mensagem, tipo = 'success') {
  const id = 'toast-' + Date.now();
  const icone = tipo === 'success' ? 'bi-check-circle-fill text-warning' : 'bi-info-circle-fill text-warning';

  elToastContainer.insertAdjacentHTML(
    'beforeend',
    `
    <div id="${id}" class="toast align-items-center text-bg-dark border-warning" role="status" aria-live="polite" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">
          <i class="bi ${icone} me-2"></i>${mensagem}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fechar"></button>
      </div>
    </div>`
  );

  const toastEl = document.getElementById(id);
  const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
  toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
  toast.show();
}

function atualizarUsuarioLogado() {
  const authEl = document.getElementById('authLinks');
  try {
    const usuario = JSON.parse(localStorage.getItem('jotag_usuario_logado') || 'null');
    if (usuario && usuario.nome) {
      const primeiroNome = usuario.nome.split(' ')[0];
      authEl.innerHTML = `
        <span class="usuario-logado"><i class="bi bi-person-circle"></i> Olá, ${primeiroNome}</span>
        <button type="button" class="btn btn-sm btn-outline-dark fw-semibold" id="btnSair">Sair</button>`;
      document.getElementById('btnSair').addEventListener('click', () => {
        localStorage.removeItem('jotag_usuario_logado');
        window.location.reload();
      });
    }
  } catch {
    // Ignora erro de leitura no localStorage
  }
}

// Eventos de filtros e busca
elBusca.addEventListener('input', (e) => {
  state.busca = e.target.value;
  renderizarCatalogo();
});

elFiltroMarca.addEventListener('change', (e) => {
  state.marca = e.target.value;
  renderizarCatalogo();
});

elOrdenacao.addEventListener('change', (e) => {
  state.ordenacao = e.target.value;
  renderizarCatalogo();
});

document.querySelectorAll('.pill-cat').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.categoria = btn.dataset.cat;
    atualizarPillsCategoria(state.categoria);
    renderizarCatalogo();
  });
});

document.querySelectorAll('[data-brand-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.marca = btn.dataset.brandFilter;
    elFiltroMarca.value = state.marca;
    renderizarCatalogo();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('[data-footer-cat]').forEach((link) => {
  link.addEventListener('click', () => {
    state.categoria = link.dataset.footerCat;
    atualizarPillsCategoria(state.categoria);
    renderizarCatalogo();
  });
});

// Delegação de eventos nos cards de produto
elContent.addEventListener('click', (e) => {
  const btnTam = e.target.closest('[data-tam-card]');
  if (btnTam) {
    const id = btnTam.dataset.tamCard;
    const tam = Number(btnTam.dataset.tam);
    state.tamanhosSelecionados[id] = tam;
    const card = btnTam.closest('.produto');
    card.querySelectorAll('[data-tam-card]').forEach((b) => {
      b.classList.toggle('ativo', Number(b.dataset.tam) === tam);
    });
    return;
  }

  const btnAdd = e.target.closest('.btn-carrinho');
  if (btnAdd) {
    adicionarAoCarrinho(btnAdd.dataset.id);
    return;
  }

  const btnDet = e.target.closest('.btn-detalhes');
  if (btnDet) {
    abrirModalProduto(btnDet.dataset.id);
  }
});

// Eventos do modal de produto
document.getElementById('modalTamanhos').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-modal-tam]');
  if (!btn || !modalProdutoAtual) return;
  modalTamanhoAtual = Number(btn.dataset.modalTam);
  state.tamanhosSelecionados[modalProdutoAtual.id] = modalTamanhoAtual;
  renderizarTamanhosModal();
  renderizarCatalogo();
});

document.getElementById('modalAddCarrinho').addEventListener('click', () => {
  if (!modalProdutoAtual) return;
  adicionarAoCarrinho(modalProdutoAtual.id, modalTamanhoAtual);
  bootstrap.Modal.getInstance(document.getElementById('produtoModal')).hide();
});

// Eventos do carrinho
elCarrinhoItens.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-cart-inc]');
  if (inc) {
    alterarQuantidade(Number(inc.dataset.cartInc), 1);
    return;
  }
  const dec = e.target.closest('[data-cart-dec]');
  if (dec) {
    alterarQuantidade(Number(dec.dataset.cartDec), -1);
    return;
  }
  const rem = e.target.closest('[data-cart-rem]');
  if (rem) {
    const idx = Number(rem.dataset.cartRem);
    state.carrinho.splice(idx, 1);
    salvarCarrinho();
    renderizarCarrinho();
  }
});

document.getElementById('btnLimparCarrinho').addEventListener('click', () => {
  state.carrinho = [];
  salvarCarrinho();
  renderizarCarrinho();
});

document.getElementById('btnFinalizarCompra').addEventListener('click', () => {
  if (state.carrinho.length === 0) return;
  const codigoPedido = 'JG-' + Math.floor(100000 + Math.random() * 900000);
  state.carrinho = [];
  salvarCarrinho();
  renderizarCarrinho();
  bootstrap.Offcanvas.getInstance(document.getElementById('carrinhoOffcanvas')).hide();
  mostrarToast(`Pedido ${codigoPedido} confirmado com sucesso! Obrigado por comprar na JotaG.`);
});

// Inicialização
atualizarUsuarioLogado();
renderizarCatalogo();
renderizarCarrinho();
