---
title: "Chat"
slug: chat
section: system-design
description: "Real-time chat architecture: WebSocket gateways, fanout-on-write vs fanout-on-read, message ordering, and offline sync."
tags: ["chat","fanout","pull"]
code: none
---

## Why it matters

In a real-time chat system, every message must reach online users within milliseconds while remaining durably stored for offline users. Two very different scales coexist: a 1:1 or 8-member family group, and a 50,000-member announcement channel. Using the same fanout strategy for both either causes write storms in huge rooms or slows down reads in small chats. In production, stateful WebSocket gateways, Redis Pub/Sub, and partitioned message storage solve this together.

## Definition

A real-time chat architecture combines persistent bidirectional connections (WebSockets) with durable, partitioned message storage so messages stay ordered, delivered, and recoverable offline.

Fanout-on-write (push) writes a copy to every member's inbox as soon as a message arrives: 8 writes for an 8-member group, yielding instant `O(1)` inbox reads. Fanout-on-read (pull) writes the message once to the channel log, and active readers pull messages newer than their `last_seen_msg_id`.

For message ordering, each channel uses server-generated monotonic IDs (Snowflake or timestamp + sequence) rather than skewed client clocks. Presence and gateway routing live in Redis so the Chat Service knows which WebSocket gateway pod holds Recipient B's socket.

The requirement is clear: deliver live messages in < 100 ms, support offline push + sync, and prevent large rooms from causing write amplification storms.

## Example

Brute means the first naive approach. In a brute design, every client polls `GET /messages?since=...` every 2 seconds over HTTP. At 1 million concurrent users, that generates 500,000 req/s of mostly empty responses and adds up to 2 seconds of delivery lag.

Better means an improved step that still leaves a flaw. In a better design, WebSockets replace polling, yet every chat—whether 2 users or 50,000 users—uses fanout-on-write. One message in a 50,000-member room triggers 50,000 DB writes and 50,000 push events, saturating brokers and storage.

Optimal means hybrid fanout + stateful WebSocket gateways + Redis Pub/Sub: fanout-on-write for small groups (`<= 500` members), fanout-on-read (`1` write + pull/broadcast) for large channels (`> 500` members), and FCM/APNs push for offline users. The diagram below shows the live delivery path.

:::diagram
title: WebSocket gateway routes live chat via PubSub
caption: Sender pushes a message over WebSocket to Chat Service, which persists it to the Message Store and publishes to Redis Pub/Sub for the recipient's gateway.
lane: Sender Client | WebSocket Gateway A | Chat Service | Message Store + Redis | WebSocket Gateway B
:::

Below is a realistic WebSocket JSON message envelope and ACK contract:

```json
{
  "type": "chat.message",
  "channelId": "grp_8841",
  "clientMsgId": "cmsg_991a",
  "serverMsgId": "728491029384192",
  "senderId": "usr_12",
  "body": "Standup starts in 5 mins",
  "sentAt": "2026-01-15T10:05:00Z"
}
```

A Cassandra/ScyllaDB-style partitioned schema stores channel history ordered by `message_id`:

```sql illustrative
CREATE TABLE channel_messages (
  channel_id TEXT,
  message_id BIGINT,
  sender_id TEXT,
  body TEXT,
  created_at TIMESTAMP,
  PRIMARY KEY (channel_id, message_id)
) WITH CLUSTERING ORDER BY (message_id DESC);
```

Now check the capacity, gateway sizing, and fanout math for 10M DAU and 1M concurrent WebSocket connections:

| Metric | Assumption | Result |
| --- | --- | --- |
| WebSocket gateway fleet | 1M concurrent conns, 50,000 conns/pod | 20 gateway pods (+ 25% headroom = 25 pods) |
| Gateway connection RAM | ~30 KB per open TLS + WS socket | ~1.5 GB RAM per pod (50k conns) |
| Small group (8 members) | Fanout-on-write (8 inbox writes) | 8 writes/msg; instant `O(1)` inbox read |
| Large room (50,000 members) | Fanout-on-write vs fanout-on-read | 50,000 writes/msg vs 1 write/msg (50,000x less write load) |
| End-to-end live delivery p99 | WS 10 ms + DB 8 ms + Redis Pub/Sub 4 ms | ~22 ms intra-region delivery |

The trade-off has two sides. Fanout-on-write makes small-group inbox reads instant (`O(1)`), but explodes write amplification in large rooms. Fanout-on-read keeps large-room writes at `1` per message, at the cost of pulling `since_id` across active large rooms when a user opens the app. A hybrid threshold (`<= 500` push, `> 500` pull) handles both cleanly.

## Dry run

User A sends a message in an 8-member group `grp_8841`. The frame travels over User A's open WebSocket to Gateway A. Chat Service assigns `serverMsgId: 728491029384192`, writes `(grp_8841, 728491029384192)` to `channel_messages`, and ACKs User A with `clientMsgId` to prevent duplicate retries.

Next, Chat Service checks Redis presence for the 7 other members of `grp_8841`: 5 are online (connected to Gateways B and C) and 2 are offline. For the 5 online members, it publishes to Redis Pub/Sub and their gateways push the frame in ~22 ms. For the 2 offline members, it enqueues FCM/APNs push notifications; when they reopen the app later, they sync `message_id > last_seen_id`.

## Common mistakes

- Using fanout-on-write for all room sizes; a single message in a 50,000-member room generates 50,000 writes and chokes queues and databases.
- Relying on client device timestamps for message ordering; skewed phone clocks scramble chat history.
- Omitting a `clientMsgId` idempotency key, causing retries on flaky mobile networks to display the same message multiple times.
- Treating WebSocket gateways like stateless REST servers; WebSockets hold stateful TCP connections, so user-to-gateway mappings must be tracked in Redis.

## Summary

- **WebSockets over polling.** At 1M concurrent users, HTTP polling wastes 500k req/s; stateful WebSocket gateways deliver live messages in ~22 ms.
- **Hybrid fanout.** Use fanout-on-write for small groups (8 writes) and fanout-on-read for large channels (1 write + pull) to avoid write storms.
- **Server-side ordering.** Monotonic server-generated IDs (Snowflake) per channel guarantee consistent message ordering across all clients.
- **Idempotent retries.** `clientMsgId` deduplication prevents duplicate messages during flaky 4G/5G reconnects.
- **Offline sync.** Offline users receive push notifications and catch up on reconnect via `message_id > last_seen_id`.

The next chapter covers CI/CD rollouts (blue-green, canary, and rolling deployments) for shipping code without downtime.

## Practice

1. For 1 million concurrent WebSocket connections, if each gateway pod handles 50,000 connections at ~30 KB RAM per connection, how many pods and how much socket RAM per pod are needed?

:::answer
`1,000,000 / 50,000 = 20` gateway pods minimum (25 pods with 25% headroom). Each pod uses `50,000 * 30 KB = 1.5 GB` of RAM just for open socket buffers.
:::

2. Why use fanout-on-read instead of fanout-on-write in a 50,000-member announcement channel?

:::answer
Fanout-on-write would generate 50,000 inbox writes and 50,000 fanout events per message (severe write amplification). Fanout-on-read writes once to the channel log and lets active readers pull on open/scroll.
:::

3. Why does a chat message payload carry both `clientMsgId` and `serverMsgId`?

:::answer
`clientMsgId` is the idempotency key so retries after a network drop do not create duplicate messages. `serverMsgId` is the server-assigned monotonic sequence that gives all participants a consistent message order.
:::

4. How is a message delivered if the recipient is offline when it is sent?

:::answer
The message is persisted durably in `channel_messages`, and an FCM/APNs push notification is sent to the offline recipient. When the recipient comes back online, the client queries `message_id > last_seen_id` to sync missed messages.
:::

## Interview Q&A

:::qa
What happens to 50,000 connected users if a WebSocket gateway pod crashes?
---
All 50,000 TCP connections drop. Clients reconnect using exponential backoff with jitter (preventing a reconnect storm), the load balancer spreads them across healthy gateway pods, and each client syncs missed messages using its `last_seen_id`.
:::

:::qa
How do you guarantee message ordering between User A and User B despite differing network latencies?
---
All writes for a channel route through a partitioned sequence generator (or Chat Service sharded by `channelId`) that assigns a monotonic `serverMsgId` on arrival. Clients render messages sorted by `serverMsgId`.
:::

:::qa
How do you scale "Online / Last Seen" presence for 1M concurrent users?
---
Clients send lightweight heartbeats every 30 seconds that refresh a Redis key with a short TTL (e.g., 60s). If heartbeats stop, the key expires automatically. Presence changes are only pushed to active chat contacts, not broadcast globally.
:::

:::qa
How do you implement `clientMsgId` deduplication in a group chat?
---
Chat Service checks Redis with `SET dedup:{senderId}:{clientMsgId} <serverMsgId> NX EX 300` (or a DB unique constraint). If a client retries the same `clientMsgId`, the service returns the original `serverMsgId` ACK without re-inserting.
:::

:::qa
How do you scale read receipts ("Seen by 5") in group chats without write explosion?
---
Instead of writing a read-receipt row per message per user, each user updates a single `last_read_msg_id` watermark per `(channel_id, user_id)`. Reading 100 unread messages results in 1 watermark update instead of 100 writes.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis docs behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
