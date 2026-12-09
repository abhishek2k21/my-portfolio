---
title: Mess bill split
slug: mess-split
section: sde-projects
description: Ek bill kai students mein. Balance aur settlement.
tags: [project, mess-split]
template: guide
code: none
---

## Why it matters

Hostel bill ko barabar baantna list CRUD nahi hai. Sawal yeh hai ki kaun kisko kitna deta hai, aur write aadha na rahe. Interview mein aap map balance, transaction, aur sum dikha sakte ho.

Point 1. Bill ek row hai aur shares alag rows. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Balance har student ka sum hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Settlement sabse bade debtor se creditor ko suggest karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Transaction ke bina aadha share mat likho. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek bill. Stretch kai bills ka mahina. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Amount paise integer mein. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Ek bill, equal split | Mahine ka hisaab |
| API | post bill, get balances | settlement list |
| Data | bill, shares | month id |
| Done | Sum shares total ke barabar | Do bills ka combined balance |

## Chapters

- [Hashing](../../dsa/hashing/)
- [Aggregation](../../sql/aggregation-groupby/)
- [Transactions](../../sql/transactions-acid/)
- [Spring transactions](../../spring/transactions/)
- [REST](../../spring/rest-controller/)

## Architecture

:::diagram
title: Bill then balances
caption: A bill is split into shares, each student gets a balance, and one settlement suggests who pays whom.
lane: payer | bill row | balance map
:::

## Data and API

`POST /bills` total aur student ids leta hai. `GET /balances` har student ka sum deta hai.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Bill aur shares.
Ho gaya jab: shares ka sum total ke barabar.

2. Balances.
Ho gaya jab: har student ka sum.

3. Settlement.
Ho gaya jab: ek debtor ek creditor ko suggest.

## Hints

Paise integer rakho. Float se 0.01 ka farq aayega. Last share ko remainder do taaki sum exact rahe.

Point 1. Bill ek row hai aur shares alag rows. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Balance har student ka sum hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Settlement sabse bade debtor se creditor ko suggest karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Transaction ke bina aadha share mat likho. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek bill. Stretch kai bills ka mahina. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Amount paise integer mein. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

100 ko 3 logon mein. Shares 34, 33, 33 ya aisa hi sum 100. Balance teen rows.

Point 1. Bill ek row hai aur shares alag rows. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Balance har student ka sum hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Settlement sabse bade debtor se creditor ko suggest karta hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Transaction ke bina aadha share mat likho. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP ek bill. Stretch kai bills ka mahina. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Amount paise integer mein. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Mess bill split banaya. Shares ka sum bill ke barabar. `[your measured bills]` bills split hue.
- Balance har student ka sum hai. Largest balance `[your measured balance]` tha.
- Remainder last share ko milta hai. Rounding gap `[your measured gap]` tha, target 0.

## Interview Q&A

:::qa
Sum kyun exact?
---
Integer paise aur remainder last share pe. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Balance kya hai?
---
Us student ki shares ka sum. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Transaction kyun?
---
Bill aur saari shares ek commit. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Float rupee.
- Aadha share commit.
- Settlement ko MVP se pehle.
- Balance ko cache mein bina invalidate.

