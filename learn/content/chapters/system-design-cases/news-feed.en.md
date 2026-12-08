---
title: "News feed"
slug: news-feed
section: system-design-cases
description: "Fan out a normal post. Pull a celebrity who has more followers than the cutoff."
tags: ["news-feed","fanout","cache"]
code: none
---

## Why it matters

Pushing one post into every follower's list is cheap when someone has 400 followers and disastrous when someone has 10 million. The design has to split those two writes. A single fanout for everyone will either melt the write path or make a celebrity's post late for the people who actually open the app.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Publish a post. Show a follower a feed of recent posts from people they follow, newest first. A celebrity post must still appear. It does not have to be copied into ten million lists at publish time. Do not build ads or ranking in this lesson. Order by time is enough.

## Estimates

100 posts a second times 400 average followers is 40000 feed writes a second, if every post is fanned out. That average hides the celebrity. The cutoff in the lesson is 10000 followers. At or above that, you do not fan out. You record the post on the celebrity and merge it when the follower reads. The 40000 figure is only the normal-user path.

| Assumption | Value |
| --- | --- |
| Posts per second | 100 |
| Average followers | 400 |
| Fanout writes per second | 40000 |
| Celebrity cutoff | 10000 followers |

If one celebrity with 10 million followers posted once, a full fanout would be 10 million writes for one post, which is 250 seconds of the 40000-per-second budget. That is why the cutoff exists. Say the cutoff when you say the 40000.

## High-level design

A post hits an API, then a fanout worker for normal authors, which writes small entries into each follower's feed cache. Reads hit that cache. Celebrity posts skip the worker and are merged at read time.

:::diagram
title: Fanout for most, pull for a celebrity
caption: A normal post is written into each follower's feed cache. A celebrity above the cutoff is not fanned out. The read merges that celebrity in at request time.
lane: post | fanout worker | follower feed cache
lane: read | feed cache | celebrity pull | merge
:::

## Deep dive

The feed cache is a list per user, capped, for example the last few hundred post ids. The worker appends an id. It does not copy the whole post body into a million places. The body lives once, keyed by post id. A celebrity is any author at or above 10000 followers. Their post is stored on their own timeline. When a follower reads, you take their fanout list and the recent posts of celebrities they follow, merge by time, and return a page. Cache that merged page briefly if the same user refreshes, and do not cache it so long that a new post is invisible. The follower graph read has to be fast enough for the worker. If the graph is huge, the worker pages through follower ids. A failed fanout retries from the queue. Appending the same post id twice must leave one entry.

## Trade-offs

Fanout makes the read a single list and makes the write huge for a celebrity. Pull makes the write one row and makes every read assemble the feed. The cutoff is the compromise, and it is wrong for someone who sits just below 10000 and suddenly goes viral. You will move them across the line late. Say that.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- Normal posts fan out. Celebrity posts are pulled at read time.
- 100 posts a second times 400 followers is 40000 fanout writes a second.
- The lesson cutoff is 10000 followers. Above that, do not copy the post into every feed.
- Store post bodies once. Feed lists hold ids.
- A retry must not insert the same post id twice.

## Practice

1. What is 100 times 400?

:::answer
40000 fanout writes per second, for the average follower count, not for a celebrity.
:::

2. What happens at 10000 followers?

:::answer
The author crosses the cutoff. New posts are stored on their timeline and merged when a follower reads.
:::

3. What does the feed cache store?

:::answer
Post ids for that user, not a full copy of every body.
:::

## Interview Q&A

:::qa
Why not fan out everyone?
---
One celebrity post would be millions of writes. The 40000-per-second budget is for the average of 400, not for that spike.
:::

:::qa
Why not pull everyone?
---
Every feed read would query every follow. That read is the path users hit all day. Fanout pays at write time so the common read is one list.
:::

:::qa
Where does the post body live?
---
Once, under the post id. Lists point at it. Copying the body into every feed multiplies storage by the follower count.
:::

:::qa
How does a read build the page?
---
The user's fanout list plus recent posts from celebrities they follow, merged by time. Recompute it if the lesson assumption changes.
:::

:::qa
What if fanout crashes halfway?
---
The queue retries. The append of a post id is idempotent, so the follower does not see two copies.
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
