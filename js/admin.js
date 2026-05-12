const AdminController = (() => {
  const loginModal = document.getElementById('loginModal');
  const loginBtn = document.getElementById('adminLoginBtn');
  const loginFeedback = document.getElementById('loginFeedback');
  const passwordInput = document.getElementById('adminPassword');
  const adminDashboard = document.getElementById('adminDashboard');
  const imageInput = document.getElementById('productImage');
  const previewPanel = document.getElementById('imagePreview');
  const form = document.getElementById('productForm');
  const feedback = document.getElementById('adminFeedback');
  const productName = document.getElementById('productName');
  const productPrice = document.getElementById('productPrice');
  const productDescription = document.getElementById('productDescription');
  const productSizes = document.getElementById('productSizes');
  const productPromotion = document.getElementById('productPromotion');
  const productKeywords = document.getElementById('productKeywords');
  const adminListGrid = document.getElementById('adminListGrid');
  const AUTH_KEY = 'nakalowosha_admin_logged_in';
  const adminPassword = 'Nakalowosha@2026';
  let imageDataUrl = '';

  function isAuthenticated() {
    return localStorage.getItem(AUTH_KEY) === 'true';
  }

  function showLogin() {
    if (loginModal) loginModal.style.display = 'grid';
  }

  function hideLogin() {
    if (loginModal) loginModal.style.display = 'none';
  }

  function renderAdminProducts() {
    if (!adminListGrid) return;
    const adminProducts = ProductStore.getProducts().filter((product) => String(product.id).startsWith('admin-'));
    if (!adminProducts.length) {
      adminListGrid.innerHTML = '<div style="padding:20px; color: var(--text-secondary);">No admin-uploaded products yet.</div>';
      return;
    }
    adminListGrid.innerHTML = adminProducts.map((product) => `
      <div class="admin-item">
        <h4>${product.name}</h4>
        <p>${product.price}</p>
        <p>${product.sizes}</p>
      </div>
    `).join('');
  }

  function showFeedback(message, isError = false) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.style.color = isError ? '#ff8a00' : '#f2b63b';
  }

  function handleLogin() {
    if (!passwordInput) return;
    const value = passwordInput.value.trim();
    if (value === adminPassword) {
      localStorage.setItem(AUTH_KEY, 'true');
      hideLogin();
      renderAdminProducts();
      App.clearAdminTrigger();
      return;
    }
    if (loginFeedback) loginFeedback.textContent = 'Password incorrect. Please try again.';
  }

  function handleImagePreview() {
    if (!imageInput || !previewPanel) return;
    const file = imageInput.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showFeedback('Image must be 5MB or smaller.', true);
      imageInput.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      imageDataUrl = reader.result;
      previewPanel.innerHTML = `<img src="${imageDataUrl}" alt="Preview" style="width:100%; height:100%; object-fit:contain; border-radius:20px;" />`;
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!imageDataUrl) return showFeedback('Select a product image before uploading.', true);
    if (!productName.value.trim() || !productPrice.value.trim() || !productDescription.value.trim() || !productSizes.value.trim() || !productPromotion.value.trim()) {
      return showFeedback('All fields except keywords are required.', true);
    }
    const payload = {
      image: imageDataUrl,
      name: productName.value.trim(),
      description: productDescription.value.trim(),
      price: productPrice.value.trim(),
      promotion: productPromotion.value.trim(),
      sizes: productSizes.value.trim(),
      tags: productKeywords.value.trim().split(',').map((tag) => tag.trim()).filter(Boolean)
    };
    ProductStore.addAdminProduct(payload);
    showFeedback('Product uploaded successfully. It is now available in the catalog.');
    form.reset();
    imageDataUrl = '';
    if (previewPanel) previewPanel.innerHTML = 'Preview will appear after selection.';
    renderAdminProducts();
    App.init();
  }

  function initForm() {
    if (!form) return;
    form.addEventListener('submit', handleSubmit);
    if (imageInput) imageInput.addEventListener('change', handleImagePreview);
  }

  return {
    init() {
      if (!isAuthenticated()) {
        showLogin();
      } else {
        hideLogin();
      }
      if (loginBtn) loginBtn.addEventListener('click', handleLogin);
      initForm();
      renderAdminProducts();
      if (App.getAdminTrigger()) showLogin();
    }
  };
})();

window.addEventListener('DOMContentLoaded', () => AdminController.init());
