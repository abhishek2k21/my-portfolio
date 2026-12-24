---
title: "Video streaming"
slug: video-streaming
section: system-design-cases
description: "Ten thousand plays at 4 Mbps are 40 Gbps, served from a CDN after transcoding."
tags: ["video","cdn","bitrate"]
code: none
---

## Why it matters

When ten thousand viewers watch the same video simultaneously, they cannot all stream directly from the origin server that received the upload. Video files are large and mostly identical for every viewer, meaning the origin should encode and store the bytes once while a global CDN edge layer replicates and serves them at scale.

Viewers also watch on wildly different connections—from fiber broadband to congested subway cellular links. Streaming a single monolithic MP4 forces slow clients to stall and buffer endlessly; adaptive bitrate streaming lets the player step down quality smoothly without interrupting playback.

## Requirements

Creators must be able to upload a video, which the system processes for playback across varying network conditions. When a viewer's bandwidth drops and the player risks stalling, it must switch down to a lower bitrate smoothly rather than spinning on a buffer wheel.

Comments, like counters, live chat, and personalized recommendation feeds are out of scope so we can focus on ingestion, transcoding, segmentation, adaptive bitrate switching, and global CDN edge delivery.

## Estimates

Assume 10,000 concurrent viewers streaming at a 4 Mbps rendition. That produces `10,000 * 4 Mbps = 40,000 Mbps`, or 40 Gbps of aggregate egress bandwidth. That 40 Gbps belongs on the CDN edge, not the origin: the origin should only handle initial uploads and the first cache-fill request for each segment.

| Assumption | Value |
| --- | --- |
| Concurrent plays | 10000 |
| Bitrate | 4 Mbps |
| Aggregate | 40 Gbps |
| After a stall | 1.5 Mbps |

If network congestion forces half of those viewers to step down from 4 Mbps to 1.5 Mbps, total bandwidth drops accordingly (`5,000 * 4 + 5,000 * 1.5 = 27.5 Gbps`)—recompute whenever the bitrate mix changes. Also keep units distinct: 40 Gbps is bits per second, not bytes per second (which would be 5 GB/s).

## High-level design

Uploaded source videos land directly in object storage, triggering an asynchronous transcoding pipeline. Transcoder workers encode the source into multiple bitrate renditions (such as 4 Mbps and 1.5 Mbps), and a packager slices each rendition into short, fixed-duration segments alongside a playback manifest.

:::diagram
title: Origin once, CDN for every play
caption: Upload lands in object storage. A transcoder writes several bitrates. Players pull segments from the CDN. A stall steps the player down to a lower bitrate.
lane: upload | object storage | transcoder
lane: player | CDN | segments
:::

Viewers fetch the manifest and pull video segments from the nearest CDN edge node; the origin only serves cache misses.

## Deep dive

Keep the original uploaded file in object storage as the durable master copy, and enqueue an encoding job so the upload API returns immediately without waiting for video processing. The transcoding pipeline produces a bitrate ladder—in this design, at least 4 Mbps (HD) and 1.5 Mbps (SD)—and packages each rendition into short segments (typically 2 to 6 seconds each) for HLS or DASH playback. The manifest file lists every available rendition and the URLs or byte ranges of its sequential segments, while workers encode each video in parallel chunks to keep turnaround fast.

On playback, the client downloads the manifest, fetches the first segments at 4 Mbps, and measures download throughput. If bandwidth dips and the player's buffer shrinks, it switches to the 1.5 Mbps rendition at the very next segment boundary, keeping video playing without a stall. Cache every segment aggressively at the CDN edge keyed by `(video_id, rendition, segment_index)`. For on-demand video, segments are immutable and can carry very long edge TTLs; if you later add live streaming, keep the live manifest TTL short (a second or two) so players discover new segments promptly.

Access control must happen before the CDN serves bytes for private or paid videos. Never expose a permanent, unauthenticated public CDN URL for private content—instead, verify user permissions in the API and issue short-lived signed URLs or signed CDN cookies scoped to that video.

## Trade-offs

Encoding more bitrate rungs (e.g., 8 Mbps, 4 Mbps, 1.5 Mbps, 400 kbps) gives players smoother quality transitions on fluctuating networks, at the cost of higher transcoding CPU time and multiplied origin storage. Choosing fewer rungs cuts processing and storage costs, but forces larger, more jarring quality jumps.

Using longer segments (such as 10 seconds instead of 2 seconds) improves compression efficiency and reduces HTTP request overhead at the CDN, while making bitrate adaptation slower to react when a viewer's signal drops suddenly. Shorter segments react faster to stalls, at the cost of more manifest entries and edge requests.

Serving segments directly from the origin is simple to deploy with zero CDN configuration, but collapses quickly under 40 Gbps of egress and exposes viewers to high cross-region latency. Fronting object storage with a CDN solves egress and latency, while requiring signed URLs/cookies and cache invalidation whenever private access is revoked.

## Summary

- 10,000 concurrent streams at 4 Mbps equal 40 Gbps of egress, which must be served by a CDN edge rather than the origin.
- Store the original upload in object storage and transcode it asynchronously into multiple bitrate renditions (such as 4 Mbps and 1.5 Mbps).
- Package each rendition into short segments so players can step down quality at segment boundaries on a stall.
- Cache immutable on-demand segments aggressively at the CDN edge; authorize private videos with short-lived signed URLs or cookies.
- Keep units clear: 40 Gbps is bits per second, and aggregate bandwidth shifts as viewers switch bitrates.

## Practice

1. What is 10,000 concurrent plays times 4 Mbps, and what is the unit?

:::answer
40,000 megabits per second, or 40 gigabits per second (Gbps) of aggregate egress bandwidth.
:::

2. Which tier serves steady-state video playback, and what does the origin handle?

:::answer
The CDN edge serves steady-state segment playback; the origin handles initial uploads, transcoding output storage, and CDN cache misses.
:::

3. How does the player recover when bandwidth drops during a 4 Mbps stream?

:::answer
At the next segment boundary, the player requests the lower-bitrate rendition (1.5 Mbps) listed in the manifest instead of stalling on a buffer.
:::

## Interview Q&A

:::qa
Why shouldn't all 10,000 viewers stream directly from the origin object store?
---
Streaming 40 Gbps of identical segment bytes from one origin saturates egress links and adds cross-region latency. A CDN edge caches each segment once per PoP and serves thousands of viewers locally.
:::

:::qa
What is a video rendition, and why do we create more than one?
---
A rendition is the same video encoded at a specific resolution and bitrate (such as 4 Mbps or 1.5 Mbps). Multiple renditions let players adapt to varying network speeds.
:::

:::qa
Why slice each rendition into short segments instead of serving one giant MP4 file?
---
Segments allow the player to switch seamlessly between bitrates at segment boundaries without re-downloading the entire file from the beginning.
:::

:::qa
How do you protect a private video when using a CDN?
---
Verify authorization in the API first and issue short-lived signed URLs or signed cookies, rather than exposing permanent public CDN URLs that anyone can share.
:::

:::qa
What features are out of scope in this baseline video-streaming case?
---
Comments, view counters, and recommendation feeds. Those are separate metadata/graph services that would obscure the core transcoding and 40 Gbps CDN delivery path.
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
