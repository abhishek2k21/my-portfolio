---
title: Notice feed
slug: notice-feed
section: sde-projects
description: Chhote hostel ka notice har member ki list mein. Bada notice ek baar, pull se.
tags: [project, notice-feed]
template: guide
code: none
---

## Why it matters

Notice board pe har post ko har bande ki list mein copy karna mehnga ho jaata hai jab hostel bada ho. Chhote group mein fanout theek hai. Bade group mein ek copy aur pull. Yeh news feed ka chhota roop hai, kisi company ka clone nahi.

Point 1. Chhote group mein har member ki inbox row. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Bada group ek notice row aur cursor. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Pagination cursor se, offset gehra nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Read cursor alag column hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP chhota group. Stretch bada group pull. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Author id notice pe hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Features

| | MVP | stretch |
| --- | --- | --- |
| Kya | Chhota group fanout | Bada group pull |
| API | post notice, get feed | cursor page |
| Data | inbox rows | one notice plus cursor |
| Done | Har member ko ek row | Bada group ek write |

## Chapters

- [News feed](../../system-design/news-feed/)
- [Pagination](../../system-design/pagination/)
- [Indexes](../../sql/indexes/)
- [REST](../../spring/rest-controller/)
- [Queues](../../dsa/queue-deque/)

## Architecture

:::diagram
title: Copy or pull
caption: A small hostel copies the notice into each inbox. A large hostel stores one notice and each member pulls the next page.
lane: author | notice store | member inbox
:::

## Data and API

`POST /notices` text aur group id leta hai. `GET /feed?cursor=` agla page deta hai.

Token table: id, student id, state, created time. State open ya served ya cancelled.

## Milestones

1. Chhote group mein fanout.
Ho gaya jab: har member ki ek inbox row.

2. Feed page.
Ho gaya jab: cursor ke baad agla page.

3. Read cursor.
Ho gaya jab: dubara wahi notice top pe nahi.

## Hints

Cursor ko last id banao. Offset 100000 mat chhodo. Group size ka cutoff code mein constant rakho aur comment karo.

Point 1. Chhote group mein har member ki inbox row. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Bada group ek notice row aur cursor. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Pagination cursor se, offset gehra nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Read cursor alag column hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP chhota group. Stretch bada group pull. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Author id notice pe hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

## Testing and deployment

Do members pe post ke baad do inbox rows. Cursor ke bina pehla page. Cursor ke saath doosra.

Point 1. Chhote group mein har member ki inbox row. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 2. Bada group ek notice row aur cursor. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 3. Pagination cursor se, offset gehra nahi. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 4. Read cursor alag column hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 5. MVP chhota group. Stretch bada group pull. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Point 6. Author id notice pe hai. Is baat ko interview mein alag se bolo. Input bolo, unit bolo, aur Ho gaya jab wala check bolo. Koi bhi number tab likho jab aapne khud naapa ho. Placeholder ko resume pe asli metric mat bana dena.

Local pe ek database file rakho. Docker tab jab stretch ek se zyada process ho. Health check tab jab process restart ke baad open token wahi rahe.

## Resume

- Hostel notice feed banaya. Chhote group mein fanout. `[your measured notices]` notices gaye.
- Feed cursor pagination use karta hai. Typical page `[your measured page size]` tha.
- Bade group ka stretch ek copy rakhta hai. Cutoff `[your chosen member cutoff]` members tha.

## Interview Q&A

:::qa
Fanout kab?
---
Jab members kam hon. Har ek ki row. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Pull kab?
---
Jab group cutoff se bada ho. Ek notice row. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::
:::qa
Cursor kya hai?
---
Akhri id. Offset nahi. Yeh guide ka rule hai. Measured number baad mein aayega, placeholder ke andar.
:::

## Pitfalls

- Har group pe fanout.
- Offset se gehra page.
- Read cursor ko notice row mein gholna.
- Company feed ka internal claim.

