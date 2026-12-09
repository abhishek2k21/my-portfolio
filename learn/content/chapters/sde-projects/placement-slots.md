---
title: Placement slots
slug: placement-slots
section: sde-projects
description: Ek student ek slot. Doosri booking conflict.
tags: [project, placement-slots]
template: guide
code: none
---

## Why it matters

Placement drive mein ek student do companies ka same time slot nahi le sakta. Yeh form CRUD nahi hai. Yeh conflict aur unique booking hai. Interview mein aap constraint, 409, aur idempotent booking dikha sakte ho.

Point 1. Slot ek company aur ek time hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Booking student aur slot ka pair hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Same student doosra overlapping slot nahi le sakta. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Same key dobara wahi booking. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek din. Stretch waitlist. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Overlap SQL se check hota hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek din, koi overlap nahi | Waitlist |
| API | book, list | join waitlist |
| Data | unique student-slot, key | wait row |
| Done | Overlap 409 | Waitlist alag state |

## Chapters

- [Keys](../../sql/keys-constraints/)
- [Transactions](../../sql/transactions-acid/)
- [Idempotency](../../system-design/idempotency/)
- [Validation](../../spring/validation/)
- [REST](../../spring/rest-controller/)

## Architecture

:::diagram
title: One student one slot
caption: A student books one slot. A second overlapping slot is rejected, and the same key returns the first booking.
lane: student | slot desk | booking row
:::

## Data and API

`POST /bookings` student, slot, aur key leta hai. Conflict pe 409. `GET /students/{id}/bookings` uski list.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Ek booking.
Ho gaya jab: list mein ek row.

2. Overlap reject.
Ho gaya jab: 409 aur purani row.

3. Same key.
Ho gaya jab: wahi booking id.

## Hints

Overlap ko `student_id` aur time range pe query karo transaction ke andar. Unique key alag se idempotency ke liye.

Point 1. Slot ek company aur ek time hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Booking student aur slot ka pair hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Same student doosra overlapping slot nahi le sakta. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Same key dobara wahi booking. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek din. Stretch waitlist. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Overlap SQL se check hota hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Pehli booking 201. Overlap 409. Same key 200 aur wahi id.

Point 1. Slot ek company aur ek time hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Booking student aur slot ka pair hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Same student doosra overlapping slot nahi le sakta. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Same key dobara wahi booking. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek din. Stretch waitlist. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Overlap SQL se check hota hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Placement slot desk banaya. Ek student ek overlapping slot. `[your measured bookings]` bookings bani.
- Conflicts 409. Conflict count `[your measured conflicts]` tha.
- Idempotent key dobara wahi id deti hai. Replay count `[your measured replays]` tha.

## Interview Q&A

:::qa
Overlap pe kya?
---
409. Doosri row nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Same key?
---
Wahi booking. Nayi row nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Waitlist?
---
Stretch. MVP mein nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Check ko transaction ke bahar.
- Key aur overlap ko ek constraint maan na.
- Waitlist ko pehle banana.
- Time ko string compare galat format pe.

