---
title: Stateless aur autoscale
slug: stateless-and-autoscale
section: system-design
description: Local session ko sirf 1 machine serve karti hai. Shared store wali session ko is lesson ki 3 machines mein se koi bhi.
tags: [stateless, session, autoscale]
template: concept
code: java
---

## Why it matters

Login agar ek machine ki memory mein atka ho to us user ko sirf wahi machine serve kar sakti hai. Naya box us user ki madad nahi karta. Shared store pe wahi login is lesson ki kisi bhi machine se khul sakta hai. Interviewer yeh poochta hai ki agli request koi bhi machine le sakti hai ya nahi, aur machine kis likhe hue number pe judti hai. Asli job mein login ki row store mein hoti hai, machine ki private memory mein nahi. `LocalSession` 1 print karta hai. `SharedSession` 3 print karta hai. 1 aur 3 lesson ki ginti hain, kisi autoscaler ka naapa hua result nahi.

## Definition

Stateless ka matlab yeh hai ki machine apni memory mein user ka data nahi rakhti, isliye koi bhi machine agli request le sakti hai. Cookie mein id hoti hai. Store mein row hoti hai. Is lesson ki 3 machines mein se koi bhi use padh sakti hai. Local ka matlab row ek process ke andar hai, isliye useful count 1 hai.

Autoscale signal se machine jodta ya hatata hai. Signal ek likha hua number hai, feeling nahi. Chhota example: local print 1 hai. Shared print 3 hai. Fleet 5 ho to shared useful 5 ho jaata hai, aur local 1 rehta hai.

## How it works

### Local

Map process ke andar rehta hai. Doosri machine pe agli request use nahi dekhti. Sticky routing is ko tab tak chhupata hai jab tak woh machine mare na, ya aap naya box jod do aur user phir bhi purane pe jaaye. Sticky routing ka matlab hai us user ko usi machine pe chipka dena. Us session ke liye useful machines 1 hain. Session yahan us user ki login row hai. `LocalSession` yahi 1 print karta hai.

Nayi machine kharidi, aur session local hai, to us user ka useful count 1 rehta hai. Scale ka graph upar jaa sakta hai. Us login ka graph nahi jaata. Yahi wajah hai ki machine jodne se pehle session ki jagah decide hoti hai.

### Shared

Id cookie mein hai. Row us store mein hai jise har machine padh sakti hai. Machine apni memory mein user ka data nahi rakhti. Is lesson ki fleet 3 hai, isliye 3 mein se koi bhi session serve kar sakti hai. `SharedSession` 3 print karta hai. Aap lesson fleet 5 kar do to useful count 5 ho jaata hai. Program ka 3 is page ka input hai, niyam nahi. Store ab har request ke raaste pe hai. Yahi kharcha hai. Store down ho to teeno machines ke paas row nahi.

### Threshold

Aap machine tab jodte ho jab woh number cross ho jo aapne pehle likha. Is lesson ki do misaal hain, dono assumptions: pool ka CPU 70, ya queue depth 40. Queue ek buffer hai jo kaam tab tak rokta hai jab tak worker use na le. Depth us buffer ki lambai hai. Aap machine isliye nahi jodte kyunki page dheema lag raha hai. Feeling ka koi input nahi hota jo doosra insaan dubara nikaal sake. Nayi machine user ki tab madad karti hai jab session shared ho. Local ho to useful count 1 rehta hai, chahe aap kitne box kharido.

Scale-in tab safe hai jab jo box aap hata rahe ho uspe koi session akeli na rahti ho. Local session us user ko gira deti hai. Threshold ke bina aap spike pe jodte aur hatate rahoge. Line likhi ho to faisla dobara chal sakta hai.

| | local session | shared session |
| --- | --- | --- |
| Kya hai | Login ek machine ki memory mein | Login us store mein jo har machine padhe |
| Syntax | User ko usi machine pe chipkao | Cookie mein id, row store mein |
| Kab use karo | Ek process, aur aap machines nahi jod rahe | Machine tab jodo jab lesson threshold cross ho |
| Speed ya memory | Us session ko sirf 1 machine serve karti hai | Is lesson ki 3 machines mein se koi bhi |
| Common pitfall | Naya box session dekh hi nahi sakta | Feeling pe scale karna, CPU ya queue depth ki line pe nahi |

70 aur 40 company ke defaults nahi hain. Yeh lines hain jo is lesson ne likh di hain. 60 pe aap machine nahi jodte agar line 70 hai. Session ka hisaab alag hai: local 1, shared 3, jab tak aap woh inputs na badlo. Kaun sa chunein? Shared store jab aap machines jod rahe ho. Local tab jab ek hi process ho aur aap boxes na jod rahe ho.

## Example

Pehle atki hui session. Useful machines 1 hain.

```java LocalSession.java run
public class LocalSession {
    public static void main(String[] args) {
        // a session stuck on one machine can be served by only that machine
        int useful = 1;
        System.out.println(useful);
    }
}
```

**Expected output**

```output
1
```

Ab wahi session shared store mein. Is lesson ki fleet 3 hai, isliye print 3 hai.

```java SharedSession.java run
public class SharedSession {
    public static void main(String[] args) {
        // the same session in a shared store can be served by any of three machines
        int useful = 3;
        System.out.println(useful);
    }
}
```

**Expected output**

```output
3
```

Queue depth ki lesson line 40 hai. Depth 40 cross kare to aap ek machine jodte ho. Session ka hisaab nahi badalta: local ab bhi 1 hai, shared ab bhi 3, jab tak aap woh inputs na badlo. CPU ki lesson line 70 hai. Pool 60 pe ho to line cross nahi hui. Feeling garam ho sakti hai. Faisla nahi banta. 60 ko 70 mat padho.

Khud try karo. Shared fleet is naye lesson mein 5 ho to kitni machines session serve kar sakti hain?

:::answer
5. Is page ki file 3 print karti hai kyunki useful 3 hai. Nayi fleet naya input hai. Local session pe useful 1 rehta hai, chahe fleet 5 ho, kyunki row us ek process mein atki hai.
:::

## Common mistakes

- Local session ke saath naya box jodna aur ummeed karna ki woh user serve ho jaayega.
- 1 aur 3 ko kisi autoscaler ka measured result keh dena.
- Chart garam lage isliye machine jod dena, bina likhi hui line ke.
- 70 ya 40 ko vendor ka default maan lena. Yeh is lesson ki lines hain.
- Scale-in pe local session bhool jaana, phir user gir jaata hai.
- Shared store ko muft samajhna. Woh har request ke raaste pe hai.

## Summary

- **Stateless.** Machine apni memory mein user ka data nahi rakhti, isliye koi bhi machine agli request le sakti hai.
- **Local.** Session ek machine pe atki hai, isliye useful count 1 hai.
- **Shared.** Wahi session store mein hai, isliye is lesson ki 3 machines mein se koi bhi serve karti hai.
- **Threshold.** Machine tab jodo jab likhi hui line cross ho, jaise CPU 70 ya queue depth 40.
- **Input.** Fleet 5 ho to shared useful 5 hai. Page ka 3 us input pe galat hai. Local 1 rehta hai.

## Practice

1. Naye lesson mein shared fleet 5 hai. Session ko kitni machines serve kar sakti hain?

:::answer
5. Is page ka program 3 print karta hai kyunki useful yahan 3 hai. Local session pe jawab 1 rehta hai. Fleet badalne se atki hui row nahi khulti, kyunki machine apni memory mein user ka data rakhe hue hai.
:::

2. CPU garam lag raha hai, lesson ki line 70 hai, aur pool 60 pe hai. Kya aap machine jodoge?

:::answer
Nahi. 60 ne 70 cross nahi kiya. Feeling signal nahi hai. Session local ho to nayi machine use serve kar hi nahi sakti. Useful count 1 rehta hai. Queue depth ki line 40 hai, woh bhi tabhi chalti hai jab depth use cross kare.
:::

## Interview Q&A

:::qa
Local session autoscale ko kyun rokhti hai?
---
Row ek process ki memory mein hai. Doosri machine use padh nahi sakti. Stateless ka ulta yahi hai: machine user ka data apne paas rakhti hai, isliye koi bhi machine agli request nahi le sakti. Is lesson mein useful count 1 hai, jo `LocalSession` print karta hai. Aap box jodte ho, us user ka count 1 rehta hai. Sticky routing is ko chhupata hai jab tak woh ek machine na mare. Shared store ke bina naya box us login ke liye kaam nahi karta.
:::

:::qa
Shared session 3 kyun print karti hai?
---
Cookie id rakhti hai aur row store mein hai. Machine apni memory mein user ka data nahi rakhti, isliye koi bhi machine agli request le sakti hai. Is lesson ki fleet 3 machines hai, isliye `SharedSession` 3 print karta hai. Yeh naapi hui company fleet nahi hai. Aap fleet 5 karo to useful 5 ho jaata hai. Kharcha yeh hai ki store har request pe up hona chahiye.
:::

:::qa
Scale ka signal feeling kyun nahi hai?
---
Feeling ko doosra insaan dubara nahi nikaal sakta. Threshold ek number hai jo aapne pehle likha. Is lesson mein CPU 70 hai aur queue depth 40 hai. Queue ek buffer hai jo kaam tab tak rokta hai jab tak worker use na le. Dono lines assumptions hain, vendor defaults nahi. Pool 60 pe ho to 70 cross nahi hua, machine nahi judti. Line cross ho to machine judti hai, aur woh tabhi us user ke kaam aati hai jab session shared ho.
:::

:::qa
Scale-in local session pe kya bigaadta hai?
---
Aap us machine ko hata dete ho jiske andar session akeli rehti hai. User ka login ussi ke saath jaata hai. Shared row ho to bachi hui machines wahi id padh leti hain, kyunki machine apni memory mein user ka data nahi rakhti. Is lesson mein shared useful 3 hai, local useful 1. Hataane se pehle poochho ki session kis machine ki memory pe atki hai. Atki ho to pehle use store mein lao.
:::
