---
title: Interview framework
slug: interview-framework
section: system-design
description: Give the answer in this order: requirements, lesson numbers with units, one picture, one deep dive, and one trade-off.
tags: [interview, estimates, trade-off]
template: concept
code: none
---

## Why it matters

An interviewer stops halfway when the answer opens with product names, because the design never arrived. You should walk a small feature, a library slip lookup, in an order that lets them hear your choices. In a real interview the scope is not the whole library. The lesson assumption is 200 lookups each minute, 1 row for each lookup, about 100 bytes for each row, and so 20000 bytes each minute. This is not a company's traffic, and this chapter does not ask company trivia.

## Definition

An interview framework is the order in which you say a design. Requirements come first. Then lesson estimates, with units. Then one box-and-arrow picture. Then one deep dive. Then one trade-off.

Picture the library desk. First say that the reader has a slip id and wants the title and the shelf. Then say the counts, and do not skip the unit. Then three boxes: reader, desk, slip store. Then only this: the read uses the id. At the end, name one cost, such as a cache that is fast and can show an old title.

A tiny example: opening with "Redis, then Kafka" breaks the order. A name, if you still want one, comes after the trade-off.

## How it works

### Requirements and numbers

Requirements say who asks and what comes back. In this lesson there is one reader, one slip id, and the answer is one row. You do not design the whole library, every member, and every fine here. Keep the scope small so the next part stays on that feature.

An estimate needs a unit. 200 alone is not an estimate. In this lesson there are 200 lookups each minute. Each lookup reads 1 row. A slip id is 8 bytes and a title is 80 bytes, so one row is about 100 bytes. 200 rows times 100 bytes is 20000 bytes each minute. Say the units out loud: lookups each minute, rows, bytes each minute. 200 each second is a different load. 200 bytes is not traffic. All of this is a lesson assumption. It is not a company's dashboard.

### The picture, one deep dive, one trade-off

The picture is three boxes. The reader gives a slip id to the desk. The desk reads one row from the slip store. The row comes back.

:::diagram
title: A slip lookup is one read
caption: The reader gives one slip id to the desk. The desk reads a single row from the slip store and returns that same row.
lane: reader | desk | slip store
:::

Open the deep dive in one place. Here that place is the key. You do not scan the full list of titles. One id, one row. Do not also open sharding or a queue in the same answer. The interviewer gave you one feature. You take one choice deep.

The trade-off is also one. You can cache the row at the desk. The next lookup becomes local. If the title changes, the cache can stay old until you drop it. A slightly old title can be fine for a slip. It would not be fine for a seat, and a seat is outside this question. Say one trade-off and stop.

A product name does not come first in this order. "Redis, then Kafka, then a load balancer" is a bad opening. A name comes after the five parts, and only when one tool serves the one job you kept. For a slip lookup the lesson picture is the reader, the desk, and the slip store. One read of one row does not need a queue. Company trivia, such as which company built which tool, is not part of the answer.

| | a strong answer | a bad opening |
| --- | --- | --- |
| First line | Who asks, and what comes back | Product names |
| Numbers | 200 lookups each minute, 1 row, 100 bytes | 200, with no unit |
| Picture | Reader, desk, slip store | A list of names and no boxes |
| Depth | One deep dive, the read by id | Several topics at once |
| Common pitfall | Forgetting the trade-off | Starting with names and stopping |

Which order do you use? Requirements, then units, then the picture, then one deep dive, then one trade-off. 20000 bytes each minute is the sum in this lesson. Change the load and the sum changes.


## Example

One reader looks up slip 41. Requirements: they want the title and the shelf, one row for one id. Estimates: 200 lookups each minute, 1 row, about 100 bytes, 20000 bytes each minute. That is a lesson assumption.

The picture: the reader gives the id to the desk, and the desk brings one row from the store. The deep dive: the query uses the id, not a scan of titles. The trade-off: a cache makes the next lookup fast and can keep an old title after a change. You stop there.

A bad opening sounds like this: "Add Redis, then Kafka, then a load balancer, and we are done." It has no requirement, no unit, no picture, and no choice. Names can still appear at the end, and only when they serve one job. This feature does not need a queue.

Try it yourself. A candidate says "traffic is 200, so the store must be large." What is missing?

:::answer
The unit is missing. In this lesson 200 lookups each minute, each one 1 row of about 100 bytes, is 20000 bytes each minute. That is a small store under this assumption. The picture, one deep dive, and one trade-off are still owed. 200 alone is not the design.
:::


## Common mistakes

- Opening the answer with product names.
- Saying 200 and never saying the unit.
- Picking a tool before you draw the picture.
- Opening three deep dives in one answer.
- Leaving out the trade-off.
- Asking company trivia, such as which company built a tool.

## Summary

- **Requirements.** One reader, one slip id, and one row back. The whole library is outside this scope.
- **Estimates.** 200 lookups each minute, 1 row, about 100 bytes, which sums to 20000 bytes each minute.
- **Picture.** The reader gives the id to the desk, and the desk reads one row from the slip store.
- **One deep dive.** The read uses the slip id, and it does not scan the full list of titles.
- **One trade-off.** A cache is fast and can show an old title. Then you stop.

## Practice

1. A candidate says "Add Redis, then Kafka, then a load balancer." Rewrite that answer in order for a library slip lookup. Where do the product names go?

:::answer
Start with requirements: one reader, one slip id, one row back. Then lesson estimates with units: 200 lookups each minute, 1 row, about 100 bytes, 20000 bytes each minute. Then the picture: reader, desk, slip store. Then one deep dive: the read uses the id. Then one trade-off: a cache is fast and can be stale. Product names, if you still want them, come after the trade-off, and only for that one job. They are not the opening.
:::


2. A candidate says "traffic is 200, so the store must be large." What do you say in this lesson?

:::answer
200 has no unit. In this lesson there are 200 lookups each minute, and each lookup is 1 row of about 100 bytes. The sum is 20000 bytes each minute, which is a small store under this assumption. You also say the picture, the deep dive on the id, and the cache trade-off. The number alone is not the answer. These figures are lesson assumptions, not a company's traffic.
:::


## Interview Q&A

:::qa
In what order should you give a design answer?
---
Requirements come first, so it is clear who asks and what comes back. Then estimates, with a unit on every number. Then one box-and-arrow picture. Then one deep dive. Then one trade-off. For the slip lookup in this lesson those five parts are enough. A product name does not replace the order. Company trivia, such as who built what, does not belong in the answer.
:::


:::qa
Why is 200 alone not an estimate?
---
The unit is missing. 200 lookups each minute is the load in this lesson. 200 each second would be a different load. 200 bytes is not traffic at all. You also say the rows: each lookup is 1 row of about 100 bytes, which is 20000 bytes each minute. That is a lesson assumption. It did not come from a company's dashboard. Change the unit and the size of the design changes.
:::


:::qa
Why do you keep a single deep dive?
---
The interviewer gives one feature and watches whether you can take one choice deep. For the slip lookup the deep dive is that the read uses the id, not a scan of titles. If you also open sharding, a queue, and a cache, none of the choices gets finished. Keep the cache in the trade-off, not in the deep dive, so the one cost is clear.
:::


:::qa
Why is a product-name opening a weak answer?
---
The names hide the requirement. From "Redis, Kafka, a load balancer" a listener cannot tell that you fetch one row by one slip id. The picture in this lesson is the reader, the desk, and the slip store. A queue does not do the job of one row read. A name is useful after you have said the five parts and one tool sits on that one job. Which company invented a name is not the question.
:::
