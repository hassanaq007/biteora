// BITEORA — Shared Store Logic & Cart State
const PRODUCTS = [
  {
    id: 'cocoa',
    name: 'Cocoa Crush',
    price: 250,
    pack: 'Pack of 4 Bites',
    color: '#713D25',
    badge: 'BESTSELLER',
    desc: 'Rich chocolate and cocoa energy bites crafted with dates, rolled oats, and creamy peanut butter.',
    ingredients: ['Dates', 'Rolled Oats', 'Peanut Butter', 'Rich Cocoa'],
    image: 'assets/Energy_bites_with_cocoa_de1c70b8.jpg'
  },
  {
    id: 'coconut',
    name: 'Coconut Wave',
    price: 250,
    pack: 'Pack of 4 Bites',
    color: '#08C7E8',
    badge: 'TROPICAL POP',
    desc: 'Soft, chewy energy bites rolled in crispy coconut flakes for a bright, tropical crunch.',
    ingredients: ['Dates', 'Rolled Oats', 'Peanut Butter', 'Coconut Flakes'],
    image: 'assets/Energy_bites_with_coconut_flakes_030c1980.jpg'
  },
  {
    id: 'peanut',
    name: 'Peanut Crunch',
    price: 250,
    pack: 'Pack of 4 Bites',
    color: '#FFE52E',
    badge: 'EXTRA CRUNCH',
    desc: 'Loaded with chopped roasted peanuts for massive texture and unstoppable energy.',
    ingredients: ['Dates', 'Rolled Oats', 'Peanut Butter', 'Chopped Peanuts'],
    image: 'assets/Energy_bites_with_chopped_peanuts_104d9322.jpg'
  }
];

function getCart() {
  return JSON.parse(localStorage.getItem('biteora_cart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('biteora_cart', JSON.stringify(cart));
  renderCart();
}
function addToCart(id, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  saveCart(cart);
  openCart();
}
function updateQty(id, delta) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart(cart);
}
function removeItem(id) {
  saveCart(getCart().filter(i => i.id !== id));
}

function openCart() {
  document.getElementById('cartDrawer')?.classList.add('open');
  document.getElementById('drawerBackdrop')?.classList.add('open');
}
function closeCart() {
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.getElementById('drawerBackdrop')?.classList.remove('open');
}
function openCheckoutModal() {
  closeCart();
  document.getElementById('checkoutModal')?.classList.add('open');
}
function closeCheckoutModal() {
  document.getElementById('checkoutModal')?.classList.remove('open');
}

function renderCart() {
  const cart = getCart();
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const subtotalEl = document.getElementById('cartSubtotal');
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  if (countEl) countEl.textContent = totalQty;

  if (!itemsEl || !subtotalEl) return;
  if (cart.length === 0) {
    itemsEl.innerHTML = '<p style="font-weight:700;text-align:center;margin-top:40px;">Your pouch cart is empty! Go grab some bites.</p>';
    subtotalEl.textContent = 'PKR 0';
    return;
  }

  let subtotal = 0;
  itemsEl.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    subtotal += p.price * item.qty;
    return `
      <div class="cart-item">
        <div>
          <div style="font-family:Bungee,sans-serif;font-size:0.95rem;">${p.name}</div>
          <div style="font-size:0.85rem;font-weight:700;">PKR ${p.price} &times; ${item.qty}</div>
          <button onclick="removeItem('${p.id}')" style="margin-top:4px;font-size:0.75rem;font-weight:800;background:none;border:none;color:#F52C91;cursor:pointer;text-decoration:underline;">Remove</button>
        </div>
        <div class="qty-ctrl">
          <button class="qty-btn" onclick="updateQty('${p.id}', -1)">-</button>
          <span style="font-weight:900;min-width:20px;text-align:center;">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${p.id}', 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
  subtotalEl.textContent = `PKR ${subtotal}`;
}

document.addEventListener('DOMContentLoaded', renderCart);
