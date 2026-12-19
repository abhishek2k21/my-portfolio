---
title: "Object and blob storage"
slug: object-storage
section: system-design
description: "25,000,000 bytes aur 8,000,000 byte part size 4 parts maangta hai, aur second 100 pe 60s TTL ke saath second 150 pe presign ke 10 second bachte hain."
tags: ["object","blob","presign"]
code: none
---

## Why it matters

User fee receipt ya PDF upload karta hai: file badi hai, aur storage account key browser mein nahi rakhni. Object store poori file ko ek immutable blob + metadata ki tarah rakhta hai, isliye block disk ki tarah beech ka ek byte edit nahi hota. Presigned URL browser ko bina account key ke short-lived upload permission deti hai (`issued = 100s, TTL = 60s` -> second `150` pe `10s` bache hain), aur multipart upload `25,000,000` bytes ko `8,000,000`-byte parts mein tod kar `4` parts mein bhejta hai.

## Definition

Object ek raw blob (bytes) aur uske metadata (`key`, `size`, `content-type`, `etag`) ka joda hai. ETag bytes ka fingerprint hai jo badalne par naya banta hai. Object store mein in-place byte edit nahi hota; same key pe naya `PUT` poora purana object replace karta hai.

Presigned URL ek cryptographic signature wali temporary permission hai jo sirf ek key, action (`PUT`/`GET`), aur expiry (`issued + ttl`) ke liye valid rehti hai. Agar upload fail ho aur expiry (`160s`) nikal jaaye, to naya presign lena padta hai. Multipart upload badi file ko parts mein todta hai taaki ek part fail hone par sirf wahi part dubara jaaye. Lifecycle rules purane objects ko saste colder tiers mein move karti hain, aur CDN popular blobs ko edge pe cache karta hai jabki searchable metadata SQL DB mein rehta hai.

| | Block disk | File share | Object store |
| --- | --- | --- | --- |
| Kya hai | Sectors, byte offset se | Path aur byte range | Key se poora blob + metadata |
| Bytes edit | Beech ka byte in-place badalta hai | Range likh sakte ho | Poora naya object `PUT` hota hai |
| Metadata | Filesystem alag rakhta hai | Naam aur size path pe | Key, size, content-type, ETag |
| Kab use karo | Database ki apni disk | Shared office folder | Receipt photo, PDF, video, backups |

## Example

Brute tarika hai browser ko storage account key de dena ya 25 MB ki file ko single non-resumable `PUT` mein bhejna: key leak hone par poora bucket khul jaata hai aur 90% upload ke baad drop hone par poori 25 MB dubara bhejni padti hai.

Better tarika hai 25 MB file ko app server ke through proxy karna: account key server pe safe rehti hai, par app servers ki memory aur network bandwidth waste hoti hai.

Optimal tarika hai short-lived presigned URL (`TTL = 60s`) ke saath multipart upload (`ceil(25,000,000 / 8,000,000) = 4` parts) taaki browser seedhe object store pe upload kare aur failed part akele retry ho sake.

:::diagram
title: Browser presign se blob rakhta hai
caption: Browser ko short-lived presigned URL milti hai aur woh account key ke bina multipart blob seedhe object store mein put karta hai.
lane: browser | presign | object store | blob
:::

Browser seedhe object store ko presigned multipart part `PUT` karta hai:

```http
PUT /receipts/stu_17/fee.pdf?partNumber=4&uploadId=up_99&X-Amz-Expires=60 HTTP/1.1
Host: s3.example.amazonaws.com
Content-Length: 1000000
Content-Type: application/pdf
```

Server ki presign metadata aur lifecycle contract JSON mein:

```json
{
  "key": "receipts/stu_17/fee.pdf",
  "size_bytes": 25000000,
  "part_size_bytes": 8000000,
  "total_parts": 4,
  "presign_issued_sec": 100,
  "presign_ttl_sec": 60,
  "checked_at_sec": 150,
  "seconds_remaining": 10
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Multipart count | `ceil(25,000,000 / 8,000,000)` B | `4` parts (3 × 8 MB + 1 × 1 MB) |
| Exact 2-part file | `16,000,000 / 8,000,000` B | `2` parts (0 remainder) |
| Presign expiry time | Issued at `100s` + TTL `60s` | Expires at `160s` |
| Remaining TTL at 150s | `160s - 150s` | `10s` remaining (`161s` -> rejected) |
| App bandwidth saved | Direct browser-to-store upload | `25 MB` offloaded from app tier |

## Dry run

Maan lo student `stu_17` `25,000,000` bytes ki PDF upload karta hai. Server `t = 100s` pe `60s` TTL wali presigned URL deta hai (expiry `t = 160s`). Client file ko `8,000,000`-byte parts mein todta hai: `3` parts `24,000,000` bytes rakhte hain, isliye bache `1,000,000` bytes ke liye `4th` part banta hai. Second `150` pe client `4th` part `PUT` karta hai — abhi `160 - 150 = 10s` bache hain, isliye store upload accept karke multipart object complete karta hai aur naya ETag return karta hai.

## Common mistakes

- Object ke beech ka ek byte edit karne ki koshish karna; object store poora naya object `PUT` karta hai.
- Storage account key browser JS mein rakh dena instead of short-lived presigned URLs.
- Second `150` pe presigned URL ko expired maan lena; `100 + 60 = 160s` pe expire hoti hai.
- `25,000,000` bytes ke liye `3` parts bolna; `3 × 8,000,000 = 24,000,000` hi hote hain.
- CDN ko metadata query ka source maan lena; searchable metadata database mein rehta hai.

## Summary

- **Object model.** Object = raw blob bytes + metadata (`key`, `size`, `content-type`, `etag`).
- **Full replace.** Beech ka byte nahi badalta; same key pe naya `PUT` poora object replace karta hai.
- **Presigned URLs.** Second `100` pe `60s` TTL wali URL second `160` pe expire hoti hai, isliye `150s` pe `10s` bachte hain.
- **Multipart math.** `(25,000,000 + 8,000,000 - 1) / 8,000,000 = 4` parts, taaki fail part akele retry ho.
- **Storage + DB.** CDN blob cache karta hai, lifecycle older blobs ko cold tier bhejta hai, aur queries SQL DB mein rehti hain.

## Practice

1. `25,000,000` bytes aur `8,000,000` byte part size pe `3` ke bajaye `4` parts kyun chahiye, aur `16,000,000` bytes pe kitne lagenge?

:::answer
3 parts sirf `24,000,000` bytes rakhte hain, isliye bache `1,000,000` bytes ke liye `4th` part chahiye (`ceil = 4`). `16,000,000` bytes `8,000,000` se poori tarah divide hota hai, isliye theek `2` parts lagenge.
:::

2. Agar presigned URL second `100` pe `60s` TTL ke saath issue hui hai, to second `150` aur `161` pe kya hoga?

:::answer
URL `100 + 60 = 160s` pe expire hoti hai. Second `150` pe `10` seconds bache hain isliye upload chalega; second `161` pe `left = -1` hoga aur object store request `403 Forbidden` se reject kar dega.
:::

3. Object store mein "student 17 ki 500 se badi saari receipts" query kyun nahi chalani chahiye?

:::answer
Object store sirf `key` se lookup ke liye bana hai. Rich filtering aur range queries ke liye metadata SQL/NoSQL database mein rakhte hain aur wahan se mili `key` se object store fetch karte hain.
:::

## Interview Q&A

:::qa
Object store mein beech ka ek byte in-place edit kyun nahi hota?
---
Object store immutable blobs ko key ke under rakhta hai aur erasure coding/replication ke saath poora object write karta hai. Partial edit API dene pe bhi store ko poora blob rewrite karna padta, isliye same key pe naya `PUT` poora object replace karta hai aur naya `ETag` deta hai.
:::

:::qa
Presigned URLs security aur scalability dono kaise improve karti hain?
---
Browser ko kabhi master account key nahi milti; use sirf ek scoped, short-lived signed URL (`TTL = 60s`) milti hai. Saath hi bytes app servers se bypass hokar seedhe object store pe jaate hain, jisse app tier bandwidth bachti hai.
:::

:::qa
Multipart upload badi files ke liye kyun zaroori hai?
---
25 MB ya 5 GB ki file ko `8 MB` parts mein todne se parts parallel upload ho sakte hain, aur agar 1 part network drop pe fail ho to poori file ke bajaye sirf wahi part retry hota hai.
:::

:::qa
CDN ke saath object update karne par stale cache kaise rokte hain?
---
Purane object ko same key pe overwrite karne ke bajaye versioned keys (jaise `receipt-v2.pdf`) ya content hash keys use karte hain, ya ETag change pe CDN cache invalidation trigger karte hain.
:::

:::qa
Lifecycle policies object storage cost kaise kam karti hain?
---
30 ya 90 din purane receipts aur logs jo rarely open hote hain, unhe automatic rule se S3 Glacier jaise colder tier pe move kar diya jaata hai, jisse per-GB cost kaafi ghat jaati hai aur key wahi rehti hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Amazon S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
2. [Amazon S3 multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
3. [Amazon S3 lifecycle management](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html)
4. [HTTP ETag header (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-etag)
5. [MDN HTTP conditional requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests)
6. [PostgreSQL metadata indexing](https://www.postgresql.org/docs/current/indexes-intro.html)
