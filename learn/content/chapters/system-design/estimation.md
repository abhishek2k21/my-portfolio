---
title: "Back-of-the-envelope estimation"
slug: estimation
section: system-design
description: "1000 users ki 20 actions 20000 requests print karti hain, aur 20000 rows, 500 bytes, aur 2 copies 20000000 bytes print karti hain."
tags: ["estimation","assumption","storage"]
code: none
---

## Why it matters

Bina concrete numbers ke aap kisi design mein database, replication factor, ya machine count justify nahi kar sakte. Aapko aisa simple multiplication dikhana hota hai jise interviewer ya teammate turant check kar sake. Is lesson mein 1,000 users ko 20 actions se multiply karne par 20,000 requests milte hain — yeh koi live measurement nahi, ek baseline assumption hai. Isi tarah 20,000 rows × 500 bytes × 2 copies se 20,000,000 bytes (20 MB) bante hain. Koi bhi assumption badlo to final number bhi badal jaata hai, aur yahi asli skill hai. Real job mein yeh tab kaam aata hai jab koi pooche ki kitni disk ya capacity chahiye — jo round number aap dubara calculate karke na dikha sako, woh sirf ek unit laga hua andaza hai.

## Definition

Back-of-the-envelope estimation ka matlab hai har input ko clearly assumption bolkar uska multiplication dikhana, na ki hawa mein koi number bol dena.

Jaise `DailyRequests` mein 1,000 users ko 20 actions se multiply karke 20,000 requests aate hain. Hamesha unit saaf bolo: yeh requests per day sirf tab hain jab aapne maana ki har user din mein 20 actions karta hai. Requests per second nikaalne ke liye 86,400 (ek din ke seconds) se divide karne se pehle woh step bolkar batao, warna unit galat ho jaayegi.

Isi tarah `StorageBytes` 20,000 rows × 500 bytes × 2 copies se 20,000,000 bytes deta hai. Yahan 2 copies ka matlab ek primary aur ek replica hai. Agar teesri copy jodo to total badal jaayega, aur replica hata do to factor 1 reh jaata hai aur storage aadhi hokar 10,000,000 bytes ho jaati hai (pehle 20,000 × 500 = 10,000,000, phir × 2).

Powers of ten use karne se hisaab check karna aasaan rehta hai. Hamesha multiply karne ke *baad* round karo, pehle nahi, kyunki inputs ko pehle hi round karne se asli assumptions chhup jaati hain. Pichhle chapters mein bhi humne 2,500, 75 ms, aur 5 tokens ke saath yahi tarika rakha tha: har input ko label karo, calculation chalao, aur result padho.

Asli goal simple hai: aap apne machine count ya disk size ko aise inputs se defend kar sako jinhe sunne wala badal kar test kar sake — yeh kisi ek company ka asli traffic nahi hai.

## Example

Brute ka matlab pehla seedha tarika hai. Yahan brute ek gol number hai jise aapne unit pehna diya. Aap use dubara nahi nikaal sakte. Sunne wala check nahi kar sakta.

Better ka matlab usse behtar kadam hai, jo ab bhi ek kharabi chhodta hai. Better mein aap guna karte ho. Phir bhi har input ko multiply se pehle round kar dete ho. Asli product chhup jaata hai.

Optimal ka matlab woh tarika hai jise aap lesson ke numbers se dubara nikaal sako. Optimal mein diagram, YAML capacity contract, aur math table saath dikhte hain.

:::diagram
title: Lesson numbers, not a company's traffic
caption: These are lesson assumptions. If 10 percent of 1 million accounts are active in a day, that is 100 thousand daily actives. The rest of the estimate starts from that number.
lane: 1 million users | 10 percent active | 100 thousand a day
:::

Yahan workload aur storage sizing ka contract hai:

```yaml
service: checkout-activity
assumptions:
  daily_users: 1000
  actions_per_user_per_day: 20
  bytes_per_row: 500
  replication_factor: 2   # 1 primary + 1 replica
  retention_days: 365
```

```json
{
  "daily_requests": 20000,
  "avg_rps": 0.23,
  "daily_raw_bytes": 10000000,
  "daily_replicated_bytes": 20000000,
  "yearly_replicated_gb": 7.3
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Daily requests | 1,000 users × 20 actions/day | 20,000 req/day |
| Average RPS | 20,000 req / 86,400 s | 0.23 req/s |
| Daily raw storage | 20,000 rows × 500 B/row | 10,000,000 B (10 MB) |
| Daily replicated storage | 10 MB × 2 copies (primary + replica) | 20,000,000 B (20 MB) |
| 1-year replicated storage | 20 MB/day × 365 days | 7.3 GB |

Diagram alag assumption dikhata hai. 1 million accounts. 10 percent active. 100 thousand ek din. Baaki estimate us number se shuru hota hai. Use 20000 se mat jodo. Woh do alag lessons hain.

1000 guna 20 hai 20000. 20000 guna 500 hai 10000000. Guna 2 hai 20000000. Trade-off yeh hai. Rough multiply bahas mein tez hai. Woh galat hai jab assumption galat ho. Baad mein naapna assumption ki jagah leta hai. Woh likhne ki aadat ki jagah nahi leta.

Agar sunne wala 20 badal de, purana 20000 mat bolo. Dubara guna karo. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jo loop paanch writes mana kare, woh partitioned cluster nahi hai. Yahan program cluster nahi chala raha. Woh guna print kar raha hai. Unit likho. 20000 requests hain. 20000000 bytes hain. Inhe machines se mat jodo.

## Dry run

1000 guna 20 hai 20000. 20000 print karo. 20000 guna 500 hai 10000000. Guna 2 hai 20000000. 20000000 print karo. Agar replica gayab ho, 2 hatao. Bytes aadhe hokar 10000000 ho jaate hain. 86400 se tabhi divide karo jab aap requests per second maango. Print ko phir padho. Har digit ko is walk se milao. Diagram ka 100 thousand is 20000 se alag assumption hai.

## Common mistakes

- 20000 ko dekha hua traffic kehna. Program ne 1000 aur 20 guna kiye. Yeh measurement nahi hai.
- 86400 se divide karna bina yeh kahe ki aapko requests per second chahiye the. File din ki ginti print karti hai.
- Multiply se pehle har input round karna. Asli product chhup jaata hai. Pehle guna karo, phir round.
- Byte count mein replica bhoolna. Do copies program ka 2 hain. Bina uske 10000000 reh jaata hai, 20000000 nahi.

## Summary

- Estimate labeled multiply hai. Inputs lesson assumptions hain, kisi company ka traffic nahi.
- 1000 users guna 20 actions 20000 requests print karta hai. Yeh din ki ginti hai jab aapne roz kaha ho.
- 20000 rows guna 500 bytes guna 2 copies 20000000 bytes print karta hai. 2 primary plus ek replica hai.
- Daily product ko per second mat banao jab tak aap 86400 wala division na jodo. Unit awaaz se bolo.
- Ek assumption badlo aur naya product bolo. Replica hatao to 10000000 bytes. Yahi poori method hai.

Agla chapter speed aur purani value ko ek saath bolega. 960 wahan ek alag sum hai, is guna se nahi.

## Practice

1. Daily requests formula kya nikaalta hai?

:::answer
20000 requests/day. Yeh 1000 guna 20 hai, requests ki lesson ginti, naapa hua peak nahi. Unit us period ki hai jo aapne maani, yahan roz ki 20 actions.
:::

2. Replicated storage formula kya nikaalta hai?

:::answer
20000000 bytes (20 MB). Yeh 20000 rows guna 500 bytes guna 2 copies hai. Beech mein 20000 guna 500 hai 10000000. Phir replica usko do guna karta hai.
:::

3. Replica hataoge to kya badlega?

:::answer
Copies input 1 ban jaata hai, aur byte product aadha hokar 10000000 ho jaata hai. Nayi assumption awaaz se bolo. Teesri copy ulta product badha degi.
:::

## Interview Q&A

:::qa
Is course mein estimate kya hai?
---
Un inputs ka guna jo aapne likhe. 1000 guna 20, 20000 print karta hai. Inputs lesson assumptions hain, kisi company ka traffic nahi. Unit bolo, phir operation, phir print.
:::

:::qa
400 pe 2500 ko kitni machines cover karti hain?
---
7. Chhe machines 2400 cover karti hain. 2500 minus 2400 hai 100, jo chhoot jaata hai. Program upar round karta hai taaki remainder ke paas bhi machine ho.
:::

:::qa
Sequential path ki latency kya hai?
---
75 ms. Hops 20, 40, aur 15 hain, ek ke baad ek. Parallel hops max lete, yog nahi. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho.
:::

:::qa
10 requests aur 3 servers pe round robin kya print karta hai?
---
4 3 3. Das teen se poori tarah divide nahi hota, isliye pehla server ek extra request leta hai. 3 plus 3 plus 4 hai 10. Yeh lesson ka split hai.
:::

:::qa
Least connections kaun sa server chunta hai?
---
Index 1. Open jobs 2, 0, aur 1 hain, aur 0 sabse chhota hai. Index 0 pe 2 hain. Index 2 pe 1 hai. Sabse kam load index 1 pe hai. Yeh lesson number assumption hai.
:::

:::qa
TTL cache kya print karta hai?
---
1 3. Sirf tick 2 wali menu lookup fresh hai. Baaki teen lookups miss hoti hain. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho. Ghadi aur key badlo to print badlega.
:::

:::qa
Kitni lesson lookups CDN origin tak jaati hain?
---
2. Paanch edge flags mein se do misses hain. 200 KB file ke chhe hits 1200 KB bachaate hain. 6 guna 200 hai 1200. Miss origin tak jaata hai. Hit nahi jaata.
:::

:::qa
Lesson mein replica lag kya hai?
---
6 versions. Primary 40 pe hai aur replica 34 pe hai. 40 minus 34 hai 6. Das sample reads mein se saat ka lag zero hai. Baaki teen peeche hain. Yeh lesson assumption hai.
:::

:::qa
4 shards ke saath user 42 kahan rehta hai?
---
Shard 2 pe, kyunki 42 mod 4 hai 2. Chhe sample users sabse garam shard pe 3 keys rakhte hain. Mod remainder hai. User id badlo to shard badlega.
:::

:::qa
Do CAP stand-ins kya print karte hain?
---
Dono 5 dikhate hain. Ek 5 writes mana karta hai. Doosra 5 accept karta hai aur use divergence kehta hai. Woh simplified stand-ins hain, cluster nahi. Paanch writes ka model partitioned cluster nahi hai.
:::

:::qa
5 ki majority kya hai?
---
3. Yeh 5 over 2 ka floor hai, plus 1. R + W greater than N extra overlap rule hai, aur 3 + 3, 5 se bada hai. Floor pehle, phir plus 1. Bina iske 2 ko majority mat kaho.
:::

:::qa
25 ek second pe 300 ka backlog drain hone mein kitna lagta hai?
---
12 seconds. 300 ko 25 se divide karo. 12 aata hai. Queue overflow store karti hai. Woh khud zyada jobs ek second mein khatam nahi karti. Workers ki speed 25 hai.
:::

:::qa
Token bucket kya print karta hai?
---
5 2. Paanch calls allowed hain aur do rejected. Leaky bucket phir 3 spilled aur 4 held print karta hai. Allowed aur rejected alag ginti hai. Spill aur held bhi alag hain.
:::

:::qa
StatusClass kya print karta hai?
---
3 2 1. Teen codes safalta hain, do client errors hain, aur ek server error hai. Yeh lesson number assumption hai jise aap inputs se dubara nikaal sakte ho. Codes badlo to ginti badlegi.
:::

:::qa
Idempotent total 140 kyun hai?
---
Doosra 100 wahi key use karta hai aur nahi judta. 100 plus 40 hai 140. Bina key ke wahi amounts 240 print karte hain. 100 plus 100 plus 40 hai 240. Key skip aur jod ka farq hai.
:::

:::qa
Har number ke baad kya bolte ho?
---
Woh assumption jisne use banaya, aur trade-off. Copy tez hai aur purani ho sakti hai. Replica zyada padhta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur queries phailata hai. Unit ke bina number adhoora hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
