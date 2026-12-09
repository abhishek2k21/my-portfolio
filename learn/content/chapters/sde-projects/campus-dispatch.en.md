---
title: Campus dispatch
slug: campus-dispatch
section: sde-projects
description: One shuttle seat takes one request, and a second request does not receive that same seat.
tags: [project, campus-dispatch]
template: guide
code: none
---

## Why it matters

One seat on the campus shuttle must not go to two riders. The rider is standing at a stop. The desk looks at how many seats are free, then joins one seat to that request.

The free count is the seats at that stop whose state is `free`. The count is not a separate number you keep in memory. The count is a query. After assign, the same query shows a smaller count, because one seat is now `locked`.

Assign joins one seat to one request. A second request on that same seat receives `409`. `409` means conflict. The seat has already gone to someone else.

The lock sits on the database row. A lock means that, inside a transaction, the row is not given to a second request until the first request commits. A lock in memory falls over on restart, and the second request takes the same seat.

The MVP is one stop. The stretch is many stops, and a rate limit on assign. A rate limit means one rider cannot send a flood of assign calls at once. That limit is not the MVP's job.

This is not a copy of a ride company. This is your campus desk. In an interview, do not turn their internal design into a fact. Talk about your lock and your free count.

## Features

This section builds assign for one stop first. Many stops and the rate limit come after the `409` for one seat passes.

| | MVP | stretch |
| --- | --- | --- |
| What | One stop, one seat one rider | Many stops and a rate limit |
| API | free count, assign | a limit header |
| Data | locked seat state | a stop id |
| Done | The second assign is 409 | Two stops have separate counts |

The MVP is finished when the second assign returns `409`. The stretch is finished when two stops keep separate free counts.

## Chapters

From these links, take the lock and the count, not a company story.

- [Ride dispatch](../../system-design/ride-hailing/)
- [Hashing](../../dsa/hashing/)
- [Transactions](../../sql/transactions-acid/)
- [Rate limiting](../../system-design/rate-limiting/)
- [REST](../../spring/rest-controller/)

From ride dispatch, take the idea that supply is one seat and demand is one request. If that lesson uses a company as an example, do not turn the example into a fact about your campus. Your MVP is one stop.

From hashing, take the lookup from request id to seat. One request must not join two seats.

From transactions, take the row lock. Read a free seat, lock it, write the request id, then commit. Two transactions must not take the same seat.

From rate limiting, take the stretch header. Do not add this check in the MVP. Build a correct assign first, then the limit.

From REST, the free count is a get and assign is a post. Do not mix them into one method. Reading the count does not lock a seat.

## Architecture

In the diagram a rider asks the desk for a seat. The desk locks one free seat. A second rider does not receive that same seat.

:::diagram
title: One seat one rider
caption: A rider asks the desk, the desk locks one free seat, and a second rider does not receive that same seat.
lane: rider | dispatch desk | seat row
:::

The rider sends a stop id and their request id. The desk chooses one `free` seat at that stop. Inside the transaction the row is locked, the state becomes `locked`, and the request id is written on that row. Only after commit can a second request see the row, and by then the state is not free.

The free count counts this same table. Locked rows are not in the count. If you keep the count in a cache, the old number shows after assign. Do not keep a cache in the MVP.

A second stop is separate rows in the stretch. Without a stop id you will give this rider a seat from another stop. The rate limit lands on the assign path later. If the limit fails, do not lock a seat at all.

## Data and API

`GET /stops/{id}/free` returns the count of free seats at that stop. The number is a `count` of rows whose state is `free`. If no seat is free, the answer is `0`, and that is not an error.

`POST /assign` takes a request id and joins it to one free seat. The first call returns `200`, with the seat id, and sets the state to `locked`. The second call on that same seat returns `409`. If no free seat remains, the answer is also `409`. A locked seat is not given out again.

The seat table has id, stop id, state, and request id. The state is `free` or `locked`. The request id is filled when the state is locked. In the MVP the stop id is a single value, but keep the column so the stretch adds a filter, not a new table.

Run one case. The stop has one seat. The free count is `1`. Meera assigns and receives `200`. The free count becomes `0`. Arun assigns and receives `409`. Meera's request id stays on that seat. Arun's id is not written there.

If the same request id arrives again, return the same seat. Do not give a second seat. The rider pressed the button twice, and they do not need two seats.

## Milestones

Each line is true only after you have seen both the count and the state.

1. The free count. Done when: the count of empty seats comes back.
2. Assign one seat. Done when: the state is locked and the request id is on that row.
3. The second assign. Done when: the answer is 409 and the first request remains on that same seat.

For the first check, one free seat has count `1`, and after lock the count is `0`. For the second check, read the state and the request id after assign. For the third check, a second request returns `409` and the first id does not change.

## Hints

Do assign inside a transaction. Read a free seat, lock the row, write the request id, set the state to `locked`, then commit. Without the lock, two transactions read the same `free` row and both return `200`.

`select ... for update` holds that row against a second transaction until the first commit. An `update` also wins only when `where state = 'free'`. Keep both. The read lock says which seat was chosen. The where condition stops the second write.

Do not cache the count. Each get should come from the query. You forget to drop the cache after assign, and the rider sees `1` when the seat is locked.

Keep the request id unique when it is not null. A second assign finds the old seat by that id and returns the same one.

Do not add the rate limit before the MVP. A wrong header hides a real `409`, because the request never reaches the seat. Pass the lock first. The limit runs later, before assign chooses a seat.

Do not write an internal matching fact about a ride company. You have one stop and one row lock. Talk about those.

## Testing and deployment

The free count is `1`. The first assign is `200`. The second is `409`. The free count is `0`. The first request id is on the seat. The second request id is not on any seat.

Send the same request id twice. Both times the same seat id comes back. The free count does not drop twice. Dropping once is enough.

A test of two stops belongs to the stretch. A seat at one stop must not appear in the other stop's count. Keep a single stop in the MVP test.

Keep one database file on your machine. Use Docker when the stretch assigns many stops from separate processes. The health check passes when, after a restart, a locked seat still shows as locked and the free count is the same. A lock in memory falls over on restart and the seat looks free again.

## Resume

Fill the brackets after you have counted them from your own run.

- Built a campus dispatch desk. One seat, one rider. `[your measured assigns]` assigns ran.
- A double assign returns 409. The conflict count was `[your measured conflicts]`.
- The free count drops after the lock. The peak free seats were `[your measured free seats]`.

The first blank counts assign calls that returned `200`. The second counts calls that returned `409`. The third is the free seats at the moment the count was highest. Do not write a guess, and do not bring in a company's number.

## Interview Q&A

:::qa
What does the second rider receive?
---
The second rider receives `409`. The seat is `locked` and the first request id is on that row. The second id is not written there. This holds only when assign locks the row inside a transaction and the update wins only on the `free` state. Without the lock, both riders see `200` and one seat goes to two people.
:::

:::qa
What is the free count?
---
The free count is the number of seats whose state is `free`, at that stop. It is not a number stored on the side. The query runs `count`. Assign sets the seat to `locked`, so the next count is one smaller. If you keep the count in a cache, the old number shows. If no seat is free, the answer is `0`, and that is not an error.
:::

:::qa
Why is this not a clone of a ride company?
---
This is one stop on a campus. Supply is the free seats at that stop and demand is one request. Matching here means one row lock. That does not tell you how a ride company joins seats internally. In an interview, talk about your `409`, your free count, and your transaction. Do not describe their internal design.
:::

:::qa
Why is the rate limit not in the MVP?
---
A rate limit stops a flood of assign calls. It does not solve a seat conflict. A wrong limit hides a real double assign, because the request never reaches the seat. First pass `409` from the lock. In the stretch the limit header runs before assign, and on a failed limit you do not lock a seat.
:::

## Pitfalls

- Assigning twice without a lock. One seat then goes to two riders.
- Caching the free count and leaving it stale. The rider sees a free seat that is locked.
- Stating a ride company's internal matching as a fact. This is your one stop.
- Adding the rate limit before the MVP. A real `409` never reaches the request.
- Giving the same request id a second seat. Pressing the button twice must not produce two seats.
