---
title: "Consumer group"
slug: kafka-consumer-groups
section: nosql-kafka
description: "Consumer group partitions split karta hai taaki ek slice ek member padhe. Doosra group wahi log dubara padhta hai. Koi broker process nahi chal raha."
tags: ["kafka", "consumer-group", "rebalance", "offset"]
code: java
template: concept
---

## Why it matters

Do members ek hi partition padhen to `order-created` do baar bill ban sakta hai. Analytics ko wahi event chahiye, billing ke offset ko chhede bina. Member crash ho jaaye to uska slice kisi aur ke paas jaana chahiye, 0 se nahi. Interviewer group, doosra group, aur rebalance maangta hai. Asli job mein billing aur analytics alag group id rakhte hain, aur galat nayi id purane bills dubara bana sakti hai.

## Definition

Consumer group consumers ka ek set hai jo ek topic ke partitions aapas mein split karte hain. Group ke andar ek partition ek hi member ke paas hota hai, isliye ek message us group mein ek baar process hota hai. Doosra group alag set hai. Woh wahi log dubara padhta hai, apne offsets ke saath. English mein ise consumer group kehte hain.

Chhota example: billing mein A partition 0 padhta hai, `order-created`. B partition 1 padhta hai, `order-paid`. Analytics ka C akela dono padhta hai. B chala jaaye to A dono slices le leta hai.

## How it works

### Ek slice, ek member

Billing ki pehli do lines yeh hain. A sirf partition 0 offset 0 padhta hai. B sirf partition 1 offset 0. Dono ek hi group mein hain, isliye kaam banta hai, copy nahi. Agar A aur B dono partition 0 padhen, to `order-created` do baar bill ban sakta hai. Group yeh assignment se rokta hai: ek partition, ek member. Yeh lock jaisa hai, slice par, message par nahi. Message lock alag pattern hai.

Members se zyada partitions hon to ek member kai slices le sakta hai. Members zyada hon aur partitions kam, to kuch members khali baithte hain. Do partitions aur teen members mein ek member ke paas koi slice nahi. Isi liye partition count parallelism ki ceiling hai. Extra member kharidne se kaam nahi badhta jab slice hi do hon.

Committed offset woh number hai jahan tak group ne safalta se process kar liya. Agla start wahi se hota hai, 0 se nahi, jab tak aap reset na karo. Is program mein commit print nahi hai. Readers offset 0 dikhate hain, matlab shuru. Group partition ke saath offset yaad rakhta hai. Sirf member yaad nahi rakhta, kyunki member jaa sakta hai. Rebalance mein naya member wahi offset uthata hai.

Commit har message par mehnga ho sakta hai aur har sau par risk. Kam commit, crash par zyada dobara. Zyada commit, zyada likhai. Auto commit time par khud commit kare. Woh aasan hai, aur process se pehle commit ho jaaye to message lost ho sakta hai. Manual commit process ke baad safer hai aur dobara de sakta hai. Dono exactly once nahi hain. Crash point agle chapter mein khulega.

### Doosra group apna offset rakhta hai

Analytics ki lines C ki hain. C partition 0 aur partition 1 dono padhta hai, kyunki us group mein woh akela hai. Billing ne unhe split kar liya tha. Dono groups message ko independently padhte hain. Billing ka padhna analytics ka offset nahi badalta. Yeh log ka fayda hai. Queue mein ek reader message le jaata to doosra use na dekhta. Yahan dono dekhte hain.

Do groups tab banate hain jab do kaam hon. Billing paisa kaat-ti hai. Analytics report banati hai. Ek group mein dono kaam ek member par mat daalo agar unki speed alag ho. Dheema analytics tez billing ko rok dega agar woh ek hi thread ho. Alag group alag speed hai. A, B, aur C naam hain, processes nahi. Print hai.

Group id string hai, jaise `billing`. Do processes same id rakhte hain to woh ek group hain. Galti se nayi id, jaise `billing-2`, naya group bana deti hai aur woh 0 se padhega. Purane bills dubara ban sakte hain. Id ko config mein rakho. Code mein random mat banao. Restart par same id wahi offset, jab commit save ho. Yahan commit save nahi, sirf naam. Member id alag hai, A ya B. Woh rebalance mein badal sakti hai. Group id nahi badalni chahiye jab wahi kaam jari ho. Crash ke baad member id nayi ho sakti hai aur group id wahi.

### B jaata hai, A dono leta hai

Rebalance pehle `members=2 partitions=2` print karta hai. A owns partition 0. B owns partition 1. Phir B leaves. Phir A owns partition 0 aur A owns partition 1. Assignment dubara hui. Agar B ne commit nahi kiya aur crash hua, A wahi messages dubara dekhega. Agar commit ho chuka, A aage se chalega. Program yeh farak print nahi karta.

Rebalance ke dauran processing ruk sakti hai, jab tak naya assignment tay na ho. Members ko baar baar mat girao. Ek deploy mein sab ek saath restart hon to kai rebalances hoti hain. Rolling restart kam jhatka deta hai. Yeh operations ki baat hai, is Java file mein nahi.

Hamara print sticky hai. A pehle bhi 0 rakhta hai aur baad mein bhi. Sirf 1 uske paas aaya. Kuch purane algorithms sab slices hila dete the. Sticky ka matlab hai jitna ban sake purana owner rakho. Lines fixed hain, generic algorithm nahi. Naya member join kare to bhi rebalance hoti hai. Join aur leave dono assignment badalte hain. Rebalance sirf crash nahi hai. Humne sirf leave print kiya.

Once group ke andar hai. Across groups once nahi hai. Analytics wahi event lega. Yeh bug nahi hai agar analytics ko chahiye. Bug tab hai jab do billing groups alag id se ban jaayein. Dono paise kaatenge. Id ek rakho jahan ek baar chahiye. Exactly once ka claim mat karo. Group sharing hai. Commit aur process alag hon to duplicate reh sakta hai.

| | Ek group | Doosra group | Queue |
| --- | --- | --- | --- |
| Kya hai | Partitions members mein split | Wahi log, apna offset | Ek reader message le jaata hai |
| Syntax | A p0, B p1, id `billing` | C dono, id `analytics` | pop, doosra nahi dekhta |
| Kab use karo | Ek kaam, ek baar | Doosra kaam, alag speed | Ek consumer, message hate |
| Speed ya memory | Extra member khali, slices kam hon | Dheema kaam tez ko nahi rokta | Doosra reader history nahi |
| Common pitfall | `billing-2` 0 se dubara | Do billing ids, double charge | Log samajh kar pop kar dena |

Kaun sa chunoon? Ek baar bill chahiye to ek group id. Report alag speed se chahiye to doosra group. Message hatana ho to queue, log nahi.

Comment `concept-model` hai. Koi heartbeat, socket, ya commit log nahi. Koi broker process nahi chal raha. Do JVM nahi chale. Lines fixed print hain.

## Example

Billing do members mein split hota hai. C ek slice padhega ya dono, guess karo.

```java ConsumerGroupDemo.java run
public class ConsumerGroupDemo {
    public static void main(String[] args) {
        // concept-model: one group splits partitions. A second group reads them too.
        String[] parts = {"order-created", "order-paid"};
        System.out.println("group billing member A reads partition 0 offset 0 " + parts[0]);
        System.out.println("group billing member B reads partition 1 offset 0 " + parts[1]);
        System.out.println("group analytics member C reads partition 0 offset 0 " + parts[0]);
        System.out.println("group analytics member C reads partition 1 offset 0 " + parts[1]);
    }
}
```

Analytics ki pehli line `order-created` hai ya khali? Guess karo.
**Expected output**

```output
group billing member A reads partition 0 offset 0 order-created
group billing member B reads partition 1 offset 0 order-paid
group analytics member C reads partition 0 offset 0 order-created
group analytics member C reads partition 1 offset 0 order-paid
```

A sirf created padhta hai. B sirf paid. C dono, kyunki akela hai. Billing ka padhna C ka offset nahi badalta. Yeh copy nahi, do groups hain. Queue hota to C message na dekhta.

B leave karta hai. A ke paas sirf p0 bachega ya dono, guess karo.

```java RebalanceDemo.java run
public class RebalanceDemo {
    public static void main(String[] args) {
        // concept-model: when one member leaves, the remaining member takes both partitions.
        System.out.println("members=2 partitions=2");
        System.out.println("A owns partition 0");
        System.out.println("B owns partition 1");
        System.out.println("B leaves");
        System.out.println("A owns partition 0");
        System.out.println("A owns partition 1");
    }
}
```

Aakhri line partition 1 A ki hai ya B ki? Guess karo.
**Expected output**

```output
members=2 partitions=2
A owns partition 0
B owns partition 1
B leaves
A owns partition 0
A owns partition 1
```

Pehle A p0 aur B p1. B jaata hai. A dono leta hai. Sticky A ka 0 nahi hatata. Sirf p1 aata hai. Commit purana ho to messages dohra sakte hain. Yeh print woh farak nahi dikhata. Koi broker event nahi chala.

Khud try karo. Group id `billing-2` bana do, jab purana kaam `billing` tha. Offsets kahan se shuru honge?

:::answer
Nayi id naya group hai, isliye 0 se. Purane bills dubara ban sakte hain. Same id rakho jab ek baar chahiye, aur commit save ho. Member id badal sakti hai. Group id nahi badalni chahiye. Is demo mein commit save nahi hai.
:::

## Common mistakes

- A aur B dono ko partition 0 de dena, taaki ek event do baar bill bane.
- `billing-2` jaisi nayi id random bana dena. Woh 0 se purana kaam dohrati hai.
- Doosre group ko bug keh dena. Analytics ko wahi event chahiye ho sakta hai.
- Teen members do partitions par khareed lena. Teesra khali baithta hai.
- Group ko exactly once keh dena. Woh sharing hai. Duplicate commit par depend karta hai.

## Summary

- **Split.** Billing mein A partition 0 padhta hai aur B partition 1. Ek slice, ek member.
- **Doosra group.** Analytics ka C dono padhta hai. Uska offset billing se alag hai.
- **Rebalance.** B leave kare to A dono slices leta hai. Sticky p0 A ke paas chhodta hai.
- **Id.** Group id offsets ki hai. `billing-2` 0 se padhti hai. Member id badal sakti hai.
- **Once.** Once ek group ke andar hai. Do billing ids double charge kar sakti hain.

Agla chapter Delivery teen tarah hai, jahan commit pehle ho to message kho sakta hai aur process pehle ho to message dohra sakta hai.

## Practice

1. Billing group A aur B kya padhte hain?

:::answer
A partition 0 `order-created` padhta hai. B partition 1 `order-paid` padhta hai. Ek slice ek member. Dono ek hi event do baar nahi lete. Teen members aur do partitions mein ek khali rahega.
:::

2. B leave kare to kaun own karta hai?

:::answer
A dono own karta hai. Pehle A p0 aur B p1 tha. Yeh rebalance hai. Sticky A ka 0 nahi hatata. Commit purana ho to messages dohra sakte hain. Join bhi rebalance hai, sirf crash nahi.
:::

## Interview Q&A

:::qa
Consumer group kya hai?
---
Consumers ka set jo topic ke partitions split karta hai. Andar ek partition ek member ke paas hota hai, isliye us group mein message ek baar process hota hai. Doosra group apne offsets se wahi log dubara padhta hai. Billing A p0 aur B p1. Analytics C dono, kyunki akela hai. Queue mein doosra reader message nahi dekhta. Yeh print hai, broker nahi.
:::

:::qa
Offset member ka kyun nahi hota?
---
Member crash ho sakta hai. Group id wahi rehti hai aur naya member committed offset se aage badhta hai. Member id badal sakti hai. Galti se nayi group id, jaise `billing-2`, 0 se padhegi aur purane kaam dohra sakti hai. Id config mein rakho, random mat banao. Is demo mein commit save nahi hai.
:::

:::qa
Rebalance kya karti hai?
---
Partitions ko members ke beech dubara split karti hai. B jaaye to A uska slice le leta hai. Join par bhi assignment badalta hai. Sirf crash nahi. Sticky purana owner jitna ban sake rakhti hai. Hamare print mein A ka p0 nahi hilta, sirf p1 aata hai. Processing ruk sakti hai jab tak assignment tay na ho.
:::

:::qa
Do groups double charge kab karte hain?
---
Jab dono billing hon, alag id se. Har group message padhega aur paise kaat sakta hai. Analytics alag id theek hai kyunki kaam alag hai. Once group ke andar hai, groups ke beech nahi. Exactly once ka claim mat karo. Commit aur process alag hon to duplicate reh sakta hai.
:::
