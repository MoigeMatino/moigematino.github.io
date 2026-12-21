# Personal site: plan

Written 2026-12-21. Nothing is built yet.

## In plain words

A personal website that is mostly your writing: a short line about who you are, then your articles,
newest first, and a page of the things you've built. Every article is first published here, on an
address that belongs to you. dev.to, Hashnode and Medium then carry copies that point back to it,
so your site gets the credit when people search. It costs nothing: every part of this plan is free.
It's always on, and loads instantly.

## What it's modelled on

Two sites you picked, which pull in different directions:

| | erikbern.com | taniarascia.com |
|---|---|---|
| Home page | A plain list of posts, newest first: title, date, a paragraph, "Read more" | An intro, latest posts with images and tags, collections, series, projects |
| Articles | One narrow column, date, tags, related posts, email signup | Table of contents in a sidebar, tags, previous/next, author note, subscribe |
| Extras | Very few | Colour themes, dark mode, many footer links |
| Feel | Quiet, about the writing | Rich, a full personal brand |

**The suggestion is to start like Erik and borrow a few things from Tania**: her intro, her projects
page with Article, Demo and Source links, and her table of contents on long articles. With two or
three articles, Erik's simplicity looks deliberate, while Tania's sections would look empty. Her
extras (shelves, series, themes) can come when there's enough writing to fill them.

## Version 1

**Home page**
- One or two sentences about you: who you are and what you write about (AI you can trust, for
  real people, from Kenya).
- Articles, newest first: title, date, a one-line summary.

**Article page**
- One readable column, about 70 characters a line.
- Title, date, reading time, tags.
- A table of contents on long articles (Tania's), shown at the top on phones.
- Images and charts at full column width; code blocks that read well.
- At the end: a short note about you, links to the next and previous article, and "Follow along"
  (RSS now; an email list later if you want one).

**Projects page** (Tania's idea)
- One entry per project: what it does in a sentence, then links: Article, Live demo, Source.
- tariff-rag first. The content scheduler when it exists. Your open-source contributions if you
  want them here.

**About page**
- A short story of your work, what you're interested in, how to reach you (LinkedIn, GitHub,
  email if you want it public). A link to your CV if you want one.

**Across the site**
- Light and dark mode that follows the reader's device setting (no toggle needed in version 1).
- RSS feed and a sitemap, so readers can subscribe and search engines find every article.
- A preview image per article for LinkedIn and X (the charts we already make fit this).
- Fast: no tracking scripts, no heavy frameworks in the page.

## How it's built

- **Astro** turns Markdown articles into a plain, fast website. Articles stay Markdown files, as
  they are now in tariff-rag, so moving them over is copying files and fixing image paths.
  Astro's official blog starter already has the list, the article page, RSS and a sitemap.
- **GitHub Pages** hosts it, free, built automatically by GitHub Actions on every merge to `main`.
- **A repository of its own** (for example `MoigeMatino/site`), with the same habits as tariff-rag:
  a branch and pull request per change, `make check` (build, broken-link check, spelling of the
  article Markdown), and a build log.
- **The address is `moigematino.github.io`**, free from GitHub. (The owner wants free options only,
  2026-12-21, so no paid domain.) A paid domain can be added later without rebuilding anything; old
  links would then redirect.
- **Everything is free:** Astro (open source), GitHub Pages and GitHub Actions (free for public
  repositories), RSS. If an email list is wanted later, pick a free tier (Buttondown is free up to
  100 subscribers; Substack is free). Comments, if ever, through giscus, which uses GitHub
  Discussions and is free.

## The articles and their "original" address

Search engines credit the copy marked as the original (the canonical link).

- **If the site is live before article 2 is published:** publish on the site first; dev.to,
  Hashnode and Medium point back to it.
- **If article 2 goes out on dev.to first** (this week, as planned): that's fine. dev.to lets you
  change an article's canonical link later, so once the site is live, the dev.to copy can be
  changed to point to the site. Hashnode lets you edit it too. Medium's imported copy can't easily
  be changed; it would keep pointing to dev.to.

## Design

- Your own look, not a copy of either site: their structure, your type and colours.
- Typography: one clean sans-serif for everything (Figtree, as on tariff-rag, would tie your work
  together), or a serif for the article text if you want a more bookish feel. Decide with a quick
  side-by-side of a real article in each.
- Colour: mostly black on white (and white on near-black in dark mode), with one accent colour for
  links. Pick yours; it doesn't have to be NCBA's.

## Milestones

0. **Decisions:** repository name, accent colour, font, what goes on About.
1. **Skeleton:** Astro blog starter, your name and intro, deployed to GitHub Pages. Live, even if
   empty.
2. **Articles:** move articles 2 and 3 over with their images; RSS, sitemap, preview images.
3. **Projects and About pages.**
4. **Design pass:** typography, colour, dark mode, phone layout; checked with screenshots.
5. **Point everything at it:** canonical links on dev.to and Hashnode, the tariff-rag footer and
   README, your LinkedIn and GitHub profiles.
6. **Later:** table of contents, email list, collections by topic (Tania's shelves) once there are
   enough articles, and the content scheduler publishing here first.

## Decisions for you

1. **Repository name:** `moigematino.github.io` (the site lives at that address).
2. **Font:** Figtree like tariff-rag, or a serif for reading?
3. **Accent colour.**
4. **Which projects to list:** tariff-rag; the content scheduler once built; your open-source work
   (nats.py, supabase-py)?
5. **Email list now or later?** RSS is enough to start; any list would be on a free tier.
