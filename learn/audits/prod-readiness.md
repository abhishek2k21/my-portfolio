# Learn site production readiness

Date: 2026-12-06. Scope is the existing Learn site on `main` (home, blog, search, and the chapters already written). New course files on `cursor/sde-track-271b` were left untouched.

## Diagram player

Play starts a timer, the button label switches to Pause (Ruko in Hinglish), and playback stops on the last step. Play on the last step starts again at step 1. Prev and Next move one step and cancel playback. The buttons are real `<button>` elements, at least 44px, and ArrowLeft / ArrowRight work while a control is focused. `prefers-reduced-motion` still changes the step and drops the scale animation.

The build rejects a step whose title number is not `focus + 1`, a title that names a different node than the one focused, and the filler caption pattern.

## Content

| Fix | Count |
| --- | ---: |
| Filler captions rewritten (`This node is…` / `Yeh node … hai. Picture mein…`) | 399 |
| Step numbers corrected so they match the highlighted node (`focus + 1`) | 375 |
| Titles aligned when they named a different node | 13 |
| Broken step sentences repaired (missing code words) | 239 |
| Company cards rewritten into a public, concrete example | 472 |

The reported diagram now reads, in order: 1 Source, 2 Bytecode (`javac` compiles `.java` into a `.class` file any JVM can run), 3 JVM. The IRCTC card names the public booking and the PNR instead of "a system like IRCTC's could…".

## Checks

- `node learn/build.mjs` passed, including the Java and SQL runners: 4 posts, 65/111 chapters, 657 Java files, 117 SQL scripts.
- Playwright smoke (`node learn/smoke.mjs`) passed on 81 HTML pages: no console errors or warnings, no horizontal overflow at 1280px or 390px, Play/Pause/Prev/Next/keyboard, reduced motion, language and dark mode persistence, search, copy, menu, and a heading anchor.
- External link check (`node learn/check-external.mjs`) passed for 144 unique off-site URLs. Same-site canonicals are checked as local files by the build.
- Lighthouse (mobile, headless Chrome) on representative pages:

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Home | 100 | 100 | 100 | 100 |
| Blog | 100 | 100 | 100 | 100 |
| Search | 96 | 100 | 100 | 100 |
| Java basics | 99 | 100 | 100 | 100 |

## SEO and accessibility

Each page has a title, meta description, canonical URL, Open Graph tags, theme-color, and the SVG favicon. `learn/sitemap.xml`, `learn/robots.txt`, and a Learn 404 page are generated. GitHub Pages uses the repository-root `404.html`.

Tap targets on the header, sidebar, diagram controls, search, and copy buttons are at least 44px. Focus uses `:focus-visible`. Pill text contrast is at least 4.5:1 in both themes. Diagram nodes stack at 390px.

## Files that can conflict with new courses

Shared files: `learn/src/site.js`, `learn/src/site.css`, `learn/build.mjs`, `learn/package.json`, `.github/workflows/learn-site.yml`. Chapter edits are caption, step-number, and company-line changes inside existing `learn/content/chapters/**`. No new syllabus entries were added.
