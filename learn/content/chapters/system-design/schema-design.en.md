---
title: Schema design
slug: schema-design
section: system-design
description: The first row holds the code and the long URL, and the click count is not on that row.
tags: [schema, key, row]
template: concept
code: none
---

## Why it matters

An extra column on the wrong row slows every read. An interviewer asks what the primary key is. And which write should not sit with that key. Where you'll see this in a real job is a short-code row that exists only for the redirect. If the click count is on that same row, every GET becomes a write. This is a lesson assumption. The redirect needs 1 read. The click count needs 1 separate write. Joining both on one row puts 2 pieces of work on one request.

## Definition

Schema design is the choice of which fact lives on which row, and which key finds that row. The primary key is the column that finds one row directly.

In this lesson the first row holds the code and the long URL. The primary key is the code. The click count is not on that row. It is a separate stream. A stream is one event after another, not an update of this same row.

Here is the small arithmetic. The redirect is 1 read. If the count is on that same request, there is 1 read and 1 write. The count of work is 2. Those are not milliseconds. They are a count of work. The user asked only for the redirect. The second design makes that user wait for a write.

## How it works

### Keep the hot row small

The job of the redirect is to turn a code into a long URL. The primary key is the code. The row holds the long URL. The user id, the campaign, and the click count are not on this row. Those columns make every read fatter. The click count wants an update on every GET. A lock sits on that row. The next reader waits.

In this lesson a request with no count is 1 read. If the count is on that same request, it is 1 read and 1 write. That is 2 pieces of work. Do not read `2` as time. It is a count of work. 1000 clicks are 1000 extra writes when the count is on the row. On a separate stream those same 1000 events exist. The redirect does not wait for them.

Send the click event on a separate stream. The code and one increment. That stream can build the count later. A dashboard can be 1 minute old. The redirect cannot sit behind an old lock. The user wants the URL. Not the count. Return GET 302 while the row holds the URL. Whether the count has updated or not.

### The key and a second table

If a user wants their own links, keep a second table. User id and code. Do not join the user onto the redirect row. Otherwise every public GET touches that join. The person who clicks does not need the user's name. The index on that second table is the user id. The index on the first table is the code. That is already the primary key.

Do not keep a large column, such as a full header dump, on this row. Give it a pointer in a blob store, if you ever need it. This lesson does not count that pointer. It only says the hot path stays small.

Read it again. The code is the key. The URL is the value. The count is an event. The user is a second table. Four things, four places. If you keep two jobs in one place, the GET and the write meet on one lock. A late dashboard is fine. A late redirect is wrong.

| | redirect row | click stream |
| --- | --- | --- |
| What it is | The code and the long URL | The code and an increment |
| Syntax | Primary key is the code | Append one event |
| When to use | The GET that returns 302 | A dashboard that counts later |
| Speed or memory | 1 read, a small row | 1 separate write, off the redirect |
| Common pitfall | The count on this same row | Making the event a wait on the redirect |

A column that is not needed on every request does not live on the hot row. The count, the name, and the campaign all belong to the dashboard. The redirect needs only the URL. Apply this rule first. The index comes later. An index does not make a fat row fast. It only makes the lookup cheaper. Remove the column first. Then ask whether the machine should grow. The hot path stays small, and the index is cheaper after that.

Which one should you pick? A small row on the public redirect. The count separate. The user's list in another table. Keeping all three on one row makes every click heavy.

If the row is 200 bytes and you add 80 bytes of count and name, the hot read becomes 280 bytes. That is a size assumption. On 1000 redirects the extra 80000 bytes sit on the path that used to be only the URL. 1000 times 80 is 80000. The fix is to remove the column. Not to grow the machine. Change the inputs and the extra bytes change.

## Example

One redirect, two designs. The first is only the code and the URL. The second puts the click count on that same row.

The first design is 1 read. The second is 1 read and 1 write, a count of 2. The user only saw the redirect. The second design makes that user wait for a write. On 1000 such clicks there are 1000 extra writes. This is a lesson assumption. It is not a database benchmark. GET 302 comes from the first row. The count stream adds up later. A dashboard can be 1 minute old.

If 500 clicks land on that wrong row, each click is one extra write. On a separate stream the redirect is still 1 read. Those 500 are the stream's work. Not the hot path's. A 200 byte row that grows by 80 bytes becomes 280. On 1000 redirects that is 80000 extra bytes on the same path.

Try it yourself. If 500 clicks land on this wrong row, how many extra writes are there?

:::answer
500. Each click is one write when the count is on that same row. On a separate stream the redirect is still 1 read. Those 500 are the stream's work, not the hot path's.
:::

## Common mistakes

- Putting the click count on the redirect row. Every GET becomes a write. The count of work becomes 2.
- Joining the user table on every public GET. The person who clicks does not need the name.
- Calling 2 milliseconds. It is a count of work. 1 read and 1 write.
- Asking the dashboard to be as fresh as the redirect. A dashboard can be 1 minute old. The redirect cannot.
- Sticking a large dump column on the hot row. 80 extra bytes turn 200 into 280.
- Indexing the code again beside the primary key, with no question. The code is already the key.

## Summary

- The code is the primary key. The long URL comes straight from it. The first row holds the code and the URL.
- The click count is not on that row. If the count is on the row, every click is 1 read and 1 write. The count of work is 2.
- The count is a separate event. On 1000 clicks there are 1000 extra writes when the count is on the row. The redirect does not wait for them.
- A user's links live in a second table. A public GET does not touch them. A join makes every click fatter.
- The small row is 200 bytes. Add 80 and it becomes 280. On 1000 redirects that is 80000 extra bytes on the same path.

The next chapter works out the length of a short code and the hops of a redirect. The shape of the row stays the same. The code and the long URL.

## Practice

1. How many extra writes are 500 clicks on the wrong row?

:::answer
500. Each click updates the count. On a separate stream those 500 are not on the redirect's read path. The redirect stays 1 read. The 500 are the stream's work.
:::

2. Why is the user id not on the redirect row?

:::answer
A public click does not need the user's name. A join makes every GET fatter. The user's list is another table, on the user id. The redirect only turns a code into a URL. GET 302 comes from that small row.
:::

## Interview Q&A

:::qa
Why should the hot row stay small?
---
The redirect is read on every click. An extra column and an extra write land on that same path. In this lesson, with no count, it is 1 read. If the count is on that row, it is 1 read and 1 write, a count of 2. Those are not milliseconds. They are a count of work. On 1000 clicks there are 1000 extra writes, as an assumption. The lock makes the next reader wait.
:::

:::qa
Where should the click count live?
---
On a separate stream, the code and an increment. The dashboard counts later. It can be 1 minute old. The redirect cannot sit behind a lock. Do not make the event a wait on the redirect. Return GET 302 while the row holds the URL, whether the count has updated or not. The user wants the URL, not the count.
:::

:::qa
When do you need a second table?
---
When a user looks at their own links. The key is the user id. The value is the code. A public GET does not touch this table. If you put the user id on the redirect row, every click joins. That work is for the screen, not for the redirect. The index on the first table is the code, which is already the primary key.
:::

:::qa
What do 200 and 280 bytes say?
---
They are a lesson assumption. The small row is 200 bytes. The extra name and count are 80. The sum is 280. On 1000 redirects there are 80000 extra bytes on the same path. 1000 times 80 is 80000. This is not a disk benchmark. Change the inputs and the extra bytes change. The point is that removing a column comes before growing the machine.
:::
