---
title: "One alert, never ten"
description: "A website monitor that emails on every failed check teaches you to ignore it. How PulseCheck sends one 'down' and one 'back up', and why the database, not the queue, keeps that promise."
pubDate: 2027-01-08
tags: [backend, reliability, python]
image: ./images/one-alert.png
---

A monitor that emails you every time a check fails will, within a week, teach you to ignore it.

PulseCheck, the website monitor I've been rebuilding, checks each site every 5 minutes. A site that
is down for an hour fails 12 checks in a row. Email on each failure and that's 12 messages about one
problem. If the site is struggling rather than dead, answering one check and timing out the next,
it's worse: every change between up and down looks like news.

What I wanted was simple to say. One problem, one "down" email, one "back up" email, however long
it lasts and however much it bounces. Getting there took three ideas, and the last one is the one I
think matters most: a promise like "never twice" has to live in the database, because the queue
can't keep it.

![An hour of checks, with failures and a bounce, collapsing into one incident and two emails](./images/one-alert.png)

## Checks become incidents

The first idea is to stop alerting on checks at all. Checks feed *incidents*: a period when
something was wrong, from the first failure to a confirmed recovery.

- An incident opens on the first failed check.
- It becomes "recovering" on the first good one.
- It only counts as resolved once the site has stayed up for 30 minutes. If the site goes down
  again inside that window, the same incident reopens and counts the bounce.

On top of that sits a threshold. A "down" alert goes out only once the incident has lasted 5
minutes, so a single failed check, which is often just a blip, sends nothing at all. "Back up" goes
out when the incident resolves, and only if "down" went out.

Both numbers cost something, and I'd rather say so. A 5-minute outage is reported up to 5 minutes
late. The "back up" email waits half an hour after the site recovers. A longer window means fewer
messages but later news. Thirty minutes is a common middle ground, and it's one constant in the
code, so it's easy to change.

The tests for this read like the promise itself: `test_a_long_outage_still_alerts_once`,
`test_flapping_alerts_once_and_says_back_up_once`, `test_a_blip_never_alerts_not_even_back_up`.

## Deciding once isn't enough

Working out *when* to alert is the easy half. The hard half is that the code deciding it runs more
than once. Checks get retried. Two checks for the same site can overlap. A worker can crash halfway
and run again. Each time, the code looks at the incident and asks "should I send the down alert
now?", and each time the honest answer is yes.

So the rule moved out of the code and into the database. Every notification gets a key that
describes what it is, such as `incident:42:email:down`, and that column is unique. The code checks
for the key before saving, and if two runs race past that check at the same moment, the database
refuses the second row. A retry, a flapping site or an overlapping check can't put a second "down"
email in the queue, because the table won't hold one.

<aside class="pull-quote" aria-hidden="true">"Never send twice" went from a hope to a database rule.</aside>

Payment companies solved this long ago, because for them a duplicate is a double charge. Stripe's
API lets the client send an idempotency key with each request. In Brandur Leach's post on
[designing APIs with idempotency](https://stripe.com/blog/idempotency), if a request fails on the
network, "you can safely retry it with the same idempotency key, and the customer is charged only
once." My key does the same job on the inside of my own system, where I'm both the client and the
server.

## The gap between saved and sent

The second idea is about a gap every system like this has. A check finishes, the incident is
updated, and an email needs to go out. Saving and sending are two different systems: PostgreSQL and
a Redis queue. Whichever order you do them in, something can die in between.

- **Send first, save after**, and the save can fail. Now you've emailed about a check that, as far
  as the database knows, never happened.
- **Save first, send after**, and the process can die after the commit and before the email is
  queued. The alert is lost, and nothing knows it's missing.

The fix is the *transactional outbox* pattern. The check saves its result, its incident and the
notification in one transaction, so they exist together or not at all. Only after the commit is the
notification handed to the queue. And every few minutes, the scheduler looks for notifications that
were saved but never queued, and queues them. As the pattern's
[description on microservices.io](https://microservices.io/patterns/data/transactional-outbox.html)
puts it, the message is stored "as part of the transaction that updates the business entities", and
"a separate process then sends the messages". The database becomes the record of what still needs
to be sent.

I'd like to say I added the sweep because I'm careful. Really, I added it because the gap is real,
and then the gap proved it. During the first end-to-end run, with the whole stack up and a site
with an expired certificate, the certificate alert was saved, and then the process crashed before handing
it to the queue. The bug was mine: the code read each notification's id after its database session had
closed, and my tests hadn't caught it because their sessions were more forgiving than
production's. After the fix, I didn't have to do anything about the stuck alert. The sweep found it
and sent it.

## When the email provider is down

The third idea is about what happens when sending fails. Email providers have bad minutes. When a
send fails, PulseCheck saves the error, waits, and tries again, up to five times, with the wait
doubling each time.

Doubling alone has a problem, though. If one provider outage fails a hundred alerts at the same
moment, they all wait 30 seconds, all retry together, all fail together, and all wait 60 seconds.
Marc Brooker showed this in the AWS post
[Exponential Backoff and Jitter](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/):
with plain backoff, "there are still clusters of calls". His answer: "The solution isn't to remove
backoff. It's to add jitter." Pick the wait at random between zero and the doubled limit, and the
retries spread out. In his simulation with 100 competing clients, that cut the number of calls "by
more than half".

So each retry waits a random time between 0 and 30 seconds, then 0 and 60, and so on. One
exception: if the server has no email set up at all, retrying won't help, so it fails at once and
saves the reason.

## What the big systems do

None of this is new, and it's reassuring to see the same shape at a much larger scale. Uber's
engineering team described how they
[reprocess failed messages with Kafka](https://www.uber.com/blog/reliable-reprocessing/): a failed
message goes to a retry topic, "each subsequent level of retry consumers can enforce a processing
delay", and at the end of the line is a dead letter queue, so one bad message doesn't block the
rest. Meta's distributed queue, [FOQS](https://engineering.fb.com/2021/02/22/production-engineering/foqs-scaling-a-distributed-priority-queue/),
marks items as "delivered" in the database "to avoid double delivery", and hands an item out again
if the consumer doesn't confirm it in time, so a crashed consumer doesn't lose work.

What stood out to me is what none of these promise. FOQS offers at-least-once delivery, which
means an item can be delivered again. The outbox pattern's own page warns that the relay "might
publish a message more than once", and that the consumer "must be idempotent". At every scale, the
queue gives you *at least once*. *Exactly once* is something the receiving side builds, with a key
it checks.

## Where mine still falls short

"Never twice" is the goal, and I want to be exact about where it isn't quite true.

- The sweep re-queues anything unqueued after 5 minutes. A notification stuck behind a very busy
  queue for longer than that can be queued twice. The sending task skips anything already marked
  sent, so a duplicate email would need two workers picking up the same notification at the same
  moment. Unlikely, but possible.
- The last gap is the email provider itself. If it accepts a message and the connection drops
  before it says so, my side sees a failure and retries, and the person gets a second copy. Nothing
  on my side can close that one.

Both are written down in the project's decision log, with what they cost. I'd rather a reader find
them there than find them in their inbox.

## For the builders

The whole "never twice" rule is a unique column and a check before insert:

```python
key = f"incident:{incident.id}:{channel}:down"
if not db.exec(select(Notification).where(Notification.dedupe_key == key)).first():
    db.add(Notification(dedupe_key=key, ...))  # dedupe_key is unique in the table
```

And the retry wait, with full jitter:

```python
def backoff(retries: int) -> float:
    """0 to 30s, then 0 to 60s, ..."""
    return random.uniform(0, 30 * (2**retries))
```

If you're building something that sends messages after saving data, three questions are worth
asking:

1. If the same decision runs twice, what stops a second message? If the answer is "the code checks
   first", what happens when two runs check at the same moment?
2. If the process dies between the commit and the send, what finds the lost message?
3. If a thousand sends fail together, do they retry together?

The code, the tests and the decision log are on GitHub:
[github.com/MoigeMatino/pulse-check](https://github.com/MoigeMatino/pulse-check). The alert rules
are decisions 013, 015 and 016.

Next Friday: why I think a monitor should be judged by the alerts it *doesn't* send.
