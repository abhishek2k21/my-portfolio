---
title: "Video streaming"
slug: video-streaming
section: system-design-cases
description: "Ten thousand plays at 4 Mbps are 40 Gbps, served from a CDN after transcoding."
tags: ["video","cdn","bitrate"]
code: none
---

## Why it matters

Ten thousand people watching at once will not all connect to the machine that stored the file. The bytes are huge and mostly the same for every viewer. The origin should do the expensive work once. The edge should repeat it.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Accept an upload. Play it back at a quality the network can hold. If the player stalls, drop the bitrate instead of spinning. Do not design comments or recommendations here.

## Estimates

10000 concurrent plays at 4 megabits per second is 40000 megabits per second, which is 40 gigabits per second. That is the CDN's problem. The origin should see the upload and the first fill of each segment, not 40 Gbps of steady playback. A stall in the lesson steps the player from 4 Mbps to 1.5 Mbps.

| Assumption | Value |
| --- | --- |
| Concurrent plays | 10000 |
| Bitrate | 4 Mbps |
| Aggregate | 40 Gbps |
| After a stall | 1.5 Mbps |

If half the viewers are on the lower rung, the aggregate falls, and you should recompute instead of quoting 40 as fate. 40 is 10000 times 4, with the unit bits per second, not bytes.

## High-level design

The upload goes to object storage. A transcoder writes renditions. A packager cuts segments. Players request segments from a CDN. The origin is a cache fill, not the steady path.

:::diagram
title: Origin once, CDN for every play
caption: Upload lands in object storage. A transcoder writes several bitrates. Players pull segments from the CDN. A stall steps the player down to a lower bitrate.
lane: upload | object storage | transcoder
lane: player | CDN | segments
:::

## Deep dive

Keep the original upload as the source. Transcode it to a small set of bitrates, including 4 and 1.5 Mbps in this lesson, and cut those into short segments. The manifest lists the segments and the bitrates. The player reads the manifest, pulls segments from the CDN, and on a stall picks the lower rung. Cache segments at the edge keyed by rendition and time range. Do not cache the manifest so long that a live stream lies, if you later add live. For this on-demand lesson, a long edge cache is the point. The origin stores the segments and answers a miss. Authorization, if a video is private, has to be checked before the CDN URL is handed out, or the edge will happily serve the bytes to anyone who has the URL.

## Trade-offs

More renditions make stalls smoother and multiply storage and transcode time. A longer segment caches well and makes the player slower to react. Serving from the origin is simple and dies at 40 Gbps. A public CDN URL is fast and leaks a private video.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- 10000 plays at 4 Mbps are 40 Gbps. That traffic belongs on a CDN.
- The origin stores the upload and the segments. It does not carry steady playback.
- Transcode to more than one bitrate. A stall steps from 4 Mbps to 1.5 Mbps.
- Cache segments at the edge. Check permission before you mint a URL for a private video.
- 40 is bits per second times viewers. Recompute if the bitrate mix changes.

## Practice

1. What is 10000 times 4, and what is the unit?

:::answer
40000 megabits per second, which is 40 gigabits per second.
:::

2. Who serves the steady playback?

:::answer
The CDN. The origin is for the upload and for cache misses.
:::

3. What happens on a stall in this lesson?

:::answer
The player steps down from 4 Mbps to 1.5 Mbps.
:::

## Interview Q&A

:::qa
Why not send every play to the origin?
---
40 Gbps of identical bytes would sit on one storage cluster. The edge already exists to repeat cacheable bytes.
:::

:::qa
What is a rendition?
---
The same video encoded at another bitrate. The player chooses. This lesson names 4 and 1.5 Mbps.
:::

:::qa
Why segments?
---
The player can switch bitrate at a segment boundary. One giant file cannot drop quality in the middle without a new download.
:::

:::qa
Where does a private video break a CDN?
---
If the URL is public and long-lived, anyone can fetch the segment. Check permission first, or use a short-lived URL.
:::

:::qa
What did you not design?
---
Recommendations and comments. They are different read paths and would hide the byte problem.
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
