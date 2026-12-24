# 40: Publishing "Teach an AI", and scheduling "Every bank fee"

Date: 2026-12-24. Status: in review (pull request). Closes #14, with #52.

## In plain words

The article on teaching an AI to say "I don't know" goes live today. The one on bank fees is set
for Tuesday 5 January 2027 and will publish itself that morning: the site now rebuilds every day,
and an article dated in the future stays hidden until its day comes.

## Plan

Agatha: "Teach an AI" today; the other "when you deem best". Chosen: Tuesday 5 January. 29
December, the date in the draft, falls in the week between Christmas and New Year, when few
people read; by the 5th people are back at work and looking at what the holidays cost, which suits
an article about paying more in fees than you need to.

## What was done

- "Teach an AI to say I don't know": `draft` removed, dated 2026-12-24. Its "article" link on the
  tariff-rag project card now appears, as planned in #14.
- "Every bank fee one question away": `draft` removed, dated 2027-01-05.
- **Scheduling**: `allPosts()` leaves out articles dated after the build, as it does drafts (both
  still show in `npm run dev`). Everything that lists articles uses it: home, projects, the
  terminal's article search, RSS and the article pages themselves, so a scheduled article can't
  leak through any of them.
- **The daily rebuild**: the deploy workflow also runs every day at 03:00 UTC, 06:00 in Nairobi.
  The article dates are read as midnight UTC, so the 06:00 build on the 5th publishes it.
- README explains how to schedule an article.

## How it was checked

- Built: `teach-an-ai-to-say-i-dont-know` is in the site, on the home page and in RSS; the bank-fee
  article is in none of the site, RSS or projects page.
- Back-dated the bank-fee article to yesterday and rebuilt: it appeared. Restored the real date
  and rebuilt: gone again.

## Learnings

1. **A static site can't publish on a date by itself.** It's built once and served as files, so
   something has to rebuild it on the day. A daily scheduled build is the smallest way to do that.
2. **GitHub turns off scheduled workflows in a public repository after 60 days with no
   commits.** Writing regularly keeps it on; if it's ever turned off, the Actions tab has a button
   to turn it back on.

## Questions you could be asked

- **How do you schedule posts on a static site?** Hide anything dated in the future at build time,
  and rebuild every day, so the first build on the date includes it.
