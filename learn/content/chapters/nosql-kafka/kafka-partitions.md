---
title: "Partition aur offset"
slug: kafka-partitions
section: nosql-kafka
description: "Partition topic ka ordered tukda hai. Offset us tukde mein 0 se shuru hota hai. Same key same tukde par rehti hai. Koi broker process nahi chal raha."
tags: ["kafka", "partition", "offset", "key"]
code: java
template: concept
---

## Why it matters

Ek topic kai machines par likh sake, isliye uske kai ordered tukde hote hain. Sirf offset 0 kehna adhoora hai jab do tukde hon, kyunki dono ka 0 alag message hai. Order tab toot-ta hai jab ek order ki events alag tukdon par chale jaayein. Interviewer address, key, aur hash ki seema maangta hai. Asli job mein order id ek hi partition choosti hai, taaki created hamesha paid se pehle usi list mein rahe.

## Definition

Partition topic ka ek ordered tukda hai. Offset usi partition ke andar message ki position hai, aur English mein ise offset kehte hain. Har partition apna offset 0 se shuru karta hai. Doosre partition ka offset 0 pehle partition ka offset 0 nahi hai. Address do numbers ka hai: partition aur offset.

Chhota example: partition 0 par `a` phir `c` hai, next offset 2. Partition 1 par sirf `b` hai, next offset 1. Key `order-1` dono baar partition 0 par jaati hai.

## How it works

### Har tukde ka apna offset

Pehla program do arrays hai. Pehla `a` aur `c`. Doosra sirf `b`. Loop partition number aur uske andar ka offset print karta hai. Next partition 0 offset 2 isliye hai kyunki do messages hain. Next partition 1 offset 1 hai kyunki ek message hai. Sirf offset 0 kehna adhoora hai. Interview mein dono numbers likho.

Order sirf ek partition ke andar hai. `a` hamesha `c` se pehle hai partition 0 par. `b` aur `a` ke beech koi promise nahi, kyunki woh alag lists hain. Business ko `a` ke baad hi `b` chahiye to unhe ek hi partition par rakho. Kai partitions tab lo jab order alag keys ka ho. Parallelism order ko tod sakta hai agar aap use slices ke across maango.

Partition count ek faisla hai. Zyada partitions zyada parallel readers dete hain, kyunki aam model mein ek reader ek partition padhta hai. Kam partitions order ko ek jagah rakhte hain. Hamare paas 2 hain, taaki mod 2 dikhe. 2 padhai hai. Hazaar bolna guess hai. Count us parallelism se aata hai jo aap chahte ho, aur order ki zarurat se. Dono ko ek number mein chhupao mat.

Count badalna keys ko naye partition par bhej sakta hai. Purana `order-1` partition 0 par tha. Naya count use 1 par bhej sakta hai. Purani history 0 par reh jaati hai aur nayi 1 par. Reader dono jagah dekhe bina order toot jaata hai. Count ko halka mat badlo. Demo count 2 fixed hai.

### Key slice choosti hai

Partition `abs(hashCode) % n` hai, `n` 2. `order-1` dono baar partition 0. `order-2` partition 1. Yeh deterministic hai. Random nahi. Kafka ka default partitioner murmur2 hai, Java `hashCode` nahi. Mat kehna ki broker yahi `hashCode` use karta hai. Kehna: same key same partition, hash se. Hamara hash Java ka `hashCode` hai. Asli client par number alag ho sakta hai. Idea pass hona chahiye. Count formula ka hissa hai. Count 3 hota to `n` 3 hota aur numbers badal jaate.

Null key, ya key na ho, to broker round-robin kar sakta hai. Tab `order-1` ki do events alag partitions par ja sakti hain aur order tut jaata hai. Jahan order chahiye, key do. Key order id ho, user id nahi, agar aap ek order ki events ka order chahte ho. User id key hogi to us user ke saare orders ek partition par judenge. Kabhi theek hai. Kabhi ek partition bhaari ho jaata hai. Key ka matlab bolo.

Hot key ka matlab hai ek key itni garam ki uska partition akele kaam kare aur doosre araam karen. Parallelism ka fayda khatam. Ise size compare karke dekho, guess se nahi. Hamare teen calls mein yeh nahi dikhta. Order id aksar chhoti hoti hai. Country jaisi broad key ek desh ka saara traffic ek slice par le jaati hai. Key itni broad mat banao. Key beech mein mat badlo. Kabhi user id, kabhi order id, do slices bana degi. Ek key choose karo. Version event mein rakho, key mein nahi, jab tak version order ka hissa na ho.

### Padhna bhi do numbers se

Reader ko partition 0 offset 1 do to message `c` hai. Partition 1 offset 1 abhi hai hi nahi. Next 1 ka matlab hai offset 0 likha ja chuka hai aur 1 khali hai. Galat partition par sahi offset galat message hai ya missing. Commit bhi dono numbers yaad rakhe. Sirf offset commit karna kai slices par bhatakta hai. Group ke saath commit agle chapter mein aayega.

Lag har partition ka alag hota hai. Formula next offset minus reader offset hai. Partition 0 ka next 2 hai aur reader 0 hai, to lag 2 hai. Partition 1 ka next 1 hai aur reader 0 hai, to lag 1 hai. Dono ka jod 3 hai. Average ek atke hue slice ko chhupa sakta hai. Yeh metric yahan print nahi hota.

Rebalance ka matlab hai partitions ko readers ke beech dubara baantna. Koi reader chala gaya to uska partition doosre ke paas chala jaata hai. Naya reader committed offset se aage badhta hai. Purana commit ho to kuch messages do baar process honge. Woh delivery wala at-least-once hai. Yahan sirf naam hai. Code agle chapter mein hai. Ek partition ek time par ek group mein ek reader ke paas hota hai. Do readers ek hi partition padhen to order aur double work dono hote hain. Do groups hon to dono poori topic padhte hain. Woh agla faisla hai.

| | Ek partition | Same key | Null key |
| --- | --- | --- | --- |
| Kya hai | Ek ordered list | Hash se ek slice | Round-robin |
| Syntax | offset 0 phir 1 | `abs(hashCode) % 2` | key missing |
| Kab use karo | Ek hi order chahiye | Ek order id ki events | Order ki zarurat na ho |
| Speed ya memory | Parallel readers kam | Ek hot key slice bhaari | Events alag slices par |
| Common pitfall | Sirf offset bolna | Count beech mein badalna | `order-1` ka order tutna |

Kaun sa chunoon? Ek order ki events ka order chahiye to same order id, fixed count, aur `abs(hashCode) % n`. Yeh murmur2 nahi hai. Order ki zarurat na ho tab bhi null key mat chhodo. Key do.

Comment `concept-model` hai. Do arrays aur ek sum hain. Koi port nahi khula. Koi broker process nahi chal raha. Replication aur disk yahan nahi hain. Count 2 padhai hai.

## Example

Do slices alag offsets rakhte hain. Partition 1 ka next 2 hai ya 1, guess karo.

```java PartitionOffsetDemo.java run
public class PartitionOffsetDemo {
    public static void main(String[] args) {
        // concept-model: offsets start at 0 inside each partition. No Kafka broker.
        String[][] parts = {{"a", "c"}, {"b"}};
        for (int p = 0; p < parts.length; p++) {
            for (int off = 0; off < parts[p].length; off++) {
                System.out.println("partition " + p + " offset " + off + " " + parts[p][off]);
            }
            System.out.println("next partition " + p + " offset=" + parts[p].length);
        }
    }
}
```

Partition 0 ki doosri line `c` hai ya `b`? Guess karo.
**Expected output**

```output
partition 0 offset 0 a
partition 0 offset 1 c
next partition 0 offset=2
partition 1 offset 0 b
next partition 1 offset=1
```

Partition 0 par `a` phir `c` hai. Next 2 hai. Partition 1 par `b` offset 0 hai. Woh pehle slice ka offset 0 nahi hai. Next 1 hai, isliye offset 1 abhi khali hai. Address partition plus offset hai.

`order-1` do baar chalta hai. Doosri baar partition badlega ya 0 rahega, guess karo.

```java KeyToPartitionDemo.java run
public class KeyToPartitionDemo {
    public static void main(String[] args) {
        // concept-model: partition = abs(hashCode) % n. Not the broker murmur2.
        int n = 2;
        String[] keys = {"order-1", "order-2", "order-1"};
        for (String key : keys) {
            int partition = Math.abs(key.hashCode()) % n;
            System.out.println(key + " -> partition " + partition);
        }
    }
}
```

Teesri line 0 hai ya 1? Guess karo.
**Expected output**

```output
order-1 -> partition 0
order-2 -> partition 1
order-1 -> partition 0
```

`order-1` dono baar 0 hai. `order-2` 1 hai. Formula `abs(hashCode) % 2` hai. Yeh Kafka murmur2 nahi hai. Same key same slice par rehti hai. Count 2 fixed hai, isliye teesri call hilti nahi.

Khud try karo. `order-1` ki do events ek baar user id se bhejo aur ek baar order id se. Order kya hota hai?

:::answer
Do slices ban sakte hain. Created ek partition par jaayega aur paid doosre par. Unke beech order ka promise nahi. Ek key choose karo, order id, aur us par tike raho. Null key bhi round-robin se yahi tod sakti hai.
:::

## Common mistakes

- Sirf offset bolna jab do slices hon. Address partition aur offset dono hai.
- `hashCode` ko broker ka murmur2 keh dena. Number asli client par alag ho sakta hai.
- Null key chhod dena jahan ek order ka order chahiye. Events alag slices par jaate hain.
- Count 2 ko beech mein 3 kar dena. Purani history purane slice par reh jaati hai.
- Lag ko ek average mein chhupa dena. Partition 0 par 2 aur partition 1 par 1 alag hain.

## Summary

- **Address.** Partition 0 offset 1 message `c` hai. Partition 1 offset 0 message `b` hai. Dono 0 alag hain.
- **Key.** `order-1` dono baar partition 0 hai. Formula `abs(hashCode) % 2` hai, murmur2 nahi.
- **Order.** Ek slice ke andar `a` `c` se pehle hai. Do slices ke beech promise nahi.
- **Count.** 2 padhai ke liye fixed hai. Badalne se purani key naye slice par ja sakti hai.
- **Lag.** Next minus reader offset. P0 par 2 aur P1 par 1, total 3. Average ek slice chhupa sakta hai.

Agla chapter Consumer group hai, jahan kai readers partitions baantte hain aur doosra group wahi log dubara padhta hai.

## Practice

1. Partition 0 aur partition 1 ka next offset kya hai?

:::answer
Partition 0 ka next 2 hai, kyunki `a` aur `c` hain. Partition 1 ka next 1 hai, kyunki sirf `b` hai. Offset har slice mein 0 se shuru hota hai. Sirf offset bolna adhoora hai.
:::

2. `order-1` do baar kis partition par jaata hai?

:::answer
Partition 0 par. `order-2` partition 1 par jaata hai. Formula `abs(hashCode) % 2` hai. Yeh Kafka ka murmur hash nahi hai. Same key same slice. Null key order tod sakti hai.
:::

## Interview Q&A

:::qa
Partition aur offset ka address kya hai?
---
Partition kaun si list hai. Offset us list ka index hai, 0 se. Partition 0 offset 1 message `c` hai. Partition 1 offset 0 message `b` hai. Dono offset 0 alag messages hain. Sirf offset bolna adhoora hai jab slices kai hon. Commit dono numbers yaad rakhe. Galat slice par sahi offset galat message hai.
:::

:::qa
Same key same partition kyun rakhte hain?
---
Taaki us key ki events ka order ek list mein rahe. `order-1` do baar partition 0 par jaata hai is demo mein. Do slices ke beech order ka promise nahi. Key order id ho jab ek order ka order chahiye. Null key round-robin karke order tod sakti hai. Key beech mein mat badlo.
:::

:::qa
Yeh hashCode Kafka ka murmur2 kyun nahi hai?
---
Broker murmur2 use karta hai. Hamara picker `abs(hashCode) % n` hai. Asli client par partition number alag ho sakta hai. Idea same hai, number hamesha yahi nahi. Count formula ka hissa hai. `n` 2 isliye hai kyunki partitions 2 hain. Count badloge to keys hilengi. Demo count fixed rakhta hai.
:::

:::qa
Hot key parallelism ko kaise khatam karti hai?
---
Ek key ka partition akele kaam karta hai, baaki khali rehte hain. Country jaisi broad key yeh karti hai. Order id aksar chhoti hoti hai. Size compare karke dekho, guess se nahi. Hamare teen calls mein yeh nahi dikhta. Lag bhi har slice ka alag hai, average se chhupa mat dena.
:::
