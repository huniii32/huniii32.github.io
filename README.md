# Huniii Devlog

A Korean-first Astro blog for AI research, AI tools, insurtech, and baseball data.

## Run locally

Use Node 22.23.4 or newer and npm 10 or newer:

```sh
npm ci
npm run dev
```

Other commands:

```sh
npm run check       # Astro and TypeScript diagnostics
npm run check:media # warn about videos larger than 10 MB
npm run build       # static Astro build, then Pagefind indexing
npm run preview     # serve the production build locally
```

`package-lock.json` is committed so `npm ci` installs the exact tested versions. Astro emits the static site to `dist/`; Pagefind indexes that output. The HTML language is Korean, so Pagefind uses its Korean interface. Korean stemming is not available, so searches should use the words as they appear in the article. `@astrojs/markdown-remark` is included because Astro 7 uses its unified processor for the requested remark-math and rehype-katex plugins.

## Write a post

Create `src/content/posts/<category>/<YYYY-MM-DD-slug>/index.mdx` and keep that post’s images and video in its sibling `media/` folder. The date prefix is removed from the collection ID, so a folder named `ai-research/2026-12-10-paper-review-01/` keeps the public URL `/ai-research/paper-review-01/`.

```yaml
---
title: "A useful title"
description: "A one or two sentence summary for lists and search results."
date: 2026-12-12
category: ai-research
tags: [paper-review]
draft: false
math: false
cover: ./media/cover.webp
coverAlt: "A short description of the cover image"
sources:
  - title: "Source title"
    url: https://example.com/source
review:
  status: unreviewed
---
```

The allowed categories are `ai-research`, `ai-tools`, `insurtech`, and `baseball`. `cover`, `coverAlt`, `title`, `description`, `date`, and `category` are required and validated at build time. Put `draft: true` on work in progress: drafts are visible in the dev server and are excluded from production routes, RSS, and Pagefind.

Import only the MDX components needed by each post from `../../../../components/blog/`. Use `<Summary>` for the opening summary, `<Term name="...">` for a term, and `<Callout type="note|warn|check">` for a note. Use `<Figure src={image} alt="..." caption="..." source="..." width="text|wide|full" zoom />` for a local image. The image import resolves from the post directory, e.g. `import diagram from './media/diagram.png';`. `alt` is required.

For media, import `<Video>` and provide both `src` and `poster`; use `loop` only for short, silent clips. Import `<YouTube>` with the 11-character video `id`; its privacy-enhanced iframe loads only after the reader activates the thumbnail. Use `<Gallery cols={2|3|4}>` to group figures; each image still needs its own descriptive alt text. All media supports `width="text|wide|full"` and collapses to the viewport on mobile.

Keep each committed MP4/WebM at or below 10 MB. `npm run check:media` reports larger files so you can compress them or host longer clips on YouTube.

## Feeds, comments, and deployment

- RSS remains at `/feed.xml`; the sitemap is generated during the Astro build and listed from `/robots.txt`.
- Comments use Giscus only after its repository and category IDs are configured. Enable GitHub Discussions, create/select the discussion category, then use [giscus.app](https://giscus.app) to obtain the values for `siteConfig.giscus` in `src/config.ts`. They are intentionally blank until configured.
- `.github/workflows/deploy.yml` builds and deploys only on pushes to `astro-renewal`. It uses the `github-pages` environment. To rerun a prior workflow, open its Actions run and choose **Re-run all jobs**; to start a new run, push to `astro-renewal`. The workflow file alone does not change the repository’s Pages source setting.

After review, switch the repository’s **Settings → Pages → Build and deployment → Source** to **GitHub Actions**, then allow `astro-renewal` for the `github-pages` environment. To roll back, set Pages back to **Deploy from a branch**, select `main` and `/(root)`, and leave the legacy Jekyll site on `main` in place. No Jekyll content is deleted as part of the Astro implementation.
