const products = [
  {
    id: 1,
    name: "Everyday Denim Jacket",
    category: "Fashion",
    price: 1899,
    rating: 4.8,
    tag: "Best Seller",
    description: "Classic denim layer with a relaxed fit.",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Running Sneakers",
    category: "Fashion",
    price: 2199,
    rating: 4.9,
    tag: "Top Rated",
    description: "Lightweight sneakers made for all-day comfort.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Cotton Summer Shirt",
    category: "Fashion",
    price: 999,
    rating: 4.4,
    tag: "New",
    description: "Breathable shirt for casual outings.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Classic Hoodie",
    category: "Fashion",
    price: 1599,
    rating: 4.6,
    tag: "Cozy",
    description: "Soft hoodie with a clean everyday fit.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Canvas Casual Shoes",
    category: "Fashion",
    price: 1299,
    rating: 4.5,
    tag: "Deal",
    description: "Easygoing canvas shoes for daily wear.",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    rating: 4.7,
    tag: "New",
    description: "Comfortable headphones with clear sound.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1699,
    rating: 4.6,
    tag: "Hot",
    description: "Portable speaker with punchy sound.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    name: "Smart Watch",
    category: "Electronics",
    price: 2999,
    rating: 4.5,
    tag: "Trending",
    description: "Track fitness, calls, and notifications.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 9,
    name: "USB-C Power Bank",
    category: "Electronics",
    price: 1399,
    rating: 4.4,
    tag: "Useful",
    description: "Compact backup battery for travel.",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 10,
    name: "Wireless Keyboard",
    category: "Electronics",
    price: 1199,
    rating: 4.3,
    tag: "Work Pick",
    description: "Slim keyboard for study and desk setups.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 11,
    name: "Minimal Wrist Watch",
    category: "Accessories",
    price: 1499,
    rating: 4.5,
    tag: "Trending",
    description: "Simple analog watch for daily wear.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 12,
    name: "Cotton Tote Bag",
    category: "Accessories",
    price: 699,
    rating: 4.3,
    tag: "Eco Pick",
    description: "Reusable tote with a clean everyday look.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 13,
    name: "Round Sunglasses",
    category: "Accessories",
    price: 899,
    rating: 4.4,
    tag: "Sunny",
    description: "Lightweight sunglasses with UV protection.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 14,
    name: "Leather Wallet",
    category: "Accessories",
    price: 799,
    rating: 4.2,
    tag: "Classic",
    description: "Compact wallet with multiple card slots.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 15,
    name: "Daily Backpack",
    category: "Accessories",
    price: 1799,
    rating: 4.7,
    tag: "Campus",
    description: "Roomy backpack for college and travel.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 16,
    name: "Ceramic Coffee Mug",
    category: "Home",
    price: 499,
    rating: 4.4,
    tag: "Deal",
    description: "Smooth ceramic mug for home or desk.",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 17,
    name: "Smart Desk Lamp",
    category: "Home",
    price: 1299,
    rating: 4.6,
    tag: "Popular",
    description: "Adjustable lamp with warm and cool modes.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 18,
    name: "Decor Cushion Set",
    category: "Home",
    price: 899,
    rating: 4.2,
    tag: "Soft",
    description: "Set of cushions for sofa and bedroom decor.",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 19,
    name: "Wooden Wall Clock",
    category: "Home",
    price: 999,
    rating: 4.5,
    tag: "Modern",
    description: "Minimal wall clock with a warm wood finish.",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 20,
    name: "Scented Candle Jar",
    category: "Home",
    price: 599,
    rating: 4.3,
    tag: "Relax",
    description: "Calming candle for a cozy evening setup.",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80",
  },
];

const productGrid = document.querySelector("#productGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const categoryFilter = document.querySelector("#categoryFilter");
const sortFilter = document.querySelector("#sortFilter");
const wishlistButton = document.querySelector(".wishlist-button");
const cartButton = document.querySelector(".cart-button");
const cartShortcut = document.querySelector(".cart-shortcut");
const cartDrawer = document.querySelector(".cart-drawer");
const wishlistDrawer = document.querySelector(".wishlist-drawer");
const closeCartButton = document.querySelector(".close-cart");
const closeWishlistButton = document.querySelector(".close-wishlist");
const cartItems = document.querySelector("#cartItems");
const wishlistItems = document.querySelector("#wishlistItems");
const cartCount = document.querySelector(".cart-count");
const wishlistCount = document.querySelector(".wishlist-count");
const cartSubtotal = document.querySelector("#cartSubtotal");
const summaryItems = document.querySelector("#summaryItems");
const summarySubtotal = document.querySelector("#summarySubtotal");
const summaryDiscount = document.querySelector("#summaryDiscount");
const summaryDelivery = document.querySelector("#summaryDelivery");
const summaryTotal = document.querySelector("#summaryTotal");
const checkoutLink = document.querySelector(".checkout-link");
const checkoutForm = document.querySelector(".checkout-form");
const statusMessage = document.querySelector(".form-status");
const couponCode = document.querySelector("#couponCode");
const applyCoupon = document.querySelector("#applyCoupon");
const couponStatus = document.querySelector("#couponStatus");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

let cart = JSON.parse(localStorage.getItem("stylecart-cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("stylecart-wishlist")) || [];
let couponApplied = false;

function formatPrice(amount) {
  return `Rs. ${amount.toLocaleString("en-IN")}`;
}

function saveCart() {
  localStorage.setItem("stylecart-cart", JSON.stringify(cart));
}

function saveWishlist() {
  localStorage.setItem("stylecart-wishlist", JSON.stringify(wishlist));
}

function getCartDetails() {
  return cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);
}

function calculateSubtotal() {
  return getCartDetails().reduce((total, item) => total + item.price * item.quantity, 0);
}

function calculateDelivery(subtotal) {
  if (subtotal === 0 || subtotal >= 999) {
    return 0;
  }

  return 99;
}

function calculateDiscount(subtotal) {
  if (!couponApplied || subtotal < 1499) {
    return 0;
  }

  return Math.round(subtotal * 0.1);
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const sortValue = sortFilter.value;

  let visibleProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortValue === "low-high") {
    visibleProducts.sort((a, b) => a.price - b.price);
  }

  if (sortValue === "high-low") {
    visibleProducts.sort((a, b) => b.price - a.price);
  }

  if (sortValue === "rating") {
    visibleProducts.sort((a, b) => b.rating - a.rating);
  }

  productGrid.innerHTML = visibleProducts
    .map((product) => `
      <article class="product-card">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}">
          <span class="badge">${product.tag}</span>
        </div>
        <div class="product-info">
          <div class="product-meta">
            <span>${product.category}</span>
            <span>${product.rating} stars</span>
          </div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="price-row">
            <strong>${formatPrice(product.price)}</strong>
          </div>
          <button class="add-to-cart" type="button" data-id="${product.id}">Add to Cart</button>
        </div>
      </article>
    `)
    .join("");

  emptyState.style.display = visibleProducts.length ? "none" : "block";
}

function addToCart(productId) {
  const item = cart.find((entry) => entry.id === productId);

  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  renderCart();
  openCart();
}

function updateQuantity(productId, change) {
  const item = cart.find((entry) => entry.id === productId);

  if (!item) {
    return;
  }

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter((entry) => entry.id !== productId);
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((entry) => entry.id !== productId);
  saveCart();
  renderCart();
}

function addToWishlist(productId) {
  if (!wishlist.includes(productId)) {
    wishlist.push(productId);
  }

  saveWishlist();
  renderWishlist();
}

function moveCartItemToWishlist(productId) {
  addToWishlist(productId);
  removeFromCart(productId);
  openWishlist();
}

function removeFromWishlist(productId) {
  wishlist = wishlist.filter((id) => id !== productId);
  saveWishlist();
  renderWishlist();
}

function moveWishlistItemToCart(productId) {
  removeFromWishlist(productId);
  addToCart(productId);
}

function renderCart() {
  const details = getCartDetails();
  const subtotal = calculateSubtotal();
  const discount = calculateDiscount(subtotal);
  const delivery = calculateDelivery(subtotal);
  const itemCount = details.reduce((count, item) => count + item.quantity, 0);

  cartCount.textContent = itemCount;
  cartSubtotal.textContent = formatPrice(subtotal);
  summarySubtotal.textContent = formatPrice(subtotal);
  summaryDiscount.textContent = discount ? `- ${formatPrice(discount)}` : formatPrice(0);
  summaryDelivery.textContent = delivery === 0 ? "Free" : formatPrice(delivery);
  summaryTotal.textContent = formatPrice(subtotal - discount + delivery);

  if (couponApplied && subtotal < 1499) {
    couponApplied = false;
    setCouponStatus("Coupon needs an order above Rs. 1,499.", "error");
  }

  cartItems.innerHTML = details.length
    ? details.map((item) => `
      <article class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h3>${item.name}</h3>
          <p>${formatPrice(item.price)} each</p>
          <div class="cart-actions">
            <div class="quantity-control" aria-label="Quantity controls for ${item.name}">
              <button type="button" data-action="decrease" data-id="${item.id}">-</button>
              <span>${item.quantity}</span>
              <button type="button" data-action="increase" data-id="${item.id}">+</button>
            </div>
            <button class="save-item" type="button" data-action="wishlist" data-id="${item.id}">Move to Wishlist</button>
            <button class="remove-item" type="button" data-action="remove" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </article>
    `).join("")
    : "<p>Your cart is empty. Add products to begin your order.</p>";

  summaryItems.innerHTML = details.length
    ? details.map((item) => `
      <article class="summary-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h3>${item.name}</h3>
          <p>${item.quantity} x ${formatPrice(item.price)}</p>
        </div>
      </article>
    `).join("")
    : "<p>Your selected products will appear here.</p>";
}

function renderWishlist() {
  const details = wishlist
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  wishlistCount.textContent = details.length;

  wishlistItems.innerHTML = details.length
    ? details.map((item) => `
      <article class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h3>${item.name}</h3>
          <p>${formatPrice(item.price)} - ${item.category}</p>
          <div class="wishlist-actions">
            <button class="save-item" type="button" data-action="move-to-cart" data-id="${item.id}">Move to Cart</button>
            <button class="remove-item" type="button" data-action="remove-wishlist" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </article>
    `).join("")
    : "<p>Your wishlist is empty. Save items from the cart to view them later.</p>";
}

function openCart() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function openWishlist() {
  wishlistDrawer.classList.add("is-open");
  wishlistDrawer.setAttribute("aria-hidden", "false");
}

function closeWishlist() {
  wishlistDrawer.classList.remove("is-open");
  wishlistDrawer.setAttribute("aria-hidden", "true");
}

function setStatus(message, type = "") {
  statusMessage.textContent = message;
  statusMessage.className = `form-status ${type}`.trim();
}

function setCouponStatus(message, type = "") {
  couponStatus.textContent = message;
  couponStatus.className = `coupon-status ${type}`.trim();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-to-cart");

  if (button) {
    addToCart(Number(button.dataset.id));
  }
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const productId = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "increase") {
    updateQuantity(productId, 1);
  }

  if (action === "decrease") {
    updateQuantity(productId, -1);
  }

  if (action === "remove") {
    removeFromCart(productId);
  }

  if (action === "wishlist") {
    moveCartItemToWishlist(productId);
  }
});

wishlistItems.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const productId = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "move-to-cart") {
    closeWishlist();
    moveWishlistItemToCart(productId);
  }

  if (action === "remove-wishlist") {
    removeFromWishlist(productId);
  }
});

[searchInput, categoryFilter, sortFilter].forEach((control) => {
  control.addEventListener("input", renderProducts);
});

cartButton.addEventListener("click", openCart);
wishlistButton.addEventListener("click", openWishlist);
cartShortcut.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
closeWishlistButton.addEventListener("click", closeWishlist);

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    closeCart();
  }
});

wishlistDrawer.addEventListener("click", (event) => {
  if (event.target === wishlistDrawer) {
    closeWishlist();
  }
});

checkoutLink.addEventListener("click", () => {
  closeCart();
  document.querySelector("#checkout").scrollIntoView({ behavior: "smooth" });
});

applyCoupon.addEventListener("click", () => {
  const subtotal = calculateSubtotal();
  const code = couponCode.value.trim().toUpperCase();

  if (code !== "STYLE10") {
    couponApplied = false;
    setCouponStatus("Enter a valid coupon code.", "error");
    renderCart();
    return;
  }

  if (subtotal < 1499) {
    couponApplied = false;
    setCouponStatus("STYLE10 applies above Rs. 1,499.", "error");
    renderCart();
    return;
  }

  couponApplied = true;
  setCouponStatus("STYLE10 applied. You saved 10%.", "success");
  renderCart();
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = {
    name: checkoutForm.name.value.trim(),
    email: checkoutForm.email.value.trim(),
    address: checkoutForm.address.value.trim(),
    payment: checkoutForm.payment.value,
  };

  if (!cart.length) {
    setStatus("Please add at least one product to your cart.", "error");
    openCart();
    return;
  }

  if (!formData.name || !formData.email || !formData.address || !formData.payment) {
    setStatus("Please fill in all checkout fields.", "error");
    return;
  }

  if (!isValidEmail(formData.email)) {
    setStatus("Please enter a valid email address.", "error");
    return;
  }

  setStatus(`Order placed successfully. Thank you, ${formData.name}!`, "success");
  checkoutForm.reset();
  cart = [];
  couponApplied = false;
  couponCode.value = "";
  setCouponStatus("");
  saveCart();
  renderCart();
});

renderProducts();
renderCart();
renderWishlist();
