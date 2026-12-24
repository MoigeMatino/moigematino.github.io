# 47: Fixes from the December review

Date: 2026-12-24. Status: in review (pull request). Closes #65.

## In plain words

Agatha shared an outside review of the site. Each finding was checked before acting. Two were
real bugs, fixed here: the beliefs on the About page read as one run-on sentence to anything that
reads the text rather than looks at it, and the tariff-rag card's "Deployed" was ambiguous. The
tariff-rag README, which disagreed with the card, is fixed in its own repository.

## The review's findings, checked

| Finding | Checked | Outcome |
|---|---|---|
| tariff-rag: card says deployed, 169 tests; README says not live, 167 | README out of date: 169 tests collected; `/health` OK; `/ask` answers 503 "The answering service isn't set up yet" (no key) | README fixed in tariff-rag; card reworded |
| Beliefs run together ("good manners.With money") | True in the page text: Astro drops the line break between `<strong>` and `<span>`; on screen they're separate lines | A space added to all nine |
| Professional experience undersold | Written before the "at work" section (#62) went live; a start year would still help | Waiting on Agatha |
| Too many older projects | Fair; a curation decision | Waiting on Agatha |
| A visible CV route | Depends on whether she wants a CV public | Waiting on Agatha |
| Manual checks: widths, keyboard, reduce motion, links | Done in #18 (build log 41) | |
| No-JavaScript check | Done here: every page shows its heading, text and navigation at 390 and 1280 px, no sideways scroll; the theme switch and terminal stay hidden, as intended | |
| Screen reader on a real device | Not possible here | Agatha, when she can |

## What was done

- `about.astro`: `{' '}` after each belief's claim, so the text reads "good manners. With money".
- `projects.ts`, the tariff-rag card: "Deployed on Render. Live answers switch on once the
  production API key is added; the answer evaluation runs then." and "A 30-question answer
  evaluation is built; it hasn't been run against Claude yet."

## Learnings

1. **Check the page as text, not only as pixels.** The beliefs looked right in every screenshot;
   the run-on was only visible to screen readers, copy-paste and search engines.
2. **Two documents describing one thing drift.** The card was updated as the deployment moved on;
   the README wasn't. Status belongs in one place, or both get checked together.

## Questions you could be asked

- **Why did the space disappear?** Astro compresses HTML and removes whitespace between elements on
  separate lines. An explicit `{' '}` keeps a space where the meaning needs one.
