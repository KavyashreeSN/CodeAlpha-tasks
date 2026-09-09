// Order history page script

document.addEventListener('DOMContentLoaded', async () => {
  const auth = await apiFetch(`${API.auth}/me`);
  if (!auth.success || !auth.user) {
    showToast('Please login to view orders', 'info');
    setTimeout(() => (window.location.href = '/login?redirect=/orders'), 1500);
    return;
  }

  loadOrders();
});

async function loadOrders() {
  const container = document.getElementById('ordersContent');
  if (!container) return;

  container.innerHTML = '<div class="page-loader"><div class="spinner"></div></div>';

  try {
    const data = await apiFetch(`${API.orders}/my-orders`);
    if (data.success) {
      renderOrders(data.orders);
    }
  } catch (err) {
    container.innerHTML = '<div class="empty-state"><h3>Error loading orders</h3></div>';
  }
}

function renderOrders(orders) {
  const container = document.getElementById('ordersContent');

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📦</div>
        <h3>No orders yet</h3>
        <p>Start shopping to see your orders here.</p>
        <a href="/products" class="btn btn-primary">Browse Products</a>
      </div>
    `;
    return;
  }

  container.innerHTML = orders
    .map(
      (order) => `
    <div class="order-card">
      <div class="order-header">
        <div>
          <div class="order-id">Order #${order._id.slice(-8).toUpperCase()}</div>
          <div class="order-date">${formatDate(order.orderDate)}</div>
        </div>
        <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span>
      </div>
      <div class="order-products">
        ${order.products
          .map(
            (p) => `
          <div class="order-product-thumb" title="${p.name} (×${p.quantity})">
            <img src="${p.image}" alt="${p.name}">
          </div>
        `
          )
          .join('')}
      </div>
      <div class="order-footer">
        <span>${order.products.length} item(s) • ${order.products.reduce((s, p) => s + p.quantity, 0)} units</span>
        <span class="order-total">${formatPrice(order.totalAmount)}</span>
      </div>
    </div>
  `
    )
    .join('');
}
