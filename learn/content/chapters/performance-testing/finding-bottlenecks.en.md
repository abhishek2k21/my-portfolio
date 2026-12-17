---
title: "Finding the Slow Part"
slug: finding-bottlenecks
section: performance-testing
description: "A bottleneck is the part that makes the rest wait. Read the signal first, then name the part. Do not guess a server. You would confirm on a real run later."
tags: ["bottleneck", "signal", "pool"]
code: none
template: concept
---

## Why it matters

If you say the name first, you blame a server while the signal is still sitting in the table. p95 up and errors up are two different signals, and they do not get the same part. An interviewer asks what you read first, the signal or the name of a machine. Where you'll see this in a real job: you write the signal from the result row, then you place a part name next to that signal, and you keep calling that name a guess until a real run confirms it. The lesson only teaches that reading order.

## Definition

A bottleneck is the part that makes the rest of the system wait. You read the signal first, then you name the part. You do not guess a server. The English term for this part is bottleneck. The signal is the change the result row shows, such as p95 up or errors up.

Tiny example: the signal `p95-up` goes with the part `db`. The signal `errors-up` goes with the part `pool`. These are lesson pairs. You would confirm them on a real run later. This page only teaches the order.

## How it works

### Why the signal comes first

The signal is the column that changed. p95 up means, in this lesson, that the tail got slower. Errors up means the fails grew. Do not give both the one name slow. Slow can be time, or it can be a fail. The order starts with the signal because a name without a signal is a guess. A guess spends time on the wrong part. You open the table, you write the signal, then you write the part. The reverse order says you chose a machine first and fitted the table later. An interview asks for that difference.

### p95-up and db, in this lesson

The first pair in this lesson is the signal `p95-up` and the part `db`. A database is a place where a query can wait, and the tail can show that wait. That reason belongs to the lesson pair, not to a diagnosis of a live server. You do not say every slow tail is a database. You say that on this page the signal came first, then the part name. On a real run you would look at query time, a lock, or an index separately. You would do that confirm later. For now the order stays as two names: signal, then part.

### errors-up and the pool

The second pair is the signal `errors-up` and the part `pool`. A pool is the seats kept for connections. When the seats are gone, a new request can get an error while the CPU still looks fine. That is why errors up points at the pool in this lesson. This is still a lesson pair. You do not know that a company's pool is small. You are only practicing the reading order. Do not swap errors up onto a database guess, and do not swap p95 up onto a pool guess, inside this page's pairs. The signal decides which name comes next. The confirm happens on a real run.

### Two lines, not one word

One word, slow, erases the signal. p95 up is time. Errors up is a fail. The first line is the name of the signal. The second line is the name of the part. If you glue them into one string, the order disappears, and a reader reads the part first. On a later real run you apply the same order again. You open the row and see which column moved. If p95 is still up, the lesson pair stays db until query time confirms that pair. If errors are up, the pair is the pool. You see the order in two lines. Do not turn the part into a host name. `db` and `pool` are parts, not a machine address. An address with no signal is the same guess this page refuses. The confirm comes later. For now the name comes after the signal.

| | Signal first | Server guess |
| --- | --- | --- |
| What it is | The change in the row, first | The name of a machine, first |
| Syntax | `signal p95-up` then `part db` | A server name with no signal |
| When to use | After a result table | When the signal is missing |
| Speed or memory | Read one column | Time spent on the wrong part |
| Common pitfall | Writing the part before the signal | Blaming a server with no signal |

Pick signal first, because the part name comes from the signal. A server name with no signal is a guess.

You would confirm this pair on a real run later. This page only teaches the reading order. It is not an incident at a company.

## Example

The pairs below are a lesson sample. Guess the part that sits with p95-up.

```output
signal p95-up
part db
signal errors-up
part pool
```

The first line is the signal, p95 up. The second line is the part, db. The order is signal, then part. This is a lesson pair, not a live diagnosis. You would confirm it on a real run later. The signal `errors-up` pairs with the part `pool`. Rising errors are paired with the pool in this lesson, not with the database. This is a lesson pair too. The confirm comes later.

Try it yourself. If you write `part db` first and you do not write a signal, is that line a signal or a guess?

:::answer
It is a guess. The part name did not come from the table, because the signal is missing. The order on this page is `signal p95-up`, then `part db`. Drop the signal and the name becomes a server guess. Without the signal there is no column to confirm.
:::

## Common mistakes

- Saying a server name before the signal.
- Calling every slow tail a database. On this page that is one lesson pair.
- Giving errors up the same name as p95 up. The two signals are different.
- Calling a lesson pair an incident at a company. You would confirm on a real run later.
- Skipping the pool because the CPU looks fine. Errors up points at the pool in this lesson.

## Summary

- **Bottleneck.** The part that makes the rest wait. The name comes after the signal.
- **Order.** Signal first, then the part. A server guess is not the first step on this page.
- **p95-up.** In this lesson the part is `db`. That is a reading pair, not a diagnosis.
- **errors-up.** In this lesson the part is `pool`. Fails and a slow tail are different signals.
- **Confirm later.** You would confirm the pair on a real run. This page only teaches the order.

The next course is Testing in CI/CD. There you will learn to run a suite in a stage, and Jenkins will not start in this build.

## Practice

1. Why does p95-up have a different lesson part from errors-up?

:::answer
p95-up is the tail's signal, so the lesson part is db. errors-up is the fails' signal, so the lesson part is pool. Do not give both the name slow. These pairs are a reading exercise. You would confirm them on a real run later. This page only teaches the order.
:::

2. Why is `part db` a guess when there is no signal?

:::answer
The part name is earned when the signal is written first. With no signal, db is a machine name you chose. The order on this page is `signal p95-up` then `part db`. The reverse order fits the table afterward. Without the signal there is no column to confirm.
:::

## Interview Q&A

:::qa
What is a bottleneck, and how do you name it?
---
A bottleneck is the part that makes the rest of the system wait. You read the signal first, such as p95-up or errors-up, then you name the part. In this lesson the part for p95-up is db and the part for errors-up is pool. These are reading pairs. You would confirm them on a real run later. This page only teaches the order.
:::

:::qa
Why do you not say a server name first?
---
A name without a signal is a guess. A guess spends time on the wrong part. The order is to write the signal from the table, then the part. The reverse order says the machine was chosen first and the row was fitted later. An incident file is not part of this lesson.
:::

:::qa
Why do you not pair p95-up with the pool in this lesson?
---
On this page p95-up pairs with db, because the tail shows a wait and the lesson joins that wait to the database. errors-up pairs with the pool, because fails can arrive when the seats are gone. Do not swap the signals. This is not a diagnosis. The confirm happens on a real run.
:::

:::qa
Why is a lesson pair not a diagnosis?
---
A diagnosis needs query time or the pool's free seats. This lesson only has the order: signal first, part second. The part for p95-up is db and the part for errors-up is pool. These are reading pairs. On a real run you check these pairs against query time or free seats.
:::
