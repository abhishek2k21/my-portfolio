---
title: Rate limiter design
slug: rate-limiter-design
section: system-design
description: Char machines, har ek ka local cap 10, hopping caller ko 40 deti hain, jabki ek shared counter 10 pe rehta hai.
tags: [rate-limit, placement]
template: concept
code: java
---

## Why it matters

Cap 10 jhoot hai jab caller un machines pe kude jinme har ek akeli ginti kare. Interviewer yeh sunna chahta hai ki counter kahan baitha hai. Asli job mein jo caller ek machine pe mana paaye woh agali request doosri machine pe bhejta hai aur naya allowance ikattha karta hai. Pichhla chapter ek bucket ke liye 5 allowed aur 2 rejected print kar chuka hai, jo 5 tokens se shuru hota hai, 7 calls dekhta hai, aur refill nahi karta. Yeh chapter woh bucket dobara nahi banata. Yeh sirf placement dikhane ke liye seedha cap 10 use karta hai. Char machines times 10 se 40 banta hai. Ek shared counter 10 pe rehta hai.

## Definition

Rate limit ek cap hai ki ek caller time ki ek khidki mein kitni requests kar sake. Rate limiter un calls ko ek key ke liye ginta hai aur cap ke baad us key ko rokta hai. Is lesson ki key caller hai, machine nahi. Local counter ek machine ke andar rehta hai, isliye har machine ka apna 10 hai. Shared counter ek number hai jise har machine padhti hai, isliye caller kahin bhi pooche, cap 10 rehta hai.

Chhota example: `LocalLimit` 40 print karta hai. `SharedLimit` 10 print karta hai.

## How it works

### Counter kahan baitha hai

Case ek caller aur char machines ka hai. Har machine us caller ki 10 calls allow karti hai agar woh akeli gine. Caller call bhejta hai, haan milta hai, aur agli call doosri machine pe girti hai. Char haan 4 times 10 hain, matlab 40. `LocalLimit` wahi product print karta hai. Caller ne kabhi ek cap 10 nahi dekha. Har machine ki apni tally thi.

Wahi cap ek shared counter mein rakho. Jo machine poochi jaye, woh usi ek number ko padhti aur badalti hai. Dasvi call aakhri unit kharch karti hai, aur agli call har machine pe mana hoti hai. `SharedLimit` 10 print karta hai. Machines ka code sakht nahi hua. Unki private tallies gayi.

Gateway is check ka common darwaza hai, aur darwaza poora jawab nahi hai. Char gateway copies, har ek ka local 10, wahi bug hai jo char app machines mein hai. Hopping caller phir bhi 40 ikattha karta hai. Aapne code hilaya aur counter local chhod diya. Counter wohi ek shared number hona chahiye. App machines apni tally ke bina reh sakti hain, aur gateway copies sab usi store se poochti hain.

Key caller id hai. Machine id pe rakhi limit machines ginti hai, callers nahi. Jo address caller ke kudne pe badal jaaye, us pe rakhi limit addresses ginti hai. Is lesson ka 10 tab lagta hai jab har machine wahi caller key dekhe. Ek machine ho aur kudne ki jagah na ho, to wahi local 10 asli cap hota.

### Shared store band ho

Shared counter pahunch se bahar ho sakta hai. Aap phir bhi naya bucket nahi banate. Aap placement ki failure chunte ho. Fail closed call ko mana karta hai, isliye store chup ho to cap paar nahi hoti. Fail open call ko allow karta hai, isliye service chalti rehti hai aur 10 lagu nahi hota. Is lesson mein us choice ka teesra number nahi chhapta. Aap choice shabdon mein kehte ho. Pichhla bucket, 7 calls se 5 allowed aur 2 rejected, ab bhi batata hai ki ek counter apni units kaise kharch karta hai. Yahan naya fact sirf itna hai ki kaun si machines us counter ko saath padhti hain.

:::diagram
title: Mess ke darwaze pe ek tally
caption: Local das wale char counters hopping student ko chaalis plates de sakte hain. Darwaze ki ek shared tally us student ko das pe rokhti hai.
lane: hopping student | shared tally | mess counter
:::

| | local counter | shared counter |
| --- | --- | --- |
| Kya hai | Ek machine ke andar rakhi ginti | Ek ginti jise har machine padhe |
| Syntax | 4 machines times cap 10 | ek counter 10 |
| Kab use karo | Ek hi machine poora darwaza ho | Caller machines ke beech kud sake |
| Performance ya memory | Kudne se 40 ikattha ho sakta hai | Caller 10 pe rukta hai |
| Common pitfall | Char darwazon ko ek cap maan lena | Char gateway copies jinme har ek ka local 10 ho |

Kahan rakhna chahiye? Ek machine ho to local 10 asli cap hai, kyunki kudne ki jagah nahi. Char machines hon to shared counter chahiye, warna cap 40 ban jaati hai. Check gateway pe rakhne se yeh nahi badalta. Gateway copies ko counter share karna hoga. Us counter ki key caller id hai. 40 se pehle 4 times 10 bolo. Pichhle 5 aur 2 bucket chapter mein rehte hain. Woh is 10 ke andar chhupe nahi hain.

## Example

Prints ka guess: 40, phir 10.

```java LocalLimit.java run
public class LocalLimit {
    public static void main(String[] args) {
        // four machines each allow 10, so a hopping caller gets 40
        int machines = 4;
        int each = 10;
        System.out.println(machines * each);
    }
}
```

**Expected output**

```output
40
```

```java SharedLimit.java run
public class SharedLimit {
    public static void main(String[] args) {
        // one shared counter allows 10 no matter which machine is asked
        int shared = 10;
        System.out.println(shared);
    }
}
```

**Expected output**

```output
10
```

Char times 10 se 40 banta hai. Yeh hopping caller hai private tallies ke against. Shared print multiply nahi karti. Ek counter, ek cap, 10, har machine pe. Pichhle chapter ke 5 aur 2 usi chapter mein rehte hain. Unhone 7 calls pe bucket ka token kharch dikhaya. Woh 10 ke andar chhupa doosra cap nahi hain.

Shared store band ho to fail closed ya fail open ka naam lo. Na `LocalLimit` na `SharedLimit` woh branch print karta hai. Files sirf counter ki jagah dikhati hain. Fail closed mana karta hai. Fail open allow karta hai, aur store chup ho to 10 lagu nahi hota.

Khud try karo. 4 machines hon aur har local cap 5 ho, to hopping caller kitna ikattha karta hai?

:::answer
20. Char times 5 se 20 banta hai. File phir bhi 40 print karti hai, kyunki uska local cap 10 hai. Shared counter 5 pe set ho to 5 print hoga, aur is file ka shared counter 10 print karta hai. Pichhle bucket ke 5 allowed aur 2 rejected 7 calls se aaye, jo alag chapter hai.
:::

## Common mistakes

- 40 ko naapi hui bheed kehna. Yeh 4 machines times local cap 10 hai.
- Check gateway pe le jaana aur har copy ka local 10 chhod dena, jo phir bhi 40 ikattha karta hai.
- Counter ki key machine rakhna, taaki hopping caller har baar nayi key lage.
- Yahan token bucket dobara banana. Pichhla chapter 7 calls se 5 aur 2 print kar chuka hai.
- Band store chhupana. Fail closed ya fail open bolo, aur teesri print mat banao.

## Summary

- **Local 40.** Char machines times private cap 10 se hopping caller 40 tak pahunchta hai.
- **Shared 10.** Ek counter 10 pe rehta hai, chahe kaun si machine poochi jaye.
- **Darwaza.** Private tens wali gateway copies wahi 40 hain jo char app machines hain.
- **Key.** Counter caller id dekhta hai, machine nahi, aur badalta hua address nahi.
- **Band store.** Fail closed mana karta hai aur fail open allow. Yeh lesson dono mein se koi print nahi karta. Pichhle 5 aur 2, 7 calls se, bucket chapter mein rehte hain.

Agla chapter poochta hai ki ek process kab kaafi hai, aur deploy kab split hona chahiye.

## Practice

1. `LocalLimit` aur `SharedLimit` kya print karte hain, aur numbers alag kyun hain?

:::answer
`LocalLimit` 40 print karta hai, kyunki har machine akeli gine to 4 times 10 se 40 banta hai. `SharedLimit` 10 print karta hai, kyunki counter ek hai. Caller dono cases mein kud sakta hai. Sirf count ki jagah badli. Inhi 4 machines pe local cap 5 hota to 20 hota, aur yeh file phir bhi 10 use karti hai.
:::

2. Char gateway machines memory se 10 allow karti hain. Hopping caller ko kya milta hai?

:::answer
40. Code gateway pe hai, aur counter phir bhi local hai, isliye yeh wahi product hai jo char app machines deti hain. Us gateway pe shared counter 10 pe rehta. Darwaze ne private tally theek nahi ki. Pichhle chapter ke 5 allowed aur 2 rejected, 7 calls se, is 40 ko nahi badalte.
:::

## Interview Q&A

:::qa
Char machines pe local cap galat kyun hai?
---
Har machine usi caller ke liye 10 allow karti hai aur doosri tallies nahi dekhti. Jo caller kude, woh 4 times 10 ikattha karta hai, matlab 40. `LocalLimit` 40 print karta hai. Design ne kaha tha ki cap 10 hai. Cap har machine pe 10 tha. Ek machine ho aur kudne ki jagah na ho, to wahi local 10 asli cap hota. In 4 machines pe local cap 5 hota to 20 ikattha hota.
:::

:::qa
Limiter gateway pe rakhne se theek hota hai?
---
Tab jab gateway copies ek counter share karte hon. Char gateway processes, har ek ka local 10, phir bhi 40 ki shape print karti hain. Aapne check hilaya aur number private chhod diya. `SharedLimit` 10 print karta hai kyunki har machine wahi counter padhti hai. Us counter ki key caller id hai. Machine id ya naya address caller ko naya caller bana deta hai. Bucket chapter ke 5 aur 2, 7 calls se, alag print hain.
:::

:::qa
Shared store band ho to kya karte ho?
---
Aap fail closed ya fail open chunte ho, aur yeh kehte ho. Fail closed call mana karta hai, isliye chup store cap paar karne ka raasta nahi banta. Fail open call allow karta hai, isliye service chalti rehti hai aur 10 lagu nahi hota. Yeh lesson teesra number nahi chhapta. Yeh naya bucket bhi nahi banata. Pichhla chapter ek counter ke liye 5 allowed aur 2 rejected dikha chuka hai, jisne 7 calls dekhi aur refill nahi kiya.
:::

:::qa
10 pichhle 5 jaisa number kyun nahi hai?
---
Pichhle lesson ne bucket 5 tokens se shuru kiya aur 7 calls bheji, isliye usne 5 allowed aur 2 rejected print kiye, refill ke bina. Yeh lesson woh loop dubara nahi chalata. Yeh cap 10 set karta hai taaki 4 machines se multiply ho. 40 aur 10 placement ke numbers hain. 5 aur 2 bucket ke numbers hain. Shared counter 5 pe set ho to 5 print hoga, aur 4 machines times local 5 se 20 print hoga. Har assumption ko apne chapter mein rakho.
:::
