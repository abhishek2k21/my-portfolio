---
title: "Chat"
slug: chat
section: system-design
description: "Real-time chat architecture: WebSocket gateways, fanout-on-write vs fanout-on-read, message ordering, aur offline push."
tags: ["chat","fanout","pull"]
code: none
---

## Why it matters

Real-time chat mein har message milliseconds mein online users tak pahunchna chahiye aur offline users ke liye safely store rehna chahiye. Yahan do alag scales ek saath chalte hain: 1:1 ya 8-member family group, aur 50,000-member public announcement channel. Agar aap har group par ek hi fanout strategy lagayein, toh ya toh 50,000-member room par write storm aayega ya chhote chats par read slow hogi. Production mein WebSocket gateways, Redis Pub/Sub, aur partitioned message storage mil kar isse solve karte hain.

## Definition

Real-time chat system persistent bidirectional connections (WebSockets) aur durable message storage ko jodta hai taaki messages ordered, delivered, aur offline-resilient rahein.

Fanout-on-write (push) ka matlab ek message aate hi har member ke inbox mein copy likhna: 8-member group mein 8 writes, par inbox read ekdum tez (`O(1)`). Fanout-on-read (pull) ka matlab message ko ek hi baar channel log mein likhna, aur active readers `last_seen_msg_id` ke baad ke messages pull karte hain.

Message ordering ke liye har channel ke andar monotonic sequence ID (Snowflake / server timestamp + sequence) use hota hai, kyunki client clocks skewed ho sakti hain. Presence (online/offline) aur active gateway routing Redis mein store hoti hai taaki Chat Service jaan sake ki Recipient B kis WebSocket gateway pod par connected hai.

Requirement yeh hai: online users ko < 100 ms mein message deliver ho, offline users ko push notification + sync mile, aur bade channels write amplification se crash na hon.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein har client har 2 seconds par HTTP polling (`GET /messages?since=...`) karta hai. 1 million concurrent users par yeh 500,000 req/s ki bekaar polling banata hai, jisme 99% responses khaali hoti hain aur message delivery 2 seconds tak delay hoti hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein WebSockets lag jaate hain, lekin har chat—chahe 2 logon ki ho ya 50,000 logon ki—fanout-on-write use karti hai. Ek message 50,000-member channel mein aate hi 50,000 DB writes aur 50,000 push events trigger hote hain, jisse message broker aur DB lag kar jaate hain.

Optimal ka matlab hybrid fanout + stateful WebSocket gateways + Redis Pub/Sub hai: chhote groups (<= 500 members) par fanout-on-write, bade channels (> 500 members) par fanout-on-read (1 write + pull/broadcast), aur offline users ke liye APNs/FCM push. Neeche diya gaya diagram message delivery path dikhata hai.

:::diagram
title: WebSocket gateway routes live chat via PubSub
caption: Sender pushes a message over WebSocket to Chat Service, which persists it to the Message Store and publishes to Redis Pub/Sub for the recipient's gateway.
lane: Sender Client | WebSocket Gateway A | Chat Service | Message Store + Redis | WebSocket Gateway B
:::

Neeche ek realistic WebSocket JSON message envelope aur ACK contract hai:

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

Aur message history store karne ke liye Cassandra/ScyllaDB-style partitioned table schema aise dikhta hai:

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

Ab capacity, gateway sizing, aur fanout math dekho 10M DAU aur 1M concurrent WebSocket connections par:

| Metric | Assumption | Result |
| --- | --- | --- |
| WebSocket gateway fleet | 1M concurrent conns, 50,000 conns/pod | 20 gateway pods (+ 25% headroom = 25 pods) |
| Gateway connection RAM | ~30 KB per open TLS + WS socket | ~1.5 GB RAM per pod (50k conns) |
| Small group (8 members) | Fanout-on-write (8 inbox writes) | 8 writes/msg; instant `O(1)` inbox read |
| Large room (50,000 members) | Fanout-on-write vs fanout-on-read | 50,000 writes/msg vs 1 write/msg (50,000x less write load) |
| End-to-end live delivery p99 | WS 10 ms + DB 8 ms + Redis Pub/Sub 4 ms | ~22 ms intra-region delivery |

Trade-off yeh hai: fanout-on-write chhote groups mein inbox reads ko instant (`O(1)`) banata hai, lekin bade rooms mein write amplification explode kar deta hai. Fanout-on-read bade rooms ko 1 write par rakhta hai, par user jab app kholta hai toh use har active large room se `since_id` pull karna padta hai. Hybrid threshold (jaise `<= 500` members push, `> 500` pull) dono workloads ko cleanly handle karta hai.

## Dry run

User A ek 8-member group `grp_8841` mein message bhejta hai. Frame User A ke open WebSocket se Gateway A par pahunchta hai. Chat Service `serverMsgId: 728491029384192` assign karti hai, `channel_messages` table mein `(grp_8841, 728491029384192)` write karti hai, aur `clientMsgId` ke saath User A ko ACK bhejti hai (duplicate retry rokne ke liye).

Phir Chat Service Redis mein `grp_8841` ke 7 baaki members ki presence check karti hai: 5 online hain (Gateway B aur C par connected), aur 2 offline hain. Online 5 members ke liye Redis Pub/Sub par event publish hota hai aur unke gateways ~22 ms mein frame push kar dete hain. Offline 2 members ke liye notification queue se FCM/APNs push bheja jaata hai; jab woh baad mein app kholte hain, toh `message_id > last_seen_id` sync karke missed messages le lete hain.

## Common mistakes

- Har room size ke liye fanout-on-write lagana; ek 50,000-member room mein har message 50,000 writes karke DB aur queues choke kar dega.
- Message ordering ke liye client device timestamp par bharosa karna; skewed phone clocks chat history ko ulta-pulta kar deti hain.
- `clientMsgId` idempotency key na rakhna, jisse weak mobile network par retry karne se chat mein wahi message 2–3 baar dikhta hai.
- WebSocket connections ko stateless REST servers ki tarah treat karna; WebSocket stateful TCP socket hai, isliye gateway-to-user mapping Redis mein track karni padti hai.

## Summary

- **WebSockets over polling.** 1M concurrent users par HTTP polling 500k wasted req/s banati hai; stateful WebSocket gateways ~22 ms mein push delivery dete hain.
- **Hybrid fanout.** Chhote groups (8 members) mein fanout-on-write (8 writes) use karo; bade rooms (50,000 members) mein fanout-on-read (1 write + pull) use karo.
- **Server-side ordering.** Har channel mein server-generated monotonic IDs (Snowflake) se strict message order maintain hota hai.
- **Idempotent retries.** `clientMsgId` dedup ensure karta hai ki flaky 4G/5G reconnects par duplicate messages na chhapein.
- **Offline sync.** Offline users ko push notification milta hai aur reconnect par `message_id > last_seen_id` query se gap sync hota hai.

Agla chapter CI/CD rollouts (blue-green, canary, aur rolling deployments) se bina downtime code ship karna dikhata hai.

## Practice

1. 1 million concurrent WebSocket connections ke liye agar ek gateway pod 50,000 connections aur ~30 KB per connection RAM handle kare, toh kitne pods aur kitni RAM per pod chahiye?

:::answer
`1,000,000 / 50,000 = 20` gateway pods minimum (plus 25% headroom ke liye 25 pods). Har pod par `50,000 * 30 KB = 1.5 GB` RAM sirf open socket buffers ke liye lagegi.
:::

2. 50,000-member announcement channel mein fanout-on-write ki jagah fanout-on-read kyun use karte hain?

:::answer
Fanout-on-write mein har ek message par 50,000 inbox writes aur 50,000 notifications generate honge (severe write amplification). Fanout-on-read sirf 1 baar channel log mein likhta hai aur active users scroll/open par pull karte hain.
:::

3. Chat message payload mein `clientMsgId` aur `serverMsgId` dono kyun hote hain?

:::answer
`clientMsgId` idempotency key hai: agar client network drop par wahi message retry kare toh server duplicate insert rok deta hai. `serverMsgId` monotonic sequence hai jo sabhi users ko ek consistent message order dikhata hai.
:::

4. Agar ek user message bhejte waqt Recipient offline ho, toh message delivery kaise hoti hai?

:::answer
Message pehle durable `channel_messages` store mein persist hota hai, phir offline recipient ke liye FCM/APNs push notification trigger hoti hai. Jab recipient wapas online aata hai, client apna `last_seen_id` bhej kar missed messages sync karta hai.
:::

## Interview Q&A

:::qa
WebSocket gateway pod crash hone par 50,000 connected users ka kya hota hai?
---
Un 50,000 clients ka TCP connection drop hota hai. Clients exponential backoff + jitter ke saath reconnect karte hain (taaki thundering herd na ho), load balancer unhe healthy gateway pods par distribute karta hai, aur client `last_seen_id` bhej kar gap sync kar leta hai.
:::

:::qa
User A aur User B ke messages ka order kaise guarantee karte ho jab network latency alag ho?
---
Channel ki saari writes ek single partition/sequence generator (jaise channel ID par sharded Chat Service + Snowflake ID) se guzarti hain. Server arrival order par monotonic `serverMsgId` assign karta hai, aur clients isi ID ke hisaab se render karte hain.
:::

:::qa
Presence ("Online / Last Seen") ko 1M users par kaise scale karte hain?
---
Clients har 30 seconds par lightweight heartbeat bhejte hain jo Redis mein user key ka TTL (e.g., 60s) refresh karta hai. Agar heartbeat ruk jaaye toh key auto-expire hokar user ko offline mark kar deti hai. Presence updates sirf active chat contacts ko fan out kiye jaate hain, sabko nahi.
:::

:::qa
Group chat mein `clientMsgId` deduplication kaise implement karte hain?
---
Chat Service Redis mein `dedup:{senderId}:{clientMsgId}` short TTL (jaise 5 minutes) ke saath `SET NX` karti hai, ya DB mein unique constraint rakhti hai. Retry par wahi existing `serverMsgId` ACK wapas milta hai.
:::

:::qa
Read receipts ("Seen by 5") ko bade group mein kaise handle karte hain?
---
Har message par per-user read row likhne ki jagah, user sirf ek `last_read_msg_id` watermark per `(channel_id, user_id)` update karta hai. Isse 100 unread messages padhne par 100 writes ki jagah sirf 1 watermark update hota hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke official docs hain jin par yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
