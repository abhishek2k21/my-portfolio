---
title: "Chat"
slug: chat
section: system-design-cases
description: "Message accept karo, inbox write queue karo, aur unread ko latest minus cursor gino."
tags: ["chat","inbox","cursor"]
code: none
---

## Why it matters

Agar chat send karte waqt system doosre insaan ke phone ke online hone ka wait karega, toh jab bhi woh tunnel mein ya low-network area mein honge, request timeout ho jaayegi. Send tabhi complete ho jaana chahiye jab message durably store ho jaaye; recipient tak delivery ek alag asynchronous step hai.

Isi tarah, unread count dikhane ke liye har message ko scan karne ki zaroorat nahi honi chahiye. Har user aur conversation ke liye ek read cursor rakhne se unread count bas latest message ID aur reader ke last acknowledged ID ke beech ka difference ban jaata hai. Durability, delivery, aur read state ko alag rakhne se write path fast rehta hai aur push fail hone par bhi message lose nahi hota.

## Requirements

User kisi conversation mein message bhej sake aur turant ek canonical message ID wapas paaye. Agar recipient online hai, toh message live deliver ho; agar offline hai, toh unke inbox mein rahe jab tak woh reconnect na karein.

Har conversation mein sahi unread count dikhna chahiye. Push notification fail hone par message kabhi lose nahi hona chahiye, aur sirf push bhej dene se message read mark nahi hona chahiye—jab client apna read cursor aage badhaye tabhi unread clear ho. Hazaaron members wale group fan-out aur end-to-end encryption key management is baseline design ke scope se bahar hain.

## Estimates

Maan lete hain 5,000 messages per second aa rahe hain aur har message ki body average 200 bytes ki hai, toh naye message body ka throughput 1,000,000 bytes per second (lagbhag 1 MB/s) banta hai. Disk ke liye 1 MB/s koi badi baat nahi hai, lekin asli challenge fan-out hai: har message se inbox update, live socket push ya mobile notification, aur search index write trigger hota hai.

| Assumption | Value |
| --- | --- |
| Messages per second | 5000 |
| Bytes per message | 200 |
| Bytes per second | 1000000 |
| Reader cursor | 40 |
| Latest message id | 55 |
| Unread | 15 |

Unread tracking ke liye, maan lo reader ka cursor message ID 40 par hai aur thread mein latest message ID 55 hai. Toh unread count seedha 55 minus 40, yaani 15 hai—har unread message ke liye alag row ke bajaye bas ek integer per reader per conversation. Dhyan rahe ki 1 MB/s sirf body bytes hain; metadata, socket frames, aur push payloads iske upar aate hain.

## High-level design

Chat API request validate karke message store mein write karta hai aur sender ko turant acknowledge kar deta hai. Phir woh conversation ID, message ID, aur recipient ID ke saath ek event queue mein daalta hai, jise inbox worker consume karke recipient ka inbox update karta hai aur connection registry ke through live socket par push karta hai.

:::diagram
title: Accept, then deliver
caption: The API stores the message and returns. A queue carries the inbox update to the recipient. The socket push is best effort after the row exists.
lane: sender | API | message store
lane: API | queue | inbox | recipient socket
:::

Agar recipient offline ho ya socket push fail ho jaaye, tab bhi message store aur inbox dono mein safely rehta hai taaki client agle reconnect par use sync kar sake.

## Deep dive

Message store hi single source of truth hai, jahan har conversation ke andar messages ek monotonically increasing message ID (jaise per-conversation sequence ya Snowflake ID) se ordered rehte hain. Recipient ke inbox mein poori body copy karne ke bajaye sirf message ID store karne se inbox writes chhote rehte hain aur storage duplication bachta hai, agar aap ek extra lookup bear kar sakein.

Unread state `(user_id, conversation_id)` par ek single read cursor se chalta hai. Jab reader thread kholta hai aur message 55 tak dekh leta hai, toh client cursor ko 55 par update karta hai aur unread count zero ho jaata hai. Push notification sirf ek wake-up hint hai: agar push drop ho jaaye ya phone airplane mode mein ho, toh inbox mein reference phir bhi rehta hai aur client reconnect hone par apne last cursor se aage ke saare messages fetch kar leta hai.

Kyunki message queues at-least-once delivery deti hain, inbox workers ka idempotent hona zaroori hai. Ek hi `(recipient_id, conversation_id, message_id)` ko do baar write karne par duplicate entry nahi banni chahiye—conditional insert ya unique key se doosri write no-op ban jaani chahiye. Aakhir mein, message store ko `conversation_id` se shard karo taaki ek thread ki poori history ek shard par rahe aur sequentially paginate ho sake. User ke active conversations ki list (inbox) `user_id` se keyed hoti hai, jo ek alag access pattern hai aur apna alag sharded store maangti hai.

## Trade-offs

Message durable store mein likhte hi sender ko acknowledge kar dene se send latency low aur predictable rehti hai, chahe recipient offline hi kyun na ho. Recipient ke socket ack ka wait karne se send latency mobile network par depend ho jaayegi aur tunnel ya poor signal mein fail hogi.

Recipient inbox mein sirf message ID rakhne se storage amplification kam hota hai aur queue payloads chhote rehte hain, lekin conversation preview dikhane ke liye message store par ek extra lookup lagta hai. Poori body ko har inbox mein copy karne se reads single-hop ho jaate hain, par storage badhta hai aur message edit ya delete propagate karna mushkil hota hai.

Har message par read flag lagane ke bajaye ek integer cursor rakhne se storage kaafi kam hota hai aur poora thread read mark karna `O(1)` update ban jaata hai. Iska trade-off yeh hai ki aap beech ke gaps track nahi kar sakte—agar user ne message 55 padh liya, toh system maan leta hai ki 41 se 54 tak bhi padh liye gaye hain. Isi tarah, `conversation_id` se sharding thread history reads ko fast banati hai, par inbox list ke liye ek alag `user_id`-sharded table rakhni padti hai jo queue ke through eventually consistent rehti hai.

## Summary

- Sender ko tab acknowledge karo jab message store mein durably write ho jaaye, na ki tab jab recipient ka phone online ho.
- 200 bytes ke 5,000 messages per second ka matlab 1,000,000 bytes per second body data hai, jisme asli load fan-out se aata hai.
- Unread count ko `latest_id - cursor` (jaise 55 minus 40 = 15) se compute karo, har unread message ke liye alag row mat banao.
- Socket push ko sirf ek best-effort hint maano; queue aur inbox ensure karte hain ki offline client reconnect par apne cursor se sync kar le.
- Inbox writes ko `message_id` par idempotent rakho taaki queue retries se duplicate messages na banein.

## Practice

1. 5,000 messages per second guna 200 bytes kya hai, aur isme kya shaamil nahi hai?

:::answer
Raw message body ka 1,000,000 bytes per second (lagbhag 1 MB/s); isme metadata, socket framing, aur mobile push fan-out traffic shaamil nahi hai.
:::

2. Agar reader ka cursor 40 ho aur latest message ID 55 ho, toh unread count kya hai aur woh kaise store hota hai?

:::answer
15. Yeh stored cursor (40) ko latest message ID (55) se subtract karke nikaala jaata hai, na ki 15 alag unread rows store karke.
:::

3. Agar live socket push fail ho jaaye toh message lose na ho iski guarantee kya hai?

:::answer
Message row pehle hi message store mein persist ho chuki hai, aur queue recipient ka inbox update kar deti hai taaki client agle reconnect par apne cursor se sync kar sake.
:::

## Interview Q&A

:::qa
Sender ko success return karne se pehle recipient ke device ka wait kyun nahi karte?
---
Recipient ka phone offline ho sakta hai, tunnel mein ho sakta hai, ya push off ho sakta hai. Delivery ka wait karne se sender ki request hang hokar timeout ho jaayegi; durable persistence hi honest acknowledgment hai.
:::

:::qa
Queue retry hone par inbox mein duplicate messages kaise rokte ho?
---
Inbox write ko `message_id` se key karo (ya unique constraint / conditional insert use karo). Retry par wahi ID milne se doosri write no-op ban jaati hai.
:::

:::qa
Har message par boolean flag ke bajaye unread state ko ek cursor se kyun dikhate hain?
---
Har user aur conversation ke liye ek integer rakhne se 50 messages read mark karna 50 row writes ke bajaye ek single update ban jaata hai, aur unread count seedha `latest_id - cursor` hota hai.
:::

:::qa
Jab message pehle hi store mein write ho chuka hai, toh queue ka kya kaam hai?
---
Queue durable storage ko recipient fan-out se decouple karti hai—yeh inbox update karne aur best-effort socket push trigger karne ka kaam sender ko block kiye bina karti hai.
:::

:::qa
Conversation history ke liye kaun si shard key fit hai, aur usse kaun sa access pattern alag reh jaata hai?
---
`conversation_id` se sharding ek thread ke saare messages ko ek saath rakhti hai taaki sequential pagination fast ho. User ki conversations ki inbox list `user_id` se keyed hoti hai aur ek alag store mein maintain karni padti hai.
:::

## Problems

Is design mein use hone wale load balancers, caches, queues, aur storage primitives ke liye yeh reference docs padho.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
