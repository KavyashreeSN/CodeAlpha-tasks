// Checkout page script

document.addEventListener('DOMContentLoaded', async () => {
  // Check if user is logged in
  const auth = await apiFetch(`${API.auth}/me`);
  if (!auth.success || !auth.user) {
    showToast('Please login to checkout', 'info');
    setTimeout(() => (window.location.href = '/login?redirect=/checkout'), 1500);
    return;
  }

  loadCheckoutData();

  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', placeOrder);
  }
});

async function loadCheckoutData() {
  const container = document.getElementById('checkoutContent');
  if (!container) return;

  try {
    const data = await apiFetch(`${API.cart}`);
    if (!data.success || data.cart.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <a href="/products" class="btn btn-primary">Shop Now</a>
        </div>
      `;
      return;
    }

    renderCheckout(data.cart, data.total);
  } catch (err) {
    container.innerHTML = '<div class="empty-state"><h3>Error loading checkout</h3></div>';
  }
}

function renderCheckout(cart, total) {
  const container = document.getElementById('checkoutContent');

  container.innerHTML = `
    <div class="checkout-layout">
      <div class="checkout-form">
        <h3>📦 Shipping Details</h3>
        <form id="checkoutForm">
          <div class="form-group">
            <label for="fullName">Full Name</label>
            <input type="text" id="fullName" required placeholder="Enter your full name">
          </div>
          <div class="form-group">
            <label for="address">Address</label>
            <textarea id="address" rows="3" required placeholder="Street address, apartment, etc."></textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="city">City</label>
              <input type="text" id="city" required placeholder="City">
            </div>
            <div class="form-group">
              <label for="pincode">Pincode</label>
              <input type="text" id="pincode" required placeholder="560001" pattern="[0-9]{6}">
            </div>
          </div>
          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" required placeholder="9876543210" pattern="[0-9]{10}">
          </div>
          <button type="submit" class="btn btn-primary btn-lg btn-block" id="placeOrderBtn">
            Place Order — ${formatPrice(total)}
          </button>
        </form>
      </div>
      <div class="order-summary-card">
        <h3>Order Summary</h3>
        ${cart.map((item) => `
          <div class="order-item-mini">
            <img src="${item.image}" alt="${item.name}">
            <div class="order-item-mini-info">
              <h4>${item.name}</h4>
              <span>Qty: ${item.quantity} × ${formatPrice(item.price)}</span>
            </div>
            <strong>${formatPrice(item.price * item.quantity)}</strong>
          </div>
        `).join('')}
        <div class="summary-row total" style="margin-top:1rem">
          <span>Total</span>
          <span>${formatPrice(total)}</span>
        </div>
      </div>
    </div>
  `;

  // Re-attach form listener after dynamic render
  document.getElementById('checkoutForm').addEventListener('submit', placeOrder);
}

async function placeOrder(e) {
  e.preventDefault();
  showLoading();

  const shippingAddress = {
    fullName: document.getElementById('fullName').value.trim(),
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    pincode: document.getElementById('pincode').value.trim(),
    phone: document.getElementById('phone').value.trim(),
  };

  try {
    const data = await apiFetch(`${API.orders}/place`, {
      method: 'POST',
      body: JSON.stringify({ shippingAddress }),
    });

    if (data.success) {
      showToast('Order placed successfully! 🎉');
      updateCartCount();
      setTimeout(() => (window.location.href = '/orders'), 2000);
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast('Failed to place order', 'error');
  } finally {
    hideLoading();
  }
}
