# 54: The tariff assistant gets a demo video and a working link

Date: 2026-12-31. Status: in review (pull request). Closes #84.

## In plain words

The tariff assistant was the only featured project without a video, and its link showed "the
answering service isn't set up yet", because live answers wait on the API key. Its card now has a
40-second video, and the link opens the demo, which answers four questions and says the answers
are scripted.

## What was done

- `public/videos/`: the video (1.5 MB) and poster, from `make video` in tariff-rag (#14 there).
- The "Live demo" link goes to `/?demo`; the status fact says what the demo is; tests 169 → 175.
- Checked with `npm run build`.
- Merge only after tariff-rag #14 is deployed, so the link has something to show.

## Questions you could be asked

**Why link to scripted answers?**
Because they're labelled. The search and checks in the demo are the real ones; only the
answer-writing step, which needs the API key, is scripted. That's better than a link that shows an
error.
