// Product detail page script

let currentProduct = null;
let quantity = 1;

document.addEventListener('DOMContentLoaded', () => {
  const productId = window.location.pathname.split('/').pop();
  if (productId) loadProductDetail(productId);
});

async function loadProductDetail(id) {
  const container = document.getElementById('productDetail');
  if (!container) return;

  container.innerHTML = '<div class="page-loader"><div class="spinner"></div></div>';

  try {
    const data = await apiFetch(`${API.products}/${id}`);
    if (data.success) {
      currentProduct = data.product;
      renderProductDetail(data.product);
    } else {
      container.innerHTML = '<div class="empty-state"><h3>Product not found</h3><a href="/products" class="btn btn-primary">Browse Products</a></div>';
    }
  } catch (err) {
    container.innerHTML = '<div class="empty-state"><h3>Error loading product</h3></div>';
  }
}

function renderProductDetail(product) {
  const container = document.getElementById('productDetail');
  document.title = `${product.name} - ShopVerse`;

  container.innerHTML = `
    <div class="product-detail">
      <div class="product-detail-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-detail-info">
        <span class="category-tag">${product.category}</span>
        <h1>${product.name}</h1>
        <div class="price">${formatPrice(product.price)}</div>
        <p class="description">${product.description}</p>
        <div class="quantity-selector">
          <label>Quantity:</label>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(-1)">−</button>
            <span class="qty-value" id="qtyValue">1</span>
            <button class="qty-btn" onclick="changeQty(1)">+</button>
          </div>
        </div>
        <div class="detail-actions">
          <button class="btn btn-primary btn-lg" onclick="addToCart()">🛒 Add to Cart</button>
          <a href="/products" class="btn btn-outline btn-lg">← Back to Products</a>
        </div>
      </div>
    </div>
  `;
}

function changeQty(delta) {
  quantity = Math.max(1, quantity + delta);
  document.getElementById('qtyValue').textContent = quantity;
}

async function addToCart() {
  if (!currentProduct) return;
  showLoading();

  try {
    const data = await apiFetch(`${API.cart}/add`, {
      method: 'POST',
      body: JSON.stringify({
        productId: currentProduct._id,
        name: currentProduct.name,
        price: currentProduct.price,
        image: currentProduct.image,
        quantity,
      }),
    });

    if (data.success) {
      showToast(`Added ${quantity} item(s) to cart!`);
      updateCartCount();
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast('Failed to add to cart', 'error');
  } finally {
    hideLoading();
  }
}
