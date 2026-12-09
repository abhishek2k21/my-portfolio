---
title: Fee ledger
slug: fee-ledger
section: sde-projects
description: Ek payment key ek baar likhi jaati hai. Dues student ke hisaab se.
tags: [project, fee-ledger]
template: guide
code: none
---

## Why it matters

Fee desk pe wahi payment do baar click hone se do baar nahi katni chahiye. Yeh list CRUD nahi hai. Yeh idempotent post hai aur dues ka sum hai. Interview mein aap key, transaction, aur validation dikha sakte ho.

Point 1. Payment key client bhejta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Same key doosri baar wahi row lautati hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Dues unpaid rows ka sum hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Transaction ke bina aadha write mat chhodo. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek student ka ledger. Stretch receipt pdf. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Amount positive hona chahiye. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Idempotent payment | Receipt file |
| API | post payment, get dues | download receipt |
| Data | payment key unique | file id |
| Done | Same key same id | File alag se save |

## Chapters

- [Idempotency](../../system-design/idempotency/)
- [Transactions](../../sql/transactions-acid/)
- [Validation](../../spring/validation/)
- [REST](../../spring/rest-controller/)
- [Spring transactions](../../spring/transactions/)

## Architecture

:::diagram
title: One payment key
caption: The desk receives a payment key, writes the row once, and the dues query ignores that paid row.
lane: student | fee desk | dues query
:::

## Data and API

`POST /payments` key aur amount leta hai. `GET /students/{id}/dues` unpaid sum deta hai.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Payment ek baar likho.
Ho gaya jab: same key same id deti hai.

2. Dues unpaid sum.
Ho gaya jab: paid row sum mein nahi.

3. Negative amount reject.
Ho gaya jab: 400 aata hai, row nahi.

## Hints

Key ko header ya body mein lo aur unique column banao. Conflict pe existing row padho.

Point 1. Payment key client bhejta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Same key doosri baar wahi row lautati hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Dues unpaid rows ka sum hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Transaction ke bina aadha write mat chhodo. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek student ka ledger. Stretch receipt pdf. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Amount positive hona chahiye. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Same key do baar bhejo, ek row ho. Dues uske baad ghaten. Amount -1 pe 400.

Point 1. Payment key client bhejta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Same key doosri baar wahi row lautati hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Dues unpaid rows ka sum hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Transaction ke bina aadha write mat chhodo. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek student ka ledger. Stretch receipt pdf. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Amount positive hona chahiye. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Fee ledger banaya jisme payment key ek baar likhi jaati hai. `[your measured payments]` payments record hue.
- Duplicate key par naya charge nahi banta. Duplicate count `[your measured duplicates]` tha.
- Dues unpaid rows ka sum hai. Closing dues `[your measured dues]` the.

## Interview Q&A

:::qa
Same key dobara?
---
Wahi payment row. Doosra charge nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Dues kya hai?
---
Unpaid rows ka sum. Paid rows bahar. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Transaction kyun?
---
Payment aur due update ek saath commit. Aadha nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Key ke bina do charges.
- Dues ko memory mein rakhna.
- Negative amount allow karna.
- Stretch receipt ko MVP mein daalna.

