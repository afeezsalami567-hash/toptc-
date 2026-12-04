// Shared helpers: icons, photos, dialogs, scroll reveals and toast messages.
import { icons } from "./icons.js";

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export const esc = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);

/** Format an amount in Naira, e.g. 12500 -> "₦12,500". */
export const money = (amount) =>
  "₦" +
  amount.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });

/** Pexels CDN url for a photo id, cropped to the given size. */
export const px = (id, w = 720, h = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

const SVG = (inner) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

export const icon = (name) => `<i class="ic">${SVG(icons[name] ?? "")}</i>`;

export const stars = (value = 5) =>
  `<span class="stars" role="img" aria-label="${value} out of 5 stars">${icon("star").repeat(5)}</span>`;

/** Replace every <i data-icon="name"> placeholder in the document with its SVG. */
export function mountIcons(root = document) {
  $$("i[data-icon]", root).forEach((el) => {
    el.innerHTML = SVG(icons[el.dataset.icon] ?? "");
    el.classList.add("ic");
  });
}

/** Markup for a lazy photo with shimmer placeholder. `pos` is a CSS object-position. */
export function photo(id, { alt = "", w = 720, h = 900, cls = "", pos = "", loading = "lazy" } = {}) {
  return `<span class="photo ${cls}"><img src="${px(id, w, h)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="${loading}" decoding="async" draggable="false"${
    pos ? ` style="object-position:${pos}"` : ""
  }></span>`;
}

export const isLight = (hex) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return r * 0.299 + g * 0.587 + b * 0.114 > 160;
};

/* Photos: fade in when loaded (one capturing listener covers every image, even ones added later). */
export function initPhotos() {
  const done = (img, ok) => {
    img.classList.add(ok ? "is-loaded" : "is-failed");
    const box = img.closest(".photo");
    if (box) box.classList.add("is-ready");
    if (!ok && box) box.classList.add("is-failed");
  };
  document.addEventListener("load", (e) => e.target instanceof HTMLImageElement && done(e.target, true), true);
  document.addEventListener("error", (e) => e.target instanceof HTMLImageElement && done(e.target, false), true);
  $$("img").forEach((img) => img.complete && img.naturalWidth > 0 && done(img, true));
}

/* Scroll reveal */
let revealObserver = null;
function getRevealObserver() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
  }
  return revealObserver;
}

export function observeReveals(root = document) {
  const els = $$(".reveal:not(.is-visible)", root);
  if (typeof IntersectionObserver === "undefined") {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = getRevealObserver();
  els.forEach((el) => io.observe(el));
}

/** Safety net: if nobody scrolls within a few seconds (screenshots, embeds), show everything. */
export function armRevealFallback() {
  const events = ["wheel", "touchstart", "scroll", "keydown", "pointerdown", "mousemove"];
  let timer = 0;
  const stop = () => {
    window.clearTimeout(timer);
    events.forEach((e) => window.removeEventListener(e, stop));
  };
  events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
  timer = window.setTimeout(() => {
    $$(".reveal:not(.is-visible)").forEach((el) => el.classList.add("is-visible"));
    stop();
  }, 4500);
}

export function whenInView(el, threshold, callback) {
  if (!el || typeof IntersectionObserver === "undefined") return callback();
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        callback();
        io.disconnect();
      }
    },
    { threshold }
  );
  io.observe(el);
}

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Dialogs (cart drawer, quick view): focus trap, Escape, backdrop click, scroll lock */
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';
const openDialogs = [];
const focusable = (panel) => $$(FOCUSABLE, panel).filter((el) => el.offsetParent !== null || el === document.activeElement);

export function openDialog(overlay) {
  if (!overlay.hidden) return;
  const panel = overlay.querySelector('[role="dialog"]');
  openDialogs.push({ overlay, panel, previous: document.activeElement });
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
  window.setTimeout(() => {
    const target = overlay.querySelector("[data-autofocus]") || focusable(panel)[0];
    target?.focus();
  }, 40);
}

export function closeDialog(overlay) {
  const index = openDialogs.findIndex((d) => d.overlay === overlay);
  overlay.hidden = true;
  if (index === -1) return;
  const [state] = openDialogs.splice(index, 1);
  if (!openDialogs.length) document.body.style.overflow = "";
  state.previous?.focus?.({ preventScroll: true });
}

export function initDialogs() {
  document.addEventListener("keydown", (e) => {
    const current = openDialogs[openDialogs.length - 1];
    if (!current) return;
    if (e.key === "Escape") {
      e.preventDefault();
      current.overlay.dispatchEvent(new CustomEvent("dialog:close"));
      return;
    }
    if (e.key !== "Tab") return;
    const items = focusable(current.panel);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  document.addEventListener("mousedown", (e) => {
    const current = openDialogs[openDialogs.length - 1];
    if (current && e.target === current.overlay) current.overlay.dispatchEvent(new CustomEvent("dialog:close"));
  });
}

/* Toast */
let toastTimer = 0;
export function notify(message, action) {
  const wrap = $("#toast-wrap");
  if (!wrap) return;
  window.clearTimeout(toastTimer);
  wrap.innerHTML = `
    <div class="toast">
      ${icon("done")}
      <span>${esc(message)}</span>
      ${action ? `<button class="toast__action" type="button">${esc(action.label)}</button>` : ""}
      <button class="toast__close" type="button" aria-label="Dismiss notification">${icon("x")}</button>
    </div>`;
  const close = () => (wrap.innerHTML = "");
  $(".toast__close", wrap).addEventListener("click", close);
  if (action) $(".toast__action", wrap).addEventListener("click", () => (action.onClick(), close()));
  toastTimer = window.setTimeout(close, 3800);
}

export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall back to the legacy path below */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}
