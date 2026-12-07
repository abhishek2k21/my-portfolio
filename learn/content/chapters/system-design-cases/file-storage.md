---
title: "File storage"
slug: file-storage
section: system-design-cases
description: "50 MB ke bees uploads 1000 MB/s hain. 8 MB chunks mein 50 MB file 7 chunks hai."
tags: ["file-storage","chunks","cdn"]
code: none
---

## Why it matters

50 MB ki file aapke API process se nahi guzarni chahiye. Woh process is lesson mein har second 1000 MB hilayega aur kuch aur useful nahi karega. Bytes object storage mein hain. API us chhote record pe hai jo kehta hai kaun se chunks file banate hain.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

File tukdon mein upload karo taaki fail hui connection phir se shuru ho sake. Khatam file download karo. Jano file kab poori hai. Public file edge pe cache ho sakti hai. Private file permanent public URL nahi ho sakti. Yahan photo filters mat design karo.

## Estimates

Ek second ke 20 uploads guna 50 MB hai ingress ka 1000 MB/s. 8 MB chunk ka matlab 50 MB file 7 chunks hai, kyunki 6 chunks 48 MB hain aur aakhri bache 2 MB rakhta hai. Manifest bytes ke saamne chhota hai. Object storage ko 1000 MB/s ke liye size karo aur database ko 20 manifest writes ek second ke liye, 1000 MB/s rows ke liye nahi.

| Assumption | Value |
| --- | --- |
| Uploads per second | 20 |
| Megabytes per file | 50 |
| Megabytes per second | 1000 |
| Chunk size in MB | 8 |
| Chunks per file | 7 |

Ek chunk ki retry phir 8 MB hai, doosre 50 MB nahi, agar client sirf missing piece bheje. Isliye chunks hain.

## High-level design

Client chunks object storage pe upload karta hai. API manifest likhta hai: file id, chunk count, checksums, aur set poora hai ya nahi. Public file ka download object storage ke aage CDN pe jaata hai.

:::diagram
title: Chunks to object storage, manifest in the database
caption: The client uploads chunks straight to object storage. The database stores the manifest. A finished public file is served from the CDN. The API does not proxy the bytes.
lane: client | object storage chunks
lane: client | API | manifest database
lane: download | CDN | object storage
:::

## Deep dive

Ek file ki saat chunk keys, file id aur index se naam, taaki resume pooche kaun se indexes missing hain, shuru se nahi. Manifest row complete tab flip hoti hai jab har index ka checksum ho. Tab tak download 409 ya 404 deti hai, ek aadhi file nahi jo poori banne ka natak kare. Object storage bytes rakhta hai aur wahi system ho sakta hai jisse CDN bharta hai. 50 MB ko API se stream mat karo. Client ko har chunk ka seedha upload do. Private file ko authorization check ke baad chhoti umar ka URL milta hai. Private object ka lamba public CDN cache ek leak hai. Delete manifest aur chunk keys hataata hai. CDN purge late hai, isliye deleted public file tab tak mil sakti hai jab tak edge use na chhode. Woh lag bolo.

## Trade-offs

Chhote chunks tez resume karte hain aur requests ko guna karte hain. Bade chunks retry pe zyada barbaad karte hain aur kam calls mein khatam hote hain. Seedha storage upload API se load hataata hai aur iska matlab hai API ko bytes dekhne ki jagah checksums verify karne hain. CDN public downloads saste karta hai aur delete ko har jagah sach hone mein dheema karta hai.



## Summary

- 50 MB ki 20 files 1000 MB/s hain. Woh bytes API se nahi guzarte.
- 8 MB chunk size 50 MB file ko 7 chunks banata hai.
- Database ka manifest batata hai har chunk kab maujood hai.
- Public downloads CDN use karte hain. Private files chhoti umar ka URL use karti hain.
- Delete edge pe late hai. Woh lag bolo.

## Practice

1. 20 guna 50 kya hai?

:::answer
1000 megabytes per second upload, object storage ki taraf.
:::

2. 7 chunks kyun?

:::answer
8 MB ke chhe chunks 48 MB hain. Aakhri chunk bache 2 MB rakhta hai. File 6 pe poori nahi hai.
:::

3. API kya store karta hai?

:::answer
Manifest: ids, checksums, aur completeness. 50 MB body nahi.
:::

## Interview Q&A

:::qa
URL shortener kya cache karta hai?
---
Short code se lamba URL. Hit bina database ke 302 deta hai. Database source rehta hai, code se sharded.
:::

:::qa
Base62 length 6 kitni badi hai?
---
56800235584 codes. Yeh lesson 100 ek second pe ek saal mein lagbhag 3.15 billion banata hai, isliye length 6 chalti hai aur length 5 nahi.
:::

:::qa
Rate limit API process mein kyun nahi?
---
Doosra process doosra budget de dega. Token spend shared store mein ek atomic update hai. 64 bytes ki ek crore keys 640000000 bytes hain.
:::

:::qa
Unread chat kaise ginte ho?
---
Latest message id minus reader ka cursor. 55 minus 40 hai 15. Aap 15 unread rows nahi rakhte.
:::

:::qa
Feed ka fanout kab rokte ho?
---
Lesson cutoff 10000 followers pe. Usse neeche, 100 posts guna 400 followers hai 40000 writes ek second. Usse upar, read celebrity ko pull karti hai.
:::

:::qa
100 events guna 3 channels kya hai?
---
300 notification jobs ek second. Dohrayi event id ek baar bhejti hai. Ek channel ki failure us channel ko retry nahi karti jo safal ho chuka hai.
:::

:::qa
10000 drivers kitni location writes karte hain?
---
2000 ek second, agar har ek har 5 seconds pe report kare. Match cell aur neighbors padhta hai, phir ek conditional assign.
:::

:::qa
40 Gbps video kaun uthata hai?
---
CDN. 4 Mbps ki 10000 plays 40 Gbps hai. Origin renditions store karta hai. Stall 1.5 Mbps pe jaata hai.
:::

:::qa
Teen payment retries kitni ledger lines likhti hain?
---
Ek, ek idempotency key ke liye. Line append-only hai aur outbox row ke saath commit hoti hai.
:::

:::qa
Autocomplete keystroke pe kya padhta hai?
---
Memory, ya garam prefixes ka cache. 2000 queries guna 5 suggestions hai 10000 slots ek second. Frequency log schedule pe rebuild hota hai.
:::

:::qa
Cache key 42 kahan jaati hai?
---
4 mein se node 2 pe, kyunki 42 modulo 4 hai 2. Replica use serve kar sakti hai aur peeche ho sakti hai. 1000 bytes ke 50000 gets 50 MB/s hain.
:::

:::qa
Aakhri unit kaise bechte ho?
---
Conditional update jo row tab badle jab stock kam se kam 1 ho. 200 orders guna 3 items hai 600 item rows ek second. Zero rows ka matlab mat becho.
:::

:::qa
50 MB file mein kitne chunks hain?
---
7, 8 MB ke, kyunki 48 MB plus 2 MB ki poonch. Aise bees uploads object storage mein 1000 MB/s hain, API se nahi.
:::

:::qa
Lesson assumption kya hai?
---
Woh input jo aapne likha taaki koi use badal kar dubara nikaal sake. In rates mein se koi company ka naapa hua traffic nahi hai.
:::

:::qa
Diagram ko kya dikhana hai?
---
Processes aur stores ke boxes, requests ya messages ke arrows. Deep dive phir us cache, queue, shard, CDN, ya conditional write ka naam leta hai jo pehle fail hota hai.
:::

:::qa
Number ke baad kya bolte ho?
---
Unit, factors, aur trade-off. Tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, CDN jo delete ko late kare.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain, in cases ke components ke liye.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
