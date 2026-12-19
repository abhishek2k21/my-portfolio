---
title: File storage
slug: file-storage
section: system-design
description: 10 MB file aur 4 MB chunk 3 chunks maangta hai. Delta sync 4 mein se sirf 1 badla chunk upload karta hai.
tags: [chunks, blob, delta]
code: none
---

## Why it matters

Chhota edit poori file dubara bhej de to shared drive dheemi ho jaati hai, jabki badla sirf ek tukda hota hai. Interviewer ek drive ka design poochta hai. Asli job mein naam wali metadata row aur bade bytes alag jagah rehte hain, kyunki row baar-baar badalti hai aur bytes bade hote hain. Is lesson mein file `10,000,000` bytes (10 MB) hai aur chunk `4,000,000` bytes (4 MB) hai, isliye ceiling formula `3` chunks deta hai.

## Definition

File storage ek shared drive hai jismein file fixed-size chunks mein banti hai, taaki chhota edit poori file dubara upload na kare. Metadata row owner, naam, chunk IDs, aur version database mein rakhti hai. Raw bytes blob storage mein rehte hain. Delta sync local aur remote chunk hashes compare karta hai aur sirf badla hua chunk bhejta hai.

Metadata aur blob likhai alag calls hain. Chunk ID tab tak metadata mein publish mat karo jab tak blob `PUT` safal na ho chuka ho — warna reader missing bytes pe toot jaata hai. Do clients offline edit karein aur dono nayi version le aayein, to ek ko chupke mat girao; dono versions rakho ya conflict copy banao.

| | Metadata row | Blob chunk |
| --- | --- | --- |
| Kya hai | Owner, naam, chunk IDs, version | File ke raw bytes ka tukda |
| Size | Chhoti DB row (~500 B) | Is lesson mein 4,000,000 bytes tak |
| Kaise badalta hai | Ek chunk ID aur version update | Sirf badla chunk dubara upload |
| Common pitfall | Put se pehle ID publish karna | Ek edit pe poori file bhejna |

## Example

Brute tarika hai har chhote edit pe poori 10 MB file dubara upload karna, ya bytes ko seedhe database BLOB column mein rakhna. Network bandwidth waste hoti hai aur DB backup slow ho jaata hai.

Better tarika hai file ko 4 MB chunks mein todna (`ceil(10M / 4M) = 3` chunks) aur blob store mein rakhna, par bina hash check ke saare chunks dubara bhejna ya blob upload se pehle metadata commit kar dena.

Optimal tarika hai 4 MB chunking ke saath delta sync (hash comparison), pre-signed blob upload pehle, aur versioned metadata commit baad mein.

:::diagram
title: Ek badla chunk upar jaata hai
caption: Client sirf badla hua chunk blob store pe bhejta hai, aur put safal hone ke baad hi metadata row naya version publish karti hai.
lane: client | metadata row | blob store
:::

Metadata schema file aur uske ordered chunks ko alag tables mein rakhta hai:

```sql illustrative
CREATE TABLE files (
  file_id     UUID PRIMARY KEY,
  owner_id    UUID NOT NULL,
  name        TEXT NOT NULL,
  version     INT NOT NULL,
  updated_at  TIMESTAMPTZ NOT NULL
);

CREATE TABLE file_chunks (
  file_id     UUID REFERENCES files(file_id),
  chunk_index INT NOT NULL,
  chunk_hash  TEXT NOT NULL,
  blob_key    TEXT NOT NULL,
  PRIMARY KEY (file_id, chunk_index)
);
```

Client aur metadata service ke beech delta sync manifest contract aisa dikhta hai:

```json
{
  "file_id": "f_101",
  "base_version": 3,
  "local_hashes": ["h1", "h9", "h3", "h4"],
  "remote_hashes": ["h1", "h2", "h3", "h4"],
  "upload_required_indexes": [1]
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Chunk count | 10,000,000 B file / 4,000,000 B chunk | 3 chunks (2 full + 1 partial 2 MB) |
| Delta upload | 4 chunks, 1 hash differs (`h9 != h2`) | 1 chunk uploaded (75% bandwidth saved) |
| Metadata row size | 500 B per file | 5 GB for 10M files |
| Upload latency (1 chunk) | 4 MB over 40 Mbps link | ~800 ms vs ~2,000 ms full file |

## Dry run

Maan lo user 10 MB ki file edit karta hai jisse chunk index 1 ka hash `h2` se `h9` badalta hai. Client metadata service ko `local_hashes` bhejta hai. Server `remote_hashes` se compare karke sirf index `1` upload karne ko kehta hai. Client pehle `h9` blob store mein `PUT` karta hai. Put `200 OK` aane par client metadata service ko `base_version: 3` ke saath commit bhejta hai; `files.version` `4` ho jaata hai aur `file_chunks` index `1` update ho jaata hai.

## Common mistakes

- Ek chunk badalne par poori 10 MB file dubara upload kar dena.
- Blob `PUT` safal hone se pehle chunk ID metadata mein publish kar dena.
- Do offline clients ke conflict mein ek edit ko chupke overwrite kar dena.
- 10,000,000 bytes ke liye 2 chunks kaafi maan lena (2 chunks sirf 8,000,000 bytes rakhte hain).

## Summary

- **Chunking.** Ceiling formula `(bytes + chunk - 1) / chunk` se 10 MB file ko 4 MB chunks mein 3 tukde chahiye.
- **Delta sync.** Local aur remote chunk hashes compare karke sirf badle hue chunks upload hote hain.
- **Dual storage.** Chhoti metadata rows SQL DB mein aur bade raw bytes blob storage mein rehte hain.
- **Put before publish.** Pehle blob upload karo, phir metadata row mein chunk ID aur naya version commit karo.
- **Offline conflicts.** Offline edits queue hoti hain aur version mismatch par conflict copy rakhi jaati hai.

## Practice

1. 10,000,000 bytes aur 4,000,000 byte chunk size pe 2 ke bajaye 3 chunks kyun chahiye?

:::answer
Do chunks sirf 8,000,000 bytes rakhte hain. Bache hue 2,000,000 bytes ke liye teesra partial chunk zaroori hai, jo `(bytes + chunk - 1) / chunk` formula deta hai.
:::

2. Agar local hashes `[1, 9, 8, 4]` aur remote `[1, 2, 3, 4]` hon, to kitne chunks upload honge?

:::answer
2 chunks (index 1 aur index 2), kyunki sirf unhi dono positions ke hashes remote se alag hain.
:::

3. Metadata row commit karne se pehle blob `PUT` kyun zaroori hai?

:::answer
Agar metadata pehle commit ho aur blob `PUT` fail ho jaaye, to reader missing chunk maangega aur file corrupt dikhegi. Ulta order sirf orphan blob chhodta hai jo GC se saaf ho sakta hai.
:::

## Interview Q&A

:::qa
Chunk count 3 kaise nikalta hai?
---
File 10,000,000 bytes hai aur chunk 4,000,000 bytes. Integer division 2 deta hai jo 2,000,000 bytes chhod deta hai. Ceiling formula `(bytes + chunk - 1) / chunk` se `13,999,999 / 4,000,000 = 3` chunks milte hain.
:::

:::qa
Delta sync poori file kyun nahi bhejta?
---
Har chunk ka cryptographic hash uske bytes ka fingerprint hota hai. Client sirf wahi chunk upload karta hai jiska local hash remote manifest se alag ho, baaki unchanged chunks reuse hote hain.
:::

:::qa
Metadata aur blob bytes alag stores mein kyun rakhte hain?
---
Metadata chhota hai aur naam, owner, aur version pe baar-baar query aur update hota hai, jo SQL DB ke liye fit hai. Blob bytes bade aur immutable hote hain, jo S3 jaise object store mein saste padte hain.
:::

:::qa
Put-before-publish order kyun zaroori hai?
---
Blob upload aur metadata commit alag network calls hain. Pehle blob upload karne se kabhi dangling pointer nahi banta; agar baad mein DB commit fail ho to orphan blob background garbage collection se delete ho jaata hai.
:::

:::qa
Offline edits aur conflict kaise handle karte ho?
---
Offline client badle hue chunks local queue mein rakhta hai aur reconnect pe upload karta hai. Agar server pe `base_version` aage badh chuka ho, to overwrite karne ke bajaye conflict copy banai jaati hai.
:::

:::qa
Pre-signed URLs upload path ko kaise scale karti hain?
---
App server ke through 4 MB chunks proxy karne ke bajaye metadata service ek short-lived pre-signed URL deti hai, jisse client bytes seedhe object storage pe upload karta hai.
:::

:::qa
Content-addressable storage (CAS) ka fayda kya hai?
---
Jab blob key chunk ke SHA-256 hash pe banti hai, to do alag users ya versions ke identical chunks ek hi blob share kar sakte hain (deduplication), jisse storage bachta hai.
:::

:::qa
Orphan blobs ko clean kaise karte hain?
---
Ek periodic garbage-collection job un blobs ko mark karti hai jinhe koi active metadata version reference nahi karta, aur grace period (jaise 24 hours) ke baad delete kar deti hai.
:::

:::qa
Chunk size bahut chhota ya bahut bada rakhne ka trade-off kya hai?
---
Bahut chhota chunk (e.g. 64 KB) metadata rows aur HTTP requests badha deta hai. Bahut bada chunk (e.g. 64 MB) chhote edit pe zyada bytes upload karwata hai. 4 MB ek balanced default hai.
:::

:::qa
Compression aur encryption kahan hone chahiye?
---
Client pehle chunk ko compress karta hai (bandwidth bachane ke liye) aur phir encrypt karta hai, kyunki encrypted bytes random dikhte hain aur compress nahi hote.
:::

:::qa
Badi file download karte waqt memory kaise bachate hain?
---
Reader metadata se chunk IDs ki list leta hai aur chunks ko sequential order mein stream karta hai instead of poori file RAM mein load karne ke.
:::

:::qa
Optimistic locking metadata update mein kaise kaam karti hai?
---
SQL update `WHERE file_id = $1 AND version = $2` check karta hai. Agar do clients saath version 3 se commit karein, to ek jeetega aur doosre ko `0 rows updated` conflict milega.
:::

:::qa
File rename karne par chunks dubara upload hote hain kya?
---
Nahi. Rename sirf metadata row mein `name` column aur `version` badalta hai; `file_chunks` aur blob storage bilkul untouched rehte hain.
:::

:::qa
Real-time sync notification clients tak kaise pahunchti hai?
---
Metadata commit ke baad server ek event publish karta hai aur connected clients ko WebSocket ya long-polling se notify karta hai, jisse woh naya manifest pull kar lein.
:::

:::qa
Chunk deduplication ke saath delete kaise safe rehta hai?
---
Reference counting ya mark-and-sweep GC use hota hai taaki ek user ke delete karne par shared chunk tab tak na mite jab tak kisi aur file ka version use point kar raha ho.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Amazon S3 multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html)
2. [Amazon S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html)
3. [PostgreSQL transactions and locking](https://www.postgresql.org/docs/current/mvcc-intro.html)
4. [HTTP Range requests (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html#name-range-requests)
5. [MDN HTTP conditional requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests)
6. [Redis Pub/Sub notifications](https://redis.io/docs/latest/develop/pubsub/)
