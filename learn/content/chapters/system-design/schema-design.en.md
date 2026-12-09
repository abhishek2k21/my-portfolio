---
title: Schema design
slug: schema-design
section: system-design
description: The first row holds the code and the long URL. The click count is not on that row. It is a separate stream.
tags: [schema, key, row]
template: concept
code: none
---

## Why it matters

An extra column on the wrong row makes every read slower. An interviewer asks what the primary key is, and which write must not sit on that key. Where you'll see this in a real job: the short-code row exists only for the redirect. If the click count is on that row, every GET becomes a write. The lesson assumption is that a redirect needs 1 read, and a click count needs 1 separate write. Putting both on one row puts 2 units of work on one request.

## Definition

Schema design is the choice of which fact lives on which row, and which key finds that row. The primary key is the column that finds one row directly.

Think of a library card. The card number finds the slip. How many times it was read is a separate register. Do not write that on the back of the card, or every reader writes the card again.

A tiny example: the code and the long URL are one row. The click count is a second stream. The redirect is 1 read. With the count it is 2 units of work.

## How it works

### Keep the hot row small

The redirect's job is to turn a code into a long URL. The primary key is the code. The row holds the long URL. A user id, a campaign, and a click count are not on this row. Those columns make every read fatter, and the click count asks for an update on every GET. A lock sits on that row. The next reader waits. In this lesson a request without the count is 1 read. With the count on that request it is 1 read and 1 write, so 2 units of work. Do not read `2` as time. It is a count of work.

Send the click to another stream: the code and one increment. That stream can build the count late. The redirect does not wait for it. A dashboard can be 1 minute old. A redirect cannot sit behind an old lock.

### The key and a second table

If a user wants their own links, keep a second table: user id and code. Do not join the user onto the redirect row. Otherwise every public GET touches that join, and the person who clicked does not need the user's name. The index on the second table is the user id. The index on the first table is the code, which is already the primary key.

Do not keep a fat column, such as a full header dump, on this row. Point at a blob store if you ever need it. This lesson does not count that pointer. It only says the hot path stays small.

| | redirect row | click stream |
| --- | --- | --- |
| What it is | The code and the long URL | The code and an increment |
| Syntax | Primary key is the code | Append one event |
| When to use | The GET that returns 302 | A dashboard that counts later |
| Speed or memory | 1 read, a small row | 1 separate write, off the redirect |
| Common pitfall | The count on this same row | Making the event a wait on the redirect |

Which one should you pick? A small row for the public redirect. The count elsewhere. The user's list in another table. Keeping all three on one row makes every click heavy.

If the row is 200 bytes and you add 80 bytes of count and name, the hot read becomes 280 bytes. That size is an assumption. On 1000 redirects the extra 80000 bytes sit on the path that used to carry only the URL. The fix is to drop the column, not to buy a bigger machine.


## Example

One redirect, two designs. The first is only the code and the URL. The second keeps the click count on that same row.

The first design is 1 read. The second is 1 read and 1 write, a count of 2. The user only saw a redirect. The second design makes them wait on a write. On 1000 such clicks there are 1000 extra writes, as a lesson assumption. This is not a database benchmark.

Try it yourself. If 500 clicks land on that wrong row, how many extra writes are there?

:::answer
500. Each click is one write when the count sits on that row. On a separate stream the redirect is still 1 read. The 500 belong to the stream, not to the hot path.
:::


## Common mistakes

- Keeping the click count on the redirect row.
- Joining the user table on every public GET.
- Calling 2 a number of milliseconds. It is a count of work.
- Asking the dashboard to be as fresh as the redirect.
- Sticking a fat dump column on the hot row.
- Adding another index on the code when it is already the primary key, with no question that needs it.

## Summary

- **Key.** The code is the primary key. It finds the long URL directly.
- **Row.** The first row holds the code and the URL, not the count.
- **Two units.** If the count is on that row, every click is 1 read and 1 write.
- **Stream.** The count is a separate event. The redirect does not wait for it.
- **Other table.** A user's links live in a second table. A public GET does not touch them.

## Practice

1. How many extra writes do 500 clicks make on the wrong row?

:::answer
500. Each click updates the count. On a separate stream those 500 are not on the redirect's read path. The redirect stays 1 read.
:::


2. Why is the user id not on the redirect row?

:::answer
A public click does not need the user's name. A join makes every GET fatter. The user's list is another table, keyed by user id. The redirect only turns a code into a URL.
:::


## Interview Q&A

:::qa
Why should the hot row stay small?
---
The redirect is read on every click. An extra column and an extra write land on that same path. In this lesson, without the count, the work is 1 read. With the count on that row it is 1 read and 1 write, a count of 2. Those are not milliseconds. They are units of work. On 1000 clicks that is 1000 extra writes, as an assumption.
:::


:::qa
Where should the click count live?
---
In a separate stream, as the code and an increment. A dashboard counts later. It can be 1 minute old. A redirect cannot wait behind a lock. Do not make the event a wait on the redirect. GET can return 302 as soon as the row has the URL, whether or not the count has been updated.
:::


:::qa
When do you need a second table?
---
When a user wants to see their own links. The key is the user id and the value is the code. A public GET does not touch this table. If you keep the user id on the redirect row, every click pays for a join. That work is for a screen, not for the redirect.
:::


:::qa
What do 200 and 280 bytes mean?
---
They are a lesson assumption: a small row is 200 bytes, the extra name and count are 80, and the sum is 280. On 1000 redirects that is 80000 extra bytes on the same path. This is not a disk benchmark. Change the inputs and the extra bytes change. The point is that dropping a column comes before buying a bigger machine.
:::

