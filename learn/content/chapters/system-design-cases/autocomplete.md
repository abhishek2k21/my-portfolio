---
title: "Autocomplete"
slug: autocomplete
section: system-design-cases
description: "Ek second ki do hazaar queries guna paanch suggestions hai das hazaar slots. Garam prefixes memory mein rehte hain."
tags: ["autocomplete","prefix","cache"]
code: none
---

## Why it matters

Jab user search box mein type karta hai, toh woh chahta hai ki agle keystroke se pehle—lagbhag 50 se 100 milliseconds ke andar—suggestions screen par aa jaayein. Agar har keystroke par lakho purani queries ka full table scan chalaya jaaye, toh database ka CPU aur disk I/O turant bottleneck ban jaayega. Saath hi, kisi phrase ki popularity count ekdam millisecond-accurate hona zaroori nahi hai; agar ranking ek minute purani bhi ho, toh lagbhag har product ke liye woh bilkul theek chalti hai.

Autocomplete ko scale karne ka asli raaz read path aur write path ko alag rakhna hai. Keystrokes ek precomputed, in-memory prefix structure ya hot-prefix cache se answer hoti hain, jabki ek background pipeline raw search logs ko aggregate karke index ko periodically refresh karti rehti hai. Isse user-facing path fast aur predictable rehta hai, chahe raw log kitna bhi bada ho jaaye.

## Requirements

User jab ek text prefix bheje, toh system ko uske up to 5 matching completions return karne chahiye, sabse zyada frequency wale pehle. Peak load par bhi end-to-end latency 100 milliseconds se kam rehni chahiye taaki typing experience smooth lage.

Frequency updates live traffic se lagbhag ek minute peeche reh sakte hain; har keystroke par real-time ranking update karne ki zaroorat nahi hai. Jaise-jaise search log mahino mein badhe, query latency constant rehni chahiye. Spelling correction, personalized ranking, aur multi-language tokenization is design ke scope se bahar hain taaki hum prefix lookup aur aggregation par focus kar sakein.

## Estimates

Maan lete hain peak read traffic 2,000 prefix queries per second hai, aur har query 5 suggestions return karti hai. Iska matlab serving tier ko har second 10,000 suggestion slots serve karne honge. Doosri taraf, completed searches ek alag write stream par aati hain jinhe hum batch mein aggregate karte hain, na ki har keystroke par inline query karte hain.

| Assumption | Value |
| --- | --- |
| Queries per second | 2000 |
| Suggestions each | 5 |
| Slots per second | 10000 |

Paanch suggestions dikhana ek product choice hai; agar ise 10 kar dein toh output 20,000 slots per second ho jaayega, jisse payload thoda badhega par core architecture nahi badlegi. Moderate QPS par bhi disk-backed scans 50–100 millisecond budget mein fit nahi ho sakte, isliye active index ka memory mein rehna zaroori hai.

Agar vocabulary mein 1 crore unique phrases hain aur har phrase average 30 bytes ka hai, toh raw strings lagbhag 300 MB lengi. Trie pointers, node metadata, aur har node par precomputed top-5 lists milakar poora working set kuch gigabytes RAM mein aa jaata hai—jo ek modern memory-optimized machine ya redundancy ke liye kuch shards mein aasani se fit ho jaata hai.

## High-level design

Keystrokes load balancer ke through stateless autocomplete API servers par aati hain, jo pehle hot short prefixes ka cache check karte hain aur miss hone par in-memory prefix structure se lookup karte hain. Alag se, completed search queries ek frequency log mein jaati hain, jahan ek scheduled aggregation job counts ko roll up karke naya in-memory index rebuild ya swap karti hai.

:::diagram
title: Keystroke hits memory, not the log
caption: A prefix query reads an in-memory structure or a hot cache. The frequency log is the source that rebuilds that structure. The keystroke does not scan the log.
lane: keystroke | prefix cache or memory | top suggestions
lane: frequency log | rebuild | memory
:::

User path ko frequency log se bilkul alag rakhne ka fayda yeh hai ki write traffic mein spike ya slow aggregation batch kabhi bhi keystroke latency ko affect nahi karta.

## Deep dive

Ek trie (prefix tree) ya sorted prefix index har prefix ke neeche completions store karta hai taaki lookup `O(L)` time mein character-by-character walk karke ho jaaye, jahan `L` prefix ki length hai, na ki poora dataset scan karke. Har request par sabhi descendant leaves traverse karne se bachne ke liye, har trie node apne top 5 precomputed completions frequency ke order mein store karta hai. Isse query sirf kuch characters ki walk aur ek node ke top-5 list ki `O(1)` read ban jaati hai.

Aggregated frequency log se un top-5 rankings ko har minute—ya rolling window par har kuch minute mein—rebuild karna is design ke liye kaafi hai. Har keystroke par synchronously node rankings update karne se poore tree par fine-grained locks lagane padenge aur popular prefixes par heavy contention hoga. Iske bajaye, background builder ek naya snapshot banata hai aur active reference ko atomically swap kar deta hai taaki readers ko kabhi half-built tree na dikhe.

Ek ya do characters ke chhote prefixes par sabse zyada traffic aata hai kyunki har lamba query pehle unhi se guzarta hai, aur unki top completions bahut dheere badalti hain. In shortest prefixes ko edge cache ya local process cache mein rakhne se zyada-tar read load trie tak pahunchne se pehle hi absorb ho jaata hai. Koi naya ya rare phrase agle scheduled rebuild par automatically dikh jaata hai.

Agar index ek machine ki RAM ya throughput se bada ho jaaye, toh trie ko prefix ke pehle ek ya do characters ke basis par shard kar do. Kyunki har prefix deterministically ek hi shard par map hota hai, query sirf ek machine par jaati hai aur scatter-gather fan-out ki zaroorat nahi padti. Common letters jaise `s` ya `a` par hot-shard skew se bachne ke liye busy shards ko replicate karo ya unke aage local cache lagao.

## Trade-offs

Real-time updates ke bajaye periodic batch rebuilds chunne se freshness ke badle read stability aur lock-free lookups milte hain. Koi naya trending meme ya breaking news term ek rebuild interval tak suggestions mein miss ho sakta hai, jo low aur predictable keystroke latency ke liye ek sahi trade-off hai.

One- aur two-character prefixes ko cache karne se trie traversals kaafi kam hote hain aur backend memory bachti hai, lekin sabse chhote prefixes ke results thode purane ho sakte hain. Iske ulat, har keystroke par raw frequency log scan karna implement karne mein simple hai aur koi rebuild pipeline nahi maangta, par 2,000 QPS par disk seeks aur table scans ke kaaran yeh turant fail ho jaata hai.

Prefix se sharding karne par har read ek hi shard par rehti hai aur cross-node coordination nahi lagta. Iska nuksan yeh hai ki English letters uniformly distributed nahi hote—`s` ya `c` wale shard par `x` ya `z` wale shard se kahin zyada load aata hai, jiske liye rare prefixes ko group karna ya hot shards ko replicate karna padta hai. Aakhir mein, har node par top-5 lists precompute karne se memory usage badhta hai, par aapko predictable `O(L)` read latency milti hai.

## Summary

- 2,000 queries per second par 5 suggestions ke hisaab se 10,000 suggestion slots per second serve karne hain, jiske liye in-memory read path zaroori hai.
- Keystroke par kabhi raw frequency log scan mat karo; background aggregation pipeline se reads aur writes ko alag rakho.
- Har trie node par precomputed top-K completions rakho taaki lookup `O(L)` time mein bina subtree traverse kiye ho jaaye.
- Sabse chhote prefixes (1–2 characters) ko cache karo kyunki unpar traffic sabse zyada aur change sabse kam hota hai.
- Lock-free, low-latency reads ke liye naye phrases mein lagbhag ek minute ka freshness lag accept karo.

## Practice

1. 2,000 queries per second guna 5 suggestions kya hai, aur yeh kya dikhata hai?

:::answer
10,000 suggestion slots per second, jo serving path ki read output rate hai.
:::

2. Keystroke path raw frequency log ke bajaye kya padhta hai?

:::answer
Ek in-memory prefix structure (jaise precomputed top-5 lists wala trie) ya ek hot-prefix cache.
:::

3. Ek bilkul naya search phrase autocomplete suggestions mein kitni der mein dikhta hai?

:::answer
Woh agle scheduled index rebuild ke baad dikhta hai; yeh design fast aur lock-free reads ke liye sub-second freshness ko trade karta hai.
:::

## Interview Q&A

:::qa
Prefix index ko disk-backed database ke bajaye memory mein kyun rakhein?
---
2,000 lookups per second aur sub-100 millisecond latency target par har keystroke par badhte log ko scan karna ya disk hit karna scale nahi hota. In-memory trie ki walk prefix length tak bounded rehti hai.
:::

:::qa
Har trie node par top 5 completions pehle se kyun compute karein?
---
Read time par ranking nikaalne ke liye us prefix ke neeche har descendant completion ko traverse karke sort karna padta hai. Har node par top 5 winners store karne se query ek chhoti walk aur ek single node read ban jaati hai.
:::

:::qa
Is design mein kaun sa data jaankar purana rakha gaya hai, aur yeh theek kyun hai?
---
Phrase frequencies lagbhag ek minute tak jaankar purani rakhi jaati hain. Users naye trend ke dikhne mein thodi der tolerate kar lete hain, par har keystroke par lag karne wale search box ko turant chhod dete hain.
:::

:::qa
Jab trie ek machine par fit na ho toh sharding kaise karoge?
---
Prefix ke pehle ek ya do characters ke basis par shard karo taaki har query bina scatter-gather fan-out ke ek hi shard par jaaye. Traffic balance karne ke liye rare prefixes ko group karo aur hot shards ko replicate karo.
:::

:::qa
Is baseline design ke scope se bahar kya hai, aur use add karne se kya badlega?
---
Spelling correction aur personalization scope se bahar hain. Fuzzy matching ke liye trie ke saath edit-distance ya phonetic index chahiye hoga, jisse har query par memory aur CPU badhega aur capacity estimates dubara nikaalne padenge.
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
