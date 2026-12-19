---
title: "Notification system"
slug: notification-system
section: system-design
description: "Push and email are on while SMS is off, producing 2 jobs, and event IDs 7, 8, 7, 9 yield 3 unique sends."
tags: ["notification", "dedupe", "preference"]
code: none
---

## Why it matters

A single event (such as a fee reminder or password reset) can fan out across multiple delivery channels, and a network retry can send a duplicate copy. An interviewer asks how you prevent duplicate sends, honor user channel preferences across servers, and keep urgent alerts ahead of bulk digests. In this lesson, push `1`, SMS `0`, and email `1` produce `2` jobs, while event IDs `[7, 8, 7, 9]` contain `7` twice and yield `3` unique sends instead of `4`.

## Definition

A notification system fans out one event into channel-specific jobs based on the user's allowed channels (`push`, `sms`, `email`). The preference row must live in a shared database or Redis store rather than in one app server's memory — otherwise disabling SMS on Machine A still lets Machine B send SMS.

Each job enters a priority queue so an urgent password reset (`high` priority) never stalls behind a weekly digest (`low` priority). A per-user rate limit stops a bug from sending 100 SMS messages and protects provider spend. Because both retries (with exponential backoff) and provider webhooks can deliver the same `event_id` twice, a shared deduplication store drops duplicate sends and records delivery status cleanly across all worker instances.

| | Push | SMS | Email |
| --- | --- | --- | --- |
| What it is | App banner | Phone text message | Inbox letter |
| Speed | Fast when app is installed | Fast on the phone | May wait to be opened |
| Cost | Cheap via app gateway | Per-message fee | Cheaper than SMS, not free |
| Common pitfall | Drops if app uninstalled | Bug loop can send 100 SMS | Urgent alert arrives late |

## Example

Brute is calling all three channel providers synchronously inside the request thread with no shared preference check and no deduplication: checkout slows down, SMS opt-outs are ignored, and retries double-send.

Better is adding an async queue and a shared preference row (`{1, 0, 1}` -> `2` jobs), but using a single FIFO queue with no `event_id` deduplication — trapping password resets behind weekly digests and duplicating on webhook retries.

Optimal combines a shared preference store, separate priority queues (`high` vs `bulk`), per-user rate limits, and a shared `event_id` deduplication table that turns `[7, 8, 7, 9]` into `3` unique sends.

:::diagram
title: One event reaches the allowed channels
caption: Fee due is one event. The shared preference row filters channels, the priority queue keeps urgent jobs ahead, and the dedup store sends only new event IDs.
lane: event | preference | priority queue | provider
:::

The shared preference and deduplication ledger schema in SQL:

```sql illustrative
CREATE TABLE user_notification_prefs (
  user_id       UUID PRIMARY KEY,
  push_enabled  BOOLEAN NOT NULL DEFAULT TRUE,
  sms_enabled   BOOLEAN NOT NULL DEFAULT FALSE,
  email_enabled BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE notification_dedup (
  event_id     TEXT NOT NULL,
  channel      TEXT NOT NULL,
  sent_at      TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (event_id, channel)
);
```

The dispatch payload sent from the router into the priority queue:

```json
{
  "event_id": "evt_7",
  "user_id": "u_42",
  "priority": "high",
  "allowed_channels": ["push", "email"],
  "skipped_channels": ["sms"]
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Allowed channel jobs | `prefs = {push: 1, sms: 0, email: 1}` | `2` jobs (`push`, `email`) |
| Unique sends | Arrivals `[7, 8, 7, 9]` with dedup | `3` unique sends (`7` deduped) |
| Per-user SMS cap | Max `5` SMS/user/hour | Blocks 100-SMS infinite loop bug |
| Priority queue SLA | Separate `high` and `bulk` queues | Reset `< 1 s`; digest `< 5 min` |
| Dedup store (24h TTL) | 10M events/day × 64 B/key | 640 MB/day in Redis/DB |

## Dry run

Suppose `evt_7` ("fee due") arrives for user `u_42`. The notification router reads the shared `user_notification_prefs` row: push `1`, SMS `0`, email `1` — creating `2` jobs (`push` and `email`) and skipping SMS. Both jobs enter the `high` priority queue so they never wait behind weekly digests. The worker inserts `(evt_7, push)` and `(evt_7, email)` into `notification_dedup` and dispatches them to the external gateways. When `7` arrives a second time in `[7, 8, 7, 9]` via a retry or webhook, the primary-key conflict skips it, keeping unique sends at `3` without disturbing `u_42`.

## Common mistakes

- Storing user preferences only in one app process's memory; a second server will ignore the opt-out.
- Counting the second arrival of event `7` as a second send; with deduplication `[7, 8, 7, 9]` yields `3` unique sends.
- Enqueueing an SMS job when the SMS preference is `0`.
- Mixing password resets and weekly digests in the same FIFO queue.
- Omitting per-user rate limits, allowing a retry bug to send 100 SMS messages.

## Summary

- **Channel filtering.** Shared preference `{1, 0, 1}` produces `2` jobs (`push`, `email`) and skips SMS.
- **Shared state.** Both preferences and deduplication keys must live in a shared store, not process memory.
- **Priority queues.** Password resets and OTPs run in a high-priority queue ahead of weekly digests.
- **Event-ID dedupe.** Retries and duplicate webhooks skip the second `7` in `[7, 8, 7, 9]`, leaving `3` unique sends.
- **Rate limiting.** Per-user caps stop bug loops and runaway SMS provider bills.

## Practice

1. With user preferences `{push: 1, sms: 0, email: 1}`, how many jobs are created, and how many if SMS becomes `1`?

:::answer
`{1, 0, 1}` creates `2` jobs (`push` and `email`). If SMS is also enabled (`{1, 1, 1}`), it creates `3` jobs.
:::

2. Why do event IDs `[7, 8, 7, 9]` result in `3` unique sends instead of `4`?

:::answer
The first `7` inserts into `notification_dedup` (`unique = 1`), `8` makes `2`, the second `7` hits a primary-key conflict and is skipped, and `9` makes `3`.
:::

3. Why should password resets and weekly digests use separate priority queues?

:::answer
A weekly digest batch can enqueue millions of bulk jobs. Sharing one FIFO queue would trap urgent password resets behind that bulk backlog.
:::

## Interview Q&A

:::qa
How does one event produce 2 jobs?
---
The event is only the trigger ("fee due"). The router reads the shared preference row (`push=1, sms=0, email=1`) and creates one delivery job per enabled channel, turning 1 event into 2 jobs.
:::

:::qa
Why must preferences live in a shared store rather than app memory?
---
In a multi-server deployment, a user may disable SMS on Machine A while the next event lands on Machine B. A shared database or Redis store ensures every worker reads the same preferences.
:::

:::qa
How do you handle retries and duplicate provider webhooks?
---
Store a unique `event_id + channel` key in `notification_dedup` or Redis on dispatch. When a retry or duplicate webhook arrives with the same key, the lookup finds it already sent and skips it.
:::

:::qa
How do priority queues protect urgent notification latency?
---
OTPs and password resets go to a `high` priority queue with dedicated workers, while marketing and weekly digests stay in a `low` priority queue so bulk spikes never block urgent alerts.
:::

:::qa
Why is per-user rate limiting critical in a notification system?
---
An upstream bug or retry storm can otherwise send 100 SMS messages to one user in seconds. A per-user sliding-window cap (e.g., max 5 SMS/hour) prevents user fatigue and runaway SMS costs.
:::

:::qa
How should notification workers handle provider outages or 5xx responses?
---
Use exponential backoff with jitter when retrying failed provider calls, route permanently failing messages (e.g., invalid phone number or bounced email) to a Dead Letter Queue, and fail over to a secondary provider if error rates exceed threshold.
:::

:::qa
Why do notification templates belong in a separate template service rather than hardcoded in producers?
---
Keeping templates versioned centrally lets product teams update copy, localization, and channel formatting (short SMS vs rich HTML email) without redeploying every upstream microservice that emits events.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Amazon SNS mobile push and SMS](https://docs.aws.amazon.com/sns/latest/dg/welcome.html)
2. [Amazon SQS FIFO and deduplication](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html)
3. [PostgreSQL composite primary keys](https://www.postgresql.org/docs/current/ddl-constraints.html)
4. [Redis rate limiting patterns](https://redis.io/glossary/rate-limiting/)
5. [HTTP 429 Too Many Requests (RFC 6585)](https://www.rfc-editor.org/rfc/rfc6585.html)
6. [MDN Web Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)
