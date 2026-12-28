# 50: Second look, featured, with a video

Date: 2026-12-28. Status: in review (pull request). Closes #71.

## In plain words

The code review agent is finished and has a new name, "second look". Its demo is live, so it moves
from "In progress" to "Featured", next to the tariff assistant, with a link to try it and a
one-minute video. The video shows only a still picture until someone presses play, so the page
stays as fast as before for everyone who doesn't.

## Plan

1. Move the card to Featured, with facts in the same shape as the tariff card: problem, approach,
   checks, measured, shipped, status. Each one checkable from the project's README.
2. Add an optional video to a card: poster first, video loaded only on play.
3. Check it on a desktop and a phone, and that it plays.

## What was done

- `src/data/projects.ts`: a `Video` type (source, poster, caption, size) and an optional `video`
  on a project. Second look is featured with status `deployed`, its live demo
  (https://a-second-look.vercel.app) and its source under the repository's new name,
  `second-look`. Its old "In progress" entry is gone.
- `src/pages/projects.astro`: a card with a video shows a `<figure>`: the video with controls,
  `preload="none"` (nothing downloads until play), muted, `playsinline` for phones, a fixed width
  and height so the page doesn't jump, a fallback link, and a caption saying it's the scripted
  demo.
- `public/videos/`: the 1.1 MB video and its poster, recorded by `make video` in the second-look
  repository (its build log 20).
- Checked with `npm run build` and the preview: the card on desktop and phone, and the video
  plays.

## Why it says "a scripted Claude"

The demo uses a scripted stand-in, because live runs wait on API billing. The video's own badge
says so, and so does the caption. The "measured" fact says plainly that it hasn't been measured
against the live model yet.

## Questions you could be asked

**Why not autoplay the video?**
Autoplay costs every visitor a megabyte and moves while they're reading. A poster with a play
button costs nothing until someone wants it.

**Why host the video here instead of YouTube?**
No third-party player, no tracking, no ads, and it works the same as every other file on the
site.
