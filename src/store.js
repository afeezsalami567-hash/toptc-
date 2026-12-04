// Bag + wishlist state. Saved in the browser (localStorage) so it survives a refresh.
import { notify } from "./ui.js";

const BAG_KEY = "toptc.bag.v1";
const WISH_KEY = "toptc.wishlist.v1";

export const FREE_DELIVERY = 50000; // free delivery threshold, in Naira
export const MAX_QTY = 20;

function load(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

const validItem = (item) =>
  item &&
  typeof item.key === "string" &&
  typeof item.name === "string" &&
  typeof item.price === "number" &&
  typeof item.qty === "number" &&
  item.qty > 0;

export const state = {
  bag: load(BAG_KEY).filter(validItem),
  wishlist: load(WISH_KEY).filter((id) => typeof id === "string"),
};

const listeners = new Set();

function commit() {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(state.bag));
    localStorage.setItem(WISH_KEY, JSON.stringify(state.wishlist));
  } catch {
    /* storage unavailable (private mode) — keep working in memory */
  }
  listeners.forEach((fn) => fn());
}

/** Subscribe to bag/wishlist changes. The callback also runs immediately with the current state. */
export function subscribe(fn) {
  listeners.add(fn);
  fn();
  return () => listeners.delete(fn);
}

export const bagCount = () => state.bag.reduce((n, item) => n + item.qty, 0);
export const bagSubtotal = () => state.bag.reduce((n, item) => n + item.qty * item.price, 0);
export const isWished = (id) => state.wishlist.includes(id);

export function addToBag(item, { qty = 1, silent = false } = {}) {
  const existing = state.bag.find((i) => i.key === item.key);
  if (existing) existing.qty = Math.min(existing.qty + qty, MAX_QTY);
  else state.bag.push({ ...item, qty });
  commit();
  if (!silent) {
    notify(`${item.name} added to your bag`, {
      label: "View bag",
      onClick: () => document.dispatchEvent(new CustomEvent("toptc:open-bag")),
    });
  }
}

export function setQty(key, qty) {
  if (qty <= 0) return removeItem(key);
  const item = state.bag.find((i) => i.key === key);
  if (!item) return;
  item.qty = Math.min(qty, MAX_QTY);
  commit();
}

export function removeItem(key) {
  state.bag = state.bag.filter((i) => i.key !== key);
  commit();
  notify("Removed from your bag");
}

export function clearBag() {
  state.bag = [];
  commit();
}

/** Toggle a product on the wishlist. Returns true when it is now saved. */
export function toggleWish(id) {
  const has = state.wishlist.includes(id);
  state.wishlist = has ? state.wishlist.filter((x) => x !== id) : [...state.wishlist, id];
  commit();
  notify(has ? "Removed from your wishlist" : "Saved to your wishlist");
  return !has;
}
