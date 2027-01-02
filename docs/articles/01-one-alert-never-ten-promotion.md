# PulseCheck article 1: posts and publishing notes

Article: [src/content/blog/one-alert-never-ten.md](../../src/content/blog/one-alert-never-ten.md).
It goes live on the site by itself on **Friday 8 January 2027** (future `pubDate`; the site rebuilds
every morning at 03:00 UTC). Site URL: https://moigematino.github.io/blog/one-alert-never-ten/

On the day:
1. Check the article is live at the URL above.
2. Cross-post to dev.to and Hashnode with the canonical URL set to the site URL (dev.to:
   `canonical_url` in the front matter; Hashnode: "Are you republishing?" in the post settings).
   Medium: import the site URL, which sets the canonical link itself.
3. Post on LinkedIn and X with the image and the site URL.

Image for the posts: `src/content/blog/images/one-alert.png` (2400x1350, the 16:9 size LinkedIn
and X show in full). Its source is a small HTML drawing; every number in it matches the
article: checks every 5 minutes, a 5-minute threshold, a 30-minute recovery window.

dev.to tags: `backend`, `python`, `reliability`, `distributedsystems`.

## LinkedIn post

> A website monitor that emails you every time a check fails will teach you to ignore it within a
> week.
>
> PulseCheck checks each site every 5 minutes, so an hour's outage is 12 failed checks. I wanted one
> "down" email and one "back up", however long it lasts and however much it bounces.
>
> Three things got it there:
> 1. Checks feed incidents, with a threshold and a 30-minute recovery window, so blips and bounces
>    don't become emails.
> 2. Every alert has a key that's unique in the database. Retries and overlapping checks can't queue
>    a second one, because the table won't hold it.
> 3. Alerts are saved in the same transaction as the check, and a sweep re-sends anything that died
>    between "saved" and "sent" (the transactional outbox). During testing, a crash left an alert
>    stranded exactly there, and the sweep delivered it.
>
> Uber and Meta have written about the same problem at a far larger scale. None of their queues
> promise exactly-once delivery either. The receiver has to make that promise, with a key it checks.
>
> I also wrote down where mine still falls short: <link>
>
> #BackendEngineering #Python #Reliability #DistributedSystems

## X thread

1. A monitor that emails on every failed check teaches you to ignore it. How I got PulseCheck to
   one "down" email and one "back up", however long the outage lasts and however much it bounces 🧵
2. Checks feed incidents. One failure is a blip and sends nothing. "Back up" waits until the site
   has stayed up for 30 minutes, so a bouncing site is still one incident.
3. The code that decides "send the down alert now" runs more than once: retries, overlapping
   checks. So "never twice" lives in the database: a unique key per alert, like Stripe's
   idempotency keys.
4. Saved and sent are two systems. Alerts are saved in the check's transaction, and a sweep
   re-queues anything that never reached the queue. A real crash stranded one, and the sweep sent
   it.
5. What I learned from Uber's and Meta's write-ups: queues give you at-least-once. Exactly-once is
   built by the receiver. The full piece, including where mine still falls short: <link>
