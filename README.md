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

- JavaScript goes in `site.js`. The Content-Security-Policy in `vercel.json` blocks inline scripts.
- A new outside source (font, image host, embed) must be added to that policy, or the browser blocks it.
- After a content change, update `<lastmod>` in `sitemap.xml`, `dateModified` in the JSON-LD in `index.html`, and `llms.txt` if the facts changed.
- `img/share.jpg` is the link preview image (1200 x 630). It is a screenshot of the hero, so take it again when the hero changes.
