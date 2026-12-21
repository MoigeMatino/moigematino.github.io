# 10: `cd ../` and clickable breadcrumbs

Date: 2026-12-21. Status: the breadcrumbs stay; `$ cd ../` was removed at the owner's request
(see 11).

## In plain words

On an article, `$ cd ../` now takes you back to the list of all articles. In a terminal that
command means "go up one folder", and that's exactly what it does here. The path in the title bar,
like `~/writing`, is also clickable now: `~` takes you home and `writing` to the articles.

## Plan

The owner asked whether `cd ../` could be used for "previous". My view: `cd ../` means *up*, not
*back*, so using it for the previous article would mislead anyone who knows terminals. It fits
"back to all writing" exactly, because articles live under `~/writing`. Agreed plan:

- `$ cd ../` on article pages, at the top and at the end, going to the list of articles.
- The prompt's path as breadcrumbs.
- Previous and next stay in words.
- Not on Projects or About: they're already top level, and the red dot and the prompt go home.

## What was done

- **`CdUp.astro`:** a link written as `$ cd ../`, with a plain label for screen readers and a tooltip
  ("Back to all writing"). Secondary-text colour, turning blue with `../` underlined on hover.
- **On articles** (`BlogPost.astro`): beside `$ cat writing/<slug>.md` at the top (pushed right on
  wide screens, below it on phones), and as the last line of the article after the previous/next
  links, under a dashed rule. Both go to `/#writing`, the list on the home page.
- **Breadcrumbs** (`Header.astro`): the prompt is now a breadcrumb `nav`. `agatha@makori` and `~`
  link home; the folder after `~` links to its section (`writing` to `/#writing`; `projects` and
  `about` to their pages, marked as the current page). Links underline on hover.
- **Fixed on the way:** the Header's styles for `nav` were written for the main menu and also hit
  the new breadcrumb `nav`, spreading the prompt out (`agatha@makori : ~ / writing $`). The menu has
  its own class now.
- **Fixed, older bug:** "follow along with RSS" rendered as "withRSS", because the build trims the
  line break before a link. An explicit space fixes it; no other line had the same pattern.

## Why

- **Commands should mean what they say.** The site borrows terminal language, so it has to use it
  correctly. Someone who knows `cd ../` gets exactly what they expect.
- **Breadcrumbs are a familiar way up.** The prompt already showed where you are; making it
  clickable costs nothing and helps anyone who reached an article from a search.
- **End-of-article navigation matters most.** That's where readers decide what to do next.

## How it was checked

- `npm run build`: no errors.
- The link targets read from the page: on an article, prompt `agatha@makori` → `/`, `~` → `/`,
  `writing` → `/#writing`; both `cd ../` links → `/#writing` with the label "Back to all writing".
  On Projects, `projects` → `/projects/`, marked as the current page.
- Screenshots: the article top in light and dark, the article end, and phone width.

## Learnings

1. **Element selectors in a component are wider than they look.** A rule for `nav` meant "the menu"
   until there were two navs. Classes say what's meant.
2. **Borrowed vocabulary has to be used precisely.** A terminal theme invites people who know the
   commands; one wrong meaning breaks the spell.

## Questions you could be asked

- **Why `cd ../` and not a back button?** It's the site's language, and it means precisely "up one
  level", which is where it goes. Previous and next articles stay in plain words, because no
  command means that.
- **Is it accessible?** They're ordinary links with plain labels ("Back to all writing"), and the
  breadcrumb is a labelled navigation landmark.
