// Shopping cart page script

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
});

async function loadCart() {
  const container = document.getElementById('cartContent');
  if (!container) return;

  container.innerHTML = '<div class="page-loader"><div class="spinner"></div></div>';

  try {
    const data = await apiFetch(`${API.cart}`);
    if (data.success) {
      renderCart(data.cart, data.total);
      updateCartCount();
    }
  } catch (err) {
    container.innerHTML = '<div class="empty-state"><h3>Error loading cart</h3></div>';
  }
}

function renderCart(cart, total) {
  const container = document.getElementById('cartContent');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added anything yet.</p>
        <a href="/products" class="btn btn-primary">Start Shopping</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">
        ${cart.map((item) => `
          <div class="cart-item" id="cart-item-${item.productId}">
            <div class="cart-item-image">
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
              <h3>${item.name}</h3>
              <div class="item-price">${formatPrice(item.price)}</div>
            </div>
            <div class="cart-item-actions">
              <div class="qty-controls">
                <button class="qty-btn" onclick="updateQuantity('${item.productId}', ${item.quantity - 1})">−</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity('${item.productId}', ${item.quantity + 1})">+</button>
              </div>
              <button class="btn btn-danger btn-sm" onclick="removeItem('${item.productId}')">Remove</button>
            </div>
            <div style="font-weight:700; min-width:80px; text-align:right;">
              ${formatPrice(item.price * item.quantity)}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal (${cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
          <span>${formatPrice(total)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span style="color:var(--accent)">FREE</span>
        </div>
        <div class="summary-row total">
          <span>Total</span>
          <span id="cartTotal">${formatPrice(total)}</span>
        </div>
        <button class="btn btn-primary btn-block btn-lg" style="margin-top:1.5rem" onclick="goToCheckout()">
          Proceed to Checkout
        </button>
        <a href="/products" class="btn btn-outline btn-block" style="margin-top:0.75rem">Continue Shopping</a>
      </div>
    </div>
  `;
}

async function updateQuantity(productId, newQty) {
  showLoading();
  try {
    const data = await apiFetch(`${API.cart}/update/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity: newQty }),
    });
    if (data.success) {
      renderCart(data.cart, data.total);
      updateCartCount();
    }
  } catch (err) {
    showToast('Failed to update quantity', 'error');
  } finally {
    hideLoading();
  }
}

async function removeItem(productId) {
  showLoading();
  try {
    const data = await apiFetch(`${API.cart}/remove/${productId}`, { method: 'DELETE' });
    if (data.success) {
      showToast('Item removed from cart');
      renderCart(data.cart, data.total);
      updateCartCount();
    }
  } catch (err) {
    showToast('Failed to remove item', 'error');
  } finally {
    hideLoading();
  }
}

async function goToCheckout() {
  showLoading();
  try {
    const auth = await apiFetch(`${API.auth}/me`);
    if (auth.success && auth.user) {
      window.location.href = '/checkout';
    } else {
      showToast('Please login to checkout', 'info');
      setTimeout(() => (window.location.href = '/login?redirect=/checkout'), 1500);
    }
  } catch (err) {
    window.location.href = '/login?redirect=/checkout';
  } finally {
    hideLoading();
  }
}
