---
title: "Ride hailing"
slug: ride-hailing
section: system-design-cases
description: "Drivers report location on a grid. A match reads nearby cells, then one conditional assign."
tags: ["ride-hailing","geo","match"]
code: none
---

## Why it matters

Finding a nearby driver by scanning every driver on every request will not survive the location firehose. Drivers move. The index has to answer 'who is in this area' without reading the whole table. Assigning the driver is a second problem: two riders must not be told they have the same car.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Take a location update from a driver. Take a ride request from a rider. Offer the ride to a nearby driver and assign at most one. A second accept for the same ride fails. Do not plan pricing or maps rendering here.

## Estimates

10000 drivers reporting every 5 seconds is 10000 divided by 5, which is 2000 location writes a second. That stream is the write load. Match reads are rarer and must stay inside a few cells, or each ride request becomes a scan of 10000 rows.

| Assumption | Value |
| --- | --- |
| Drivers | 10000 |
| Update interval | 5 seconds |
| Location writes per second | 2000 |
| Match | rider cell plus neighbor cells |

If the interval drops to 1 second, writes become 10000 a second. The cell index has to absorb that before you talk about a fancier ranker.

## High-level design

A location writer updates the driver's current cell. A match service reads the rider's cell and the neighbor cells, picks a candidate, and tries one conditional assign. The assign is the source of truth for who got the ride.

:::diagram
title: Locations in, one assignment out
caption: Drivers write a cell id often. A ride request reads that cell and its neighbors, then one conditional update assigns a single driver.
lane: driver | location writer | cell index
lane: rider | match | cell index | conditional assign
:::

## Deep dive

Store the latest point and a cell id, such as a geohash prefix, not a history of every point, unless you have a requirement to replay trips. The match reads one cell plus the adjacent cells so a driver just across the border is visible. Rank inside that small set by distance. Then update the ride row with a condition: only if it is still unassigned. Zero rows updated means someone else won, and you try the next candidate or tell the rider to wait. Do not hold a lock across the push to the driver's phone. The phone can be slow. The row assignment is the commit. A queue can carry the offer, and the offer handler must use that same conditional update. Two workers offering the same ride then cannot both succeed.

## Trade-offs

A finer cell makes the candidate set small and makes you read more neighbor cells so you do not miss a driver on the edge. A coarser cell is one read and a bigger sort. Updating location every second is fresher and five times the write rate of this lesson. Skipping the conditional update is simpler and double-assigns the car.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- 10000 drivers every 5 seconds are 2000 location writes a second.
- Index drivers by cell. A match reads the rider cell and its neighbors.
- Do not scan every driver for every ride request.
- Assign with a conditional update so only one rider wins the car.
- Do not hold that decision open while the driver's phone is slow.

## Practice

1. What is 10000 divided by 5?

:::answer
2000 location writes per second.
:::

2. Which drivers does a match read?

:::answer
Those in the rider's cell and the adjacent cells, not the full table of 10000.
:::

3. What does zero rows updated mean?

:::answer
The ride was already assigned. This candidate did not get it.
:::

## Interview Q&A

:::qa
Why a cell index?
---
Because 2000 writes a second is tolerable, and a match must not become a scan of every driver.
:::

:::qa
Why neighbor cells?
---
A driver standing on the other side of a cell border is close. Reading only the exact cell hides them.
:::

:::qa
Why a conditional update?
---
Two matchers can pick the same driver or the same ride. The database lets one update win. Recompute it if the lesson assumption changes.
:::

:::qa
What do you store for location?
---
The latest point and the cell. A full trail is a different requirement. Recompute it if the lesson assumption changes.
:::

:::qa
What is not in this case?
---
Pricing and map tiles. Adding them hides the match and the assign, which are the design. Recompute it if the lesson assumption changes.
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
