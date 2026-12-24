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

Ek request backend service tak pahunchne se pehle kai network hops se guzar sakti hai, aur har hop alag cheez inspect kar sakta hai. System design interview mein aapko yahi separation clear samjhana hota hai: kaun sirf connection dekhta hai, kaun URL path padhta hai, aur kaun auth token validate karta hai. Asli production system mein jab bahar se koi caller fee page kholta hai, to edge layer decide karti hai ki application code tak jaane se pehle kya check ya block karna hai. Is lesson mein hum 3-hop edge path aur 1-hop direct call ko compare karte hain. Agar har hop mein 2 ms lagen, to yeh 6 ms aur 2 ms banta hai — yeh baseline assumptions hain jinhe aap apne network ke hisaab se badal sakte ho.

## Definition

**L4 proxy** transport layer pe kaam karta hai aur sirf connection metadata dekhta hai: source aur destination IP addresses aur ports. **L7 proxy** application layer pe kaam karta hai aur HTTP host aur URL path padh sakta hai. **API gateway** ek L7 entry point hai jo iske aage badhkar caller ka token verify karta hai, rate limit lagata hai, aur phir request forward karta hai. **Reverse proxy** ek general term hai us front-facing box ke liye jo bahar ki traffic lekar andar services ko bhejta hai — L4 ya L7 hone se decide hota hai ki woh kya padh sakta hai.

Ek chhota example dekho: browser → L4 proxy → API gateway → fee service 3 hops hain, jabki browser se seedha fee service tak call sirf 1 hop hai — yaani 2 extra hops ka farq.

## How it works

### Har hop kya dekh sakta hai

Is lesson mein 3-hop path fixed hai taaki aap network overhead aasani se gin sako. Pehle browser L4 proxy ke saath TCP connection kholta hai (hop 1). Phir L4 proxy us connection ko API gateway tak forward karta hai (hop 2). Aakhir mein gateway upstream fee service ko call karta hai (hop 3). Iske opposite, direct call dono intermediaries ko skip karke 1 hop mein service tak pahunchti hai, yaani 2 hops bachte hain.

Agar hum maan lein ki har hop mein 2 ms lagta hai, to 3-hop path 6 ms leta hai aur 1-hop direct path 2 ms. Agar aapke network mein per-hop time 5 ms ho, to yahi paths 15 ms aur 5 ms ho jaate hain. Hamesha multiplication se pehle hop count (3 vs 1) clear bolo.

Kyunki L4 proxy sirf source/destination IPs aur ports dekhta hai, woh URL mein `/fee` ya `/card` nahi padh sakta. L4 proxy se yeh expect karna ki woh `/fee` calls ek service aur `/card` calls doosri service ko bheje, usse woh data maangna hai jo woh parse hi nahi karta.

Doosri taraf, API gateway HTTP terminate karta hai aur poora path dekhta hai. Woh `/fee` ko fee service aur `/card` ko card service bhej sakta hai, aur saath hi caller ka token verify karke rate limit bhi laga sakta hai (limit ka counter kis machine pe rehta hai, yeh hum agle chapter mein dekhenge). Ek plain L7 proxy bina auth check ke sirf path split kar sakti hai, jabki API gateway routing aur security checks dono ko services ke aage ek jagah centralize karta hai.

### Seedha path aur uska trade-off

1-hop direct path is baseline mein sirf 2 ms leta hai, jisse 2 hops (4 ms) bachte hain. Lekin kyunki gateway bypass ho gaya, fee service ko auth token khud check karna padta hai — aur card service ya kisi bhi directly reachable service ko bhi wahi check lagana padega. Lamba path woh 2 extra hops isliye kharch karta hai taaki token check aur rate limit har service mein duplicate hone ke bajaye ek jagah rahein.

Yaad rakho ki "reverse proxy" sirf front-facing role ka naam hai: agar woh sirf IP aur port dekh kar connection forward kare to L4 hop hai, aur agar path aur token check kare to API gateway hai. (Pichhle chapter ka 4, 3, aur 3 wala load-balancer spread in darwazon ke peeche ab bhi waise hi kaam karta hai; yeh chapter batata hai ki har hop kya padh sakta hai.)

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
