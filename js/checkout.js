const CheckoutController = (() => {
  const stepsEl = document.getElementById('checkoutSteps');
  const bodyEl = document.getElementById('checkoutBody');
  const backBtn = document.getElementById('checkoutBack');
  const nextBtn = document.getElementById('checkoutNext');
  let currentStep = 0;
  const state = {
    paymentMethod: null,
    transactionId: '',
    accountName: '',
    address: '',
    phone: '',
    courier: '',
    courierOther: ''
  };

  const checkoutSteps = [
    'Payment Method',
    'Transaction ID',
    'Account Name',
    'Delivery Address',
    'Courier',
    'Complete'
  ];

  const paymentMethods = [
    {
      key: 'airtel',
      title: 'Airtel Money',
      number: '0994537369',
      account: 'Kettie Masewo',
      image: 'images/payments/AIRTEL.jpeg'
    },
    {
      key: 'mpamba',
      title: 'TNM Mpamba',
      number: '0882294817',
      account: 'Kettie Masewo',
      image: 'images/payments/MPAMBA.jpeg'
    },
    {
      key: 'national',
      title: 'National Bank',
      number: '1007620744',
      account: 'Kettie Masewo',
      image: 'images/payments/NATIONAL BANK.jpg'
    }
  ];

  const couriers = ['CTS Courier', 'Speed Courier', 'Malawi Post Corporation (MPC)', 'SOSOSO Bus Service', 'MATOURS Bus Service', 'Minibus/Taxi Drivers', 'Others'];

  function renderStepIndicators() {
    if (!stepsEl) return;
    stepsEl.innerHTML = checkoutSteps.map((title, index) => {
      return `<div class="checkout-step ${index === currentStep ? 'active' : ''}">${title}</div>`;
    }).join('');
  }

  function renderPaymentStep() {
    bodyEl.innerHTML = `
      <div class="payment-grid">
        ${paymentMethods.map((method) => `
          <label class="payment-card ${state.paymentMethod === method.key ? 'active' : ''}">
            <input type="radio" name="paymentMethod" value="${method.key}" ${state.paymentMethod === method.key ? 'checked' : ''} />
            <h4>${method.title}</h4>
            <p>${method.number}</p>
            <small>${method.account}</small>
            <img src="${method.image}" alt="${method.title}" />
          </label>
        `).join('')}
      </div>
    `;
    bodyEl.querySelectorAll('input[name="paymentMethod"]').forEach((input) => {
      input.addEventListener('change', (event) => {
        state.paymentMethod = event.target.value;
        renderPaymentStep();
      });
    });
  }

  function renderTransactionStep() {
    bodyEl.innerHTML = `
      <div class="form-row">
        <textarea id="transactionId" placeholder="Paste your transaction ID message from your payment confirmation." rows="5">${state.transactionId}</textarea>
      </div>
    `;
  }

  function renderAccountStep() {
    bodyEl.innerHTML = `
      <div class="form-row">
        <input type="text" id="accountName" placeholder="Account name used for payment" value="${state.accountName}" />
      </div>
    `;
  }

  function renderAddressStep() {
    bodyEl.innerHTML = `
      <div class="form-row">
        <textarea id="deliveryAddress" placeholder="Full delivery address" rows="3">${state.address}</textarea>
        <input type="tel" id="deliveryPhone" placeholder="Phone number" value="${state.phone}" />
      </div>
    `;
  }

  function renderCourierStep() {
    bodyEl.innerHTML = `
      <div class="payment-grid">
        ${couriers.map((courier) => `
          <label class="payment-card ${state.courier === courier ? 'active' : ''}">
            <input type="radio" name="courier" value="${courier}" ${state.courier === courier ? 'checked' : ''} />
            <h4>${courier}</h4>
          </label>
        `).join('')}
      </div>
      <div class="form-row" id="courierOtherField" style="display: ${state.courier === 'Others' ? 'grid' : 'none'}; margin-top:18px;">
        <input type="text" id="courierOther" placeholder="Specify other carrier" value="${state.courierOther}" />
      </div>
    `;
    bodyEl.querySelectorAll('input[name="courier"]').forEach((input) => {
      input.addEventListener('change', (event) => {
        state.courier = event.target.value;
        renderCourierStep();
      });
    });
    const otherInput = document.getElementById('courierOther');
    if (otherInput) {
      otherInput.addEventListener('input', (event) => {
        state.courierOther = event.target.value;
      });
    }
  }

  function renderCompleteStep() {
    const cartItems = ProductStore.getCart();
    const product = cartItems.length ? ProductStore.getProductById(cartItems[0].id) : null;
    bodyEl.innerHTML = `
      <div class="section-tag">
        <span>Success</span>
        <h2>Order details are ready for WhatsApp confirmation.</h2>
        <p>Your order will be prepared for premium handling and delivery.</p>
      </div>
      <div class="glass-panel" style="padding:26px;">
        <p><strong>Payment:</strong> ${state.paymentMethod || 'Not selected'}</p>
        <p><strong>Transaction ID:</strong> ${state.transactionId || 'Pending'}</p>
        <p><strong>Account name:</strong> ${state.accountName || 'Pending'}</p>
        <p><strong>Delivery:</strong> ${state.address || 'Pending'}</p>
        <p><strong>Phone:</strong> ${state.phone || 'Pending'}</p>
        <p><strong>Courier:</strong> ${state.courier === 'Others' ? state.courierOther || 'Others' : state.courier}</p>
        <button class="button button-primary" id="finishCheckout">Send WhatsApp Order</button>
      </div>
    `;
    const button = document.getElementById('finishCheckout');
    if (button) button.addEventListener('click', completePurchase);
  }

  function validateCurrentStep() {
    if (currentStep === 0) {
      if (!state.paymentMethod) return { valid: false, message: 'Select a payment method to continue.' };
    }
    if (currentStep === 1) {
      const textarea = document.getElementById('transactionId');
      state.transactionId = textarea ? textarea.value.trim() : '';
      if (!state.transactionId) return { valid: false, message: 'Paste your transaction ID to continue.' };
    }
    if (currentStep === 2) {
      const input = document.getElementById('accountName');
      state.accountName = input ? input.value.trim() : '';
      if (!state.accountName) return { valid: false, message: 'Enter the account name used for payment.' };
    }
    if (currentStep === 3) {
      const addressInput = document.getElementById('deliveryAddress');
      const phoneInput = document.getElementById('deliveryPhone');
      state.address = addressInput ? addressInput.value.trim() : '';
      state.phone = phoneInput ? phoneInput.value.trim() : '';
      if (!state.address || !state.phone) return { valid: false, message: 'Please provide delivery address and phone number.' };
    }
    if (currentStep === 4) {
      const courierSelect = bodyEl.querySelector('input[name="courier"]:checked');
      state.courier = courierSelect ? courierSelect.value : '';
      if (!state.courier) return { valid: false, message: 'Select a courier service.' };
      if (state.courier === 'Others') {
        const otherInput = document.getElementById('courierOther');
        state.courierOther = otherInput ? otherInput.value.trim() : '';
        if (!state.courierOther) return { valid: false, message: 'Specify the courier service.' };
      }
    }
    return { valid: true };
  }

  function completePurchase() {
    const cartItems = ProductStore.getCart();
    const url = buildWhatsAppUrl(cartItems);
    bodyEl.innerHTML = `
      <div class="section-tag">
        <span>Order confirmed</span>
        <h2>Thank you for your purchase.</h2>
        <p>Your order will be sent to WhatsApp for final confirmation and delivery coordination.</p>
      </div>
    `;
    setTimeout(() => window.open(url, '_blank'), 800);
  }

  function buildWhatsAppUrl(cartItems) {
    const productLines = cartItems.map((item) => {
      const product = ProductStore.getProductById(item.id);
      return `${product ? product.name : 'Product'} x${item.quantity}`;
    }).join('\n');
    const courier = state.courier === 'Others' ? state.courierOther : state.courier;
    const rawMessage = `Hello NAKALOWOSHA,\n\nI would like to confirm my order with the following details:\n\nProducts:\n${productLines}\n\nQuantity: ${cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0)}\nAccount name: ${state.accountName}\nTransaction ID: ${state.transactionId}\nPayment method: ${state.paymentMethod}\nDelivery address: ${state.address}\nPhone: ${state.phone}\nCourier: ${courier}\n\nPlease confirm the next steps.`;
    return `https://wa.me/265999291362?text=${encodeURIComponent(rawMessage)}`;
  }

  function renderStep() {
    renderStepIndicators();
    if (!bodyEl) return;
    if (currentStep === 0) renderPaymentStep();
    if (currentStep === 1) renderTransactionStep();
    if (currentStep === 2) renderAccountStep();
    if (currentStep === 3) renderAddressStep();
    if (currentStep === 4) renderCourierStep();
    if (currentStep === 5) renderCompleteStep();
    backBtn.disabled = currentStep === 0;
    if (currentStep === checkoutSteps.length - 1) nextBtn.style.display = 'none'; else nextBtn.style.display = 'inline-flex';
  }

  function initActions() {
    if (backBtn) backBtn.addEventListener('click', () => {
      currentStep = Math.max(0, currentStep - 1);
      renderStep();
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
      const validation = validateCurrentStep();
      if (!validation.valid) {
        alert(validation.message);
        return;
      }
      currentStep = Math.min(checkoutSteps.length - 1, currentStep + 1);
      renderStep();
    });
  }

  function init() {
    if (!document.getElementById('checkoutWizard')) return;
    const cart = ProductStore.getCart();
    if (!cart.length) {
      bodyEl.innerHTML = '<div class="glass-panel" style="padding:32px; text-align:center; color: var(--text-secondary);">Your cart is empty. Add items before beginning checkout.</div>';
      if (nextBtn) nextBtn.disabled = true;
      return;
    }
    renderStep();
    initActions();
  }

  return { init };
})();

window.addEventListener('DOMContentLoaded', () => CheckoutController.init());
