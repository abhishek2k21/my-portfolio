---
title: "Bloom filters"
slug: bloom-filters
section: system-design
description: "Probabilistic bit array: 0% false negatives, bounded false positives, memory sizing, aur disk/DB lookup bachat."
tags: ["bloom","bits","memory"]
code: none
---

## Why it matters

Har missing key lookup ke liye disk par SSTable ya primary database check karna bahut mehnga padta hai, khaaskar jab attackers ya crawlers millions of non-existent IDs query karein (cache penetration). Agar aap saari valid keys ko RAM mein `HashSet` mein rakhein, toh 10 million keys ke liye 320+ MB RAM lagti hai. Bloom filter ek compact bit array hai jo sirf ~11.4 MB RAM mein wahi membership test karta hai: agar bit `0` mila toh key **pakka nahi hai** (0% false negatives), isliye 99% negative lookups bina disk ya DB touch kiye turant reject ho jaati hain.

## Definition

Bloom filter ek space-efficient probabilistic data structure hai jo `m` bits ki array aur `k` independent hash functions se set membership test karta hai.

Insert karne par `k` hash functions key ko `k` bit positions par map karke unhe `1` set karte hain. Query karne par agar unmein se koi bhi ek bit `0` ho, toh key **definitely absent** hai (0% false negatives). Agar saare `k` bits `1` hon, toh key **probably present** hai—kyunki doosri keys ke hashes un bits ko `1` kar chuke ho sakte hain (false positive).

Standard Bloom filter mein `delete` support nahi hota, kyunki ek bit `0` karne se kisi doosri key ki membership toot sakti hai. Deletion chahiye toh Counting Bloom Filter (counters per bucket) ya periodic rebuild use hota hai.

Requirement yeh hai: negative lookups ko disk/DB se pehle RAM mein hi saste mein filter karo, aur false positive rate `p` (jaise 1%) ko memory budget ke andar control rakho.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein har negative lookup seedha database ya saari SSTable files scan karta hai. Cache miss hone par har non-existent `userId` DB par disk I/O kharch karta hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein saari valid keys ek in-memory `HashSet<String>` mein rakhi jaati hain. Exact answer milta hai, par 10 million keys ke liye 320–640 MB RAM aur heavy GC pressure lagta hai.

Optimal ka matlab production-ready Bloom filter hai: ~9.6 bits per key (`p = 0.01`, `k = 7` hashes) jo ~11.4 MB mein 10M keys fit karta hai aur 99% negative lookups ko disk se pehle hi rok deta hai. Neeche diya gaya diagram lookup path dikhata hai.

:::diagram
title: Bloom filter skips disk on zero bit
caption: If any hashed bit is 0, the key is definitely absent and disk is skipped. Only when all k bits are 1 does the read check disk or DB.
lane: Lookup Request | Bloom Filter (RAM) | SSTable or DB (Disk) | Return Result
:::

Neeche ek realistic RocksDB / cache-guard Bloom filter configuration aur status contract hai:

```yaml
bloom_filter_policy:
  expected_items_n: 10000000
  target_false_positive_p: 0.01
  bits_per_item: 9.6
  total_memory_mb: 11.4
  hash_functions_k: 7
  rebuild_interval_hours: 24
```

Aur jab lookup service Bloom filter check karti hai, toh telemetry aur response contract aisa dikhta hai:

```json
{
  "lookupKey": "user:99999999",
  "bloomResult": "DEFINITELY_ABSENT",
  "bitsChecked": 7,
  "diskQueriesExecuted": 0,
  "latencyMs": 0.05
}
```

Ab memory sizing aur disk I/O bachat ka math dekho `n = 10,000,000` keys aur `10,000` negative lookups/s par:

| Metric | Assumption | Result |
| --- | --- | --- |
| Full `HashSet` memory | 10M keys * ~32 bytes key + object overhead | ~320–500 MB RAM |
| Bloom filter memory (`p = 0.01`) | 10M keys * 9.6 bits/key (`m = 96M bits`) | ~11.4 MB RAM (~28x smaller) |
| Optimal hash count (`k`) | `k = 0.693 * (m / n)` for 9.6 bits/key | `k = 7` hash probes |
| Negative lookups without Bloom | 10,000 missing-key req/s hit DB (5 ms) | 10,000 DB disk reads/s |
| Negative lookups with Bloom (`p=0.01`) | 99% rejected in RAM (0.05 ms); 1% FP hit DB | 100 DB disk reads/s (9,900/s saved) |

Trade-off yeh hai: Bloom filter RAM ko ~28x kam karta hai aur kabhi false negative nahi deta, lekin ~1% false positives par ek extra disk/DB check karaata hai aur standard version mein single key delete nahi kar sakta. Agar `expected_items_n` se zyada keys insert ho jaayein, toh bit array saturate hokar false positive rate tezi se badhta hai.

## Dry run

Maan lo `10,000,000` valid user IDs ke liye `11.4 MB` ka Bloom filter (`k = 7`) RAM mein loaded hai. Ek client `user:99999999` query karta hai jo database mein exist nahi karti. Service key par 7 hash probes chalati hai: pehle 2 probes `1` milte hain, lekin teesre probe par bit `0` milta hai. Service turant ruk jaati hai (`DEFINITELY_ABSENT`), DB ko `0` queries jaati hain, aur `404` `0.05 ms` mein return hota hai.

Agli `10,000` negative queries mein se `9,900` queries isi tarah bit `0` par RAM mein hi reject ho jaati hain. Sirf `100` queries (`1%` false positives) par saare 7 bits `1` milte hain; woh DB check karti hain, row missing paati hain, aur `404` return karti hain. Koi bhi valid key kabhi miss nahi hoti.

## Common mistakes

- Bit `1` milne par bina DB/disk check kiye key ko "present" maan lena; bit `1` sirf "maybe present" kehta hai, false positive ho sakta hai.
- Standard Bloom filter se key delete karne ki koshish karna; ek bit `0` karne se doosri keys ke liye false negatives aa jaate hain.
- Expected item count `n` underestimate karna; jab array mein `n` se 2x keys insert ho jaati hain, toh almost saare bits `1` hokar filter bekaar ho jaata hai.
- Bloom filter ko exact deduplication ya financial ledger ke liye use karna jahan 1% false positive unacceptable ho.

## Summary

- **Zero false negatives.** Agar ek bhi hashed bit `0` hai, toh key set mein pakka nahi hai; agar saare `k` bits `1` hain, toh key shayad hai.
- **28x memory bachat.** 10M keys ke liye 1% false positive rate par ~9.6 bits/key lagti hain (~11.4 MB RAM vs ~320+ MB HashSet).
- **99% disk I/O reduction.** 10,000 negative lookups/s par 9,900 queries RAM mein hi reject hoti hain; sirf 100 false positives DB tak jaate hain.
- **No delete in standard filter.** Deletion ke liye Counting Bloom Filter use karo ya background mein naya filter rebuild karke swap karo.
- **Production uses.** LSM-tree SSTables (RocksDB, Cassandra), cache penetration guards, aur malicious URL checks mein use hota hai.

Agla chapter bulkheads dekhta hai jo thread pools aur connection pools ko isolate karke ek slow dependency se poora system girne se bachate hain.

## Practice

1. Agar ek Bloom filter kisi key ke liye `k = 7` positions check kare aur unmein se 6 bits `1` aur 1 bit `0` mile, toh result kya hoga?

:::answer
Key **definitely absent** hai (0% false negative). Membership ke liye saare `k = 7` bits `1` hone zaroori hain; ek bhi `0` bit prove karta hai ki yeh key kabhi insert nahi hui.
:::

2. `n = 10,000,000` keys ke liye 1% false positive rate (`9.6` bits/key) par kitni RAM lagegi?

:::answer
`10,000,000 * 9.6 bits = 96,000,000 bits = 12,000,000 bytes ≈ 11.4 MB` RAM.
:::

3. Standard Bloom filter mein kisi key ko delete karna unsafe kyun hota hai?

:::answer
Kyunki ek bit position kai alag keys ke hashes se share hoti hai. Agar aap kisi key ke `k` bits ko `0` karein, toh doosri valid keys jo unhi bits par map hoti thin, ab false negative dene lagengi.
:::

4. Agar `10,000` missing-key requests/s aa rahi hon aur Bloom filter ka false positive rate `1%` ho, toh kitni requests phir bhi database tak jaayengi?

:::answer
`1% of 10,000 = 100` requests/s par saare bits `1` milenge (false positive) aur woh database check karengi, jabki `9,900` requests/s RAM mein hi reject ho jaayengi.
:::

## Interview Q&A

:::qa
Bloom filter false negative kyun nahi de sakta, par false positive de sakta hai?
---
Insert karte waqt key ke `k` bits `1` set kiye jaate hain aur kabhi `0` nahi kiye jaate. Isliye jo key insert hui hai uske saare `k` bits hamesha `1` rahenge (0% false negative). Lekin doosri keys ke hashes mil kar kisi absent key ke `k` bits ko `1` kar sakte hain, jisse false positive hota hai.
:::

:::qa
LSM-tree databases (RocksDB, Cassandra) Bloom filters kyun use karte hain?
---
LSM-tree mein ek key kai SSTable files mein search karni pad sakti hai. Har SSTable ke saath ek chhota Bloom filter RAM mein rakhne se reader un SSTables ko skip kar deta hai jahan bit `0` milta hai, jisse random read disk I/O bahut kam ho jaata hai.
:::

:::qa
Cache penetration attack kya hota hai aur Bloom filter ise kaise rokta hai?
---
Cache penetration mein attacker millions of non-existent IDs request karta hai; cache har baar miss hota hai aur saara load database par girta hai. Redis ke aage valid IDs ka Bloom filter rakhne se non-existent IDs RAM mein hi `404` par reject ho jaati hain.
:::

:::qa
Agar dataset grow hota rahe aur `n` initial estimate se double ho jaaye toh kya karein?
---
Bit array fill ratio badhne par false positive rate tezi se spike karta hai. Iske liye Scalable Bloom Filters (naya bada filter chain karna) ya periodic background rebuild + atomic swap use karte hain.
:::

:::qa
Bloom filter aur Cuckoo filter mein kya mukhya farq hai?
---
Standard Bloom filter deletion support nahi karta. Cuckoo filter fingerprints ko cuckoo hash table mein store karta hai, isliye woh `delete` support karta hai aur low false-positive rates (< 3%) par aksar kam space leta hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke official docs hain jin par yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
