---
title: "Autocomplete"
slug: autocomplete
section: system-design-cases
description: "Two thousand queries a second times five suggestions is ten thousand slots. Hot prefixes sit in memory."
tags: ["autocomplete","prefix","cache"]
code: none
---

## Why it matters

When a user types into a search box, they expect completions to appear before their next keystroke—usually within 50 to 100 milliseconds. If every keystroke triggered a full scan over millions of historical queries, database CPU and disk I/O would saturate almost immediately. At the same time, the popularity of a search phrase does not need to be accurate to the exact millisecond; a ranking that lags by a minute is completely acceptable for almost every product.

Separating the read path from the write path is what makes autocomplete scale. Keystrokes hit a precomputed, in-memory prefix structure or a hot-prefix cache, while an asynchronous background pipeline aggregates raw search logs and periodically refreshes the index. That way, the user-facing path stays bounded, predictable, and fast regardless of how large the raw query log grows.

## Requirements

Given a text prefix from the user, the system must return up to five matching completions ordered by descending frequency. End-to-end latency should stay under 100 milliseconds at peak load so suggestions feel instantaneous as the user types.

Frequency counts can lag behind live traffic by roughly one minute; real-time per-keystroke ranking updates are not required. The serving path must remain fast even as the historical search log grows over months. Spelling correction, personalized ranking, and multi-language tokenization are out of scope for this design so we can focus on prefix lookup and aggregation.

## Estimates

Assume peak read traffic of 2,000 prefix queries per second, where each query returns 5 suggestions. That yields 10,000 suggestion slots served per second from the read tier. Meanwhile, completed searches arrive on a separate write stream that we batch and aggregate rather than querying inline on every keystroke.

| Assumption | Value |
| --- | --- |
| Queries per second | 2000 |
| Suggestions each | 5 |
| Slots per second | 10000 |

Returning 5 suggestions is a product decision; doubling it to 10 raises the output to 20,000 slots per second, which increases payload size slightly but does not change the core architecture. Even with a modest QPS, disk-backed full scans cannot meet a 50–100 millisecond latency budget under concurrent load, so the active index must live in memory.

If the vocabulary holds 10 million unique phrases averaging 30 bytes each, the raw strings take roughly 300 MB. Including trie pointers, node metadata, and precomputed top-5 lists at each node, the working set fits comfortably in a few gigabytes of RAM—well within a single modern memory-optimized node, or across a small handful of shards for redundancy and throughput.

## High-level design

Keystrokes route through a load balancer to stateless autocomplete API servers, which check a cache of hot short prefixes first and otherwise query an in-memory prefix structure. Separately, completed search queries flow into a frequency log, where a scheduled aggregation job rolls up counts and rebuilds or swaps in a fresh in-memory index.

:::diagram
title: Keystroke hits memory, not the log
caption: A prefix query reads an in-memory structure or a hot cache. The frequency log is the source that rebuilds that structure. The keystroke does not scan the log.
lane: keystroke | prefix cache or memory | top suggestions
lane: frequency log | rebuild | memory
:::

Keeping the user path completely isolated from the frequency log means a spike in write volume or a slow aggregation batch never stalls keystroke latency.

## Deep dive

A trie (prefix tree) or a sorted prefix index stores completions under each prefix so lookups walk character by character in `O(L)` time, where `L` is the prefix length, rather than scanning the entire dataset. To avoid traversing every descendant leaf on every request, each trie node caches its top 5 precomputed completions sorted by frequency. That turns a query into a single path walk of a few characters followed by an `O(1)` read of the node's top-5 list.

Rebuilding those top-5 rankings from the aggregated frequency log every minute—or every few minutes using a rolling window—is sufficient. Updating node rankings synchronously on every keystroke would force fine-grained locks across the tree and create heavy contention on popular prefixes. Instead, the background builder constructs a new snapshot (or updates a secondary copy) and atomically swaps the active reference so readers never observe a half-built tree.

Short prefixes of one or two characters account for the vast majority of traffic because every multi-character query passes through them first, yet their top completions change slowly. Caching these shortest prefixes in an edge cache or local process cache absorbs most of the read load before it even reaches the trie. A brand-new or rare phrase simply waits for the next scheduled rebuild to appear.

If the index outgrows a single machine's memory or read throughput, shard the trie by the first one or two characters of the prefix. Because each prefix maps deterministically to one shard, a query only hits a single machine and never requires scatter-gather fan-out. To prevent hot-shard skew on common starting letters like `s` or `a`, replicate the busiest shards or front them with an aggressive local cache.

## Trade-offs

Choosing periodic batch rebuilds over real-time updates trades freshness for read stability and lock-free lookups. A trending meme or breaking news term will be missing from suggestions for up to one rebuild interval, which is an acceptable price for keeping keystroke latency flat under load.

Caching one- and two-character prefixes drastically reduces trie traversals and protects backend memory, at the cost of serving slightly staler results for the shortest prefixes. In contrast, scanning the raw frequency log on every keystroke is simple to implement with zero rebuild pipeline, but it collapses quickly at 2,000 queries per second as disk seeks and table scans pile up.

Sharding by prefix keeps every read on a single shard, which eliminates cross-node coordination. The downside is uneven load distribution because English letters are not uniformly distributed—a shard owning `s` or `c` receives far more traffic than one owning `x` or `z`, requiring either range-based splitting (grouping rare prefixes together) or extra replicas for hot shards. Finally, precomputing top-5 lists at every node multiplies memory usage compared to storing strings only at leaves, so you trade extra RAM for predictable `O(L)` read latency.

## Summary

- Serving 2,000 queries per second with 5 suggestions each requires 10,000 suggestion slots per second, which demands an in-memory read path.
- Never scan the raw frequency log on a keystroke; isolate reads from writes with a background aggregation pipeline.
- Store precomputed top-K completions at each trie node so lookups take `O(L)` time without traversing subtrees.
- Cache the shortest prefixes (one or two characters) because they carry the highest traffic and change the slowest.
- Accept a one-minute freshness lag for new phrases in exchange for lock-free, low-latency reads.

## Practice

1. What is 2,000 queries per second times 5 suggestions, and what does it represent?

:::answer
10,000 suggestion slots per second, which is the read output rate of the serving path.
:::

2. What does the keystroke path read instead of the raw frequency log?

:::answer
An in-memory prefix structure (such as a trie with precomputed top-5 lists) or a hot-prefix cache.
:::

3. How soon does a brand-new search phrase appear in autocomplete suggestions?

:::answer
It appears after the next scheduled index rebuild; this design intentionally trades sub-second freshness for fast, lock-free reads.
:::

## Interview Q&A

:::qa
Why keep the prefix index in memory instead of querying a disk-backed database?
---
At 2,000 lookups per second with a sub-100 millisecond latency target, scanning a growing log or hitting disk on every keystroke does not scale. Walking an in-memory trie is bounded by the prefix length.
:::

:::qa
Why precompute the top 5 completions at each trie node?
---
Computing rankings at read time requires traversing every descendant completion under that prefix and sorting them. Storing the top 5 winners at each node turns the query into a short prefix walk and a single node read.
:::

:::qa
What data is intentionally stale in this design, and why is that acceptable?
---
Phrase frequencies are intentionally stale by about a minute. Users tolerate a short delay before a brand-new trend appears, whereas they will immediately abandon a search box that lags on every keystroke.
:::

:::qa
How do you shard the trie when it no longer fits on one machine?
---
Shard by the first one or two characters of the prefix so every query routes deterministically to a single shard without scatter-gather fan-out. Group rare prefixes together and replicate hot shards to balance traffic.
:::

:::qa
What is out of scope in this baseline design, and how would it change things?
---
Spelling correction and personalization are out of scope. Supporting fuzzy matching requires an edit-distance or phonetic index alongside the trie, which increases memory and CPU per query and would require revisiting the capacity estimates.
:::

## Problems

Review these reference docs for the load balancers, caches, queues, and storage primitives used across this design.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
