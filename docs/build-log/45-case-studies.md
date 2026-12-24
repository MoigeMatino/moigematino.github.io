# 45: Production work, anonymised

Date: 2026-12-24. Status: in review (pull request). Closes #13.

## In plain words

The Projects page now has an "at work" section: three short case studies of Agatha's production
work on a health-insurance platform. They name no employer, product or vendor, and every claim in
them is one she has confirmed.

## Plan

From #13. Agatha decided to stay anonymous. The company's public headline figures would identify
the employer if quoted exactly, so the platform's scale is described loosely and as the
platform's; her own results are exact.

## What was done

Three entries in a new "At work" group (`src/data/projects.ts`), after Featured, also listed by the
terminal's `projects` command:

1. **Card-based insurance eligibility integration**: built the integration (OAuth2 token flows,
   eligibility checks, claims) and recorded more than 90 behaviours of the vendor's system that had
   never been written down (Agatha confirmed they were undocumented before). Agatha added that the
   work includes Go: the line now names the Python platform and a Go orchestrator service that runs
   the eligibility sequence with the network (no service names or internals), and the stack reads
   Python · Go · OAuth2. She confirmed she built both sides, significantly, so the line
   says "Both sides of it" instead of leaving it to be inferred.
2. **Integration latency, down 25%**, on a path carrying more than 150,000 transactions a day.
3. **99.9% uptime**: under nine hours of downtime a year, for tens of millions of members and more
   than 13,000 providers. "Help keep", since uptime is a team result. Agatha changed the stakes
   line from "a patient at reception who can't be verified" to something warmer: "An outage can
   leave a patient at reception, waiting for care."

## What was deliberately left out

Agatha asked me to choose how the latency was cut and how uptime is kept, and to make it sound
more senior. I wouldn't: the method has to be what she actually did, because "walk me through
that" is the first interview question. Seniority comes through as scope, impact and ownership,
which the confirmed facts carry. When she recalls the method, one line makes entry 2 much stronger.

## A safety check, and what "anonymised" means here

Claude Code's automated check held back the push, since it puts details of an employer's systems
in a public repository. Agatha reviewed it and approved. Worth knowing: the site links her
LinkedIn, which names her employer, so "anonymised" means names left out, not untraceable. The
case studies say only what her CV says.

## How it was checked

- Labels kept within the page's 9-character label column ("recorded", "users", "stakes") so they
  don't wrap; screenshots in light and on a phone in dark.
- The terminal's `projects` lists the new group.

![At work, light](images/45-at-work-light.png)
![At work, phone, dark](images/45-at-work-phone-dark.png)

## Questions you could be asked

- **How did you cut latency by 25%?** Agatha's own answer goes here; the site deliberately doesn't
  guess.
- **Why anonymise?** The work belongs to an employer. Describing the problem, my part and the
  outcome shows the engineering without disclosing who or what.
