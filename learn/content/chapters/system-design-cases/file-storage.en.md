---
title: "File storage"
slug: file-storage
section: system-design-cases
description: "Twenty uploads of 50 MB are 1000 MB/s. A 50 MB file in 8 MB chunks is 7 chunks."
tags: ["file-storage","chunks","cdn"]
code: none
---

## Why it matters

Routing a 50 MB file upload through your application API server wastes memory, network bandwidth, and worker threads. At 20 uploads per second, that API tier would have to proxy 1,000 MB/s of raw binary data while doing almost nothing useful. Large binary payloads belong directly in object storage, leaving the API responsible only for authorization, upload coordination, and a lightweight manifest record.

Splitting files into fixed-size chunks also makes uploads resilient to flaky mobile and residential networks. Instead of restarting a 50 MB transfer from byte zero after a dropped TCP connection, the client retries only the missing 8 MB chunk.

## Requirements

Clients must be able to upload large files in chunks so interrupted transfers can resume without re-sending already-uploaded parts. Once every chunk arrives, the system must mark the file complete and allow reliable downloads.

Public files should be cacheable at a CDN edge to offload origin bandwidth, whereas private files must require authorization and never expose a permanent public URL. Image transcoding, photo filters, and real-time collaborative editing are out of scope for this design.

## Estimates

Assume 20 file uploads per second at an average size of 50 MB each, producing 1,000 MB/s (1 GB/s) of ingress bandwidth. With an 8 MB chunk size, a 50 MB file splits into 7 chunks: six full 8 MB chunks (48 MB) plus one final 2 MB tail chunk.

| Assumption | Value |
| --- | --- |
| Uploads per second | 20 |
| Megabytes per file | 50 |
| Megabytes per second | 1000 |
| Chunk size in MB | 8 |
| Chunks per file | 7 |

The metadata manifest is tiny compared to the file bytes—a few hundred bytes per file. You size object storage for 1,000 MB/s of binary ingress and size the metadata database for 20 manifest writes per second (plus chunk completion updates), not for 1,000 MB/s of database I/O. When a single chunk fails mid-transfer, retrying it costs 8 MB rather than 50 MB.

## High-level design

The client requests upload authorization from the API, receives pre-signed upload URLs, and streams each 8 MB chunk directly to object storage. As chunks finish, the client (or an object-storage event) updates the manifest in the database with each chunk's checksum until all 7 chunks are recorded.

:::diagram
title: Chunks to object storage, manifest in the database
caption: The client uploads chunks straight to object storage. The database stores the manifest. A finished public file is served from the CDN. The API does not proxy the bytes.
lane: client | object storage chunks
lane: client | API | manifest database
lane: download | CDN | object storage
:::

Public downloads route through a CDN backed by object storage, while private downloads request a short-lived signed URL from the API after an authorization check.

## Deep dive

Each file's chunks are stored under deterministic keys such as `{file_id}/part_{index}` (for indexes `0` through `6`). When a mobile client loses connectivity at 60% and reconnects, it queries the manifest endpoint to see which chunk indexes already have verified checksums and uploads only the remaining parts.

The manifest row stays in a `PENDING` state until all expected chunk indexes are present and their checksums match. Until the manifest flips to `COMPLETE`, download requests return `409 Conflict` or `404 Not Found` rather than serving a half-uploaded file. Once complete, object storage either composes the parts or serves them via the manifest, without any bytes ever flowing through the API tier.

Access control separates public and private paths cleanly. Private files never sit behind a long-lived public CDN cache; instead, the API checks permissions and issues a short-lived pre-signed URL (for example, valid for 60 seconds) pointing to object storage or a signed-cookie CDN distribution. Deleting a file removes the manifest and deletes the underlying chunk objects, though any public file cached at CDN edge nodes remains reachable until the edge TTL expires or an explicit cache purge propagates.

## Trade-offs

Choosing smaller chunks (such as 2 MB instead of 8 MB) reduces wasted bandwidth on a failed retry and improves resume granularity on poor connections, at the cost of 4x more HTTP requests, pre-signed URLs, and manifest updates per upload. Larger chunks (such as 32 MB) cut request overhead, but force larger retries when a connection drops near the end of a part.

Direct-to-object-storage uploads remove 1,000 MB/s of proxy traffic from the API servers, which keeps the API tier small and stateless. The trade-off is that the API never inspects the raw bytes inline, so it must rely on client-reported or storage-computed checksums (and asynchronous virus/content scanning) before marking a file ready.

Fronting public files with a CDN dramatically lowers origin egress costs and improves global download latency, while introducing propagation lag on deletes and updates: a deleted public file can still be served from an edge cache until the purge completes.

## Summary

- 20 uploads per second of 50 MB files equals 1,000 MB/s of ingress that must go directly to object storage, bypassing the API tier.
- Splitting a 50 MB file into 8 MB chunks produces 7 chunks (six 8 MB parts plus a 2 MB tail), bounding retry cost to 8 MB.
- The database stores a lightweight manifest tracking chunk indexes, checksums, and completion state.
- Public files use a CDN for edge caching; private files require an authorization check and a short-lived signed URL.
- Deleting a public file is eventually consistent at the CDN edge until cache invalidation or TTL expiration finishes.

## Practice

1. What is 20 uploads per second times 50 MB, and which tier handles that bandwidth?

:::answer
1,000 MB/s of upload ingress, handled directly by object storage rather than the application API servers.
:::

2. Why does a 50 MB file split into 7 chunks when the chunk size is 8 MB?

:::answer
Six chunks hold 48 MB (`6 * 8 MB`), leaving 2 MB for the seventh tail chunk; the file is incomplete until all 7 chunks are verified.
:::

3. What does the API store in the database instead of the 50 MB file body?

:::answer
The file manifest: file ID, chunk indexes, checksums, and whether all parts have arrived.
:::

## Interview Q&A

:::qa
What does a URL shortener cache?
---
It caches the short code to long URL mapping. A cache hit returns a `302` redirect without touching the database, while the database remains the durable source of truth sharded by short code.
:::

:::qa
How many codes does base62 length 6 provide?
---
`62^6 = 56,800,235,584` codes. At 100 new links per second (about 3.15 billion per year), length 6 lasts for years, whereas length 5 runs out in months.
:::

:::qa
Why shouldn't a rate limiter keep its counters only in local API process memory?
---
Each API instance would grant its own independent budget, multiplying the allowed rate by the server count. Token or counter updates must be atomic in a shared store; 10 million keys at 64 bytes each take 640 MB.
:::

:::qa
How do you compute unread chat counts without scanning messages?
---
Subtract the reader's saved cursor from the thread's latest message ID (`55 - 40 = 15`), avoiding per-message unread rows.
:::

:::qa
When do you stop fanning out a news feed post on write?
---
At the celebrity cutoff (10,000 followers in our lesson). Below that, 100 posts times 400 average followers is 40,000 writes per second; above that, the reader pulls celebrity posts at read time.
:::

:::qa
What is 100 notification events per second times 3 channels?
---
300 notification jobs per second. Deduplicating by event ID prevents double sends, and isolating channels ensures one channel's failure does not re-trigger channels that already succeeded.
:::

:::qa
How many location writes do 10,000 active drivers generate?
---
2,000 writes per second if each driver reports every 5 seconds. Matching queries a spatial cell and its neighbors, then claims a driver with a single conditional assignment.
:::

:::qa
Which component carries 40 Gbps of video playback traffic?
---
The CDN edge. 10,000 concurrent streams at 4 Mbps equal 40 Gbps; the origin stores encoded renditions, and a stalled player steps down to a 1.5 Mbps rendition.
:::

:::qa
How many ledger lines should three retries of the same payment request write?
---
Exactly one, keyed by a single idempotency key. The append-only ledger entry commits atomically alongside the outbox row.
:::

:::qa
What does autocomplete read on a keystroke?
---
An in-memory prefix structure or a hot-prefix cache. 2,000 queries times 5 suggestions equals 10,000 slots per second, while the frequency log rebuilds the index on a background schedule.
:::

:::qa
Where does cache key 42 land in a 4-node modulo cluster?
---
Node 2, because `42 % 4 = 2`. A replica can serve reads with slight lag, and 50,000 gets of 1,000 bytes equal 50 MB/s.
:::

:::qa
How do you prevent overselling the last unit at checkout?
---
Use a conditional database update that decrements stock only when `stock >= 1` and check the affected row count. 200 orders times 3 items is 600 item-row writes per second; zero affected rows means do not sell.
:::

:::qa
How many chunks are in a 50 MB file at 8 MB per chunk?
---
7 chunks (48 MB across six full chunks plus a 2 MB tail). Twenty concurrent uploads per second equal 1,000 MB/s directly into object storage.
:::

:::qa
What is a lesson assumption in a system design interview?
---
An explicit input you state with its unit so the interviewer can change a factor and watch you recompute capacity, rather than claiming it is measured production traffic.
:::

:::qa
What must a system design diagram clearly show?
---
Boxes representing processes or stores and arrows representing requests or messages, followed by a deep dive into the component—cache, queue, shard, CDN, or conditional write—that breaks first under your estimates.
:::

:::qa
What should you state immediately after sizing a component?
---
The unit, the factors that produced the number, and the trade-off introduced—such as a faster read that can be stale, a shard that complicates secondary queries, or a CDN that delays deletes.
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
