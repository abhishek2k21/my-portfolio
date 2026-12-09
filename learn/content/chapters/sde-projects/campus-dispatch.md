---
title: Campus dispatch
slug: campus-dispatch
section: sde-projects
description: Ek shuttle seat ek request. Doosri request ko wahi seat nahi.
tags: [project, campus-dispatch]
template: guide
code: none
---

## Why it matters

Campus shuttle pe ek seat do riders ko nahi milni chahiye. Yeh ride company ka clone nahi hai. Yeh ek campus desk hai jisme nearby count aur lock hai. Interview mein aap supply, lock, aur double assign dikha sakte ho.

Point 1. Nearby count us stop ki free seats hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Assign ek seat ko ek request se jodta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Doosri request us seat pe 409. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Lock database row pe hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek stop. Stretch kai stops. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Rate limit assign pe lag sakta hai, stretch. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek stop, ek seat ek rider | Kai stops aur rate limit |
| API | free count, assign | limit header |
| Data | seat state locked | stop id |
| Done | Doosra assign 409 | Do stops alag count |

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

`GET /stops/{id}/free` count deta hai. `POST /assign` seat aur request jodta hai.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Free count.
Ho gaya jab: khali seats ki ginti.

2. Assign ek seat.
Ho gaya jab: state locked.

3. Doosra assign.
Ho gaya jab: 409 aur pehli request.

## Hints

Assign ko transaction mein karo: free seat padho, lock karo, request id likho. Do transactions ek hi seat na lein.

Point 1. Nearby count us stop ki free seats hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Assign ek seat ko ek request se jodta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Doosri request us seat pe 409. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Lock database row pe hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek stop. Stretch kai stops. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Rate limit assign pe lag sakta hai, stretch. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Free count 1. Pehla assign 200. Doosra 409. Free count 0.

Point 1. Nearby count us stop ki free seats hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Assign ek seat ko ek request se jodta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Doosri request us seat pe 409. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Lock database row pe hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek stop. Stretch kai stops. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Rate limit assign pe lag sakta hai, stretch. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Campus dispatch desk banaya. Ek seat ek rider. `[your measured assigns]` assigns hue.
- Double assign 409. Conflict count `[your measured conflicts]` tha.
- Free count lock ke baad ghat ta hai. Peak free seats `[your measured free seats]` the.

## Interview Q&A

:::qa
Doosra rider?
---
409. Seat locked hai. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Free count?
---
Jin seats ka state free hai. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Company clone?
---
Nahi. Campus desk, ek stop MVP. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Lock ke bina do assign.
- Count ko cache karke stale rakhna.
- Ride company ka internal claim.
- Rate limit ko MVP se pehle.

