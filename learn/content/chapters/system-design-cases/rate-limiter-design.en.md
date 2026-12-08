---
title: "Rate limiter"
slug: rate-limiter-design
section: system-design-cases
description: "One atomic check in a shared store. Ten million keys at 64 bytes are 640000000 bytes."
tags: ["rate-limiter","redis","token"]
code: none
---

## Why it matters

A limit that lives in one API process is a lie as soon as you run two processes. Each process counts only what it sees, so a client can send the full budget to every machine. The limiter has to be one decision for one key, shared by every server. The decision also has to be atomic. Two requests that both read 'one token left' will both spend it if the read and the write are separate.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Allow a call when the user still has budget. Reject with 429 when they do not. Tell the client the limit, not a 500. Apply the same count no matter which API server received the call. Do not build a dashboard in this case. The job is the allow or reject on the request path.

## Estimates

Ten million users who might call, 64 bytes of state each: the key, the tokens left, and the last refill time. That is 640000000 bytes, about 640 MB, before overhead. The bucket in the lesson holds 10 tokens and refills 1 token each second. A user who sits at 0 for 3 seconds has 3 tokens again, and never more than 10. Memory is the estimate that decides whether this state fits on one shared store.

| Assumption | Value |
| --- | --- |
| Keys | 10000000 |
| Bytes per key | 64 |
| State bytes | 640000000 |
| Bucket size | 10 tokens |
| Refill | 1 token each second |

Do not multiply 10 million by the request rate and call it memory. Memory is keys times bytes. The request rate tells you how many atomic updates the store must finish, which is a separate line if the interviewer asks.

## High-level design

The API server is stateless. It sends the user id to a shared token store and waits for allow or reject. The store owns the counters. A rejected call becomes HTTP 429.

:::diagram
title: Every API server asks one limiter
caption: The API servers do not keep their own counters. Each request asks the shared store to spend one token for that user. An empty bucket returns 429.
lane: API server | user key | shared token store
lane: empty bucket | 429 | client
:::

## Deep dive

Keep the token count and the timestamp in one value for that user. The update must read them, add the refill for the elapsed time, cap at 10, and subtract one if a token remains. Do that as one operation in the store, not as a get from the API server followed by a set. Two servers doing get-then-set will both see the last token. A script or a single atomic command closes that race. If the store is down, decide in the requirements whether you fail open (allow the call) or fail closed (429). This lesson fails closed, because the point of the limiter is to protect the service. A local fallback counter is a different product and will drift across servers.

## Trade-offs

One shared store makes the count true and adds a network hop to every request. Fail closed protects the service and rejects everyone when the store is sick. Fail open stays up and lets a burst through. A coarser key, such as one bucket per IP, saves memory and punishes every user behind that address.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- A per-process counter is not a limit once two API servers run.
- Ten million keys at 64 bytes are 640000000 bytes of lesson state.
- The bucket holds 10 and refills 1 token each second, never past 10.
- Spend the token in one atomic update so two callers cannot take the last one.
- This lesson fails closed with 429 when the store cannot answer.

## Practice

1. How many bytes do 10000000 keys of 64 bytes use?

:::answer
640000000 bytes, before store overhead.
:::

2. Why is get-then-set wrong?

:::answer
Two servers can both read one remaining token and both write zero. The user spent two calls for one token.
:::

3. What does this lesson do when the store is down?

:::answer
Fail closed. The API returns 429 rather than skipping the limit.
:::

## Interview Q&A

:::qa
Why not keep the counter in the API process?
---
A second process has its own memory. The client gets a fresh budget on each machine. Recompute it if the lesson assumption changes.
:::

:::qa
What has to be atomic?
---
Refill plus spend. If those are two calls, two requests can both pass the last token. Recompute it if the lesson assumption changes.
:::

:::qa
What is in the 64 bytes?
---
The key, the tokens left, and the time of the last refill. The lesson uses that size. A real encoding may differ. Say the size you assumed.
:::

:::qa
Why cap the refill at 10?
---
Idle time must not bank an infinite burst. Three quiet seconds add 3 tokens. Thirty quiet seconds still stop at 10.
:::

:::qa
When would you fail open?
---
When refusing every user is worse than a short unlimited window. This lesson chooses the other side, and you should say so.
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
