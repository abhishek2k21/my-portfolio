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

An interviewer stops halfway when they hear product names, because they still do not have a design. You cannot show what you chose without an order. Where you'll see this in a real job, the scope is not the whole system. You have to speak one small feature. This lesson is a library slip lookup. 200 lookups each minute, each lookup one row, each row about 100 bytes, so 20000 bytes each minute. This is not traffic from a company.

## Definition

An interview framework is the order in which you say a design. First the requirements. Then the estimates, with units. Then one box-and-arrow picture. Then one deep dive. Then one trade-off. A product name does not replace that order.

Here is the tiny example. The reader has a slip id. They want the title and the shelf. Say the count with a unit. The picture has three boxes: reader, desk, slip store. The deep dive is that the read is by id. The trade-off is that a cache is fast and can show an old title. Starting with "Redis, then Kafka" breaks the order.

## How it works

### Requirements and numbers

Requirements say who asks and what comes back. In this lesson there is one reader, one slip id, and the answer is one row. The scope stays on that feature.

An estimate needs a unit. 200 alone is not an estimate. In this lesson there are 200 lookups each minute. Each lookup reads 1 row. A slip id is 8 bytes and the title is 80 bytes, so one row is about 100 bytes. 200 rows times 100 bytes is 20000 bytes each minute. 200 per second is a different load. 200 bytes is not the traffic. This is a lesson assumption, not a company dashboard.

### The picture, one deep dive, one trade-off

The picture is three boxes. The reader gives the slip id to the desk. The desk reads one row from the slip store. The row comes back. A second arrow, a second store, and a queue are not in this picture, because the requirement is one read. Slip 41 arrives by that same id. It does not become a separate path.

:::diagram
title: A slip lookup is one read
caption: The reader gives one slip id to the desk. The desk reads a single row from the slip store and returns that same row.
lane: reader | desk | slip store
:::

Open the deep dive in one place. Here that place is the key. You do not scan the full list of titles. One id, one row. Do not open a second deep dive, such as sharding or a queue, in this same answer. The interviewer gave one feature. You go deep on one decision. 8 bytes and 80 bytes are parts of this row.

The trade-off is also one. You can cache the row at the desk. The next lookup becomes local. If the title changes, the cache can stay old until you remove it. A slightly old value is acceptable for a slip title. It is not acceptable for a seat, and a seat is not the scope of this question. Say one trade-off and stop.

A product name does not come first in this order. "Redis, then Kafka, then a load balancer" is a bad opening. A name arrives after the five parts, when one tool remains for that one job. For a slip lookup the picture in the lesson is reader, desk, and slip store. One read of one row does not need a queue.

| | a strong answer | a bad opening |
| --- | --- | --- |
| First line | Who asks, and what comes back | Product names |
| Numbers | 200 lookups each minute, 1 row, 100 bytes | 200, with no unit |
| Picture | Reader, desk, slip store | A list of names and no boxes |
| Depth | One deep dive, the read by id | Several topics at once |
| Common pitfall | Forgetting the trade-off | Starting with names and stopping |

Which order should you pick? Requirements, then units, then the picture, then one deep dive, then one trade-off. 20000 bytes each minute is the sum in this lesson. 8 and 80 make about 100. Change the load and the sum changes. If the load were 200 per second, the size from 200 lookups each minute would be wrong.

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
