---
title: ACID, BASE, PACELC
slug: acid-base-pacelc
section: system-design
description: Partition na ho tab bhi aap latency aur consistency ka sauda karte ho. Yahi PACELC ka naya hissa hai.
tags: [pacelc, acid, base]
template: concept
code: none
---

## Why it matters

Network split hone par jo choice hoti hai, woh aap pehle hi dekh chuke ho. Lekin normal traffic wale shaant time mein bhi aapko decide karna padta hai ki aap doosri copy ka wait karoge ya local copy se hi jawab de doge. Yeh wait caller ko directly mehsoos hota hai, jabki local copy se aaya jawab purana ho sakta hai. Interviews mein log aksar in saare terms ko ek hi word mein mila dete hain, isliye inhe alag rakhna zaroori hai. Real jobs mein ek database ke andar paise move karne ke liye strict rules chahiye hote hain, jabki kai replicas wale store mein shaant ghante mein bhi ek extra wait lag sakta hai. Is lesson mein hum assume karte hain ki consistent path 1 extra copy ka wait karta hai aur fast path 0 extra copies ka—yeh 1 aur 0 wait counts hain, milliseconds ya kisi company ka chart nahi.

## Definition

PACELC kehta hai ki agar network partition ho to availability aur consistency mein se ek chuno, aur agar partition na ho (else) to latency aur consistency mein se ek chuno. Partition woh split hai jab dono sides aapas mein baat nahi kar paatin, aur latency woh delay hai jo caller ko feel hota hai. Yahan naya hissa "else" branch hai: network bilkul theek ho, tab bhi yeh trade-off baaki rehta hai.

ACID ek database ke andar ek single transaction ka promise hai, jabki BASE ek aisa approach hai jismein copies thodi der ke liye alag ho sakti hain aur baad mein converge karti hain. CAP sirf partition wala hissa cover karta hai, isliye uska poora flow is chapter mein dobara nahi chalega.

Yahan consistency ke do alag matlab hain. ACID mein yeh data rules ko enforce karna hai, jaise account balance negative na ho. PACELC mein iska matlab hai ki saari copies ek hi value dikhayein. Ek chhota example: consistent path 1 extra copy ka wait karta hai, jabki fast path 0 extra copies ka wait karta hai.

## How it works

### Do alag consistency

ACID ki consistency constraints ke baare mein hai—jaise balance negative nahi ho sakta ya foreign key toot nahi sakti. Yeh ek single database ke andar ke rules hain. CAP aur PACELC ki consistency ka matlab hai ki alag-alag copies ek hi value dikhayein. Dono ke liye word ek hi hai, lekin kaam bilkul alag hai. Agar aap sirf "consistent" bolkar yeh clear nahi karte ki aap database rule ki baat kar rahe ho ya copies ke agreement ki, to sunne wala galat direction mein chala jaata hai.

Isko aise samjho: ek database aur ek transaction matlab ACID; kai copies aur ek network matlab PACELC. Ek local ACID database poore distributed system ko ACID nahi bana deta, kyunki ek database ka lock apne aap doosre database tak nahi jaata. Local word ko poore network par mat apply karo.

### ACID, BASE, aur CAP, chhote mein

ACID ka matlab hai ki transaction atomic hai, rules hold karte hain, saath chalne wali transactions ek doosre ka aadha-adhoora kaam nahi dekhtin, aur commit crash ke baad bhi safe rehta hai—yeh sab ek database ka scope hai. BASE ka matlab basically available, soft state, aur eventual consistency hai: reads chalti rehti hain, bina naye write ke bhi value badal sakti hai kyunki copy catch up kar rahi hoti hai, aur end mein saari copies mil jaati hain. "Eventual" ka matlab baad mein hota hai, kabhi nahi nahi. BASE is chapter ka naya idea nahi hai; woh table mein isliye hai taaki saare terms alag rahein.

CAP partition ke time ki choice hai, aur PACELC ka P wahi branch hai. Yahan CAP wala refuse-writes loop dohrane ki zaroorat nahi hai, kyunki hamara focus healthy network par hai.

### Else branch

Maan lo koi partition nahi hai aur network link bilkul up hai, phir bhi aapko choose karna padta hai. Is lesson mein consistent path 1 extra copy ka wait karta hai—jab us extra copy ke paas bhi write pahunch jaata hai, tab caller ko success milti hai, aur caller ko utna wait feel hota hai. Fast path 0 extra copies ka wait karta hai aur local write ke baad turant return kar deta hai, jisse doosri copy par tab tak purani value reh sakti hai jab tak woh catch up na kare. Koi split nahi hua, phir bhi yeh delay aaya—yahi PACELC ka else branch hai, CAP ka poster nahi.

Yaad rakho ki 1 aur 0 is lesson ke wait counts hain, inhe milliseconds ya kisi company ka replication mode mat samajhna. Agar aap 2 extra copies ka wait maangoge to wait count 2 ho jayega. Theorem nahi badla, sirf input badla hai, isliye naye input par purana 1 yaad rakhna galat hoga.

| | ACID | BASE | CAP | PACELC |
| --- | --- | --- | --- | --- |
| Kya hai | Ek database ke andar transaction | Abhi up, copies baad mein milti hain | Partition ke dauran ek choice | Partition ki choice, aur bina partition latency ki choice |
| Syntax | Atomic, niyam, isolated, durable | Basically available, soft state, eventual | Split pe consistency ya availability | P ho to A ya C, warna L ya C |
| Kab use karo | Paise ek database ke andar | Feed jo thodi der purani chale | Jab network kata ho | Har distributed store, shaant ghante bhi |
| Speed ya memory | Locks aur log ek database mein | Read up rehti hai, copies alag ho sakti hain | Likhai rokna ya purani side dena | Sync pe 1 extra wait, tez path pe 0 |
| Common pitfall | Poori system ko ACID keh dena | Eventual ko kabhi nahi samajhna | Bina partition CAP ka slogan | Else branch bhool kar sirf split bolna |

Kaun sa chunein? Paise ek database ke andar hon to ACID. Feed thodi der purani chale to BASE. Network kata ho to CAP wala choice. Har distributed store pe, shaant ghante mein bhi, PACELC ka else bolo: 1 extra wait ya 0.

## Example

Ek lesson balance likhna hai. Network theek hai. Tez path local copy pe likh kar caller ko return kar deta hai. Extra wait 0 hai. Doosri copy pe purana balance tab tak pada rehta hai jab tak woh pakad nahi leti. Koi partition nahi tha. Caller ne jaldi jawab paya, aur ek reader purana dekh sakta hai. Yeh latency ki choice hai. Yeh split ki choice nahi hai.

Consistent path success tab bolta hai jab ek extra copy ke paas bhi wahi likhai ho. Extra wait 1 hai. Caller us copy ka wait karta hai. Phir bhi koi split nahi hai. Dheemapan isliye hai kyunki aapne agreement maanga, network tootne ki wajah se nahi. 1 ko milliseconds mat kaho. 0 ko bhi mat kaho.

Khud try karo. Lesson ka consistent path 2 extra copies ka wait kare to kya badla?

:::answer
Else branch wahi hai, latency aur consistency ka sauda. Wait 2 ho gayi kyunki do extra copies jud gayin. 1 is page ka consistent path tha, koi niyam nahi. Partition ab bhi nahi hai, isliye yeh CAP ka program nahi bana. Yeh waits ki ginti hai, time nahi.
:::

## Common mistakes

- Ek database ACID hai isliye poori system, ya do databases, ko ACID keh dena.
- Consistency ka lafz niyam ke liye aur copies ke liye bina bole use karna.
- Shaant dopahar ko CAP ka slogan bolna, jab koi partition hai hi nahi.
- Else branch bhool jaana aur sirf split ki kahani dohraana.
- 1 aur 0 ko milliseconds ya kisi company ka database mode keh dena.
- CAP wala program yahan chala kar use PACELC ka proof kehna.

## Summary

- **Else.** Partition na ho tab bhi latency aur consistency ka sauda rehta hai. Yahi naya hissa hai.
- **Do lafz.** ACID ki consistency niyam hai. PACELC ki consistency copies ka milna hai.
- **Lesson waits.** Consistent path 1 extra copy ka wait karta hai. Tez path 0 extra wait karta hai.
- **Table.** ACID, BASE, aur CAP table mein hain, taaki unka alag poora lesson yahan na khule.
- **Input badlo.** Do extra copies pe wait 2 hai. Page ka 1 us input pe galat hai.

## Practice

1. Partition nahi hai aur aap 0 extra wait ke baad ack dete ho. Yeh PACELC ki kaun si choice hai?

:::answer
Else branch pe latency, consistency se pehle. Doosri copy peeche ho sakti hai. Is lesson ka consistent path 1 extra copy ka wait karta hai. 0 zyada sahi nahi hai. Woh tez choice hai. Koi split is jawab mein nahi hai, aur 0 milliseconds nahi hai.
:::

2. ACID ki consistency aur PACELC ki consistency ek wada kyun nahi hain?

:::answer
ACID ki consistency ek database ke niyam hai, jaise balance negative na ho. PACELC ki consistency ka matlab hai ki copies ek value dikhayein. Ek local ACID database badi system ke tez path ki ek copy ho sakta hai. Local lafz ko network pe mat kheenchon, aur do databases pe ek lock maan kar mat chalo.
:::

## Interview Q&A

:::qa
PACELC, CAP ke baad kya jodta hai?
---
CAP partition ke dauran availability aur consistency ka sauda hai. Partition woh katna hai jab do taraf baat nahi kar sakte. PACELC wahi P branch rakhta hai, aur else jodta hai: partition na ho to latency aur consistency ka sauda. Latency woh wait hai jo caller mehsoos karta hai. Is lesson mein tez path 0 extra wait hai aur consistent path 1 extra wait hai. Yeh naya sawal hai. Purana CAP program yahan dobara nahi chalta.
:::

:::qa
Shaant network pe E, L, aur C ka matlab kya hai?
---
E else hai, yani partition nahi hai. L latency hai, caller ko jaldi jawab. C consistency hai, copies pehle milen phir jawab. Yahan consistency ka matlab copies ka ek value dikhana hai, database ka niyam nahi. Is lesson mein L wala jawab 0 extra wait ke baad milta hai. C wala jawab 1 extra copy ke baad milta hai. Dono wait counts hain, milliseconds nahi. Input badlo to wait badlega.
:::

:::qa
Consistency ek hi lafz hone se galatfehmi kaise hoti hai?
---
ACID mein consistency constraints ka naam hai, jaise balance negative na ho. CAP aur PACELC mein consistency copies ke agreement ka naam hai. Aap sirf consistent bolo to sunne wala soch sakta hai ki ek database ka niyam poori fleet pe lag gaya. Pehle scope bolo. Ek transaction, ek database: niyam. Kai copies: agreement. BASE eventual ko is doosre matlab ke paas rakho. Do databases pe ACID maan lena yahi galti hai, kyunki lock ek store se bahar apne aap nahi jaata.
:::

:::qa
1 aur 0 ko interview mein kaise bolo ge, bina company ka number banaye?
---
Bolo ki yeh lesson assumption hai. Tez path caller ko 0 extra wait ke baad chhodta hai. Consistent path 1 extra copy tak wait karta hai. Koi partition nahi hai, isliye yeh else branch hai. Yeh milliseconds nahi hain. Agar sunne wala 2 extra copies maange, 1 mat dohrao. Wait 2 ho jaata hai. CAP wale refuse-writes program ko is sawal ka jawaab mat banao. Woh doosra model hai.
:::
