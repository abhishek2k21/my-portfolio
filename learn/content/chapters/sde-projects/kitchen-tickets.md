---
title: Kitchen tickets
slug: kitchen-tickets
section: sde-projects
description: Counter ticket banata hai. Kitchen state badalta hai. Ek ticket do baar cook nahi.
tags: [project, kitchen-tickets]
template: guide
code: none
---

## Why it matters

Kitchen display ek menu CRUD nahi hai. Ticket ki state new, cooking, ready hoti hai, aur wahi cook click do baar ready nahi karta. Interview mein aap queue, state machine, aur idempotent transition dikha sakte ho.

Point 1. Naya ticket state new. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Cooking sirf new se. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Ready sirf cooking se. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Same transition key doosri baar no-op. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek kitchen. Stretch kai stations. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Order items ticket ke andar. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | new, cooking, ready | Kai stations |
| API | create, cooking, ready | station id |
| Data | ticket state | station column |
| Done | Ready se ready no-op | Do stations alag queue |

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

`POST /tickets` naya ticket. `POST /tickets/{id}/cooking` aur `/ready` state badalte hain.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Create new.
Ho gaya jab: state new.

2. Cooking transition.
Ho gaya jab: new se cooking.

3. Ready idempotent.
Ho gaya jab: doosri ready call state ready.

## Hints

Allowed transitions ek map mein likho. Galat transition 409. Key ko transition row mein unique rakho.

Point 1. Naya ticket state new. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Cooking sirf new se. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Ready sirf cooking se. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Same transition key doosri baar no-op. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek kitchen. Stretch kai stations. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Order items ticket ke andar. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Create ke baad new. Cooking ke baad cooking. Ready do baar, state ready, ek hi transition row.

Point 1. Naya ticket state new. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Cooking sirf new se. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Ready sirf cooking se. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Same transition key doosri baar no-op. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek kitchen. Stretch kai stations. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Order items ticket ke andar. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Kitchen ticket board banaya. States new, cooking, ready. `[your measured tickets]` tickets bane.
- Galat transition 409. Reject count `[your measured rejects]` tha.
- Ready dobara no-op hai. Replay count `[your measured replays]` tha.

## Interview Q&A

:::qa
Ready do baar?
---
State ready rehta hai. Doosri row nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Cooking se pehle ready?
---
409. Transition allowed nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Queue kyun?
---
Counter likhta hai, kitchen baad mein padhta hai. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- State ko string compare bina map.
- Menu CRUD bana dena.
- Ready ko do baar count karna.
- Kai stations ko MVP mein.

