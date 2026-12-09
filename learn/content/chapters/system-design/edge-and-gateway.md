---
title: Proxy aur gateway
slug: edge-and-gateway
section: system-design
description: L4 proxy aur gateway wala path 3 hops hai, aur fee service ki seedhi call 1 hop hai.
tags: [proxy, gateway]
template: concept
code: none
---

## Why it matters

Ek call service tak pahunchne se pehle kai hops se guzar sakti hai, aur har hop alag cheez padh sakta hai. Interviewer wahi farq chahta hai: connection, path, aur token. Asli job mein caller network ke bahar se fee window kholta hai, aur aage ka darwaza decide karta hai ki woh kya dekh sakta hai. Is lesson mein lamba path 3 hops hai aur seedhi call 1 hop hai. Ek hop ka lesson time 2 ms ho to yeh 6 ms aur 2 ms hai. Yeh numbers lesson assumptions hain jinhe aap badal sakte ho.

## Definition

L4 proxy connection dekhta hai: addresses aur ports. L7 proxy path dekhta hai. API gateway woh L7 darwaza hai jo yeh bhi check karta hai ki kaun call kar raha hai, limit lagata hai, phir aage bhejta hai. Reverse proxy woh box hai jo aage baith kar andar forward karta hai. L4 ya L7 batata hai ki woh box kya padh sakta hai.

Chhota example: browser, L4 proxy, gateway, aur fee service 3 hops hain. Browser seedha fee service tak 1 hop hai. Extra hops 2 hain.

## How it works

### Har hop kya dekh sakta hai

Is lesson ka lamba path fixed hai taaki aap use gin sako. Browser L4 proxy se connection kholta hai. Yeh hop 1 hai. Proxy connection gateway tak forward karta hai. Yeh hop 2 hai. Gateway fee service ko call karta hai. Yeh hop 3 hai. Seedhi call proxy aur gateway ko chhod deti hai, isliye path 1 hop hai. Teen minus ek se 2 extra hops hain.

Is lesson mein har hop 2 ms hai, banaya hua network time taaki count ka unit ho. Teen hops 6 ms hain. Ek hop 2 ms hai. Per-hop time 5 ms karo to wahi paths 15 ms aur 5 ms ho jaate hain. 2 ms lesson time hai. 6 ms us time ka 3 guna hai. 6 aur 2 se pehle 3 aur 1 bolo.

L4 hop source address, destination, aur ports padh sakta hai. Woh connection aage bhej sakta hai. Woh `/fee` ya `/card` nahi padhta, kyunki path dekhta hi nahi. L4 proxy se yeh maangna ki fee calls ek taraf jayein aur card calls doosri taraf, usse woh fact maangna hai jo uske paas hai hi nahi.

Gateway woh hop hai jiske paas path hai. Woh `/fee` ko fee service bhej sakta hai aur `/card` ko card service. Path ke upar woh token check karta hai aur limit lagata hai. Us limit ka counter kis machine pe rehta hai, yeh agla chapter hai. Yahan gateway woh jagah hai jahan check ek baar, services ke aage, baith sake. Saada L7 proxy path kaat sakta hai aur token chhod sakta hai. Gateway wahi proxy hai, check ke saath.

### Seedha path

Seedha path is lesson mein 1 hop aur 2 ms hai. Phir fee service token khud check karti hai, kyunki gateway chhoot gaya. Card service ko bhi wahi check chahiye agar caller use seedha chhu sake. Aapne 2 hops bachaye aur check ki copy bana di. Lamba path woh extra hops isliye kharch karta hai taaki token aur limit ek jagah rahein. 2 ms per hop pe woh 2 extra hops 4 ms hain.

Reverse proxy wahi aage wala box hai. Sirf connection ho to woh L4 hop hai. Path aur token hon to woh gateway hai. Load balancer chapter pehle hi spread 4, 3, aur 3 print kar chuka hai. Yeh chapter batata hai ki har hop kya padh sakta hai.

:::diagram
title: Gate, path, aur token
caption: L4 proxy sirf connection dekhta hai. Gateway path padhta hai, token check karta hai, aur uske baad hi fee service ko call karta hai.
lane: college gate | path desk | fee service
:::

| | L4 proxy | L7 path | API gateway |
| --- | --- | --- | --- |
| Kya hai | Hop jo connection dekhe | Hop jo path dekhe | L7 hop jo auth aur limit jode |
| Syntax | address aur port | host aur path, jaise /fee | token check karo, phir aage bhejo |
| Kab use karo | Sirf connection modni ho | /fee aur /card alag hone chahiye | Darwaza yeh jaane ki kaun call kar raha hai |
| Performance ya memory | 3 mein se 1 hop, path parse nahi | Apne hop pe path padhta hai | Check unhi 3 hops ke andar baithta hai |
| Common pitfall | Usse /fee padhne ki ummeed | Path kaatna aur token chhod dena | Seedhi call jo is darwaze se mile hi nahi |

3-hop path tab chuno jab token aur limit ek baar, aage, rehne chahiye. 1-hop path tab chuno jab har service token check kare. 2 ms per hop pe paths 6 ms ya 2 ms hain. 5 ms per hop pe woh 15 ms aur 5 ms hain. Spread 4, 3, aur 3 pichhle chapter ka hai.

## Example

Caller bahar se fee window kholta hai.

Lamba path: browser se L4, L4 se gateway, gateway se fee service. Arrows gino. Yeh 3 hops hain. 2 ms each pe is lesson ka network time 6 ms hai. L4 hop connection jaanta hai aur yeh nahi jaanta ki path `/fee` hai. Gateway `/fee` padhta hai, token check karta hai, limit lagata hai, aur tab service ko call karta hai.

Seedha path: browser se fee service. Yeh 1 hop aur 2 ms hai. Service ko token check karna hoga, kyunki gateway path pe tha hi nahi. Bachat 2 hops hai, jo 2 ms each pe 4 ms hai. Keemat copy ki hui check hai. Sirf L4 proxy hatao to path browser se gateway se fee service hai, jo 2 hops aur 4 ms hai. Token check rehta hai, kyunki gateway raha.

Khud try karo. L4 proxy hata do aur gateway rakho, to browser se fee service tak kitne hops hain?

:::answer
2. Browser gateway ko call karta hai, aur gateway fee service ko. 2 ms per hop pe lesson time 4 ms hai. L4 hop wahi tha jo path nahi padh sakta tha, isliye use hatane se token check nahi hatti. L4 proxy rahe to poora lamba path 3 hops aur 6 ms hai.
:::

## Common mistakes

- L4 proxy se `/fee` aur `/card` route karne ko kehna. Woh connection dekhta hai, path nahi.
- 6 ms ko naapa hua page load kehna. Yeh 3 hops times lesson time 2 ms hai. 5 ms per hop pe wahi path 15 ms hai.
- Token check har service mein bhi rakhna aur gateway pe bhi, phir do alag jawab dena.
- Load balancer wala spread dubara khinchna. Woh chapter 4, 3, aur 3 pehle hi print kar chuka hai.
- Alag proxy box jodna jab L4 hop ya gateway pehle se wahi box ho.

## Summary

- **Teen hops.** Browser, L4 proxy, gateway, aur fee service lambe path pe 3 hops hain, aur 2 ms each pe yeh 6 ms hai.
- **Ek hop.** Fee service ki seedhi call 1 hop aur 2 ms hai, aur service token check karti hai. Extra hops 2 hain, jo 4 ms hai.
- **L4.** Woh hop address aur port dekhta hai. Woh `/fee` ya `/card` nahi padhta.
- **Gateway.** Woh path padhta hai, token check karta hai, limit lagata hai, phir aage bhejta hai. Saada L7 split token chhod sakta hai.
- **Assumption.** 2 ms per hop pe paths 6 ms aur 2 ms hain. 5 ms pe woh 15 ms aur 5 ms hain. Spread 4, 3, aur 3 pichhle chapter mein rehta hai.

Agla chapter rate limit hai: ek cap ki kitni requests ek caller time ki ek khidki mein kar sake.

## Practice

1. Fee call pe L4 hop kya padh sakta hai, aur kya uske paas nahi hai?

:::answer
Woh addresses aur ports padh sakta hai, yahi connection hai. Woh `/fee` ya `/card` nahi padhta. Fee service aur card service ka split us hop se hota hai jo path dekhe, is lesson mein gateway. Lambe path pe woh L4 hop 3 mein se 1 hai, aur poora path 2 ms per hop pe 6 ms hai.
:::

2. Seedha path is lesson mein 2 ms kyun hai, aur aapne kya chhoda?

:::answer
Ek hop times 2 ms se 2 ms banta hai. Aapne ek darwaza chhoda. Fee service ko token khud check karna hoga, aur har us service ko bhi jise caller seedha chhu sake. Lamba path 2 extra hops isliye kharch karta hai taaki check ek jagah rahe. Woh 2 hops 2 ms each pe 4 ms hain. 5 ms per hop pe seedha path 5 ms hoga aur lamba path 15 ms.
:::

## Interview Q&A

:::qa
Is lesson mein L4 aur L7 ka farq kya hai?
---
L4 connection dekhta hai, addresses aur ports, aur us connection ko aage bhej sakta hai. Woh `/fee` nahi dekhta. L7 host aur path dekhta hai, isliye `/fee` aur `/card` alag services ko ja sakte hain. Is lesson mein gateway woh L7 hop hai jo token bhi check karta hai aur limit lagata hai. L4 proxy aur us gateway wala lamba path 3 hops hai, jo 2 ms per hop pe 6 ms hai.
:::

:::qa
6 ms aur 2 ms kahan se aate hain?
---
Is lesson mein har hop 2 ms hai, ek assumption, naape hue ping se alag. Lambe path pe 3 hops hain, isliye 3 times 2 se 6 ms. Seedhe path pe 1 hop hai, isliye 2 ms. Extra hops 2 hain, jo 4 ms hai. Hop ko 5 ms karo to wahi paths 15 ms aur 5 ms ho jaate hain. Product se pehle hop count bolo. Sirf L4 proxy hatane pe 2 hops rehte hain.
:::

:::qa
Auth gateway pe kyun rakhte ho?
---
Taaki token ek baar check ho, fee service aur card service ke aage. 1 hop ki seedhi call us darwaze ko chhod deti hai, aur har service ko token check karna hoga warna caller bagal se nikal jaata hai. Ek darwaze ki keemat extra hops hain, is lesson mein 2, aur 2 ms each pe 4 ms. Limit usi darwaze pe baith sakti hai. Agla chapter poochta hai ki count kis machine ko yaad rehti hai. Yeh chapter 4, 3, aur 3 wala spread dobara nahi karta.
:::

:::qa
Is lesson mein reverse proxy kya hai?
---
Yeh woh box hai jo aage baith kar andar forward karta hai. Sirf connection ho to yeh L4 hop hai. Path aur token check ke saath yeh gateway hai. Load balancer chapter pehle hi 4, 3, aur 3 print kar chuka hai. Yeh chapter batata hai ki har hop kya padh sakta hai, aur lamba path 6 ms ka hai jab har hop 2 ms ho.
:::
