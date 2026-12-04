// Shop: product grid, quick view, wishlist, cart drawer, trio builder and bundles.
import { bundles, capProducts, categoryFilters, countByCategory, defaultSize, products, TRIO_DISCOUNT } from "./data.js";
import { $, $$, closeDialog, esc, icon, isLight, money, notify, openDialog, photo, px, stars } from "./ui.js";
import * as bag from "./store.js";

const PAGE = 12;
const shop = { filter: "all", sort: "featured", expanded: false };
const grid = $("#products");
const badgeLabel = { best: "Best seller", new: "New", trending: "Trending", sale: "Sale" };

/* ------------------------------------------------------------------ */
/*  Product grid                                                        */
/* ------------------------------------------------------------------ */
function visibleProducts() {
  const list = shop.filter === "all" ? [...products] : products.filter((p) => p.category === shop.filter);
  if (shop.sort === "low") list.sort((a, b) => a.price - b.price);
  else if (shop.sort === "high") list.sort((a, b) => b.price - a.price);
  else if (shop.sort === "rated") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  return list;
}

let justAdded = null;
let addedTimer = 0;

function productCard(p, i) {
  const wished = bag.isWished(p.id);
  const added = justAdded === p.id;
  const badge = p.badge
    ? `<span class="badge badge--${p.badge}">${p.badge === "sale" && p.compareAt ? `−${Math.round((1 - p.price / p.compareAt) * 100)}%` : badgeLabel[p.badge]}</span>`
    : "";
  return `
    <article class="product" style="--i:${Math.min(i, 11)}">
      <button class="product__media" type="button" data-action="view" data-id="${p.id}" aria-label="Quick view: ${esc(p.name)}">
        ${photo(p.img, { alt: `${p.name} — ${p.colors[0].name}`, cls: "photo--main" })}
        ${p.img2 ? photo(p.img2, { alt: "", cls: "photo--alt" }) : ""}
        <span class="product__shade"></span>
        ${badge}
        <span class="quick-peek">${icon("eye")} Quick view</span>
      </button>
      <button class="fab fab--wish" type="button" data-action="wish" data-id="${p.id}" aria-pressed="${wished}" aria-label="${wished ? "Remove" : "Save"} ${esc(p.name)} ${wished ? "from" : "to"} wishlist">${icon("heart")}</button>
      <button class="fab fab--add${added ? " is-added" : ""}" type="button" data-action="add" data-id="${p.id}" aria-label="Add ${esc(p.name)} to bag">${icon(added ? "check" : "plus")}</button>
      <div class="product__info">
        <div class="product__row">
          <h3 class="product__name">${esc(p.name)}</h3>
          <p class="product__price">${money(p.price)}${p.compareAt ? `<s>${money(p.compareAt)}</s>` : ""}</p>
        </div>
        <div class="product__meta">
          <span class="product__rating">${stars(p.rating)} ${p.rating.toFixed(1)} <span class="product__count">(${p.reviews.toLocaleString("en-US")})</span></span>
          <ul class="swatches" aria-label="Colours: ${esc(p.colors.map((c) => c.name).join(", "))}">${p.colors.slice(0, 4).map((c) => `<li><i style="background:${c.hex}"></i></li>`).join("")}</ul>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  const all = visibleProducts();
  const list = shop.filter === "all" && !shop.expanded ? all.slice(0, PAGE) : all;
  grid.innerHTML = list.map(productCard).join("");
  const more = $("#shop-more");
  more.hidden = !(shop.filter === "all" && !shop.expanded && all.length > PAGE);
  $("#show-all").innerHTML = `Show all ${all.length} styles ${icon("arrow-right")}`;
  $("#shop-more-note").textContent = `Showing ${PAGE} of ${all.length} · free delivery over ${money(bag.FREE_DELIVERY)}`;
  $("#shop-status").textContent = `Showing ${list.length} of ${all.length} styles`;
}

function renderFilters() {
  $("#filters").innerHTML = categoryFilters
    .map((f) => `<button class="chip" type="button" data-filter="${f.id}" aria-pressed="${shop.filter === f.id}">${esc(f.label)}<small>${countByCategory(f.id)}</small></button>`)
    .join("");
}

function refreshAddButtons() {
  $$(".fab--add", grid).forEach((btn) => {
    const on = btn.dataset.id === justAdded;
    btn.classList.toggle("is-added", on);
    btn.innerHTML = icon(on ? "check" : "plus");
  });
}

function quickAdd(p) {
  const size = defaultSize(p);
  const color = p.colors[0].name;
  bag.addToBag({ key: `${p.id}|${color}|${size}`, name: p.name, variant: `${color} · ${size}`, price: p.price, image: px(p.img, 160, 200) });
  justAdded = p.id;
  refreshAddButtons();
  window.clearTimeout(addedTimer);
  addedTimer = window.setTimeout(() => {
    justAdded = null;
    refreshAddButtons();
  }, 1700);
}

function syncWishButtons(id, wished) {
  const name = products.find((p) => p.id === id)?.name ?? "";
  $$(`[data-action="wish"][data-id="${id}"]`).forEach((btn) => {
    btn.setAttribute("aria-pressed", String(wished));
    btn.setAttribute("aria-label", `${wished ? "Remove" : "Save"} ${name} ${wished ? "from" : "to"} wishlist`);
    btn.innerHTML = icon("heart");
  });
  const qvButton = $("#quickview-panel [data-qv='wish']");
  if (qvButton && qv?.p.id === id) {
    qvButton.setAttribute("aria-pressed", String(wished));
    qvButton.setAttribute("aria-label", wished ? "Remove from wishlist" : "Save to wishlist");
    qvButton.innerHTML = icon("heart");
  }
}

export function goToShop(filter) {
  if (filter) shop.filter = filter;
  shop.expanded = false;
  renderFilters();
  renderProducts();
  window.setTimeout(() => $("#shop").scrollIntoView({ behavior: "smooth", block: "start" }), 30);
}

/* ------------------------------------------------------------------ */
/*  Quick view                                                          */
/* ------------------------------------------------------------------ */
let qv = null;
const quickOverlay = $("#quickview");
const quickPanel = $("#quickview-panel");

function quickViewTemplate({ p, color, size, qty, view }) {
  const wished = bag.isWished(p.id);
  const thumbs = p.img2
    ? `<div class="qv__thumbs">${[["main", p.img], ["alt", p.img2]].map(([v, id]) => `<button class="qv__thumb${view === v ? " is-on" : ""}" type="button" data-qv="view" data-view="${v}" aria-label="${v === "main" ? "Show front view" : "Show alternate view"}" aria-pressed="${view === v}">${photo(id, { w: 120, h: 160 })}</button>`).join("")}</div>`
    : "";
  return `
    <button class="icon-btn modal__close" type="button" data-qv="close" aria-label="Close quick view" data-autofocus>${icon("x")}</button>
    <div class="qv__gallery">
      ${photo(p.img, { alt: p.name, w: 900, h: 1100, loading: "eager" })}
      ${p.img2 ? photo(p.img2, { alt: `${p.name} — alternate view`, w: 900, h: 1100, cls: view === "alt" ? "photo--alt is-on" : "photo--alt", loading: "eager" }) : ""}
      ${thumbs}
    </div>
    <div class="qv__body">
      <p class="qv__rating">${stars(p.rating)} ${p.rating.toFixed(1)} · ${p.reviews.toLocaleString("en-US")} reviews</p>
      <h2 id="qv-title">${esc(p.name)}</h2>
      <p class="qv__price">${money(p.price)}${p.compareAt ? `<s>${money(p.compareAt)}</s>` : ""}</p>
      <p class="qv__blurb">${esc(p.blurb)}</p>
      <fieldset class="opt">
        <legend>Colour: <span id="qv-color-name">${esc(color.name)}</span></legend>
        <div class="opt__row" role="radiogroup" aria-label="Colour">
          ${p.colors.map((c) => `<button class="swatch" type="button" role="radio" aria-checked="${c.name === color.name}" aria-label="${esc(c.name)}" data-qv="color" data-color="${esc(c.name)}" style="background:${c.hex};color:${isLight(c.hex) ? "#0b0b0d" : "#fff"}">${c.name === color.name ? icon("check") : ""}</button>`).join("")}
        </div>
      </fieldset>
      <fieldset class="opt">
        <legend>Size: <span id="qv-size-name">${esc(size)}</span></legend>
        <div class="opt__row" role="radiogroup" aria-label="Size">
          ${p.sizes.map((s) => `<button class="size" type="button" role="radio" aria-checked="${s === size}" data-qv="size" data-size="${s}">${s}</button>`).join("")}
        </div>
      </fieldset>
      <div class="qv__buy">
        <div class="qty qty--lg">
          <button type="button" data-qv="minus" aria-label="Decrease quantity">${icon("minus")}</button>
          <output id="qv-qty" aria-live="polite">${qty}</output>
          <button type="button" data-qv="plus" aria-label="Increase quantity">${icon("plus")}</button>
        </div>
        <button class="btn btn--primary btn--lg" type="button" data-qv="add" id="qv-add">Add to bag · ${money(p.price * qty)}</button>
        <button class="wish-btn" type="button" data-qv="wish" aria-pressed="${wished}" aria-label="${wished ? "Remove from wishlist" : "Save to wishlist"}">${icon("heart")}</button>
      </div>
      <ul class="qv__details">${p.details.map((d) => `<li>${icon("check")}${esc(d)}</li>`).join("")}</ul>
      <ul class="qv__perks">
        <li>${icon("truck")}Free delivery over ${money(bag.FREE_DELIVERY)}</li>
        <li>${icon("rotate")}30-day returns</li>
        <li>${icon("store")}In-store pick-up</li>
      </ul>
    </div>`;
}

function openQuickView(p) {
  qv = { p, color: p.colors[0], size: defaultSize(p), qty: 1, view: "main" };
  quickPanel.innerHTML = quickViewTemplate(qv);
  openDialog(quickOverlay);
}

function closeQuick() {
  if (quickOverlay.hidden) return;
  closeDialog(quickOverlay);
  qv = null;
  quickPanel.innerHTML = "";
}

const syncColors = () => {
  $$(".swatch", quickPanel).forEach((b) => {
    const on = b.dataset.color === qv.color.name;
    b.setAttribute("aria-checked", String(on));
    b.innerHTML = on ? icon("check") : "";
  });
  $("#qv-color-name").textContent = qv.color.name;
};
const syncSizes = () => {
  $$(".size", quickPanel).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.size === qv.size)));
  $("#qv-size-name").textContent = qv.size;
};
const syncQty = () => {
  $("#qv-qty").textContent = qv.qty;
  $("#qv-add").textContent = `Add to bag · ${money(qv.p.price * qv.qty)}`;
};
const syncView = () => {
  $$(".qv__thumb", quickPanel).forEach((b) => {
    const on = b.dataset.view === qv.view;
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", String(on));
  });
  const alt = $(".photo--alt", quickPanel);
  if (alt) alt.classList.toggle("is-on", qv.view === "alt");
};

quickOverlay.addEventListener("dialog:close", closeQuick);
quickPanel.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-qv]");
  if (!btn || !qv) return;
  const { p, color, size, qty } = qv;
  switch (btn.dataset.qv) {
    case "close":
      return closeQuick();
    case "color":
      qv.color = p.colors.find((c) => c.name === btn.dataset.color) ?? color;
      return syncColors();
    case "size":
      qv.size = btn.dataset.size;
      return syncSizes();
    case "minus":
      qv.qty = Math.max(1, qty - 1);
      return syncQty();
    case "plus":
      qv.qty = Math.min(10, qty + 1);
      return syncQty();
    case "view":
      qv.view = btn.dataset.view;
      return syncView();
    case "wish":
      return syncWishButtons(p.id, bag.toggleWish(p.id));
    case "add":
      bag.addToBag(
        { key: `${p.id}|${color.name}|${size}`, name: p.name, variant: `${color.name} · ${size}`, price: p.price, image: px(p.img, 160, 200) },
        { qty }
      );
      return closeQuick();
  }
});

/* ------------------------------------------------------------------ */
/*  Cart drawer                                                         */
/* ------------------------------------------------------------------ */
const cartOverlay = $("#cart");
const cartBody = $("#cart-body");
let cartStage = "cart";
let lastCount = 0;

const cartEmpty = `
  <div class="drawer-state">
    <span class="drawer-state__icon">${icon("bag")}</span>
    <h3>Your bag is empty</h3>
    <p>Your next favourite fit is waiting. Start with a bestseller?</p>
    <div class="drawer-state__actions">
      <button class="btn btn--primary" type="button" data-shop="caps">Shop caps</button>
      <button class="btn btn--outline" type="button" data-shop="all">Shop everything</button>
    </div>
  </div>`;

const cartDone = `
  <div class="drawer-state">
    <span class="drawer-state__icon drawer-state__icon--done">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="check-draw" d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    </span>
    <h3>You're all set!</h3>
    <p>This is a demo checkout, so no payment has been taken.</p>
    <button class="btn btn--dark btn--lg" type="button" id="cart-done-close">Keep shopping</button>
  </div>`;

function renderCart() {
  const items = bag.state.bag;
  const count = bag.bagCount();
  const subtotal = bag.bagSubtotal();
  const badge = $("#cart-count");
  badge.textContent = count;
  badge.hidden = count === 0;
  if (count !== lastCount && count > 0) {
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
  }
  lastCount = count;
  $("#cart-open").setAttribute("aria-label", `Open shopping bag, ${count} ${count === 1 ? "item" : "items"}`);
  $("#drawer-count").textContent = count;
  if (cartStage !== "cart") return;

  if (!items.length) {
    cartBody.innerHTML = cartEmpty;
    $("#cart-foot").hidden = true;
    return;
  }
  const left = Math.max(0, bag.FREE_DELIVERY - subtotal);
  const pct = Math.min(100, (subtotal / bag.FREE_DELIVERY) * 100);
  cartBody.innerHTML = `
    <div class="ship-meter">
      <p>${icon(left > 0 ? "truck" : "gift")}${left > 0 ? `You're <strong>&nbsp;${money(left)}</strong>&nbsp;away from free delivery` : `You've unlocked <strong>&nbsp;free delivery</strong>`}</p>
      <div class="meter" role="progressbar" aria-label="Progress to free delivery" aria-valuemin="0" aria-valuemax="${bag.FREE_DELIVERY}" aria-valuenow="${Math.min(subtotal, bag.FREE_DELIVERY)}"><span style="width:${pct}%"></span></div>
    </div>
    <ul class="cart-list">
      ${items.map((i) => `
        <li class="cart-item">
          <img src="${i.image}" alt="" width="80" height="100" />
          <div class="cart-item__body">
            <div class="cart-item__top">
              <div><p class="cart-item__name">${esc(i.name)}</p><p class="cart-item__variant">${esc(i.variant)}</p></div>
              <p class="cart-item__price">${money(i.price * i.qty)}</p>
            </div>
            <div class="cart-item__controls">
              <div class="qty">
                <button type="button" data-cart="minus" data-key="${esc(i.key)}" aria-label="Decrease quantity of ${esc(i.name)}">${icon("minus")}</button>
                <output>${i.qty}</output>
                <button type="button" data-cart="plus" data-key="${esc(i.key)}" aria-label="Increase quantity of ${esc(i.name)}">${icon("plus")}</button>
              </div>
              <button class="remove-btn" type="button" data-cart="remove" data-key="${esc(i.key)}" aria-label="Remove ${esc(i.name)} from bag">${icon("trash")}</button>
            </div>
          </div>
        </li>`).join("")}
    </ul>`;
  $("#cart-foot").hidden = false;
  $("#cart-subtotal").textContent = money(subtotal);
}

function openCart() {
  if (cartStage === "done") {
    cartStage = "cart";
    renderCart();
  }
  openDialog(cartOverlay);
}

function closeCart() {
  if (cartOverlay.hidden) return;
  closeDialog(cartOverlay);
  window.setTimeout(() => {
    if (cartOverlay.hidden && cartStage === "done") {
      cartStage = "cart";
      renderCart();
    }
  }, 300);
}

$("#cart-open").addEventListener("click", openCart);
document.addEventListener("toptc:open-bag", openCart);
$("#cart-close").addEventListener("click", closeCart);
$("#cart-continue").addEventListener("click", closeCart);
$("#cart-location").addEventListener("click", closeCart);
cartOverlay.addEventListener("dialog:close", closeCart);

cartBody.addEventListener("click", (e) => {
  if (e.target.closest("#cart-done-close")) return closeCart();
  const btn = e.target.closest("[data-cart]");
  if (!btn) return;
  const { cart: action, key } = btn.dataset;
  const item = bag.state.bag.find((i) => i.key === key);
  if (!item) return;
  if (action === "minus") bag.setQty(key, item.qty - 1);
  else if (action === "plus") bag.setQty(key, item.qty + 1);
  else bag.removeItem(key);
  // keep keyboard focus inside the drawer after the re-render
  const still = bag.state.bag.find((i) => i.key === key);
  const target = still
    ? cartBody.querySelector(`[data-cart="${action}"][data-key="${CSS.escape(key)}"]`)
    : cartBody.querySelector("[data-cart='plus'], [data-cart='remove']");
  (target ?? $("#cart-close")).focus({ preventScroll: true });
});

$("#checkout").addEventListener("click", () => {
  if (cartStage !== "cart") return;
  cartStage = "processing";
  const btn = $("#checkout");
  btn.disabled = true;
  btn.innerHTML = `${icon("loader")} Processing…`;
  window.setTimeout(() => {
    cartStage = "done";
    btn.disabled = false;
    btn.innerHTML = `Go to checkout ${icon("arrow-right")}`;
    bag.clearBag();
    cartBody.innerHTML = cartDone;
    $("#cart-foot").hidden = true;
  }, 1400);
});

/* ------------------------------------------------------------------ */
/*  Trio builder                                                        */
/* ------------------------------------------------------------------ */
let picked = [];

function renderTrioGrid() {
  $("#trio-grid").innerHTML = capProducts
    .map(
      (p) => `
    <li>
      <button class="trio-card" type="button" data-cap="${p.id}" aria-pressed="false" aria-label="Select ${esc(p.name)}, ${money(p.price)}">
        <span class="trio-card__media">${photo(p.img, { w: 400, h: 500, cls: "photo--dark" })}<span class="trio-card__mark">${icon("plus")}</span></span>
        <span class="trio-card__text"><strong>${esc(p.name)}</strong><small>${money(p.price)}</small></span>
      </button>
    </li>`
    )
    .join("");
  updateTrio();
}

function updateTrio() {
  $$("#trio-grid .trio-card").forEach((btn) => {
    const on = picked.includes(btn.dataset.cap);
    btn.setAttribute("aria-pressed", String(on));
    const name = capProducts.find((p) => p.id === btn.dataset.cap)?.name ?? "";
    btn.setAttribute("aria-label", `${on ? "Remove" : "Select"} ${name}, ${money(capProducts.find((p) => p.id === btn.dataset.cap)?.price ?? 0)}`);
    const mark = $(".trio-card__mark", btn);
    if (mark) mark.innerHTML = icon(on ? "check" : "plus");
  });
  const selected = picked.map((id) => capProducts.find((p) => p.id === id)).filter(Boolean);
  $("#trio-slots").innerHTML = [0, 1, 2]
    .map((i) => (selected[i] ? `<span class="trio__slot is-filled"><img src="${px(selected[i].img, 120, 150)}" alt="${esc(selected[i].name)}" /></span>` : `<span class="trio__slot">${i + 1}</span>`))
    .join("");
  const full = selected.length === 3;
  const subtotal = selected.reduce((n, p) => n + p.price, 0);
  const total = subtotal * (1 - TRIO_DISCOUNT);
  $("#trio-price").innerHTML = full
    ? `<p class="trio__was"><s>${money(subtotal)}</s><span class="trio__save">Save ${money(subtotal - total)}</span></p><p class="trio__total">${money(total)}</p>`
    : `<p class="trio__hint">Pick <strong>${3 - selected.length}</strong> more ${3 - selected.length === 1 ? "cap" : "caps"} to unlock 20% off</p>`;
  $("#trio-count").textContent = selected.length;
  $("#trio-add").disabled = !full;
}

$("#trio-grid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cap]");
  if (!btn) return;
  const id = btn.dataset.cap;
  if (picked.includes(id)) picked = picked.filter((x) => x !== id);
  else if (picked.length >= 3) return notify("Your trio is full — tap a cap to swap it out");
  else picked = [...picked, id];
  updateTrio();
});

$("#trio-add").addEventListener("click", () => {
  const selected = picked.map((id) => capProducts.find((p) => p.id === id)).filter(Boolean);
  if (selected.length !== 3) return;
  selected.forEach((p) =>
    bag.addToBag(
      { key: `trio|${p.id}`, name: p.name, variant: `${p.colors[0].name} · Cap Trio −20%`, price: p.price * (1 - TRIO_DISCOUNT), image: px(p.img, 160, 200) },
      { silent: true }
    )
  );
  const subtotal = selected.reduce((n, p) => n + p.price, 0);
  notify(`Cap Trio added — you saved ${money(subtotal * TRIO_DISCOUNT)}`, { label: "View bag", onClick: openCart });
  picked = [];
  updateTrio();
});

/* ------------------------------------------------------------------ */
/*  Bundles                                                             */
/* ------------------------------------------------------------------ */
function renderBundles() {
  $("#bundles").innerHTML = bundles
    .map((b, i) => {
      const cta = b.link
        ? `<a class="btn btn--dark btn--lg bundle__cta" href="${b.link}">${esc(b.cta)} ${icon("arrow-right")}</a>`
        : `<button class="btn ${b.featured ? "btn--primary" : "btn--dark"} btn--lg bundle__cta" type="button" data-add-bundle="${b.id}">${esc(b.cta)} ${icon("arrow-right")}</button>`;
      return `
      <li class="reveal bundle-wrap${b.featured ? " bundle-wrap--featured" : ""}" style="--delay:${i * 120}ms">
        <article class="bundle${b.featured ? " bundle--featured" : ""}">
          ${b.featured ? `<span class="bundle__flag">${icon("flame")}Most popular</span>` : ""}
          <div class="bundle__media">
            ${photo(b.img, { alt: `${b.name} bundle preview`, w: 800, h: 1000, pos: b.pos })}
            <span class="bundle__save">Save ${money(b.compareAt - b.price)}</span>
          </div>
          <div class="bundle__body">
            <h3>${esc(b.name)}</h3>
            <p class="bundle__tag">${esc(b.tagline)}</p>
            <p class="bundle__price"><strong>${money(b.price)}</strong><s>${money(b.compareAt)}</s></p>
            <ul class="ticks">${b.items.map((item) => `<li>${icon("check")}${esc(item)}</li>`).join("")}</ul>
            ${cta}
          </div>
        </article>
      </li>`;
    })
    .join("");
}

$("#bundles").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add-bundle]");
  if (!btn) return;
  const b = bundles.find((x) => x.id === btn.dataset.addBundle);
  if (!b) return;
  bag.addToBag({ key: b.id, name: b.name, variant: "Bundle · we'll confirm your sizes", price: b.price, image: px(b.img, 160, 200) });
});

/* ------------------------------------------------------------------ */
/*  Wiring                                                              */
/* ------------------------------------------------------------------ */
grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const p = products.find((x) => x.id === btn.dataset.id);
  if (!p) return;
  if (btn.dataset.action === "view") openQuickView(p);
  else if (btn.dataset.action === "add") quickAdd(p);
  else if (btn.dataset.action === "wish") syncWishButtons(p.id, bag.toggleWish(p.id));
});

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-filter]");
  if (!btn) return;
  shop.filter = btn.dataset.filter;
  shop.expanded = false;
  renderFilters();
  renderProducts();
});

$("#sort").addEventListener("change", (e) => {
  shop.sort = e.target.value;
  renderProducts();
});

$("#show-all").addEventListener("click", () => {
  shop.expanded = true;
  renderProducts();
});

// Any element with data-shop="caps|tops|..." jumps to the filtered shop.
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-shop]");
  if (!trigger) return;
  e.preventDefault();
  if (!cartOverlay.hidden) closeCart();
  goToShop(trigger.dataset.shop);
});

export function initShop() {
  renderFilters();
  renderProducts();
  renderBundles();
  renderTrioGrid();
  bag.subscribe(renderCart);
}
