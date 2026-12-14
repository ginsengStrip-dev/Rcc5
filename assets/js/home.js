/* Homepage: cinematic opening, featured story, editorial grid,
   category navigation and gallery preview. */
(function () {
  "use strict";

  var DATA = window.BODHIDRUM;
  var BD = window.BD;

  /* ---------- Cinematic opening ---------- */
  var INTRO_KEY = "bodhidrum-intro-seen";
  var INTRO_DURATION = 3200; // ms before the fade-out begins (total ~4s with the fade)

  function setupIntro() {
    var intro = document.getElementById("intro");
    if (!intro) return;

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seen = false;
    try { seen = sessionStorage.getItem(INTRO_KEY) === "1"; } catch (e) { seen = false; }

    // Already shown this session, or the visitor prefers reduced motion: skip it.
    if (seen || reduced) {
      intro.parentNode.removeChild(intro);
      return;
    }
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch (e) { /* storage unavailable: intro simply replays */ }

    document.body.classList.add("intro-active");
    var finished = false;

    function finish() {
      if (finished) return;
      finished = true;
      intro.classList.add("is-leaving");
      window.setTimeout(function () {
        if (intro.parentNode) intro.parentNode.removeChild(intro);
        document.body.classList.remove("intro-active");
      }, 850);
    }

    window.setTimeout(finish, INTRO_DURATION);
    intro.addEventListener("click", finish);
    document.addEventListener("keydown", function onKey(e) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        document.removeEventListener("keydown", onKey);
        finish();
      }
    });
    var skip = intro.querySelector(".intro-skip");
    if (skip) skip.addEventListener("click", function (e) { e.stopPropagation(); finish(); });
  }

  /* ---------- Rendering ---------- */
  function renderFeatured() {
    var el = document.getElementById("featured-slot");
    if (!el) return;
    var articles = BD.sortedArticles();
    var featured = null;
    for (var i = 0; i < articles.length; i++) {
      if (articles[i].featured) { featured = articles[i]; break; }
    }
    if (!featured) { el.parentNode.removeChild(el); return; }

    var url = BD.articleUrl(featured);
    el.innerHTML =
      '<article class="featured">' +
        '<div class="card-media">' +
          '<img src="' + BD.esc(featured.cover.src) + '" alt="' + BD.esc(featured.cover.alt) + '">' +
        '</div>' +
        '<div>' +
          '<h2>' + BD.esc(featured.title) + '</h2>' +
          (featured.subtitle ? '<p class="card-sub">' + BD.esc(featured.subtitle) + '</p>' : '') +
          '<p class="excerpt">' + BD.esc(featured.excerpt) + '</p>' +
          '<p class="meta">' + BD.authorLine(featured.author) + '</p>' +
        '</div>' +
      '</article>';
  }

  function bodyHtml(article) {
    return article.body.map(function (b) {
      if (b.type === "figure") return "";
      if (b.type === "h2") return "<h4>" + BD.esc(b.text) + "</h4>";
      if (b.type === "quote") return "<blockquote>" + BD.esc(b.text) + "</blockquote>";
      return "<p>" + BD.emBn(b.text) + "</p>";
    }).join("");
  }

  function renderLatest() {
    var el = document.getElementById("other-articles");
    if (!el) return;
    var featuredId = null;
    var articles = BD.sortedArticles();
    for (var i = 0; i < articles.length; i++) if (articles[i].featured) featuredId = articles[i].id;
    var list = articles.filter(function (a) { return a.id !== featuredId; });
    el.innerHTML =
      '<div class="text-list">' +
        list.map(function (a) {
          return '<article class="text-card reveal">' +
            '<h3>' + BD.esc(a.title) + '</h3>' +
            '<p class="tc-meta">' + BD.authorLine(a.author) + '</p>' +
            '<div class="tc-panel">' + bodyHtml(a) + '</div>' +
          '</article>';
        }).join("") +
      '</div>';
  }

  function renderCategories() {
    var el = document.getElementById("category-slot");
    if (!el) return;
    var visibleCategories = DATA.categories.filter(function (cat) { return !cat.hidden; });
    el.innerHTML = visibleCategories.map(function (cat, idx) {
      var count = DATA.articles.filter(function (a) { return a.category === cat.slug; }).length;
      var num = "0" + (idx + 1);
      return (
        '<a class="category-tile reveal" href="articles.html?category=' + encodeURIComponent(cat.slug) + '">' +
          '<span class="cat-num">' + num + '</span>' +
          '<span class="cat-name">' + BD.esc(cat.name) + '</span>' +
          '<p class="cat-blurb">' + BD.esc(cat.blurb) + '</p>' +
          '<span class="cat-count">' + count + (count === 1 ? " article" : " articles") + '</span>' +
        '</a>'
      );
    }).join("");
  }

  function renderGalleryPreview() {
    var el = document.getElementById("gallery-slot");
    if (!el) return;
    el.innerHTML = DATA.gallery.slice(0, 6).map(function (p, i) {
      return (
        '<div class="reveal">' +
          '<img src="' + BD.esc(p.src) + '" alt="' + BD.esc(p.alt) + '" loading="lazy">' +
          '<figcaption>' + BD.esc(p.caption) + '</figcaption>' +
        '</div>'
      );
    }).join("");
  }

  /* ---------- Single navbar: highlights the section currently in view ---------- */
  function setupNavScrollSpy() {
    var links = {};
    document.querySelectorAll(".nav-links a[data-section]").forEach(function (a) {
      links[a.getAttribute("data-section")] = a;
    });
    if (!("IntersectionObserver" in window)) return;

    function setActive(id) {
      Object.keys(links).forEach(function (key) {
        var on = key === id;
        links[key].classList.toggle("is-active", on);
        if (on) links[key].setAttribute("aria-current", "location");
        else links[key].removeAttribute("aria-current");
      });
    }

    // The band sits in the middle of the viewport; whichever section crosses it is "current".
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    Object.keys(links).forEach(function (key) {
      var section = document.getElementById(key);
      if (section) io.observe(section);
    });
  }

  function init() {
    setupIntro();
    setupNavScrollSpy();
    renderFeatured();
    renderLatest();
    renderCategories();
    renderGalleryPreview();
    // Reveal effect is wired up by common.js; re-run it for dynamically added items.
    var reveal = document.querySelectorAll(".reveal");
    if (reveal.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
        });
      }, { threshold: 0.08 });
      reveal.forEach(function (el) { if (!el.classList.contains("is-visible")) io.observe(el); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
