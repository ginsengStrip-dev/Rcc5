/* Individual article page. Reads ?id=<slug>, renders the article from
   data.js, and recommends related articles. */
(function () {
  "use strict";

  var DATA = window.BODHIDRUM;
  var BD = window.BD;
  var root = document.getElementById("article-root");
  if (!root) return;

  var id = new URLSearchParams(window.location.search).get("id");
  var article = null;
  for (var i = 0; i < DATA.articles.length; i++) {
    if (DATA.articles[i].id === id) { article = DATA.articles[i]; break; }
  }

  function renderBlock(block) {
    switch (block.type) {
      case "h2":
        return "<h2>" + BD.esc(block.text) + "</h2>";
      case "quote":
        return "<blockquote><p>" + BD.esc(block.text) + "</p></blockquote>";
      case "figure":
        return '<figure><div class="media"><img src="' + BD.esc(block.src) + '" alt="' + BD.esc(block.alt) +
          '" loading="lazy"></div><figcaption class="caption">' + BD.esc(block.caption) + '</figcaption></figure>';
      default:
        return "<p>" + BD.emBn(block.text) + "</p>";
    }
  }

  function relatedFor(current) {
    var sorted = BD.sortedArticles().filter(function (a) { return a.id !== current.id; });
    var same = sorted.filter(function (a) { return a.category === current.category; });
    var other = sorted.filter(function (a) { return a.category !== current.category; });
    return same.concat(other).slice(0, 3);
  }

  function renderNotFound() {
    document.title = "Article not found · বোধিদ্ৰুম";
    root.innerHTML =
      '<div class="wrap-narrow not-found">' +
        '<p class="kicker">Article not found</p>' +
        '<h1>This story is not in the magazine.</h1>' +
        '<p>The link may be out of date. You can browse every article from the archive.</p>' +
        '<p><a class="btn" href="articles.html">Back to articles</a></p>' +
      '</div>';
  }

  function render(a) {
    document.title = a.title + " · বোধিদ্ৰুম";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", a.excerpt);

    var related = relatedFor(a);
    var relatedHtml = related.length
      ? '<section class="related" aria-labelledby="related-title">' +
          '<div class="wrap">' +
            '<div class="section-head"><h2 id="related-title">Continue reading</h2>' +
            '<a class="text-link" href="articles.html?category=' + encodeURIComponent(a.category) + '">More in ' + BD.esc(BD.categoryName(a.category)) + ' &rarr;</a></div>' +
            '<div class="card-grid">' + related.map(function (r) { return BD.articleCard(r); }).join("") + '</div>' +
          '</div>' +
        '</section>'
      : "";

    root.innerHTML =
      '<header class="article-hero wrap">' +
        '<nav class="breadcrumb" aria-label="Breadcrumb">' +
          '<a href="index.html">Home</a><span aria-hidden="true">/</span>' +
          '<a href="articles.html?category=' + encodeURIComponent(a.category) + '">' + BD.esc(BD.categoryName(a.category)) + '</a>' +
        '</nav>' +
        '<p class="kicker">' + BD.esc(BD.categoryName(a.category)) + '</p>' +
        '<div class="title-row"><h1 class="article-title">' + BD.esc(a.title) + '</h1><p class="title-author">' + BD.authorLine(a.author) + '</p></div>' +
        (a.subtitle ? '<p class="article-dek">' + BD.esc(a.subtitle) + '</p>' : '') +
        '<div class="byline">' +
          '<span>Published by <strong>RCC-5 Boys&#39; Hall</strong></span>' +
          '<span>' + BD.esc(BD.categoryName(a.category)) + '</span>' +
        '</div>' +
      '</header>' +
      '<figure class="cover wrap">' +
        '<div class="cover-media"><img src="' + BD.esc(a.cover.src) + '" alt="' + BD.esc(a.cover.alt) + '"></div>' +
        '<figcaption class="caption">' + BD.esc(a.cover.caption) + '</figcaption>' +
      '</figure>' +
      '<div class="wrap">' +
        '<article class="article-body">' + a.body.map(renderBlock).join("") + '</article>' +
        '<nav class="back-nav" aria-label="Article navigation">' +
          '<a class="text-link" href="articles.html">&larr; Back to all articles</a>' +
        '</nav>' +
      '</div>' +
      relatedHtml;
  }

  if (article) render(article);
  else renderNotFound();
})();
