# Implementation decisions

Reading this as: a reader-first research notebook where diagrams, sources, and the argument carry the page.

Design dials from the taste review: **VARIANCE 6 · MOTION 4 · DENSITY 3**. The editorial direction favors readable long-form Korean text, a restrained color system, and supporting evidence over a large hero or repeated cards.

## Foundation

- Use Astro 7.5.1 with Node 22.23.4 and npm 10.9.9. The selected Astro release requires Node 22.23.4 or newer; the local runtime matches that floor. Exact dependency versions plus `package-lock.json` keep clean installs reproducible.
- Keep rendering static for GitHub Pages. Astro owns routing and image optimization; MDX supplies article content; Astro 7’s unified Markdown processor plus remark-math and rehype-katex render math at build time; Shiki writes both light and dark colors. `@astrojs/markdown-remark` is the required processor package for those unified plugins.
- Generate Pagefind’s index after the static build. The site uses `lang="ko"`; Pagefind supports Korean UI and indexing, but Korean stemming is unavailable. Queries should use the article’s actual terms.

## Content and URLs

- Validate every post with a Zod content schema. Covers use Astro’s content image helper, which checks the file and provides metadata for optimized cover images. Missing `cover` or `coverAlt` fails the content build.
- Keep dated post folders but strip `YYYY-MM-DD-` from the generated entry ID. That preserves the required `/{category}/{slug}/` URL while retaining dates in the source tree. Dates and URL slugs stay separate.
- `getPosts()` excludes drafts in production and includes them in `astro dev`, so draft pages are unavailable to production routes, RSS, and Pagefind.
- Preserve the About page’s original text. Its Jekyll frontmatter and Kramdown-only markdown wrapper are removed so Astro can render the content; no other legacy Jekyll files are bulk-deleted.
- Keep the 10 MB video check as a warning. It flags large files without deleting content; compress the clip or use YouTube when it exceeds the repository-friendly limit.

## Integrations and deliberate omissions

- Keep KaTeX CSS conditional on the post’s `math` field, and render the formulas before publication. No browser-side MathJax is needed.
- Keep Giscus repository and category values blank until the owner configures Discussions. The article layout should hide the embed while those values are blank.
- Do not add charts yet. Add a chart component with the first baseball analysis that needs one.
- Do not add Tailwind, a UI kit, or an image/lightbox library. Astro assets, CSS variables, and native dialogs cover the requested behavior.
- Keep `ffmpeg-static@5.3.0` as a dev dependency for the local demo clip. The public workflow only builds the committed site assets.

## Rollout and rollback

The deploy workflow listens only to pushes to `astro-renewal`, and requests only read access for checkout/build plus Pages deployment permissions for the deploy job. Rerun an existing Actions run from its run page, or push to `astro-renewal` to start a new one. Repository Pages settings remain a human-controlled switch after review. Once approved, set the Pages source to **GitHub Actions** and allow `astro-renewal` in the `github-pages` environment. To restore service, switch Pages back to the existing `main` branch at `/(root)`; do not merge or rewrite `main` as part of rollback.

## Review points

- Check the archive/list thumbnails at desktop and mobile widths; the post rows deliberately reuse Astro’s optimized cover metadata.
- Confirm that KaTeX CSS is only emitted for posts whose `math` flag is true, and that all existing formulas compile without a raw `$$` fallback.
- Confirm the Korean Pagefind query “표 구조” finds PRISM; matching uses Korean tokenization rather than stemming.
- Review whether the About facts and employer details should remain public; the migration preserves the existing page as requested.
- Fill Giscus values only after the repository’s Discussion category exists.
