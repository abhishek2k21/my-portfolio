---
title: Interview framework
slug: interview-framework
section: system-design
description: Jawab is order mein do: requirements, units ke saath lesson numbers, ek picture, ek deep dive, aur ek trade-off.
tags: [interview, estimates, trade-off]
template: concept
code: none
---

## Why it matters

Interviewer aadhe sawal pe product ke naam sun kar ruk jata hai, kyunki usse design nahi mila. Aapko ek chhota feature, library slip lookup, usi order mein bolna hai jisse woh aapke faisle sun sake. Asli interview mein scope poora library nahi hota. Yeh lesson assumption hai: 200 lookups har minute, har lookup 1 row, har row lagbhag 100 bytes, isliye 20000 bytes har minute. Yeh kisi company ka traffic nahi hai, aur company trivia yahan nahi poochhi jaati.

## Definition

Interview framework woh order hai jisme aap design bolte ho. Pehle requirements. Phir lesson estimates, units ke saath. Phir ek box-and-arrow picture. Phir ek deep dive. Phir ek trade-off.

Library desk socho. Pehle yeh bolo ki reader ke paas slip id hai aur use title aur shelf chahiye. Phir ginti bolo, unit ke bina nahi. Phir teen box: reader, desk, slip store. Phir sirf itna ki read id se hoti hai. Aakhir mein ek nuksan bolo, jaise cache tez hai aur purani title dikha sakti hai.

Chhota example: "Redis, phir Kafka" se shuru karna order todta hai. Naam, agar chahiye, trade-off ke baad aata hai.

## How it works

### Requirements aur numbers

Requirements yeh kehti hain kaun maangta hai aur kya wapas aata hai. Is lesson mein ek reader hai, ek slip id hai, aur jawab ek row hai. Aap poori library, har member, aur har fine yahan design nahi karte. Scope chhota rakho taaki agli cheez usi feature pe rahe.

Estimates mein unit hona chahiye. 200 akela estimate nahi hai. Is lesson mein 200 lookups har minute hain. Har lookup 1 row padhta hai. Ek slip id 8 bytes hai aur title 80 bytes hai, isliye ek row lagbhag 100 bytes hai. 200 rows gunah 100 bytes, 20000 bytes har minute. Units zor se bolo: lookups per minute, rows, bytes per minute. 200 per second alag load hai. 200 bytes traffic nahi hai. Yeh sab lesson assumption hai. Kisi company ka dashboard nahi.

### Picture, ek deep dive, ek trade-off

Picture teen box hai. Reader slip id desk ko deta hai. Desk slip store se ek row padhta hai. Row wapas aati hai. Doosra arrow, doosra store, aur ek queue is picture mein nahi hai, kyunki requirement ek read hai.

:::diagram
title: A slip lookup is one read
caption: Reader ek slip id desk ko deta hai. Desk slip store se ek row padhta hai aur wahi row wapas karta hai.
lane: reader | desk | slip store
:::

Deep dive ek hi jagah kholo. Yahan woh jagah key hai. Aap title ki poori list scan nahi karte. Ek id, ek row. Doosra deep dive, jaise sharding ya queue, isi jawab mein mat kholo. Interviewer ne ek feature diya. Aap ek faisla gehra karte ho.

Trade-off bhi ek. Desk pe row cache kar sakte ho. Doosri lookup local ho jati hai. Title badle to cache purani reh sakti hai jab tak aap use hatao. Slip title ke liye thodi purani value chal sakti hai. Seat ke liye nahi chalegi, aur seat is sawal ka scope nahi hai. Ek trade-off bol kar ruk jao.

Product ka naam is order mein pehle nahi aata. "Redis, phir Kafka, phir load balancer" ek bura opening hai. Naam tab aata hai jab paanch hisson ke baad ek tool us ek kaam ke liye bache. Slip lookup ke liye lesson ki picture reader, desk, aur slip store hai. Ek row ki ek read ko queue ki zaroorat nahi. Company trivia, jaise kis company ne kya banaya, is jawab ka hissa nahi hai.

| | accha jawab | bura opening |
| --- | --- | --- |
| Pehli line | Kaun maangta hai aur kya wapas aata hai | Product ke naam |
| Numbers | 200 lookups har minute, 1 row, 100 bytes | 200, unit ke bina |
| Picture | Reader, desk, slip store | Naam ki list, koi box nahi |
| Gehraai | Ek deep dive, read by id | Kai topics ek saath |
| Common pitfall | Trade-off bhoolna | Naam se shuru karke ruk jana |

Kaun sa order? Requirements, phir units, phir picture, phir ek deep dive, phir ek trade-off. 20000 bytes har minute is lesson ka yog hai. Load badlo to yog badlega.

Dobara. 200 lookups har minute. Har ek 1 row, lagbhag 100 bytes. Yog 20000 bytes har minute. Picture mein teen box hain. Deep dive id wali read hai. Trade-off cache ki tez raftaar aur purani title hai.


## Example

Ek reader slip 41 dhundhta hai. Requirements: use title aur shelf chahiye, ek id pe ek row. Estimates: 200 lookups har minute, 1 row, lagbhag 100 bytes, 20000 bytes har minute. Yeh lesson assumption hai.

Picture: reader desk ko id deta hai, desk store se ek row laata hai. Deep dive: query id se hai, title scan nahi. Trade-off: cache doosri lookup tez karti hai aur title badalne pe purani reh sakti hai. Aap yahin rukte ho.

Bura opening yeh hota: "Redis lagao, phir Kafka, phir load balancer, ho gaya." Usme requirement nahi, unit nahi, picture nahi, aur ek bhi faisla nahi. Naam aakhir mein bhi tab hi aayein jab woh ek kaam serve karen. Is feature ko queue nahi chahiye.

Khud try karo. Candidate kehta hai "traffic 200 hai, store bada hona chahiye." Kya gayab hai?

:::answer
Unit gayab hai. Is lesson mein 200 lookups har minute hain, har ek 1 row, lagbhag 100 bytes, yog 20000 bytes har minute. Yeh chhota store hai is assumption pe. Picture, ek deep dive, aur ek trade-off ab bhi baaki hain. 200 akela design nahi hai.
:::


## Common mistakes

- Product ke naam se jawab kholna.
- 200 bolna aur unit nahi bolna.
- Picture ke bina seedha tool chunna.
- Ek jawab mein teen deep dive khol dena.
- Trade-off chhod dena.
- Company trivia poochhna, jaise kis company ne kaun sa tool banaya.

## Summary

- **Requirements.** Ek reader, ek slip id, aur wapas ek row. Poori library is scope mein nahi hai.
- **Estimates.** 200 lookups har minute, 1 row, lagbhag 100 bytes, yog 20000 bytes har minute.
- **Picture.** Reader desk ko id deta hai, desk slip store se ek row laata hai.
- **Ek deep dive.** Read slip id se hoti hai, title ki poori list scan nahi hoti.
- **Ek trade-off.** Cache tez hai aur purani title dikha sakti hai. Phir ruk jao.

## Practice

1. Candidate kehta hai "Redis lagao, phir Kafka, phir load balancer." Library slip lookup ke liye is jawab ko order mein likho. Product ke naam kahan aate hain?

:::answer
Pehle requirements: ek reader, ek slip id, ek row wapas. Phir lesson estimates units ke saath: 200 lookups har minute, 1 row, lagbhag 100 bytes, 20000 bytes har minute. Phir picture: reader, desk, slip store. Phir ek deep dive: read id se. Phir ek trade-off: cache tez hai aur purani ho sakti hai. Product ke naam, agar ab bhi chahiye, trade-off ke baad aate hain, aur sirf us ek kaam ke liye. Woh opening nahi hain.
:::


2. Candidate kehta hai "traffic 200 hai, isliye store bada chahiye." Is lesson mein aap kya bolte ho?

:::answer
200 ki unit nahi hai. Is lesson mein 200 lookups har minute hain, aur har lookup 1 row hai, lagbhag 100 bytes. Yog 20000 bytes har minute hai, jo is assumption pe chhota store hai. Aap picture, id wali deep dive, aur cache wala trade-off bhi bolte ho. Number akela jawab nahi hai. Yeh figures lesson assumption hain, kisi company ka traffic nahi.
:::


## Interview Q&A

:::qa
Design ka jawab kis order mein dena chahiye?
---
Pehle requirements, taaki pata ho kaun maangta hai aur kya wapas aata hai. Phir estimates, har number ke saath unit. Phir ek box-and-arrow picture. Phir ek deep dive. Phir ek trade-off. Is lesson ki slip lookup mein yeh paanch hisse kaafi hain. Product ka naam is order ko replace nahi karta. Company trivia, jaise kisne kya banaya, jawab mein nahi aati.
:::


:::qa
200 akela estimate kyun nahi hai?
---
Unit gayab hai. 200 lookups har minute is lesson ka load hai. 200 per second doosra load hota. 200 bytes traffic hai hi nahi. Aap rows bhi bolte ho: har lookup 1 row, lagbhag 100 bytes, yog 20000 bytes har minute. Yeh lesson assumption hai. Kisi company ke dashboard se nahi aaya. Unit badlo to design ka size badal jata hai.
:::


:::qa
Deep dive ek hi kyun rakhte ho?
---
Interviewer ek feature deta hai aur dekhta hai ki aap ek faisla gehra kar sakte ho ya nahi. Slip lookup pe deep dive yeh hai ki read id se hoti hai, title scan se nahi. Sharding, queue, aur cache teeno khol doge to koi bhi faisla poora nahi hota. Cache ko trade-off mein rakho, deep dive mein nahi, taaki ek hi nuksan clearly bole.
:::


:::qa
Product ke naam se shuru karna kyun bura hai?
---
Naam requirement chhupa deta hai. "Redis, Kafka, load balancer" se sunne wala yeh nahi jaanta ki aap ek slip id se ek row la rahe ho. Is lesson ki picture reader, desk, aur slip store hai. Queue ek row ki read ka kaam nahi karti. Naam tab useful hai jab paanch hisse bol chuke ho aur ek tool us ek kaam pe baitha ho. Kis company ne kaun sa naam banaya, yeh sawal nahi hai.
:::
