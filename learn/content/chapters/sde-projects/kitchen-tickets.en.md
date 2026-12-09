---
title: Kitchen tickets
slug: kitchen-tickets
section: sde-projects
description: The counter creates a ticket. The kitchen changes state. One ticket is not cooked twice.
tags: [project, kitchen-tickets]
template: guide
code: none
---

## Why it matters

A kitchen display is not menu CRUD. A ticket moves through new, cooking, and ready, and the same cook click does not ready it twice. In an interview you can show a queue, a state machine, and an idempotent transition.

Point 1. A new ticket starts at new. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Cooking is only from new. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Ready is only from cooking. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The same transition key is a no-op the second time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one kitchen. The stretch is many stations. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Order items live inside the ticket. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Features

| | MVP | stretch |
| --- | --- | --- |
| What | new, cooking, ready | Many stations |
| API | create, cooking, ready | a station id |
| Data | ticket state | a station column |
| Done | Ready to ready is a no-op | Two stations have separate queues |

## Chapters

- [Queues](../../dsa/queue-deque/)
- [System queues](../../system-design/queues/)
- [Idempotency](../../system-design/idempotency/)
- [REST](../../spring/rest-controller/)
- [Docker](../../spring/docker-deploy/)

## Architecture

:::diagram
title: Ticket states
caption: The counter writes a new ticket, the kitchen moves it to cooking, then to ready, and a repeat click stays on ready.
lane: counter | ticket queue | kitchen
:::

## Data and API

`POST /tickets` creates a ticket. `POST /tickets/{id}/cooking` and `/ready` change the state.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Create new.
Done when: the state is new.

2. The cooking transition.
Done when: new becomes cooking.

3. Ready is idempotent.
Done when: a second ready call stays ready.

## Hints

Write the allowed transitions in one map. A wrong transition is 409. Keep the key unique on the transition row.

Point 1. A new ticket starts at new. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Cooking is only from new. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Ready is only from cooking. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The same transition key is a no-op the second time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one kitchen. The stretch is many stations. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Order items live inside the ticket. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

## Testing and deployment

After create the state is new. After cooking it is cooking. Ready twice stays ready, with one transition row.

Point 1. A new ticket starts at new. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 2. Cooking is only from new. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 3. Ready is only from cooking. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 4. The same transition key is a no-op the second time. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 5. The MVP is one kitchen. The stretch is many stations. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Point 6. Order items live inside the ticket. Say this on its own in the interview. Say the input, the unit, and the done-when check. Write a number only after you measured it yourself. Do not turn a placeholder into a real resume metric.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Built a kitchen ticket board. States are new, cooking, and ready. It created `[your measured tickets]` tickets.
- A wrong transition returns 409. The reject count was `[your measured rejects]`.
- Ready again is a no-op. The replay count was `[your measured replays]`.

## Interview Q&A

:::qa
Ready twice?
---
The state stays ready. There is no second row. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Ready before cooking?
---
409. The transition is not allowed. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::
:::qa
Why a queue?
---
The counter writes, and the kitchen reads later. This is the guide rule. A measured number comes later, inside the placeholder, after you run the project.
:::

## Pitfalls

- Comparing state strings without a map.
- Turning it into menu CRUD.
- Counting ready twice.
- Putting many stations into the MVP.

