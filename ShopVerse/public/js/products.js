// Products listing page script

let allProducts = [];
let currentCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
  // Read category from URL query string (e.g. /products?category=Electronics)
  const urlCategory = new URLSearchParams(window.location.search).get('category');
  if (urlCategory) currentCategory = urlCategory;

  loadCategories();
  loadProducts();

  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');

  if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') loadProducts();
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', loadProducts);
  }
});

async function loadCategories() {
  try {
    const data = await apiFetch(`${API.products}/categories`);
    if (data.success) {
      const filterContainer = document.getElementById('categoryFilter');
      if (!filterContainer) return;

      filterContainer.innerHTML = `
        <button class="category-pill ${currentCategory === 'all' ? 'active' : ''}" data-category="all" onclick="filterCategory('all', this)">All</button>
        ${data.categories.map((cat) => `<button class="category-pill ${currentCategory === cat ? 'active' : ''}" data-category="${cat}" onclick="filterCategory('${cat}', this)">${cat}</button>`).join('')}
      `;
    }
  } catch (err) {
    console.error('Failed to load categories');
  }
}

async function loadProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  grid.innerHTML = '<div class="page-loader"><div class="spinner"></div></div>';

  const search = document.getElementById('searchInput')?.value.trim() || '';
  let url = `${API.products}?`;
  if (search) url += `search=${encodeURIComponent(search)}&`;
  if (currentCategory !== 'all') url += `category=${encodeURIComponent(currentCategory)}`;

  try {
    const data = await apiFetch(url);
    if (data.success) {
      allProducts = data.products;
      renderProducts(data.products);
    }
  } catch (err) {
    grid.innerHTML = '<div class="empty-state"><h3>Error loading products</h3><p>Please refresh the page.</p></div>';
  }
}

function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1">
        <div class="empty-state-icon">🔍</div>
        <h3>No products found</h3>
        <p>Try a different search or category.</p>
        <a href="/products" class="btn btn-primary">View All Products</a>
      </div>
    `;
    return;
  }

  grid.innerHTML = products.map((p) => createProductCard(p)).join('');
}

function filterCategory(category, btn) {
  currentCategory = category;
  document.querySelectorAll('.category-pill').forEach((pill) => pill.classList.remove('active'));
  btn.classList.add('active');
  loadProducts();
}

// Home page - load featured products
async function loadFeaturedProducts() {
  const grid = document.getElementById('featuredProducts');
  if (!grid) return;

  try {
    const data = await apiFetch(`${API.products}`);
    if (data.success) {
      const featured = data.products.slice(0, 4);
      grid.innerHTML = featured.map((p) => createProductCard(p)).join('');
    }
  } catch (err) {
    grid.innerHTML = '<p>Unable to load products.</p>';
  }
}

// Run featured products loader if on home page
if (document.getElementById('featuredProducts')) {
  loadFeaturedProducts();
}
