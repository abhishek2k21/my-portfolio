---
title: "Sharding"
slug: sharding
section: system-design
description: "Sharding rows ko shard_key % 4 se 4 nodes par baantti hai (user 42 -> shard 2). Uneven keys se hot shard (6 mein se 3 keys shard 1 par) aur scatter-gather fan-out hota hai."
tags: [shard, shard-key, hot-shard]
code: none
---

## Why it matters

Aakhirkar ek single database primary apni disk, IOPS, ya write-throughput ki had par pahunch jaata hai. **Sharding** (horizontal partitioning) rows ko ek **shard key** ke zariye kai independent database machines par baantti hai. Jis query mein shard key ho woh seedha `1` machine par jaati hai; jis query mein shard key na ho use har shard se poochna padta hai. Is lesson ke baseline mein—`user_id % 4` ke saath `4` shards—`user_id = 42` shard `2` par jaata hai, jabki keys `{1, 2, 3, 4, 5, 9}` mein se `6` mein se `3` keys shard `1` (`1, 5, 9`) par jama hokar **hot shard** bana deti hain.

## Definition

Sharding data aur write load ko alag-alag database nodes par baantti hai:

- **Shard:** Ek independent database instance jo table ki rows ka ek alag hissa rakhta hai.
- **Shard key:** Woh column (jaise `user_id` ya `tenant_id`) jo tay karta hai ki row kis shard par rahegi. Hash/modulo sharding (`user_id % 4`) mein `42 % 4 = 2` user `42` ko shard `2` par bhejta hai.
- **Hot shard:** Woh shard jis par zaroorat se zyada traffic ya data aaye—ya to keys ke ek hi remainder par aane se (`1, 5, 9` sab modulo `4` mein shard `1` par jaate hain) ya kisi ek celebrity tenant ke `100x` writes se.
- **Scatter-gather:** Jin queries mein shard key na ho (jaise `user_id` se sharded table mein `email` dhoondhna), unhe sabhi `4` shards par jaakar results jodne padte hain, jisse latency aur read IOPS badh jaate hain.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Saari rows ek hi bade primary database par rakhna aur read replicas jodna. Read replicas reads mein madad karti hain, par sabhi writes abhi bhi `1` primary par girte hain, aur multi-terabyte tables backups aur vacuuming ko dheema kar deti hain.
- **Better:** `user_id % 4` se `4` shards par partition karo. `WHERE user_id = 42` jaisi point lookups sirf shard `2` (`1/4` load) par jaati hain, par modulo sharding resharding (`% 4 -> % 8` mein ~75% rows hilani padti hain) par toot jaati hai, aur bina `user_id` wali queries sabhi `4` shards par jaati hain.
- **Optimal:** `user_id` (ya `tenant_id`) par **consistent hashing** (ya directory-based logical-to-physical shard map) use karo, alternate lookups ke liye **secondary lookup index** (`email -> user_id`) rakho taaki scatter-gather bache, aur hot keys ko **key salting** ya dedicated tenant isolation se sambhalo.

:::diagram
title: Shard router user 1 aur user 2 ko alag shards par bhejta hai
caption: Routing layer shard key hash karti hai taaki user 1 shard 1 par aur user 2 shard 2 par jaaye. Shard key wali queries ek shard hit karti hain; bina key wali sabhi shards par jaati hain.
lane: client query | shard router | shard 1 (ids 1,5,9)
lane: shard router | shard 2 (ids 2,42)
:::

Yahan shard routing config, shard-aware SQL query, aur JSON routing trace hai:

```yaml
sharding:
  strategy: consistent_hash
  shard_key: user_id
  logical_shards: 4
  shards:
    - id: shard-0
      host: db-shard-0.internal:5432
    - id: shard-1
      host: db-shard-1.internal:5432
    - id: shard-2
      host: db-shard-2.internal:5432
    - id: shard-3
      host: db-shard-3.internal:5432
```

```sql illustrative
-- Routed single-shard query (user_id = 42 -> 42 % 4 = 2 -> shard-2)
SELECT user_id, plan, updated_at
FROM accounts
WHERE user_id = 42;

-- 4-shard scatter-gather se bachne ke liye secondary lookup index
SELECT user_id FROM email_to_user_lookup WHERE email = 'asha@example.com';
```

```json
{
  "user_id": 42,
  "shard_count": 4,
  "target_shard": "shard-2",
  "routed_shards": 1,
  "scatter_gather": false
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Single-key routing | `user_id = 42`, `4` shards (`42 % 4`) | Shard `2` (`4` mein se `1` shard query hua) |
| Skewed batch distribution | Keys `{1, 2, 3, 4, 5, 9}` mod `4` | Shard `1` par `3` keys (`50%` batch) |
| Scatter-gather fan-out | Bina `user_id` ke query `4` shards par | `4` shards query hue, p99 = sabse dheema shard |
| Resharding data movement | Modulo `% 4 -> % 8` vs. consistent hash | `~75%` keys move vs. `~50%` (1 add: `~20%`) |
| Cross-shard transactions | `user 1` aur `user 2` ke beech transfer | Local ACID ke bajaye Saga/2PC chahiye |

## Dry run

`4` shards (`0, 1, 2, 3`) par single-key routing aur hot-shard skew dono trace karo. Pehle `user_id = 42` ke liye request aati hai. Router `42 % 4` (`4 × 10 = 40`, remainder `2`) nikaalta hai aur query sirf `shard-2` par bhejta hai—sirf `1` machine chhui gayi. Ab chhe users `{1, 2, 3, 4, 5, 9}` ka modulo `4` dekho:
- `1 % 4 = 1` -> `shard-1`
- `2 % 4 = 2` -> `shard-2`
- `3 % 4 = 3` -> `shard-3`
- `4 % 4 = 0` -> `shard-0`
- `5 % 4 = 1` -> `shard-1`
- `9 % 4 = 1` -> `shard-1`

Ginti `[1, 3, 1, 1]` hai: `shard-1` ke paas `6` mein se `3` keys (`50%`) hain, jabki baaki shards par `1-1` hai. Agar koi report bina `user_id` ke `WHERE created_at > ...` chalaye, to router ko sabhi `4` shards se poochkar sabse dheeme shard (`shard-1`) ka wait karna padega.

## Common mistakes

- Lagataar badhne wala `timestamp` ya `region` shard key chunna, jisse `100%` naye writes ek hi hot shard par girte hain.
- Production mein logical-shard directory ya consistent hashing ke bina raw `id % N` lagana, jisse baad mein shards badhana mushkil ho jaata hai.
- Bina shard key ke aksar queries chalana aur phir bhi `1`-node latency ki ummeed karna.
- Shards ke paar single-database ACID `JOIN`s aur foreign keys ke apne aap chalne ki ummeed karna.
- Yeh bhool jaana ki uniform hash function bhi ek viral celebrity `user_id` se aane wale hot shard ko nahi rok sakta (jiske liye key salting ya isolation chahiye).

## Summary

- **Keyed routing:** `4` shards par `user_id = 42` (`42 % 4`) seedha `shard-2` par jaata hai aur sirf `1` machine chhuta hai.
- **Hot-shard skew:** Keys `{1, 2, 3, 4, 5, 9}` mod `4` mein `shard-1` par `3` keys (`1, 5, 9`) aati hain jabki baakiyon par `1-1`.
- **Scatter-gather cost:** Shard key ke bina koi bhi query sabhi `4` shards par jaati hai, jisse latency aur read amplification badhte hain.
- **Resharding & hashing:** Raw `id % N` ke bajaye consistent hashing ya logical-to-physical shard maps use karo taaki shards jodne par kam rows move hon.
- **Lost features:** Horizontal write scaling ke badle cross-shard `JOIN`s aur local ACID transactions chhodni padti hain.

## Practice

1. `user_id % 4` wale `4` shards mein `user_id = 55` kis shard par hoga? Agar aap `5` shards (`55 % 5`) par expand karein to kya hoga?

:::answer
`4` shards par `55 % 4 = 3` (`shard-3`). Agar aap modulo use karke `5` shards par expand karein, to `55 % 5 = 0` (`shard-0`) ho jaayega—matlab user `55` ki rows `shard-3` se `shard-0` par migrate karni padengi.
:::

2. Agar ek celebrity user `100x` traffic laaye, to hash sharding (`hash(user_id) % 4`) mein bhi hot shard kyun banta hai?

:::answer
Deterministic hash hamesha usi `user_id` ko bilkul usi shard par bhejta hai. Bhale hi keys ki ginti barabar ho, ek hi key par `100x` traffic aane se uska akela shard overload ho jaata hai—jiske liye writes par key salting (jaise `user_id + "_" + rand(0..9)`) lagani padti hai.
:::

3. Jab `users` table `user_id` se sharded ho, to `email` se user ko jaldi kaise dhoondhte hain?

:::answer
`email` se sharded ek halka secondary lookup table (ya Redis index) rakho jo `email -> user_id` map kare, aur phir sabhi shards par scatter karne ke bajaye `user_id` se seedha ek shard par lookup karo.
:::

## Interview Q&A

:::qa
Ek achhi shard key mein kya gun hone chahiye?
---
Achhi shard key mein high cardinality hoti hai, woh writes ko shards par barabar baantti hai (monotonic timestamps se bachkar), aur aapki sabse zyada chalne wali queries ke `WHERE` clause mein aati hai taaki requests fan-out ke bajaye `1` shard par jaayein.
:::

:::qa
4 shards se 8 shards badhate waqt raw `id % N` risky kyun hota hai?
---
`N` ko `4` se `8` karne par lagbhag `75%` keys ka `id % N` badal jaata hai, jisse bhaari background data copy karna padta hai. Consistent hashing ya pehle se kai logical shards (jaise `4` physical hosts par `1,024` virtual shards) banane se poore logical shards aasani se move ho jaate hain.
:::

:::qa
Ek viral key ya celebrity tenant se banne wale hot shard ko kaise sambhalte hain?
---
Hot key ko chhote random suffix (`salting`, jaise `celeb_id#0` se `celeb_id#9`) se tod do taaki writes `10` shards par fail jaayein, ya high-volume enterprise tenants ko alag dedicated physical shards par rakh do.
:::

:::qa
Sharding ke baad SQL `JOIN`s aur ACID transactions ka kya hota hai?
---
Cross-shard `JOIN`s aur foreign keys ab ek database engine ke andar nahi chal sakte; aap ya to data ko usi shard par denormalize karte hain (user ke orders ko user ke shard par rakhna) ya application code mein join karte hain. Cross-shard writes ke liye Sagas ya 2PC chahiye.
:::

:::qa
Sharding se kab poori tarah bachna chahiye?
---
Jab tak aap vertical scaling, query/index tuning, caching, aur read replicas poori tarah istemal na kar lein tab tak sharding mat karo. Sharding backups, schema migrations, resharding, aur cross-shard queries ki operational complexity badha deti hai.
:::

## Problems

Partitioning, sharding, aur distributed data design par yeh official docs padho:

1. [PostgreSQL Table Partitioning](https://www.postgresql.org/docs/current/ddl-partitioning.html)
2. [PostgreSQL Foreign Data Wrappers & Sharding](https://www.postgresql.org/docs/current/postgres-fdw.html)
3. [DynamoDB Partitions and Data Distribution](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
4. [DynamoDB Write Sharding for Hot Keys](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-sharding.html)
5. [Redis Cluster Specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
