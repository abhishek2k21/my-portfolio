---
title: Gate log
slug: gate-log
section: sde-projects
description: Andar aane aur bahar jaane ka log. Abhi kaun andar hai.
tags: [project, gate-log]
template: guide
code: none
---

## Why it matters

Gate pe sawal list ki length nahi hai. Sawal yeh hai ki kaun abhi andar hai. Bahar jaane ki row ke bina woh student andar ki query mein rehta hai. Java backend interview mein aap event log aur current state ka farq dikha sakte ho.

Point 1. Har entry ek nayi row hai, update nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Exit usi student ki latest open entry ko band karti hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Inside query woh entries hain jin ka exit null hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Do entry bina exit ke allowed nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek gate hai. Stretch kai gates hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time database ka hai, memory ka nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek gate, open rows | Kai gates |
| API | enter, exit, inside | gate id filter |
| Data | entry row, exit null | gate column |
| Done | Exit ke baad inside se hatna | Do gates ka alag count |

## Chapters

- [Filtering](../../sql/filtering-sorting/)
- [Aggregation](../../sql/aggregation-groupby/)
- [CRUD](../../sql/sql-crud/)
- [REST](../../spring/rest-controller/)
- [Maps](../../java-core/maps/)

## Architecture

:::diagram
title: Entry then exit
caption: A student enters through the gate, the log stores an open row, and the exit closes that same row.
lane: student | gate log | inside query
:::

## Data and API

`POST /entries` student ko andar likhta hai. `POST /entries/{id}/exit` use band karta hai. `GET /inside` open rows lautata hai.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Enter ek row banata hai.
Ho gaya jab: doosri enter open row pe rukti hai.

2. Exit open row band karta hai.
Ho gaya jab: inside query se naam hat ta hai.

3. Inside sirf open rows.
Ho gaya jab: exit wali row list mein nahi.

## Hints

Exit time ko update se bharo, row delete mat karo. Andar ki ginti `exit is null` se aati hai.

Point 1. Har entry ek nayi row hai, update nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Exit usi student ki latest open entry ko band karti hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Inside query woh entries hain jin ka exit null hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Do entry bina exit ke allowed nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek gate hai. Stretch kai gates hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time database ka hai, memory ka nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Enter ke baad inside mein naam ho. Exit ke baad na ho. Do enter me se doosri 409 ho.

Point 1. Har entry ek nayi row hai, update nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Exit usi student ki latest open entry ko band karti hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Inside query woh entries hain jin ka exit null hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Do entry bina exit ke allowed nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek gate hai. Stretch kai gates hain. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Time database ka hai, memory ka nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Gate log banaya jo entry aur exit alag rows rakhta hai. Ek din mein `[your measured entries]` entries aayi.
- Inside query sirf open rows ginati hai. Peak andar `[your measured headcount]` tha.
- Doosri entry bina exit ke reject hoti hai. Reject count `[your measured rejects]` tha.

## Interview Q&A

:::qa
Inside kaun hai?
---
Woh rows jin ka exit null hai. Delete se nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Doosri entry?
---
Open row ho to 409. Nayi row nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Stretch?
---
Kai gates, alag counts. MVP ek gate. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Row delete karke history mitana.
- Exit null ko andar na ginna.
- Do open entries allow karna.
- Memory list ko restart ke baad sach maan na.

