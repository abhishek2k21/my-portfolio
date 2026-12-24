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

`fee` aur `card` ko ek hi program mein ship karne se sab kuch ek process mein rehta hai, jabki unhe do alag programs mein baantne se beech mein ek network call jud jaati hai. Interviewer aapse split se pehle aur baad ke hop count ke saath yeh bhi jaanna chahta hai ki aap split kar hi kyun rahe ho. Real job mein jab ek hi team ek build ship kar rahi ho, to pehle hi din doosra service banana koi fayda nahi deta. Is lesson mein hum split se pehle `1` hop aur baad mein `2` hops ginte hain; 4 ms per hop ke hisaab se yeh `4 ms` versus `8 ms` banta hai — yeh baseline assumptions hain, kisi company ka naapa hua benchmark nahi.

## Definition

**Monolith** ek single deployable program hai, jabki **service** ek alag program hai jiski apni alag deployment cycle hoti hai. Jab `fee` aur `card` usi monolith ke andar methods hote hain, to network hop sirf gate se us program tak hota hai aur andar ki call memory mein hi rehti hai (`0` network hops). Aap split tab karte ho jab dono hisson ko alag-alag din deploy karna zaroori ho — tab gate `fee` service ko call karta hai, aur `fee` service network ke zariye `card` service ko call karti hai.

Short mein: split se pehle 1 hop, baad mein 2 hops — yaani 1 extra hop, jo 4 ms per hop ke hisaab se 4 ms se 8 ms ho jaata hai.

## How it works

### Ek process

Jab tak ek team ek hi build ship kar rahi hai, monolith rakhna best hai. Gate us program tak 1 network hop mein pahunchta hai, aur process ke andar `fee` method seedha memory mein `card` method ko call karta hai (`0` extra network hops). Jo caller poochta hai "kya main borrow kar sakta hoon?", use dono jawab ek hi process se mil jaate hain aur ek single deploy dono ko ship kar deta hai.

Iska trade-off shared fate hai: `card` code ka ek bug `fee` screen ko bhi rok sakta hai kyunki dono ek hi process share karte hain. Badle mein aapko single hop aur single deploy ki simplicity milti hai — sirf chhota ya modern dikhne ke liye kabhi split mat karo.

Is model mein hum har network hop ko 4 ms maante hain, jabki in-memory method calls `0` network time jodti hain. Agar hop time 3 ms kar do to monolith path 3 ms ho jaata hai; hamesha milliseconds se pehle hop count aur unit clear bolo.

### Split

Aap tab split karte ho jab deployments ko alag chalna zaroori ho — jaise `fee` team ko Tuesday ko release karna hai jabki `card` ko Monday ki build pe rehna hai. Ek monolith yeh nahi kar sakta kyunki ek deploy dono ko hilata hai, jabki do services apni alag release cycle pe chal sakti hain. Split ke baad path gate → `fee` service (hop 1) → `card` service (hop 2) ho jaata hai, yaani 2 hops aur 4 ms per hop pe 8 ms (1 extra hop aur 4 ms).

Split karne par aap in-memory call aur single-process transaction bhi kho dete ho: `fee` aur `card` ka update ab ek process ke andar ek atomic database commit nahi rehta (cross-service writes hum aage ke chapter mein dekhenge; yahan sirf hop count dekh rahe hain). Log is shape ko "microservices" kehte hain, aur hamare numbers seedha uska hop cost dikhate hain: pehle 1 hop, baad mein 2 hops.

Failure isolation bhi badalti hai: `card` ka bug ab `fee` process ko crash nahi karega, lekin agar `card` service down ho ya network call fail ho jaaye, to `fee` process up hone ke baad bhi borrow ka jawab fail ho sakta hai. Hamesha dono sides ek saath batao.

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

Jab ek team ek build ship kare to monolith chuno, aur split sirf tab karo jab Tuesday ki `fee` build ko Monday ki `card` build na hilani ho — aur iska cost saaf batao: pehle 1 hop, baad mein 2 hops, aur baseline assumption pe 4 ms extra.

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
