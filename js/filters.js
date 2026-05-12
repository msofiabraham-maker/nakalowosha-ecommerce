const FilterController = (() => {
  const productGrid = document.getElementById('productGrid');
  const filterButtons = document.querySelectorAll('.filter-button');
  let activeCategory = 'all';
  let activeSearch = '';

  function parseCategory(product, category) {
    if (category === 'all') return true;
    const categories = ProductStore.classifyCategories(product);
    return categories.includes(category);
  }

  function matchesSearch(product, searchTerm) {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const fields = [product.name, product.description, product.price, product.sizes, ...product.tags];
    return fields.some((field) => String(field).toLowerCase().includes(term));
  }

  function renderCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card reveal';
    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <span class="product-tag">${product.promotion} off</span>
      <h3 class="product-title">${product.name}</h3>
      <p>${product.description}</p>
      <p class="product-price">${product.price}</p>
      <div class="product-card-actions">
        <button type="button" class="button button-secondary" data-action="view" data-product-id="${product.id}">View Details</button>
        <button type="button" class="button button-primary" data-action="add" data-product-id="${product.id}">Add to cart</button>
      </div>
    `;
    return card;
  }

  function renderProducts() {
    if (!productGrid) return;
    productGrid.innerHTML = '';
    const products = ProductStore.getProducts().filter((product) => {
      return parseCategory(product, activeCategory) && matchesSearch(product, activeSearch);
    });
    if (products.length === 0) {
      productGrid.innerHTML = '<div class="glass-panel" style="padding:32px; text-align:center; color: var(--text-secondary);">No products match your search or filter. Try another keyword.</div>';
      return;
    }
    products.forEach((product) => {
      productGrid.appendChild(renderCard(product));
    });
  }

  function handleProductGridClick(event) {
    const button = event.target.closest('button[data-action][data-product-id]');
    if (!button || !productGrid.contains(button)) return;

    const productId = button.dataset.productId;
    if (!productId) return;

    if (button.dataset.action === 'add') {
      event.stopPropagation();
      ProductStore.addToCart(productId, 1);
      if (window.App && window.App.refreshCartCount) {
        App.refreshCartCount();
      }
      button.textContent = 'Added';
      setTimeout(() => { button.textContent = 'Add to cart'; }, 1200);
      return;
    }

    if (button.dataset.action === 'view') {
      window.location.href = `product.html?id=${productId}`;
    }
  }

  function initFilters() {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
        activeCategory = button.dataset.filter;
        renderProducts();
      });
    });
    renderProducts();
  }

  return {
    init() {
      initFilters();
      if (productGrid) {
        productGrid.addEventListener('click', handleProductGridClick);
      }
    },
    updateSearch(query) {
      activeSearch = query;
      renderProducts();
    }
  };
})();

window.FilterController = FilterController;

window.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('productGrid')) {
    FilterController.init();
  }
});
