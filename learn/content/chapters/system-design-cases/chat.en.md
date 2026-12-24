---
title: "Chat"
slug: chat
section: system-design-cases
description: "Accept the message, queue the inbox write, and count unread as latest minus cursor."
tags: ["chat","inbox","cursor"]
code: none
---

## Why it matters

A chat send that waits for the recipient's phone to come online will time out whenever they step into a tunnel or lose signal. Sending a message must finish as soon as the message is durably stored; delivering it to the other person's device is a separate, asynchronous step.

Just as important, unread counts should never require scanning every message in a thread. By tracking a single read cursor per user per conversation, the unread count becomes a simple subtraction between the latest message ID and the last ID the reader has acknowledged. Separating durability, delivery, and read state keeps the write path fast and prevents lost messages when push notifications fail.

## Requirements

Users must be able to send a message into a conversation and immediately receive a canonical message ID back. If the recipient has an active connection, the system delivers the message in real time; if they are offline, the message waits in their inbox until they reconnect.

Each conversation must also display an accurate unread count. A failed mobile push notification must never lose a message, and sending a push must never mark a message as read—only the client advancing its read cursor should clear unread state. Group fan-out to thousands of members and end-to-end encryption key management are out of scope for this baseline design.

## Estimates

Assume 5,000 messages per second with an average body size of 200 bytes, which equals 1,000,000 bytes per second (roughly 1 MB/s) of new message payload. While 1 MB/s is modest for disk throughput, the real challenge is fan-out: each message triggers an inbox update, a live socket push or mobile notification, and potentially a search index write.

| Assumption | Value |
| --- | --- |
| Messages per second | 5000 |
| Bytes per message | 200 |
| Bytes per second | 1000000 |
| Reader cursor | 40 |
| Latest message id | 55 |
| Unread | 15 |

For unread tracking, suppose a reader's cursor is at message ID 40 and the latest message in the thread is ID 55. The unread count is simply 55 minus 40, or 15—one integer per reader per conversation rather than 15 separate unread rows. Note that the 1 MB/s estimate covers message bodies only; metadata, socket frames, and push payloads sit on top of it.

## High-level design

The chat API validates the request, persists the message in the message store, and acknowledges the sender right away. It then publishes an event containing the conversation ID, message ID, and recipient ID onto a queue, which an inbox worker consumes to update the recipient's inbox and trigger a live socket push via a connection registry.

:::diagram
title: Accept, then deliver
caption: The API stores the message and returns. A queue carries the inbox update to the recipient. The socket push is best effort after the row exists.
lane: sender | API | message store
lane: API | queue | inbox | recipient socket
:::

If the recipient is offline or the socket push fails, the message remains safely in both the message store and the inbox so the client can sync it on the next reconnect.

## Deep dive

The message store is the single source of truth, ordering messages inside each conversation by a monotonically increasing message ID (such as a per-conversation sequence or Snowflake-style ID). Storing only the message ID and a short preview—or just the ID if an extra lookup is acceptable—in the recipient's inbox keeps inbox writes small and avoids duplicating full message bodies across every participant.

Unread state relies on a single read cursor per `(user_id, conversation_id)`. When the client opens a thread and renders up to message 55, it sends a cursor update to 55, and the unread count drops to zero. Push notifications act strictly as a wake-up hint: if the push gateway drops a packet or the phone is in airplane mode, the inbox still holds the reference, and the client fetches everything newer than its last synced cursor upon reconnecting.

Because message queues provide at-least-once delivery, inbox workers must be idempotent. Writing the same `(recipient_id, conversation_id, message_id)` twice must either overwrite cleanly or be ignored via a conditional insert so retries never create duplicate entries. Finally, shard the message store by `conversation_id` so an entire thread's history lives on one shard and can be paginated sequentially. A user's list of active conversations (their inbox) is keyed by `user_id`—a separate access pattern that requires its own sharded store.

## Trade-offs

Acknowledging the sender as soon as the message hits durable storage keeps send latency low and predictable, even when the recipient is offline. Waiting for an end-to-end socket acknowledgment from the recipient would tie send latency to mobile network quality and fail whenever the recipient is unreachable.

Storing only the message ID in the recipient's inbox minimizes storage amplification and keeps queue payloads tiny, at the cost of an extra lookup to the message store when rendering conversation previews. Duplicating the full message body into every inbox makes inbox reads single-hop, but multiplies storage and makes edits or deletions harder to propagate.

Using a single integer cursor per conversation instead of per-message read flags reduces storage by orders of magnitude and makes marking a whole thread read an `O(1)` update. The trade-off is that it cannot represent gaps—if a user reads message 55, the system assumes they have seen messages 41 through 54 as well. Similarly, sharding by `conversation_id` optimizes thread history queries while forcing inbox-list queries to live in a separate `user_id`-sharded table that stays eventually consistent via the queue.

## Summary

- Acknowledge the sender once the message is durably written to the message store, not after the recipient's phone receives it.
- 5,000 messages per second at 200 bytes each is 1,000,000 bytes per second of body data, with fan-out driving most of the system load.
- Compute unread counts as `latest_id - cursor` (e.g., 55 minus 40 equals 15) rather than maintaining a row per unread message.
- Treat socket pushes as best-effort hints; the queue and inbox ensure offline clients catch up from their last cursor on reconnect.
- Make inbox writes idempotent on `message_id` so queue retries never duplicate messages.

## Practice

1. What is 5,000 messages per second times 200 bytes, and what does it exclude?

:::answer
1,000,000 bytes per second (about 1 MB/s) of raw message body; it excludes metadata, socket framing, and mobile push fan-out traffic.
:::

2. If a reader's cursor is 40 and the latest message ID is 55, what is the unread count and how is it stored?

:::answer
15. It is computed by subtracting the stored cursor (40) from the latest message ID (55), rather than storing 15 separate unread rows.
:::

3. What guarantees a message is not lost if a live socket push fails?

:::answer
The message row is already persisted in the message store, and the queue updates the recipient's inbox so the client syncs from its cursor on the next reconnect.
:::

## Interview Q&A

:::qa
Why not wait for the recipient's device to acknowledge before returning success to the sender?
---
The recipient's phone may be offline, in a tunnel, or have push disabled. Waiting for delivery would cause sender requests to hang and time out; durable persistence in the message store is the honest acknowledgment.
:::

:::qa
How do you prevent duplicate messages when the queue retries an inbox write?
---
Key the inbox write by `message_id` (or use a unique constraint / conditional insert). A retry sees that the ID is already present and becomes a no-op.
:::

:::qa
Why represent unread state as a single cursor instead of a boolean flag per message?
---
A single integer per user per conversation means marking 50 messages read is one update instead of 50 row writes, and unread count is just `latest_id - cursor`.
:::

:::qa
What role does the queue play if the message is already in the message store?
---
The queue decouples durable message storage from recipient fan-out, carrying the notification to update the recipient's inbox and trigger a best-effort socket push without blocking the sender.
:::

:::qa
Which shard key fits conversation history, and what access pattern does it leave out?
---
Sharding by `conversation_id` keeps all messages of a thread together for fast sequential pagination. A user's inbox list of conversations is keyed by `user_id` and must be maintained in a separate store.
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
