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

Fee call service tak pahunchne se pehle teen darwazon se guzar sakti hai, aur har darwaza alag cheez dekh sakta hai. Interviewer wahi farq chahta hai: connection, path, aur token. Asli job mein student college network ke bahar se fee window kholta hai. Is lesson mein lamba path 3 hops hai aur seedhi call 1 hop hai. Ek hop ka lesson time 2 ms ho to yeh 6 ms aur 2 ms hai. Yeh numbers assumptions hain. Yeh naapa hua ping nahi hai, aur kisi company ka traffic nahi hai. Load balancer chapter das requests ko 4, 3, aur 3 pehle hi print kar chuka hai. Yeh chapter woh hisaab dobara nahi karta.

## Definition

L4 proxy connection dekhta hai: addresses aur ports. L7 proxy path dekhta hai. API gateway woh L7 darwaza hai jo yeh bhi check karta hai ki kaun call kar raha hai, limit lagata hai, phir aage bhejta hai. Reverse proxy seedha woh box hai jo aage baith kar andar forward karta hai. L4 ya L7 batata hai ki woh box kya padh sakta hai.

College ke gate ko samajh lo. Guard dekhta hai ki aap andar aaye, yahi connection hai, aur aapka form nahi padhta. Andar ka desk dekhta hai ki aap kaun si window chahte ho, fee ya card. Fee ka clerk id check karta hai aur us repeat ko rokta hai jo limit pe pahunch chuka ho.

Chhota example: browser, L4 proxy, gateway, fee service 3 hops hain. Browser seedha fee service tak 1 hop hai. Extra hops 2 hain.

## How it works

### Har hop kya dekh sakta hai

Is lesson ka lamba path fixed hai taaki aap use gin sako. Browser L4 proxy se connection kholta hai. Yeh hop 1 hai. Proxy connection gateway tak forward karta hai. Yeh hop 2 hai. Gateway fee service ko call karta hai. Yeh hop 3 hai. Seedhi call proxy aur gateway ko chhod deti hai, isliye path 1 hop hai. Teen minus ek se 2 extra hops hain.

Is lesson mein har hop 2 ms hai, banaya hua network time taaki count ka unit ho. Teen hops 6 ms hain. Ek hop 2 ms hai. Per-hop time 5 ms karo to wahi paths 15 ms aur 5 ms ho jaate hain. 2 ms campus ka ping nahi hai, aur 6 ms naapa hua page load nahi hai. 6 aur 2 se pehle 3 aur 1 bolo.

L4 hop source address, destination, aur ports padh sakta hai. Woh connection aage bhej sakta hai. Woh `/fee` ya `/card` nahi padh sakta, kyunki path dekhta hi nahi. L4 proxy se yeh maangna ki fee calls ek taraf jayein aur card calls doosri taraf, usse woh fact maangna hai jo uske paas hai hi nahi.

Gateway woh hop hai jiske paas path hai. Woh `/fee` ko fee service bhej sakta hai aur `/card` ko card service. Path ke upar woh token check karta hai aur limit lagata hai. Us limit ka counter kis machine pe rehta hai, yeh agla chapter hai. Yahan gateway sirf woh jagah hai jahan check ek baar, services ke aage, baith sake. Saada L7 proxy path kaat sakta hai aur token chhod sakta hai. Gateway wahi proxy hai, check ke saath.

### Seedha path

Seedha path is lesson mein 1 hop aur 2 ms hai. Phir fee service token khud check karti hai, aur card service ko bhi check karna hoga, warna jo caller service ka address jaanta ho desk ke bagal se nikal jaata hai. Aapne 2 hops bachaye aur check ki copy bana di. Lamba path 2 extra hops isliye kharch karta hai taaki token aur limit ek jagah rahein.

Reverse proxy wahi aage wala box hai. Sirf connection ho to woh L4 hai. Path aur token hon to woh gateway hai.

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

Kaun sa path chunein? 3-hop path jab token aur limit ek baar, aage, rehne chahiye. 1-hop path jab aap maan lo ki har service token check karegi, aur chhoti ginti chahiye. Count ke saath lesson time bolo: ek hop 2 ms, isliye 6 ms ya 2 ms. Machines pe requests rakhna alag chapter tha. Yahan aap sirf yeh kehte ho ki hop kya dekh sakta hai.

## Example

Student bahar se fee window kholta hai.

Lamba path: browser se L4, L4 se gateway, gateway se fee service. Arrows gino. Yeh 3 hops hain. 2 ms each pe is lesson ka network time 6 ms hai. L4 hop connection jaanta hai aur yeh nahi jaanta ki path `/fee` hai. Gateway `/fee` padhta hai, token check karta hai, limit lagata hai, aur tab service ko call karta hai.

Seedha path: browser se fee service. Yeh 1 hop aur 2 ms hai. Service ko token check karna hoga, kyunki gateway path pe tha hi nahi. Card service ko bhi wahi check chahiye agar woh seedha pahunch mein ho. Bachat 2 hops hai. Keemat copy ki hui check hai.

Khud try karo. L4 proxy hata do aur gateway rakho, to browser se fee service tak kitne hops hain?

:::answer
2. Browser gateway ko call karta hai, aur gateway fee service ko. 2 ms per hop pe lesson time 4 ms hai. L4 hop wahi tha jo path nahi padh sakta tha, isliye use hatane se token check nahi hatti.
:::

## Common mistakes

- L4 proxy se `/fee` aur `/card` route karne ko kehna. Woh connection dekhta hai, path nahi.
- 6 ms ko naapa hua page load kehna. Yeh 3 hops times lesson time 2 ms hai.
- Token check har service mein bhi rakhna aur gateway pe bhi, phir do alag jawab dena.
- Load balancer wala spread dubara khinchna. Woh chapter 4, 3, aur 3 pehle hi print kar chuka hai.
- Alag proxy box jodna jab L4 hop ya gateway pehle se wahi box ho.

## Summary

- **Teen hops.** Browser, L4 proxy, gateway, aur fee service lambe path pe 3 hops hain.
- **Ek hop.** Fee service ki seedhi call 1 hop hai, aur service token check karti hai.
- **L4.** Woh hop address aur port dekhta hai, aur path nahi padhta.
- **Gateway.** Woh path padhta hai, token check karta hai, limit lagata hai, phir aage bhejta hai.
- **Assumption.** 2 ms per hop pe paths 6 ms aur 2 ms hain. 2 ms badlo to dono products badalte hain.

## Practice

1. Fee call pe L4 hop kya padh sakta hai, aur kya uske paas nahi hai?

:::answer
Woh addresses aur ports padh sakta hai, yahi connection hai. Woh `/fee` ya `/card` nahi padhta. Fee service aur card service ka split us hop se hota hai jo path dekhe, is lesson mein gateway.
:::

2. Seedha path is lesson mein 2 ms kyun hai, aur aapne kya chhoda?

:::answer
Ek hop times 2 ms se 2 ms banta hai. Aapne ek darwaza chhoda. Fee service ko token khud check karna hoga, aur har us service ko bhi jise caller seedha chhu sake. Lamba path 2 extra hops isliye kharch karta hai taaki check ek jagah rahe.
:::

## Interview Q&A

:::qa
Is lesson mein L4 aur L7 ka farq kya hai?
---
L4 connection dekhta hai, addresses aur ports, aur us connection ko aage bhej sakta hai. Woh `/fee` nahi dekhta. L7 host aur path dekhta hai, isliye `/fee` aur `/card` alag services ko ja sakte hain. Is lesson mein gateway woh L7 hop hai jo token bhi check karta hai aur limit lagata hai. L4 proxy aur us gateway wala lamba path 3 hops hai.
:::

:::qa
6 ms aur 2 ms kahan se aate hain?
---
Is lesson mein har hop 2 ms hai, ek assumption, campus ka ping nahi. Lambe path pe 3 hops hain, isliye 3 times 2 se 6 ms. Seedhe path pe 1 hop hai, isliye 2 ms. Extra hops 2 hain. Hop ko 5 ms karo to wahi paths 15 ms aur 5 ms ho jaate hain. Product se pehle hop count bolo.
:::

:::qa
Auth gateway pe kyun rakhte ho?
---
Taaki token ek baar check ho, fee service aur card service ke aage. 1 hop ki seedhi call us darwaze ko chhod deti hai, aur har service ko token check karna hoga warna caller bagal se nikal jaata hai. Ek darwaze ki keemat extra hops hain, is lesson mein 2, aur 2 ms each pe 4 ms. Limit usi darwaze pe baith sakti hai. Agla chapter poochta hai ki count kis machine ko yaad rehti hai.
:::

:::qa
Is lesson mein reverse proxy kya hai?
---
Yeh woh box hai jo aage baith kar andar forward karta hai. Sirf connection ho to yeh L4 hop hai. Path ho to yeh L7 hop hai, aur token check ke saath yeh gateway hai. Naam rakhne ke liye chautha box nahi jodte. Load balancer chapter pehle hi bata chuka hai ki calls machines pe kaise jaati hain. Yeh chapter sirf yeh kehta hai ki har hop kya padh sakta hai.
:::
