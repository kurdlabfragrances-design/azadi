/* ============================================================
   مطعم ئازادی 2 — language, categories, menu cards
   ============================================================ */
"use strict";

const I18N = {
  ku: {
    dir: "rtl",
    htmlLang: "ku",
    title: "مطعم ئازادی 2 | Digital Menu",
    restaurantName: "مطعم ئازادی 2",
    digitalMenu: "Digital Menu",
    welcomeTitle: "بەخێربێن بۆ خارنکەها ئازادی 2",
    welcomeSubtitle: "Discover our delicious menu",
    thankYou: "Thank you for visiting",
    emptyCategory: "لەم بەشەدا خواردن نییە.",
    skipToMenu: "بڕۆ بۆ مینیۆ",
    loadingMenu: "چاوەڕوان بە...",
    errorLoading: "هەڵەیەک ڕوویدا لە بارکردنی مینیۆ.",
    langLabel: "کوردی",
    scanQr: "سکان بکە بۆ مینیۆ",
  },
  ar: {
    dir: "rtl",
    htmlLang: "ar",
    title: "مطعم أزادي 2 | القائمة الرقمية",
    restaurantName: "مطعم أزادي 2",
    digitalMenu: "القائمة الرقمية",
    welcomeTitle: "أهلاً بكم في مطعم أزادي 2",
    welcomeSubtitle: "اكتشفوا قائمتنا الشهية",
    thankYou: "شكراً لزيارتكم",
    emptyCategory: "لا توجد أطباق في هذا القسم.",
    skipToMenu: "انتقل إلى القائمة",
    loadingMenu: "يرجى الانتظار...",
    errorLoading: "حدث خطأ أثناء تحميل القائمة.",
    langLabel: "عربي",
    scanQr: "امسح لعرض القائمة",
  },
  en: {
    dir: "ltr",
    htmlLang: "en",
    title: "Azadi Restaurant 2 | Digital Menu",
    restaurantName: "Azadi Restaurant 2",
    digitalMenu: "Digital Menu",
    welcomeTitle: "Welcome to Azadi Restaurant 2",
    welcomeSubtitle: "Discover our delicious menu",
    thankYou: "Thank you for visiting",
    emptyCategory: "No dishes in this category yet.",
    skipToMenu: "Go to menu",
    loadingMenu: "Loading menu...",
    errorLoading: "An error occurred while loading the menu.",
    langLabel: "English",
    scanQr: "Scan to view menu",
  },
};

const ICONS = {
  dessert: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2 18.8 15H5.2L12 3.2z"/><path fill="currentColor" d="M4 15.6h16V18H4zM6.2 18.6h11.6l-.7 2.2H6.9l-.7-2.2z"/></svg>`,
  drinks: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8.2 2.4h7.6l-.8 11.2a3.4 3.4 0 0 1-6 0L8.2 2.4z"/><path fill="currentColor" d="M10.4 16.2h3.2V19h2.2v1.6H8.2V19h2.2v-2.8z"/></svg>`,
  rice: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.2 12.2h15.6c-.6 4.2-3.6 7-7.8 7s-7.2-2.8-7.8-7z"/><path fill="currentColor" d="M7.6 11c.6-2.4 2.2-3.8 4.4-3.8 1.4 0 2.6.7 3.2 1.8-.9.1-1.6.8-1.7 1.7-.1.7-.8.9-1.2.4-.8-.8-2-.9-2.8-.2-.5.4-1.1.1-1.2-.5-.2-.8-.5-1.4-.7-1.4z"/></svg>`,
  grills: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.6 19.2 15.4 6.4l1.5 1.4L5.1 20.6 3.6 19.2z"/><circle cx="7.4" cy="16.2" r="1.85" fill="currentColor"/><circle cx="11.1" cy="12.5" r="1.85" fill="currentColor"/><circle cx="14.8" cy="8.8" r="1.85" fill="currentColor"/></svg>`,
  chicken: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.6 3.2c2.6.4 4.2 2.4 4.2 4.6 1.7.7 2.8 2.2 2.8 4 0 1.6-.9 3-2.2 3.6.1 1.5-1 3-2.6 3.6L14.2 21l-2.8-.2-1-2.8c-1.8-.4-3.2-1.9-3.4-3.7L4.6 15.4 3.4 12.8l2.8-1.4c-.1-.5-.2-1-.2-1.5 0-2.4 1.8-4.4 4.2-4.8.5-1.4 1.8-2.4 3.4-1.9z"/></svg>`,
  arabic: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4.6c-4.4 0-7.8 3.2-8 7.6h16c-.2-4.4-3.6-7.6-8-7.6z"/><path fill="currentColor" d="M11.1 2.2h1.8v2.6h-1.8zM3.6 13h16.8v1.8H3.6zM5 15.6h14v1.8H5z"/></svg>`,
  kurdish: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M8 9.2c.3-1.6.8-2.8 1.4-3.6M12 8.6c.4-1.8.8-3 1.5-4M15.2 9.2c.2-1.4.2-2.6.6-3.4"/><path fill="currentColor" d="M4.4 11.2h15.2c-.5 4.8-3.2 7.6-7.6 7.6s-7.1-2.8-7.6-7.6z"/><path fill="currentColor" d="M3.8 11.6h16.4v1.6H3.8z"/></svg>`,
};

const DEFAULT_LANG = "ku";
const state = {
  lang: DEFAULT_LANG,
  menu: null,
  category: "showcase",
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function t(key) {
  return I18N[state.lang][key] ?? key;
}

function localized(obj) {
  if (!obj) return "";
  return obj[state.lang] ?? obj.en ?? obj.ku ?? obj.ar ?? "";
}

function formatPrice(price, currency) {
  const amount = Number(price).toLocaleString("en-US");
  return `${amount} ${currency || "IQD"}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function availableItems() {
  if (!state.menu) return [];
  return state.menu.items.filter((item) => item.available !== false);
}

function visibleItems() {
  const items = availableItems();
  if (state.category === "showcase") return items;
  return items.filter((item) => item.category === state.category);
}

function pillIsActive(id) {
  if (state.category === "showcase") return id === "grills";
  return state.category === id;
}

function applyLanguage() {
  const cfg = I18N[state.lang];
  document.documentElement.lang = cfg.htmlLang;
  document.documentElement.dir = cfg.dir;
  document.title = cfg.title;

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (val && val !== key) el.textContent = val;
  });

  const current = $("#langCurrent");
  if (current) current.textContent = cfg.langLabel;

  $$(".lang-option").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });

  if (state.menu) {
    renderCategoryNav();
    renderMenu();
    renderContact();
  }
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  state.lang = lang;
  applyLanguage();
  const menu = $("#langMenu");
  const toggle = $("#langToggle");
  if (menu) menu.hidden = true;
  if (toggle) toggle.setAttribute("aria-expanded", "false");
}

function renderCategoryNav() {
  const list = $("#categoryList");
  if (!list || !state.menu) return;
  list.innerHTML = state.menu.categories
    .map((cat) => {
      const active = pillIsActive(cat.id);
      const icon = ICONS[cat.icon] || "";
      return `
        <li>
          <button type="button" class="cat-pill${active ? " active" : ""}" data-cat="${escapeHtml(
            cat.id
          )}" aria-pressed="${active ? "true" : "false"}">
            ${icon}
            <span>${escapeHtml(localized(cat.name))}</span>
          </button>
        </li>`;
    })
    .join("");
}

function renderMenu() {
  const root = $("#menuRoot");
  const empty = $("#menuEmpty");
  if (!root) return;

  const items = visibleItems();
  if (!items.length) {
    root.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  root.innerHTML = items
    .map((item, idx) => {
      const name = localized(item.name);
      const price = formatPrice(item.price, item.currency);
      const delay = Math.min(idx * 35, 280);
      return `
        <article class="food-card" style="animation-delay:${delay}ms">
          <div class="food-photo">
            <img src="${escapeHtml(item.image || "")}" alt="${escapeHtml(name)}" loading="lazy" decoding="async" />
          </div>
          <div class="food-label">
            <h2 class="food-name">${escapeHtml(name)}</h2>
            <p class="food-price">${escapeHtml(price)}</p>
          </div>
        </article>`;
    })
    .join("");
}

function wireSocial(el, href) {
  if (!el) return;
  el.hidden = false;
  if (href) {
    el.href = href;
    el.removeAttribute("aria-disabled");
    el.style.pointerEvents = "";
  } else {
    el.removeAttribute("href");
    el.setAttribute("role", "img");
    el.setAttribute("aria-disabled", "true");
    el.style.pointerEvents = "none";
  }
}

function renderContact() {
  const c = (state.menu && state.menu.contact) || {};
  const addressEl = $("#footerAddress");
  const fb = localized(c.facebook);
  const ig = localized(c.instagram);
  const tel = localized(c.phone);
  const address = localized(c.address);

  wireSocial(
    $("#socialFacebook"),
    fb ? (fb.startsWith("http") ? fb : `https://facebook.com/${fb.replace(/^@/, "")}`) : ""
  );
  wireSocial(
    $("#socialInstagram"),
    ig ? (ig.startsWith("http") ? ig : `https://instagram.com/${ig.replace(/^@/, "")}`) : ""
  );
  wireSocial($("#socialPhone"), tel ? `tel:${tel.replace(/[^\d+]/g, "")}` : "");

  if (addressEl) {
    if (address) {
      addressEl.hidden = false;
      addressEl.textContent = address;
    } else {
      addressEl.hidden = true;
    }
  }
}

function setupChrome() {
  const toggle = $("#langToggle");
  const menu = $("#langMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      toggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
    menu.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      setLanguage(btn.dataset.lang);
    });
    document.addEventListener("click", () => {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    });
  }

  const nav = $("#categoryNav");
  if (nav) {
    nav.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-pill");
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderCategoryNav();
      renderMenu();
    });
  }
}

async function init() {
  setupChrome();

  const root = $("#menuRoot");
  if (root) {
    root.innerHTML = `<div class="menu-loading"><div class="spinner"></div><p>${t("loadingMenu")}</p></div>`;
  }

  try {
    const res = await fetch("data/menu.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.menu = await res.json();
    applyLanguage();
  } catch (err) {
    console.error("Failed to load menu.json", err);
    if (root) root.innerHTML = `<div class="menu-loading"><p>${t("errorLoading")}</p></div>`;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
