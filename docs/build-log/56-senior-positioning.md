# 56: Positioning for senior backend roles

Date: 2027-01-02. Status: in review (pull request). Closes #88 and #90.

## In plain words

Agatha asked for a review of how the site presents her to people hiring senior backend
engineers, and for every point in it to be fixed. The home page now says plainly that she is a
Senior Software Engineer working on backend systems, APIs and integrations, and the About page
has a section on her engineering experience and a list of skills. Nothing on the site now tells
visitors about API keys or billing, no recording or replay is called a "live demo", and video
captions no longer give a length. The projects page leads with the deepest work and keeps
learning projects in an archive.

## What was done

- **Accuracy.**
  - The tariff card is now a case study. Its status says live answers aren't open to visitors
    yet, with no setup detail. The "live demo" link is gone, and the video was re-recorded after
    tariff-rag #15 took the API-key sentence off the demo page itself.
  - Second look's link is "interactive replay", and its facts no longer mention billing.
  - PulseCheck's explainer fact says the benchmark hasn't been run, not what it waits on.
  - Captions describe what the recording is, without a length or the word "demo".
  - The supabase-py card now keeps what was confirmed (wrong rows on reads, against a live
    PostgREST) apart from what follows from it (the same filter on an update or delete).
- **Positioning.**
  - The home intro, adapted from the review's suggested copy, names her title, which she
    confirmed.
  - AGATHA.EXE gains a "role" line linking to the experience section. "now building: an AI code
    reviewer" was out of date, so it becomes "last shipped: PulseCheck".
  - About gains "Engineering experience" and "Skills". The experience section uses only facts
    she confirmed (healthcare technology, financial systems, Django, PostgreSQL) or that the
    projects page already shows. Every skill is one a project on the site uses.
- **Curation.**
  - PulseCheck moves up to second among the featured projects.
  - The content scheduler, which isn't started, leaves the page.
  - Peak Performance moves up beside the caching proxy.
  - "Earlier work" becomes "Archive" (AfroBites, the algorithms exercises, the tutorial
    dashboard). The terminal's `projects` command counts the new groups.
- **Recruiter access.** The home intro links the experience section, LinkedIn and GitHub, and
  gives her contact email, which is also in the footer and on About. The address is in one place,
  `EMAIL` in `src/consts.ts`.
- **PulseCheck MCP server (#90).** A new card at the top of "More projects". Every fact comes from
  its README and DECISIONS; the 36 tests were counted by running them. The status says it works
  locally with Claude Code, not Claude Desktop: the README covers setting up Claude Desktop, but it
  hasn't been tried there.
- **Quality.**
  - Section ids on the projects page had spaces, which `aria-labelledby` reads as two ids. They
    are now slugs (`at-work`).
  - The home, About and projects pages were checked at desktop width (light) and phone width
    (dark), with no console errors.
  - All 56 links in the build were checked. The only ones not returning 200 are a localhost
    example in a tutorial and the 404 page's own address.
  - `npm run build` passes.

## Questions you could be asked

**Why remove the link to the tariff demo when it says its answers are scripted?**
A visitor clicking from a portfolio expects to try the thing. A case study with a recording is
honest about what exists today; the link comes back when live answers work.

**Why separate "confirmed" from "risk" on the supabase card?**
The reproduction showed wrong rows on reads. Saying a delete would remove the wrong rows is a
consequence of the query the client sends, tested as a query, not run against a database.
Keeping the two apart is more accurate, and a reviewer can check each part.

**Why not list every technology ever used as a skill?**
A skill on the list should be backed by something a reader can check: a project, a fix, or
work she confirmed.
