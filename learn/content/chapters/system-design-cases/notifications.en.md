---
title: "Notifications"
slug: notifications
section: system-design-cases
description: "One event becomes one job per channel. A repeated event id sends once."
tags: ["notifications","queue","dedupe"]
code: none
---

## Why it matters

The thing that happened, an order shipped, is not the same as the three messages you might send about it. If the API sends email itself, a slow mailbox holds up the request, and a retry sends a second email. Split the fact from the sends. Remember the event id so the retry is boring.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Accept an event once. Deliver it on the channels the user allows, such as push and email. A repeated event id must not notify twice. A failed channel retries without blocking the channel that already succeeded. The API returns when the event is stored, not when every phone has displayed it.

## Estimates

100 events a second and 3 channels is 300 channel jobs a second. That is the queue's arrival rate, not 100. Each job is small. The cost is the external send, which you do not pretend is instant. Dedupe state is one row or one key per event id for the retry window.

| Assumption | Value |
| --- | --- |
| Events per second | 100 |
| Channels per event | 3 |
| Jobs per second | 300 |
| Duplicate deliveries of one id | 1 send |

If you add a fourth channel, jobs become 400 a second. Change the 3 before you change the worker count.

## High-level design

The API writes the event and enqueues work. Workers pull by channel. A dedupe store sits beside the workers so a second copy of the same id stops.

:::diagram
title: One event, a job per channel
caption: The API records the event and returns. A queue feeds a worker per channel. A second delivery of the same event id does not send again.
lane: API | event store | queue
lane: queue | push worker
lane: queue | email worker
:::

## Deep dive

Store the event id first. The queue message names the event and the channel. The worker sends, then marks that pair done. If the process dies after the send and before the mark, a retry might send twice, so the mark has to be attempted before the send when the provider can accept an idempotency key, or the provider's own id must be checked. At least record the event id in a set that the second worker reads first. Do not let the email worker's failure requeue the push. Separate messages. A user preference is read at send time so an opt-out after the event still stops the email.

## Trade-offs

Returning at store time makes the API fast and the user may see the email later. Returning after every channel makes the API as slow as the slowest provider. Dedupe storage costs a key per event and saves a duplicate ding. Skipping dedupe is cheaper until the first retry.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- An event is a fact. A channel job is one send.
- 100 events times 3 channels is 300 jobs a second.
- The API returns when the event is stored.
- A repeated event id must not send a second time.
- One channel's failure does not requeue the channel that succeeded.

## Practice

1. What is 100 times 3?

:::answer
300 channel jobs per second.
:::

2. When does the API return?

:::answer
When the event is stored and the jobs are queued, not when the email provider has accepted the message.
:::

3. What stops a retry from dinging twice?

:::answer
The worker checks the event id before it sends. The id was stored with the first attempt.
:::

## Interview Q&A

:::qa
Why is the rate 300 and not 100?
---
Each event becomes one job per channel. Three channels triple the queue arrivals. Recompute it if the lesson assumption changes.
:::

:::qa
Why a queue at all?
---
The mailbox and the push provider are slow and fail. The request that recorded the event should not wait on them.
:::

:::qa
How do you dedupe?
---
Persist the event id and consult it before sending. A second worker that sees the id does not send.
:::

:::qa
Why separate messages per channel?
---
So a retry of email does not also retry a push that already succeeded. Recompute it if the lesson assumption changes.
:::

:::qa
When do you read the opt-out?
---
At send time. A preference stored only at enqueue time will email someone who opted out while the job waited.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages for the components in these cases.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
