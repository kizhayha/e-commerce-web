/* =========================================================
   PETAL & STEM — site script
   ========================================================= */

/* ---------------------------------------------------------
   PRODUCT DATA
   Each product has an `image` path. Put a real photo at that
   exact path/filename inside the images/ folder and it will
   appear automatically — no code changes needed. Until then,
   the emoji + gradient placeholder shows so the site never
   looks broken.
   --------------------------------------------------------- */
const PRODUCTS = [
  { id:"sunday-jar", name:"Classic Red Rose Bouquet", category:"Bouquets", price:58,
    desc:"A dozen red roses, kraft-wrapped with a red ribbon — simple and romantic.",
    emoji:"🌹", grad:"linear-gradient(150deg,#F4DEDE,#C89B3C)",
    image:"images/boq1.jpg" },
  { id:"wild-garden", name:"Wild Garden Bunch", category:"Bouquets", price:46,
    desc:"An unfussy mix of purple, orange and pink blooms, wrapped loose in kraft paper.",
    emoji:"🌼", grad:"linear-gradient(150deg,#E4EEDD,#7A2439)",
    image:"images/boq2.jpg" },
  { id:"blush-peony", name:"Lavender Wildflower Bouquet", category:"Bouquets", price:72,
    desc:"Soft lavender and violet stems gathered loose — casual and garden-fresh.",
    emoji:"🪻", grad:"linear-gradient(150deg,#F6DCE0,#EFCCD2)",
    image:"images/boq3.jpg" },
  { id:"market-mix", name:"Sunflower & Wildflower Mix", category:"Bouquets", price:38,
    desc:"A cheerful bunch built around a single sunflower with purple wildflowers.",
    emoji:"🌻", grad:"linear-gradient(150deg,#F3E7CB,#C89B3C)",
    image:"images/boq4.jpg" },
  { id:"dozen-red", name:"Midnight Black Roses", category:"Roses", price:65,
    desc:"Striking black roses for a bold, unconventional gesture.",
    emoji:"🥀", grad:"linear-gradient(150deg,#3A2E33,#1C1518)",
    image:"images/rose1.jpg" },
  { id:"garden-rose-box", name:"Classic White Roses", category:"Roses", price:98,
    desc:"A clean, elegant bunch of white roses — timeless and versatile.",
    emoji:"🤍", grad:"linear-gradient(150deg,#FBF7EF,#E4D9C4)",
    image:"images/rose2.jpg" },
  { id:"blush-rose-stems", name:"Purple Rose Bouquet", category:"Roses", price:34,
    desc:"Rich purple roses for a striking, regal statement.",
    emoji:"🌹", grad:"linear-gradient(150deg,#6B3FA0,#3E2461)",
    image:"images/rose3.jpg" },
  { id:"fiddle-leaf", name:"Blue Hydrangea Plant", category:"Plants", price:89,
    desc:"Full, cloud-like blue hydrangea blooms, potted and ready to display.",
    emoji:"💠", grad:"linear-gradient(160deg,#8CB8E8,#4A7FC9)",
    image:"images/plant%201.jpg" },
  { id:"sympathy-urn", name:"Sympathy Peace Lily", category:"Plants", price:64,
    desc:"A living white peace lily in a clean ceramic pot — a lasting gesture of comfort.",
    emoji:"🕊️", grad:"linear-gradient(160deg,#2E5240,#1F3D2F)",
    image:"images/plant%202.jpg" },
  { id:"succulent-trio", name:"Potted Pink Lily", category:"Plants", price:28,
    desc:"A vibrant potted pink lily, thriving and ready to brighten a doorstep.",
    emoji:"🌸", grad:"linear-gradient(160deg,#F4DEDE,#7A2439)",
    image:"images/plant%203.jpg" },
  { id:"birthday-bright", name:"Birthday Bright Box", category:"Occasions", price:54,
    desc:"A loud, colorful mix wrapped and ready with a gift tag — perfect for celebrating big.",
    emoji:"🎉", grad:"linear-gradient(150deg,#C89B3C,#7A2439)",
    image:"images/occ.jpg" },
  { id:"new-baby-soft", name:"Soft Pink Gerbera Bunch", category:"Occasions", price:49,
    desc:"Pink and white gerbera daisies with a handwritten card tucked in — soft and cheerful.",
    emoji:"🌷", grad:"linear-gradient(150deg,#F6F0E4,#E4EEDD)",
    image:"images/occ1.jpg" },
  { id:"sorry-white", name:"I'm Sorry White Bouquet", category:"Occasions", price:52,
    desc:"All white roses wrapped in cream paper and ribbon. Says it plainly.",
    emoji:"🤍", grad:"linear-gradient(150deg,#FBF7EF,#E4D9C4)",
    image:"images/occ3.jpg" }
];

/* ---------------------------------------------------------
   STATE
   --------------------------------------------------------- */
let currentFilter = "All";
let currentSort = "featured";
let currentSearch = "";
let cart = [];       // [{id, qty}]
let wishlist = [];   // [id]
let qvProduct = null;
let qvQty = 1;

const fmt = n => `$${n.toFixed(2)}`;
const findProduct = id => PRODUCTS.find(p => p.id === id);

/* ---------------------------------------------------------
   IMAGE HELPER
   Builds a media block: gradient blob + emoji sit underneath,
   the <img> sits on top. If the photo file doesn't exist yet,
   onerror hides the <img> so the blob/emoji placeholder shows
   through — the layout never breaks or resizes either way.
   --------------------------------------------------------- */
function mediaHTML(p, blobClass, emojiClass, photoClass){
  return `
    <div class="${blobClass}" style="background:${p.grad}"></div>
    <img class="${photoClass}" src="${p.image}" alt="${p.name}" loading="lazy"
         onerror="this.style.display='none'">
    <span class="${emojiClass}">${p.emoji}</span>
  `;
}

/* ---------------------------------------------------------
   TOASTS
   --------------------------------------------------------- */
function toast(msg, icon="🌿"){
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.classList.add("leaving");
    setTimeout(() => el.remove(), 350);
  }, 3200);
}

/* ---------------------------------------------------------
   NAV
   --------------------------------------------------------- */
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 12);
});

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("is-open");
  mobileMenu.classList.toggle("is-open");
});
mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  hamburger.classList.remove("is-open");
  mobileMenu.classList.remove("is-open");
}));

/* Search dropdown */
const searchToggle = document.getElementById("searchToggle");
const searchDrop = document.getElementById("searchDrop");
const searchInput = document.getElementById("searchInput");
const searchClose = document.getElementById("searchClose");
searchToggle.addEventListener("click", () => {
  searchDrop.classList.toggle("is-open");
  if (searchDrop.classList.contains("is-open")) setTimeout(() => searchInput.focus(), 200);
});
searchClose.addEventListener("click", () => searchDrop.classList.remove("is-open"));
searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value.trim().toLowerCase();
  renderProducts();
  if (currentSearch){
    document.getElementById("shop").scrollIntoView({behavior:"smooth", block:"start"});
  }
});

/* ---------------------------------------------------------
   REVEAL ON SCROLL
   --------------------------------------------------------- */
const revealItems = document.querySelectorAll("[data-reveal]");
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add("in-view");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealItems.forEach(el => io.observe(el));

/* ---------------------------------------------------------
   HERO PETALS
   --------------------------------------------------------- */
(function spawnPetals(){
  const wrap = document.getElementById("heroPetals");
  const glyphs = ["🌸","🌺","🌼","🌷","✿"];
  const count = window.innerWidth < 640 ? 8 : 16;
  for (let i=0;i<count;i++){
    const span = document.createElement("span");
    span.className = "petal";
    span.textContent = glyphs[Math.floor(Math.random()*glyphs.length)];
    const left = Math.random()*100;
    const duration = 10 + Math.random()*10;
    const delay = Math.random()*-14;
    const drift = (Math.random()*80-40) + "px";
    const size = 1 + Math.random()*1.1;
    span.style.left = left + "%";
    span.style.animationDuration = duration + "s";
    span.style.animationDelay = delay + "s";
    span.style.fontSize = size + "rem";
    span.style.setProperty("--drift", drift);
    wrap.appendChild(span);
  }
})();

/* ---------------------------------------------------------
   RIPPLE ON BUTTONS
   --------------------------------------------------------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-ripple]");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement("span");
  const size = Math.max(rect.width, rect.height);
  ripple.className = "ripple";
  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = (e.clientX - rect.left - size/2) + "px";
  ripple.style.top = (e.clientY - rect.top - size/2) + "px";
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
});

/* ---------------------------------------------------------
   PRODUCT GRID
   --------------------------------------------------------- */
function getFilteredProducts(){
  let list = PRODUCTS.slice();
  if (currentFilter !== "All") list = list.filter(p => p.category === currentFilter);
  if (currentSearch){
    list = list.filter(p =>
      p.name.toLowerCase().includes(currentSearch) ||
      p.desc.toLowerCase().includes(currentSearch) ||
      p.category.toLowerCase().includes(currentSearch)
    );
  }
  if (currentSort === "price-asc") list.sort((a,b) => a.price - b.price);
  else if (currentSort === "price-desc") list.sort((a,b) => b.price - a.price);
  else if (currentSort === "name") list.sort((a,b) => a.name.localeCompare(b.name));
  return list;
}

function renderProducts(){
  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("shopEmpty");
  const list = getFilteredProducts();

  if (!list.length){
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = list.map((p, i) => `
    <article class="product-card" style="animation-delay:${Math.min(i,8)*0.05}s">
      <div class="product-card__media">
        ${mediaHTML(p, "product-card__blob", "product-card__emoji", "product-card__photo")}
        <button class="product-card__wish ${wishlist.includes(p.id) ? "is-active" : ""}" data-wish="${p.id}" aria-label="Save to wishlist">
          ${wishlist.includes(p.id) ? "♥" : "♡"}
        </button>
        <button class="product-card__quick" data-quick="${p.id}">Quick view</button>
      </div>
      <div class="product-card__body">
        <span class="product-card__cat">${p.category.replace(/s$/,"")}</span>
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__foot">
          <span class="price-tag">${fmt(p.price)}</span>
          <button class="add-btn" data-add="${p.id}" aria-label="Add to cart">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

/* Filter tabs */
const filterTabs = document.getElementById("filterTabs");
filterTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-tab");
  if (!btn) return;
  setFilter(btn.dataset.filter);
});
function setFilter(filter){
  currentFilter = filter;
  filterTabs.querySelectorAll(".filter-tab").forEach(t => t.classList.toggle("is-active", t.dataset.filter === filter));
  renderProducts();
}

/* Category cards + footer links jump to shop & filter */
document.getElementById("catGrid").addEventListener("click", (e) => {
  const card = e.target.closest(".cat-card");
  if (!card) return;
  setFilter(card.dataset.filter);
  document.getElementById("shop").scrollIntoView({behavior:"smooth", block:"start"});
});
document.querySelectorAll("[data-filter-link]").forEach(a => {
  a.addEventListener("click", () => setFilter(a.dataset.filterLink));
});

/* Sort */
document.getElementById("sortSelect").addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

/* Grid clicks: add to cart / wishlist / quick view */
document.getElementById("productGrid").addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  const wishBtn = e.target.closest("[data-wish]");
  const quickBtn = e.target.closest("[data-quick]");

  if (addBtn){
    addToCart(addBtn.dataset.add, 1);
    addBtn.classList.add("is-added");
    addBtn.textContent = "✓";
    setTimeout(() => { addBtn.classList.remove("is-added"); addBtn.textContent = "+"; }, 900);
  }
  if (wishBtn) toggleWishlist(wishBtn.dataset.wish);
  if (quickBtn) openQuickView(quickBtn.dataset.quick);
});

renderProducts();

/* ---------------------------------------------------------
   QUICK VIEW MODAL
   --------------------------------------------------------- */
const qvOverlay = document.getElementById("quickViewOverlay");
function openQuickView(id){
  qvProduct = findProduct(id);
  qvQty = 1;
  if (!qvProduct) return;

  document.getElementById("qvCategory").textContent = qvProduct.category.replace(/s$/,"");
  document.getElementById("qvTitle").textContent = qvProduct.name;
  document.getElementById("qvPrice").textContent = fmt(qvProduct.price);
  document.getElementById("qvDesc").textContent = qvProduct.desc;
  document.getElementById("qvEmoji").textContent = qvProduct.emoji;
  document.getElementById("qvBlob").style.background = qvProduct.grad;

  const photo = document.getElementById("qvPhoto");
  photo.style.display = "";
  photo.src = qvProduct.image;
  photo.alt = qvProduct.name;

  document.getElementById("qvWish").textContent = wishlist.includes(qvProduct.id) ? "♥ Saved to wishlist" : "♡ Save to wishlist";
  updateQvQty();
  qvOverlay.classList.add("is-open");
}
function updateQvQty(){
  document.getElementById("qvQty").textContent = qvQty;
  document.getElementById("qvTotal").textContent = fmt(qvProduct.price * qvQty);
}
document.getElementById("qvMinus").addEventListener("click", () => {
  if (qvQty > 1){ qvQty--; updateQvQty(); }
});
document.getElementById("qvPlus").addEventListener("click", () => {
  qvQty++; updateQvQty();
});
document.getElementById("qvAdd").addEventListener("click", () => {
  addToCart(qvProduct.id, qvQty);
  closeQuickView();
});
document.getElementById("qvWish").addEventListener("click", () => {
  toggleWishlist(qvProduct.id);
  document.getElementById("qvWish").textContent = wishlist.includes(qvProduct.id) ? "♥ Saved to wishlist" : "♡ Save to wishlist";
});
function closeQuickView(){ qvOverlay.classList.remove("is-open"); }
document.getElementById("quickViewClose").addEventListener("click", closeQuickView);
qvOverlay.addEventListener("click", (e) => { if (e.target === qvOverlay) closeQuickView(); });

/* ---------------------------------------------------------
   CART
   --------------------------------------------------------- */
function addToCart(id, qty){
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  renderCart();
  bumpBadge("cartCount");
  toast(`${findProduct(id).name} added to your basket`, "💐");
}
function changeQty(id, delta){
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  renderCart();
}
function removeFromCart(id){
  cart = cart.filter(i => i.id !== id);
  renderCart();
}
function cartSubtotal(){
  return cart.reduce((sum, i) => sum + findProduct(i.id).price * i.qty, 0);
}
function bumpBadge(id){
  const badge = document.getElementById(id);
  badge.classList.add("show");
  badge.classList.add("bump");
  setTimeout(() => badge.classList.remove("bump"), 400);
}
function renderCart(){
  const itemsEl = document.getElementById("cartItems");
  const emptyEl = document.getElementById("cartEmpty");
  const footEl = document.getElementById("cartFoot");
  const countEl = document.getElementById("cartCount");

  const totalQty = cart.reduce((s,i) => s + i.qty, 0);
  countEl.textContent = totalQty;
  countEl.classList.toggle("show", totalQty > 0);

  if (!cart.length){
    itemsEl.innerHTML = "";
    itemsEl.appendChild(emptyEl);
    emptyEl.style.display = "flex";
    footEl.hidden = true;
    return;
  }

  itemsEl.innerHTML = cart.map(item => {
    const p = findProduct(item.id);
    return `
      <div class="cart-item">
        <div class="cart-item__media" style="background:${p.grad}">
          <img class="cart-item__photo" src="${p.image}" alt="${p.name}" onerror="this.style.display='none'">
          <span style="position:relative;z-index:0;">${p.emoji}</span>
        </div>
        <div class="cart-item__info">
          <strong>${p.name}</strong>
          <span>${fmt(p.price)} each</span>
        </div>
        <div class="cart-item__controls">
          <div class="cart-item__qty">
            <button data-qty-minus="${p.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button data-qty-plus="${p.id}" aria-label="Increase quantity">+</button>
          </div>
          <button class="cart-item__remove" data-remove="${p.id}">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  footEl.hidden = false;
  const subtotal = cartSubtotal();
  const freeThreshold = 50;
  const delivery = subtotal >= freeThreshold || subtotal === 0 ? (subtotal === 0 ? 6 : 0) : 6;
  const total = subtotal + delivery;

  document.getElementById("cartSubtotal").textContent = fmt(subtotal);
  document.getElementById("cartDelivery").textContent = delivery === 0 ? "Free" : fmt(delivery);
  document.getElementById("cartTotal").textContent = fmt(total);

  const progressText = document.getElementById("cartProgressText");
  const progressFill = document.getElementById("cartProgressFill");
  if (subtotal >= freeThreshold){
    progressText.innerHTML = `🎉 You've got <strong>free delivery</strong>`;
    progressFill.style.width = "100%";
  } else {
    const remaining = freeThreshold - subtotal;
    progressText.innerHTML = `Add <strong>${fmt(remaining)}</strong> more for free delivery`;
    progressFill.style.width = Math.min(100, (subtotal/freeThreshold)*100) + "%";
  }
}
document.getElementById("cartItems").addEventListener("click", (e) => {
  const minus = e.target.closest("[data-qty-minus]");
  const plus = e.target.closest("[data-qty-plus]");
  const remove = e.target.closest("[data-remove]");
  if (minus) changeQty(minus.dataset.qtyMinus, -1);
  if (plus) changeQty(plus.dataset.qtyPlus, 1);
  if (remove) removeFromCart(remove.dataset.remove);
});

/* Cart drawer open/close */
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
function openCart(){ cartDrawer.classList.add("is-open"); cartOverlay.classList.add("is-open"); }
function closeCart(){ cartDrawer.classList.remove("is-open"); cartOverlay.classList.remove("is-open"); }
document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.getElementById("cartEmptyShop").addEventListener("click", closeCart);

/* ---------------------------------------------------------
   WISHLIST
   --------------------------------------------------------- */
function toggleWishlist(id){
  if (wishlist.includes(id)){
    wishlist = wishlist.filter(w => w !== id);
    toast(`Removed from wishlist`, "♡");
  } else {
    wishlist.push(id);
    bumpBadge("wishlistCount");
    toast(`Saved to your wishlist`, "♥");
  }
  renderWishlist();
  renderProducts();
}
function renderWishlist(){
  const itemsEl = document.getElementById("wishItems");
  const emptyEl = document.getElementById("wishEmpty");
  const countEl = document.getElementById("wishlistCount");

  countEl.textContent = wishlist.length;
  countEl.classList.toggle("show", wishlist.length > 0);

  if (!wishlist.length){
    itemsEl.innerHTML = "";
    itemsEl.appendChild(emptyEl);
    emptyEl.style.display = "flex";
    return;
  }

  itemsEl.innerHTML = wishlist.map(id => {
    const p = findProduct(id);
    return `
      <div class="wish-item">
        <div class="wish-item__media" style="background:${p.grad}">
          <img class="wish-item__photo" src="${p.image}" alt="${p.name}" onerror="this.style.display='none'">
          <span style="position:relative;z-index:0;">${p.emoji}</span>
        </div>
        <div class="wish-item__info">
          <strong>${p.name}</strong>
          <span>${fmt(p.price)}</span>
        </div>
        <div class="wish-item__actions">
          <button class="add-link" data-wish-add="${p.id}">Add to cart</button>
          <button class="remove-link" data-wish-remove="${p.id}">Remove</button>
        </div>
      </div>
    `;
  }).join("");
}
document.getElementById("wishItems").addEventListener("click", (e) => {
  const add = e.target.closest("[data-wish-add]");
  const remove = e.target.closest("[data-wish-remove]");
  if (add){ addToCart(add.dataset.wishAdd, 1); }
  if (remove){ toggleWishlist(remove.dataset.wishRemove); }
});

const wishDrawer = document.getElementById("wishDrawer");
const wishOverlay = document.getElementById("wishOverlay");
function openWish(){ wishDrawer.classList.add("is-open"); wishOverlay.classList.add("is-open"); }
function closeWish(){ wishDrawer.classList.remove("is-open"); wishOverlay.classList.remove("is-open"); }
document.getElementById("wishlistToggle").addEventListener("click", openWish);
document.getElementById("wishClose").addEventListener("click", closeWish);
wishOverlay.addEventListener("click", closeWish);

/* ---------------------------------------------------------
   CHECKOUT
   --------------------------------------------------------- */
const checkoutOverlay = document.getElementById("checkoutOverlay");
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return;
  closeCart();
  goToStep(1);
  renderCheckoutSummary();
  checkoutOverlay.classList.add("is-open");
  const dateInput = document.getElementById("deliveryDate");
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
  if (!dateInput.value) dateInput.value = today;
});
function closeCheckout(){ checkoutOverlay.classList.remove("is-open"); }
document.getElementById("checkoutClose").addEventListener("click", closeCheckout);
checkoutOverlay.addEventListener("click", (e) => { if (e.target === checkoutOverlay) closeCheckout(); });

function goToStep(step){
  document.querySelectorAll(".checkout__panel").forEach(p => p.classList.toggle("is-active", Number(p.dataset.step) === step));
  document.querySelectorAll("#checkoutSteps span").forEach(s => s.classList.toggle("is-active", Number(s.dataset.step) === step));
}

document.getElementById("stepDelivery").addEventListener("submit", (e) => {
  e.preventDefault();
  goToStep(2);
});
document.getElementById("backToDelivery").addEventListener("click", () => goToStep(1));

function renderCheckoutSummary(){
  const subtotal = cartSubtotal();
  const delivery = subtotal >= 50 ? 0 : 6;
  const total = subtotal + delivery;
  const summary = document.getElementById("checkoutSummary");
  summary.innerHTML = `
    ${cart.map(i => `<div class="checkout__row"><span>${findProduct(i.id).name} × ${i.qty}</span><span>${fmt(findProduct(i.id).price * i.qty)}</span></div>`).join("")}
    <div class="checkout__row"><span>Delivery</span><span>${delivery === 0 ? "Free" : fmt(delivery)}</span></div>
    <div class="checkout__row"><strong>Total</strong><strong>${fmt(total)}</strong></div>
  `;
  document.getElementById("payTotal").textContent = fmt(total);
}

/* Card number / expiry formatting */
const cardNumber = document.getElementById("cardNumber");
cardNumber.addEventListener("input", () => {
  let digits = cardNumber.value.replace(/\D/g, "").slice(0, 16);
  cardNumber.value = digits.replace(/(.{4})/g, "$1 ").trim();
});
const cardExpiry = document.getElementById("cardExpiry");
cardExpiry.addEventListener("input", () => {
  let digits = cardExpiry.value.replace(/\D/g, "").slice(0, 4);
  if (digits.length > 2) digits = digits.slice(0,2) + "/" + digits.slice(2);
  cardExpiry.value = digits;
});

document.getElementById("stepPayment").addEventListener("submit", (e) => {
  e.preventDefault();
  const orderNum = "#PS-" + Math.floor(1000 + Math.random()*9000);
  document.getElementById("orderNumber").textContent = orderNum;
  goToStep(3);
  cart = [];
  renderCart();
});
document.getElementById("closeConfirm").addEventListener("click", () => {
  closeCheckout();
  setTimeout(() => goToStep(1), 400);
  document.getElementById("stepDelivery").reset();
  document.getElementById("stepPayment").reset();
});

/* ---------------------------------------------------------
   NEWSLETTER + CONTACT FORMS
   --------------------------------------------------------- */
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  toast("You're on the list — first note lands Friday", "🌿");
  e.target.reset();
});
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  toast("Message sent — we'll reply within a day", "✉️");
  e.target.reset();
});

/* ---------------------------------------------------------
   FOOTER YEAR
   --------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* Initial render */
renderCart();
renderWishlist();