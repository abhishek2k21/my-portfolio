---
title: Canteen token desk
slug: canteen-token
section: sde-projects
description: Ek student ka ek khula token. Counter sabse purana token serve karta hai.
tags: [project, canteen-token]
template: guide
code: none
---

## Why it matters

Canteen pe do log ek hi plate nahi le sakte, aur line ka order dikhna chahiye. Yeh CRUD list nahi hai. Yeh ek queue hai jisme ek student ka ek open token hota hai. Java backend interview mein aap FIFO, idempotent issue, aur ek SQL unique key dikha sakte ho.

Point 1. Token tabhi naya banta hai jab us student ka koi open token na ho. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Serve hamesha sabse purane open token pe hota hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Dobara issue dabane se doosra token nahi banta. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Cancel sirf open token ko band karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. SQL unique key student aur open state pe lagti hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. MVP mein ek counter hai. Stretch mein kai counters hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek counter, ek open token | Kai counters |
| API | issue, next, cancel | counter id ke saath next |
| Data | token row, unique open student | counter column |
| Done | Dobara issue same id | Do counters ek token na serve karen |

## Chapters

- [Queues](../../dsa/queue-deque/)
- [Hashing](../../dsa/hashing/)
- [SQL CRUD](../../sql/sql-crud/)
- [Keys](../../sql/keys-constraints/)
- [REST controller](../../spring/rest-controller/)
- [Idempotency](../../system-design/idempotency/)

## Architecture

:::diagram
title: One open token
caption: The student asks the desk. The desk writes one open token, and the counter serves the oldest one.
lane: student | token desk | counter
:::

## Data and API

`POST /tokens` student id leta hai aur wahi open token lautata hai. `POST /tokens/next` sabse purana open token serve karta hai. `POST /tokens/{id}/cancel` use band karta hai.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Issue ek open token.
Ho gaya jab: doosri call wahi id deti hai.

2. Next purana token serve karta hai.
Ho gaya jab: do students mein pehla pehle aata hai.

3. Cancel ke baad naya token.
Ho gaya jab: cancel ke baad issue naya id deta hai.

## Hints

Token id database se lo. Memory list restart pe gayab ho jaati hai. Unique constraint ko error se pehchano, doosri row mat banao.

Point 1. Token tabhi naya banta hai jab us student ka koi open token na ho. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Serve hamesha sabse purane open token pe hota hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Dobara issue dabane se doosra token nahi banta. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Cancel sirf open token ko band karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. SQL unique key student aur open state pe lagti hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. MVP mein ek counter hai. Stretch mein kai counters hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Ek student ko do baar issue karo aur body ka id same ho. Do students ke baad next pehle wale ko de. Cancel ke baad wahi student naya token le sake.

Point 1. Token tabhi naya banta hai jab us student ka koi open token na ho. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Serve hamesha sabse purane open token pe hota hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Dobara issue dabane se doosra token nahi banta. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Cancel sirf open token ko band karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. SQL unique key student aur open state pe lagti hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. MVP mein ek counter hai. Stretch mein kai counters hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Canteen token desk banaya jisme ek student ka ek open token hota hai. Lunch pe `[your measured tokens]` tokens issue hue.
- Dobara issue pe naya row nahi banta. Is measurement ko `[your duplicate-issue count]` se bharo.
- Counter FIFO serve karta hai. Average wait `[your measured minutes]` tha.

## Interview Q&A

:::qa
Dobara issue pe kya hota hai?
---
Wahi open token laut ta hai. Nayi row unique key se rukti hai. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Next kis token ko leta hai?
---
Sabse purane open token ko. Memory order nahi, created time. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Stretch kya hai?
---
Kai counters. MVP ek counter hai. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Memory queue ko source of truth maan lena.
- Unique key ke bina do open tokens.
- Cancel ke baad bhi next us token ko dena.
- Stretch ke kai counters ko MVP mein ghusa dena.

