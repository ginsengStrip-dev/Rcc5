/* Photography gallery: subject filter, search and a display-only photo grid. */
(function () {
  "use strict";

  var DATA = window.BODHIDRUM;
  var BD = window.BD;

  var grid = document.getElementById("gallery-grid");
  var chipsEl = document.getElementById("gallery-chips");
  if (!grid || !chipsEl) return;

  var group = "all";
  var query = "";
  var searchEl = document.getElementById("gallery-search");
  var visible = [];   // photos currently shown, in order

  function renderChips() {
    chipsEl.innerHTML = DATA.galleryGroups.map(function (g) {
      return '<li><button type="button" class="chip" data-group="' + BD.esc(g.slug) +
        '" aria-pressed="' + (group === g.slug ? "true" : "false") + '">' + BD.esc(g.name) + '</button></li>';
    }).join("");
  }

  function renderGrid() {
    visible = DATA.gallery.filter(matches);
    grid.innerHTML = visible.length ? visible.map(function (p, i) {
      return (
        '<figure class="gallery-item-wrap" style="margin:0 0 1.25rem; break-inside:avoid">' +
          '<div class="gallery-item">' +
            '<div class="frame" style="position:relative">' +
              '<img src="' + BD.esc(p.src) + '" alt="' + BD.esc(p.alt) + '"' +
              (i < 4 ? ' loading="eager" fetchpriority="high"' : ' loading="lazy" decoding="async"') + '>' +
            '</div>' +
          '</div>' +
          '<figcaption>' + BD.esc(p.caption) + '</figcaption>' +
        '</figure>'
      );
    }).join("") : '<div class="empty-state" style="grid-column: 1 / -1; column-span: all"><p>No photographs match your search.</p><button type="button" class="btn" id="reset-gallery">Show all photographs</button></div>';
  }

  function matches(p) {
    if (group !== "all" && p.group !== group) return false;
    if (!query) return true;
    var haystack = (p.caption + " " + p.alt + " " + p.group).toLowerCase();
    return query.split(/\s+/).every(function (term) { return haystack.indexOf(term) !== -1; });
  }

  /* ---------- Events ---------- */
  chipsEl.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-group]");
    if (!btn) return;
    group = btn.getAttribute("data-group");
    renderChips();
    renderGrid();
  });

  searchEl.addEventListener("input", function () {
    query = searchEl.value.trim().toLowerCase();
    renderGrid();
  });

  grid.addEventListener("click", function (e) {
    if (e.target && e.target.id === "reset-gallery") {
      group = "all";
      query = "";
      searchEl.value = "";
      renderChips();
      renderGrid();
      return;
    }
  });


  renderChips();
  renderGrid();
})();
