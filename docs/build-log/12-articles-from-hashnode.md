# 12: Articles from Hashnode, two projects and LinkedIn

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

The three articles the owner published on Hashnode in 2024 are now on her site too, in full, looking
like the rest of it. Each one says where it was first published and links there, and search engines
are told Hashnode is the original so neither copy is penalised. Two more pieces of work from her CV
are on the Projects page, and her LinkedIn is linked.

## Plan

The owner asked to add "all the other articles" from her CV. The newest CV (14 December) lists three
under Technical Writing, all on Hashnode. She chose:

- **Full text on the site** (not links out), with the canonical tag pointing to Hashnode.
- **LinkedIn** from the CV: yes.
- **Projects** from the CV: cairo-vm-go and the caching proxy server.

## What was done

- **Fetching:** Hashnode's API now needs a paid plan, so the text came from the blog's public RSS
  feed, which carries each article's full HTML. The feed has exactly the three articles on the CV.
- **Converting** (`scripts/import-hashnode.py`, standard library only): parses the HTML into a tree
  and writes Markdown for the elements the articles use: headings, paragraphs, nested lists, list
  items with and without paragraphs, numbered lists that continue after a paragraph (`start`),
  code blocks with their language, inline code, bold, italics, links, a table, a quote, line breaks
  and images. Dates are converted to Nairobi time, as the author saw them.
- **Images:** the CI/CD article's four images were downloaded into the site, so they don't depend
  on Hashnode, and given descriptions (they had none).
- **Faithful text:** the author's wording is unchanged. Three formatting fixes, none changing words:
  - two headings had literal backticks, now shown as code like the rest of the article;
  - "**Continuous Delivery (CD): i**nvolves": the bold now ends before "involves";
  - a credit, "Diagram: Semaphore", under the one third-party image.
- **Left as written, for the owner to decide:** a "Troubleshooting If you encounter issues:"
  heading (later fixed at her request: the heading is "Troubleshooting", followed by "If you
  encounter issues:" and a two-step list); a link in the pre-commit article whose text is a pre-commit.com address but points to
  githooks.com (later fixed at her request: it now goes to the address it shows, checked to exist); leading spaces inside some code blocks in the Git article. These are the same on
  Hashnode.
- **Tags** chosen by topic (Hashnode's were mostly a writing-challenge tag): git, security, ci-cd,
  docker, fastapi, github-actions, python, code-quality.
- **"First published on Hashnode"** now shows in the meta line of any article with a
  `canonicalURL`, linking to the original. The page's canonical tag already pointed there.
- **Projects:** cairo-vm-go under Open source (three pull requests, all merged in May and June
  2024, checked on GitHub), and the caching proxy server under More projects. (The Open source
  section was then split; see the follow-up.)
- **LinkedIn:** `LINKEDIN_URL` set from the CV: the About page sentence and the footer link.

## Follow-up: one Open source section after all

With cairo-vm-go added, the Open source intro ("Bugs I found, reported and fixed…") no longer
describes every entry: the cairo-vm-go pull requests were a feature, a refactor and docs. The intro
was briefly widened, then the section was split into `# bug fixes` and `# contributions`. The owner
preferred the original: one Open source section with the original intro, cairo-vm-go included.
Each entry's own text says what it was, so cairo-vm-go is still described accurately.

## Follow-up: the About page in the owner's words

The draft About text (written from the site's projects, marked for her to rewrite) was replaced
with the owner's own text, word for word, with links on "projects page", "LinkedIn" and "GitHub".
The page's search description now matches it.

## Why

- **Readers stay on the site,** and all the writing is in one place and one style, like the sites
  the owner admired.
- **The canonical tag** tells search engines which copy is the original, so the duplicate doesn't
  count against either. The visible line is the same honesty for readers.
- **Faithful conversion over tidying.** It's published writing under her name; only formatting
  glitches were fixed, and everything else is listed for her.

## How it was checked

- The converter's output read in full before copying, compared with the original HTML wherever
  something looked off. One bug found and fixed: numbered steps restarted at 1 because the
  `start` attribute was ignored.
- `npm run build`: 8 pages. In the built CI/CD page: the meta line, the canonical tag to Hashnode,
  4 images with descriptions, 13 highlighted code blocks.
- Screenshots: the home list, the CI/CD article's diagram and credit, the new Projects entries.
- LinkedIn appears on the About page and in the footer.

## Learnings

1. **APIs close; feeds stay.** RSS still gives full article text when the official API is paywalled.
2. **Convert, then read every line.** The one real bug (restarted numbering) only showed when
   reading the output against the source.
3. **Separate the author's choices from glitches.** Fix only what's clearly formatting; list the
   rest for the author.

## Questions you could be asked

- **Isn't republishing bad for search?** Not with a canonical tag: it tells search engines the
  Hashnode copy is the original.
- **How did you move the articles?** From the blog's RSS feed, converted to Markdown with a small
  script, reviewed line by line against the original.
