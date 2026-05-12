const App = (() => {
  const adminTriggerKey = 'nakalowosha_admin_open';
  const cartCountEls = () => Array.from(document.querySelectorAll('.cart-count'));
  const mobileNav = document.getElementById('mobileNav');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const heroWhatsApp = document.getElementById('heroWhatsApp');
  const whatsappFloat = document.getElementById('whatsappFloat');

  function setCartCount() {
    const count = ProductStore.getCart().reduce((total, item) => total + Number(item.quantity || 0), 0);
    cartCountEls().forEach((el) => { el.textContent = count; });
  }

  function toggleMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.toggle('open');
  }

  function toggleSearchPanel() {
    if (!searchPanel) return;
    searchPanel.classList.toggle('open');
  }

  function initMenuButtons() {
    if (mobileToggle) mobileToggle.addEventListener('click', toggleMobileNav);
    if (searchToggle) searchToggle.addEventListener('click', toggleSearchPanel);
  }

  function initWhatsAppButtons() {
    const message = 'Hello NAKALOWOSHA, I would like assistance with a premium order.';
    const link = `https://wa.me/265999291362?text=${encodeURIComponent(message)}`;
    if (heroWhatsApp) heroWhatsApp.addEventListener('click', () => window.open(link, '_blank'));
    if (whatsappFloat) whatsappFloat.addEventListener('click', () => window.open(link, '_blank'));
  }

  function initAdminShortcut() {
    window.addEventListener('keydown', (event) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'a') {
        localStorage.setItem(adminTriggerKey, 'true');
        window.location.href = 'admin.html';
      }
    });
  }

  function revealOnScroll() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  }

  function initPageLoader() {
    const loader = document.getElementById('pageLoader');
    if (!loader) return;
    window.addEventListener('load', () => {
      loader.classList.add('loaded');
      setTimeout(() => loader.remove(), 800);
    });
  }

  function initSearchInput() {
    const input = document.getElementById('globalSearch');
    if (!input) return;
    input.addEventListener('input', (event) => {
      const query = event.target.value.trim();
      if (window.SearchController) {
        SearchController.updateSearch(query);
      }
    });
  }

  function getQueryParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
  }

  function initProductPage() {
    const nameEl = document.getElementById('productName');
    const imageEl = document.getElementById('productImage');
    const descriptionEl = document.getElementById('productDescription');
    const priceEl = document.getElementById('productPrice');
    const sizesEl = document.getElementById('productSizes');
    const promoEl = document.getElementById('productPromo');
    const categoryEl = document.getElementById('productCategory');
    const skuEl = document.getElementById('productSKU');
    const relatedEl = document.getElementById('relatedProducts');
    const quantityInput = document.getElementById('productQuantity');
    const addBtn = document.getElementById('addToCartBtn');
    const buyBtn = document.getElementById('buyNowBtn');
    const minusBtn = document.getElementById('quantityMinus');
    const plusBtn = document.getElementById('quantityPlus');

    if (!nameEl || !imageEl) return;
    const productId = getQueryParam('id');
    const product = ProductStore.getProductById(productId) || ProductStore.getProducts()[0];
    if (!product) return;
    nameEl.textContent = product.name;
    imageEl.src = product.image;
    imageEl.alt = product.name;
    descriptionEl.textContent = product.description;
    priceEl.textContent = product.price;
    sizesEl.textContent = product.sizes;
    promoEl.textContent = product.promotion;
    categoryEl.textContent = ProductStore.classifyCategories(product)[0] || 'Luxury collection';
    skuEl.textContent = product.id.toUpperCase();

    function updateQuantity(value) {
      if (!quantityInput) return;
      const current = Math.max(1, Number(quantityInput.value) || 1);
      quantityInput.value = value;
    }

    if (minusBtn) minusBtn.addEventListener('click', () => {
      const value = Math.max(1, Number(quantityInput.value) - 1);
      updateQuantity(value);
    });
    if (plusBtn) plusBtn.addEventListener('click', () => {
      const value = Math.max(1, Number(quantityInput.value) + 1);
      updateQuantity(value);
    });

    function addCurrentToCart() {
      const quantity = Math.max(1, Number(quantityInput.value) || 1);
      ProductStore.addToCart(product.id, quantity);
      setCartCount();
      alert('Product added to cart.');
    }

    if (addBtn) addBtn.addEventListener('click', addCurrentToCart);
    if (buyBtn) buyBtn.addEventListener('click', () => {
      addCurrentToCart();
      window.location.href = 'cart.html';
    });

    if (relatedEl) {
      const related = ProductStore.getRelatedProducts(product.id);
      relatedEl.innerHTML = related.map((item) => `
        <div class="product-card reveal">
          <div class="product-image"><img src="${item.image}" alt="${item.name}" loading="lazy" /></div>
          <span class="product-tag">${item.promotion} off</span>
          <h3 class="product-title">${item.name}</h3>
          <p>${item.price}</p>
          <div class="product-card-actions">
            <button type="button" class="button button-secondary" data-action="view" data-product-id="${item.id}">View</button>
            <button type="button" class="button button-primary" data-action="add" data-product-id="${item.id}">Add</button>
          </div>
        </div>
      `).join('');
      relatedEl.querySelectorAll('[data-action="add"]').forEach((button) => {
        button.addEventListener('click', () => {
          ProductStore.addToCart(button.dataset.productId, 1);
          setCartCount();
          button.textContent = 'Added';
          setTimeout(() => { button.textContent = 'Add'; }, 1200);
        });
      });
      relatedEl.querySelectorAll('[data-action="view"]').forEach((button) => {
        button.addEventListener('click', () => {
          window.location.href = `product.html?id=${button.dataset.productId}`;
        });
      });
    }
  }

  function initLinks() {
    document.body.addEventListener('click', (event) => {
      const viewTarget = event.target.closest('[data-action="view"][data-product-id]');
      if (!viewTarget) return;
      const id = viewTarget.dataset.productId;
      if (id) window.location.href = `product.html?id=${id}`;
    });
  }

  return {
    init() {
      initPageLoader();
      initMenuButtons();
      initWhatsAppButtons();
      initAdminShortcut();
      initSearchInput();
      setCartCount();
      revealOnScroll();
      initLinks();
      initProductPage();
    },
    refreshCartCount() {
      setCartCount();
    },
    getAdminTrigger() {
      return localStorage.getItem(adminTriggerKey) === 'true';
    },
    clearAdminTrigger() {
      localStorage.removeItem(adminTriggerKey);
    }
  };
})();

window.App = App;

window.addEventListener('DOMContentLoaded', () => App.init());
