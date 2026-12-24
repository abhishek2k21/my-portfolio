---
title: Interview framework
slug: interview-framework
section: system-design
description: Jawab is order mein do: requirements, units ke saath numbers, ek picture, ek deep dive, aur ek trade-off.
tags: [interview, estimates, trade-off]
template: concept
code: none
---

## Why it matters

Interviewer aksar candidate ko beech mein hi rok deta hai jab woh bina koi design samjhaye sirf product names ginane lagta hai. Bina ek clear structure ke aap yeh nahi dikha paate ki aapne koi decision kyun liya. Asli job mein bhi aap poori company ka system ek saath design nahi karte — aapko ek chhote feature pe scope rakhna hota hai. Is lesson mein hum ek library slip lookup dekhte hain: har minute 200 lookups, jahan har lookup lagbhag 100 bytes ki 1 row padhta hai, yaani total 20,000 bytes per minute. Yeh sirf structure practice karne ke liye lesson assumptions hain, kisi company ka live traffic nahi.

## Definition

Interview framework woh sequence hai jisme aap apna system design present karte ho: pehle requirements clear karo, phir units ke saath estimates nikaalo, ek box-and-arrow diagram banao, ek focused deep dive karo, aur aakhir mein ek trade-off batao. Seedha product names bol dena is order ki jagah nahi le sakta.

Library wale example se dekho: reader ke paas ek `slip_id` hai aur use book ka title aur shelf chahiye; hum traffic ko units ke saath bolte hain; diagram mein teen boxes hain (`reader`, `desk`, `slip store`); deep dive yeh hai ki lookup ID se point-read hai; aur trade-off yeh hai ki cache reads ko tez karta hai par kabhi-kabhi purana title dikha sakta hai. "Redis lagao, phir Kafka" se shuru karna is poore order ko tod deta hai.

## How it works

### Requirements aur numbers

Requirements yeh define karti hain ki kaun request bhej raha hai aur badle mein kya aayega. Is lesson mein ek reader `slip_id` bhejta hai aur badle mein ek row milti hai — aap poori library ya fines yahan design nahi karte, balki scope ko isi ek feature tak rakhte ho.

Har estimate ke saath unit hona zaroori hai, kyunki akela "200" bolne ka koi matlab nahi. Yahan hum maante hain ki har minute 200 lookups hote hain aur har lookup 1 row padhta hai. Ek 8-byte `slip_id` aur 80-byte title milkar lagbhag 100 bytes ki row banate hain, isliye 200 rows × 100 bytes = 20,000 bytes per minute. Dhyaan rahe ki 200 per second bilkul alag load hoga, aur 200 bytes traffic rate nahi hai — yeh sab transparent math ke liye baseline assumptions hain.

### Picture, ek deep dive, aur ek trade-off

Diagram mein sirf teen boxes hain: reader `slip_id` desk ko deta hai, desk slip store se ek row padhta hai, aur wahi row wapas aati hai. Extra arrows, doosre stores, ya queue yahan nahi aate kyunki requirement sirf ek read hai — slip 41 bhi isi ID wale path se aati hai.

:::diagram
title: A slip lookup is one read
caption: Reader ek slip id desk ko deta hai. Desk slip store se ek row padhta hai aur wahi row wapas karta hai.
lane: reader | desk | slip store
:::

Apna deep dive ek hi jagah rakho — yahan woh lookup key hai. Aap titles ki poori list scan nahi karte, balki ID se direct point read karte ho: ek ID pe ek row (jisme 8-byte key aur 80-byte title hai). Ek hi jawab mein sharding ya queue jaise doosre deep dives mat kholo; interviewer ne ek feature diya hai, to ek hi decision pe gehraai mein jaao.

Aakhir mein ek concrete trade-off batao. Aap desk pe row cache kar sakte ho taaki agli lookup local aur tez ho jaaye, lekin agar title badal jaaye to cache expire ya invalidate hone tak purani value dikha sakti hai. Library slip title ke liye thodi stale value chal sakti hai (jabki seat booking ke liye nahi chalegi, jo is sawal ka scope hi nahi hai). Ek trade-off bolkar ruk jaao.

Product names is order mein sabse end mein aate hain, jab paanch steps ke baad ek specific kaam ke liye koi tool chahiye ho. "Redis, phir Kafka, phir load balancer" se shuru karna requirements, units, aur diagram sab skip kar deta hai — aur 3-box slip lookup ke liye to queue ki zaroorat hi nahi hai.

| | accha jawab | bura opening |
| --- | --- | --- |
| Pehli line | Kaun maangta hai aur kya wapas aata hai | Product ke naam |
| Numbers | 200 lookups har minute, 1 row, 100 bytes | 200, unit ke bina |
| Picture | Reader, desk, slip store | Naam ki list, koi box nahi |
| Gehraai | Ek deep dive, read by id | Kai topics ek saath |
| Common pitfall | Trade-off bhoolna | Naam se shuru karke ruk jana |

Har baar yahi sequence follow karo: requirements, units ke saath numbers, diagram, ek deep dive, aur ek trade-off. Hamare baseline mein 200 lookups per minute aur ~100 bytes per row (8 + 80 bytes) se 20,000 bytes per minute bante hain; agar load 200 per second ho jaaye to yeh sizing turant badal jaayegi.

## Example

Ek reader slip 41 dhundhta hai. Requirements: use title aur shelf chahiye, ek id pe ek row. Estimates: 200 lookups har minute, 1 row, lagbhag 100 bytes, 20000 bytes har minute. Slip id 8 bytes hai. Title 80 bytes hai. Yeh lesson assumption hai.

Picture: reader desk ko id deta hai, desk store se ek row laata hai. Deep dive: query id se hai, title scan nahi. Trade-off: cache doosri lookup tez karti hai aur title badalne pe purani reh sakti hai. Aap yahin rukte ho. 200 per second mat bolna, kyunki lesson 200 lookups har minute hai. 200 bytes traffic nahi hai.

Bura opening yeh hota: "Redis lagao, phir Kafka, phir load balancer, ho gaya." Usme requirement nahi, unit nahi, picture nahi, aur ek bhi faisla nahi. Naam aakhir mein bhi tab hi aayein jab woh ek kaam serve karen. Is feature ko queue nahi chahiye.

Khud try karo. Candidate kehta hai "traffic 200 hai, store bada hona chahiye." Kya gayab hai?

:::answer
Unit gayab hai. Is lesson mein 200 lookups har minute hain, har ek 1 row, lagbhag 100 bytes, yog 20000 bytes har minute. Slip id 8 bytes aur title 80 bytes isi 100 ke hisse hain. Yeh chhota store hai is assumption pe. Picture, ek deep dive, aur ek trade-off ab bhi baaki hain. 200 akela design nahi hai. 200 per second alag load hota.
:::

## Common mistakes

- Product ke naam se jawab kholna.
- 200 bolna aur unit nahi bolna. 200 per second aur 200 lookups per minute alag hain.
- Picture ke bina seedha tool chunna.
- Ek jawab mein teen deep dive khol dena. 8 bytes aur 80 bytes alag system nahi hain.
- Trade-off chhod dena.
- Company trivia poochhna, jaise kis company ne kaun sa tool banaya.

## Summary

- **Requirements.** Ek reader, ek slip id, aur wapas ek row. Slip 41 isi read ka sample hai. Poori library is scope mein nahi hai.
- **Estimates.** 200 lookups har minute, 1 row, id 8 bytes, title 80 bytes, lagbhag 100 bytes, yog 20000 bytes har minute.
- **Picture.** Reader desk ko id deta hai, desk slip store se ek row laata hai. Queue is read mein nahi hai.
- **Ek deep dive.** Read slip id se hoti hai, title ki poori list scan nahi hoti.
- **Ek trade-off.** Cache tez hai aur purani title dikha sakti hai. 200 per second is lesson ka load nahi hai.

## Practice

1. Candidate kehta hai "Redis lagao, phir Kafka, phir load balancer." Library slip lookup ke liye is jawab ko order mein likho. Product ke naam kahan aate hain?

:::answer
Pehle requirements: ek reader, ek slip id, ek row wapas. Slip 41 isi tarah aati hai. Phir lesson estimates units ke saath: 200 lookups har minute, 1 row, id 8 bytes, title 80 bytes, lagbhag 100 bytes, 20000 bytes har minute. Phir picture: reader, desk, slip store. Phir ek deep dive: read id se. Phir ek trade-off: cache tez hai aur purani ho sakti hai. Product ke naam, agar ab bhi chahiye, trade-off ke baad aate hain, aur sirf us ek kaam ke liye.
:::

2. Candidate kehta hai "traffic 200 hai, isliye store bada chahiye." Is lesson mein aap kya bolte ho?

:::answer
200 ki unit nahi hai. Is lesson mein 200 lookups har minute hain, aur har lookup 1 row hai, lagbhag 100 bytes. Yog 20000 bytes har minute hai, jo is assumption pe chhota store hai. 200 per second doosra load hota. 200 bytes traffic hai hi nahi. Aap picture, id wali deep dive, aur cache wala trade-off bhi bolte ho. Yeh figures lesson assumption hain, kisi company ka traffic nahi.
:::

## Interview Q&A

:::qa
Design ka jawab kis order mein dena chahiye?
---
Pehle requirements, taaki pata ho kaun maangta hai aur kya wapas aata hai. Phir estimates, har number ke saath unit. Phir ek box-and-arrow picture. Phir ek deep dive. Phir ek trade-off. Is lesson ki slip lookup mein yeh paanch hisse kaafi hain. 200 lookups har minute, 1 row, 100 bytes, 20000 bytes har minute. Product ka naam is order ko replace nahi karta. Company trivia, jaise kisne kya banaya, jawab mein nahi aati.
:::

:::qa
200 akela estimate kyun nahi hai?
---
Unit gayab hai. 200 lookups har minute is lesson ka load hai. 200 per second doosra load hota. 200 bytes traffic hai hi nahi. Aap rows bhi bolte ho: har lookup 1 row, slip id 8 bytes, title 80 bytes, lagbhag 100 bytes, yog 20000 bytes har minute. Yeh lesson assumption hai. Kisi company ke dashboard se nahi aaya. Unit badlo to design ka size badal jata hai. Slip 41 bhi isi ek row ki kahani hai.
:::

:::qa
Deep dive ek hi kyun rakhte ho?
---
Interviewer ek feature deta hai aur dekhta hai ki aap ek faisla gehra kar sakte ho ya nahi. Slip lookup pe deep dive yeh hai ki read id se hoti hai, title scan se nahi. Sharding, queue, aur cache teeno khol doge to koi bhi faisla poora nahi hota. Cache ko trade-off mein rakho, deep dive mein nahi, taaki ek hi nuksan clearly bole. 8 bytes aur 80 bytes row ke hisse hain, alag deep dive nahi.
:::

:::qa
Product ke naam se shuru karna kyun bura hai?
---
Naam requirement chhupa deta hai. "Redis, Kafka, load balancer" se sunne wala yeh nahi jaanta ki aap ek slip id se ek row la rahe ho. Is lesson ki picture reader, desk, aur slip store hai. Queue ek row ki read ka kaam nahi karti. 20000 bytes har minute chhota store hai is assumption pe. Naam tab useful hai jab paanch hisse bol chuke ho aur ek tool us ek kaam pe baitha ho. Kis company ne kaun sa naam banaya, yeh sawal nahi hai.
:::
