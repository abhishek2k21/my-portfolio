---
title: Monolith aur services
slug: monolith-and-services
section: system-design
description: Ek program gate se 1 hop hai. Fee aur card alag deploy pe path 2 hops ho jaata hai.
tags: [monolith, services]
template: concept
code: none
---

## Why it matters

Ek hi program ship karoge to fee aur card ek saath jaate hain. Do program banaoge to beech mein ek extra network call aati hai. Interviewer pehle wala hop aur baad wala hop chahta hai, aur yeh bhi ki split ki wajah kya hai. Asli job mein ek team jab ek build ship karti hai, doosra program usi din ka fayda nahi deta. Is lesson mein pehle path 1 hop hai aur baad mein 2 hops. Ek hop 4 ms maana hai, isliye 4 ms aur 8 ms. Yeh numbers assumption hain. Yeh kisi company ki naapi hui layout nahi hai.

## Definition

Monolith ek deployable program hai. Service alag program hai, apni deploy ke saath. Fee aur card jab usi monolith ke methods hon, network ka hop sirf gate se us program tak hai. Andar ki call memory mein hoti hai, isliye uski network ginti 0 hai. Split tab hota hai jab woh do hisse alag din deploy hone chahiye. Tab gate fee service ko call karta hai, aur fee service card service ko.

Chhota example: split se pehle 1 hop, baad mein 2 hops. Joda hua hop 1 hai. Is lesson ke 4 ms pe pehle 4 ms hain aur baad mein 8 ms.

## How it works

### Ek process

Jab ek team ek build ship kare, ek monolith rakho. Gate us program tak 1 hop mein pahunchta hai. Hop yahan ek network step hai, ek program se agle program tak. Andar fee method card method ko usi process ki memory mein call karta hai. Woh call hop nahi hai, isliye andar ki ginti 0 hai. Jo pooche "kya main borrow kar sakta hoon", use dono jawab usi program se milte hain. Ek deploy dono ko ship karti hai. Deploy ka matlab hai us program ki nayi build nikalna.

Card code ka bug fee screen ko bhi rok sakta hai, kyunki dono ek process share karte hain. Yahi saanjhi kismat saath rehne ki keemat hai. Jeet ek hop aur ek deploy hai. Do naam ek program se chhote nahi hote. Chhota lagne ke liye split mat karo.

Is lesson mein network hop 4 ms hai taaki count ka unit ho. Ek hop 4 ms hai. Andar ki method call is model mein network time nahi jodti. 4 ms kisi desk ka timer nahi hai. Use 3 ms karo to ek-program path 3 ms ho jaata hai. Milliseconds se pehle hop count bolo. Unit bolo, phir number.

### Split

Aap tab split karte ho jab deploys alag honi chahiye. Fee window Tuesday ko ship honi chahiye, aur card window Monday ki build pe rehni chahiye. Do services yeh kar sakti hain, kyunki har service ki apni deploy hai. Ek monolith nahi kar sakta, kyunki ek deploy dono ko hilata hai. Split ke baad path gate se fee service hai, yeh 1 hop, aur fee service se card service, yeh doosra hop. Path 2 hops hai. 4 ms each pe lesson time 8 ms hai. Joda hua hop 1 hai, aur joda hua time 4 ms hai.

Aap in-memory call bhi kho dete ho. Fee update aur card update ab ek process ke andar ek database commit nahi hain. Baad ka chapter us write ko le sakta hai jo dono services ko chhue. Yeh chapter sirf hop ginta hai. "Microservices" sirf is split ka naam hai. Yeh lesson yeh claim nahi karta ki koi company woh shape chalati hai. Numbers yeh hain: pehle 1 hop, baad mein 2 hops, har ek 4 ms.

Card service fail ho to borrow ka jawab fail ho sakta hai, bhale fee process up ho. Yahi doosri side hai shared process chhodne ki. Split se pehle woh bug dono screens ko rokta tha. Split ke baad woh bug sirf card path ko rokta hai, aur naya nuksan yeh hai ki beech ki call toot sakti hai. Dono keemat ek saath bolo.

:::diagram
title: Do offices ek walk jodti hain
caption: Ek office fee aur card ka jawab ek visit mein deta hai. Split ke baad fee office card office ko call karta hai, aur wahi walk extra hop hai.
lane: college gate | fee office | card office
:::

| | one process | split services |
| --- | --- | --- |
| Kya hai | Fee aur card ek deploy mein | Do deploys jo ek doosre ko call karein |
| Syntax | process ke andar method call | fee se card tak network call |
| Kab use karo | Ek team ek build ship kare | Fee window akeli deploy honi chahiye |
| Performance ya memory | Gate se 1 hop, yahan 4 ms | Path pe 2 hops, yahan 8 ms |
| Common pitfall | Pehle din split, jab team ek ho | Split ke baad jude hop ko bhoolna |

Kaun si shape chunein? Ek monolith jab team ek ho aur deploys ek hon. Split jab Tuesday ki fee build Monday ki card build ko na hilaye. Hops us wajah ke saath bolo: pehle 1, baad mein 2, aur is lesson ke hop time pe 4 ms jude. Card ka bug jo fee screen roke, woh wajah baad mein split ki ho sakti hai. Yeh wajah nahi jab ek team ek build ship kar rahi ho.

## Example

Monday ko fee aur card ek hi program mein jawab dete hain.

Split se pehle caller ek monolith tak pahunchta hai. Yeh 1 hop hai. Fee method card method ko usi process mein call karta hai, isliye aap 0 network hops jodte ho. 4 ms per hop pe path 4 ms hai. Tuesday ka ek deploy fee code aur card code dono ko hilata hai. Yeh theek hai jab ek team dono ki maalik ho. Andar ki call ka time is model mein 0 hai, chahe method kitni bhi mehnat kare. Network ginti alag hai. CPU ginti alag hai. Dono ko ek number mat banao.

Split ke baad fee team Tuesday ko ship karti hai aur card team nahi. Gate fee service ko call karta hai, 1 hop, aur fee service card service ko, 1 hop. Path 2 hops aur is lesson mein 8 ms hai. Joda hua hop wahi call hai jo Monday ko memory mein thi. 8 ms ko naapi hui latency mat kaho. Yeh 2 times 4 ms hai. Hop time 3 ms karo to path 6 ms ho jaata hai. Pehle 2 hops bolo, phir milliseconds.

Khud try karo. Agla path gate, fee, card, phir notice service ho, to kitne hops hain?

:::answer
3. Har arrow ek hop hai: gate se fee, fee se card, card se notice. Ek-program path phir bhi 1 hop hai. Is lesson ka 4 ms chain ko 12 ms banayega. Chapter ka apna split 2 hops pe rukta hai, fee card ko call karta hai.
:::

## Common mistakes

- Pehle din split karna kyunki do naam ek program se chhote lagen.
- 8 ms ko naapi hui latency kehna. Yeh 2 hops times lesson time 4 ms hai.
- Monolith ka andar bhoolna. Wahan fee se card ki call network hop nahi hai.
- Yeh claim karna ki koi company yeh split chalati hai. Yeh lesson sirf 1 hop aur 2 hops ginta hai.
- Yahan saga kholna. Paar wali write baad ke chapter ki hai. Hop gino.

## Summary

- **Ek program.** Monolith ek deployable program hai, gate se 1 hop, jab ek team ek build ship kare.
- **Andar.** Fee method card method ko memory mein call karta hai, isliye woh call 0 network hops jodti hai.
- **Service.** Service alag program hai, apni deploy ke saath, isliye Tuesday ki fee build card ko nahi hilati.
- **Do hops.** Split ke baad path gate se fee se card hai, yahan 2 hops aur 8 ms.
- **Assumption.** 4 ms hop time badla ja sakta hai. Pehle 1 hop aur 2 hops bolo.

## Practice

1. Split se pehle hop count kya hai, aur program ke andar network hop kya hai?

:::answer
Gate se ek monolith 1 hop hai. Andar fee method card method ko memory mein call karta hai, isliye andar ka network hop 0 hai. 4 ms per hop pe path 4 ms hai. Ek deploy phir bhi dono ko hilata hai, kyunki dono ek hi program hain.
:::

2. Alag deploy calendar doosre hop ko kyun justify karta hai?

:::answer
Fee window Tuesday ko ship honi chahiye jab card window Monday ki build pe rahe. Ek monolith ka ek deploy hai, isliye woh dono ko hilata hai. Do services alag ship kar sakti hain, kyunki har ek ki apni deploy hai. Path 2 hops ho jaata hai, aur yeh lesson us naye hop ke liye 4 ms jodta hai.
:::

## Interview Q&A

:::qa
Monolith kab rakhte ho?
---
Jab ek team ek build ship kare. Monolith ek deployable program hai, aur fee aur card usi program ke methods rehte hain. Gate us program tak 1 hop mein pahunchta hai, aur fee method card method ko 0 network hops se call karta hai. 4 ms per hop pe path 4 ms hai. Card ka bug fee screen rok sakta hai, kyunki woh process share karte hain. Yahi saanjhi kismat theek hai jab deploys alag nahi. Chhota lagne ke liye split nahi karte.
:::

:::qa
Split kab karte ho, aur path kya banta hai?
---
Jab deploys alag honi chahiye. Service alag program hai, apni deploy ke saath, isliye Tuesday ki fee build Monday ki card build ko nahi hilati. Gate phir fee service ko call karta hai, aur fee service card service ko. Woh path 2 hops hai. 4 ms per hop pe yeh 8 ms hai. Joda hua hop 1 hai aur joda hua time 4 ms hai. 4 ms aur hop counts dono lesson assumptions hain, naapi hui walk nahi, aur kisi company ka layout nahi.
:::

:::qa
Split ke baad in-memory call ki kya keemat gayi?
---
Fee update aur card update ab ek process ke andar ek commit nahi hain. Yeh chapter badal nahi banata. Baad ka chapter us write ko le sakta hai jo dono services ko chhue. Yahan aap sirf joda hua hop ginte ho, 1 se 2. Agar aap 2 hops nahi keh sakte, split ab bhi bina keemat ki drawing hai. Andar ki call 0 network hops thi. Ab woh 1 hop hai.
:::

:::qa
"Microservices" akela wajah kyun nahi hai?
---
Yeh split ka naam hai, naap nahi. Yeh lesson yeh claim nahi karta ki koi company woh shape use karti hai. Split ki wajah woh deploy hai jo alag honi chahiye. Keemat hop hai, is path mein 1 extra, lesson ke hop time pe 4 ms. Ek team aur ek calendar ek monolith mein rehte hain, 1 hop pe. Naam se pehle calendar bolo, phir 1 hop aur 2 hops.
:::
