/* Shared behaviour for every page: image fallbacks, mobile navigation,
   small rendering helpers and the reveal-on-scroll effect. Vanilla JS only. */
(function () {
  "use strict";

  var FALLBACK = "assets/images/fallback.svg";
  var AVATAR_DEFAULT = "assets/images/avatar-default.svg";

  /* ---- Image fallbacks: any image that fails to load is replaced ---- */
  document.addEventListener("error", function (event) {
    var img = event.target;
    if (!img || img.tagName !== "IMG") return;
    if (img.getAttribute("data-fallback-applied") === "1") return;
    if (img.getAttribute("src") === FALLBACK || img.getAttribute("src") === AVATAR_DEFAULT) return;
    img.setAttribute("data-fallback-applied", "1");
    if (img.hasAttribute("data-avatar")) { img.src = AVATAR_DEFAULT; return; }
    img.classList.add("is-fallback");
    img.src = FALLBACK;
  }, true);

  /* ---- Mobile navigation ---- */
  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("primary-nav");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---- Footer year ---- */
  function setYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---- Reveal on scroll (only when JS is running; reduced motion shows everything) ---- */
  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---- Helpers shared by page scripts ---- */
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    var parts = String(iso).split("-");
    if (parts.length !== 3) return iso;
    return parseInt(parts[2], 10) + " " + MONTHS[parseInt(parts[1], 10) - 1] + " " + parts[0];
  }

  function sortedArticles() {
    return window.BODHIDRUM.articles.slice().sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });
  }

  function findCategory(slug) {
    var list = window.BODHIDRUM.categories;
    for (var i = 0; i < list.length; i++) if (list[i].slug === slug) return list[i];
    return null;
  }

  function articleUrl(article) {
    return "article.html?id=" + encodeURIComponent(article.id);
  }

  function categoryName(slug) {
    var cat = findCategory(slug);
    return cat ? cat.name : slug;
  }

  /* Display-only article card: shows the story, no links or click actions. */
  function articleCard(article, extraClass) {
    return (
      '<article class="card ' + (extraClass || "") + '">' +
        '<div class="card-media">' +
          '<img src="' + esc(article.cover.src) + '" alt="' + esc(article.cover.alt) + '" loading="lazy">' +
        '</div>' +
        '<div class="card-body">' +
          '<p class="kicker">' + esc(categoryName(article.category)) + '</p>' +
          '<h3>' + esc(article.title) + '</h3>' +
          (article.subtitle ? '<p class="card-sub">' + esc(article.subtitle) + '</p>' : '') +
          '<p class="meta">' + authorLine(article.author) + '</p>' +
        '</div>' +
      '</article>'
    );
  }

  /* Escapes text and sets Assamese/Bengali-script phrases in italics */
  function emBn(value) {
    return esc(value).replace(/[\u0980-\u09FF]+(?:\s+[\u0980-\u09FF]+)*/g, function (m) {
      return "<em>" + m + "</em>";
    });
  }

  /* Author avatar: small circle image, or the default avatar when no photo matches. */
  function authorAvatar(name) {
    var cfg = (window.BODHIDRUM && window.BODHIDRUM.authorPhotos) || {};
    var src = null;
    if (cfg.byName && cfg.byName[name]) src = cfg.byName[name];
    else {
      var m = String(name || "").match(/[A-Za-z]/);
      if (m && cfg.byLetter) src = cfg.byLetter[m[0].toUpperCase()] || null;
    }
    if (!src) return '<img class="author-avatar" src="' + AVATAR_DEFAULT + '" alt="" width="28" height="28">';
    return '<img class="author-avatar" src="' + esc(src) + '" alt="" width="28" height="28" data-avatar="1">';
  }

  function authorLine(name) {
    return '<span class="author-line">' + authorAvatar(name) + '<span class="author-name">' + esc(name) + '</span></span>';
  }

  window.BD = {
    authorLine: authorLine,
    esc: esc,
    emBn: emBn,
    formatDate: formatDate,
    sortedArticles: sortedArticles,
    findCategory: findCategory,
    categoryName: categoryName,
    articleUrl: articleUrl,
    articleCard: articleCard
  };

  function init() {
    setupNav();
    setYear();
    setupReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
