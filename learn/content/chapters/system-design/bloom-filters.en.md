---
title: "Bloom filters"
slug: bloom-filters
section: system-design
description: "Probabilistic bit array: 0% false negatives, bounded false positives, memory sizing, and disk/DB lookup savings."
tags: ["bloom","bits","memory"]
code: none
---

## Why it matters

Checking an SSTable on disk or querying the primary database for every missing key is expensive, especially when crawlers or attackers probe millions of non-existent IDs (cache penetration). Holding every valid key in an in-memory `HashSet` for 10 million keys costs 320+ MB of RAM. A Bloom filter is a compact bit array that answers the same membership check in ~11.4 MB: if any probed bit is `0`, the key is **definitely absent** (0% false negatives), letting 99% of negative lookups return immediately without touching disk or the database.

## Definition

A Bloom filter is a space-efficient probabilistic data structure using an `m`-bit array and `k` independent hash functions to test set membership.

On insert, `k` hash functions map the key to `k` bit positions and set them to `1`. On query, if any of the `k` bits is `0`, the key is **definitely not present** (0% false negatives). If all `k` bits are `1`, the key is **probably present**—because other keys' hashes may have set those same bits (a false positive).

A standard Bloom filter does not support deletion, because clearing a bit to `0` could break membership for another key sharing that bit. When deletes are required, systems use a Counting Bloom Filter or rebuild the filter periodically.

The requirement is clear: filter out negative lookups cheaply in RAM before hitting disk or the database, while bounding the false positive rate `p` (e.g., 1%) within a tight memory budget.

## Example

Brute means the first naive approach. In a brute design, every negative lookup hits the database or scans SSTable files on disk. Whenever the cache misses on a non-existent `userId`, it burns disk I/O and DB connections.

Better means an improved step that still leaves a flaw. In a better design, all valid keys are loaded into an in-memory `HashSet<String>`. Answers are exact, but 10 million keys consume 320–500 MB of RAM and add heavy garbage-collection overhead.

Optimal means a tuned Bloom filter: ~9.6 bits per key (`p = 0.01`, `k = 7` hashes), fitting 10M keys in ~11.4 MB of RAM and blocking 99% of negative lookups before disk. The diagram below shows the lookup path.

:::diagram
title: Bloom filter skips disk on zero bit
caption: If any hashed bit is 0, the key is definitely absent and disk is skipped. Only when all k bits are 1 does the read check disk or DB.
lane: Lookup Request | Bloom Filter (RAM) | SSTable or DB (Disk) | Return Result
:::

Below is a realistic RocksDB / cache-guard Bloom filter policy configuration:

```yaml
bloom_filter_policy:
  expected_items_n: 10000000
  target_false_positive_p: 0.01
  bits_per_item: 9.6
  total_memory_mb: 11.4
  hash_functions_k: 7
  rebuild_interval_hours: 24
```

When the lookup service checks a missing key, the telemetry contract records zero disk queries:

```json
{
  "lookupKey": "user:99999999",
  "bloomResult": "DEFINITELY_ABSENT",
  "bitsChecked": 7,
  "diskQueriesExecuted": 0,
  "latencyMs": 0.05
}
```

Now check the memory sizing and disk I/O math for `n = 10,000,000` keys and `10,000` negative lookups/s:

| Metric | Assumption | Result |
| --- | --- | --- |
| Full `HashSet` memory | 10M keys * ~32 bytes key + object overhead | ~320–500 MB RAM |
| Bloom filter memory (`p = 0.01`) | 10M keys * 9.6 bits/key (`m = 96M bits`) | ~11.4 MB RAM (~28x smaller) |
| Optimal hash count (`k`) | `k = 0.693 * (m / n)` for 9.6 bits/key | `k = 7` hash probes |
| Negative lookups without Bloom | 10,000 missing-key req/s hit DB (5 ms) | 10,000 DB disk reads/s |
| Negative lookups with Bloom (`p=0.01`) | 99% rejected in RAM (0.05 ms); 1% FP hit DB | 100 DB disk reads/s (9,900/s saved) |

The trade-off has two sides. A Bloom filter cuts RAM by ~28x and never produces a false negative, but ~1% false positives still trigger an extra disk/DB check, and a standard filter cannot delete individual keys. If insertions exceed `expected_items_n`, the bit array saturates and the false positive rate climbs rapidly.

## Dry run

Suppose an `11.4 MB` Bloom filter (`k = 7`) for `10,000,000` valid user IDs is loaded in RAM. A client queries `user:99999999`, which does not exist in the database. The service computes 7 bit positions: the first two bits are `1`, but the third probe finds bit `0`. The service stops immediately (`DEFINITELY_ABSENT`), executes `0` DB queries, and returns `404` in `0.05 ms`.

Out of `10,000` negative queries per second, `9,900` are rejected in RAM on a `0` bit. Only `100` queries (`1%` false positives) find all 7 bits set to `1`; those check the database, find no row, and return `404`. No valid key is ever skipped.

## Common mistakes

- Treating "all bits are 1" as proof that the key exists without checking disk or DB; all `1`s only means "probably present" due to false positives.
- Trying to delete a key from a standard Bloom filter by flipping bits to `0`; that causes false negatives for other keys sharing those bits.
- Underestimating `expected_items_n`; once insertions double past `n`, the bit array fills up and the false positive rate degrades toward 100%.
- Using a Bloom filter for exact deduplication or financial checks where even a 1% false positive is unacceptable.

## Summary

- **Zero false negatives.** If any hashed bit is `0`, the key is definitely absent; if all `k` bits are `1`, the key is probably present.
- **28x memory savings.** For 10M keys at a 1% false positive rate, 9.6 bits/key takes ~11.4 MB RAM versus 320+ MB for a `HashSet`.
- **99% disk I/O reduction.** At 10,000 negative lookups/s, 9,900 are rejected in RAM and only 100 false positives reach the database.
- **No standard deletes.** Use a Counting Bloom Filter for deletes, or periodically rebuild and swap the filter in the background.
- **Production uses.** Widely used in LSM-tree SSTables (RocksDB, Cassandra), cache penetration guards, and malicious URL checks.

The next chapter covers bulkheads, which isolate thread and connection pools so one slow dependency cannot sink the whole service.

## Practice

1. If a Bloom filter probes `k = 7` positions for a key and finds six `1` bits and one `0` bit, what is the result?

:::answer
The key is **definitely absent** (0% false negative). Membership requires all `k = 7` bits to be `1`; a single `0` bit proves the key was never inserted.
:::

2. How much RAM is needed for `n = 10,000,000` keys at a 1% false positive rate (`9.6` bits/key)?

:::answer
`10,000,000 * 9.6 bits = 96,000,000 bits = 12,000,000 bytes ≈ 11.4 MB` of RAM.
:::

3. Why is deleting a key unsafe in a standard Bloom filter?

:::answer
Each bit position is shared across hashes of many different keys. Clearing a key's `k` bits to `0` can erase bits belonging to other valid keys, causing false negatives.
:::

4. If a service receives `10,000` missing-key requests/s and the Bloom filter has a `1%` false positive rate, how many requests still hit the database?

:::answer
`1% of 10,000 = 100` requests/s will find all bits set to `1` (false positives) and query the database, while `9,900` requests/s are rejected in RAM.
:::

## Interview Q&A

:::qa
Why can a Bloom filter have false positives but never false negatives?
---
Inserting a key sets its `k` bits to `1` and bits are never cleared to `0`. Therefore, any inserted key will always have all `k` bits equal to `1` (0% false negatives). However, hashes of other keys can collide and set all `k` bits of an absent key to `1`, causing a false positive.
:::

:::qa
Why do LSM-tree databases like RocksDB and Cassandra use Bloom filters?
---
In an LSM-tree, a point lookup might otherwise scan multiple SSTable files on disk. Keeping a small Bloom filter per SSTable in RAM lets the reader skip any SSTable whose filter returns a `0` bit, drastically reducing random disk I/O.
:::

:::qa
What is a cache penetration attack and how does a Bloom filter stop it?
---
In cache penetration, an attacker queries millions of non-existent IDs; every request misses the cache and hits the database. Placing a Bloom filter of valid IDs in front of the cache rejects non-existent IDs in RAM with `404` before touching the database.
:::

:::qa
What happens if your dataset grows to 2x `expected_items_n`?
---
As the bit array fills past its design ratio, the false positive rate rises steeply. To handle unbounded growth, use Scalable Bloom Filters (chaining larger filters) or rebuild a larger filter periodically and swap it atomically.
:::

:::qa
What is the main difference between a Bloom filter and a Cuckoo filter?
---
A standard Bloom filter does not support deletes. A Cuckoo filter stores compact fingerprints in a cuckoo hash table, supporting item deletion and often using less space at low false-positive rates (< 3%).
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis docs behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
