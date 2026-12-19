---
title: Indexing
slug: indexing
section: system-design
description: Poori scan 10,000 fee rows chhuati hai, jabki index span ko 13 halving steps mein 1 row tak laata hai, aur har extra index insert pe ek write jodta hai.
tags: [index, scan]
code: none
---

## Why it matters

Lookup tab dheemi lagti hai jab database ek row dhoondhne ke liye poori table chhuaye. Interviewer yeh sunna chahta hai ki scan kitni rows chhuati hai, aur index kitna chhota raasta deta hai. Asli job mein screen badi table ke andar ek row maangti hai. Is lesson mein table `10,000` rows hai: poori scan `10,000` rows chhuati hai, jabki span ko `1` row tak aadha karte jaane mein `13` steps lagte hain.

## Definition

Index ek extra lookup structure hai jo reads tez karta hai aur disk space plus write time maangta hai. Full scan har row padhti hai, isliye table `500` rows ho to `500` aur `10,000` rows ho to `10,000` touches hoti hain. Primary key pehle se indexed hoti hai, isliye `id` se lookup ko alag index nahi chahiye.

Aap extra index tab jodte ho jab query doosre column (jaise `month`) pe filter kare. Har extra index insert aur update pe maintain hota hai: is lesson ki assumption mein 1 extra index matlab `2` writes per insert (row + index), aur 2 extra indexes matlab `3` writes. Agar `month` lookup rare hai aur inserts bahut zyada hain, to extra index bachata kam hai aur lagta zyada hai. Composite index `(month, student_id)` tab kaam aata hai jab queries dono columns pe saath filter karein, kyunki leftmost column prefix se hi range scan tez hoti hai.

| | Full scan | Index lookup |
| --- | --- | --- |
| Kya hai | Har row ki sequential walk | Bachi span ko aadha karna (ya B-tree traverse) |
| Lesson touches | Saari `10,000` rows | `13` halving steps (`10,000 -> 1`) |
| Write cost | Koi extra index write nahi | Har extra index pe +1 write per insert |
| Kab use karo | Saari rows chahiye ya table chhoti hai | Ek `id` ya `month` dhoondhna ho |

## Example

Brute tarika hai bina secondary index ke har `month` query pe full table scan chalana. Screen sirf 1 row dikhati hai, par database ne pichhe `10,000` rows kholi hoti hain.

Better tarika hai har column pe (yahan tak ki `id` pe dubara) index bana dena. Read fast ho jaati hai, par har insert pe duplicate `id` index aur unused indexes write amplification badha dete hain.

Optimal tarika hai primary key index ke saath sirf frequent query column (`month`) pe targeted B-tree index rakhna, jisse read `13` halving steps (aur real B-tree mein 2–3 page reads) mein ruk jaati hai aur write cost sirf `2` writes/insert tak seemit rehti hai.

:::diagram
title: Fee shelf ko aadha karna
caption: Poori scan das hazaar fee rows mein se har row ko chhuati hai, jabki index span ko terah halving steps mein ek row tak laata hai.
lane: fee clerk | poori shelf | index box
:::

Targeted secondary index aur query plan ka SQL contract aisa dikhta hai:

```sql illustrative
CREATE TABLE fee_ledger (
  fee_id     BIGINT PRIMARY KEY,
  student_id BIGINT NOT NULL,
  month      TEXT NOT NULL,
  amount     INT NOT NULL
);

CREATE INDEX idx_fee_month ON fee_ledger (month);

EXPLAIN SELECT fee_id, amount FROM fee_ledger WHERE month = '2026-04';
```

Scan aur index lookup ka comparison JSON summary mein:

```json
{
  "table_rows": 10000,
  "full_scan_touches": 10000,
  "binary_halving_steps": 13,
  "writes_per_insert_with_1_extra_index": 2
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Full table scan | 10,000 rows, no index on `month` | 10,000 row touches |
| Binary halving model | Integer halving `10,000 -> 1` | 13 steps (`5000..1`) |
| Real B-tree height | Fanout = 100 keys/page, 10,000 rows | ~2 to 3 page reads |
| Write amplification | Row + `idx_fee_month` | 2 writes per insert |
| Index memory footprint | ~32 B/entry × 10,000 rows | ~320 KB |

## Dry run

Maan lo `fee_ledger` mein `10,000` rows hain aur user `month = '2026-04'` maangta hai. Bina index ke full scan row 1 se 10,000 tak har row check karti hai. Index model mein span `10,000` se shuru hokar integer division se aadha hota hai: `5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, 1` — kul `13` steps. Jab nayi fee row insert hoti hai, to database pehle table row aur primary key likhta hai, phir `idx_fee_month` update karta hai, yani total `2` writes.

## Common mistakes

- Yeh maan lena ki screen pe 1 row dikhi to scan ne sirf 1 row chhui; scan ne saari `10,000` rows kholi.
- `13` steps ko naapi hui millisecond latency kehna; yeh `10,000` ki halving ginti hai.
- Primary key `id` pe ek aur redundant index jod dena.
- Yeh bhoolna ki har extra index insert pe write cost badhata hai (`1` extra index = `2` writes).
- Integer halving model ko real B-tree engine ka exact fanout samajh lena.

## Summary

- **Full scan.** `10,000` rows ki table mein bina index lookup saari `10,000` rows chhuati hai.
- **13 halving steps.** `10,000` ko integer division se `1` tak aadha karne mein `13` cuts lagte hain.
- **Primary key.** `id` pehle se indexed hai, isliye us par duplicate index nahi lagate.
- **Write trade-off.** Ek extra index insert ko `2` writes banata hai, do extra indexes `3` writes.
- **Workload fit.** Index tabhi jodo jab read queries us column pe frequent hon.

## Practice

1. `10,000` rows ki table pe full scan aur binary halving model mein kitni touches/steps lagti hain?

:::answer
Full scan saari `10,000` rows chhuati hai. Binary halving model `10,000` ko integer division se `1` tak aadha karne mein `13` steps (`5000, 2500, ..., 1`) leta hai.
:::

2. Agar span `16` rows se shuru ho, to integer halving loop kitne steps lega?

:::answer
4 steps. Span `16 -> 8 -> 4 -> 2 -> 1` chalta hai, jo `4` cuts hain. Table size badalne par scan touches aur step count dono badalte hain.
:::

3. Jab `fee_id` pehle se primary key hai aur aap `month` pe ek index jodte ho, to har insert kitni writes karta hai?

:::answer
2 writes: ek table row (primary key ke saath) aur ek `month` index entry. Primary key ke liye alag teesri write nahi jodi jaati.
:::

## Interview Q&A

:::qa
Full table scan yahan itna mehnga kyun hai?
---
Kyunki bina index ke database ko pata nahi hota ki target row kahan hai, isliye woh saari `10,000` rows padhta hai. Screen chahe sirf 1 row dikhaye, I/O aur CPU baaki `9,999` rows pe bhi kharch hota hai.
:::

:::qa
13 halving steps aur real B-tree index mein kya farq hai?
---
13 steps binary halving (`fanout = 2`) ka mental model hai. Real B-tree index ek page mein 100+ keys rakhta hai, isliye `10,000` rows ke liye sirf 2 se 3 page reads hi lagti hain.
:::

:::qa
Primary key pe doosra index kyun nahi jodte?
---
Primary key pehle se ek unique index ke saath aati hai. Usi column pe doosra index lookup speed nahi badhata, balki sirf disk space aur har insert/update pe extra write cost jodta hai.
:::

:::qa
Extra secondary index kab skip karna chahiye?
---
Jab us column pe queries bahut rare hon aur table write-heavy ho. Har extra index insert pe ek aur write maangta hai (2 extra indexes = 3 writes), jo write throughput ko slow kar sakta hai.
:::

:::qa
Covering index read performance ko aur kaise tez karta hai?
---
Agar query ke saare requested columns index mein hi maujood hon (index-only scan), to database ko main table heap page padhne ki zaroorat hi nahi padti, jisse random disk I/O aur kam ho jaati hai.
:::

:::qa
Composite index mein column order kyun matter karta hai?
---
B-tree index leftmost prefix rule follow karta hai. Agar index `(month, student_id)` par hai, to `WHERE month = '2026-04'` aur `WHERE month = '2026-04' AND student_id = 42` dono fast hain, par sirf `WHERE student_id = 42` index use nahi kar paata aur full scan pe gir sakta hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [PostgreSQL indexes introduction](https://www.postgresql.org/docs/current/indexes-intro.html)
2. [PostgreSQL B-Tree indexes](https://www.postgresql.org/docs/current/btree.html)
3. [PostgreSQL EXPLAIN query plans](https://www.postgresql.org/docs/current/using-explain.html)
4. [Amazon DynamoDB secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SecondaryIndexes.html)
5. [Amazon RDS indexing best practices](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html)
6. [Redis indexing and sorted sets](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
