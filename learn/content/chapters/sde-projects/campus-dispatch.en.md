---
title: Campus dispatch
slug: campus-dispatch
section: sde-projects
description: One shuttle seat, one request. A second request does not get that seat.
tags: [project, campus-dispatch]
template: guide
code: none
---

## Why it matters

One campus shuttle seat must not go to two riders. This is not a clone of a ride company. It is a campus desk with a nearby count and a lock. In an interview you can show supply, the lock, and a double assign.

Point 1. The nearby count is the free seats at that stop. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Assign joins one seat to one request. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. A second request on that seat is 409. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The lock is on the database row. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one stop. The stretch is many stops. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. A rate limit on assign can be a stretch. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | One stop, one seat one rider | Many stops and a rate limit |
| API | free count, assign | a limit header |
| Data | locked seat state | a stop id |
| Done | The second assign is 409 | Two stops have separate counts |

## Chapters

- [Ride dispatch](../../system-design/ride-hailing/)
- [Hashing](../../dsa/hashing/)
- [Transactions](../../sql/transactions-acid/)
- [Rate limiting](../../system-design/rate-limiting/)
- [REST](../../spring/rest-controller/)

## Architecture

:::diagram
title: One seat one rider
caption: A rider asks the desk, the desk locks one free seat, and a second rider does not receive that same seat.
lane: rider | dispatch desk | seat row
:::

## Data and API

`GET /stops/{id}/free` returns the count. `POST /assign` joins a seat and a request.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. A free count.
Done when: the number of empty seats.

2. Assign one seat.
Done when: the state is locked.

3. A second assign.
Done when: 409 and the first request stays.

## Hints

Do assign inside a transaction: read a free seat, lock it, write the request id. Two transactions must not take the same seat.

Point 1. The nearby count is the free seats at that stop. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Assign joins one seat to one request. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. A second request on that seat is 409. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The lock is on the database row. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one stop. The stretch is many stops. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. A rate limit on assign can be a stretch. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

The free count is 1. The first assign is 200. The second is 409. The free count is 0.

Point 1. The nearby count is the free seats at that stop. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Assign joins one seat to one request. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. A second request on that seat is 409. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The lock is on the database row. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one stop. The stretch is many stops. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. A rate limit on assign can be a stretch. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a campus dispatch desk. One seat goes to one rider. It completed `[your measured assigns]` assigns.
- A double assign returns 409. The conflict count was `[your measured conflicts]`.
- The free count drops after the lock. Peak free seats were `[your measured free seats]`.

## Interview Q&A

:::qa
A second rider?
---
409. The seat is locked. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Free count?
---
The seats whose state is free. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
A company clone?
---
No. A campus desk, with one stop in the MVP. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- Two assigns without a lock.
- Caching the count until it is stale.
- Claiming a ride company's internals.
- Building the rate limit before the MVP.

