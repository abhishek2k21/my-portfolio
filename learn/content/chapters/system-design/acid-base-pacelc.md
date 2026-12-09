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

Network katne pe aap ek choice pehle hi dekh chuke ho. Shaant ghante mein bhi aap doosri copy ka wait karte ho, ya local copy se jawab de dete ho. Yeh wait caller ko mehsoos hota hai. Yeh jawab purana ho sakta hai. Interviewer in naam ko ek hi lafz se mila deta hai. Aap unhe alag rakho. Asli job mein paise ek database ke andar ek niyam maangte hain, aur kai copies wala store shaant ghante mein bhi ek extra wait maang sakta hai. Yeh lesson assumption hai: consistent path 1 extra copy ka wait karta hai, aur tez path 0 extra wait karta hai. Yeh 1 aur 0 milliseconds nahi hain. Yeh wait counts hain, kisi company ka chart nahi.

## Definition

PACELC yeh kehta hai ki partition ho to availability aur consistency mein se ek chuno, aur partition na ho to latency aur consistency mein se ek chuno. Partition woh katna hai jab do taraf baat nahi kar sakte. Latency woh wait hai jo caller mehsoos karta hai. Naya hissa else hai. Network theek ho, tab bhi sauda baaki hai.

ACID ek database ke andar ek transaction ka wada hai. BASE woh style hai jismein copies thodi der alag reh sakti hain, phir milti hain. CAP sirf partition wala hissa hai. Us ka program is chapter mein dobara nahi chalega.

Yahan consistency ke do matlab hain. ACID mein yeh niyam hai, jaise balance negative na ho. PACELC mein yeh hai ki copies ek value dikhayein. Chhota example: consistent path 1 extra copy ka wait karta hai. Tez path 0 extra wait karta hai.

## How it works

### Do alag consistency

ACID ki consistency constraints hai. Balance negative nahi ho sakta. Foreign key toot nahi sakti. Yeh ek database ke andar ka niyam hai. CAP aur PACELC ki consistency ka matlab hai ki copies ek hi value dikhayein. Dono ke liye ek hi lafz hai, kaam alag hai. Aap bole "consistent" aur yeh na kaho ki niyam ki baat hai ya copies ki, to sunne wala galat branch pe chala jaata hai.

Ek database, ek transaction: ACID. Kai copies, ek network: PACELC. Ek local ACID database poori system ko ACID nahi bana deta. Do databases pe ek hi lock apne aap nahi jaata. Local lafz ko network pe mat kheenchon.

### ACID, BASE, aur CAP, chhote mein

ACID atomic hai, niyam pakde rehte hain, saath chalti transactions ek doosre ka aadha kaam nahi dekhtin, aur commit crash ke baad bhi rehta hai. Yeh ek database ka ilaaka hai. BASE ka matlab basically available, soft state, eventual hai. Read up rehti hai. Value bina nayi likhai ke badal sakti hai kyunki copy pakad rahi hai. Ant mein copies milti hain. Eventual ka matlab kabhi nahi, yeh mat samajhna. Matlab der se. BASE is chapter ka naya idea nahi hai. Yeh table mein isliye hai taaki naam alag rahein.

CAP partition ke dauran ka choice hai, aur PACELC ka P wahi hai. Program yahan mat dohrao. CAP wala refuse-writes loop is sawal ka jawab nahi hai.

### Else branch

Partition nahi hai. Link up hai. Phir bhi aap chunte ho. Consistent path is lesson mein 1 extra copy ka wait karta hai. Dono copies ke paas likhai ho, tab caller ko success sunai deti hai. Caller us ek extra copy ka wait karta hai. Tez path 0 extra wait karta hai. Local copy ke baad return ho jaata hai. Doosri copy pe ab bhi purani value ho sakti hai. Koi split nahi hua. Yeh dheemapan PACELC ka else hai, CAP ka poster nahi.

1 aur 0 lesson ke wait counts hain. Inhe milliseconds mat kehna, aur kisi company ka replication mode mat kehna. Aap do extra copies maango to wait 2 ho jaata hai. Theorem nahi badla. Input badla. Jo 1 aapne yaad kiya tha, woh is naye input pe galat wait hai.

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
