---
title: "Chat"
slug: chat
section: system-design-cases
description: "Accept the message, queue the inbox write, and count unread as latest minus cursor."
tags: ["chat","inbox","cursor"]
code: none
---

## Why it matters

A chat send that waits for the other person's phone to be online will time out whenever they are in a tunnel. The send must finish when the message is durable. Delivery is a second step. Unread is not a scan of every message. It is the gap between the latest id and the id the reader has already seen.

Every number below is a lesson assumption. It is not measured traffic from a company. Write the unit beside the number. If a listener changes one input, multiply again before you defend the old total. A box in the diagram is a process or a store. An arrow is a request or a message. The deep dive names the component that fails first: the cache key, the shard key, the queue, the CDN, or the conditional write. The trade-off names what got worse. A design that only lists boxes is unfinished.

## Requirements

Send a message into a conversation and get an id back. Deliver it to the other participant when they are connected, and keep it for when they are not. Show an unread count. Do not lose the message if the push fails. Do not mark it read because you sent a push. Read is a cursor the client advances.

## Estimates

5000 messages a second at 200 bytes is 1000000 bytes a second, about 1 MB/s of new message body. That is a modest disk rate and a serious fanout problem if every message also becomes a push, an unread update, and a search index write. Unread in the lesson is 55 minus 40, which is 15. The cursor is one number per reader per conversation, not a row per unread message.

| Assumption | Value |
| --- | --- |
| Messages per second | 5000 |
| Bytes per message | 200 |
| Bytes per second | 1000000 |
| Reader cursor | 40 |
| Latest message id | 55 |
| Unread | 15 |

Do not store 15 rows to represent an unread count of 15. Store the cursor. The bytes per second are body bytes, not the push traffic, which you add only if the interviewer asks for mobile fanout.

## High-level design

The API writes the message and acknowledges the sender. A queue carries 'conversation, message id, recipient' to an inbox worker. A connection registry pushes to a live socket. The inbox remains if nobody is connected.

:::diagram
title: Accept, then deliver
caption: The API stores the message and returns. A queue carries the inbox update to the recipient. The socket push is best effort after the row exists.
lane: sender | API | message store
lane: API | queue | inbox | recipient socket
:::

## Deep dive

The message row is the source of truth, ordered by an id that only grows inside that conversation. The recipient inbox stores that id, not a second copy of the body, if you can bear a lookup. The unread count is latest id minus cursor. When the reader opens the thread, the client sends the new cursor and the count drops. A push is a hint. If the socket is down, the queue still updates the inbox, and the next connect reads from the cursor forward. Do not use the push service as the only store. A retry of the queue message must be safe: writing the same message id into the inbox twice does not create two messages. Shard conversations by conversation id so one thread's history is one shard. A user's inbox list is a different key. Say which query you optimized.

## Trade-offs

Acknowledging at the store makes send fast and means the other person may not see it yet. Acknowledging at the socket makes the sender wait and fails in a tunnel. Copying the body into every inbox makes reads cheap and storage larger. Storing only the id makes storage small and adds a lookup.

Walk the case out loud in the same order every time, because a listener who is lost cannot check your arithmetic. Start with the jobs a person can finish, including the failure they must not see, such as a double charge, a missing redirect, or a sold unit you do not have. Then write the assumptions in a column with units. Multiply once. Read the product back with the unit still attached. A rate per second is not a count of users, and a byte total is not a request rate. If the listener changes one factor, cross out the old product and compute the new one before you defend a machine count. The picture comes next. Name every box as a process or a store, and every arrow as a request or a message. If you cannot say what the arrow carries, delete it. The deep dive is one component, not a tour of every box. Pick the one that breaks first under the estimate you just did: the cache key, the shard key, the queue retry, the conditional row update, or the CDN in front of large bytes. Say how a retry behaves. A second delivery of the same id should not do the work twice. Say what is stale on purpose. A replica, a feed cache, and an edge copy can all be behind the source, and that is acceptable only when you named it. Close with the loss. Every design above makes something worse: a faster read that can be old, a shard that forces another query to ask every machine, a direct upload that means the API never saw the bytes, a shared limiter that adds a hop to every call. If you stop at the boxes, you have not finished. None of the rates in these lessons are a measurement of a live company. They exist so you can recompute. When you are unsure which box is the deep dive, follow the biggest number. If the number is redirects, talk about the cache key and the shard. If the number is bytes on the wire, talk about the CDN or object storage and keep the API off that path. If the number is a single hot row, talk about the conditional update and do not hide it inside an average. If the number is a retry, talk about the id that makes the second attempt boring. Draw that path and stop adding boxes. Say the failure the person must not see, then the component that prevents it, then the number that justified that component.

## Summary

- Send finishes when the message row exists, not when the phone is online.
- 5000 messages at 200 bytes are 1000000 bytes each second.
- Unread is 55 minus 40, which is 15. Store the cursor, not 15 rows.
- A queue updates the inbox. A socket push is a hint on top.
- The same message id written twice must not become two messages.

## Practice

1. What is 5000 times 200?

:::answer
1000000 bytes per second of message body in this lesson.
:::

2. What is unread when the cursor is 40 and the latest id is 55?

:::answer
15. It is a subtraction, not a count of stored unread rows.
:::

3. What is the source of truth?

:::answer
The message row. The push can fail. The inbox and the next connect still read from the cursor.
:::

## Interview Q&A

:::qa
Why not wait for the recipient?
---
Their phone may be offline. The sender's request would sit until a timeout. Durability is the ack you can honestly give.
:::

:::qa
How do you avoid double delivery from a queue retry?
---
The inbox write is keyed by message id. The second write finds the id and does nothing new.
:::

:::qa
Why is the cursor one number?
---
The reader has seen everything up to that id. Unread is the gap to the latest id. You do not need a flag on every row.
:::

:::qa
What does the queue carry?
---
The fact that a recipient should learn about a message id. It does not replace the message store.
:::

:::qa
Which shard key fits the history read?
---
Conversation id. One thread stays together. The inbox list of a user is a second access path, and you should say so.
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
