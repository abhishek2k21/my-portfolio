---
title: Exam seating
slug: exam-seating
section: sde-projects
description: Ek seat ek student. Hold thodi der, phir confirm ya release.
tags: [project, exam-seating]
template: guide
code: none
---

## Why it matters

Exam hall mein do students ek seat nahi le sakte. Yeh movie ticket ki copy nahi hai. Yeh college ki seating hai jisme hold expire hota hai. Interview mein aap lock, expiry, aur unique seat dikha sakte ho.

Point 1. Hold seat ko student ke naam thodi der karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Confirm payment jaisa final karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Expire hold ko release karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Do hold ek seat pe nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek hall. Stretch kai halls. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time database column hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek hall, hold aur confirm | Kai halls |
| API | hold, confirm, release | hall filter |
| Data | seat state, holder, until | hall id |
| Done | Doosra hold 409 | Alag hall alag seat |

## Chapters

- [Ticket booking](../../system-design/ticket-booking/)
- [Transactions](../../sql/transactions-acid/)
- [Hashing](../../dsa/hashing/)
- [REST](../../spring/rest-controller/)
- [Keys](../../sql/keys-constraints/)

## Architecture

:::diagram
title: Hold then confirm
caption: A student holds one seat, confirm makes it final, and expiry puts the seat back for someone else.
lane: student | seat hold | hall desk
:::

## Data and API

`POST /seats/{id}/hold` student id leta hai. `POST /seats/{id}/confirm` final karta hai. `POST /seats/{id}/release` wapas karta hai.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Hold ek seat.
Ho gaya jab: doosra student 409 paata hai.

2. Confirm final.
Ho gaya jab: release ke baad bhi seat usi ki.

3. Expiry release.
Ho gaya jab: until ke baad seat khali.

## Hints

Until ko column mein likho. Request time se compare karo, memory timer se nahi.

Point 1. Hold seat ko student ke naam thodi der karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Confirm payment jaisa final karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Expire hold ko release karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Do hold ek seat pe nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek hall. Stretch kai halls. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time database column hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Do hold me se doosra 409. Confirm ke baad state final. Purani until wali seat khali dikhe.

Point 1. Hold seat ko student ke naam thodi der karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Confirm payment jaisa final karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Expire hold ko release karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Do hold ek seat pe nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek hall. Stretch kai halls. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time database column hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Exam seating banayi jisme ek seat ek hold leti hai. `[your measured holds]` holds bane.
- Double hold reject hota hai. Reject count `[your measured conflicts]` tha.
- Expired holds release hote hain. Released count `[your measured releases]` tha.

## Interview Q&A

:::qa
Doosra hold?
---
409. Seat pe ek holder. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Confirm ke baad?
---
State final. Release use nahi kholta. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Expiry?
---
Until ke baad seat khali. Naya hold chalega. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Memory lock jo restart pe gir jaaye.
- Confirm ke baad bhi release allow.
- Until ko check na karna.
- Kai halls ko MVP mein laana.

