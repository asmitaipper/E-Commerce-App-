(function (global) {
  const { PRODUCTS, PROMO_CODES, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } = global.SHOPLY.data;

  const STORAGE_KEY = "shoply_store_v3";

  function defaultState() {
    return {
      version: 3,
      cart: [], // { productId, qty, color, size }
      wishlist: [1, 4],
      appliedPromo: null,
      orders: [],
      abStats: {
        variantAClicks: 0,
        variantBClicks: 0,
        lastSelected: null
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 3) return defaultState();
      return { ...defaultState(), ...parsed };
    } catch (_) {
      return defaultState();
    }
  }

  let state = loadState();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getProduct(id) {
    return PRODUCTS.find(p => p.id === Number(id)) || null;
  }

  const store = {
    getState: () => state,
    getProduct,

    getCartCount() {
      return state.cart.reduce((sum, item) => sum + item.qty, 0);
    },

    isWishlisted(id) {
      return state.wishlist.includes(Number(id));
    },

    toggleWishlist(id) {
      const numId = Number(id);
      const exists = state.wishlist.includes(numId);
      state.wishlist = exists
        ? state.wishlist.filter(x => x !== numId)
        : [numId, ...state.wishlist];
      save();
      return !exists;
    },

    addToCart(productId, qty = 1, color = null, size = null) {
      const product = getProduct(productId);
      if (!product) return null;
      const chosenColor = color || product.colors[0].name;
      const chosenSize = size || product.sizes[0];
      const existing = state.cart.find(
        i =>
          i.productId === product.id &&
          i.color === chosenColor &&
          i.size === chosenSize
      );
      if (existing) {
        existing.qty = Math.min(product.stock, existing.qty + qty);
      } else {
        state.cart.push({
          productId: product.id,
          qty: Math.min(product.stock, Math.max(1, qty)),
          color: chosenColor,
          size: chosenSize
        });
      }
      save();
      return { product, color: chosenColor, size: chosenSize };
    },

    updateCartQty(index, delta) {
      const item = state.cart[index];
      if (!item) return;
      const product = getProduct(item.productId);
      const max = product ? product.stock : 10;
      const next = item.qty + delta;
      if (next <= 0) {
        state.cart.splice(index, 1);
      } else {
        item.qty = Math.min(max, next);
      }
      if (state.cart.length === 0) state.appliedPromo = null;
      save();
    },

    removeCartItem(index) {
      state.cart.splice(index, 1);
      if (state.cart.length === 0) state.appliedPromo = null;
      save();
    },

    applyPromo(rawCode) {
      const code = String(rawCode || "").trim().toUpperCase();
      if (!code) return { ok: false, message: "Enter a promo code first." };
      const promo = PROMO_CODES[code];
      if (!promo) {
        return { ok: false, message: "Code not found. Try PASTEL15, WELCOME200, or FREESHIP." };
      }
      const totals = this.getCartTotals();
      if (promo.minOrder && totals.subtotal < promo.minOrder) {
        return {
          ok: false,
          message: `Add ₹${(promo.minOrder - totals.subtotal).toLocaleString("en-IN")} more to use ${code}.`
        };
      }
      state.appliedPromo = code;
      save();
      return { ok: true, code, message: `${code} applied: ${promo.label}` };
    },

    clearPromo() {
      state.appliedPromo = null;
      save();
    },

    getCartTotals() {
      const subtotal = state.cart.reduce((sum, item) => {
        const p = getProduct(item.productId);
        return sum + (p ? p.price * item.qty : 0);
      }, 0);

      let discount = 0;
      let freeShipPromo = false;
      if (state.appliedPromo && PROMO_CODES[state.appliedPromo]) {
        const promo = PROMO_CODES[state.appliedPromo];
        if (promo.type === "percent") {
          discount = Math.round((subtotal * promo.value) / 100);
        } else if (promo.type === "flat") {
          if (!promo.minOrder || subtotal >= promo.minOrder) {
            discount = Math.min(subtotal, promo.value);
          }
        } else if (promo.type === "freeship") {
          freeShipPromo = true;
        }
      }

      const afterDiscount = Math.max(0, subtotal - discount);
      const qualifiesFreeShipping =
        subtotal === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD || freeShipPromo;
      const shipping = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
      const tax = Math.round(afterDiscount * 0.05); // 5% estimated demo tax
      const total = afterDiscount + shipping + tax;
      const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

      return {
        subtotal,
        discount,
        shipping,
        tax,
        total,
        freeShipPromo,
        qualifiesFreeShipping,
        remainingForFreeShip
      };
    },

    placeOrder(customer) {
      const totals = this.getCartTotals();
      const orderId = `SHP-${Math.floor(100000 + Math.random() * 900000)}`;
      const order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        customer,
        promo: state.appliedPromo,
        items: state.cart.map(item => {
          const p = getProduct(item.productId);
          return {
            name: p ? p.name : "Product",
            qty: item.qty,
            color: item.color,
            size: item.size,
            unitPrice: p ? p.price : 0
          };
        }),
        totals
      };
      state.orders = [order, ...state.orders];
      state.cart = [];
      state.appliedPromo = null;
      save();
      return order;
    },

    recordAbClick(variant) {
      if (variant === "A") {
        state.abStats.variantAClicks += 1;
        state.abStats.lastSelected = "A";
      } else {
        state.abStats.variantBClicks += 1;
        state.abStats.lastSelected = "B";
      }
      save();
      return state.abStats;
    },

    resetAbStats() {
      state.abStats = { variantAClicks: 0, variantBClicks: 0, lastSelected: null };
      save();
    },

    clearOrders() {
      state.orders = [];
      save();
    }
  };

  global.SHOPLY = global.SHOPLY || {};
  global.SHOPLY.store = store;
})(window);
