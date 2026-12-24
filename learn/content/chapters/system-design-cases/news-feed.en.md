---
title: "News feed"
slug: news-feed
section: system-design-cases
description: "Fan out a normal post. Pull a celebrity who has more followers than the cutoff."
tags: ["news-feed","fanout","cache"]
code: none
---

## Why it matters

Pushing a new post into every follower's timeline list is fast and cheap when an author has 400 followers, but catastrophic when a celebrity has 10 million followers. A single fan-out strategy applied uniformly either melts the write pipeline during celebrity posts or forces every normal user's feed read to scatter-gather across hundreds of authors.

A hybrid feed splits those two paths at a follower-count threshold. Normal authors fan out asynchronously on write so feed reads are a single list fetch, while celebrities above the cutoff write once to their own timeline and are merged in at read time.

## Requirements

Users must be able to publish posts and view a home feed showing recent posts from everyone they follow, ordered newest first. Posts from high-follower celebrities must appear reliably without being copied into ten million individual feed lists at publish time.

Ranking models, ad insertion, and personalized ML scoring are out of scope for this design; chronological ordering by publish time is sufficient.

## Estimates

Assume 100 new posts per second from normal authors who average 400 followers each. Fanning out every post produces 40,000 feed-list writes per second across the cache tier. However, that average hides extreme skew: a single post from a celebrity with 10 million followers would demand 10 million writes—consuming 250 seconds of the entire 40,000 writes/sec budget for one post.

| Assumption | Value |
| --- | --- |
| Posts per second | 100 |
| Average followers | 400 |
| Fanout writes per second | 40000 |
| Celebrity cutoff | 10000 followers |

To protect the write pipeline, we set a celebrity cutoff at 10,000 followers. Authors below 10,000 use fan-out-on-write (accounting for the 40,000 writes/sec estimate); authors at or above 10,000 skip fan-out and are pulled at read time.

## High-level design

When a user publishes a post, the API persists the post body once in the post store. For normal authors below the follower cutoff, a fan-out worker reads the author's follower list from the social graph and appends the post ID to each follower's feed cache.

:::diagram
title: Fanout for most, pull for a celebrity
caption: A normal post is written into each follower's feed cache. A celebrity above the cutoff is not fanned out. The read merges that celebrity in at request time.
lane: post | fanout worker | follower feed cache
lane: read | feed cache | celebrity pull | merge
:::

When a follower opens their feed, the read service fetches their precomputed feed cache list, pulls recent posts from any celebrities they follow, merges both streams by timestamp, and hydrates the post bodies.

## Deep dive

Each user's feed cache is a bounded list (for example, the most recent 500 post IDs) stored in Redis or a similar fast key-value store. Crucially, the worker appends only the `(post_id, timestamp)` reference rather than duplicating the full text, media URLs, or like counts into millions of lists. The canonical post body lives once in the post store, keyed by `post_id`, and is batch-hydrated when rendering a page.

When an author has 10,000 or more followers, the publish path writes the post only to the post store and the author's own outbox timeline. On a feed read, the read service checks which celebrities the viewer follows (usually a small subset), fetches their latest posts from a cached per-celebrity timeline, and performs a k-way merge with the viewer's fanned-out list. Caching that merged response for a few seconds absorbs rapid pull-to-refresh bursts without hiding new posts for long.

Because fan-out workers consume from a message queue, a worker crash mid-batch will trigger a retry. Appending to a follower's feed cache must therefore be idempotent (for example, using a Redis sorted set keyed by `post_id` with timestamp as score) so retrying a batch never inserts duplicate posts. For large normal-tier authors (say 8,000 followers), the worker paginates through follower IDs in chunks so no single queue message times out.

## Trade-offs

Pure fan-out-on-write makes home feed reads a single `O(1)` list fetch, but collapses under celebrity write amplification and wastes work pushing posts to inactive followers who rarely open the app. Pure fan-out-on-read (pull) keeps publishing to a single row write, but forces every feed read to query hundreds of followed timelines and merge them on the fly.

The hybrid cutoff is a practical compromise, though it introduces edge cases around the threshold. An author sitting at 9,500 followers who suddenly goes viral or crosses 10,000 mid-day will continue fanning out until their tier flag updates—or, if promoted abruptly, their older fanned-out posts and newer pulled posts must both be handled cleanly during the transition.

Finally, storing only post IDs in the feed cache keeps memory usage small and ensures edits or deletes reflect immediately on hydration, at the cost of a batch lookup to the post store (or post cache) on every feed render.

## Summary

- Use a hybrid feed: fan out normal posts on write, and pull celebrity posts at read time.
- 100 posts per second times 400 average followers equals 40,000 fan-out writes per second on the normal-user path.
- Set a celebrity cutoff (10,000 followers here) so a single 10-million-follower post never stalls the write queue.
- Store post bodies once keyed by `post_id`, and keep feed caches lightweight with bounded lists of IDs.
- Make feed-cache appends idempotent on `post_id` so partial fan-out retries never create duplicate entries.

## Practice

1. What is 100 posts per second times 400 followers, and which users does it cover?

:::answer
40,000 fan-out writes per second, covering normal authors below the celebrity cutoff rather than viral celebrities.
:::

2. What changes when an author crosses the 10,000-follower cutoff?

:::answer
Their new posts skip the fan-out worker, write only to their own timeline, and are pulled and merged at read time when their followers load the feed.
:::

3. Why does the feed cache store post IDs instead of full post bodies?

:::answer
Storing IDs avoids duplicating large text and media metadata across thousands of follower lists and ensures edits or deletions appear immediately when the feed hydrates from the canonical post store.
:::

## Interview Q&A

:::qa
Why not fan out every post regardless of follower count?
---
A single post from an author with 10 million followers would generate 10 million writes, consuming 250 seconds of a 40,000 writes/sec budget and starving normal users' posts in the queue.
:::

:::qa
Why not pull every followed author at read time instead of fanning out at all?
---
Reads vastly outnumber writes in a social feed. Pulling hundreds of timelines on every app open turns the hottest user-facing path into an expensive scatter-gather query.
:::

:::qa
Where does the canonical post body live, and how is it fetched?
---
Once in the post store (and a post-level cache) keyed by `post_id`. The feed service collects the merged page of IDs and batch-fetches the bodies in one round trip.
:::

:::qa
How does a feed read assemble the final page in a hybrid architecture?
---
It fetches the user's precomputed fan-out list, pulls recent posts from any followed celebrities above the cutoff, merges both by timestamp, and hydrates the top N post IDs.
:::

:::qa
What happens if a fan-out worker crashes halfway through a 5,000-follower list?
---
The message queue retries the job. Because feed-cache writes are idempotent on `post_id` (such as a sorted set), re-processing earlier followers leaves no duplicates.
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
