---
title: "Chat"
slug: chat
section: system-design-cases
description: "Message accept karo, inbox write queue karo, aur unread ko latest minus cursor gino."
tags: ["chat","inbox","cursor"]
code: none
---

## Why it matters

Jo chat send doosre insaan ke phone ke online hone ka wait kare woh tunnel mein timeout ho jaayega. Send tab khatam hona chahiye jab message durable ho. Delivery doosra step hai. Unread har message ki scan nahi hai. Woh gap hai latest id aur us id ke beech jise reader dekh chuka hai.

Neeche har number lesson assumption hai. Yeh kisi company ka naapa hua traffic nahi hai. Number ke saath unit likho. Agar sunne wala ek input badle, purana total bachane se pehle phir se guna karo. Diagram ka box ek process ya store hai. Arrow ek request ya message hai. Deep dive us component ka naam leta hai jo pehle fail hota hai: cache key, shard key, queue, CDN, ya conditional write. Trade-off batata hai kya kharab hua. Sirf boxes ki list adhoora design hai.

## Requirements

Conversation mein message bhejo aur id wapas pao. Doosre participant ko deliver karo jab woh connected hon, aur rakho jab woh na hon. Unread count dikhao. Push fail ho to message mat khona. Push bhejne se use read mat mark karo. Read woh cursor hai jise client aage badhata hai.

## Estimates

200 bytes ke 5000 messages ek second mein 1000000 bytes hain, naye message body ka lagbhag 1 MB/s. Yeh disk ke liye halka rate hai aur gambhir fanout problem hai agar har message push, unread update, aur search index write bhi bane. Lesson mein unread 55 minus 40 hai, yaani 15. Cursor har reader har conversation ka ek number hai, har unread message ki row nahi.

| Assumption | Value |
| --- | --- |
| Messages per second | 5000 |
| Bytes per message | 200 |
| Bytes per second | 1000000 |
| Reader cursor | 40 |
| Latest message id | 55 |
| Unread | 15 |

Unread count 15 dikhane ke liye 15 rows mat rakho. Cursor rakho. Bytes per second body bytes hain, push traffic nahi, jise aap tab jodo jab interviewer mobile fanout pooche.

## High-level design

API message likhta hai aur sender ko acknowledge karta hai. Queue 'conversation, message id, recipient' inbox worker ko le jaati hai. Connection registry live socket pe push karta hai. Inbox rehti hai agar koi connected na ho.

:::diagram
title: Accept, then deliver
caption: The API stores the message and returns. A queue carries the inbox update to the recipient. The socket push is best effort after the row exists.
lane: sender | API | message store
lane: API | queue | inbox | recipient socket
:::

## Deep dive

Message row source of truth hai, us id se ordered jo us conversation mein sirf badhti hai. Recipient inbox us id ko store karti hai, body ki doosri copy nahi, agar aap lookup seh sako. Unread count latest id minus cursor hai. Jab reader thread kholta hai, client naya cursor bhejta hai aur count girta hai. Push ek hint hai. Agar socket down ho, queue phir bhi inbox update karti hai, aur agla connect cursor se aage padhta hai. Push service ko akela store mat banao. Queue message ka retry safe hona chahiye: inbox mein wahi message id do baar likhna do messages nahi banata. Conversations ko conversation id se shard karo taaki ek thread ki history ek shard ho. User ki inbox list alag key hai. Bolo aapne kaun si query optimize ki.

## Trade-offs

Store pe acknowledge send ko tez karta hai aur iska matlab hai doosra insaan abhi na dekhe. Socket pe acknowledge sender ko wait karwata hai aur tunnel mein fail hota hai. Body ko har inbox mein copy karna reads sasti karta hai aur storage bada karta hai. Sirf id rakhna storage chhoti karta hai aur lookup jodta hai.

Case ko har baar usi order mein awaaz se chalo, kyunki jo sunne wala kho jaaye woh aapka hisaab check nahi kar sakta. Un jobs se shuru karo jo ek insaan khatam kar sake, us failure ke saath jo use nahi dekhna chahiye, jaise do baar charge, gayab redirect, ya woh unit bechna jo aapke paas nahi. Phir assumptions ko unit ke saath ek column mein likho. Ek baar guna karo. Product ko unit ke saath wapas padho. Ek second ki rate users ki ginti nahi hai, aur bytes ka total request rate nahi hai. Agar sunne wala ek factor badle, purana product kaat do aur naya nikaalo, usse pehle ki aap machine count ki hifazat karo. Picture uske baad aati hai. Har box ko process ya store ka naam do, aur har arrow ko request ya message ka. Agar aap na bata sako ki arrow kya le jaata hai, use hata do. Deep dive ek component hai, har box ki sair nahi. Woh chuno jo aapke abhi ke estimate pe pehle toote: cache key, shard key, queue retry, conditional row update, ya bade bytes ke aage CDN. Bolo retry kya karti hai. Same id ki doosri delivery kaam do baar nahi kare. Bolo kya jaan kar purana hai. Replica, feed cache, aur edge copy sab source se peeche ho sakte hain, aur yeh tabhi theek hai jab aapne naam liya ho. Nuksan pe khatam karo. Upar har design kuch kharab karta hai: tez read jo purani ho sake, shard jo doosri query ko har machine se puchwaye, seedha upload jisme API ne bytes dekhe hi nahi, shared limiter jo har call pe ek hop jode. Agar aap boxes pe ruk jao, aap khatam nahi hue. In lessons ki koi bhi rate kisi zinda company ka measurement nahi hai. Woh isliye hain taaki aap dubara nikaal sako. Jab pata na ho kaun sa box deep dive hai, sabse bade number ke peeche chalo. Agar number redirects hai, cache key aur shard ki baat karo. Agar number wire pe bytes hai, CDN ya object storage ki baat karo aur API ko us path se hatao. Agar number ek garam row hai, conditional update ki baat karo aur use average ke andar mat chhupao. Agar number retry hai, us id ki baat karo jo doosri koshish ko boring banaye. Woh path khicho aur boxes jodna band karo. Woh failure bolo jo insaan ko nahi dekhna chahiye, phir woh component jo use rokta hai, phir woh number jisne us component ko justified kiya. Unit ke bina number adhoora hai, isliye bytes, seconds, aur requests ko alag rakho aur unhe ek saath mat jodo. Jo design sirf tez hai aur nuksan nahi batata, use adhoora chhodo aur trade-off ek sentence mein likho.

## Summary

- Send tab khatam hota hai jab message row maujood ho, jab phone online ho tab nahi.
- 200 bytes ke 5000 messages har second 1000000 bytes hain.
- Unread 55 minus 40 hai, yaani 15. Cursor rakho, 15 rows nahi.
- Queue inbox update karti hai. Socket push uske upar ek hint hai.
- Wahi message id do baar likhi jaaye to do messages nahi banne chahiye.

## Practice

1. 5000 guna 200 kya hai?

:::answer
Is lesson mein message body ke 1000000 bytes per second.
:::

2. Unread kya hai jab cursor 40 ho aur latest id 55 ho?

:::answer
15. Yeh subtraction hai, stored unread rows ki ginti nahi.
:::

3. Source of truth kya hai?

:::answer
Message row. Push fail ho sakta hai. Inbox aur agla connect phir bhi cursor se padhte hain.
:::

## Interview Q&A

:::qa
Recipient ka wait kyun nahi?
---
Unka phone offline ho sakta hai. Sender ki request timeout tak baithti. Durability woh ack hai jo aap imaandari se de sako.
:::

:::qa
Queue retry se double delivery kaise rokte ho?
---
Inbox write message id se keyed hai. Doosri write id dhoondh leti hai aur naya kuch nahi karti.
:::

:::qa
Cursor ek number kyun hai?
---
Reader ne us id tak sab dekh liya. Unread latest id tak ka gap hai. Har row pe flag nahi chahiye.
:::

:::qa
Queue kya le jaati hai?
---
Yeh baat ki recipient ko ek message id ke baare mein pata chalna chahiye. Woh message store ki jagah nahi leti.
:::

:::qa
History read ke liye kaun si shard key fit hai?
---
Conversation id. Ek thread saath rehta hai. User ki inbox list doosra access path hai, aur aapko yeh bolna chahiye.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain, in cases ke components ke liye.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
