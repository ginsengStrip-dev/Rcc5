# বোধিদ্ৰুম (Bodhidrum)

A static, responsive digital magazine for **RCC-5 Boys' Hall**, V. Venkata Rao Research Scholars' Hostel, **Gauhati University**, Guwahati, Assam. Built with plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no paid dependencies.

## Project structure

```
index.html              Homepage: cinematic intro, hero, featured, latest, categories, gallery preview, about, footer
articles.html           Archive: search, category filter (?category=<slug>)
article.html            Single article page (reads ?id=<slug>)
gallery.html            Photography gallery with lightbox
vercel.json             Vercel static configuration and cache headers
assets/
  css/style.css         All styling (palette, layouts, intro animation, reduced-motion, responsive)
  js/data.js            ALL content: categories, articles, gallery photographs
  js/common.js          Image fallbacks, mobile menu, shared helpers, reveal-on-scroll
  js/home.js            Cinematic opening (once per session) and homepage rendering
  js/articles.js        Search and category filtering
  js/article.js         Article rendering, related articles
  js/gallery.js         Gallery filters and lightbox
  images/               Photographs go here (see below); fallback.svg and favicon.svg are included
```

## Adding an article

1. Put the cover photograph and any figures in `assets/images/`.
2. Open `assets/js/data.js` and add an object to the `articles` array:

```js
{
  id: "my-new-article",                 // unique; used in the URL
  title: "Article title",
  subtitle: "One-line standfirst.",
  author: "Contributor name",
  date: "2027-01-15",                   // YYYY-MM-DD
  category: "nature",                   // wildlife | nature | research | culture | literature | society
  featured: false,                      // true to make it the homepage feature (set the old one to false)
  excerpt: "Short summary shown on cards.",
  cover: { src: "assets/images/my-cover.jpg", alt: "Descriptive alt text", caption: "Caption." },
  body: [
    { type: "p", text: "A paragraph." },
    { type: "h2", text: "A section heading" },
    { type: "quote", text: "A pull quote." },
    { type: "figure", src: "assets/images/my-figure.jpg", alt: "Alt text", caption: "Caption." }
  ]
}
```

The article appears automatically on the homepage, the archive, its category filter, the search, and as a related recommendation.

## Adding a gallery photograph

Add an object to the `gallery` array in `assets/js/data.js`:

```js
{ src: "assets/images/new-photo.jpg", group: "birds", alt: "Alt text", caption: "Caption." }
```

`group` must be one of the `galleryGroups` slugs (`rhinoceros`, `elephants`, `birds`, `grasslands`, `landscapes`, `conservation`, `culture`).

## Photographs: important

This repository ships **without real photographs**. Each image path listed in `data.js` points to a file that you need to add. Until a file exists, the site automatically shows `assets/images/fallback.svg` ("Photograph to be added") so nothing looks broken.

Files referenced in `data.js`:

| File | Used for |
|---|---|
| `hero-kaziranga.jpg` | Homepage hero (landscape, at least 2400 px wide) |
| `rhino-grassland.jpg`, `elephants-herd.jpg`, `birds-wetland.jpg`, `grassland-sunrise.jpg`, `brahmaputra-floodplain.jpg`, `conservation-patrol.jpg`, `survey-team.jpg`, `campus-conservation.jpg`, `bihu-culture.jpg`, `hostel-window.jpg` | Article covers, figures and gallery |

Use photographs you have the right to publish (your own, or openly licensed with credit). Add a credit line to the caption if the licence requires it.

## Features

- Cinematic opening (about 4 seconds, fade-in title, gold rule, fade-out). It plays once per browser session, so moving between pages does not replay it. Click, press a key, or use "Skip intro" to skip. It is removed entirely for visitors who prefer reduced motion, and it is absent when JavaScript is disabled.
- Responsive navigation with a mobile menu (Escape closes it).
- Article search (title, subtitle, author, excerpt, category) and category filtering, with the category kept in the URL.
- Article pages with cover, byline, captioned figures, a "Continue reading" section, and back navigation.
- Gallery with subject filters, captions and a keyboard-accessible lightbox (arrow keys, Escape).
- Missing images fall back automatically.
- Core content is reachable without JavaScript through `<noscript>` link lists.
- Reduced-motion support throughout.
- No social links, sharing icons, login or registration.

## Running locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```
npx serve .
```

Note: the pages use `fetch`-free vanilla JavaScript and load Google Fonts from the network. Without internet access the site falls back to system serif and sans-serif fonts.

## Deploying to Vercel

1. Push this folder to a Git repository (GitHub, GitLab or Bitbucket), or use the Vercel CLI.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: **Other**. Build command: *(leave empty)*. Output directory: *(leave empty, or `.`)*.
4. Deploy. `vercel.json` handles cache headers; no other configuration is required.

Or from the command line, inside the project folder:

```
npx vercel --prod
```

## Notes

- The sample articles and captions are placeholder editorial content written for the layout. Replace them with the magazine's own work before publication, and set real author names and dates.
- Facts stated in the sample articles (for example, Kaziranga's 1974 designation as a national park and 1985 UNESCO inscription) should be checked against current sources before the issue is published.
