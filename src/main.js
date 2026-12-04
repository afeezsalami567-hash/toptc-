// Page behaviours: navigation, hero, rendered lists, counters, FAQ, store status, signup.
import { categoryTiles, countByCategory, faqs, lookbookRow1, lookbookRow2, miniQuotes, testimonials } from "./data.js";
import {
  $, $$, armRevealFallback, copyText, esc, icon, initDialogs, initPhotos, mountIcons, notify, observeReveals, photo,
  px, reducedMotion, stars, whenInView,
} from "./ui.js";
import { initShop } from "./shop.js";

const CLOSES_AT = 19; // store closing time (7 pm) in Lagos time — matches the Google listing

boot();

function boot() {
  document.documentElement.classList.add("js");
  mountIcons();
  initPhotos();
  initDialogs();
  renderTiles();
  renderQuotes();
  renderLookbook();
  renderReviews();
  renderFaq();
  initShop();
  observeReveals();
  armRevealFallback();
  initAnnouncements();
  initNav();
  initHero();
  initCounters();
  initRatingBars();
  initLocation();
  initSignup();
  initMisc();
}

/* ------------------------------------------------------------------ */
/*  Rendered lists                                                      */
/* ------------------------------------------------------------------ */
function renderTiles() {
  $("#tiles").innerHTML = categoryTiles
    .map(
      (t, i) => `
    <div class="reveal reveal--scale tile-wrap ${t.span}" style="--delay:${(i % 4) * 80}ms">
      <button class="tile" type="button" data-shop="${t.filter}" aria-label="Shop ${esc(t.title)}">
        ${photo(t.img, { w: 800, h: 1000, pos: t.pos })}
        <span class="tile__body">
          <span class="tile__count">${countByCategory(t.filter)} styles</span>
          <span class="tile__title">${esc(t.title)}</span>
          <span class="tile__blurb">${esc(t.blurb)}</span>
        </span>
        <span class="tile__arrow" aria-hidden="true">${icon("arrow-up-right")}</span>
      </button>
    </div>`
    )
    .join("");
}

function renderQuotes() {
  const group = `<ul>${miniQuotes.map((q) => `<li>${stars(5)}<q>${esc(q.q)}</q><cite>— ${esc(q.n)}</cite></li>`).join("")}</ul>`;
  $("#quote-track").innerHTML = group + group;
}

function lookRow(items) {
  const group = (hidden) =>
    `<ul${hidden ? ' aria-hidden="true"' : ""}>${items
      .map((l) => `<li class="look">${photo(l.img, { alt: hidden ? "" : l.alt, w: 480, h: 700, cls: "photo--dark pos-top" })}<span class="look__tag">${esc(l.tag)}</span></li>`)
      .join("")}</ul>`;
  return group(false) + group(true);
}

function renderLookbook() {
  $("#look-a").innerHTML = lookRow(lookbookRow1);
  $("#look-b").innerHTML = lookRow(lookbookRow2);
}

function renderReviews() {
  $("#reviews-list").innerHTML = testimonials
    .map(
      (t, i) => `
    <li class="reveal" style="--delay:${(i % 3) * 100}ms">
      <article class="review">
        <span class="review__quote" aria-hidden="true">${icon("quote")}</span>
        ${stars(5)}
        <blockquote>“${esc(t.quote)}”</blockquote>
        <div class="review__product">
          <img src="${px(t.productImg, 120, 150)}" alt="" width="120" height="150" loading="lazy" />
          <p>Purchased<strong>${esc(t.product)}</strong></p>
        </div>
        <p class="review__author">
          <img src="${px(t.img, 120, 150)}" alt="" width="120" height="150" loading="lazy" />
          <span><strong>${esc(t.name)}</strong>${esc(t.location)}</span>
        </p>
      </article>
    </li>`
    )
    .join("");
}

function renderFaq() {
  const list = $("#faq-list");
  list.innerHTML = faqs
    .map(
      (f, i) => `
    <li class="faq-item">
      <h3><button class="faq-q" type="button" id="faq-btn-${i}" aria-expanded="${i === 0}" aria-controls="faq-panel-${i}"><span>${esc(f.q)}</span>${icon("plus")}</button></h3>
      <div class="faq-a${i === 0 ? " is-open" : ""}" id="faq-panel-${i}" role="region" aria-labelledby="faq-btn-${i}"><div><p>${f.a}</p></div></div>
    </li>`
    )
    .join("");
  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-q");
    if (!btn) return;
    const wasOpen = btn.getAttribute("aria-expanded") === "true";
    $$(".faq-q", list).forEach((b) => {
      b.setAttribute("aria-expanded", "false");
      document.getElementById(b.getAttribute("aria-controls"))?.classList.remove("is-open");
    });
    if (!wasOpen) {
      btn.setAttribute("aria-expanded", "true");
      document.getElementById(btn.getAttribute("aria-controls"))?.classList.add("is-open");
    }
  });
}

/* ------------------------------------------------------------------ */
/*  Announcement bar + navbar                                           */
/* ------------------------------------------------------------------ */
const messages = [
  { icon: "truck", text: "Free delivery on orders over ₦50,000" },
  { icon: "store", text: "In-store shopping · Pick-up · Delivery — Ifako-Ijaiye, Lagos", link: { href: "#location", label: "Visit us" } },
  { icon: "rotate", text: "30-day returns and exchanges" },
];

function initAnnouncements() {
  const bar = $("#announce");
  const text = $("#announce-text");
  let i = 0;
  const render = () => {
    const m = messages[i];
    text.innerHTML = `${icon(m.icon)}<span>${esc(m.text)}${m.link ? ` <a href="${m.link.href}">${esc(m.link.label)} ${icon("arrow-right")}</a>` : ""}</span>`;
    text.classList.remove("swap");
    void text.offsetWidth;
    text.classList.add("swap");
  };
  const timer = window.setInterval(() => {
    i = (i + 1) % messages.length;
    render();
  }, 4200);
  $("#announce-close").addEventListener("click", () => {
    window.clearInterval(timer);
    bar.remove();
  });
}

function initNav() {
  const nav = $("#nav");
  const progress = $("#nav-progress");
  const burger = $("#menu-toggle");
  const menu = $("#mobile-menu");
  const links = $$(".nav__links a");
  const sections = links.map((a) => a.getAttribute("href").slice(1));
  let raf = 0;

  const update = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const y = window.scrollY;
      nav.classList.toggle("is-scrolled", y > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      links.forEach((a) => {
        if (a.getAttribute("href") === `#${current}`) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  const setMenu = (open) => {
    menu.hidden = !open;
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      setMenu(false);
      burger.focus();
    }
  });
  window.matchMedia("(min-width: 64rem)").addEventListener("change", (e) => e.matches && setMenu(false));
}

/* ------------------------------------------------------------------ */
/*  Hero parallax                                                       */
/* ------------------------------------------------------------------ */
function initHero() {
  const hero = $("#top");
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
}

/* ------------------------------------------------------------------ */
/*  Counters + rating bars                                              */
/* ------------------------------------------------------------------ */
function initCounters() {
  $$(".count-up").forEach((el) => {
    const to = Number(el.dataset.to);
    const decimals = Number(el.dataset.decimals || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    whenInView(el, 0.5, () => {
      if (reducedMotion()) return;
      const start = performance.now();
      const duration = 1800;
      const frame = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = prefix + (to * eased).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
        if (t < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  });
}

function initRatingBars() {
  const summary = $("#rating-summary");
  whenInView(summary, 0.3, () => {
    $$(".bar__fill", summary).forEach((bar, i) => {
      bar.style.transitionDelay = `${i * 90}ms`;
      bar.style.setProperty("--w", `${bar.dataset.pct}%`);
    });
    summary.classList.add("is-in");
  });
}

/* ------------------------------------------------------------------ */
/*  Store status + plus code                                            */
/* ------------------------------------------------------------------ */
function lagosHour() {
  try {
    return Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Africa/Lagos" }).format(new Date()));
  } catch {
    return null;
  }
}

function initLocation() {
  const status = $("#store-status");
  const text = $("#store-status-text");
  const footer = $("#footer-hours");
  const update = () => {
    const hour = lagosHour();
    const closed = hour !== null && hour >= CLOSES_AT;
    status.dataset.state = closed ? "closed" : "open";
    text.textContent = closed ? "Closed now" : "Closes 7 pm";
    footer.textContent = closed ? "Closed now" : "Closes 7 pm";
  };
  update();
  window.setInterval(update, 60000);
  $("#copy-plus").addEventListener("click", async () => {
    await copyText("J8RP+J8 Lagos");
    notify("Plus code copied: J8RP+J8 Lagos");
  });
}

/* ------------------------------------------------------------------ */
/*  Newsletter signup (front-end demo)                                  */
/* ------------------------------------------------------------------ */
function initSignup() {
  const form = $("#signup");
  const input = $("#email");
  const error = $("#email-error");
  const done = $("#signup-done");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    error.hidden = valid;
    input.setAttribute("aria-invalid", String(!valid));
    if (!valid) return input.focus();
    form.hidden = true;
    done.hidden = false;
  });
  input.addEventListener("input", () => {
    if (error.hidden) return;
    error.hidden = true;
    input.removeAttribute("aria-invalid");
  });
  $("#copy-code").addEventListener("click", async () => {
    await copyText("TOPTC10");
    const label = $("#copy-code-label");
    label.innerHTML = `${icon("check")}Copied`;
    window.setTimeout(() => (label.innerHTML = `${icon("copy")}Copy`), 1800);
  });
}

function initMisc() {
  $("#year").textContent = new Date().getFullYear();
  $("#to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
