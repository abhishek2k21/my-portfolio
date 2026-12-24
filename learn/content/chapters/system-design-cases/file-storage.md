---
title: "File storage"
slug: file-storage
section: system-design-cases
description: "50 MB ke bees uploads 1000 MB/s hain. 8 MB chunks mein 50 MB file 7 chunks hai."
tags: ["file-storage","chunks","cdn"]
code: none
---

## Why it matters

50 MB ki file ko API server se guzarna memory aur bandwidth ki barbaadi hai. 20 uploads per second par API ko 1,000 MB/s proxy karna padega. Binary bytes seedha object storage mein jaane chahiye, aur API par sirf authorization aur chhota manifest record rehna chahiye.

Files ko fixed-size chunks mein baantne se kharab networks par bhi upload resilient rehta hai. Connection drop hone par poori 50 MB file dubara bhejne ke bajaye, client sirf missing 8 MB chunk retry karta hai.

## Requirements

Clients badi files chunks mein upload kar sakein taaki tootne wala transfer bina pehle bheje gaye parts dubara bheje resume ho sake. Saare chunks aane par system file complete mark kare aur reliable downloads de.

Public files CDN edge par cache ho sakti hain, jabki private files par authorization zaroori hai aur unka permanent public URL nahi hona chahiye. Photo filters aur video transcoding scope se bahar hain.

## Estimates

Maan lete hain 20 file uploads per second ho rahe hain aur har file average 50 MB ki hai, jisse 1,000 MB/s (1 GB/s) ki ingress bandwidth banti hai. 8 MB chunk size ke saath, ek 50 MB file 7 chunks mein toot-ti hai: chhe poore 8 MB chunks (48 MB) aur ek aakhri 2 MB ka tail chunk.

| Assumption | Value |
| --- | --- |
| Uploads per second | 20 |
| Megabytes per file | 50 |
| Megabytes per second | 1000 |
| Chunk size in MB | 8 |
| Chunks per file | 7 |

File bytes ke muqable metadata manifest bahut chhota hota hai—har file ke liye bas kuch sau bytes. Aap object storage ko 1,000 MB/s binary ingress ke liye size karte hain aur metadata database ko 20 manifest writes per second (plus chunk completion updates) ke liye, na ki 1,000 MB/s database I/O ke liye. Ek chunk fail hone par retry sirf 8 MB kharch karta hai, 50 MB nahi.

## High-level design

Client API se upload authorization maangta hai, pre-signed upload URLs paata hai, aur har 8 MB chunk ko seedha object storage par stream karta hai. Jaise-jaise chunks complete hote hain, client (ya object-storage event) database mein manifest ko har chunk ke checksum ke saath update karta hai jab tak saare 7 chunks record na ho jaayein.

:::diagram
title: Chunks to object storage, manifest in the database
caption: The client uploads chunks straight to object storage. The database stores the manifest. A finished public file is served from the CDN. The API does not proxy the bytes.
lane: client | object storage chunks
lane: client | API | manifest database
lane: download | CDN | object storage
:::

Public downloads object storage ke aage lage CDN se serve hote hain, jabki private downloads authorization check ke baad API se ek short-lived signed URL lete hain.

## Deep dive

Har file ke chunks deterministic keys jaise `{file_id}/part_{index}` (`0` se `6` tak) ke neeche store hote hain. Jab mobile client 60% par network khota hai aur reconnect karta hai, toh woh manifest endpoint se poochta hai ki kaun se chunk indexes ke checksums pehle hi verify ho chuke hain, aur sirf bache hue parts upload karta hai.

Manifest row tab tak `PENDING` state mein rehti hai jab tak saare expected chunk indexes aa na jaayein aur unke checksums match na karein. Jab tak manifest `COMPLETE` na ho, download requests `409 Conflict` ya `404 Not Found` return karti hain taaki aadhi file poori banne ka natak na kare. Complete hone par object storage parts ko compose ya manifest ke through serve karta hai, aur API tier se koi byte nahi guzarti.

Access control public aur private paths ko saaf alag rakhta hai. Private files kabhi lambi TTL wale public CDN cache mein nahi baithti; iske bajaye API permissions check karke ek short-lived pre-signed URL (jaise 60 seconds valid) deta hai. File delete karne par manifest aur chunk objects dono hat-te hain, lekin CDN edge par cached public file tab tak milti reh sakti hai jab tak edge TTL expire na ho ya purge propagate na ho jaaye.

## Trade-offs

Chhote chunks (jaise 8 MB ke bajaye 2 MB) fail retry par kam bandwidth barbaad karte hain aur weak connections par resume granularity behtar banate hain, lekin har upload par `4x` zyada HTTP requests, pre-signed URLs, aur manifest updates lagte hain. Bade chunks (jaise 32 MB) request overhead kam karte hain, par part ke end mein connection tootne par bada retry karwate hain.

Direct-to-object-storage uploads API servers se 1,000 MB/s proxy traffic hata dete hain, jisse API tier chhota aur stateless rehta hai. Iska trade-off yeh hai ki API raw bytes ko inline nahi dekhta, isliye file ready mark karne se pehle use client ya storage checksums (aur asynchronous virus/content scanning) par bharosa karna padta hai.

Public files ke aage CDN lagane se origin egress cost kaafi ghat-ti hai aur global download latency sudharti hai, lekin delete aur update par propagation lag aata hai: ek deleted public file purge poora hone tak edge cache se serve ho sakti hai.

## Summary

- 50 MB ki 20 files per second ka matlab 1,000 MB/s ingress hai jo API tier ko bypass karke seedha object storage mein jaana chahiye.
- 50 MB file ko 8 MB chunks mein baantne se 7 chunks (chhe 8 MB parts plus ek 2 MB tail) bante hain, jisse retry cost 8 MB tak seemit rehti hai.
- Database ek halka manifest store karta hai jo chunk indexes, checksums, aur completion state track karta hai.
- Public files edge caching ke liye CDN use karti hain; private files ko authorization check aur short-lived signed URL chahiye hota hai.
- Public file delete karna CDN edge par eventually consistent hota hai jab tak cache purge ya TTL expiration poora na ho.

## Practice

1. 20 uploads per second guna 50 MB kya hai, aur kaun sa tier is bandwidth ko sambhalta hai?

:::answer
1,000 MB/s upload ingress, jise application API servers ke bajaye seedha object storage sambhalta hai.
:::

2. Jab chunk size 8 MB ho toh 50 MB ki file 7 chunks mein kyun toot-ti hai?

:::answer
Chhe chunks 48 MB (`6 * 8 MB`) rakhte hain, aur saatvein tail chunk mein bache hue 2 MB jaate hain; saare 7 chunks verify hone tak file complete nahi hoti.
:::

3. 50 MB file body ke bajaye API database mein kya store karta hai?

:::answer
File manifest: file ID, chunk indexes, checksums, aur yeh flag ki saare parts aa chuke hain ya nahi.
:::

## Interview Q&A

:::qa
URL shortener kya cache karta hai?
---
Woh short code se long URL ki mapping cache karta hai. Cache hit bina database chhue `302` redirect return karta hai, jabki database short code se sharded durable source rehta hai.
:::

:::qa
Base62 length 6 se kitne codes bante hain?
---
`62^6 = 56,800,235,584` codes. 100 naye links per second (saal mein lagbhag 3.15 billion) par length 6 kai saal chalti hai, jabki length 5 kuch mahino mein khatam ho jaati hai.
:::

:::qa
Rate limiter ko apne counters sirf local API process memory mein kyun nahi rakhne chahiye?
---
Har API instance apna alag budget de dega, jisse allowed rate server count se guna ho jaayegi. Token updates shared store mein atomic hone chahiye; 64 bytes ki 1 crore keys 640 MB leti hain.
:::

:::qa
Messages scan kiye bina unread chat counts kaise ginte ho?
---
Thread ki latest message ID mein se reader ka saved cursor ghata kar (`55 - 40 = 15`), jisse har unread message ke liye alag row nahi rakhni padti.
:::

:::qa
News feed post ko write time par fan out karna kab rokte ho?
---
Celebrity cutoff par (hamare lesson mein 10,000 followers). Usse neeche, 100 posts guna 400 average followers = 40,000 writes per second; usse upar, reader read time par celebrity posts pull karta hai.
:::

:::qa
100 notification events per second guna 3 channels kya hai?
---
300 notification jobs per second. Event ID par deduplication double sends rokta hai, aur channels ko isolate karne se ek channel ki failure baaki safal channels ko dubara trigger nahi karti.
:::

:::qa
10,000 active drivers kitni location writes generate karte hain?
---
2,000 writes per second, agar har driver har 5 seconds mein report kare. Matching ek spatial cell aur uske neighbors padhti hai, phir ek single conditional assignment se driver claim karti hai.
:::

:::qa
40 Gbps video playback traffic kaun sa component uthata hai?
---
CDN edge. 4 Mbps par 10,000 concurrent streams = 40 Gbps; origin encoded renditions store karta hai, aur stall hone par player 1.5 Mbps rendition par step down karta hai.
:::

:::qa
Ek hi payment request ke teen retries se kitni ledger lines likhi jaani chahiye?
---
Sirf ek, ek single idempotency key par keyed. Append-only ledger entry outbox row ke saath atomically commit hoti hai.
:::

:::qa
Autocomplete keystroke par kya padhta hai?
---
Ek in-memory prefix structure ya hot-prefix cache. 2,000 queries guna 5 suggestions = 10,000 slots per second, jabki frequency log background schedule par index rebuild karta hai.
:::

:::qa
4-node modulo cluster mein cache key 42 kahan jaati hai?
---
Node 2 par, kyunki `42 % 4 = 2`. Replica thode lag ke saath reads serve kar sakti hai, aur 1,000 bytes ke 50,000 gets = 50 MB/s hote hain.
:::

:::qa
Checkout par aakhri unit ko oversell hone se kaise rokte ho?
---
Aisa conditional database update use karo jo tabhi stock ghataaye jab `stock >= 1` ho aur affected row count check karo. 200 orders guna 3 items = 600 item-row writes per second; zero rows ka matlab hai mat becho.
:::

:::qa
8 MB per chunk par 50 MB file mein kitne chunks hote hain?
---
7 chunks (chhe poore 8 MB chunks se 48 MB plus ek 2 MB tail). 20 concurrent uploads per second ka matlab seedha object storage mein 1,000 MB/s hai.
:::

:::qa
System design interview mein lesson assumption kya hoti hai?
---
Ek explicit input jo aap unit ke saath likhte ho taaki interviewer kisi factor ko badal kar aapse capacity dubara nikaalwa sake, na ki kisi company ka naapa hua live traffic.
:::

:::qa
System design diagram mein kya saaf dikhna chahiye?
---
Processes ya stores dikhane wale boxes aur requests ya messages dikhane wale arrows, aur phir us component—cache, queue, shard, CDN, ya conditional write—ka deep dive jo aapke estimates par sabse pehle toote.
:::

:::qa
Kisi component ki sizing ke turant baad kya bolna chahiye?
---
Unit, woh factors jinse number aaya, aur usse aane wala trade-off—jaise tez read jo stale ho sake, shard jo secondary queries ko mushkil banaye, ya CDN jo deletes ko delay kare.
:::

## Problems

Is design mein use hone wale load balancers, caches, queues, aur storage primitives ke liye yeh reference docs padho.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
