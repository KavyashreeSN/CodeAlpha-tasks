// ============================================
// ShopVerse - Common JavaScript Utilities
// ============================================

const API = {
  auth: '/api/auth',
  products: '/api/products',
  cart: '/api/cart',
  orders: '/api/orders',
};

// Show toast notification
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${icons[type] || '✓'}</span> ${message}`;
  container.appendChild(toast);

  setTimeout(() => toast.remove(), 3000);
}

// Show/hide loading overlay
function showLoading() {
  if (document.querySelector('.loading-overlay')) return;
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.innerHTML = '<div class="spinner"></div>';
  document.body.appendChild(overlay);
}

function hideLoading() {
  const overlay = document.querySelector('.loading-overlay');
  if (overlay) overlay.remove();
}

// Format price in Indian Rupees
function formatPrice(price) {
  return '₹' + Number(price).toLocaleString('en-IN');
}

// Format date
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Fetch wrapper with credentials and better error handling
async function apiFetch(url, options = {}) {
  const defaultOptions = {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
  };

  let response;
  try {
    response = await fetch(url, { ...defaultOptions, ...options });
  } catch (err) {
    throw new Error('Cannot connect to server. Make sure npm start is running.');
  }

  let data;
  try {
    data = await response.json();
  } catch (err) {
    throw new Error('Server error. Please restart the server and try again.');
  }

  return data;
}

// Update cart count badge in navbar
async function updateCartCount() {
  try {
    const data = await apiFetch(`${API.cart}`);
    const badge = document.querySelector('.cart-count');
    if (badge) {
      badge.textContent = data.itemCount || 0;
    }
  } catch (err) {
    // Silently fail
  }
}

// Check auth status and update navbar
async function checkAuth() {
  try {
    const data = await apiFetch(`${API.auth}/me`);
    const userInfo = document.querySelector('.user-info');
    const authLinks = document.querySelector('.auth-links');

    if (data.success && data.user) {
      if (userInfo) {
        userInfo.innerHTML = `
          <span class="user-name">Hi, ${data.user.name}</span>
          <button class="btn btn-sm btn-outline" onclick="logout()" style="color:white;border-color:white;">Logout</button>
        `;
      }
      if (authLinks) authLinks.style.display = 'none';
    }
  } catch (err) {
    // Not logged in
  }
}

// Logout function
async function logout() {
  showLoading();
  try {
    await apiFetch(`${API.auth}/logout`, { method: 'POST' });
    showToast('Logged out successfully');
    setTimeout(() => (window.location.href = '/'), 1000);
  } catch (err) {
    showToast('Logout failed', 'error');
  } finally {
    hideLoading();
  }
}

// Mobile menu toggle
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
}

// Highlight active nav link
function setActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === path || (path.startsWith('/product') && href === '/products')) {
      link.classList.add('active');
    }
  });
}

// Initialize common features on every page
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  setActiveNav();
  updateCartCount();
  checkAuth();
});

// Create product card HTML
function createProductCard(product) {
  return `
    <div class="product-card">
      <a href="/product/${product._id}">
        <div class="product-card-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <span class="product-badge">${product.category}</span>
        </div>
      </a>
      <div class="product-card-body">
        <h3><a href="/product/${product._id}">${product.name}</a></h3>
        <p>${product.description}</p>
        <div class="product-price">${formatPrice(product.price)}</div>
        <div class="product-card-actions">
          <a href="/product/${product._id}" class="btn btn-outline btn-sm" style="flex:1">View</a>
          <button class="btn btn-primary btn-sm" style="flex:1" onclick="quickAddToCart('${product._id}', '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

// Quick add to cart from product card
async function quickAddToCart(productId, name, price, image) {
  showLoading();
  try {
    const data = await apiFetch(`${API.cart}/add`, {
      method: 'POST',
      body: JSON.stringify({ productId, name, price, image, quantity: 1 }),
    });
    if (data.success) {
      showToast('Added to cart!');
      updateCartCount();
    } else {
      showToast(data.message || 'Failed to add', 'error');
    }
  } catch (err) {
    showToast('Something went wrong', 'error');
  } finally {
    hideLoading();
  }
}
