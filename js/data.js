(function (global) {
  const PRODUCTS = [
    {
      id: 1,
      name: "CloudANC Studio Headphones",
      brand: "Sona Audio",
      category: "electronics",
      audience: "unisex",
      price: 4999,
      originalPrice: 6499,
      rating: 4.8,
      reviewsCount: 184,
      art: "headphones",
      bg: "#e8f2ec",
      badge: "Bestseller",
      sameDay: true,
      freeShipping: true,
      stock: 14,
      sizes: ["Standard"],
      colors: [
        { name: "Sage Mist", hex: "#6f9c86", bg: "#e8f2ec" },
        { name: "Blush Clay", hex: "#c98b7f", bg: "#f8ebe7" },
        { name: "Dusk Blue", hex: "#6e8fae", bg: "#e6eef5" }
      ],
      description:
        "Feather-light memory foam earcups with hybrid active noise cancellation, 42-hour battery life, and crisp spatial vocals.",
      specs: ["42h battery + USB-C fast charge", "Hybrid ANC (-38dB)", "Bluetooth 5.3 multipoint", "248g ultralight frame"],
      reviews: [
        { author: "Riya M.", rating: 5, text: "Blocks out hostel and cafe chatter completely without pinching." },
        { author: "Karan S.", rating: 5, text: "The sage finish looks genuinely premium in person." }
      ]
    },
    {
      id: 2,
      name: "Chrono Soft Smartwatch",
      brand: "Nori Labs",
      category: "electronics",
      audience: "unisex",
      price: 6499,
      originalPrice: 7999,
      rating: 4.6,
      reviewsCount: 129,
      art: "smartwatch",
      bg: "#eeebf7",
      badge: "Save 19%",
      sameDay: true,
      freeShipping: true,
      stock: 9,
      sizes: ["40mm", "44mm"],
      colors: [
        { name: "Lavender Slate", hex: "#8e84b8", bg: "#eeebf7" },
        { name: "Oat Sand", hex: "#b89f82", bg: "#f5efe6" },
        { name: "Eucalyptus", hex: "#699680", bg: "#e7f1ec" }
      ],
      description:
        "Minimal AMOLED timepiece designed for calm notifications, sleep staging, guided breathwork, and 10-day battery endurance.",
      specs: ["1.75\" AMOLED Always-On", "10-day battery life", "5 ATM water resistant", "SpO2 & sleep insights"],
      reviews: [
        { author: "Devika P.", rating: 5, text: "Finally a smartwatch that feels minimal instead of bulky." }
      ]
    },
    {
      id: 3,
      name: "Low-Cut Linen Sneakers",
      brand: "Milo & Co",
      category: "clothing",
      audience: "women",
      price: 2199,
      originalPrice: 2899,
      rating: 4.7,
      reviewsCount: 243,
      art: "sneaker",
      bg: "#f9ece6",
      badge: "Popular",
      sameDay: false,
      freeShipping: true,
      stock: 22,
      sizes: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9"],
      colors: [
        { name: "Warm Peach", hex: "#d48d7a", bg: "#f9ece6" },
        { name: "Sage Sole", hex: "#769c88", bg: "#e9f2ed" },
        { name: "Sky Linen", hex: "#7a9db8", bg: "#e7eff5" }
      ],
      description:
        "Breathable woven-cotton sneakers built on a cushioned recycled rubber cupsole for all-day campus and weekend walks.",
      specs: ["Organic cotton canvas upper", "Recycled cushioned insole", "Slip-resistant gum outsole", "Machine washable laces"],
      reviews: [
        { author: "Sneha R.", rating: 5, text: "Zero break-in time. I wear these everywhere." }
      ]
    },
    {
      id: 4,
      name: "Nordic Lounge Task Chair",
      brand: "Atelier Home",
      category: "home",
      audience: "unisex",
      price: 8999,
      originalPrice: 10999,
      rating: 4.9,
      reviewsCount: 88,
      art: "chair",
      bg: "#fbf3dc",
      badge: "Top Rated",
      sameDay: false,
      freeShipping: true,
      stock: 5,
      sizes: ["Standard"],
      colors: [
        { name: "Honey Oat", hex: "#c79e54", bg: "#fbf3dc" },
        { name: "Soft Moss", hex: "#6f9883", bg: "#e8f2ec" },
        { name: "Powder Rose", hex: "#c98b85", bg: "#f8ecea" }
      ],
      description:
        "Sculpted lumbar support wrapped in stain-resistant bouclé upholstery, engineered for long study and design sessions.",
      specs: ["Contoured lumbar backrest", "Stain-resistant bouclé fabric", "360° whisper-quiet casters", "5-year frame warranty"],
      reviews: [
        { author: "Nikhil V.", rating: 5, text: "Transformed my desk setup and saved my lower back." }
      ]
    },
    {
      id: 5,
      name: "Dome Glow Desk Lamp",
      brand: "Luma Studio",
      category: "home",
      audience: "unisex",
      price: 1299,
      originalPrice: null,
      rating: 4.5,
      reviewsCount: 164,
      art: "lamp",
      bg: "#fbf3dc",
      badge: "New",
      sameDay: true,
      freeShipping: false,
      stock: 19,
      sizes: ["Standard"],
      colors: [
        { name: "Buttercream", hex: "#cfa95a", bg: "#fbf3dc" },
        { name: "Misty Sage", hex: "#739c88", bg: "#e8f2ec" },
        { name: "Blush Ceramic", hex: "#cf8f87", bg: "#f9ebe9" }
      ],
      description:
        "Touch-dimmable matte metal dome lamp that casts a warm glare-free reading pool across desks and nightstands.",
      specs: ["3 warm color temperatures", "Stepless touch dimmer", "USB-C powered base", "CRI 95+ eye-comfort LED"],
      reviews: [
        { author: "Aditi K.", rating: 4.5, text: "Gives off the coziest evening light for journaling." }
      ]
    },
    {
      id: 6,
      name: "Relaxed Brushed Overshirt",
      brand: "Kora Apparel",
      category: "clothing",
      audience: "men",
      price: 2799,
      originalPrice: 3499,
      rating: 4.6,
      reviewsCount: 97,
      art: "overshirt",
      bg: "#e6eef5",
      badge: "Save 20%",
      sameDay: true,
      freeShipping: true,
      stock: 16,
      sizes: ["S", "M", "L", "XL"],
      colors: [
        { name: "Dusty Blue", hex: "#7393b0", bg: "#e6eef5" },
        { name: "Olive Sage", hex: "#739179", bg: "#e8f0ea" },
        { name: "Warm Taupe", hex: "#a68e7c", bg: "#f3ece6" }
      ],
      description:
        "Midweight brushed twill overshirt with twin utility pockets and a soft drape made for effortless layering year-round.",
      specs: ["100% combed organic twill", "Corozo nut matte buttons", "Pre-shrunk relaxed fit", "Twin chest patch pockets"],
      reviews: [
        { author: "Siddharth J.", rating: 5, text: "Soft straight out of the box and pairs with everything." }
      ]
    },
    {
      id: 7,
      name: "Pebble True Wireless Buds",
      brand: "Sona Audio",
      category: "electronics",
      audience: "unisex",
      price: 2499,
      originalPrice: 3299,
      rating: 4.4,
      reviewsCount: 215,
      art: "earbuds",
      bg: "#f8ebe7",
      badge: "Sale",
      sameDay: true,
      freeShipping: false,
      stock: 27,
      sizes: ["Standard"],
      colors: [
        { name: "Rose Petal", hex: "#cf8f87", bg: "#f8ebe7" },
        { name: "Cloud Sage", hex: "#729c87", bg: "#e8f2ec" },
        { name: "Periwinkle", hex: "#858db8", bg: "#eceef7" }
      ],
      description:
        "Pocket-smooth charging case with balanced acoustic tuning, clear call mics, and IPX5 sweat protection for commutes.",
      specs: ["30h total playtime", "Dual ENC call microphones", "IPX5 sweat resistant", "Low-latency mode"],
      reviews: [
        { author: "Meghna T.", rating: 4.5, text: "Super comfy for small ears and cute matte case." }
      ]
    },
    {
      id: 8,
      name: "Tactile 75% Mechanical Keyboard",
      brand: "Kodo Gear",
      category: "electronics",
      audience: "unisex",
      price: 5499,
      originalPrice: null,
      rating: 4.8,
      reviewsCount: 74,
      art: "keyboard",
      bg: "#e8f2ec",
      badge: "Editor Pick",
      sameDay: false,
      freeShipping: true,
      stock: 11,
      sizes: ["Compact 75%"],
      colors: [
        { name: "Matcha Cream", hex: "#6f9c86", bg: "#e8f2ec" },
        { name: "Taro Milk", hex: "#8f84b8", bg: "#eeebf7" },
        { name: "Peach Milk", hex: "#d4917e", bg: "#f9ece6" }
      ],
      description:
        "Gasket-mounted wireless keyboard with creamy pre-lubed linear switches, PBT keycaps, and multi-device switching.",
      specs: ["Hot-swappable 5-pin PCB", "PBT dye-sub keycaps", "Tri-mode: BT / 2.4G / Wired", "4000mAh rechargeable cell"],
      reviews: [
        { author: "Pranav D.", rating: 5, text: "Typing feels like butter. Zero rattle on the spacebar." }
      ]
    },
    {
      id: 9,
      name: "Heavy Canvas Everyday Tote",
      brand: "Milo & Co",
      category: "clothing",
      audience: "women",
      price: 999,
      originalPrice: 1299,
      rating: 4.7,
      reviewsCount: 312,
      art: "tote",
      bg: "#f5efe6",
      badge: "Under ₹1k",
      sameDay: true,
      freeShipping: false,
      stock: 34,
      sizes: ["16L"],
      colors: [
        { name: "Matcha Pocket", hex: "#769d88", bg: "#e9f2ed" },
        { name: "Blush Pocket", hex: "#cf8f87", bg: "#f8ebe7" },
        { name: "Sky Pocket", hex: "#7c9fb8", bg: "#e7eff5" }
      ],
      description:
        "Structured 16oz organic cotton tote with a padded 15-inch laptop sleeve, magnetic snap closure, and inner bottle loop.",
      specs: ["16oz heavyweight cotton", "Fits 15\" laptop + charger", "Reinforced shoulder straps", "Inner zip pocket"],
      reviews: [
        { author: "Isha G.", rating: 5, text: "Carries my laptop, water bottle, and notebook with ease." }
      ]
    },
    {
      id: 10,
      name: "Daytrip Commuter Backpack",
      brand: "Kora Apparel",
      category: "clothing",
      audience: "men",
      price: 3299,
      originalPrice: 3999,
      rating: 4.5,
      reviewsCount: 118,
      art: "backpack",
      bg: "#eeebf7",
      badge: "Water-Repellent",
      sameDay: false,
      freeShipping: true,
      stock: 13,
      sizes: ["22L"],
      colors: [
        { name: "Misty Lilac", hex: "#8b83b5", bg: "#eeebf7" },
        { name: "Pine Sage", hex: "#6b917e", bg: "#e7f1ec" },
        { name: "Stone Blue", hex: "#6e8ead", bg: "#e6eef5" }
      ],
      description:
        "Minimal weather-resistant pack with quick-access top pocket, luggage pass-through strap, and breathable back padding.",
      specs: ["Recycled matte nylon shell", "Padded 16\" laptop compartment", "Water-resistant zippers", "Hidden passport pocket"],
      reviews: [
        { author: "Arjun B.", rating: 4.5, text: "Lightweight and keeps my gear dry during monsoon commutes." }
      ]
    },
    {
      id: 11,
      name: "Fluted Glass Water Carafe",
      brand: "Atelier Home",
      category: "home",
      audience: "unisex",
      price: 1199,
      originalPrice: null,
      rating: 4.6,
      reviewsCount: 91,
      art: "carafe",
      bg: "#e6eef5",
      badge: "Restocked",
      sameDay: true,
      freeShipping: false,
      stock: 25,
      sizes: ["1.1L"],
      colors: [
        { name: "Ice Blue", hex: "#769cb8", bg: "#e6eef5" },
        { name: "Seafoam", hex: "#6d9c89", bg: "#e7f2ed" },
        { name: "Rose Tint", hex: "#cc8c8a", bg: "#f9eceb" }
      ],
      description:
        "Hand-blown borosilicate carafe with tinted pastel base and matching glass lid that doubles as a bedside tumbler.",
      specs: ["Heat-safe borosilicate glass", "1.1L capacity", "Dishwasher safe", "BPA-free tinted glaze"],
      reviews: [
        { author: "Nandini C.", rating: 5, text: "Makes drinking water at my desk weirdly enjoyable." }
      ]
    },
    {
      id: 12,
      name: "Hinoki & Bergamot Diffuser",
      brand: "Luma Studio",
      category: "home",
      audience: "unisex",
      price: 1499,
      originalPrice: 1899,
      rating: 4.7,
      reviewsCount: 142,
      art: "diffuser",
      bg: "#e9f3ee",
      badge: "Clean Scent",
      sameDay: true,
      freeShipping: true,
      stock: 18,
      sizes: ["180ml"],
      colors: [
        { name: "Eucalyptus", hex: "#6f9c85", bg: "#e9f3ee" },
        { name: "Fig Rose", hex: "#c78b89", bg: "#f8eceb" },
        { name: "Chamomile", hex: "#c7a860", bg: "#fbf4de" }
      ],
      description:
        "Alcohol-free botanical reed diffuser blending Japanese hinoki wood, white tea, and sunlit bergamot for 12 weeks of calm aroma.",
      specs: ["12-week continuous scent", "Phthalate & alcohol-free", "6 natural rattan reeds", "Refillable frosted vessel"],
      reviews: [
        { author: "Tanya L.", rating: 5, text: "Subtle spa scent that never feels overpowering." }
      ]
    }
  ];

  const PROMO_CODES = {
    PASTEL15: { type: "percent", value: 15, label: "15% off order subtotal" },
    WELCOME200: { type: "flat", value: 200, label: "₹200 off orders above ₹1,500", minOrder: 1500 },
    FREESHIP: { type: "freeship", value: 0, label: "Complimentary express shipping" }
  };

  const FREE_SHIPPING_THRESHOLD = 2500;
  const STANDARD_SHIPPING_FEE = 149;

  const UX_CASE_STUDY = {
    personas: [
      {
        name: "Riya Deshmukh",
        role: "Design Student · 21",
        accent: "#e8f2ec",
        dot: "#5d8a74",
        quote: "I abandon sites when filters feel buried or shipping fees appear only at the final step.",
        goals: ["Compare colorways & prices fast", "Save favorites while browsing", "See transparent totals early"],
        painPoints: ["Hidden delivery costs", "Cluttered promotional popups"]
      },
      {
        name: "Karan Kulkarni",
        role: "Junior Developer · 24",
        accent: "#eeebf7",
        dot: "#7d74ab",
        quote: "Give me clean keyboard search, clear specs, and a two-click checkout with zero friction.",
        goals: ["Jump straight to Electronics via search", "Read real ratings & specs", "Apply promo codes without confusion"],
        painPoints: ["Multi-page forced signups", "Slow unreactive cart updates"]
      },
      {
        name: "Neha Iyer",
        role: "Remote Product Ops · 28",
        accent: "#f9ece6",
        dot: "#c47e6c",
        quote: "I shop in short breaks — clear stock indicators and saved carts keep me coming back.",
        goals: ["Filter for same-day & free shipping", "Revisit wishlist items later", "Track demo orders easily"],
        painPoints: ["Lost cart on page refresh", "Unclear return/shipping timelines"]
      }
    ],
    journeyMap: [
      { stage: "1. Discover", action: "Lands on pastel editorial hero & scans categories", emotion: "Calm & curious", opportunity: "Highlight shipping threshold & top picks immediately" },
      { stage: "2. Filter", action: "Combines price slider, delivery chips, and sorting", emotion: "Focused", opportunity: "Show active filter pills and live result counts" },
      { stage: "3. Evaluate", action: "Opens quick-view modal to swap swatches & inspect specs", emotion: "Confident", opportunity: "Pair crisp vector previews with honest reviews" },
      { stage: "4. Bag & Promo", action: "Adjusts quantities and tests promo code PASTEL15", emotion: "Rewarded", opportunity: "Live free-shipping progress bar reduces cart abandonment" },
      { stage: "5. Checkout", action: "Completes 3-step checkout with saved receipt history", emotion: "Satisfied", opportunity: "Clear order summary & instant confirmation number" }
    ],
    usabilityNotes: [
      { title: "Single-tap variant previews", status: "Implemented", detail: "Quick-view modal swaps color swatches and sizes before adding to bag, eliminating wrong-variant surprises." },
      { title: "Transparent shipping progress", status: "Implemented", detail: "Slide-over bag displays exact amount remaining for free shipping above ₹2,500." },
      { title: "Keyboard-first discovery", status: "Implemented", detail: "Cmd/Ctrl+K or / focuses search immediately; Esc closes drawers and modals." },
      { title: "Moderated user testing", status: "Planned", detail: "Recruit 8–12 participants to validate task completion time on variant selection and promo entry." }
    ]
  };

  global.SHOPLY = global.SHOPLY || {};
  global.SHOPLY.data = {
    PRODUCTS,
    PROMO_CODES,
    FREE_SHIPPING_THRESHOLD,
    STANDARD_SHIPPING_FEE,
    UX_CASE_STUDY
  };
})(window);
