---
title: "Ride hailing"
slug: ride-hailing
section: system-design-cases
description: "Drivers grid pe location batate hain. Match paas ki cells padhta hai, phir ek conditional assign."
tags: ["ride-hailing","geo","match"]
code: none
---

## Why it matters

Har ride request par sabhi active drivers ke coordinates scan karke paas ka driver dhoondhna location updates ki baadh mein turant fail ho jaata hai. Drivers lagatar move kar rahe hain, isliye spatial index ko poori table padhe bina ek chhote local slice se jawab dena hota hai ki "is pickup point ke paas kaun hai?"

Matching mein ek strict concurrency requirement bhi hoti hai: ek hi pal par car mangne wale do riders—ya ek hi ride offer karne wale do dispatch workers—kabhi yeh na samjhein ki un dono ne ek hi driver ya ek hi ride claim kar li hai.

## Requirements

System ko active drivers se periodic location pings lene hain aur riders se ride requests accept karni hain. Jab rider trip request kare, toh matcher paas ke available drivers dhoondhe, ride offer kare, aur us ride par zyada se zyada ek driver assign kare.

Pehle se assigned ride par doosra accept (ya pehle se busy driver par doosri ride) cleanly fail hona chahiye. Dynamic surge pricing, ETA routing graphs, aur map tile rendering is baseline design ke scope se bahar hain.

## Estimates

Maan lete hain ek metro region mein 10,000 active drivers hain aur har driver har 5 seconds mein apni GPS coordinates bhejta hai. Isse spatial index par `10,000 / 5 = 2,000` location writes per second bante hain. Ride-matching reads location pings se kam hoti hain, lekin har match ko sabhi 10,000 driver rows scan karne ke bajaye kuch hi grid cells tak seemit rehna chahiye.

| Assumption | Value |
| --- | --- |
| Drivers | 10000 |
| Update interval | 5 seconds |
| Location writes per second | 2000 |
| Match | rider cell plus neighbor cells |

Agar product change karke GPS ping interval 5 seconds se 1 second kar diya jaaye, toh location writes 5 guna badh kar 10,000 writes per second ho jaati hain. Fancier ranking logic jodne se pehle spatial index ko is write rate ke liye size karo.

## High-level design

Ek location writer service driver pings leti hai, `(lat, lon)` ko ek spatial cell ID (jaise Geohash ya H3 cell) mein map karti hai, aur cell index mein driver ki latest position update karti hai. Jab rider trip request karta hai, toh match service rider ki cell aur uske aas-paas ki neighbor cells query karti hai, candidates ko rank karti hai, aur ek single atomic conditional update se match claim karti hai.

:::diagram
title: Locations in, one assignment out
caption: Drivers write a cell id often. A ride request reads that cell and its neighbors, then one conditional update assigns a single driver.
lane: driver | location writer | cell index
lane: rider | match | cell index | conditional assign
:::

Driver ke phone par bheja gaya push notification nahi, balki conditional database update hi ride ownership ka canonical source of truth hai.

## Deep dive

Cell index har driver ki sirf latest coordinates, availability status, aur current cell ID (jaise Geohash prefix) store karta hai, aur har 5-second ping par pichhli entry overwrite kar deta hai—bina unbounded GPS history append kiye. Agar trip-history replay chahiye toh woh ek alag append-only stream mein jaana chahiye.

Rider ko match karte waqt sirf rider ki exact cell query karne se woh driver miss ho sakta hai jo grid boundary ke us paar 100 meter door khada hai. Rider ki cell ke saath uski 8 surrounding neighbor cells (3x3 grid window) padhne se border wale drivers bhi dikh jaate hain aur candidate set chhota rehta hai jise memory mein distance se sort kiya ja sake.

Candidate milne ke baad, ride row par ek atomic conditional update se assignment claim karo: `UPDATE rides SET driver_id = ?, status = 'ASSIGNED' WHERE ride_id = ? AND status = 'REQUESTED'`. Agar `0` rows update hon, toh kisi aur matcher ya driver ne pehle hi ride le li hai, isliye worker ruk jaata hai ya agle candidate par badhta hai. Mobile network par driver ke phone ke response ka wait karte hue kabhi database lock pakad kar mat baitho; offers ko short timeout ke saath asynchronously bhejo aur conditional update ko winner decide karne do.

## Trade-offs

Chhoti grid cells rakhne se har cell mein kam drivers aate hain jisse crowded downtown areas mein sorting fast rehti hai, lekin kam bheed wale suburbs mein kaafi candidates paane ke liye zyada neighbor cells padhni padti hain. Badi cells mein kam lookups lagte hain, par busy city center mein saikdon drivers wapas aa sakte hain jinhe filter aur sort karna padta hai.

Driver ping frequency ko har 5 seconds se har 1 second karne par matchers ko zyada fresh coordinates aur smooth map animation milta hai, par location write throughput 5x ho jaata hai. Isi tarah, conditional `WHERE status = 'REQUESTED'` check chhodna code mein aasaan lagta hai, par do dispatchers ke race karne par double-assigned rides pakki hain.

Aakhir mein, in-memory cell index mein sirf latest position rakhne se memory chhoti aur writes fast rehti hain, jabki historical route playback tabhi milega jab aap pings ko alag time-series ya log store mein fork karein.

## Summary

- Har 5 seconds mein report karne wale 10,000 drivers 2,000 location writes per second generate karte hain.
- Drivers ko spatial grid cell (Geohash ya H3) se index karo taaki match sabhi drivers scan karne ke bajaye rider ki cell aur neighbor cells padhe.
- Hot spatial index mein har driver ki sirf latest location aur availability store karo.
- Ride assignment ke single source of truth ke liye atomic conditional update (`WHERE status = 'REQUESTED'`) use karo.
- Driver ke phone par slow mobile push calls ke dauran kabhi database locks hold mat karo.

## Practice

1. Agar 10,000 drivers har 5 seconds mein apni location report karein, toh location write rate kya hogi?

:::answer
`10,000 / 5 = 2,000` location writes per second.
:::

2. Match service rider ke pickup location ke liye kaun si spatial cells query karti hai?

:::answer
Rider ki current cell aur uski aas-paas ki neighboring cells (jaise 3x3 window), jisse sabhi 10,000 drivers ka full scan bach jaata hai.
:::

3. Conditional ride assignment update mein `0` rows updated ka kya matlab hota hai?

:::answer
Kisi aur worker ya driver ne pehle hi ride claim kar li hai; is candidate ko assignment nahi mila.
:::

## Interview Q&A

:::qa
Sabhi drivers ke raw latitude/longitude query karne ke bajaye spatial cell index kyun use karte hain?
---
Har ride request par sabhi 10,000 drivers scan karna scale nahi hota, jabki `(lat, lon)` ko grid cell mein hash karne se lookup ek cell aur uske neighbors ki bounded read ban jaata hai.
:::

:::qa
Matcher ko rider ki cell ke saath neighbor cells kyun padhni chahiye?
---
Cell boundary ke paas khada rider us available driver se sirf 50 meter door ho sakta hai jo border ke us paar adjacent cell mein khada hai.
:::

:::qa
Conditional update ride ki double-assignment ko kaise rokta hai?
---
Ek hi ride assign karne ke liye race karne wale do dispatch workers dono `WHERE ride_id = ? AND status = 'REQUESTED'` chalate hain. Database row lock serialize karta hai taaki sirf ek ko `1` row updated mile; haarne wale ko `0` milta hai aur woh ruk jaata hai.
:::

:::qa
Hot spatial index mein kaun si location state rehni chahiye?
---
Sirf driver ka latest `(lat, lon)`, cell ID, aur availability status—poori historical GPS trail nahi, jo offline analytics ya trip-replay store mein jaani chahiye.
:::

:::qa
Is baseline ride-hailing design ke scope se bahar kya hai?
---
Dynamic surge pricing, turn-by-turn map tile rendering, aur road-network ETA routing. Inhe alag rakhne se core location-ingestion aur atomic-matching problem par focus rehta hai.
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
