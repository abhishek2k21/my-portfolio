---
title: "News feed"
slug: news-feed
section: system-design-cases
description: "Normal post ko fan out karo. Cutoff se zyada followers wale celebrity ko pull karo."
tags: ["news-feed","fanout","cache"]
code: none
---

## Why it matters

Ek naye post ko har follower ki timeline list mein push karna tab sasta aur fast hai jab author ke 400 followers hon, lekin jab kisi celebrity ke 1 crore followers hon toh yeh write pipeline ko tabah kar sakta hai. Sabke liye ek hi fan-out strategy lagane se ya toh celebrity posts par write path baith jaayega, ya normal users ki feed read har author ko scatter-gather karne mein slow ho jaayegi.

Hybrid feed in dono paths ko ek follower-count threshold par alag kar deta hai. Normal authors ke posts write time par asynchronously fan out hote hain taaki feed read ek single list fetch rahe, jabki cutoff se upar wale celebrities sirf apni timeline par likhte hain aur read time par merge kiye jaate hain.

## Requirements

Users naye posts publish kar sakein aur un logon ke recent posts ki home feed dekh sakein jinhe woh follow karte hain, sabse naya post sabse upar. High-follower celebrities ke posts bhi reliably dikhne chahiye, bina publish time par unhe ek crore alag feed lists mein copy kiye.

Ads insertion, ML ranking, aur personalized scoring is design ke scope se bahar hain; publish time ke hisaab se chronological order kaafi hai.

## Estimates

Maan lete hain normal authors se 100 posts per second aa rahe hain aur har author ke average 400 followers hain. Har post ko fan out karne par cache tier mein 40,000 feed-list writes per second banengi. Lekin yeh average ek bada skew chhupata hai: 1 crore followers wale ek celebrity ka akela post 1 crore writes maangega—jo poore 40,000 writes/sec budget ke 250 seconds ek hi post par kharch kar dega.

| Assumption | Value |
| --- | --- |
| Posts per second | 100 |
| Average followers | 400 |
| Fanout writes per second | 40000 |
| Celebrity cutoff | 10000 followers |

Write pipeline ko bachane ke liye hum 10,000 followers par ek celebrity cutoff rakhte hain. 10,000 se kam followers wale authors fan-out-on-write use karte hain (jisse 40,000 writes/sec estimate aata hai); 10,000 ya usse zyada wale fan-out skip karte hain aur read time par pull hote hain.

## High-level design

Jab koi user post publish karta hai, toh API post body ko post store mein ek baar save karta hai. Cutoff se kam followers wale normal authors ke liye, ek fan-out worker social graph se follower list padh kar har follower ke feed cache mein post ID append kar deta hai.

:::diagram
title: Fanout for most, pull for a celebrity
caption: A normal post is written into each follower's feed cache. A celebrity above the cutoff is not fanned out. The read merges that celebrity in at request time.
lane: post | fanout worker | follower feed cache
lane: read | feed cache | celebrity pull | merge
:::

Jab follower apni feed kholta hai, toh read service uski precomputed feed cache list laati hai, un celebrities ke recent posts pull karti hai jinhe woh follow karta hai, dono streams ko timestamp se merge karti hai, aur post bodies hydrate karti hai.

## Deep dive

Har user ka feed cache ek bounded list (jaise sabse recent 500 post IDs) hota hai jo Redis ya kisi fast key-value store mein rehta hai. Zaroori baat yeh hai ki worker poora text, media URLs, ya like counts laakhon lists mein duplicate karne ke bajaye sirf `(post_id, timestamp)` reference append karta hai. Canonical post body post store mein `post_id` se keyed sirf ek baar rehti hai, aur page render karte waqt batch-hydrate hoti hai.

Jab kisi author ke 10,000 ya usse zyada followers hote hain, toh publish path post ko sirf post store aur author ki apni outbox timeline par likhta hai. Feed read par, read service dekhti hai ki viewer kin celebrities ko follow karta hai (aksar ek chhoti ginti), unki cached timeline se latest posts uthati hai, aur viewer ki fanned-out list ke saath k-way merge karti hai. Is merged response ko kuch seconds ke liye cache karne se rapid pull-to-refresh bursts handle ho jaate hain bina naye posts ko zyada der chhupaye.

Kyunki fan-out workers message queue se consume karte hain, beech batch mein worker crash hone par retry hoga. Isliye feed cache mein append idempotent hona chahiye (jaise `post_id` par keyed Redis sorted set jahan score timestamp ho) taaki retry par duplicate posts na aayein. Bade normal-tier authors (jaise 8,000 followers) ke liye worker follower IDs ko chunks mein paginate karta hai taaki koi ek queue message timeout na ho.

## Trade-offs

Pure fan-out-on-write home feed reads ko ek single `O(1)` list fetch bana deta hai, lekin celebrity write amplification par toot jaata hai aur un inactive followers ki lists par bhi writes barbaad karta hai jo app kam kholte hain. Pure fan-out-on-read (pull) publish ko sirf ek row write rakhta hai, par har feed read par saikdon timelines query karke on-the-fly merge karwata hai.

Hybrid cutoff ek practical samjhauta hai, halanki threshold ke aas-paas edge cases aate hain. Jo author 9,500 followers par hai aur achanak viral ho kar din ke beech mein 10,000 paar kar le, uska tier flag update hone tak fan-out chalta rahega—aur transition ke dauran purane fanned-out aur naye pulled posts dono ko cleanly handle karna padega.

Aakhir mein, feed cache mein sirf post IDs rakhne se memory kam lagti hai aur edits ya deletes hydration par turant dikh jaate hain, lekin har feed render par post store (ya post cache) se ek batch lookup karna padta hai.

## Summary

- Hybrid feed use karo: normal posts ko write time par fan out karo, aur celebrity posts ko read time par pull karo.
- 100 posts per second guna 400 average followers se normal-user path par 40,000 fan-out writes per second bante hain.
- Ek celebrity cutoff (yahan 10,000 followers) rakho taaki ek crore followers wale celebrity ka akela post write queue ko jam na kare.
- Post bodies ko `post_id` se keyed ek baar store karo, aur feed caches ko IDs ki bounded lists ke saath halka rakho.
- Feed-cache appends ko `post_id` par idempotent rakho taaki partial fan-out retries se duplicate entries na banein.

## Practice

1. 100 posts per second guna 400 followers kya hai, aur yeh kin users ko cover karta hai?

:::answer
40,000 fan-out writes per second, jo viral celebrities ke bajaye celebrity cutoff se neeche wale normal authors ko cover karta hai.
:::

2. Jab koi author 10,000 followers ka cutoff paar karta hai toh kya badalta hai?

:::answer
Unke naye posts fan-out worker ko skip karke sirf unki apni timeline par likhe jaate hain, aur jab followers feed load karte hain tab read time par pull aur merge hote hain.
:::

3. Feed cache poori post body ke bajaye sirf post IDs kyun store karta hai?

:::answer
IDs rakhne se hazaaron follower lists mein bada text aur media metadata duplicate nahi hota, aur edits ya deletions canonical post store se hydrate hote hi turant dikh jaate hain.
:::

## Interview Q&A

:::qa
Follower count dekhe bina har post ko fan out kyun nahi karte?
---
1 crore followers wale author ka ek hi post 1 crore writes generate karega, jo 40,000 writes/sec budget ke 250 seconds kha jaayega aur normal users ke posts ko queue mein rok dega.
:::

:::qa
Bilkul fan out na karke har followed author ko read time par pull kyun nahi karte?
---
Social feed mein reads writes se kahin zyada hoti hain. Har baar app kholne par saikdon timelines pull karne se sabse busy user-facing path ek mehengi scatter-gather query ban jaata hai.
:::

:::qa
Canonical post body kahan rehti hai, aur woh fetch kaise hoti hai?
---
`post_id` se keyed post store (aur post-level cache) mein ek baar. Feed service merged page ke IDs ikattha karke ek round trip mein bodies batch-fetch kar leti hai.
:::

:::qa
Hybrid architecture mein feed read final page kaise assemble karti hai?
---
Woh user ki precomputed fan-out list laati hai, cutoff se upar wale followed celebrities ke recent posts pull karti hai, dono ko timestamp se merge karti hai, aur top N post IDs hydrate karti hai.
:::

:::qa
Agar fan-out worker 5,000 followers ki list ke beech mein crash ho jaaye toh kya hota hai?
---
Message queue job ko retry karti hai. Kyunki feed-cache writes `post_id` par idempotent hain (jaise sorted set), pehle wale followers ko dubara process karne par bhi duplicates nahi bante.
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
