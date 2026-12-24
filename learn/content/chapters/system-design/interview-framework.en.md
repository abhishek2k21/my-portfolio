---
title: Interview framework
slug: interview-framework
section: system-design
description: Give the answer in this order: requirements, numbers with units, one picture, one deep dive, and one trade-off.
tags: [interview, estimates, trade-off]
template: concept
code: none
---

## Why it matters

An interviewer often cuts a candidate off halfway when they start listing product names without presenting an actual design. Without a clear structure, you cannot show why you made any choice. In a real engineering role, you rarely design an entire company's platform at once — you scope down to one concrete feature. In this lesson, we walk through a library slip lookup: 200 lookups per minute, where each lookup reads 1 row of roughly 100 bytes, totaling 20,000 bytes per minute. These are lesson assumptions to practice the structure, not live company traffic.

## Definition

An interview framework is the structured order in which you present a system design: first clarify requirements, then calculate estimates with explicit units, draw one box-and-arrow diagram, walk through one focused deep dive, and close with one clear trade-off. Dropping product names never replaces that sequence.

For a quick preview using our library example: a reader has a `slip_id` and wants the book title and shelf; we state the traffic with units; we draw three boxes (`reader`, `desk`, `slip store`); our deep dive explains that the lookup is a point read by ID; and our trade-off notes that caching speeds up reads at the cost of serving stale titles. Starting with "add Redis, then Kafka" breaks this order immediately.

## How it works

### Requirements and numbers

Requirements define who is calling and what comes back. In this lesson, a reader sends a `slip_id` and receives a single row back — keeping the scope tightly focused on that single feature.

Every estimate needs an explicit unit, because saying "200" alone means nothing. Here, we assume 200 lookups per minute, with each lookup reading 1 row. An 8-byte `slip_id` plus an 80-byte title gives roughly 100 bytes per row, so 200 rows × 100 bytes equals 20,000 bytes per minute. Notice how 200 requests per second would be a completely different load, and 200 bytes is not the traffic rate — these are baseline assumptions to keep the math transparent.

### The picture, one deep dive, and one trade-off

The architecture diagram has just three boxes: the reader passes the `slip_id` to the desk, the desk reads one row from the slip store, and the row returns. Extra arrows, secondary stores, or message queues do not belong here because the requirement is a single read. Even when slip 41 arrives, it follows that exact same path by ID.

:::diagram
title: A slip lookup is one read
caption: The reader gives one slip id to the desk. The desk reads a single row from the slip store and returns that same row.
lane: reader | desk | slip store
:::

Pick one place for your deep dive — here, it is the lookup key. Instead of scanning the entire list of titles, you do a direct point read: one ID returns one row (comprising the 8-byte key and 80-byte title). Resist the urge to open a second deep dive into sharding or queues in the same breath; the interviewer asked for one feature, so go deep on one decision.

Finish with one concrete trade-off. You can cache the row at the desk so repeat lookups are served locally, though if a title changes, the cache will serve a slightly stale value until it expires or is invalidated. A brief stale title is acceptable for a library slip (whereas it would not be for seat inventory, which is outside this scope). State that trade-off clearly and stop.

Product names only enter at the end, once the five steps have narrowed down the exact job a tool needs to do. Opening with "Redis, then Kafka, then a load balancer" skips the requirements, units, and diagram entirely — and for a simple 3-box slip lookup, a queue isn't even needed.

| | a strong answer | a bad opening |
| --- | --- | --- |
| First line | Who asks, and what comes back | Product names |
| Numbers | 200 lookups each minute, 1 row, 100 bytes | 200, with no unit |
| Picture | Reader, desk, slip store | A list of names and no boxes |
| Depth | One deep dive, the read by id | Several topics at once |
| Common pitfall | Forgetting the trade-off | Starting with names and stopping |

Follow the sequence every time: requirements, estimates with units, diagram, one deep dive, and one trade-off. Our baseline of 200 lookups per minute at ~100 bytes per row (8 + 80 bytes) gives 20,000 bytes per minute; if the load were 200 per second instead, that sizing would change immediately.

## Example

One reader looks up slip 41. Requirements: they want the title and the shelf, one row for one id. Estimates: 200 lookups each minute, 1 row, about 100 bytes, 20000 bytes each minute. The slip id is 8 bytes. The title is 80 bytes. This is a lesson assumption.

Picture: the reader gives the id to the desk, and the desk brings one row from the store. Deep dive: the query is by id, not a title scan. Trade-off: a cache makes the next lookup fast and can stay old when the title changes. You stop there. Do not say 200 per second, because the lesson is 200 lookups each minute. 200 bytes is not the traffic.

A bad opening is this: "Add Redis, then Kafka, then a load balancer, and we are done." There is no requirement, no unit, no picture, and not one decision. Names may arrive at the end only when they serve that one job. This feature does not need a queue.

Try it yourself. A candidate says "the traffic is 200, so the store must be large." What is missing?

:::answer
The unit is missing. In this lesson there are 200 lookups each minute, each one 1 row, about 100 bytes, a sum of 20000 bytes each minute. A slip id of 8 bytes and a title of 80 bytes are the parts of that 100. This is a small store on this assumption. The picture, one deep dive, and one trade-off are still left. 200 alone is not a design. 200 per second would be a different load.
:::

## Common mistakes

- Opening the answer with product names.
- Saying 200 and not saying the unit. 200 per second and 200 lookups each minute are different.
- Picking a tool with no picture.
- Opening three deep dives in one answer. 8 bytes and 80 bytes are not a separate system.
- Leaving out the trade-off.
- Asking company trivia, such as which company built which tool.

## Summary

- **Requirements.** One reader, one slip id, and one row back. Slip 41 is a sample of that read. The whole library is not in this scope.
- **Estimates.** 200 lookups each minute, 1 row, an id of 8 bytes, a title of 80 bytes, about 100 bytes, a sum of 20000 bytes each minute.
- **Picture.** The reader gives the id to the desk, and the desk brings one row from the slip store. A queue is not in this read.
- **One deep dive.** The read is by slip id, and it does not scan the full list of titles.
- **One trade-off.** A cache is fast and can show an old title. 200 per second is not the load in this lesson.

## Practice

1. A candidate says "add Redis, then Kafka, then a load balancer." Write that answer in order for a library slip lookup. Where do the product names go?

:::answer
First the requirements: one reader, one slip id, one row back. Slip 41 arrives the same way. Then the lesson estimates with units: 200 lookups each minute, 1 row, an id of 8 bytes, a title of 80 bytes, about 100 bytes, 20000 bytes each minute. Then the picture: reader, desk, slip store. Then one deep dive: the read is by id. Then one trade-off: a cache is fast and can be old. Product names, if you still need them, come after the trade-off, and only for that one job.
:::

2. A candidate says "the traffic is 200, so the store must be large." What do you say in this lesson?

:::answer
200 has no unit. In this lesson there are 200 lookups each minute, and each lookup is 1 row, about 100 bytes. The sum is 20000 bytes each minute, which is a small store on this assumption. 200 per second is a different load. 200 bytes is not the traffic. You also say the picture, the deep dive by id, and the cache trade-off. These figures are a lesson assumption, not traffic from a company.
:::

## Interview Q&A

:::qa
In what order should you give a design answer?
---
First the requirements, so it is clear who asks and what comes back. Then the estimates, with a unit on each number. Then one box-and-arrow picture. Then one deep dive. Then one trade-off. For the slip lookup in this lesson those five parts are enough. 200 lookups each minute, 1 row, 100 bytes, 20000 bytes each minute. A product name does not replace that order. Company trivia, such as who built what, does not enter the answer.
:::

:::qa
Why is 200 alone not an estimate?
---
The unit is missing. 200 lookups each minute is the load in this lesson. 200 per second would be another load. 200 bytes is not the traffic at all. You also say the rows: each lookup is 1 row, the slip id is 8 bytes, the title is 80 bytes, about 100 bytes, a sum of 20000 bytes each minute. This is a lesson assumption. It did not come from a company dashboard. Change the unit and the size of the design changes. Slip 41 is the same one-row story.
:::

:::qa
Why do you keep only one deep dive?
---
The interviewer gives one feature and watches whether you can go deep on one decision. On a slip lookup the deep dive is that the read is by id, not by a title scan. If you open sharding, a queue, and a cache together, no decision gets finished. Keep the cache in the trade-off, not in the deep dive, so one cost is said clearly. 8 bytes and 80 bytes are parts of the row, not a separate deep dive.
:::

:::qa
Why is it bad to start with product names?
---
A name hides the requirement. From "Redis, Kafka, load balancer" the listener does not learn that you are bringing one row from one slip id. The picture in this lesson is reader, desk, and slip store. A queue does not do the job of one row read. 20000 bytes each minute is a small store on this assumption. A name is useful after you have said the five parts and one tool sits on that one job. Which company built which name is not the question.
:::
