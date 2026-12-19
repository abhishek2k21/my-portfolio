---
title: Search and web crawler
slug: search-crawler
section: system-design
description: "Per-host politeness delays (last=10, delay=5, now=12 -> wait 3s) origins ko bachate hain, aur inverted index postings [2, 5, 5, 9] ko 3 unique docs mein badalta hai."
tags: [crawler, index, politeness]
code: none
---

## Why it matters

Agar search engine query ke waqt har web page ko scan kare, to jawab aane mein seconds ya minutes lag jaayenge. Doosri taraf, agar web crawler bina ruke ek hi host par lagataar requests bheje, to woh host aapka IP block kar dega ya crash ho jaayega. System design interview mein aapko **asynchronous crawl pipeline** (URL frontier, politeness, deduplication) aur **low-latency query pipeline** (inverted index) ko bilkul alag rakhna hota hai. Is lesson ke baseline mein—ek host ko aakhri baar `t = 10` par fetch kiya gaya, `crawl_delay = 5 s` hai, aur clock `t = 12` hai—crawler `10 + 5 - 12 = 3` seconds wait karta hai, jabki ek word ki postings `[2, 5, 5, 9]` `3` unique documents (`2, 5, 9`) dikhati hain.

## Definition

Web search system ke do alag hisse hote hain:

- **URL Frontier:** Uncrawled URLs ki priority aur politeness queue. Yeh har host ke `robots.txt` rules aur `Crawl-Delay` (`next_allowed = last_fetch + delay`) ka paalan karti hai taaki workers ek origin par flood na karein.
- **URL Deduplication:** Naye mile links ko frontier par daalne se pehle Bloom filter ya URL-hash set mein check karti hai taaki ek hi page baar-baar fetch na ho.
- **Inverted Index:** Har normalized token (`"sharding"`) ko uske document IDs ki **postings list** (`[2, 5, 5, 9]`) se map karta hai. Document `5` mein ek word ke kai baar aane par bhi unique document hits `3` (`2, 5, 9`) rehte hain, jisse query time par poora corpus scan nahi karna padta.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Bina kisi per-host delay ke ek FIFO queue se pages fetch karna aur search queries ke liye stored HTML blobs par `grep` / `LIKE '%term%'` chalana. Crawler hosts se ban ho jaata hai aur query latency total pages ke saath linearly (`O(N)`) badhti hai.
- **Better:** `robots.txt` caching aur per-host `last_fetch + delay` check (`wait = max(0, 10 + 5 - 12) = 3 s`) jodo, aur nikala hua text SQL table mein rakho. Politeness theek ho jaati hai, par laakhon documents ke baad substring scans phir bhi atak jaate hain.
- **Optimal:** **Politeness-sharded frontier queues** (hostname par consistent-hashed taaki ek host ek hi politeness timer dekhe, saath mein URL dedup ke liye Bloom filter) ko **sharded inverted index** se alag rakho jo postings (`[2, 5, 5, 9] -> 3` unique docs) deduplicate karke query time par BM25/TF-IDF se rank kare.

:::diagram
title: Alag crawl frontier aur inverted index query path
caption: Frontier host politeness delay ke hisaab se URLs schedule karti hai, fetcher robots.txt check aur deduplication karta hai, aur indexer tez search ke liye postings inverted index mein likhta hai.
lane: url frontier | fetcher + robots | indexer | inverted index
:::

Yahan search HTTP query contract, `robots.txt` politeness rule, aur JSON response hai:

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
| Per-host politeness wait | `last = 10`, `delay = 5`, `now = 12` | `3 s` wait (`now >= 15` par `0 s`) |
| Unique doc count | Ek word ke liye postings `[2, 5, 5, 9]` | `4` mentions -> `3` unique docs (`2, 5, 9`) |
| URL dedup memory (Bloom) | `1B` URLs aur `1%` false-positive rate | `~1.2 GB` RAM (`~9.6 bits/URL`) |
| Crawl throughput | `1B` pages / `30` days (`2.59M s`) | `~386` pages/sec lagataar |
| Inverted index lookup | Sharded postings list intersection | `~10–30 ms` p99 vs. seconds full scan |

## Dry run

System ke dono hisson ko trace karo. Pehle **crawl side** par, `docs.example.org` ka `Crawl-Delay: 5` hai aur aakhri baar `t = 10` par fetch hua tha. `t = 12` par worker us host ka URL uthata hai aur `wait = max(0, last + delay - now) = 10 + 5 - 12 = 3` seconds nikaalta hai, isliye woh host ko hammer karne ke bajaye URL ko `t = 15` ke liye wapas queue mein daal deta hai. (Agar `now` `16` hota, to `10 + 5 - 16 = -1` hota, jise `0` par clamp karke turant fetch kiya jaata.) Fetch hone ke baad URL hash dedup filter mein save hota hai taaki usi page ke wapas aane wale links ignore hon. Doosre, **index/query side** par, parser `"sharding"` word ke liye `[2, 5, 5, 9]` postings nikaalta hai. Indexer doc `2` (`count = 1`), doc `5` (`count = 2`) likhta hai, unique-doc count ke liye duplicate doc `5` skip karta hai (ranking ke liye term frequency `2` rakhte hue), aur doc `9` (`count = 3`) likhta hai. Query aane par search engine URL frontier ko chhue bina seedha un `3` unique docs ki list par jaata hai.

## Common mistakes

- URL frontier (crawl-time queue) aur inverted index (query-time lookup structure) ko ek hi list bana dena.
- Distributed crawler workers mein per-host politeness (`last + delay - now`) ignore karna, jisse kai pods ek hi domain par ek saath toot padte hain.
- Negative wait time (`10 + 5 - 16 = -1`) ko `0` par clamp na karna jab host pehle hi crawl ke liye ready ho.
- Nikale gaye links par URL deduplication na lagana, jisse crawler infinite calendar ya session-ID loops mein phans jaata hai.
- Sirf unique-document count (`3`) ko bina TF-IDF/BM25 ya PageRank signals ke poora production ranker maan lena.

## Summary

- **Two pipelines:** Asynchronous **URL frontier** (crawling) ko **inverted index** (low-latency search queries) se alag rakho.
- **Politeness math:** `wait = max(0, last_fetch + delay - now)` nikaalo; `last = 10`, `delay = 5`, aur `now = 12` par crawler `3` seconds rukta hai.
- **URL deduplication:** Dekhe hue URLs ko compact Bloom filter ya hash set mein rakho taaki cyclic links dobara queue mein na jaayein.
- **Inverted index:** Har word ko uski postings list (`[2, 5, 5, 9]` -> `3` unique docs) se map karo taaki queries ko poora corpus scan na karna pade.
- **Host sharding:** Ek hostname ke sabhi URLs ek hi frontier partition par bhejo taaki distributed workers ek single per-host delay timer maanein.

## Practice

1. Ek host ka `Crawl-Delay = 5` aur `last_fetch = 10` hai. Agar `now = 12` ho to wait time kya hoga, aur `now = 17` ho to kya hoga?

:::answer
`now = 12` par `10 + 5 - 12 = 3` seconds wait hoga. `now = 17` par `10 + 5 - 17 = -2` aayega, jo `0` seconds par clamp hota hai—matlab crawler turant fetch kar sakta hai.
:::

2. Ek hi hostname ke sabhi URLs ko ek hi frontier queue partition par kyun bhejna chahiye?

:::answer
Agar do alag crawler workers alag queues se `example.com` ke URLs uthayein, to dono ko ek-doosre ka `last_fetch` timestamp nahi dikhega aur woh ek saath `Crawl-Delay` tod denge. Host-based partitioning pakka karti hai ki ek host par ek hi worker politeness lagu kare.
:::

3. Postings list `[2, 5, 5, 9]` mein `4` postings par `3` unique documents kyun hain, aur hum doc `5` ka term count phir bhi kyun rakhte hain?

:::answer
Document `5` mein woh word do baar aaya hai, jisse do postings bani (`3` unique docs `2, 5, 9` mein kul `4` mentions). Term frequency (`2` doc `5` mein) rakhne se BM25 jaise ranking algorithms doc `5` ko ek mention wale doc se upar score kar paate hain.
:::

## Interview Q&A

:::qa
Distributed crawler workers bina global lock ke per-host politeness kaise lagu karte hain?
---
URL ke hostname par consistent hashing karke us domain ke sabhi URLs ko ek dedicated frontier queue/worker par bhejo. Woh akela worker us host ke liye `last_fetch + crawl_delay` apni memory mein rakhta hai, jisse cross-worker coordination ki zaroorat nahi padti.
:::

:::qa
Web crawler ko infinite URL loops ya duplicates crawl karne se kaise rokte hain?
---
URLs ko normalize karo (host lowercase, fragments hatao, query params sort karo), frontier par daalne se pehle Bloom filter ya distributed hash set mein check karo, aur infinite calendars jaise crawler traps se bachne ke liye max URL depth aur per-domain page cap lagao.
:::

:::qa
Inverted index SQL `LIKE '%word%'` query se itna tez kyun hota hai?
---
`LIKE '%word%'` ko har document ka text scan (`O(N)`) karna padta hai. Inverted index pehle se `word -> [doc_id_1, doc_id_2, ...]` bana kar rakhta hai, isliye query `O(1)`/`O(log V)` mein seedha word dhoondh kar sirf matching postings list (yahan arabon ke bajaye `3` docs) padhti hai.
:::

:::qa
Jab ek hi word ek document mein kai baar aaye to kya hota hai?
---
Indexing ke dauran doc `5` ki kai occurrences ko postings list mein ek document entry mein joda jaata hai aur saath mein `term_frequency` (aur phrase queries ke liye positions) rakhi jaati hai. Isse unique doc count `3` rehta hai aur relevance signal bhi bachta hai.
:::

:::qa
Har URL par fetch kiye bina `robots.txt` ko kaise handle karte hain?
---
Har host ki parsed `robots.txt` ko Redis ya local LRU cache mein ek TTL (jaise `24` hours) ke saath cache karo. Frontier se URL schedule karne se pehle fetcher cached allow/disallow rules aur `Crawl-Delay` check karta hai.
:::

## Problems

Full-text indexing, Bloom/hash structures, aur HTTP caching/crawl semantics par yeh official docs padho:

1. [PostgreSQL Full-Text Search & GIN Indexes](https://www.postgresql.org/docs/current/textsearch.html)
2. [PostgreSQL GIN Implementation](https://www.postgresql.org/docs/current/gin.html)
3. [Redis Bloom Filters](https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/)
4. [Robots Exclusion Protocol (RFC 9309)](https://www.rfc-editor.org/rfc/rfc9309.html)
5. [HTTP Caching (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
6. [AWS OpenSearch Service Overview](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html)
