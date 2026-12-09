---
title: Trade-offs
slug: trade-offs
section: system-design
description: 80 hits aur 20 misses ka total 960 ms hai. TTL 30 ke andar age 10 abhi stale ho sakta hai.
tags: [trade-off, cache, latency]
template: concept
code: java
---

## Why it matters

Har design kuch behtar karta hai aur kuch kharab. Interviewer yeh sunna chahta hai ki aap nuksan ka naam lo, sirf fayda nahi. Asli job mein cache tez lagti hai aur purani value dikha sakti hai. Agar aap sirf speed bolo, design adhoora hai. Yeh chapter do lesson assumptions pe hisaab karta hai. `TradeoffTime` 960 print karta hai. `StaleRead` 1 print karta hai. Dono numbers company ka traffic nahi hain. Yeh lesson ke inputs hain, taaki aap unhe badal kar dubara nikaal sako.

## Definition

Trade-off ek choice hai jisme ek cheez behtar hoti hai aur doosri kharab. Aap dono ka naam lete ho, phir bataate ho kaun si condition pe kaun si side jeetti hai.

Library ke counter socho. Ek list counter pe rakho to line chhoti dikhti hai, lekin list purani ho sakti hai jab koi kitaab wapas aa chuki ho. Seedha shelf dheema hai aur sahi hai.

Chhota example: 80 hits, 2 ms each, aur 20 misses, 40 ms each, ka yog 960 ms hai.

## How it works

### Speed ka hisaab

Bina cache ke har request origin pe jaati hai. Lesson assumption: 100 requests, har ek 40 ms. Woh 4000 ms hota. Cache ke saath 80 requests 2 ms leti hain aur 20 ab bhi 40 ms. Program `80 * 2 + 20 * 40` karta hai. 160 aur 800 ka yog 960 hai. Fayda 4000 se 960 tak girna hai. Nuksan yeh hai ki 80 hits mein se kuch purani ho sakti hain. Program yeh nahi kehta ki 960 ms ek user ka wait hai. Yeh 100 requests ka judda hua time hai, ek ke baad ek, taaki comparison seedha rahe. Parallel workers is number ko wall-clock nahi banate. Unit milliseconds ka sum hai, machines ki ginti nahi.

Hit rate assumption hai. Agar hits 50 ho jayein, yog badal jaata hai. Isliye interview mein pehle inputs bolo, phir multiply. Jo 960 yaad kare bina 80 aur 20 ke, woh agla sawal galat karega.

### Stale ka hisaab

`StaleRead` TTL 30 second aur read ki age 10 second leta hai. `age < ttl` true hai, isliye print 1 hai. 1 ka matlab hai yeh read abhi bhi window ke andar hai, isliye value purani ho sakti hai. 0 hota agar age TTL ke bahar hoti, aur tab cache miss maanna behtar hota. Yeh program clock nahi padhta. Age aur TTL inputs hain. Production mein TTL chhota karoge to stale kam hoga aur misses badhenge, yaani `TradeoffTime` ka 20 bada ho jaayega aur 960 badhega. Wahi trade-off hai: taazgi ke liye speed dena.

:::diagram
title: A hit skips the shelf
caption: The counter answers from the list. A miss still walks to the shelf. The list is faster and can be old.
lane: reader | counter list | shelf
:::

Doosri choices isi tarah bolte hain. Replica reads badhata hai aur lag laata hai. Shard ek machine ka set chhota karta hai aur join ko kai jagah puchwata hai. Queue burst rokta hai aur line ke aakhir ki request ko lambi wait deta hai. Har baar do sentences: kya jeeta, kya haara. Phir ek number, inputs ke saath.

| | cache hit | origin read |
| --- | --- | --- |
| Kya hai | List se jawab | Shelf se jawab |
| Syntax | 2 ms, lesson input | 40 ms, lesson input |
| Kab use karo | Jab purani value chal jaye | Jab abhi ki value chahiye |
| Speed ya memory | Tez, list ki memory | Dheema, origin ka load |
| Common pitfall | Hit ko hamesha sahi maanna | Har read ko origin pe bhej dena |

Kaun sa chunoon? Menu jaise data pe cache, jahan 10 second purana chal jaaye. Fee ya seat lock pe origin, jahan purani value galat ticket bech de. `TradeoffTime` menu wala hisaab hai. Seat lock is number se justify nahi hota.

## Example

Pehle judda hua time. Phir stale window. Guess: 960, phir 1.

```java TradeoffTime.java run
public class TradeoffTime {
    public static void main(String[] args) {
        // lesson assumption: 80 hits at 2 ms and 20 misses at 40 ms
        int total = 80 * 2 + 20 * 40;
        System.out.println(total);
    }
}
```

**Expected output**

```output
960
```

```java StaleRead.java run
public class StaleRead {
    public static void main(String[] args) {
        // a read at age 10 is still inside a 30 second TTL, so it can be stale
        int ttl = 30;
        int age = 10;
        System.out.println(age < ttl ? 1 : 0);
    }
}
```

**Expected output**

```output
1
```

80 times 2 is 160. 20 times 40 is 800. 160 plus 800 is 960. Bina cache ke 100 times 40 is 4000. Farq 3040 ms ka sum hai, ek user ki latency nahi. Age 10, TTL 30, comparison true, print 1. Agar age 30 ya usse badi hoti, print 0 hota.

Khud try karo. Hits 50 aur misses 50 hon to yog kya hoga?

:::answer
50 times 2 is 100. 50 times 40 is 2000. Yog 2100 ms hai. Hit rate gira, isliye cache ka fayda chhota hua. TTL wala 1 is sawal mein nahi badalta.
:::

## Common mistakes

- Sirf fayda bolna aur nuksan chhod dena.
- 960 ko ek user ka wait kehna. Woh 100 requests ka judda hua time hai.
- 960 ko kisi company ka naapa hua number kehna. Inputs lesson assumptions hain.
- TTL ke andar ki read ko hamesha fresh maanna.
- Seat lock ko isi cache se justify karna. Wahan purani value galat bechti hai.
- Diagram mein box ka naam na rakhna. Reader, list, aur shelf alag kaam hain.

## Summary

- **Doosri side.** Cache tez hai aur purani value dikha sakti hai.
- **960.** 80 hits at 2 ms aur 20 misses at 40 ms ka yog hai.
- **4000.** Bina cache ke wahi 100 requests 4000 ms ka sum hoti.
- **1.** Age 10 abhi TTL 30 ke andar hai, isliye stale ho sakti hai.
- **Assumption.** Inputs badlo to print badlega. 960 yaad karna kaafi nahi.

Agla chapter short code aur redirect ka hisaab karega, phir cache wapas aayega.

## Practice

1. `TradeoffTime` 960 kaise banta hai?

:::answer
80 hits, har ek 2 ms, yog 160. 20 misses, har ek 40 ms, yog 800. 160 plus 800 is 960. Yeh 100 requests ka judda hua time hai, ek user ka wait nahi.
:::

2. `StaleRead` 0 kab print karega?

:::answer
Jab age TTL se chhoti na ho. Age 30 ya 31 pe comparison false hai aur print 0 hai. Tab read ko miss maanna is lesson ka rule hai.
:::

## Interview Q&A

:::qa
Trade-off ka jawab adhoora kab hota hai?
---
Jab aap sirf jeet batao. Cache ki jeet speed hai, TradeoffTime mein 960 versus 4000 ka sum. Haar yeh hai ki hit purana ho sakta hai. StaleRead age 10 aur TTL 30 pe 1 print karta hai, yaani window abhi khuli hai. Dono sentences ke bina design pitch nahi, feature list hai.
:::

:::qa
960 ms ko latency kyun nahi kehte?
---
Latency ek request ka wait hai. 960 sau requests ka judda hua time hai, ek ke baad ek. Parallel workers is sum ko wall-clock nahi banate. Interview mein unit bolo: milliseconds ka sum, users ki ginti nahi, machines ki ginti nahi. Inputs 80, 2, 20, aur 40 hain. Unke bina 960 ka koi matlab nahi.
:::

:::qa
TTL chhota karne se kya badalta hai?
---
Stale window chhoti hoti hai. Age jaldi TTL ke bahar nikal jaati hai, StaleRead 0 ki taraf jaata hai. Misses badhte hain, isliye TradeoffTime ka doosra term bada hota hai aur 960 badhta hai. Taazgi mili, speed haari. Yahi choice hai. Ek hi TTL har data pe sahi nahi hota.
:::

:::qa
Kaun sa data cache karna galat hai?
---
Woh data jahan purani value nuksan kare. Seat ya fee is lesson mein origin pe rehti hai. Menu ya poster 10 second purana chal sakta hai, isliye cache chalega. TradeoffTime menu jaisa hisaab hai. Use seat lock ka proof mat banao. Agar galat seat bech jaaye, speed wala 960 us nuksan ko cover nahi karta.
:::

:::qa
Assumptions interview mein kaise bolo?
---
Pehle numbers aur units: 80 hits, 2 ms, 20 misses, 40 ms. Phir multiply. Phir bolo yeh lesson assumption hai, kisi service ka live graph nahi. Agar sunne wala hits 50 kar de, 2100 nikaalo, 960 pe atke mat raho. Jo dubara nikaal sake, usne trade-off samjha.
:::
