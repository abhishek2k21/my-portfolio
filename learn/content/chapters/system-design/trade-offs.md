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

Har design kuch behtar karta hai aur kuch kharab. Interviewer yeh sunna chahta hai ki aap nuksan ka naam lo. Sirf fayda nahi. Asli job mein tez copy purani value dikha sakti hai. Agar aap sirf speed bolo, design adhoora hai. Yeh chapter do lesson assumptions pe hisaab karta hai. `TradeoffTime` 960 print karta hai. `StaleRead` 1 print karta hai. Dono numbers company ka traffic nahi hain. Yeh lesson ke inputs hain. Aap unhe badal kar dubara nikaal sako.

## Definition

Trade-off ek choice hai jisme ek cheez behtar hoti hai aur doosri kharab. Aap dono ka naam lete ho. Phir bataate ho kaun si condition pe kaun si side jeetti hai.

Is lesson ki choice copy hai. Copy tez hai. Copy purani ho sakti hai. Origin dheema hai. Origin abhi ki value deta hai. Sirf tez mat kaho. Purani value ka naam bhi lo.

Chhota hisaab yeh hai. 80 hits, har ek 2 ms, aur 20 misses, har ek 40 ms, ka yog 960 ms hai. Yeh 100 requests ka judda hua time hai. Ek user ka wait nahi. Age 10 second, TTL 30 second, abhi window ke andar hai. Isliye value purani ho sakti hai.

## How it works

### Speed ka hisaab

Bina copy ke har request origin pe jaati hai. Lesson assumption yeh hai. 100 requests, har ek 40 ms. Woh 4000 ms hota. Copy ke saath 80 requests 2 ms leti hain. 20 ab bhi 40 ms leti hain. Program `80 * 2 + 20 * 40` karta hai. 160 aur 800 ka yog 960 hai. Fayda 4000 se 960 tak girna hai. Farq 3040 ms ka sum hai. Nuksan yeh hai ki 80 hits mein se kuch purani ho sakti hain.

Program yeh nahi kehta ki 960 ms ek user ka wait hai. Yeh 100 requests ka judda hua time hai, ek ke baad ek, taaki comparison seedha rahe. Parallel workers is number ko wall-clock nahi banate. Unit milliseconds ka sum hai. Machines ki ginti nahi. Users ki ginti nahi.

Hit rate assumption hai. Agar hits 50 ho jayein aur misses 50, yog badal jaata hai. 50 guna 2 hai 100. 50 guna 40 hai 2000. Yog 2100 ms hai. Isliye interview mein pehle inputs bolo. Phir multiply. Jo 960 yaad kare bina 80 aur 20 ke, woh agla sawal galat karega.

### Stale ka hisaab

`StaleRead` TTL 30 second aur read ki age 10 second leta hai. `age < ttl` true hai. Isliye print 1 hai. 1 ka matlab hai yeh read abhi bhi window ke andar hai. Value purani ho sakti hai. 0 hota agar age TTL ke bahar hoti. Tab copy ko miss maanna is lesson ka rule hai. Age 30 pe comparison false hai. Age 31 pe bhi false hai. Print 0 hai.

Yeh program clock nahi padhta. Age aur TTL inputs hain. Production mein TTL chhota karoge to stale kam hoga. Misses badhenge. `TradeoffTime` ka 20 bada ho jaayega. 960 badhega. Wahi trade-off hai. Taazgi ke liye speed dena.

:::diagram
title: A hit skips the shelf
caption: The counter answers from the list. A miss still walks to the shelf. The list is faster and can be old.
lane: reader | counter list | shelf
:::

Diagram teen boxes dikhata hai. Reader maangta hai. Counter list tez copy hai. Shelf origin hai. Hit list se jawab deta hai. Shelf tak nahi jaata. Miss shelf tak jaata hai. List tez hai aur purani ho sakti hai. Shelf dheema hai aur abhi ki value deta hai. Box ka naam mat mitao. Reader, list, aur shelf alag kaam hain.

Doosri choices isi tarah bolte hain. Replica reads badhata hai aur lag laata hai. Shard ek machine ka set chhota karta hai aur join ko kai jagah puchwata hai. Queue burst rokta hai aur line ke aakhir ki request ko lambi wait deta hai. Har baar do sentences. Kya jeeta. Kya haara. Phir ek number, inputs ke saath.

| | cache hit | origin read |
| --- | --- | --- |
| Kya hai | List se jawab | Shelf se jawab |
| Syntax | 2 ms, lesson input | 40 ms, lesson input |
| Kab use karo | Jab purani value chal jaye | Jab abhi ki value chahiye |
| Speed ya memory | Tez, list ki memory | Dheema, origin ka load |
| Common pitfall | Hit ko hamesha sahi maanna | Har read ko origin pe bhej dena |

Kaun sa chunoon? Menu jaise data pe copy, jahan 10 second purana chal jaaye. Fee ya seat lock pe origin, jahan purani value galat ticket bech de. `TradeoffTime` menu wala hisaab hai. Seat lock is number se justify nahi hota. Agar galat seat bech jaaye, speed wala 960 us nuksan ko cover nahi karta.

## Example

Pehle judda hua time. Phir stale window. Guess 960 hai, phir 1.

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

80 guna 2 hai 160. 20 guna 40 hai 800. 160 plus 800 hai 960. Bina copy ke 100 guna 40 hai 4000. Farq 3040 ms ka sum hai. Ek user ki latency nahi. Age 10 hai. TTL 30 hai. Comparison true hai. Print 1 hai. Agar age 30 ya usse badi hoti, print 0 hota. Age 31 pe bhi 0 hota.

Khud try karo. Hits 50 aur misses 50 hon to yog kya hoga?

:::answer
50 guna 2 hai 100. 50 guna 40 hai 2000. Yog 2100 ms hai. Hit rate gira, isliye copy ka fayda chhota hua. TTL wala 1 is sawal mein nahi badalta.
:::

## Common mistakes

- Sirf fayda bolna aur nuksan chhod dena. Tez copy ka nuksan purani value hai.
- 960 ko ek user ka wait kehna. Woh 100 requests ka judda hua time hai. Farq 3040 bhi sum hai.
- 960 ko kisi company ka naapa hua number kehna. Inputs 80, 2, 20, aur 40 lesson assumptions hain.
- TTL ke andar ki read ko hamesha fresh maanna. Age 10, TTL 30, print 1, matlab stale ho sakti hai.
- Seat lock ko isi copy se justify karna. Wahan purani value galat bechti hai. 960 us nuksan ko cover nahi karta.
- Diagram mein box ka naam na rakhna. Reader, list, aur shelf alag kaam hain.

## Summary

- Copy tez hai aur purani value dikha sakti hai. Dono side ka naam lo, sirf speed nahi.
- 960, 80 hits at 2 ms aur 20 misses at 40 ms ka yog hai. 160 plus 800 hai 960.
- Bina copy ke wahi 100 requests 4000 ms ka sum hoti hain. Farq 3040 ms ka sum hai, ek user ka wait nahi.
- Age 10 abhi TTL 30 ke andar hai, isliye stale ho sakti hai. Program 1 print karta hai. Age 30 ya 31 pe print 0 hai.
- Inputs badlo to print badlega. Hits 50 aur misses 50 pe yog 2100 hai. 960 yaad karna kaafi nahi.

Agla chapter short code aur redirect ka hisaab karega. Copy wahan bhi aayegi, hit ek hop, miss do hop.

## Practice

1. `TradeoffTime` 960 kaise banta hai?

:::answer
80 hits, har ek 2 ms, yog 160. 20 misses, har ek 40 ms, yog 800. 160 plus 800 is 960. Yeh 100 requests ka judda hua time hai, ek user ka wait nahi. Bina copy ke yahi 100 requests 4000 ms hoti hain.
:::

2. `StaleRead` 0 kab print karega?

:::answer
Jab age TTL se chhoti na ho. Age 30 ya 31 pe comparison false hai aur print 0 hai. Tab read ko miss maanna is lesson ka rule hai. Age 10 pe print 1 rehta hai, kyunki 10, 30 se chhota hai.
:::

## Interview Q&A

:::qa
Trade-off ka jawab adhoora kab hota hai?
---
Jab aap sirf jeet batao. Copy ki jeet speed hai, TradeoffTime mein 960 versus 4000 ka sum. Haar yeh hai ki hit purana ho sakta hai. StaleRead age 10 aur TTL 30 pe 1 print karta hai, yaani window abhi khuli hai. Dono sentences ke bina design pitch nahi, feature list hai. Farq 3040 bhi bolo, unit ke saath.
:::

:::qa
960 ms ko latency kyun nahi kehte?
---
Latency ek request ka wait hai. 960 sau requests ka judda hua time hai, ek ke baad ek. Parallel workers is sum ko wall-clock nahi banate. Interview mein unit bolo. Milliseconds ka sum, users ki ginti nahi, machines ki ginti nahi. Inputs 80, 2, 20, aur 40 hain. Unke bina 960 ka koi matlab nahi.
:::

:::qa
TTL chhota karne se kya badalta hai?
---
Stale window chhoti hoti hai. Age jaldi TTL ke bahar nikal jaati hai. StaleRead 0 ki taraf jaata hai. Age 30 ya 31 pe print pehle se 0 hai. Misses badhte hain, isliye TradeoffTime ka doosra term bada hota hai aur 960 badhta hai. Taazgi mili, speed haari. Yahi choice hai. Ek hi TTL har data pe sahi nahi hota.
:::

:::qa
Kaun sa data copy karna galat hai?
---
Woh data jahan purani value nuksan kare. Seat ya fee is lesson mein origin pe rehti hai. Menu ya poster 10 second purana chal sakta hai, isliye copy chalega. TradeoffTime menu jaisa hisaab hai. Use seat lock ka proof mat banao. Agar galat seat bech jaaye, speed wala 960 us nuksan ko cover nahi karta.
:::

:::qa
Assumptions interview mein kaise bolo?
---
Pehle numbers aur units. 80 hits, 2 ms, 20 misses, 40 ms. Phir multiply. 160 plus 800 hai 960. Phir bolo yeh lesson assumption hai, kisi service ka live graph nahi. Agar sunne wala hits 50 kar de, 2100 nikaalo, 960 pe atke mat raho. 50 guna 2 hai 100. 50 guna 40 hai 2000. Jo dubara nikaal sake, usne trade-off samajha.
:::
