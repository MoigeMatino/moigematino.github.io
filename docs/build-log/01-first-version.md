# 01: First version, built and previewed locally

Date: 2026-12-21. Status: done on the laptop; not published (the owner chose to build locally
first).

## In plain words

This is the first version of my personal website. It has a short introduction, my articles in a
list, a page for each article, a page of projects and an about page. It looks the same calm way on
every page: one column of text, one font, black on white with a teal accent, and a dark version
for people whose phones or laptops are set to dark mode. It costs nothing to run. It isn't on the
internet yet; it runs only on my laptop until I decide to publish it.

## Plan

From [PLAN.md](../../PLAN.md), with the owner's choices:

- Feel: "quiet, with warmth" (erikbern.com's simple list, plus taniarascia.com's intro, projects
  page and table of contents).
- Font: Figtree, the same as tariff-rag (replaced by JetBrains Mono in 02). Accent: deep teal.
- Projects: tariff-rag, the open-source fixes (supabase-py, nats.py), the content scheduler as
  planned, and claude-code-review-agent, Peak Performance, PulseCheck, AfroBites, the DSA
  repository and the FastAPI WebSockets dashboard.
- Free options only; build locally first, create the GitHub repository later.

## What was done

- Started from Astro's official blog starter, then removed its sample posts, pictures and fonts.
- **Home page:** intro, then every article (title, Draft label, one-line summary, date).
- **Article page:** title, date, reading time, tags; a contents list when an article has five or
  more sections; the text; a note about me; links to the previous and next article.
- **Projects page:** grouped as Featured, Open source, More projects and In progress, read from
  one data file, so adding a project is adding one entry.
- **About page:** a first draft for the owner to rewrite in her own words.
- **Across the site:** Figtree (copied from tariff-rag, with its licence), light and dark mode from
  the reader's device setting, code colours that follow the mode, RSS feed, sitemap, link
  previews for LinkedIn and X using each article's chart, a teal "A" icon.
- **Articles 2 and 3** moved over from tariff-rag with their charts, marked Draft, dated 22 and 29
  December (planned dates; change when they're published). Article 3's link to article 2 now
  points to the article on this site.

## Why

- **Astro's starter** already had RSS, a sitemap and Markdown articles, which are most of the work.
- **No toggle for dark mode:** following the device setting gives readers dark mode without any
  JavaScript, and keeps the site at zero scripts.
- **Drafts are labelled, not hidden:** while building locally, it's more useful to see the
  articles on the site. Before publishing, each draft is either published (label removed) or kept
  back.
- **Node 24 pinned:** the current Astro needs Node 22 or newer; the laptop's default is Node 20,
  and Node 24 was already installed through fnm.

## How it was checked

- `npm run build`: 5 pages, RSS and sitemap built with no errors.
- Screenshots of the home page, an article and the Projects page in light and dark mode, and an
  article at phone width.
- **Found and fixed:** the space between the header and each page's heading was missing, because
  the shared `.wrap` rule (which sets side padding) was overriding the `main` rule's top and bottom
  padding. The rule now targets `main.wrap`.
- **A screenshot limit, not a bug:** headless Chrome won't draw a window narrower than 500 pixels,
  so a 390-pixel "phone" screenshot came out cropped. At 500 pixels the page fits exactly.

## Learnings

1. **Check which CSS rule wins.** Two rules with the same strength: the one with a class beats the
   one with only an element name, whatever order they're written in.
2. **A starter is a head start, not a design.** Most of the work was removing what didn't fit:
   sample posts, placeholder images, the starter's font and icon.
3. **Keep content in data, not markup.** The projects list as one data file means the page never
   needs editing to add a project.

## Open items

- **For the owner:** rewrite the About page and check the intro in your own words; confirm the name
  shown on the site (it says "Agatha Makori"); add your LinkedIn address in `src/consts.ts`.
- ~~Peak Performance's role.~~ **Answered:** the owner was the sole developer; the entry says so
  and is marked "Improvements in progress", since it's the next project to rework after tariff-rag.
  No links yet: the repository is private and its old deploy address returns 404.
- **For the owner:** check the other project descriptions.
- Publishing (next milestone): create the `moigematino.github.io` repository, add a GitHub Actions
  workflow that builds and deploys to GitHub Pages, decide what happens to the Draft articles.
- Later: an email list, comments, topic collections, once there's more writing.

## Questions you could be asked

- **Why build your own site instead of only posting on Medium or dev.to?** The address is mine for
  good, search engines credit my site as the original, and it shows I can build and run something
  myself. The platforms still get copies, pointing back here.
- **Why Astro?** It turns Markdown into plain, fast pages and sends no JavaScript by default, which
  suits a reading site. Its blog starter already had RSS and a sitemap.
- **How much does it cost?** Nothing: Astro is open source, and GitHub Pages and GitHub Actions are
  free for public repositories.
- **How does dark mode work?** The site reads the visitor's device setting with a CSS media query
  and swaps a handful of colour variables. No script, no flash of the wrong colours.
