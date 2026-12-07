---
title: "File storage"
slug: file-storage
section: system-design-cases
description: "Twenty uploads of 50 MB are 1000 MB/s. A 50 MB file in 8 MB chunks is 7 chunks."
tags: ["file-storage","chunks","cdn"]
code: none
---

## Why it matters

A 50 MB file should not pass through your API process. That process would move 1000 MB every second in this lesson and do nothing else useful. The bytes belong in object storage. The API belongs on the small record that says which chunks make the file.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Upload a file in pieces so a failed connection can resume. Download the finished file. Know when the file is complete. A public file can be cached at the edge. A private file cannot be a permanent public URL. Do not design photo filters here.

## Estimates

20 uploads a second times 50 MB is 1000 MB/s of ingress. An 8 MB chunk means a 50 MB file is 7 chunks, because 6 chunks are 48 MB and the last holds the remaining 2 MB. The manifest is tiny next to the bytes. Size object storage for 1000 MB/s and the database for 20 manifest writes a second, not for 1000 MB/s of rows.

| Assumption | Value |
| --- | --- |
| Uploads per second | 20 |
| Megabytes per file | 50 |
| Megabytes per second | 1000 |
| Chunk size in MB | 8 |
| Chunks per file | 7 |

A retry of one chunk is 8 MB again, not another 50 MB, if the client only resends the missing piece. That is why chunks exist.

## High-level design

The client uploads chunks to object storage. The API writes a manifest: file id, chunk count, checksums, and whether the set is complete. Downloads of a public file go to a CDN in front of object storage.

:::diagram
title: Chunks to object storage, manifest in the database
caption: The client uploads chunks straight to object storage. The database stores the manifest. A finished public file is served from the CDN. The API does not proxy the bytes.
lane: client | object storage chunks
lane: client | API | manifest database
lane: download | CDN | object storage
:::

## Deep dive

Seven chunk keys for one file, named by file id and index, so a resume asks which indexes are missing instead of starting over. The manifest row flips to complete only when every index has a checksum. Until then a download returns 409 or 404, not a partial file pretending to be whole. Object storage holds the bytes and can be the same system that a CDN fills from. Do not stream the 50 MB through the API. Give the client a direct upload for each chunk. A private file gets a short-lived URL after an authorization check. A long public CDN cache of a private object is a leak. Deletes remove the manifest and the chunk keys. A CDN purge lags, so a deleted public file can still be fetched until the edge drops it. Say that lag.

## Trade-offs

Smaller chunks resume faster and multiply requests. Larger chunks waste more on a retry and finish in fewer calls. A direct-to-storage upload takes load off the API and means the API must verify checksums instead of seeing the bytes. A CDN makes public downloads cheap and makes delete slow to become true everywhere.



## Summary

- 20 files of 50 MB are 1000 MB/s. Those bytes do not pass through the API.
- An 8 MB chunk size makes a 50 MB file 7 chunks.
- The manifest in the database says when every chunk is present.
- Public downloads use a CDN. Private files use a short-lived URL.
- A delete is late at the edge. Say that lag.

## Practice

1. What is 20 times 50?

:::answer
1000 megabytes per second of upload, aimed at object storage.
:::

2. Why 7 chunks?

:::answer
Six chunks of 8 MB are 48 MB. The last chunk holds the remaining 2 MB. The file is not complete at 6.
:::

3. What does the API store?

:::answer
The manifest: ids, checksums, and completeness. Not the 50 MB body.
:::

## Interview Q&A

:::qa
What does a URL shortener cache?
---
The short code to the long URL. A hit returns 302 without the database. The database remains the source, sharded by the code.
:::

:::qa
How big is base62 length 6?
---
56800235584 codes. This lesson creates about 3.15 billion a year at 100 a second, so length 6 lasts and length 5 does not.
:::

:::qa
Why is a rate limit not in the API process?
---
A second process would grant a second budget. The token spend is one atomic update in a shared store. Ten million keys at 64 bytes are 640000000 bytes.
:::

:::qa
How do you count unread chat?
---
Latest message id minus the reader's cursor. 55 minus 40 is 15. You do not store 15 unread rows.
:::

:::qa
When do you stop fanning out a feed?
---
At the lesson cutoff of 10000 followers. Below that, 100 posts times 400 followers is 40000 writes a second. Above that, the read pulls the celebrity.
:::

:::qa
What is 100 events times 3 channels?
---
300 notification jobs a second. A repeated event id sends once. One channel's failure does not retry the channel that succeeded.
:::

:::qa
How many location writes do 10000 drivers make?
---
2000 a second if each reports every 5 seconds. Match reads a cell and its neighbors, then one conditional assign.
:::

:::qa
Who carries 40 Gbps of video?
---
The CDN. 10000 plays at 4 Mbps is 40 Gbps. The origin stores renditions. A stall steps to 1.5 Mbps.
:::

:::qa
How many ledger lines do three payment retries write?
---
One, for one idempotency key. The line is append-only and commits with the outbox row. Recompute it if the lesson assumption changes.
:::

:::qa
What does autocomplete read on a keystroke?
---
Memory, or a cache of hot prefixes. 2000 queries times 5 suggestions is 10000 slots a second. The frequency log is rebuilt on a schedule.
:::

:::qa
Where does cache key 42 go?
---
Node 2 of 4, because 42 modulo 4 is 2. A replica can serve it and can be behind. 50000 gets of 1000 bytes are 50 MB/s.
:::

:::qa
How do you sell the last unit?
---
A conditional update that changes a row only when stock is at least 1. 200 orders times 3 items is 600 item rows a second. Zero rows means do not sell.
:::

:::qa
How many chunks are in a 50 MB file?
---
7, at 8 MB each, because 48 MB plus a 2 MB tail. Twenty such uploads are 1000 MB/s into object storage, not through the API.
:::

:::qa
What is a lesson assumption?
---
An input you wrote down so someone else can change it and recompute. None of these rates are a company's measured traffic.
:::

:::qa
What does the diagram have to show?
---
Boxes for processes and stores, arrows for requests or messages. The deep dive then names the cache, queue, shard, CDN, or conditional write that fails first.
:::

:::qa
What do you say after the number?
---
The unit, the factors, and the trade-off. A faster read that can be stale, a shard that makes the other query ask every machine, a CDN that makes delete late.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages for the components in these cases.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
