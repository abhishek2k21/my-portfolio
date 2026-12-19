---
title: Search and web crawler
slug: search-crawler
section: system-design
description: "Per-host politeness delays (last=10, delay=5, now=12 -> wait 3s) protect origins, while an inverted index deduplicates postings [2, 5, 5, 9] into 3 unique docs."
tags: [crawler, index, politeness]
code: none
---

## Why it matters

If a search engine scans every web page at query time, answers take seconds or minutes. Conversely, if a web crawler hammers a single host without pausing, that host blocks your IP or crashes. In a system design interview, you must cleanly separate the **asynchronous crawl pipeline** (URL frontier, politeness, deduplication) from the **low-latency query pipeline** (inverted index). Under this lesson's baseline—a host last fetched at `t = 10` with a `5 s` crawl delay when the clock is `t = 12`—the crawler waits `10 + 5 - 12 = 3` seconds, while postings `[2, 5, 5, 9]` for one term resolve to `3` unique documents (`2, 5, 9`).

## Definition

A web search system has two decoupled halves:

- **URL Frontier:** The priority + politeness queue of uncrawled URLs. It enforces per-host `robots.txt` rules and `Crawl-Delay` (`next_allowed = last_fetch + delay`) so workers never flood one origin.
- **URL Deduplication:** Checks a Bloom filter or URL-hash set before pushing discovered links onto the frontier so the same page is not fetched repeatedly.
- **Inverted Index:** Maps each normalized token (`"sharding"`) to its **postings list** of document IDs (`[2, 5, 5, 9]`). Multiple occurrences of a word in document `5` collapse to `3` unique document hits (`2, 5, 9`), avoiding a full-corpus scan at query time.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Fetch pages in a single FIFO queue with no per-host delay and answer search queries with `grep` / `LIKE '%term%'` across stored HTML blobs. The crawler gets banned by hosts for hammering, and query latency scales linearly (`O(N)`) with total pages.
- **Better:** Add `robots.txt` caching and a per-host `last_fetch + delay` check (`wait = max(0, 10 + 5 - 12) = 3 s`), and store extracted text in a SQL table. Politeness is solved, but query-time substring scans still choke as the corpus grows past millions of documents.
- **Optimal:** Separate **politeness-sharded frontier queues** (consistent-hashed by hostname so one host hits one politeness timer, plus a Bloom filter for URL dedup) from a **sharded inverted index** that deduplicates postings (`[2, 5, 5, 9] -> 3` unique docs) and scores matches with BM25/TF-IDF at query time.

:::diagram
title: Decoupled crawl frontier and inverted index query path
caption: The frontier schedules URLs by host politeness delay, the fetcher checks robots.txt and deduplicates content, and the indexer writes postings into an inverted index for fast search queries.
lane: url frontier | fetcher + robots | indexer | inverted index
:::

Here is the search HTTP query contract, `robots.txt` politeness rule, and inverted-index postings schema:

```http
GET /v1/search?q=sharding&limit=20 HTTP/1.1
Host: search.example.com
Accept: application/json
```

```json
{
  "query": "sharding",
  "unique_docs": 3,
  "doc_ids": [2, 5, 9],
  "took_ms": 14
}
```

```yaml
crawler_politeness:
  host: "docs.example.org"
  robots_allowed: true
  crawl_delay_sec: 5
  last_fetch_epoch: 10
  current_epoch: 12
  wait_sec: 3 # max(0, 10 + 5 - 12)
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Per-host politeness wait | `last = 10`, `delay = 5`, `now = 12` | Wait `3 s` (`0 s` once `now >= 15`) |
| Unique doc count | Postings `[2, 5, 5, 9]` for one term | `4` mentions -> `3` unique docs (`2, 5, 9`) |
| URL dedup memory (Bloom) | `1B` URLs at `1%` false-positive rate | `~1.2 GB` RAM (`~9.6 bits/URL`) |
| Crawl throughput | `1B` pages / `30` days (`2.59M s`) | `~386` pages/sec sustained |
| Inverted index lookup | Sharded postings list intersection | `~10–30 ms` p99 vs. seconds for full scan |

## Dry run

Trace both halves of the system. First, on the **crawl side**, `docs.example.org` has `Crawl-Delay: 5` and was last fetched at `t = 10`. At `t = 12`, a worker pops a URL for that host and computes `wait = max(0, last + delay - now) = 10 + 5 - 12 = 3` seconds, so it re-queues the URL for `t = 15` instead of hammering the host. (If `now` were `16`, `10 + 5 - 16 = -1`, clamped to `0` so it fetches immediately.) Once fetched, the URL hash is recorded in the dedup filter so outbound links pointing back to the same page are ignored. Second, on the **index/query side**, a page parser emits postings `[2, 5, 5, 9]` for the word `"sharding"`. The indexer records doc `2` (`count = 1`), doc `5` (`count = 2`), skips duplicate doc `5` for unique-doc counting (while keeping term frequency `2` for ranking), and records doc `9` (`count = 3`). A search query for `"sharding"` jumps straight to that postings list of `3` unique documents without touching the URL frontier.

## Common mistakes

- Mixing the URL frontier (crawl-time queue) with the inverted index (query-time lookup structure).
- Neglecting per-host politeness (`last + delay - now`) across distributed crawler workers, causing multiple pods to hit the same domain simultaneously.
- Failing to clamp negative wait times (`10 + 5 - 16 = -1`) to `0` when a host is already overdue for a crawl.
- Skipping URL deduplication on extracted links, trapping the crawler in infinite calendar or session-ID loops.
- Treating a raw unique-document hit count (`3`) as a complete production ranking score without TF-IDF/BM25 or PageRank signals.

## Summary

- **Two pipelines:** Decouple the asynchronous **URL frontier** (crawling) from the **inverted index** (low-latency search queries).
- **Politeness math:** Compute `wait = max(0, last_fetch + delay - now)`; with `last = 10`, `delay = 5`, and `now = 12`, the crawler waits `3` seconds.
- **URL deduplication:** Track seen URLs in a compact Bloom filter or hash set so cyclic links are never re-queued.
- **Inverted index:** Map each word to its postings list (`[2, 5, 5, 9]` -> `3` unique docs) so queries never scan the entire corpus.
- **Host sharding:** Route all URLs for the same hostname to one frontier partition so distributed workers respect a single per-host delay timer.

## Practice

1. A host has `Crawl-Delay = 5` and `last_fetch = 10`. What is the wait time if `now = 12`, and what is it if `now = 17`?

:::answer
At `now = 12`, `10 + 5 - 12 = 3` seconds wait. At `now = 17`, `10 + 5 - 17 = -2`, which clamps to `0` seconds—so the crawler can fetch immediately.
:::

2. Why must URLs for the same hostname be routed to the same frontier queue partition?

:::answer
If two different crawler workers pull URLs for `example.com` from separate queues, neither sees the other's `last_fetch` timestamp and they will violate `Crawl-Delay` concurrently. Host-based partitioning guarantees one worker enforces politeness per host.
:::

3. For the postings list `[2, 5, 5, 9]`, why are there `4` postings but `3` unique documents, and why do we still keep the term count for doc `5`?

:::answer
Document `5` contains the word twice, producing two postings (`4` total mentions across `3` unique docs: `2, 5, 9`). Keeping the term frequency (`2` in doc `5`) lets ranking algorithms like BM25 score doc `5` higher than a single mention.
:::

## Interview Q&A

:::qa
How do distributed crawler workers enforce per-host politeness without a global lock?
---
Use consistent hashing on the URL's hostname to route all URLs for a given domain to a dedicated frontier queue/worker. That single worker maintains `last_fetch + crawl_delay` locally in memory for that host, eliminating cross-worker coordination.
:::

:::qa
How do you prevent a web crawler from falling into infinite URL loops or crawling duplicates?
---
Normalize URLs (lowercase host, strip fragments, sort query params), check a Bloom filter or distributed hash set before enqueuing onto the frontier, and enforce a maximum URL depth and per-domain page cap to avoid crawler traps like infinite calendars.
:::

:::qa
Why is an inverted index so much faster than a SQL `LIKE '%word%'` query?
---
`LIKE '%word%'` requires scanning every document's text (`O(N)`). An inverted index pre-computes `word -> [doc_id_1, doc_id_2, ...]`, so a query looks up the word in `O(1)`/`O(log V)` and touches only the matching postings list (`3` docs here instead of billions).
:::

:::qa
What happens when a single word appears multiple times in the same document?
---
During indexing, multiple occurrences in doc `5` are collapsed into one entry per document in the postings list along with a `term_frequency` (and optional word positions for phrase queries). That keeps unique doc count at `3` while preserving relevance signals.
:::

:::qa
How do you handle `robots.txt` without fetching it on every single URL?
---
Cache each host's parsed `robots.txt` in Redis or local LRU cache with a TTL (such as `24` hours). Before scheduling a URL from the frontier, the fetcher checks the cached allow/disallow rules and `Crawl-Delay`.
:::

## Problems

Read these official references on full-text indexing, Bloom/hash structures, and HTTP caching/crawl semantics:

1. [PostgreSQL Full-Text Search & GIN Indexes](https://www.postgresql.org/docs/current/textsearch.html)
2. [PostgreSQL GIN Implementation](https://www.postgresql.org/docs/current/gin.html)
3. [Redis Bloom Filters](https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/)
4. [Robots Exclusion Protocol (RFC 9309)](https://www.rfc-editor.org/rfc/rfc9309.html)
5. [HTTP Caching (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
6. [AWS OpenSearch Service Overview](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)
