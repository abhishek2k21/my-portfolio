---
title: Monolith aur services
slug: monolith-and-services
section: system-design
description: Ek process gate se 1 hop hai, aur fee aur card ka split path ko 2 hops bana deta hai.
tags: [monolith, services]
template: concept
code: none
---

## Why it matters

Split tab tak chhota lagta hai jab tak aap tukdon ke beech ki walk nahi ginte. Interviewer split se pehle ka hop aur split ke baad ka hop chahta hai, aur wajah bhi ki aap split kyun karte ho. Asli job mein ek college office fee aur library card sambhalta hai jab ek team ek build ship karti hai. Is lesson mein gate se us process tak 1 hop hai. Split ke baad gate fee service ko call karta hai aur fee service card service ko, isliye path 2 hops hai. Ek hop ka lesson time 4 ms ho to yeh 4 ms aur 8 ms hai. Yeh numbers assumptions hain. Yeh office ki naapi hui walk nahi hai, aur yeh lesson yeh claim nahi karta ki koi company aisa split chalati hai.

## Definition

Monolith ek process aur ek deploy hai. Fee aur card uske andar method calls hain, isliye network hop sirf gate se us process tak hai. Split fee aur card ko do processes mein tab rakhta hai jab dono alag din deploy hone chahiye. Nayi keemat unke beech ka network hop hai.

Ek college office ko samajh lo. Wahi desk fee ka sawal aur card ka sawal ek visit mein jawab deta hai. Doosra office tab kholta hai jab dono desks ke ghante alag din badalne chahiye. Offices ke beech ki walk hop hai.

Chhota example: split se pehle path 1 hop hai. Baad mein path 2 hops hai. Joda hua hop 1 hai.

## How it works

### Ek process

Jab ek team ek build ship kare, ek process rakho. Gate us process tak 1 hop mein pahunchta hai. Andar fee method card method ko memory mein call karta hai. Woh call network hop nahi hai, isliye andar ki ginti 0 hai. Jo student pooche "kya main borrow kar sakta hoon", use dono jawab usi process se milte hain. Ek deploy dono ko ship karta hai. Card code ka bug fee screen ko bhi rok sakta hai, kyunki woh process share karte hain. Yahi saanjhi kismat saath rehne ki keemat hai. Jeet ek hop aur ek deploy hai.

Is lesson mein network hop 4 ms hai taaki count ka unit ho. Ek hop 4 ms hai. Andar ki method call is model mein network time nahi jodti. 4 ms office ka timer nahi hai. Use 3 ms karo to ek-process path 3 ms ho jaata hai. Milliseconds se pehle hop count bolo.

### Split

Aap tab split karte ho jab deploys alag hone chahiye. Fee window Tuesday ko ship honi chahiye, aur card window Monday ki build pe rehni chahiye. Do deploys yeh kar sakte hain. Ek process nahi kar sakta, kyunki ek deploy dono ko hilata hai. Split ke baad path gate se fee service hai, yeh 1 hop, aur fee service se card service, yeh doosra hop. Path 2 hops hai. 4 ms each pe lesson time 8 ms hai. Joda hua hop 1 hai, aur joda hua time 4 ms hai.

Aap in-memory call bhi kho dete ho. Fee update aur card update ab ek process ke andar ek database commit nahi hain. Baad ka chapter us write ko le sakta hai jo dono services ko chhue. Yeh chapter sirf hop ginta hai. "Microservices" sirf is split ka naam hai. Yeh lesson yeh claim nahi karta ki koi company woh shape chalati hai. Numbers yeh hain: pehle 1 hop, baad mein 2 hops, har ek 4 ms.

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

Kaun si shape chunein? Ek process jab team ek ho aur deploys ek hon. Split jab Tuesday ki fee build Monday ki card build ko na hilaye. Hops us wajah ke saath bolo: pehle 1, baad mein 2, aur is lesson ke hop time pe 4 ms jude. Card ka bug jo fee screen roke, woh wajah baad mein split ki ho sakti hai, aur yeh wajah nahi jab ek team ek build ship kar rahi ho.

## Example

Monday ka office fee aur card dono ke jawab deta hai.

Split se pehle student ek process tak pahunchta hai. Yeh 1 hop hai. Fee method card method ko usi process mein call karta hai, isliye aap 0 network hops jodte ho. 4 ms per hop pe path 4 ms hai. Tuesday ka ek deploy fee code aur card code dono ko hilata hai. Yeh theek hai jab ek team dono ki maalik ho.

Split ke baad fee team Tuesday ko ship karti hai aur card team nahi. Gate fee service ko call karta hai, 1 hop, aur fee service card service ko, 1 hop. Path 2 hops aur is lesson mein 8 ms hai. Joda hua hop wahi walk hai jo Monday ko nahi thi. Card service fail ho to borrow ka jawab fail ho sakta hai, bhale fee process up ho. Yahi doosri side hai shared process chhodne ki.

Khud try karo. Agla split path gate, fee, card, phir notice service ho, to kitne hops hain?

:::answer
3. Har arrow ek hop hai: gate se fee, fee se card, card se notice. Ek-process path phir bhi 1 hop hai. Is lesson ka 4 ms chain ko 12 ms banayega. Chapter ka apna split 2 hops pe rukta hai, fee card ko call karta hai.
:::

## Common mistakes

- Pehle din split karna kyunki do naam ek process se chhote lagen.
- 8 ms ko office ki naapi hui latency kehna. Yeh 2 hops times lesson time 4 ms hai.
- Monolith ka andar bhoolna: wahan fee se card ki call network hop nahi hai.
- Yeh claim karna ki koi company yeh split chalati hai. Yeh lesson sirf 1 hop aur 2 hops ginta hai.
- Yahan saga kholna. Paar wali write baad ke chapter ki hai. Hop gino.

## Summary

- **Ek process.** Ek team aur ek deploy fee aur card ko ek process mein rakhte hain, gate se 1 hop.
- **Andar.** Fee method card method ko memory mein call karta hai, isliye woh call 0 network hops jodti hai.
- **Split.** Tab split karo jab fee deploy hile aur card deploy ruki rahe.
- **Do hops.** Split ke baad path gate se fee se card hai, yahan 2 hops aur 8 ms.
- **Assumption.** 4 ms hop time badla ja sakta hai. Pehle 1 hop aur 2 hops bolo.

## Practice

1. Split se pehle hop count kya hai, aur process ke andar network hop kya hai?

:::answer
Gate se ek process 1 hop hai. Andar fee method card method ko memory mein call karta hai, isliye andar ka network hop 0 hai. 4 ms per hop pe path 4 ms hai. Ek deploy phir bhi dono ko hilata hai.
:::

2. Alag deploy calendar doosre hop ko kyun justify karta hai?

:::answer
Fee window Tuesday ko ship honi chahiye jab card window Monday ki build pe rahe. Ek process ka ek deploy hai, isliye woh dono ko hilata hai. Do processes alag ship kar sakte hain. Path 2 hops ho jaata hai, aur yeh lesson us naye hop ke liye 4 ms jodta hai.
:::

## Interview Q&A

:::qa
Monolith kab rakhte ho?
---
Jab ek team ek build ship kare. Fee aur card ek process ke methods rehte hain. Gate us process tak 1 hop mein pahunchta hai, aur fee method card method ko 0 network hops se call karta hai. 4 ms per hop pe path 4 ms hai. Card ka bug fee screen rok sakta hai, kyunki woh process share karte hain. Yahi saanjhi kismat theek hai jab deploys alag nahi. Chhota lagne ke liye split nahi karte.
:::

:::qa
Split kab karte ho, aur path kya banta hai?
---
Jab deploys alag hone chahiye. Tuesday ki fee build Monday ki card build ko nahi hilaani chahiye. Gate phir fee service ko call karta hai, aur fee service card service ko. Woh path 2 hops hai. 4 ms per hop pe yeh 8 ms hai. Joda hua hop 1 hai aur joda hua time 4 ms hai. 4 ms aur hop counts dono lesson assumptions hain, naapa hua office nahi, aur kisi company ka layout nahi.
:::

:::qa
Split ke baad in-memory call ki kya keemat gayi?
---
Fee update aur card update ab ek process ke andar ek commit nahi hain. Yeh chapter badal nahi banata. Baad ka chapter us write ko le sakta hai jo dono services ko chhue. Yahan aap sirf joda hua hop ginte ho, 1 se 2. Agar aap 2 hops nahi keh sakte, split ab bhi bina keemat ki drawing hai.
:::

:::qa
"Microservices" akela wajah kyun nahi hai?
---
Yeh split ka naam hai, naap nahi. Yeh lesson yeh claim nahi karta ki koi company woh shape use karti hai. Split ki wajah woh deploy hai jo alag honi chahiye. Keemat hop hai, is path mein 1 extra, lesson ke hop time pe 4 ms. Ek team aur ek calendar ek process mein rehte hain, 1 hop pe. Naam se pehle calendar bolo.
:::
