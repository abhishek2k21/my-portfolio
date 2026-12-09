---
title: Kitchen tickets
slug: kitchen-tickets
section: sde-projects
description: The counter creates a ticket, the kitchen changes its state, and one ready click does not cook the ticket twice.
tags: [project, kitchen-tickets]
template: guide
code: none
---

## Why it matters

The kitchen screen is not the menu list. The menu is what the canteen sells. This project is the ticket that travels from the counter to the kitchen.

A new ticket is in state `new`. Then `cooking`, then `ready`. Only this path is allowed. `new` does not jump to `ready`. `ready` does not go back to `cooking`. That allowed path is a state machine. A state machine means the state changes only along the steps you wrote down.

Cooking happens only from `new`. Ready happens only from `cooking`. Pressing ready again leaves the state on `ready` and does not write a second transition row. That second call is a no-op. A no-op means no new effect.

A wrong step returns `409`. If the cook presses ready on a `new` ticket, the ticket does not become `cooking`, and it does not become `ready` either.

The same transition key does not apply a new effect the second time. The key belongs to this click. The second click does not write a second row.

The MVP is one kitchen. The stretch is many stations, and each station has its own queue. A queue means the counter writes now and the kitchen reads later. The two sides do not wait for each other inside one request.

The order items live on the ticket. A potato and a bread are not a separate menu CRUD. They are lines on that ticket.

## Features

This section starts with the three states of one kitchen. Many stations come after both the wrong step and the ready no-op pass.

| | MVP | stretch |
| --- | --- | --- |
| What | new, cooking, ready | Many stations |
| API | create, cooking, ready | a station id |
| Data | ticket state | a station column |
| Done | Ready to ready is a no-op | Two stations have separate queues |

The MVP is finished when ready to ready is a no-op. The stretch is finished when two stations' queues do not show each other's tickets.

## Chapters

From these links, take the line and the state.

- [Queues](../../dsa/queue-deque/)
- [System queues](../../system-design/queues/)
- [Idempotency](../../system-design/idempotency/)
- [REST](../../spring/rest-controller/)
- [Docker](../../spring/docker-deploy/)

From the queue lesson, take the order. The ticket created first shows first on the kitchen list. The order comes from created time.

From system queues, take this difference. The counter writes, the kitchen reads, and a slow reader does not stop the writer. In the MVP these are two methods, not two servers. A separate process is the stretch, and that is what the Docker lesson is for.

From idempotency, take the transition key. The same key does not write a new row the second time.

From REST, create, cooking, and ready are separate paths. Do not take the state name as a free string in the body. The client will send `done` and your machine will break.

From Docker, learn it when the stretch runs the counter and the kitchen as two processes. The MVP runs as one process and one database file.

## Architecture

In the diagram the counter writes a new ticket. The kitchen moves it to cooking, then to ready. A second click on ready leaves the state on ready.

:::diagram
title: Ticket states
caption: The counter writes a new ticket, the kitchen moves it to cooking, then to ready, and a repeat click stays on ready.
lane: counter | ticket queue | kitchen
:::

The counter sends a list of items. The queue writes one row in state `new`. When the kitchen asks for cooking, only a `new` row becomes `cooking`. When it asks for ready, only a `cooking` row becomes `ready`.

A second call on ready does not change the queue. If the transition row is already there, it stays. The kitchen does not receive `409` in this case, because the state is already where it wanted to go. A wrong step does receive `409`, such as ready from `new`.

A station id arrives on the ticket in the stretch. The kitchen list filters by that id. In the MVP every ticket belongs to one kitchen.

## Data and API

`POST /tickets` creates a new ticket. The body contains items, at least one. The state is `new`. The answer is the ticket id.

`POST /tickets/{id}/cooking` sets the state to `cooking` when it is still `new`. Otherwise it returns `409`. `POST /tickets/{id}/ready` sets the state to `ready` when it is still `cooking`. If the state is already `ready`, it stays there and a new transition row is not written.

The ticket table has id, state, created time, and later a station id. The item table has ticket id, name, and qty. The transition table has ticket id, from state, to state, and key. The key is unique.

Write the allowed steps in one map. `new` goes only to `cooking`. `cooking` goes only to `ready`. `ready` to `ready` is a no-op. What is not in the map is `409`.

Run one case. Ticket `7` is created, state `new`, with chai and a samosa in the items. After cooking the state is `cooking`. After ready it is `ready`. On the second ready the state stays `ready` and there is one transition row. Ready before cooking returns `409`, and the state stays `new`.

## Milestones

Each line is true only after you have seen both the state and the transition rows.

1. Create new. Done when: the state is new.
2. The cooking transition. Done when: new becomes cooking.
3. Ready is idempotent. Done when: a second ready call keeps the state ready.

For the first check, after create the row is `new`. For the second check, after cooking the state is `cooking`, and ready from `new` is `409`. For the third check, call ready twice. The state is `ready`. The transition table has one row for that step.

## Hints

Write the allowed transitions in one map, not in a long chain of ifs. When a new step arrives, one line in the map changes. In a chain you forget a state.

A wrong transition returns `409` and does not change the state. Put the old state in the update condition. `update ... where id = ? and state = 'new'` is what performs cooking. If two cooks click together, only one update wins.

Keep the key unique on the transition row. The same key must not insert the second time. The ready no-op can be recognised by that same key. Even without a key, do not write a second row for `ready` to `ready`.

Do not leave items without the ticket. If the ticket rolls back, the items roll back too. A half ticket shows the kitchen an empty plate.

Do not add stations in the MVP. If you forget the filter, another station's ticket lands on this screen. Pass the steps for one kitchen first.

## Testing and deployment

After create, the state is `new`. After cooking, it is `cooking`. Ready twice, the state is `ready`, and there is one transition row. Ready from `new` is `409`, and the state is `new`.

Empty items return `400` and no ticket row. Do not bring a second kitchen's story into the MVP test.

Each test clears its own tickets. An old `ready` makes the next test look like a no-op when you expected a new id.

Keep one database file on your machine. Use Docker when the stretch runs the counter and the kitchen as two processes. The health check passes when, after a restart, a `cooking` ticket still shows as `cooking`. A queue in memory is empty after a restart and the kitchen forgets the order.

## Resume

Fill the brackets after you have counted the tickets yourself.

- Built a kitchen ticket board. States new, cooking, ready. `[your measured tickets]` tickets were created.
- A wrong transition returns 409. The reject count was `[your measured rejects]`.
- Ready again is a no-op. The replay count was `[your measured replays]`.

The first blank counts created tickets. The second counts calls that returned `409`. The third counts ready calls that did not write a new transition row. Do not write a guess.

## Interview Q&A

:::qa
What happens when ready is pressed twice?
---
The state stays `ready` and a second transition row is not written. The first ready wrote `cooking` to `ready`. The second call sees that the state is already `ready`, so this is a no-op. Do not return `409` here, because the kitchen is asking for the state that is already there. If you write a new row, you will count one ticket as ready twice.
:::

:::qa
What happens on ready before cooking?
---
The answer is `409` and the state stays `new`. The allowed map has no step from `new` to `ready`. The update condition asks for the old state, so the row does not change. The ticket does not appear on the kitchen's ready list. The cooking call has to come first, and ready comes after it.
:::

:::qa
Why is there a queue here?
---
The counter writes the ticket and moves on. The kitchen reads `new` tickets later and moves them to cooking. The two sides do not wait for each other inside one request. In the MVP this is two methods and one table. A separate process is the stretch. The order does not come from a list in memory. It comes from created time, so the same ticket is still first after a restart.
:::

:::qa
Why is this not a menu CRUD?
---
The menu is the list of items the canteen sells, which you edit from day to day. This project does not change that list. It changes one order's ticket, from `new` to `cooking` to `ready`. The items are lines on that ticket. If you build a menu screen, the state machine drops out and you will describe the wrong project in an interview.
:::

## Pitfalls

- Comparing the state as a string without an allowed map. A name such as `done` becomes a state.
- Turning the project into menu CRUD. The rule of the ticket state drops out.
- Counting ready twice. The second call is a no-op, not a second row.
- Adding many stations in the MVP. Another station's ticket then shows on this screen.
- Committing the ticket and the items separately. The kitchen receives a ticket with no items.
