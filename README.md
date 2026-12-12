# chamodnimsara

My personal site. One static page: HTML, CSS and a few lines of JavaScript, no build step.

Live: https://www.chamodnimsara.com

## Run locally

Open `index.html` in a browser.

## Deploy

A push to `main` deploys to production on Vercel. By hand:

```
npx vercel --prod
```

## When you edit

- CSS goes in `site.css`, JavaScript in `site.js`; both pages (`index.html`, `anylk.html`) share them. The Content-Security-Policy in `vercel.json` blocks inline scripts.
- Fonts are self-hosted in `fonts/` (latin subsets, SIL OFL). Do not link Google Fonts again: the policy blocks it.
- A new outside source (font, image host, embed) must be added to that policy, or the browser blocks it.
- After a content change, update `<lastmod>` in `sitemap.xml`, `dateModified` in the JSON-LD of the changed page, and `llms.txt` if the facts changed.
- `img/share.jpg` and `img/share_anylk.jpg` are the link preview images (1200 x 630), screenshots of each page's top. Take them again when that part changes.
