---
title: "Video streaming"
slug: video-streaming
section: system-design-cases
description: "4 Mbps ki das hazaar plays 40 Gbps hain, transcoding ke baad CDN se."
tags: ["video","cdn","bitrate"]
code: none
---

## Why it matters

Jab das hazaar viewers ek hi video ek saath dekhte hain, toh woh sab seedha us origin server se connect nahi kar sakte jisne upload store kiya tha. Video files badi hoti hain aur har viewer ke liye lagbhag ek jaisi hoti hain, isliye origin ko encoding aur storage ka mehenga kaam ek baar karna chahiye jabki global CDN edge unhe baar-baar serve kare.

Viewers bilkul alag-alag networks par dekhte hain—fiber broadband se lekar bheed-bhaad wale subway cellular links tak. Ek single badi MP4 stream karne se slow clients baar-baar buffer par atak jaate hain; adaptive bitrate streaming player ko bina playback roke quality smoothly neeche laane deti hai.

## Requirements

Creators video upload kar sakein, jise system alag-alag network conditions ke hisaab se playback ke liye process kare. Jab viewer ki bandwidth gire aur player stall hone lage, toh buffering wheel ghumane ke bajaye use smoothly kam bitrate par switch kar jaana chahiye.

Comments, like counters, aur personalized recommendation feeds is design ke scope se bahar hain taaki hum ingestion, transcoding, segmentation, aur CDN delivery par focus kar sakein.

## Estimates

Maan lete hain 10,000 concurrent viewers 4 Mbps rendition stream kar rahe hain. Isse `10,000 * 4 Mbps = 40,000 Mbps`, yaani 40 Gbps ki aggregate egress bandwidth banti hai. Yeh 40 Gbps CDN edge ka kaam hai, origin ka nahi: origin ko sirf initial uploads aur har segment ki pehli cache-fill request dikhni chahiye.

| Assumption | Value |
| --- | --- |
| Concurrent plays | 10000 |
| Bitrate | 4 Mbps |
| Aggregate | 40 Gbps |
| After a stall | 1.5 Mbps |

Agar network congestion ki wajah se aadhe viewers 4 Mbps se 1.5 Mbps par aa jaayein, toh total bandwidth uske hisaab se ghat jaati hai (`5,000 * 4 + 5,000 * 1.5 = 27.5 Gbps`)—jab bhi bitrate mix badle, dubara calculate karein. Units bhi saaf rakhein: 40 Gbps bits per second hai, bytes per second nahi (jo 5 GB/s hoga).

## High-level design

Upload kiye gaye source videos seedha object storage mein jaate hain, jisse ek asynchronous transcoding pipeline trigger hoti hai. Transcoder workers source ko kai bitrate renditions (jaise 4 Mbps aur 1.5 Mbps) mein encode karte hain, aur ek packager har rendition ko playback manifest ke saath chhote fixed-duration segments mein kaatta hai.

:::diagram
title: Origin once, CDN for every play
caption: Upload lands in object storage. A transcoder writes several bitrates. Players pull segments from the CDN. A stall steps the player down to a lower bitrate.
lane: upload | object storage | transcoder
lane: player | CDN | segments
:::

Viewers manifest fetch karte hain aur sabse paas wale CDN edge node se video segments pull karte hain; origin sirf cache misses serve karta hai.

## Deep dive

Original uploaded file ko durable master copy ke roop mein object storage mein rakho. Transcoding pipeline ek bitrate ladder banati hai—is design mein kam se kam 4 Mbps (HD) aur 1.5 Mbps (SD)—aur HLS ya DASH playback ke liye har rendition ko chhote segments (aam taur par 2 se 6 seconds) mein package karti hai. Manifest file har available rendition aur uske sequential segments ke URLs ya byte ranges ki list rakhti hai.

Playback par client manifest download karta hai, 4 Mbps par pehle segments fetch karta hai, aur download speed naapta rehta hai. Agar bandwidth girne lage aur player ka buffer kam ho, toh woh agle hi segment boundary par 1.5 Mbps rendition par switch ho jaata hai taaki video bina ruke chalta rahe. Har segment ko CDN edge par `(video_id, rendition, segment_index)` se key karke aggressively cache karo. On-demand video ke liye segments immutable hote hain aur lambi edge TTL rakh sakte hain; agar aap baad mein live streaming jodein, toh live manifest ki TTL chhoti (1–2 seconds) rakhein taaki players ko naye segments turant milein.

Private ya paid videos ke liye CDN bytes serve karne se pehle access control check hona chahiye. Private content ke liye kabhi permanent, unauthenticated public CDN URL mat do—iske bajaye API mein permissions verify karke us video ke liye short-lived signed URLs ya signed CDN cookies issue karo.

## Trade-offs

Zyada bitrate rungs (jaise 8 Mbps, 4 Mbps, 1.5 Mbps, 400 kbps) encode karne se fluctuating networks par quality transitions smooth hoti hain, lekin transcoding CPU time badhta hai aur origin storage multiply hoti hai. Kam rungs chunne se processing aur storage cost kam hoti hai, par quality jumps bade aur jhatke wale lagte hain.

Lambe segments (jaise 2 seconds ke bajaye 10 seconds) compression efficiency behtar karte hain aur CDN par HTTP request overhead kam karte hain, lekin viewer ka network achanak girne par bitrate adaptation dheema react karta hai. Chhote segments stalls par jaldi react karte hain, par manifest entries aur edge requests badh jaati hain.

Segments ko seedha origin se serve karna bina CDN configuration ke simple lagta hai, par 40 Gbps egress par turant baith jaata hai aur viewers ko high cross-region latency deta hai. Object storage ke aage CDN lagane se egress aur latency dono solve hote hain, jabki private access revoke hone par signed URLs/cookies aur cache invalidation manage karni padti hai.

## Summary

- 4 Mbps par 10,000 concurrent streams ka matlab 40 Gbps egress hai, jise origin ke bajaye CDN edge ko serve karna chahiye.
- Original upload ko object storage mein rakho aur asynchronously multiple bitrate renditions (jaise 4 Mbps aur 1.5 Mbps) mein transcode karo.
- Har rendition ko chhote segments mein package karo taaki stall par players segment boundaries par quality neeche la sakein.
- Immutable on-demand segments ko CDN edge par aggressively cache karo; private videos ko short-lived signed URLs ya cookies se protect karo.
- Units saaf rakho: 40 Gbps bits per second hai, aur viewers ke bitrate switch karne par aggregate bandwidth badalti hai.

## Practice

1. 10,000 concurrent plays guna 4 Mbps kya hai, aur unit kya hai?

:::answer
40,000 megabits per second, yaani aggregate egress bandwidth ka 40 gigabits per second (Gbps).
:::

2. Steady-state video playback kaun sa tier serve karta hai, aur origin kya sambhalta hai?

:::answer
CDN edge steady-state segment playback serve karta hai; origin initial uploads, transcoded output storage, aur CDN cache misses sambhalta hai.
:::

3. 4 Mbps stream ke dauran bandwidth girne par player kaise recover karta hai?

:::answer
Agli segment boundary par player buffer par atakne ke bajaye manifest mein listed kam bitrate wali rendition (1.5 Mbps) request karta hai.
:::

## Interview Q&A

:::qa
Sabhi 10,000 viewers ko seedha origin object store se stream kyun nahi karwana chahiye?
---
Ek hi origin se identical segment bytes ka 40 Gbps stream karne se egress links saturate ho jaati hain aur cross-region latency badhti hai. CDN edge har PoP par segment ko ek baar cache karke hazaaron viewers ko locally serve karta hai.
:::

:::qa
Video rendition kya hoti hai, aur hum ek se zyada kyun banate hain?
---
Rendition ek hi video ki specific resolution aur bitrate (jaise 4 Mbps ya 1.5 Mbps) par encoded copy hoti hai. Multiple renditions players ko alag-alag network speeds ke hisaab se adapt karne deti hain.
:::

:::qa
Ek badi MP4 file serve karne ke bajaye har rendition ko chhote segments mein kyun kaat-te hain?
---
Segments player ko poori file shuru se dubara download kiye bina segment boundaries par seamlessly bitrate switch karne dete hain.
:::

:::qa
CDN use karte waqt private video ko kaise protect karte ho?
---
Permanent public CDN URLs dene ke bajaye pehle API mein authorization verify karo aur short-lived signed URLs ya signed cookies issue karo.
:::

:::qa
Is baseline video-streaming case ke scope se bahar kya hai?
---
Comments, view counters, aur recommendation feeds. Yeh alag metadata/graph services hain jo core transcoding aur 40 Gbps CDN delivery path se dhyan bhatkayengi.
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
