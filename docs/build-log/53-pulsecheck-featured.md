# 53: PulseCheck is featured, and live

Date: 2026-12-31. Status: in review (pull request). Closes #80.

## In plain words

PulseCheck, my website and certificate monitor, has been rebuilt and is now running live for free.
Its card on the Projects page moves up to Featured, beside the tariff assistant and Second look,
with a link to the live app and a 47-second video of it.

## What was done

- Moved the card from "More projects" to Featured: status `deployed`, links to the live app
  (https://pulsecheck-ytvr.onrender.com) and the source.
- Rewrote its facts from the pulse-check repo: the problem, how incidents keep alerts quiet, the
  dashboard's first line, the $0 hosting, and the test counts (242 Python, 26 page tests, from
  `make check` on 31 December 2026). RabbitMQ is gone from the stack: the revamp uses Redis
  locally and no queue at all on the free host.
- `public/videos/`: the 1.2 MB video and its poster, recorded by `make video` in pulse-check, in
  the dashboard's full-screen look.
- Checked with `npm run build`.

## Why

The card still said "revamp planned" with a stack the project no longer uses. The site's rule is
that every status matches the live service or GitHub.

## What's left

The headline numbers (false alarms, how fast alerts arrive) stay in #79: they need two weeks of
real checks first. The dashboard will also be redesigned later; the video is retaken then.

## Questions you could be asked

**Why feature it now, before the numbers?**
It's live and anyone can try it. The card says plainly that the measurement comes next, rather
than showing numbers that don't exist yet.

**How does it run for free?**
A free Render web service and Neon's free Postgres. Render's free plan has no background worker,
so a GitHub Actions schedule calls a token-protected endpoint every 5 minutes, and the checks run
inside the web process.

## Follow-up (#82): decisions, not features

Agatha asked whether the card reads as senior work. It didn't: it listed features and a test
count. The facts now lead with decisions and how it holds up: the flapping-window trade-off, alerts with unique keys and a sweep for lost ones, retries with
exponential backoff and full jitter, the SSRF guard that runs before every request and redirect,
per-user queries, and an AI explainer that is never shown without real citations. Each was
checked in the pulse-check code first (`app/tasks/uptime_monitor.py`, `notifier.py`,
`app/alerts.py`, `app/utils/network.py`, `app/explainer/claude.py`). Agatha left out the line
about the broken first version.

**Why "full jitter"?** If many checks time out together, retrying all at once (or at the same
fixed delays) hits the slow site again at the same moment. A random delay between zero and the
backoff spreads them out.
