const products = [
  { id: 1, name: "Noise-cancelling headphones", price: 4999, rating: 4.7, emoji: "🎧", category: "electronics" },
  { id: 2, name: "Smartwatch Series X", price: 6499, rating: 4.5, emoji: "⌚", category: "electronics" },
  { id: 3, name: "Minimal sneakers", price: 2199, rating: 4.4, emoji: "👟", category: "clothing" },
  { id: 4, name: "Ergonomic chair", price: 8999, rating: 4.8, emoji: "💺", category: "home" },
  { id: 5, name: "Desk lamp Pro", price: 1299, rating: 4.3, emoji: "💡", category: "home" },
];

const productGrid = document.getElementById("productGrid");
const cartCountEl = document.getElementById("cartCount");
const searchInput = document.querySelector(".search");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");
const productsMeta = document.getElementById("productsMeta");
const interactionStatus = document.getElementById("interactionStatus");
const favoritesButton = document.getElementById("favoritesButton");
const cartButton = document.getElementById("cartButton");
const primaryCta = document.getElementById("primaryCta");
const secondaryCta = document.getElementById("secondaryCta");
const categoryFilters = document.querySelectorAll(".category-filter");

const storageKey = "shoply_cart_v2";
const favoritesKey = "shoply_favorites_v2";
let cart = loadIds(storageKey);
let favorites = new Set(loadIds(favoritesKey));
let query = "";
let maxPrice = 10000;

function loadIds(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.map(Number).filter(Number.isFinite) : [];
  } catch (error) {
    return [];
  }
}

function formatPrice(value) {
  return `₹${value.toLocaleString("en-IN")}`;
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(cart));
  localStorage.setItem(favoritesKey, JSON.stringify([...favorites]));
}

function selectedCategories() {
  const selected = [...categoryFilters]
    .filter((input) => input.checked)
    .map((input) => input.dataset.category);
  return selected.length === 0 || selected.includes("all") ? ["clothing", "electronics", "home"] : selected;
}

function renderProducts() {
  const categories = selectedCategories();
  const visible = products.filter((product) => {
    const matchesQuery = !query || product.name.toLowerCase().includes(query);
    return matchesQuery && product.price <= maxPrice && categories.includes(product.category);
  });

  productGrid.innerHTML = "";
  visible.forEach((product) => {
    const isFavorite = favorites.has(product.id);
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image" aria-hidden="true">${product.emoji}</div>
      <div class="product-name">${product.name}</div>
      <div class="product-meta-row">
        <span class="price">${formatPrice(product.price)}</span>
        <span class="rating">★ ${product.rating}</span>
      </div>
      <div class="product-actions">
        <button class="add-btn" data-id="${product.id}">${cart.includes(product.id) ? "In cart · add another" : "Add to cart"}</button>
        <button class="secondary-link" type="button" data-detail="${product.id}">View details</button>
        <button class="favorite-toggle" type="button" data-favorite="${product.id}" aria-label="${isFavorite ? "Remove" : "Add"} ${product.name} ${isFavorite ? "from" : "to"} favorites">${isFavorite ? "♥" : "♡"}</button>
      </div>
    `;
    productGrid.appendChild(card);
  });

  if (visible.length === 0) {
    productGrid.innerHTML = '<p class="empty-state">No products match these filters. Try widening your search.</p>';
  }
  productsMeta.textContent = `${visible.length} of ${products.length} products · demo catalog`;
  cartCountEl.textContent = cart.length;
  favoritesButton.textContent = `♡ ${favorites.size}`;
}

function announce(message) {
  interactionStatus.textContent = message;
}

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest(".add-btn");
  const detailButton = event.target.closest("[data-detail]");
  const favoriteButton = event.target.closest("[data-favorite]");

  if (addButton) {
    const id = Number(addButton.dataset.id);
    const product = products.find((item) => item.id === id);
    if (!cart.includes(id)) cart.push(id);
    saveState();
    renderProducts();
    announce(`${product.name} added to your cart.`);
  }

  if (detailButton) {
    const product = products.find((item) => item.id === Number(detailButton.dataset.detail));
    announce(`${product.name}: ${formatPrice(product.price)}, rated ${product.rating} out of 5.`);
  }

  if (favoriteButton) {
    const id = Number(favoriteButton.dataset.favorite);
    const product = products.find((item) => item.id === id);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    saveState();
    renderProducts();
    announce(`${product.name} ${favorites.has(id) ? "saved to" : "removed from"} favorites.`);
  }
});

searchInput.addEventListener("input", (event) => {
  query = event.target.value.trim().toLowerCase();
  renderProducts();
});

priceFilter.addEventListener("input", (event) => {
  maxPrice = Number(event.target.value);
  priceValue.textContent = formatPrice(maxPrice);
  renderProducts();
});

categoryFilters.forEach((filter) => {
  filter.addEventListener("change", () => {
    if (filter.dataset.category === "all" && filter.checked) {
      categoryFilters.forEach((input) => { if (input !== filter) input.checked = false; });
    } else if (filter.dataset.category !== "all" && filter.checked) {
      document.querySelector('[data-category="all"]').checked = false;
    }
    renderProducts();
  });
});

cartButton.addEventListener("click", () => {
  announce(cart.length ? `${cart.length} product${cart.length === 1 ? "" : "s"} in your cart. Checkout is represented in this prototype.` : "Your cart is empty.");
});

favoritesButton.addEventListener("click", () => {
  announce(favorites.size ? `${favorites.size} favorite product${favorites.size === 1 ? "" : "s"} saved.` : "No favorites saved yet.");
});

primaryCta.addEventListener("click", () => announce("Variant A selected for the proposed comparison. Record results only after a real study."));
secondaryCta.addEventListener("click", () => announce("Variant B selected for the proposed comparison. Record results only after a real study."));

renderProducts();
