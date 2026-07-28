/* ==========================================================================
   FLOR DE FIO — INTERACTIVE FUNCTIONALITY (JAVASCRIPT)
   ========================================================================== */

// Product Database
const products = [
  {
    id: 1,
    name: "Cardigã Brisa da Manhã",
    category: "vestuario",
    categoryLabel: "Vestuário",
    price: 380.00,
    priceFormatted: "R$ 380,00",
    tag: "Mais Vendido",
    image: "assets/crochet_cardigan.png",
    description: "Cardigã leve tecido à mão com laçadas abertas em ponto rede de algodão natural. Possui botões em madeira de reflorestamento e caimento fluido ideal para dias amenos.",
    material: "100% Algodão Puro Mercerizado",
    leadTime: "Confecção em 8 dias úteis",
    care: "Lavar à mão em água fria com sabão neutro"
  },
  {
    id: 2,
    name: "Bolsa Tote Fio de Sol",
    category: "acessorios",
    categoryLabel: "Bolsas & Acessórios",
    price: 240.00,
    priceFormatted: "R$ 240,00",
    tag: "Algodão 100%",
    image: "assets/crochet_bag.png",
    description: "Bolsa modelo tote utilitária com trama fechada e alças reforçadas. Combinação harmoniosa de creme natural com verde oliva escuro. Acompanha saquinho interno protetor.",
    material: "Fio de Algodão Rústico & Couro Ecológico",
    leadTime: "Pronta Entrega / Sob Encomenda (5 dias)",
    care: "Secar estendida na horizontal"
  },
  {
    id: 3,
    name: "Manta Afeto Granny Square",
    category: "decoracao",
    categoryLabel: "Casa & Decoração",
    price: 520.00,
    priceFormatted: "R$ 520,00",
    tag: "Edição Limitada",
    image: "assets/crochet_blanket.png",
    description: "Manta artesanal gigante composta por 48 quadrados concêntricos trançados um a um. Toque aveludado, ideal para ornamentar sofás e poltronas com aconchego.",
    material: "Algodão com toque de lã natural",
    leadTime: "Confecção em 12 dias úteis",
    care: "Higienização delicada manual"
  },
  {
    id: 4,
    name: "Chapéu Bucket Trançado",
    category: "acessorios",
    categoryLabel: "Bolsas & Acessórios",
    price: 160.00,
    priceFormatted: "R$ 160,00",
    tag: "Tendência",
    image: "assets/crochet_hat.png",
    description: "Chapéu estilo bucket moderno confeccionado com ponto alto estruturado. Proteção estilosa com ventilação natural dos fios respiráveis.",
    material: "100% Linha de Algodão Orgânico",
    leadTime: "Confecção em 4 dias úteis",
    care: "Guardar sem dobrar a copa"
  },
  {
    id: 5,
    name: "Almofada Relevo Natural",
    category: "decoracao",
    categoryLabel: "Casa & Decoração",
    price: 190.00,
    priceFormatted: "R$ 190,00",
    tag: "Textura Exclusiva",
    image: "assets/crochet_cushion.png",
    description: "Capa de almofada com relevo em pontos pipoca e trançados geométricos. Verso em linho cru com zíper invisível para fácil remoção.",
    material: "Capa em Algodão Crochetado + Verso em Linho",
    leadTime: "Confecção em 5 dias úteis",
    care: "Lavar a capa do avesso"
  },
  {
    id: 6,
    name: "Caixa Atelier - Kit Especial",
    category: "especial",
    categoryLabel: "Edição Especial",
    price: 450.00,
    priceFormatted: "R$ 450,00",
    tag: "Conjunto Afetivo",
    image: "assets/crochet_atelier.png",
    description: "Caixa de presente artesanal contendo 1 necessaire em crochê, 2 descansos de xícara ponto flor, 1 sachê perfumado de lavanda e mini agulha comemorativa gravada em madeira.",
    material: "Conjunto Multimateriais Orgânicos",
    leadTime: "Confecção em 6 dias úteis",
    care: "Instruções acompanham na caixa"
  }
];

// State Management
let currentFilter = 'todas';
let wishlist = new Set();
let builderState = {
  itemType: 'Bolsa Artesanal',
  colors: 'Verde Oliva & Creme',
  size: 'Médio (Padrão)',
  customNote: ''
};

// DOM Content Loaded Initializer
document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();
  initHeaderScroll();
  initFilterTabs();
  initFaqAccordion();
  initCustomBuilder();
  initMobileDrawer();
});

// Render Catalog Grid
function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const filteredProducts = currentFilter === 'todas' 
    ? products 
    : products.filter(p => p.category === currentFilter);

  grid.innerHTML = filteredProducts.map(product => `
    <article class="product-card" data-id="${product.id}">
      <div class="card-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="card-tag">${product.tag}</span>
        <button class="btn-wishlist ${wishlist.has(product.id) ? 'active' : ''}" 
                onclick="toggleWishlist(event, ${product.id})" 
                aria-label="Adicionar aos favoritos">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${wishlist.has(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div class="card-body">
        <span class="card-category">${product.categoryLabel}</span>
        <h3 class="card-title">${product.name}</h3>
        <p class="card-description">${product.description}</p>
        <div class="card-footer">
          <span class="card-price">${product.priceFormatted}</span>
          <button class="btn-card-action" onclick="openProductModal(${product.id})">
            Ver Peça
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// Filter Tabs Logic
function initFilterTabs() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      currentFilter = e.target.getAttribute('data-filter');
      renderCatalog();
    });
  });
}

// Wishlist Toggle
function toggleWishlist(e, productId) {
  e.stopPropagation();
  if (wishlist.has(productId)) {
    wishlist.delete(productId);
    showToast('Removido dos seus favoritos');
  } else {
    wishlist.add(productId);
    showToast('Adicionado aos seus favoritos 🌿');
  }
  
  // Update heart badge counter in nav
  const badge = document.getElementById('fav-count');
  if (badge) badge.textContent = wishlist.size;

  renderCatalog();
}

// Modal Quick View
function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const backdrop = document.getElementById('product-modal');
  if (!backdrop) return;

  document.getElementById('modal-img').src = product.image;
  document.getElementById('modal-img').alt = product.name;
  document.getElementById('modal-title').textContent = product.name;
  document.getElementById('modal-price').textContent = product.priceFormatted;
  document.getElementById('modal-desc').textContent = product.description;
  document.getElementById('modal-material').textContent = product.material;
  document.getElementById('modal-leadtime').textContent = product.leadTime;
  document.getElementById('modal-care').textContent = product.care;

  // Set order button WhatsApp action
  const orderBtn = document.getElementById('modal-order-btn');
  const message = encodeURIComponent(`Olá! Vi no site a peça "${product.name}" (${product.priceFormatted}) e gostaria de mais informações para encomenda.`);
  orderBtn.onclick = () => {
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const backdrop = document.getElementById('product-modal');
  if (backdrop) backdrop.classList.remove('active');
  document.body.style.overflow = '';
}

// Custom Order Builder Logic
function initCustomBuilder() {
  // Option buttons for item type
  const typeBtns = document.querySelectorAll('[data-builder-type]');
  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      builderState.itemType = btn.getAttribute('data-builder-type');
      updateBuilderSummary();
    });
  });

  // Color Swatch buttons
  const colorBtns = document.querySelectorAll('[data-builder-color]');
  colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      colorBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      builderState.colors = btn.getAttribute('data-builder-color');
      updateBuilderSummary();
    });
  });

  // Size buttons
  const sizeBtns = document.querySelectorAll('[data-builder-size]');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      builderState.size = btn.getAttribute('data-builder-size');
      updateBuilderSummary();
    });
  });

  // Custom Note Input
  const noteInput = document.getElementById('builder-note');
  if (noteInput) {
    noteInput.addEventListener('input', (e) => {
      builderState.customNote = e.target.value;
      updateBuilderSummary();
    });
  }

  // Submit via WhatsApp
  const submitBtn = document.getElementById('builder-submit-whatsapp');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const noteText = builderState.customNote ? `\n• Observações: "${builderState.customNote}"` : '';
      const text = `Olá, Flor de Fio! Gostaria de encomendar uma peça personalizada sob medida:\n\n• Peça: ${builderState.itemType}\n• Paleta de Cores: ${builderState.colors}\n• Tamanho: ${builderState.size}${noteText}\n\nPodemos combinar os detalhes?`;
      window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(text)}`, '_blank');
    });
  }
}

function updateBuilderSummary() {
  document.getElementById('summary-type').textContent = builderState.itemType;
  document.getElementById('summary-colors').textContent = builderState.colors;
  document.getElementById('summary-size').textContent = builderState.size;

  // Dynamic estimate logic
  let estimateDays = "7 a 10 dias úteis";
  if (builderState.itemType.includes('Manta')) estimateDays = "12 a 15 dias úteis";
  if (builderState.itemType.includes('Acessório') || builderState.itemType.includes('Bucket')) estimateDays = "4 a 6 dias úteis";
  
  document.getElementById('summary-estimate').textContent = estimateDays;
}

// FAQ Accordion
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

// Header Scroll Shadow
function initHeaderScroll() {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Mobile Menu Drawer
function initMobileDrawer() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('mobile-drawer-close');

  if (toggle && drawer) {
    toggle.addEventListener('click', () => drawer.classList.add('active'));
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', () => drawer.classList.remove('active'));
  }
}

// Toast Notification
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
      <path d="m9 12 2 2 4-4"></path>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
