(function (global) {
  const { icon, productArt } = global.SHOPLY;
  const {
    PRODUCTS,
    PROMO_CODES,
    FREE_SHIPPING_THRESHOLD,
    UX_CASE_STUDY
  } = global.SHOPLY.data;
  const { store } = global.SHOPLY;

  const ui = {
    nav: "all", // all | clothing | electronics | home | sale | ux
    uxTab: "personas", // personas | journey | ab | notes
    search: "",
    maxPrice: 10000,
    categories: new Set(), // empty = all
    sameDay: false,
    freeShipping: false,
    onSale: false,
    minRating: 0,
    sort: "featured",
    // Quick view temp state
    qvProductId: null,
    qvColorIdx: 0,
    qvSizeIdx: 0,
    qvQty: 1,
    // Checkout temp state
    checkoutStep: 1,
    checkoutDraft: {
      name: "",
      email: "",
      address: "",
      city: "",
      pincode: "",
      payment: "upi"
    },
    lastOrder: null,
    promoFeedback: null
  };

  // DOM refs
  const mainEl = document.getElementById("mainContent");
  const searchInput = document.getElementById("searchInput");
  const mainNav = document.getElementById("mainNav");
  const mobileNavBtn = document.getElementById("mobileNavBtn");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const bagDrawer = document.getElementById("bagDrawer");
  const wishlistDrawer = document.getElementById("wishlistDrawer");
  const ordersDrawer = document.getElementById("ordersDrawer");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalDialog = document.getElementById("modalDialog");
  const toastRegion = document.getElementById("toastRegion");

  // =========================================================================
  // Helpers
  // =========================================================================

  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function inr(num) {
    return `₹${Number(num || 0).toLocaleString("en-IN")}`;
  }

  function savePct(product) {
    if (!product.originalPrice || product.originalPrice <= product.price) return 0;
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }

  function toast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `${icon("check", 14)}<span>${esc(message)}</span>`;
    toastRegion.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2500);
  }

  function hydrateIcons() {
    document.getElementById("searchIcoSlot").innerHTML = icon("search", 15);
    document.getElementById("ordersIcoSlot").innerHTML = icon("package", 16);
    document.getElementById("wishlistIcoSlot").innerHTML = icon("heart", 16);
    document.getElementById("bagIcoSlot").innerHTML = icon("bag", 15);
    mobileNavBtn.innerHTML = icon("menu", 18);
    const yr = document.getElementById("footerYear");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  function updateHeaderBadges() {
    const state = store.getState();
    document.getElementById("bagCount").textContent = String(store.getCartCount());
    document.getElementById("wishlistCount").textContent = String(state.wishlist.length);
    const ordersCount = document.getElementById("ordersCount");
    ordersCount.textContent = String(state.orders.length);
    ordersCount.hidden = state.orders.length === 0;

    document.querySelectorAll(".nav-pill").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.nav === ui.nav);
    });
  }

  // =========================================================================
  // Product Filtering
  // =========================================================================

  function getFilteredProducts() {
    const q = ui.search.trim().toLowerCase();
    const list = PRODUCTS.filter(p => {
      if (ui.nav === "clothing" && p.category !== "clothing") return false;
      if (ui.nav === "electronics" && p.category !== "electronics") return false;
      if (ui.nav === "home" && p.category !== "home") return false;
      if (ui.nav === "sale" && !p.originalPrice) return false;
      if (ui.categories.size > 0 && !ui.categories.has(p.category)) return false;
      if (p.price > ui.maxPrice) return false;
      if (ui.sameDay && !p.sameDay) return false;
      if (ui.freeShipping && !p.freeShipping) return false;
      if (ui.onSale && !p.originalPrice) return false;
      if (p.rating < ui.minRating) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (ui.sort === "priceAsc") return a.price - b.price;
      if (ui.sort === "priceDesc") return b.price - a.price;
      if (ui.sort === "rating") return b.rating - a.rating;
      if (ui.sort === "discount") return savePct(b) - savePct(a);
      return a.id - b.id;
    });

    return list;
  }

  // =========================================================================
  // Main Views: Storefront & UX Case Study
  // =========================================================================

  function renderProductCard(product) {
    const primaryColor = product.colors[0];
    const wished = store.isWishlisted(product.id);
    const pct = savePct(product);

    return `
      <article class="product-card">
        <div class="product-media" style="background:${primaryColor.bg}" data-quick-view="${product.id}">
          ${product.badge ? `<span class="product-badge">${esc(product.badge)}</span>` : ""}
          <button
            type="button"
            class="wish-btn ${wished ? "active" : ""}"
            data-toggle-wish="${product.id}"
            aria-label="${wished ? "Remove from" : "Add to"} wishlist"
            aria-pressed="${wished}"
          >
            ${icon("heart", 16, wished ? "fill-heart" : "")}
          </button>
          ${productArt(product.art, primaryColor.hex)}
        </div>

        <div class="product-body">
          <div class="product-brand-row">
            <span>${esc(product.brand)}</span>
            <span class="rating-pill">${icon("star", 12)} ${product.rating} (${product.reviewsCount})</span>
          </div>

          <h3 class="product-title" data-quick-view="${product.id}">${esc(product.name)}</h3>

          <div class="swatches-row" aria-label="Available finishes">
            ${product.colors
              .map(c => `<span class="swatch" style="background:${c.hex}" title="${esc(c.name)}"></span>`)
              .join("")}
            <span style="font-size:11px;color:var(--ink-muted);margin-left:2px;">${product.colors.length} finishes</span>
          </div>

          <div class="price-row">
            <span class="price-now">${inr(product.price)}</span>
            ${product.originalPrice ? `<span class="price-old">${inr(product.originalPrice)}</span>` : ""}
            ${pct > 0 ? `<span class="price-save">-${pct}%</span>` : ""}
          </div>

          <div class="delivery-tags">
            ${product.freeShipping ? `<span>${icon("truck", 12)} Free ship</span>` : ""}
            ${product.sameDay ? `<span>${icon("zap", 12)} Same-day</span>` : ""}
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm" style="flex:1" data-quick-add="${product.id}">
              ${icon("plus", 14)} Add to bag
            </button>
            <button type="button" class="btn btn-sm" data-quick-view="${product.id}">
              Quick view
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderActiveChips() {
    const chips = [];
    if (ui.search.trim()) {
      chips.push({ label: `"${ui.search.trim()}"`, clear: "search" });
    }
    if (ui.maxPrice < 10000) {
      chips.push({ label: `Under ${inr(ui.maxPrice)}`, clear: "price" });
    }
    ui.categories.forEach(cat => chips.push({ label: cat, clear: `cat:${cat}` }));
    if (ui.sameDay) chips.push({ label: "Same-day", clear: "sameDay" });
    if (ui.freeShipping) chips.push({ label: "Free shipping", clear: "freeShipping" });
    if (ui.onSale) chips.push({ label: "On sale", clear: "onSale" });
    if (ui.minRating > 0) chips.push({ label: `${ui.minRating}+ stars`, clear: "rating" });

    if (!chips.length) return "";
    return `
      <div class="active-chips">
        ${chips
          .map(
            c => `<span class="active-chip">${esc(c.label)}<button type="button" data-clear-chip="${esc(c.clear)}" aria-label="Remove filter">${icon("x", 12)}</button></span>`
          )
          .join("")}
        <button type="button" class="btn-link" id="clearAllFiltersBtn">Clear all</button>
      </div>
    `;
  }

  function renderStoreView() {
    const visible = getFilteredProducts();
    const ab = store.getState().abStats;
    const isHome = ui.nav === "all" && !ui.search.trim();

    const headingMap = {
      all: "Curated Everyday Goods",
      clothing: "Clothing & Carry",
      electronics: "Calm Tech Essentials",
      home: "Home & Workspace Living",
      sale: "Seasonal Savings"
    };

    const pHeadphones = PRODUCTS[0];
    const pChair = PRODUCTS[3];
    const pSneaker = PRODUCTS[2];

    return `
      ${
        isHome
          ? `
        <section class="hero">
          <div>
            <span class="eyebrow">${icon("sparkles", 13)} Spring Pastel Edition · UI/UX Redesign</span>
            <h1>Calm, thoughtful objects for everyday living.</h1>
            <p class="hero-sub">
              Shop curated audio, apparel, and workspace pieces with serene discovery, live colorway previews, transparent pricing, and a friction-free 3-step checkout.
            </p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" data-scroll-catalog>
                Shop Collection ${icon("arrowRight", 15)}
              </button>
              <button type="button" class="btn btn-soft" data-nav="ux">
                Explore UX Case Study
              </button>
            </div>
            <div class="hero-ab-bar">
              <span>Live A/B CTA check (local session):</span>
              <button type="button" class="btn btn-sm btn-soft" data-ab-click="A">Variant A · Shop now (${ab.variantAClicks})</button>
              <button type="button" class="btn btn-sm btn-blush" data-ab-click="B">Variant B · Start browsing (${ab.variantBClicks})</button>
            </div>
          </div>

          <div class="hero-showcase">
            <div class="showcase-tile tall" style="background:#e8f2ec" data-quick-view="${pHeadphones.id}">
              ${productArt(pHeadphones.art, pHeadphones.colors[0].hex)}
              <strong>CloudANC Audio</strong>
              <span>${inr(pHeadphones.price)}</span>
            </div>
            <div class="showcase-tile" style="background:#fbf3dc" data-quick-view="${pChair.id}">
              ${productArt(pChair.art, pChair.colors[0].hex)}
              <strong>Nordic Chair</strong>
              <span>${inr(pChair.price)}</span>
            </div>
            <div class="showcase-tile" style="background:#f9ece6" data-quick-view="${pSneaker.id}">
              ${productArt(pSneaker.art, pSneaker.colors[0].hex)}
              <strong>Linen Sneakers</strong>
              <span>${inr(pSneaker.price)}</span>
            </div>
          </div>
        </section>

        <section class="trust-strip" aria-label="Store highlights">
          <div class="trust-item">
            <span class="trust-ico" style="background:var(--sage-soft);color:var(--sage-hover)">${icon("truck", 18)}</span>
            <div><strong>Free shipping ₹2,500+</strong><small>Fast dispatch on all orders</small></div>
          </div>
          <div class="trust-item">
            <span class="trust-ico" style="background:var(--blush-soft);color:#a95d4f">${icon("tag", 18)}</span>
            <div><strong>Code PASTEL15</strong><small>Save 15% on your bag</small></div>
          </div>
          <div class="trust-item">
            <span class="trust-ico" style="background:var(--lavender-soft);color:#5f558c">${icon("shield", 18)}</span>
            <div><strong>30-day calm returns</strong><small>Hassle-free exchange policy</small></div>
          </div>
          <div class="trust-item">
            <span class="trust-ico" style="background:var(--butter-soft);color:#916f22">${icon("sparkles", 18)}</span>
            <div><strong>Live UX Case Study</strong><small>Personas, journey &amp; A/B notes</small></div>
          </div>
        </section>
      `
          : ""
      }

      <section class="catalog-layout" id="catalogSection">
        <aside class="filters-card" aria-label="Product filters">
          <div class="filters-head">
            <h2>${icon("sliders", 16)} Filters</h2>
            <button type="button" class="btn-link" id="sidebarResetBtn">Reset</button>
          </div>

          <div class="filter-section">
            <span class="filter-label">Max Price</span>
            <div class="price-readout">
              <span>₹0</span>
              <span id="priceReadout">${inr(ui.maxPrice)}</span>
            </div>
            <input type="range" class="range-input" id="priceRange" min="1000" max="10000" step="250" value="${ui.maxPrice}" aria-label="Maximum price" />
          </div>

          ${
            ui.nav === "all" || ui.nav === "sale"
              ? `
            <div class="filter-section">
              <span class="filter-label">Category</span>
              ${["clothing", "electronics", "home"]
                .map(
                  cat => `
                <label class="check-label">
                  <input type="checkbox" data-filter-cat="${cat}" ${ui.categories.has(cat) ? "checked" : ""} />
                  ${cat === "home" ? "Home & Living" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </label>`
                )
                .join("")}
            </div>`
              : ""
          }

          <div class="filter-section">
            <span class="filter-label">Delivery &amp; Offers</span>
            <label class="check-label">
              <input type="checkbox" id="filterFreeShip" ${ui.freeShipping ? "checked" : ""} /> Free shipping
            </label>
            <label class="check-label">
              <input type="checkbox" id="filterSameDay" ${ui.sameDay ? "checked" : ""} /> Same-day delivery
            </label>
            <label class="check-label">
              <input type="checkbox" id="filterOnSale" ${ui.onSale ? "checked" : ""} /> On sale only
            </label>
          </div>

          <div class="filter-section">
            <span class="filter-label">Customer Rating</span>
            <select class="sort-select" id="ratingSelect" aria-label="Minimum rating" style="width:100%">
              <option value="0" ${ui.minRating === 0 ? "selected" : ""}>All ratings</option>
              <option value="4.5" ${ui.minRating === 4.5 ? "selected" : ""}>4.5 stars &amp; up</option>
              <option value="4.7" ${ui.minRating === 4.7 ? "selected" : ""}>4.7 stars &amp; up</option>
            </select>
          </div>
        </aside>

        <div class="catalog-main">
          <div class="catalog-toolbar">
            <div class="catalog-title-wrap">
              <h2>${esc(headingMap[ui.nav] || "Shop All")}</h2>
              <span class="catalog-meta">${visible.length} of ${PRODUCTS.length} curated items</span>
            </div>

            <select class="sort-select" id="sortSelect" aria-label="Sort products">
              <option value="featured" ${ui.sort === "featured" ? "selected" : ""}>Sort: Featured</option>
              <option value="priceAsc" ${ui.sort === "priceAsc" ? "selected" : ""}>Price: Low to High</option>
              <option value="priceDesc" ${ui.sort === "priceDesc" ? "selected" : ""}>Price: High to Low</option>
              <option value="rating" ${ui.sort === "rating" ? "selected" : ""}>Top Rated</option>
              <option value="discount" ${ui.sort === "discount" ? "selected" : ""}>Biggest Savings</option>
            </select>
          </div>

          ${renderActiveChips()}

          <div class="product-grid">
            ${
              visible.length
                ? visible.map(renderProductCard).join("")
                : `<div class="empty-box">
                    ${icon("search", 26)}
                    <h3 style="margin:0;font-family:var(--font-serif)">No items match those filters</h3>
                    <p style="margin:0;color:var(--ink-secondary);font-size:13.5px">Try widening your price range or clearing a category chip.</p>
                    <button type="button" class="btn btn-soft btn-sm" id="emptyResetBtn">Reset all filters</button>
                   </div>`
            }
          </div>
        </div>
      </section>
    `;
  }

  function renderUxView() {
    const ab = store.getState().abStats;
    const total = Math.max(1, ab.variantAClicks + ab.variantBClicks);
    const aPct = Math.round((ab.variantAClicks / total) * 100);
    const bPct = Math.round((ab.variantBClicks / total) * 100);

    let bodyHtml = "";
    if (ui.uxTab === "personas") {
      bodyHtml = `
        <div class="persona-grid">
          ${UX_CASE_STUDY.personas
            .map(
              p => `
            <article class="persona-card" style="background:${p.accent}">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="width:12px;height:12px;border-radius:50%;background:${p.dot}"></span>
                <div>
                  <h3>${esc(p.name)}</h3>
                  <span style="font-size:12.5px;color:var(--ink-secondary);font-weight:600">${esc(p.role)}</span>
                </div>
              </div>
              <blockquote class="persona-quote">“${esc(p.quote)}”</blockquote>
              <div>
                <strong style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-muted)">Goals</strong>
                <ul class="specs-list" style="margin-top:4px">${p.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ul>
              </div>
              <div>
                <strong style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-muted)">Friction Points</strong>
                <ul class="specs-list" style="margin-top:4px">${p.painPoints.map(pt => `<li>${esc(pt)}</li>`).join("")}</ul>
              </div>
            </article>`
            )
            .join("")}
        </div>
      `;
    } else if (ui.uxTab === "journey") {
      bodyHtml = `
        <div class="journey-grid">
          ${UX_CASE_STUDY.journeyMap
            .map(
              (s, i) => `
            <article class="journey-step">
              <span class="status-tag done">${esc(s.stage)}</span>
              <strong style="font-size:14.5px">${esc(s.action)}</strong>
              <span style="font-size:12.5px;color:var(--ink-muted)">Mindset: ${esc(s.emotion)}</span>
              <p style="margin:auto 0 0;padding-top:10px;border-top:1px solid var(--border);font-size:12.5px;color:var(--sage-hover)">
                <strong>UX Win:</strong> ${esc(s.opportunity)}
              </p>
            </article>`
            )
            .join("")}
        </div>
      `;
    } else if (ui.uxTab === "ab") {
      bodyHtml = `
        <div class="ab-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <h2 style="margin:0;font-family:var(--font-serif);font-size:22px">Hero CTA Variant Comparison</h2>
              <p style="margin:4px 0 0;font-size:13px;color:var(--ink-secondary)">
                Click either button below (or on the storefront hero) to log local session preferences. No fabricated user test results are claimed.
              </p>
            </div>
            <button type="button" class="btn btn-sm" id="resetAbBtn">${icon("rotateCcw", 13)} Reset counts</button>
          </div>

          <div class="ab-bars">
            <div class="ab-meter">
              <div style="display:flex;justify-content:space-between;font-weight:700;font-size:13.5px">
                <span>Variant A · “Shop now” (Sage)</span>
                <span>${ab.variantAClicks} clicks (${ab.variantAClicks + ab.variantBClicks ? aPct : 0}%)</span>
              </div>
              <div class="meter-track"><div class="meter-fill" style="width:${ab.variantAClicks + ab.variantBClicks ? aPct : 0}%;background:var(--sage)"></div></div>
              <button type="button" class="btn btn-primary btn-sm" style="margin-top:12px" data-ab-click="A">Test Variant A</button>
            </div>
            <div class="ab-meter">
              <div style="display:flex;justify-content:space-between;font-weight:700;font-size:13.5px">
                <span>Variant B · “Start browsing” (Blush)</span>
                <span>${ab.variantBClicks} clicks (${ab.variantAClicks + ab.variantBClicks ? bPct : 0}%)</span>
              </div>
              <div class="meter-track"><div class="meter-fill" style="width:${ab.variantAClicks + ab.variantBClicks ? bPct : 0}%;background:var(--blush)"></div></div>
              <button type="button" class="btn btn-blush btn-sm" style="margin-top:12px" data-ab-click="B">Test Variant B</button>
            </div>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="notes-list">
          ${UX_CASE_STUDY.usabilityNotes
            .map(
              n => `
            <article class="note-card">
              <span class="status-tag ${n.status === "Implemented" ? "done" : "plan"}">${esc(n.status)}</span>
              <h3 style="margin:0;font-family:var(--font-serif);font-size:17px">${esc(n.title)}</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-secondary)">${esc(n.detail)}</p>
            </article>`
            )
            .join("")}
        </div>
      `;
    }

    return `
      <section class="ux-hero">
        <div>
          <span class="eyebrow">${icon("layers", 13)} Product Design Documentation</span>
          <h1>Shoply UX Case Study</h1>
          <p>
            Designed to reduce checkout friction using warm pastel visual hierarchy, transparent delivery messaging, instant variant previews, and honest A/B testing tooling.
          </p>
        </div>
        <button type="button" class="btn btn-primary" data-nav="all">
          ${icon("arrowLeft", 14)} Back to Store
        </button>
      </section>

      <div class="ux-tabs" role="tablist" aria-label="UX artifacts">
        <button type="button" class="ux-tab ${ui.uxTab === "personas" ? "active" : ""}" data-ux-tab="personas">Personas</button>
        <button type="button" class="ux-tab ${ui.uxTab === "journey" ? "active" : ""}" data-ux-tab="journey">Journey Map</button>
        <button type="button" class="ux-tab ${ui.uxTab === "ab" ? "active" : ""}" data-ux-tab="ab">A/B Testing Notes</button>
        <button type="button" class="ux-tab ${ui.uxTab === "notes" ? "active" : ""}" data-ux-tab="notes">Usability Checklist</button>
      </div>

      ${bodyHtml}
    `;
  }

  // =========================================================================
  // Drawers: Bag, Wishlist, Orders
  // =========================================================================

  function closeDrawers() {
    drawerBackdrop.hidden = true;
    bagDrawer.hidden = true;
    wishlistDrawer.hidden = true;
    ordersDrawer.hidden = true;
  }

  function openBagDrawer() {
    closeDrawers();
    const state = store.getState();
    const totals = store.getCartTotals();
    const progressPct = Math.min(100, Math.round((Math.max(0, totals.subtotal - totals.discount) / FREE_SHIPPING_THRESHOLD) * 100));

    bagDrawer.innerHTML = `
      <div class="drawer-head">
        <h2>Your Bag (${store.getCartCount()})</h2>
        <button type="button" class="icon-btn" data-close-drawer aria-label="Close bag">${icon("x", 16)}</button>
      </div>

      <div class="drawer-body">
        ${
          state.cart.length === 0
            ? `<div class="empty-box" style="margin-top:20px">
                ${icon("bag", 28)}
                <h3 style="margin:0;font-family:var(--font-serif)">Your bag is empty</h3>
                <p style="margin:0;font-size:13px;color:var(--ink-secondary)">Add a few everyday essentials to get started.</p>
                <button type="button" class="btn btn-primary btn-sm" data-close-drawer>Start shopping</button>
               </div>`
            : `
            <div class="ship-progress">
              ${
                totals.qualifiesFreeShipping
                  ? `<strong>Complimentary shipping unlocked!</strong>`
                  : `Add <strong>${inr(totals.remainingForFreeShip)}</strong> more for free express shipping.`
              }
              <div class="meter-track" style="margin-top:7px;height:6px;background:rgba(255,255,255,0.8)">
                <div class="meter-fill" style="width:${totals.qualifiesFreeShipping ? 100 : progressPct}%;background:var(--sage)"></div>
              </div>
            </div>

            ${state.cart
              .map((item, idx) => {
                const p = store.getProduct(item.productId);
                if (!p) return "";
                const colorObj = p.colors.find(c => c.name === item.color) || p.colors[0];
                return `
                  <div class="cart-item">
                    <div class="cart-thumb" style="background:${colorObj.bg}">${productArt(p.art, colorObj.hex)}</div>
                    <div style="display:flex;flex-direction:column;gap:5px;min-width:0;">
                      <div style="display:flex;justify-content:space-between;gap:8px;">
                        <strong style="font-size:13.5px;line-height:1.25">${esc(p.name)}</strong>
                        <button type="button" style="border:none;background:none;color:var(--ink-muted);padding:0" data-cart-remove="${idx}" aria-label="Remove item">${icon("trash", 14)}</button>
                      </div>
                      <span style="font-size:12px;color:var(--ink-muted)">${esc(item.color)} · ${esc(item.size)}</span>
                      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
                        <div class="qty-box">
                          <button type="button" data-cart-qty="${idx}:-1" aria-label="Decrease quantity">${icon("minus", 12)}</button>
                          <span>${item.qty}</span>
                          <button type="button" data-cart-qty="${idx}:1" aria-label="Increase quantity">${icon("plus", 12)}</button>
                        </div>
                        <strong style="font-size:14px">${inr(p.price * item.qty)}</strong>
                      </div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          `
        }
      </div>

      ${
        state.cart.length
          ? `
        <div class="drawer-foot">
          <form class="promo-form" id="promoForm">
            <input type="text" id="promoInput" placeholder="Promo code (PASTEL15)" value="${esc(state.appliedPromo || "")}" aria-label="Promo code" />
            ${
              state.appliedPromo
                ? `<button type="button" class="btn btn-sm" id="removePromoBtn">Clear</button>`
                : `<button type="submit" class="btn btn-soft btn-sm">Apply</button>`
            }
          </form>
          ${ui.promoFeedback ? `<span style="font-size:12px;color:${ui.promoFeedback.ok ? "var(--sage-hover)" : "var(--danger)"}">${esc(ui.promoFeedback.message)}</span>` : ""}

          <div class="totals-list">
            <div class="totals-row"><span>Subtotal</span><span>${inr(totals.subtotal)}</span></div>
            ${totals.discount > 0 ? `<div class="totals-row" style="color:var(--sage-hover)"><span>Discount (${esc(state.appliedPromo)})</span><span>−${inr(totals.discount)}</span></div>` : ""}
            <div class="totals-row"><span>Shipping</span><span>${totals.shipping === 0 ? "Free" : inr(totals.shipping)}</span></div>
            <div class="totals-row"><span>Est. Tax (5%)</span><span>${inr(totals.tax)}</span></div>
            <div class="totals-row grand"><span>Total</span><span>${inr(totals.total)}</span></div>
          </div>

          <button type="button" class="btn btn-primary btn-full" id="startCheckoutBtn">
            Checkout · ${inr(totals.total)} ${icon("arrowRight", 15)}
          </button>
        </div>`
          : ""
      }
    `;

    drawerBackdrop.hidden = false;
    bagDrawer.hidden = false;

    const promoForm = document.getElementById("promoForm");
    if (promoForm) {
      promoForm.addEventListener("submit", e => {
        e.preventDefault();
        const code = document.getElementById("promoInput").value;
        ui.promoFeedback = store.applyPromo(code);
        openBagDrawer();
      });
    }
    const removePromoBtn = document.getElementById("removePromoBtn");
    if (removePromoBtn) {
      removePromoBtn.addEventListener("click", () => {
        store.clearPromo();
        ui.promoFeedback = null;
        openBagDrawer();
      });
    }
    const checkoutBtn = document.getElementById("startCheckoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        closeDrawers();
        ui.checkoutStep = 1;
        openCheckoutModal();
      });
    }
  }

  function openWishlistDrawer() {
    closeDrawers();
    const list = store.getState().wishlist.map(id => store.getProduct(id)).filter(Boolean);

    wishlistDrawer.innerHTML = `
      <div class="drawer-head">
        <h2>Saved Favorites (${list.length})</h2>
        <button type="button" class="icon-btn" data-close-drawer aria-label="Close wishlist">${icon("x", 16)}</button>
      </div>
      <div class="drawer-body">
        ${
          list.length === 0
            ? `<div class="empty-box" style="margin-top:20px">
                ${icon("heart", 28)}
                <h3 style="margin:0;font-family:var(--font-serif)">No favorites yet</h3>
                <p style="margin:0;font-size:13px;color:var(--ink-secondary)">Tap the heart icon on any piece to save it for later.</p>
               </div>`
            : list
                .map(p => {
                  const c = p.colors[0];
                  return `
                  <div class="cart-item">
                    <div class="cart-thumb" style="background:${c.bg};cursor:pointer" data-wish-qv="${p.id}">${productArt(p.art, c.hex)}</div>
                    <div style="display:flex;flex-direction:column;gap:5px;">
                      <strong style="font-size:14px">${esc(p.name)}</strong>
                      <span style="font-size:13px;font-weight:700">${inr(p.price)}</span>
                      <div style="display:flex;gap:8px;margin-top:4px;">
                        <button type="button" class="btn btn-primary btn-sm" style="height:30px;padding:0 12px" data-wish-move="${p.id}">Move to bag</button>
                        <button type="button" class="btn btn-sm" style="height:30px;padding:0 10px" data-toggle-wish="${p.id}">Remove</button>
                      </div>
                    </div>
                  </div>`;
                })
                .join("")
        }
      </div>
    `;
    drawerBackdrop.hidden = false;
    wishlistDrawer.hidden = false;
  }

  function openOrdersDrawer() {
    closeDrawers();
    const orders = store.getState().orders;

    ordersDrawer.innerHTML = `
      <div class="drawer-head">
        <h2>Order History (${orders.length})</h2>
        <button type="button" class="icon-btn" data-close-drawer aria-label="Close orders">${icon("x", 16)}</button>
      </div>
      <div class="drawer-body">
        ${
          orders.length === 0
            ? `<div class="empty-box" style="margin-top:20px">
                ${icon("package", 28)}
                <h3 style="margin:0;font-family:var(--font-serif)">No demo orders yet</h3>
                <p style="margin:0;font-size:13px;color:var(--ink-secondary)">Complete a checkout to see saved order receipts here.</p>
               </div>`
            : orders
                .map(
                  o => `
                <article style="padding:14px;border-radius:var(--radius-md);border:1px solid var(--border);background:var(--surface);display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>${esc(o.id)}</strong>
                    <span class="status-tag done">Confirmed</span>
                  </div>
                  <span style="font-size:12px;color:var(--ink-muted)">${esc(new Date(o.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }))}</span>
                  <div style="font-size:12.5px;color:var(--ink-secondary)">
                    ${o.items.map(i => `<div>${i.qty}× ${esc(i.name)} (${esc(i.color)}, ${esc(i.size)})</div>`).join("")}
                  </div>
                  <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);font-weight:700;font-size:13.5px;">
                    <span>Total Paid (Demo)</span><span>${inr(o.totals.total)}</span>
                  </div>
                </article>`
                )
                .join("")
        }
      </div>
    `;
    drawerBackdrop.hidden = false;
    ordersDrawer.hidden = false;
  }

  // =========================================================================
  // Modals: Quick View & 3-Step Checkout
  // =========================================================================

  function closeModal() {
    modalBackdrop.hidden = true;
    modalDialog.innerHTML = "";
  }

  function openQuickView(productId) {
    const p = store.getProduct(productId);
    if (!p) return;
    if (ui.qvProductId !== p.id) {
      ui.qvProductId = p.id;
      ui.qvColorIdx = 0;
      ui.qvSizeIdx = 0;
      ui.qvQty = 1;
    }
    const color = p.colors[ui.qvColorIdx] || p.colors[0];
    const size = p.sizes[ui.qvSizeIdx] || p.sizes[0];
    const wished = store.isWishlisted(p.id);

    modalDialog.innerHTML = `
      <div class="qv-grid">
        <div class="qv-media" style="background:${color.bg}">
          ${p.badge ? `<span class="product-badge">${esc(p.badge)}</span>` : ""}
          ${productArt(p.art, color.hex)}
          <span style="margin-top:14px;font-size:12px;font-weight:600;color:var(--ink-secondary)">Finish: ${esc(color.name)}</span>
        </div>

        <div class="qv-info">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
            <div>
              <span style="font-size:12px;color:var(--ink-muted);font-weight:600">${esc(p.brand)} · ${esc(p.stock)} in stock</span>
              <h2 id="modalTitle">${esc(p.name)}</h2>
            </div>
            <button type="button" class="icon-btn" data-close-modal aria-label="Close quick view">${icon("x", 16)}</button>
          </div>

          <div class="price-row">
            <span class="price-now" style="font-size:21px">${inr(p.price)}</span>
            ${p.originalPrice ? `<span class="price-old">${inr(p.originalPrice)}</span>` : ""}
            <span class="rating-pill" style="margin-left:auto">${icon("star", 13)} ${p.rating} (${p.reviewsCount})</span>
          </div>

          <p style="margin:0;font-size:13.5px;color:var(--ink-secondary);line-height:1.55">${esc(p.description)}</p>

          <div>
            <span class="filter-label">Colorway — ${esc(color.name)}</span>
            <div class="swatches-row" style="margin-top:6px">
              ${p.colors
                .map(
                  (c, idx) => `<button type="button" class="swatch lg ${idx === ui.qvColorIdx ? "selected" : ""}" style="background:${c.hex}" data-qv-color="${idx}" aria-label="${esc(c.name)}"></button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <span class="filter-label">Size / Variant</span>
            <div class="size-chips" style="margin-top:6px">
              ${p.sizes
                .map(
                  (s, idx) => `<button type="button" class="size-chip ${idx === ui.qvSizeIdx ? "selected" : ""}" data-qv-size="${idx}">${esc(s)}</button>`
                )
                .join("")}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:10px;margin-top:4px;">
            <div class="qty-box" style="height:40px;padding:0 4px;">
              <button type="button" data-qv-qty="-1" aria-label="Decrease quantity">${icon("minus", 14)}</button>
              <span style="min-width:26px">${ui.qvQty}</span>
              <button type="button" data-qv-qty="1" aria-label="Increase quantity">${icon("plus", 14)}</button>
            </div>
            <button type="button" class="btn btn-primary" style="flex:1" id="qvAddBtn">
              Add to bag · ${inr(p.price * ui.qvQty)}
            </button>
            <button type="button" class="icon-btn" data-toggle-wish="${p.id}" aria-label="Toggle wishlist" style="${wished ? "color:var(--blush);border-color:var(--blush-border)" : ""}">
              ${icon("heart", 16, wished ? "fill-heart" : "")}
            </button>
          </div>

          <ul class="specs-list">
            ${p.specs.map(s => `<li>${esc(s)}</li>`).join("")}
          </ul>

          ${p.reviews && p.reviews.length ? `<div class="review-box"><strong>${esc(p.reviews[0].author)}</strong> — “${esc(p.reviews[0].text)}”</div>` : ""}
        </div>
      </div>
    `;
    modalBackdrop.hidden = false;

    document.getElementById("qvAddBtn").addEventListener("click", () => {
      store.addToCart(p.id, ui.qvQty, color.name, size);
      updateHeaderBadges();
      closeModal();
      toast(`${p.name} (${color.name}) added to bag`);
      openBagDrawer();
    });
  }

  function openCheckoutModal() {
    const totals = store.getCartTotals();
    const d = ui.checkoutDraft;

    if (ui.checkoutStep === 3 && ui.lastOrder) {
      const o = ui.lastOrder;
      modalDialog.innerHTML = `
        <div class="checkout-wrap" style="text-align:center;align-items:center;">
          <span style="width:56px;height:56px;border-radius:50%;background:var(--sage-soft);color:var(--sage-hover);display:inline-flex;align-items:center;justify-content:center">
            ${icon("check", 26)}
          </span>
          <h2 id="modalTitle" style="margin:0;font-family:var(--font-serif);font-size:26px">Order confirmed!</h2>
          <p style="margin:0;color:var(--ink-secondary);max-width:420px">
            Thank you, <strong>${esc(o.customer.name)}</strong>. Your simulated order <strong>${esc(o.id)}</strong> has been saved to Order History.
          </p>
          <div style="width:100%;max-width:440px;padding:16px;border-radius:var(--radius-md);background:var(--bg);border:1px solid var(--border);text-align:left;font-size:13px;">
            <div class="totals-row"><span>Items</span><span>${o.items.reduce((s, i) => s + i.qty, 0)}</span></div>
            <div class="totals-row"><span>Payment Method</span><span style="text-transform:uppercase">${esc(o.customer.payment)}</span></div>
            <div class="totals-row"><span>Delivering to</span><span>${esc(o.customer.city)}</span></div>
            <div class="totals-row grand"><span>Total Paid (Demo)</span><span>${inr(o.totals.total)}</span></div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-soft" id="viewOrdersAfterCheckout">View Order History</button>
            <button type="button" class="btn btn-primary" data-close-modal>Continue Shopping</button>
          </div>
        </div>
      `;
      modalBackdrop.hidden = false;
      document.getElementById("viewOrdersAfterCheckout").addEventListener("click", () => {
        closeModal();
        openOrdersDrawer();
      });
      return;
    }

    modalDialog.innerHTML = `
      <div class="checkout-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 id="modalTitle" style="margin:0;font-family:var(--font-serif);font-size:22px">Express Demo Checkout</h2>
          <button type="button" class="icon-btn" data-close-modal aria-label="Close checkout">${icon("x", 16)}</button>
        </div>

        <div class="steps-bar">
          <div class="step-pill ${ui.checkoutStep === 1 ? "active" : "done"}">1. Shipping</div>
          <div class="step-pill ${ui.checkoutStep === 2 ? "active" : ""}">2. Payment</div>
          <div class="step-pill">3. Receipt</div>
        </div>

        ${
          ui.checkoutStep === 1
            ? `
          <form id="shipForm" style="display:flex;flex-direction:column;gap:14px;">
            <div class="form-grid">
              <div class="field"><label for="coName">Full Name *</label><input id="coName" name="name" required value="${esc(d.name)}" placeholder="Asmita Ipper" /></div>
              <div class="field"><label for="coEmail">Email *</label><input id="coEmail" name="email" type="email" required value="${esc(d.email)}" placeholder="name@example.com" /></div>
            </div>
            <div class="field"><label for="coAddr">Street Address *</label><input id="coAddr" name="address" required value="${esc(d.address)}" placeholder="Apartment, street, landmark" /></div>
            <div class="form-grid">
              <div class="field"><label for="coCity">City *</label><input id="coCity" name="city" required value="${esc(d.city)}" placeholder="Pune" /></div>
              <div class="field"><label for="coPin">Postal Code *</label><input id="coPin" name="pincode" required value="${esc(d.pincode)}" placeholder="411001" /></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;">
              <span style="font-weight:700">Order Total: ${inr(totals.total)}</span>
              <button type="submit" class="btn btn-primary">Continue to Payment ${icon("arrowRight", 14)}</button>
            </div>
          </form>`
            : `
          <form id="payForm" style="display:flex;flex-direction:column;gap:12px;">
            <p style="margin:0;font-size:13px;color:var(--ink-secondary)">Simulated payment selection — no real charges or card details are collected.</p>
            <label class="pay-option"><input type="radio" name="payment" value="upi" ${d.payment === "upi" ? "checked" : ""} /> <strong>UPI / Instant QR</strong> (Recommended)</label>
            <label class="pay-option"><input type="radio" name="payment" value="card" ${d.payment === "card" ? "checked" : ""} /> <strong>Credit / Debit Card</strong> (Simulated)</label>
            <label class="pay-option"><input type="radio" name="payment" value="cod" ${d.payment === "cod" ? "checked" : ""} /> <strong>Cash on Delivery</strong></label>
            <div style="padding:12px 14px;border-radius:var(--radius-md);background:var(--sage-soft);font-size:13px;display:flex;justify-content:space-between;font-weight:700;">
              <span>Payable Now (Demo)</span><span>${inr(totals.total)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;">
              <button type="button" class="btn" id="backToShipBtn">${icon("arrowLeft", 14)} Back</button>
              <button type="submit" class="btn btn-primary">${icon("check", 14)} Place Demo Order</button>
            </div>
          </form>`
        }
      </div>
    `;
    modalBackdrop.hidden = false;

    const shipForm = document.getElementById("shipForm");
    if (shipForm) {
      shipForm.addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(shipForm);
        ui.checkoutDraft = {
          ...ui.checkoutDraft,
          name: fd.get("name"),
          email: fd.get("email"),
          address: fd.get("address"),
          city: fd.get("city"),
          pincode: fd.get("pincode")
        };
        ui.checkoutStep = 2;
        openCheckoutModal();
      });
    }

    const backBtn = document.getElementById("backToShipBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        ui.checkoutStep = 1;
        openCheckoutModal();
      });
    }

    const payForm = document.getElementById("payForm");
    if (payForm) {
      payForm.addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(payForm);
        ui.checkoutDraft.payment = fd.get("payment") || "upi";
        ui.lastOrder = store.placeOrder({ ...ui.checkoutDraft });
        ui.checkoutStep = 3;
        ui.promoFeedback = null;
        updateHeaderBadges();
        openCheckoutModal();
      });
    }
  }

  // =========================================================================
  // Render & Event Binding
  // =========================================================================

  function render() {
    updateHeaderBadges();
    mainEl.innerHTML = ui.nav === "ux" ? renderUxView() : renderStoreView();
    bindViewInputs();
  }

  function bindViewInputs() {
    const priceRange = document.getElementById("priceRange");
    if (priceRange) {
      priceRange.addEventListener("input", e => {
        ui.maxPrice = Number(e.target.value);
        document.getElementById("priceReadout").textContent = inr(ui.maxPrice);
      });
      priceRange.addEventListener("change", () => render());
    }

    document.querySelectorAll("[data-filter-cat]").forEach(cb => {
      cb.addEventListener("change", () => {
        const cat = cb.dataset.filterCat;
        cb.checked ? ui.categories.add(cat) : ui.categories.delete(cat);
        render();
      });
    });

    const fs = document.getElementById("filterFreeShip");
    if (fs) fs.addEventListener("change", () => { ui.freeShipping = fs.checked; render(); });
    const sd = document.getElementById("filterSameDay");
    if (sd) sd.addEventListener("change", () => { ui.sameDay = sd.checked; render(); });
    const os = document.getElementById("filterOnSale");
    if (os) os.addEventListener("change", () => { ui.onSale = os.checked; render(); });

    const ratingSel = document.getElementById("ratingSelect");
    if (ratingSel) ratingSel.addEventListener("change", () => { ui.minRating = Number(ratingSel.value); render(); });
    const sortSel = document.getElementById("sortSelect");
    if (sortSel) sortSel.addEventListener("change", () => { ui.sort = sortSel.value; render(); });

    const resetAll = () => {
      ui.search = "";
      searchInput.value = "";
      ui.maxPrice = 10000;
      ui.categories.clear();
      ui.sameDay = false;
      ui.freeShipping = false;
      ui.onSale = false;
      ui.minRating = 0;
      ui.sort = "featured";
      render();
    };
    ["sidebarResetBtn", "clearAllFiltersBtn", "emptyResetBtn"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", resetAll);
    });

    const resetAbBtn = document.getElementById("resetAbBtn");
    if (resetAbBtn) {
      resetAbBtn.addEventListener("click", () => {
        store.resetAbStats();
        render();
        toast("Local A/B counters cleared");
      });
    }
  }

  document.addEventListener("click", e => {
    const t = e.target;

    if (t.closest("[data-close-drawer]") || t === drawerBackdrop) {
      closeDrawers();
      return;
    }
    if (t.closest("[data-close-modal]") || t === modalBackdrop) {
      closeModal();
      return;
    }

    const navBtn = t.closest("[data-nav]");
    if (navBtn) {
      e.preventDefault();
      ui.nav = navBtn.dataset.nav;
      mainNav.classList.remove("open");
      mobileNavBtn.setAttribute("aria-expanded", "false");
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const uxTabBtn = t.closest("[data-ux-tab]");
    if (uxTabBtn) {
      ui.nav = "ux";
      ui.uxTab = uxTabBtn.dataset.uxTab;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (t.closest("[data-scroll-catalog]")) {
      const el = document.getElementById("catalogSection");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const qv = t.closest("[data-quick-view]");
    if (qv && !t.closest("[data-toggle-wish]")) {
      openQuickView(Number(qv.dataset.quickView));
      return;
    }

    const qa = t.closest("[data-quick-add]");
    if (qa) {
      const res = store.addToCart(Number(qa.dataset.quickAdd), 1);
      if (res) {
        updateHeaderBadges();
        toast(`${res.product.name} added to bag`);
      }
      return;
    }

    const wishBtn = t.closest("[data-toggle-wish]");
    if (wishBtn) {
      const id = Number(wishBtn.dataset.toggleWish);
      const saved = store.toggleWishlist(id);
      updateHeaderBadges();
      toast(saved ? "Saved to favorites" : "Removed from favorites");
      if (!wishlistDrawer.hidden) openWishlistDrawer();
      if (!modalBackdrop.hidden && ui.qvProductId === id) openQuickView(id);
      render();
      return;
    }

    const wishMove = t.closest("[data-wish-move]");
    if (wishMove) {
      const id = Number(wishMove.dataset.wishMove);
      store.addToCart(id, 1);
      store.toggleWishlist(id);
      updateHeaderBadges();
      toast("Moved item to your bag");
      openBagDrawer();
      return;
    }

    const wishQv = t.closest("[data-wish-qv]");
    if (wishQv) {
      closeDrawers();
      openQuickView(Number(wishQv.dataset.wishQv));
      return;
    }

    const cartQty = t.closest("[data-cart-qty]");
    if (cartQty) {
      const [idx, delta] = cartQty.dataset.cartQty.split(":").map(Number);
      store.updateCartQty(idx, delta);
      updateHeaderBadges();
      openBagDrawer();
      return;
    }

    const cartRemove = t.closest("[data-cart-remove]");
    if (cartRemove) {
      store.removeCartItem(Number(cartRemove.dataset.cartRemove));
      updateHeaderBadges();
      openBagDrawer();
      return;
    }

    const qvColor = t.closest("[data-qv-color]");
    if (qvColor) {
      ui.qvColorIdx = Number(qvColor.dataset.qvColor);
      openQuickView(ui.qvProductId);
      return;
    }
    const qvSize = t.closest("[data-qv-size]");
    if (qvSize) {
      ui.qvSizeIdx = Number(qvSize.dataset.qvSize);
      openQuickView(ui.qvProductId);
      return;
    }
    const qvQty = t.closest("[data-qv-qty]");
    if (qvQty) {
      const p = store.getProduct(ui.qvProductId);
      ui.qvQty = Math.min(p ? p.stock : 10, Math.max(1, ui.qvQty + Number(qvQty.dataset.qvQty)));
      openQuickView(ui.qvProductId);
      return;
    }

    const clearChip = t.closest("[data-clear-chip]");
    if (clearChip) {
      const key = clearChip.dataset.clearChip;
      if (key === "search") { ui.search = ""; searchInput.value = ""; }
      else if (key === "price") ui.maxPrice = 10000;
      else if (key.startsWith("cat:")) ui.categories.delete(key.slice(4));
      else if (key === "sameDay") ui.sameDay = false;
      else if (key === "freeShipping") ui.freeShipping = false;
      else if (key === "onSale") ui.onSale = false;
      else if (key === "rating") ui.minRating = 0;
      render();
      return;
    }

    const abBtn = t.closest("[data-ab-click]");
    if (abBtn) {
      const v = abBtn.dataset.abClick;
      store.recordAbClick(v);
      render();
      toast(`Recorded local click for Variant ${v}`);
      return;
    }

    const copyPromo = t.closest("[data-copy-promo]");
    if (copyPromo) {
      const code = copyPromo.dataset.copyPromo;
      if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
      toast(`Copied promo code ${code}`);
    }
  });

  // Header controls
  document.getElementById("bagBtn").addEventListener("click", openBagDrawer);
  document.getElementById("wishlistBtn").addEventListener("click", openWishlistDrawer);
  document.getElementById("ordersBtn").addEventListener("click", openOrdersDrawer);
  document.getElementById("closeRibbonBtn").addEventListener("click", () => {
    document.getElementById("promoRibbon").hidden = true;
  });
  mobileNavBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    mobileNavBtn.setAttribute("aria-expanded", String(open));
  });

  searchInput.addEventListener("input", e => {
    ui.search = e.target.value;
    if (ui.nav === "ux") ui.nav = "all";
    render();
  });

  document.addEventListener("keydown", e => {
    if ((e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
      return;
    }
    if (e.key === "Escape") {
      if (!modalBackdrop.hidden) closeModal();
      else if (!drawerBackdrop.hidden) closeDrawers();
    }
  });

  hydrateIcons();
  render();
})(window);
