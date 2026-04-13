'use strict';

/* ═══════════════════════════════════════
   PRODUCT DATA — 10 fragrances
═══════════════════════════════════════ */
const products = [
  {
    id:1, name:'Rose Eternelle', tag:'Bestseller', category:'floral', gender:'women',
    notes:'Rose · Peony · White Musk', desc:'A luminous bouquet of fresh rose petals over a soft musky base — eternally feminine.',
    top:'Bergamot, Rose Bud', mid:'Peony, Jasmine', base:'White Musk, Sandalwood',
    price:3499, hours:18, sizes:['50ml','100ml'], stock:4, isNew:false,
    img:'https://provenceharmonie.fr/1878-home_default/eau-de-toilette-eternal-rose-esprit-provence-45-ml.jpg',
    rating:4.8, reviews:24
  },
  {
    id:2, name:'Oud Soir', tag:'Premium', category:'oriental', gender:'unisex',
    notes:'Oud · Amber · Sandalwood', desc:'Deep, resinous oud layered with warm amber and creamy sandalwood — a night in Marrakech.',
    top:'Saffron, Black Pepper', mid:'Rose, Oud', base:'Amber, Sandalwood, Musk',
    price:5499, hours:24, sizes:['50ml','100ml'], stock:2, isNew:false,
    img:'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80',
    rating:4.9, reviews:31
  },
  {
    id:3, name:'Iris Lumière', tag:'New', category:'floral', gender:'women',
    notes:'Iris · Violet · Musk', desc:'Powdery iris kissed with delicate violet and a sheer musk — soft, radiant, effortless.',
    top:'Bergamot, Violet Leaf', mid:'Iris, Orris Root', base:'White Musk, Cedarwood',
    price:2999, hours:14, sizes:['50ml'], stock:8, isNew:true,
    img:'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80',
    rating:4.5, reviews:12
  },
  {
    id:4, name:'Nuit de Sable', tag:'Trending', category:'nocturnal', gender:'unisex',
    notes:'Vetiver · Dark Wood · Musk', desc:'Earthy vetiver wound around dark woods and smoky musk — a desert night made wearable.',
    top:'Black Cardamom, Grapefruit', mid:'Vetiver, Cedarwood', base:'Dark Musk, Labdanum',
    price:4299, hours:20, sizes:['50ml','100ml'], stock:3, isNew:false,
    img:'data:image/jpeg;base64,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',
    rating:4.7, reviews:18
  },
  {
    id:5, name:'Pétale Doré', tag:'Bestseller', category:'floral', gender:'women',
    notes:'Peony · Jasmine · Vanilla', desc:'Lush peony and jasmine warmed by a creamy vanilla base — joyful, romantic, golden.',
    top:'Citrus, Green Apple', mid:'Peony, Jasmine', base:'Vanilla, Musk, Benzoin',
    price:3199, hours:16, sizes:['50ml','100ml'], stock:6, isNew:false,
    img:'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=600&q=80',
    rating:4.8, reviews:29
  },
  {
    id:6, name:'Minuit Rose', tag:'Premium', category:'nocturnal', gender:'women',
    notes:'Rose · Oud · Dark Amber', desc:'A midnight rose — dramatic, deeply romantic, the scent of secrets and candlelight.',
    top:'Bergamot, Davana', mid:'Rose Absolute, Oud', base:'Dark Amber, Patchouli, Musk',
    price:4999, hours:22, sizes:['50ml','100ml'], stock:1, isNew:false,
    img:'https://i.etsystatic.com/47229657/r/il/293333/6436643782/il_570xN.6436643782_immm.jpg',
    rating:5.0, reviews:16
  },
  {
    id:7, name:'Safran Blanc', tag:'New', category:'oriental', gender:'unisex',
    notes:'Saffron · White Musk · Cedar', desc:'Golden saffron wrapped in white musk and cedar — warm, exotic, and luminous.',
    top:'Saffron, Pink Pepper', mid:'Rose, Iris', base:'White Musk, Cedarwood, Amber',
    price:3799, hours:18, sizes:['50ml','100ml'], stock:5, isNew:true,
    img:'https://mdfparfums.com/cdn/shop/files/Santal_Safran.png?v=1771404640',
    rating:4.6, reviews:9
  },
  {
    id:8, name:'Fleur de Sel', tag:'Trending', category:'fresh', gender:'unisex',
    notes:'Sea Salt · Rose · Driftwood', desc:'Crisp sea salt and airy rose over driftwood — a coastal morning in a bottle.',
    top:'Sea Salt, Bergamot', mid:'Aquatic Rose, Lily', base:'Driftwood, Musk, Ambrette',
    price:2799, hours:12, sizes:['50ml'], stock:7, isNew:false,
    img:'https://fimgs.net/mdimg/perfume/social.4831.jpg',
    rating:4.4, reviews:22
  },
  {
    id:9, name:'Vetiver Noir', tag:'New', category:'woody', gender:'men',
    notes:'Vetiver · Leather · Tobacco', desc:'Dark vetiver entwined with leather and light tobacco — brooding, refined, masculine.',
    top:'Grapefruit, Cardamom', mid:'Vetiver, Leather', base:'Tobacco, Dark Musk, Oakmoss',
    price:4599, hours:24, sizes:['50ml','100ml'], stock:4, isNew:true,
    img:'https://parfumexquis.com/cdn/shop/files/Mr.VetiverUneNuitNomade_7.jpg?v=1738271053&width=1400',
    rating:4.7, reviews:14
  },
  {
    id:10, name:'Amber Mystique', tag:'Bestseller', category:'oriental', gender:'women',
    notes:'Amber · Vanilla · Benzoin', desc:'A rich amber resin warmed by sweet vanilla and smoky benzoin — opulent and enveloping.',
    top:'Mandarin, Cinnamon', mid:'Amber, Rose', base:'Vanilla, Benzoin, Musk',
    price:3999, hours:20, sizes:['50ml','100ml'], stock:5, isNew:false,
    img:'https://cdn.riah.ae/storage/upload/images/2023/11/02/6542ed8489db7.jpg',
    rating:4.9, reviews:37
  }
];

/* ═══════════════════════════════════════
   STATE
═══════════════════════════════════════ */
let cart     = [];
let wishlist = new Set();
let reviews  = loadReviews();
let selRating = 0;
let activeChip = 'all';

/* ═══════════════════════════════════════
   PAGE ROUTING
═══════════════════════════════════════ */
function goPage(p) {
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  const pg = document.getElementById('page-' + p);
  if (pg) pg.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Update nav active
  document.querySelectorAll('.nl').forEach(a => {
    a.classList.toggle('active', a.dataset.p === p);
  });
  // Page-specific init
  if (p === 'landing')  { renderBestsellers(); renderNewArrivals(); }
  if (p === 'shop')     renderShop();
  if (p === 'wishlist') renderWishlist();
  if (p === 'checkout') renderOrderSummary();
  if (p === 'reviews')  { renderRevSummary(); renderReviews(); initStars(); }
  updateBadges();
}

/* ═══════════════════════════════════════
   NAV HELPERS
═══════════════════════════════════════ */
function toggleMenu() {
  const m = document.getElementById('mobileMenu');
  m.classList.toggle('open');
}

/* ═══════════════════════════════════════
   PRODUCT CARD BUILDER
═══════════════════════════════════════ */
function buildCard(p) {
  const inWish = wishlist.has(p.id);
  const avgRating = avgForProduct(p.id);
  const starStr = '★'.repeat(Math.round(avgRating)) + '☆'.repeat(5 - Math.round(avgRating));
  return `
    <div class="pcard" onclick="openModal(${p.id})">
      <div class="pcard-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy"/>
        <div class="pcard-badges">
          <span class="badge-tag tag-${tagClass(p.tag)}">${p.tag}</span>
          ${p.isNew ? '<span class="badge-tag tag-new">New</span>' : ''}
        </div>
        ${p.stock <= 3 ? `<div class="stock-alert">Only ${p.stock} left!</div>` : ''}
        <div class="pcard-fade"></div>
      </div>
      <div class="pcard-body">
        <div class="pcard-tag">${p.category} · ${p.gender}</div>
        <div class="pcard-rating">
          <span class="stars-small">${starStr}</span>
          <span class="rating-num">(${p.reviews})</span>
        </div>
        <div class="pcard-name">${p.name}</div>
        <div class="pcard-desc">${p.notes}</div>
        <div class="pcard-footer">
          <div class="pcard-price">₹${p.price.toLocaleString('en-IN')}</div>
          <div class="pcard-actions" onclick="event.stopPropagation()">
            <button class="btn-wish ${inWish ? 'active' : ''}" onclick="toggleWish(${p.id},this)" title="Wishlist">♡</button>
            <button class="btn-cart" onclick="addToCart(${p.id})">Add</button>
          </div>
        </div>
      </div>
    </div>`;
}

function tagClass(t) {
  if (t === 'Bestseller') return 'best';
  if (t === 'New') return 'new';
  if (t === 'Trending') return 'trending';
  return 'premium';
}

/* ═══════════════════════════════════════
   LANDING — BESTSELLERS & NEW ARRIVALS
═══════════════════════════════════════ */
function renderBestsellers() {
  const el = document.getElementById('bestsellerGrid');
  if (!el) return;
  const items = products.filter(p => p.tag === 'Bestseller').slice(0, 4);
  el.innerHTML = items.map(buildCard).join('');
}

function renderNewArrivals() {
  const el = document.getElementById('newArrivalGrid');
  if (!el) return;
  const items = products.filter(p => p.isNew).slice(0, 4);
  el.innerHTML = items.map(buildCard).join('');
}

/* ═══════════════════════════════════════
   SHOP — FILTER / SORT
═══════════════════════════════════════ */
function renderShop() {
  applyFilters();
}

function setChip(val, el) {
  activeChip = val;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  applyFilters();
}

function updatePriceLabel(v) {
  const el = document.getElementById('priceLabel');
  if (el) el.textContent = parseInt(v).toLocaleString('en-IN');
}

function applyFilters() {
  const checkedCats = [...document.querySelectorAll('.sidebar .fcheck input[type=checkbox]:checked')].map(i => i.value);
  const cats = checkedCats.filter(v => ['floral','oriental','woody','fresh','nocturnal'].includes(v));
  const genders = checkedCats.filter(v => ['women','men','unisex'].includes(v));
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 8000);
  const sort = document.getElementById('sortSelect')?.value || 'default';

  let filtered = products.filter(p => {
    if (activeChip === 'bestseller' && p.tag !== 'Bestseller') return false;
    if (activeChip === 'new' && !p.isNew) return false;
    if (['floral','oriental','woody','fresh','nocturnal'].includes(activeChip) && p.category !== activeChip) return false;
    if (cats.length && !cats.includes(p.category)) return false;
    if (genders.length && !genders.includes(p.gender)) return false;
    if (p.price > maxPrice) return false;
    return true;
  });

  if (sort === 'price-asc')  filtered.sort((a,b) => a.price - b.price);
  if (sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
  if (sort === 'popular')    filtered.sort((a,b) => b.reviews - a.reviews);
  if (sort === 'newest')     filtered.sort((a,b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

  const grid = document.getElementById('shopGrid');
  const count = document.getElementById('resCount');
  if (grid) grid.innerHTML = filtered.length ? filtered.map(buildCard).join('') : `<div style="padding:3rem;color:var(--sub);font-family:'Cormorant Garamond',serif;font-size:18px;grid-column:1/-1">No fragrances match your selection.</div>`;
  if (count) count.textContent = `${filtered.length} fragrance${filtered.length !== 1 ? 's' : ''}`;
}

function clearFilters() {
  document.querySelectorAll('.sidebar .fcheck input').forEach(i => i.checked = false);
  const pr = document.getElementById('priceRange');
  if (pr) { pr.value = 8000; updatePriceLabel(8000); }
  const ss = document.getElementById('sortSelect');
  if (ss) ss.value = 'default';
  activeChip = 'all';
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.textContent === 'All'));
  applyFilters();
}

/* ═══════════════════════════════════════
   SEARCH
═══════════════════════════════════════ */
function liveSearch(q) {
  const panel = document.getElementById('searchDropdown');
  if (!panel) return;
  q = q.trim().toLowerCase();
  if (!q) { panel.classList.remove('open'); return; }
  const matches = products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.notes.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  ).slice(0, 6);
  if (!matches.length) { panel.innerHTML = `<div style="padding:14px;font-size:12px;color:var(--sub)">No results for "${q}"</div>`; }
  else {
    panel.innerHTML = matches.map(p => `
      <div class="sd-item" onclick="openModal(${p.id});closeSearch()">
        <img class="sd-thumb" src="${p.img}" alt="${p.name}"/>
        <div><div class="sd-name">${p.name}</div><div class="sd-price">₹${p.price.toLocaleString('en-IN')}</div></div>
      </div>`).join('');
  }
  panel.classList.add('open');
}

function closeSearch() {
  const panel = document.getElementById('searchDropdown');
  const input = document.getElementById('navSearch');
  if (panel) panel.classList.remove('open');
  if (input) input.value = '';
}

document.addEventListener('click', e => {
  if (!e.target.closest('.search-container')) closeSearch();
});

/* ═══════════════════════════════════════
   PRODUCT MODAL
═══════════════════════════════════════ */
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const avgR = avgForProduct(id);
  const starStr = '★'.repeat(Math.round(avgR)) + '☆'.repeat(5 - Math.round(avgR));
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-img"><img src="${p.img}" alt="${p.name}"/></div>
    <div class="modal-info">
      <div class="modal-tag">${p.category} · ${p.gender}</div>
      <div class="modal-name">${p.name}</div>
      <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.75rem">
        <span style="font-size:15px;color:var(--gold);letter-spacing:2px">${starStr}</span>
        <span style="font-size:12px;color:var(--sub)">${p.reviews} reviews</span>
      </div>
      <div class="modal-price">₹${p.price.toLocaleString('en-IN')}</div>
      <div class="modal-desc">${p.desc}</div>
      <div class="notes-grid">
        <div class="note-block"><div class="note-block-label">Top Notes</div><div class="note-block-val">${p.top}</div></div>
        <div class="note-block"><div class="note-block-label">Heart Notes</div><div class="note-block-val">${p.mid}</div></div>
        <div class="note-block"><div class="note-block-label">Base Notes</div><div class="note-block-val">${p.base}</div></div>
      </div>
      <div class="detail-chips">
        <span class="dchip">⏱ ${p.hours}h longevity</span>
        <span class="dchip">👤 ${p.gender}</span>
        ${p.stock <= 3 ? `<span class="dchip" style="color:#e07060;border-color:rgba(224,112,96,.3)">Only ${p.stock} left</span>` : ''}
      </div>
      <div class="modal-actions">
        <select class="size-select" id="modalSize">
          ${p.sizes.map(s => `<option>${s}</option>`).join('')}
        </select>
        <button class="btn-ghost" onclick="toggleWish(${p.id},null)">♡ Wishlist</button>
        <button class="btn-gold" onclick="addToCart(${p.id});closeModal()">Add to Cart</button>
      </div>
    </div>`;
  document.getElementById('productModal').classList.add('open');
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('open');
}

/* ═══════════════════════════════════════
   CART
═══════════════════════════════════════ */
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });
  updateBadges();
  renderCartPanel();
  showToast(`${p.name} added to cart`);
}

function changeQty(i, d) {
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  updateBadges();
  renderCartPanel();
}

function removeCartItem(i) {
  cart.splice(i, 1);
  updateBadges();
  renderCartPanel();
}

function cartSum() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }

function renderCartPanel() {
  const el = document.getElementById('cartItems');
  if (!el) return;
  if (!cart.length) {
    el.innerHTML = `<div class="cart-empty"><p>Your vault is empty</p><small style="font-size:11px;color:var(--muted)">Add a fragrance to begin</small></div>`;
    document.getElementById('cartTotal').textContent = '₹0';
    return;
  }
  el.innerHTML = cart.map((item, i) => `
    <div class="ci-item">
      <div class="ci-thumb"><img src="${item.img}" alt="${item.name}"/></div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${item.price.toLocaleString('en-IN')}</div>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${i},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${i}, 1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeCartItem(${i})">✕</button>
    </div>`).join('');
  document.getElementById('cartTotal').textContent = '₹' + cartSum().toLocaleString('en-IN');
}

function openCart() {
  renderCartPanel();
  document.getElementById('cartPanel').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function closeCart() {
  document.getElementById('cartPanel').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

/* ═══════════════════════════════════════
   WISHLIST
═══════════════════════════════════════ */
function toggleWish(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    if (btn) btn.classList.remove('active');
    showToast('Removed from wishlist');
  } else {
    wishlist.add(id);
    if (btn) btn.classList.add('active');
    showToast('Added to wishlist ♡');
  }
  updateBadges();
  // Refresh all wish buttons across rendered cards
  document.querySelectorAll('.btn-wish').forEach(b => {
    const card = b.closest('.pcard');
    if (!card) return;
    const addBtn = card.querySelector('.btn-cart');
    // find id from onclick attr of add button
    const m = addBtn?.getAttribute('onclick')?.match(/\d+/);
    if (m) b.classList.toggle('active', wishlist.has(parseInt(m[0])));
  });
}

function renderWishlist() {
  const grid = document.getElementById('wishGrid');
  const empty = document.getElementById('wishEmpty');
  if (!grid || !empty) return;
  const items = products.filter(p => wishlist.has(p.id));
  if (!items.length) {
    grid.innerHTML = '';
    empty.classList.add('show');
  } else {
    grid.innerHTML = items.map(buildCard).join('');
    empty.classList.remove('show');
  }
}

function toggleWishlistPage() {
  goPage('wishlist');
}

/* ═══════════════════════════════════════
   BADGES
═══════════════════════════════════════ */
function updateBadges() {
  const cartQ = cart.reduce((s, i) => s + i.qty, 0);
  const wb = document.getElementById('wishBadge');
  const cb = document.getElementById('cartBadge');
  if (wb) wb.textContent = wishlist.size;
  if (cb) cb.textContent = cartQ;
}

/* ═══════════════════════════════════════
   CHECKOUT
═══════════════════════════════════════ */
function renderOrderSummary() {
  const el = document.getElementById('orderItems');
  const tot = document.getElementById('orderTotal');
  if (!el) return;
  if (!cart.length) {
    el.innerHTML = '<p style="font-size:12px;color:var(--sub)">No items in cart.</p>';
    if (tot) tot.textContent = '₹0';
    return;
  }
  el.innerHTML = cart.map(i => `
    <div class="order-item">
      <span>${i.name} ×${i.qty}</span>
      <span>₹${(i.price * i.qty).toLocaleString('en-IN')}</span>
    </div>`).join('');
  if (tot) tot.textContent = '₹' + cartSum().toLocaleString('en-IN');
}

function selPay(el) {
  document.querySelectorAll('.pay-opt').forEach(o => o.classList.remove('sel'));
  el.classList.add('sel');
}

function placeOrder() {
  const fname   = document.getElementById('fname')?.value.trim();
  const cemail  = document.getElementById('cemail')?.value.trim();
  const caddress= document.getElementById('caddress')?.value.trim();
  if (!fname || !cemail || !caddress) { showToast('Please fill in all required fields'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cemail)) { showToast('Please enter a valid email'); return; }
  if (!cart.length) { showToast('Your cart is empty'); return; }
  const si = document.getElementById('successItems');
  si.innerHTML = cart.map(i => `<p>✿ ${i.name} ×${i.qty} — ₹${(i.price*i.qty).toLocaleString('en-IN')}</p>`).join('') +
    `<p style="margin-top:8px;font-weight:500;color:var(--white)">Total: ₹${cartSum().toLocaleString('en-IN')}</p>`;
  document.getElementById('successOverlay').classList.add('open');
}

function closeSuccess() {
  cart = [];
  updateBadges();
  document.getElementById('successOverlay').classList.remove('open');
  ['fname','lname','cemail','cphone','caddress'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  goPage('landing');
}

/* ═══════════════════════════════════════
   CONTACT
═══════════════════════════════════════ */
function submitContact() {
  const name = document.getElementById('cName')?.value.trim();
  const email = document.getElementById('cEmail')?.value.trim();
  const msg = document.getElementById('cMsg')?.value.trim();
  if (!name || !email || !msg) { showToast('Please fill in all fields'); return; }
  const ok = document.getElementById('contactOk');
  if (ok) ok.style.display = 'block';
  ['cName','cEmail','cSubject','cMsg'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  showToast('Message sent! We will be in touch.');
}

/* ═══════════════════════════════════════
   AUTH
═══════════════════════════════════════ */
function switchTab(t) {
  document.getElementById('loginPane').style.display  = t === 'login' ? 'block' : 'none';
  document.getElementById('registerPane').style.display = t === 'register' ? 'block' : 'none';
  document.getElementById('tabL').classList.toggle('active', t === 'login');
  document.getElementById('tabR').classList.toggle('active', t === 'register');
}

function togglePw(id, btn) {
  const inp = document.getElementById(id);
  if (!inp) return;
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.textContent = inp.type === 'password' ? '👁' : '🙈';
}

function doLogin() {
  const email = document.getElementById('lEmail')?.value.trim();
  const pw    = document.getElementById('lPw')?.value;
  if (!email || !pw) { showToast('Please enter your email and password'); return; }
  showToast('Welcome back to Lumière Rose ✿');
  setTimeout(() => goPage('landing'), 1000);
}

function doRegister() {
  const first = document.getElementById('rFirst')?.value.trim();
  const email = document.getElementById('rEmail')?.value.trim();
  const pw    = document.getElementById('rPw')?.value;
  if (!first || !email || !pw) { showToast('Please fill in all fields'); return; }
  if (pw.length < 8) { showToast('Password must be at least 8 characters'); return; }
  showToast('Account created! Welcome to Lumière Rose ✿');
  setTimeout(() => goPage('landing'), 1000);
}

/* ═══════════════════════════════════════
   REVIEWS
═══════════════════════════════════════ */
function loadReviews() {
  try { return JSON.parse(localStorage.getItem('lr_reviews')) || defaultReviews(); }
  catch(e) { return defaultReviews(); }
}

function saveReviews() {
  try { localStorage.setItem('lr_reviews', JSON.stringify(reviews)); } catch(e) {}
}

function defaultReviews() {
  return [
    { id:1, name:'Ananya R.', product:'Rose Eternelle', rating:5, text:'Absolutely divine. The rose opens so gently and the musk base lasts all day. I have received more compliments wearing this than any other perfume I own.', date:'March 2025', verified:true },
    { id:2, name:'Meera S.', product:'Oud Soir', rating:5, text:'Rich, warm, deeply luxurious. Oud Soir is exactly what eveningwear should smell like — confident and unforgettable.', date:'February 2025', verified:true },
    { id:3, name:'Kavitha N.', product:'Iris Lumière', rating:4, text:'A beautifully powdery iris with a modern twist. The violet note keeps it fresh. Perfect for office wear.', date:'January 2025', verified:true },
    { id:4, name:'Divya P.', product:'Pétale Doré', rating:5, text:'I bought this on my birthday and I do not regret it. Soft, romantic, and warm — it feels like wearing a hug.', date:'December 2024', verified:true },
    { id:5, name:'Rajan K.', product:'Vetiver Noir', rating:5, text:'Finally a woody fragrance that feels premium without being overpowering. The leather-vetiver combination is exceptional.', date:'January 2025', verified:true }
  ];
}

function avgForProduct(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return 0;
  const prodReviews = reviews.filter(r => r.product === prod.name);
  if (!prodReviews.length) return prod.rating;
  return prodReviews.reduce((s, r) => s + r.rating, 0) / prodReviews.length;
}

function initStars() {
  const stars = document.querySelectorAll('#starPicker .star');
  const lbl = document.getElementById('starLbl');
  const labels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Exceptional'];
  stars.forEach(s => {
    s.addEventListener('mouseenter', () => {
      const v = +s.dataset.v;
      stars.forEach(x => x.classList.toggle('on', +x.dataset.v <= v));
      if (lbl) lbl.textContent = labels[v];
    });
    s.addEventListener('mouseleave', () => {
      stars.forEach(x => x.classList.toggle('on', +x.dataset.v <= selRating));
      if (lbl) lbl.textContent = selRating ? labels[selRating] : 'Tap to rate';
    });
    s.addEventListener('click', () => {
      selRating = +s.dataset.v;
      stars.forEach(x => x.classList.toggle('on', +x.dataset.v <= selRating));
      if (lbl) lbl.textContent = labels[selRating];
    });
  });
}

function submitReview() {
  const name    = document.getElementById('rvName')?.value.trim();
  const product = document.getElementById('rvProduct')?.value;
  const text    = document.getElementById('rvText')?.value.trim();
  if (!name)    { showToast('Please enter your name'); return; }
  if (!product) { showToast('Please select a fragrance'); return; }
  if (!selRating){ showToast('Please select a rating'); return; }
  if (!text)    { showToast('Please write a review'); return; }
  reviews.unshift({ id:Date.now(), name, product, rating:selRating, text,
    date: new Date().toLocaleDateString('en-IN',{month:'long',year:'numeric'}), verified:true });
  saveReviews();
  document.getElementById('rvName').value    = '';
  document.getElementById('rvProduct').value = '';
  document.getElementById('rvText').value    = '';
  selRating = 0;
  document.querySelectorAll('#starPicker .star').forEach(s => s.classList.remove('on'));
  const lbl = document.getElementById('starLbl');
  if (lbl) lbl.textContent = 'Tap to rate';
  renderRevSummary();
  renderReviews();
  showToast('Thank you for your review ✿');
}

function renderReviews() {
  const list = document.getElementById('revList');
  const count = document.getElementById('revCount');
  if (!list) return;
  const sortVal = document.getElementById('revSort')?.value || 'newest';
  let sorted = [...reviews];
  if (sortVal === 'highest') sorted.sort((a,b) => b.rating - a.rating);
  if (sortVal === 'lowest')  sorted.sort((a,b) => a.rating - b.rating);
  if (count) count.textContent = `${sorted.length} ${sorted.length === 1 ? 'review' : 'reviews'}`;
  if (!sorted.length) {
    list.innerHTML = `<div class="rev-empty"><div class="rev-empty-icon">✿</div><p>Be the first to share your experience.</p></div>`;
    return;
  }
  list.innerHTML = sorted.map(r => `
    <div class="rev-card">
      <div class="rev-head">
        <div>
          <div class="rev-avatar">${r.name.charAt(0)}</div>
          <div class="rev-name">${r.name}</div>
          <div class="rev-meta">
            <span class="rev-prod">${r.product}</span>
            ${r.verified ? '<span class="rev-verified">✓ Verified</span>' : ''}
          </div>
          <div class="rev-date">${r.date}</div>
        </div>
        <div class="rev-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
      </div>
      <div class="rev-text">"${r.text}"</div>
    </div>`).join('');
}

function renderRevSummary() {
  const el = document.getElementById('revSummary');
  if (!el || !reviews.length) { if (el) el.innerHTML = ''; return; }
  const avg = reviews.reduce((s,r) => s+r.rating, 0) / reviews.length;
  const counts = [0,0,0,0,0];
  reviews.forEach(r => counts[r.rating-1]++);
  const starStr = '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg));
  el.innerHTML = `
    <div style="text-align:center">
      <div class="rev-score-num">${avg.toFixed(1)}</div>
      <div class="rev-score-stars">${starStr}</div>
      <div class="rev-score-count">${reviews.length} reviews</div>
    </div>
    <div class="rev-bars">
      ${[5,4,3,2,1].map(n => {
        const pct = Math.round((counts[n-1]/reviews.length)*100);
        return `<div class="bar-row"><span>${n}★</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><span class="bar-pct">${pct}%</span></div>`;
      }).join('')}
    </div>`;
}

/* ═══════════════════════════════════════
   TOAST
═══════════════════════════════════════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
(function init() {
  goPage('landing');
  updateBadges();
})();
