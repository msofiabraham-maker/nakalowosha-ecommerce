const CartController = (() => {
  const cartItemsContainer = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutButton = document.getElementById('checkoutButton');

  function parsePrice(value) {
    const numeric = String(value).replace(/[Kk\s,]/g, '').replace(/[^0-9.]/g, '');
    return parseFloat(numeric) || 0;
  }

  function formatPrice(amount) {
    return `K${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function getCartItems() {
    return ProductStore.getCart().map((item) => {
      const product = ProductStore.getProductById(item.id);
      return { ...product, quantity: item.quantity || 1 };
    }).filter((item) => item && item.id);
  }

  function saveCart(cart) {
    ProductStore.saveCart(cart);
    App.init();
  }

  function updateCartTotal(cartItems) {
    const total = cartItems.reduce((sum, item) => sum + parsePrice(item.price) * item.quantity, 0);
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(total);
  }

  function renderCart() {
    if (!cartItemsContainer) return;
    const items = getCartItems();
    if (items.length === 0) {
      cartItemsContainer.innerHTML = '<div class="glass-panel" style="padding:32px; text-align:center; color: var(--text-secondary);">Your cart is empty. Add luxury products to continue.</div>';
      if (checkoutButton) checkoutButton.disabled = true;
      if (cartTotalEl) cartTotalEl.textContent = 'K0.00';
      return;
    }
    checkoutButton.disabled = false;
    cartItemsContainer.innerHTML = items.map((item) => {
      const label = item.quantity >= 7 ? 'Order Now' : 'Buy Now';
      return `
        <div class="cart-item reveal">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <p class="product-price">${item.price}</p>
            <p><strong>Action:</strong> ${label}</p>
            <div class="quantity-control">
              <button type="button" data-action="decrement" data-id="${item.id}">-</button>
              <input type="number" min="1" value="${item.quantity}" data-id="${item.id}" class="cart-quantity" />
              <button type="button" data-action="increment" data-id="${item.id}">+</button>
            </div>
          </div>
          <div class="cart-item-actions">
            <button class="button button-secondary" data-action="remove" data-id="${item.id}">Remove</button>
          </div>
        </div>
      `;
    }).join('');
    updateCartTotal(items);
    attachItemEvents();
  }

  function attachItemEvents() {
    if (!cartItemsContainer) return;
    cartItemsContainer.querySelectorAll('[data-action="remove"]').forEach((button) => {
      button.addEventListener('click', () => {
        const id = button.dataset.id;
        const cart = ProductStore.getCart().filter((item) => item.id !== id);
        saveCart(cart);
        renderCart();
      });
    });
    cartItemsContainer.querySelectorAll('[data-action="increment"], [data-action="decrement"]').forEach((button) => {
      button.addEventListener('click', () => {
        const id = button.dataset.id;
        const cart = ProductStore.getCart();
        const item = cart.find((entry) => entry.id === id);
        if (!item) return;
        if (button.dataset.action === 'increment') item.quantity += 1;
        if (button.dataset.action === 'decrement') item.quantity = Math.max(1, item.quantity - 1);
        saveCart(cart);
        renderCart();
      });
    });
    cartItemsContainer.querySelectorAll('.cart-quantity').forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.dataset.id;
        const cart = ProductStore.getCart();
        const item = cart.find((entry) => entry.id === id);
        if (!item) return;
        item.quantity = Math.max(1, Number(input.value) || 1);
        saveCart(cart);
        renderCart();
      });
    });
  }

  function initCheckoutButton() {
    if (!checkoutButton) return;
    checkoutButton.addEventListener('click', () => {
      window.location.href = 'checkout.html';
    });
  }

  return {
    init() {
      renderCart();
      initCheckoutButton();
    }
  };
})();

window.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('cartItems')) CartController.init();
});
