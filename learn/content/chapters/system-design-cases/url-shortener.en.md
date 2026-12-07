---
title: "URL shortener"
slug: url-shortener
section: system-design-cases
description: "Create a short code, redirect with 302, and keep the mapping in a cache and a sharded store."
tags: ["url-shortener","redirect","cache"]
code: none
---

## Why it matters

A long link is awkward in a chat box. The product is small: turn one long URL into a short code, and later send the visitor to that same long URL. The hard part is not the string. The read path is a hundred times busier than the write path in this lesson, so a redirect that always hits the database will fall over while creates still look fine. You design the lookup, the cache, and the shard key before you name a framework.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Functional jobs are the ones you can demo. POST a long URL and receive a code. GET that code and receive a 302 whose Location is the same long URL. A missing code is 404. An expired code is 410. A empty long URL is 400. Non-functional: the redirect is the hot path, creates are the cold path, and a repeated GET must not create a second code. Do not add accounts, analytics, or custom domains until the interviewer asks. Those are new products.

## Estimates

Assume 100 new codes each second and 100 redirects for each new code. The product is 10000 redirects each second. Each stored pair is 500 bytes in this lesson, so a day of creates is 100 times 500 times 86400, which is 4320000000 bytes, about 4.3 GB before indexes. A year is that figure times 365, about 1.6 TB. Length 6 in base 62 holds 56800235584 codes. At 100 creates a second, a year is about 3.15 billion creates, so length 6 covers many years of this lesson. Length 5 holds only 916132832 codes, which this write rate would pass.

| Assumption | Value |
| --- | --- |
| New codes per second | 100 |
| Redirects per new code | 100 |
| Redirects per second | 10000 |
| Bytes per stored pair | 500 |
| Bytes stored per day | 4320000000 |
| Base62 codes of length 6 | 56800235584 |

Do not divide 10000 by 86400 and call it daily users. 10000 is redirects per second. Storage is bytes, not requests. If creates double to 200 a second and the read ratio stays 100, redirects become 20000 and the daily bytes double. Remember the factors.

## High-level design

Two paths. The create path accepts the long URL, mints an id, encodes it, and stores the pair. The open path looks up the code and redirects. A cache sits on the open path because that path is the 10000. The database is the source of truth for both paths.

:::diagram
title: Create stores the pair, open redirects
caption: POST writes the long URL and the short code into the database. GET reads the code from the cache or the database and answers 302. The read path does not mint a new code.
lane: client | POST long URL | API | database
lane: client | GET code | cache or database | 302
:::

## Deep dive

Mint a numeric id that only grows, then encode it in base 62 so the code is short and has no ambiguous lookup. Do not hash the long URL into the code if two people may shorten the same URL and you still want two codes. Shard the table by the short code. A redirect then asks one shard, not every shard. The cache key is the code and the value is the long URL plus the expiry. A hit returns 302 without the database. A miss reads the shard, fills the cache, and returns 302. A 404 is not cached for long, or a newly created code stays invisible. Expiry is a timestamp on the row. When it has passed, the read returns 410 and the cache entry is deleted. The CDN is a poor home for the mapping itself: the object is tiny, and a stale edge copy would send people to the wrong URL after an expiry. Put a CDN in front only if you later serve a preview page, not for the 302 lookup.

## Trade-offs

A cache makes the 10000 cheap and can serve a code you just expired until you delete the key. Encoding a counter makes codes short and guessable. Random codes are harder to guess and waste the key space, so you need a longer string or a collision check. Sharding by code makes one redirect one query and makes 'list every link for this user' a scatter across shards. Skip that list until it is a requirement.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- Create stores a pair. Open returns 302 to the same long URL.
- 100 creates a second and 100 reads each make 10000 redirects a second.
- A day of 500-byte pairs is 4320000000 bytes. Length 6 in base 62 holds 56800235584 codes.
- Cache the code, shard by the code, and treat the database as the source.
- Do not keep the mapping only on a CDN. Expiry would lie.

## Practice

1. What is 100 times 100 in this lesson, and what is the unit?

:::answer
10000 redirects per second. The factors are new codes per second and redirects per new code.
:::

2. Why is the cache key the short code?

:::answer
The hot path is GET by code. A hit must return the long URL without asking every shard.
:::

3. Why is length 5 too small here?

:::answer
62 to the fifth is 916132832 codes. This lesson creates about 3.15 billion codes a year, so length 5 would run out.
:::

## Interview Q&A

:::qa
What are the two paths?
---
Create writes the long URL and the code. Open reads the code and answers 302. Open must not mint a code.
:::

:::qa
Where does a redirect look first?
---
The cache, keyed by the short code. A miss reads the shard that owns that code, then fills the cache.
:::

:::qa
Why shard by the code and not by the user?
---
The hot query is one code. Sharding by user would send every redirect for popular links through one key's shard only if the code lived there, and a code lookup would not know the user.
:::

:::qa
What is 410 for?
---
The code existed and has expired. 404 means it was never stored. The client can tell those apart.
:::

:::qa
Why not hash the long URL as the code?
---
Two creates of the same URL would collide or share one code. A counter plus base 62 gives a new code each time.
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
