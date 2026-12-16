import { products } from "./data.js";
import { route, start } from "./router.js";
import * as cart from "./cart.js";

const app = document.getElementById("app");
const money = (n) => "₹" + n.toLocaleString("en-IN");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const card = (p) => `
  <article class="card">
    <a href="#/product/${p.id}"><img src="${p.img}" alt="${esc(p.name)}" width="400" height="300" loading="lazy"></a>
    <div class="body">
      <h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
      <p class="muted">${esc(p.category)}</p>
      <div class="row"><strong>${money(p.price)}</strong>
      <button class="btn" data-add="${p.id}">Add to cart</button></div>
    </div>
  </article>`;

route(/^\/$/, () => {
  const cats = ["All", ...new Set(products.map((p) => p.category))];
  return `<section class="page">
    <h1>All products</h1>
    <div class="tools">
      <input id="q" type="search" placeholder="Search products" aria-label="Search products">
      <select id="cat" aria-label="Filter by category">${cats.map((c) => `<option>${c}</option>`).join("")}</select>
    </div>
    <div id="grid" class="grid">${products.map(card).join("")}</div>
  </section>`;
});

route(/^\/product\/(\d+)$/, (id) => {
  const p = products.find((x) => x.id === +id);
  if (!p) return `<section class="page"><h1>Product not found</h1><a href="#/">Back to the shop</a></section>`;
  return `<section class="page detail">
    <img src="${p.img}" alt="${esc(p.name)}" width="400" height="300">
    <div><a href="#/">&larr; All products</a>
      <h1>${esc(p.name)}</h1><p class="muted">${esc(p.category)}</p>
      <p>${esc(p.desc)}</p><p class="price">${money(p.price)}</p>
      <button class="btn" data-add="${p.id}">Add to cart</button></div>
  </section>`;
});

route(/^\/cart$/, () => {
  const c = cart.getCart();
  const items = Object.entries(c).map(([id, qty]) => ({ p: products.find((x) => x.id === +id), qty })).filter((i) => i.p);
  if (!items.length) return `<section class="page"><h1>Your cart is empty</h1><p><a href="#/">Browse products</a></p></section>`;
  const total = items.reduce((s, i) => s + i.p.price * i.qty, 0);
  return `<section class="page"><h1>Your cart</h1>
    ${items.map((i) => `<div class="line"><span>${esc(i.p.name)} × ${i.qty}</span><span>${money(i.p.price * i.qty)}
      <button class="link" data-remove="${i.p.id}">Remove</button></span></div>`).join("")}
    <div class="line total"><span>Total</span><span>${money(total)}</span></div>
    <button class="btn" data-clear>Clear cart</button></section>`;
});

function render(html) {
  app.innerHTML = html;
  app.focus({ preventScroll: true });
  scrollTo(0, 0);
  const hash = location.hash.slice(1) || "/";
  document.querySelectorAll("[data-link]").forEach((a) =>
    a.classList.toggle("active", (a.dataset.link === "cart") === (hash === "/cart")));
  updateCount();
  const q = document.getElementById("q"), sel = document.getElementById("cat");
  if (q) {
    const filter = () => {
      const t = q.value.trim().toLowerCase();
      const list = products.filter((p) => (sel.value === "All" || p.category === sel.value) && p.name.toLowerCase().includes(t));
      document.getElementById("grid").innerHTML = list.length ? list.map(card).join("") : `<p class="muted">No products match your search.</p>`;
    };
    q.addEventListener("input", filter);
    sel.addEventListener("change", filter);
  }
}

function updateCount() { document.getElementById("count").textContent = cart.count(); }

document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.add) { cart.add(+t.dataset.add); updateCount(); t.textContent = "Added"; setTimeout(() => (t.textContent = "Add to cart"), 900); }
  if (t.dataset.remove) { cart.remove(+t.dataset.remove); dispatchEvent(new HashChangeEvent("hashchange")); }
  if ("clear" in t.dataset) { cart.clear(); dispatchEvent(new HashChangeEvent("hashchange")); }
});

start(render);
