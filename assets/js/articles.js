/* Articles archive: live search across title, subtitle, author, excerpt and category. */
(function () {
  "use strict";

  var BD = window.BD;

  var grid = document.getElementById("article-grid");
  var searchEl = document.getElementById("article-search");
  var countEl = document.getElementById("result-count");
  if (!grid || !searchEl) return;

  var query = "";

  function matches(article) {
    if (!query) return true;
    var haystack = [article.title, article.subtitle, article.author, article.excerpt,
      BD.categoryName(article.category)].join(" ").toLowerCase();
    return query.split(/\s+/).every(function (term) {
      return haystack.indexOf(term) !== -1;
    });
  }

  function render() {
    var list = BD.sortedArticles().filter(matches);
    if (list.length) {
      grid.innerHTML = list.map(function (a) { return BD.articleCard(a); }).join("");
    } else {
      grid.innerHTML =
        '<div class="empty-state" style="grid-column: 1 / -1">' +
          '<p>No articles match your search' + (query ? ' for &ldquo;' + BD.esc(query) + '&rdquo;' : '') + '.</p>' +
          '<button type="button" class="btn" id="reset-search">Show all articles</button>' +
        '</div>';
    }
    countEl.textContent = list.length + (list.length === 1 ? " article" : " articles");
  }

  searchEl.addEventListener("input", function () {
    query = searchEl.value.trim().toLowerCase();
    render();
  });

  grid.addEventListener("click", function (e) {
    if (e.target && e.target.id === "reset-search") {
      query = "";
      searchEl.value = "";
      render();
    }
  });

  render();
})();
