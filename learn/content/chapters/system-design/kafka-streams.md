---
title: "Kafka and event streams"
slug: kafka-streams
section: system-design
description: "Key 42 aath partitions pe 2 pe jaati hai. Log end 100 aur offset 88 ka lag 12 hai."
tags: ["kafka","partition","lag"]
template: concept
code: java
---

## Why it matters

Jo kaam ek reader ke baad mit jaaye, use doosri baar koi nahi padh sakta, aur dheema reader yeh nahi dikhata ki woh kitna peeche hai. Interviewer poochta hai ki order kahan rehta hai, aur lag kya hai. Asli job mein ek customer ki updates ek hi order mein rehni chahiye, aur slow reader ka gap naapna aana chahiye. Is lesson ki assumption yeh hai: key 42, 8 partitions pe, 2 pe jaati hai, aur log end 100 mein se offset 88 ghatao to lag 12 hai. Yeh kisi cluster ka traffic nahi hai.

## Definition

Event stream ek append-only log hai. Record sirf aakhir mein judta hai, beech ki line rewrite nahi hoti. Topic us log ka naam hai. Partition topic ka ek ordered tukda hai. Key remainder se woh tukda chunti hai, isliye wahi key ek hi order mein rehti hai. Offset us partition mein ek record ki position hai.

Ek register socho jismein nayi line sirf neeche judti hai. Queue ek parchi hai jise kaam ke nishaan ke baad phenk dete ho, isliye doosra reader use nahi dekh pata. Register tab tak rehta hai jab tak purane panne na hata diye jaayein, isliye purani line se phir shuru kar sakte ho.

Chhota example: key 42 aur 8 partitions pe `42 % 8` hota hai, aur `PartitionOf` 2 print karta hai. Log end 100 mein se offset 88 ghatao to 12, aur `ConsumerLag` 12 print karta hai.

## How it works

### Ek key, ek tukda

Order poore topic ka nahi hota. Woh ek partition ka hota hai, ek ordered tukda. Key us tukde ko remainder se chunti hai. `PartitionOf` key 42 aur 8 partitions leta hai aur `42 % 8` print karta hai, jo 2 hai, kyunki 8 guna 5 barabar 40 hai aur bacha 2 hai. Wahi key hamesha wahi remainder chhodti hai, isliye key 42 ke saare records partition 2 pe, append ke order mein, rehte hain. Doosri key usi tukde pe aa sakti hai. Key 50 ka remainder bhi 2 hai. Dono ek slice share karti hain, aur slice ka order ek hi rehta hai. Key 40 ka remainder 0 hai, alag slice, aur file 0 print nahi karti. Woh 2 print karti hai.

Partition count badlo to remainder badalta hai aur key hilti hai. Purane records purane slice pe rehte hain. Naye records usi key ke doosri jagah ja sakte hain, aur ek order do slices mein toot jaata hai. Isliye is lesson mein partition count fixed hai jab aap order ki baat karte ho. Aath partitions yahan lesson ka input hain, kisi cluster ki ginti nahi.

### Offset, lag, aur doosri padhai

Offset ek bookmark hai: us partition mein ek record ki position. Consumer offset batata hai reader kahan tak pahuncha. Log end sabse naye record ke baad ki position hai. Lag log end minus consumer offset hai. End 100 aur offset 88 se 12 bachta hai. `ConsumerLag` 12 print karta hai. Woh 12 records ab bhi log mein hain, intezar mein. Lag is baat ki nishani hai ki consumer peeche hai. Yeh kisi company ki live metric nahi hai. End ya offset badloge to print badlega.

Consumer group readers ka woh set hai jo topic baantta hai. Har partition group ke ek hi consumer ko milta hai, taaki us group ke do reader ek slice ko cheer kar uska order na todein. Doosra group readers ka alag set hai, apne offsets ke saath. Yeh tabhi ho sakta hai jab log record ko rakhe. Replay ka matlab hai purane offset se phir shuru karna, jab tak record wahan ho. Retention woh limit hai, time ki ya size ki, jiske baad purane records delete ho jaate hain. Retention unhe hata de to woh purana offset chala jaata hai, aur un records ka replay fail hota hai.

Traditional queue ack ke baad message hata deti hai. Ack consumer ka signal hai ki usne message le liya. Parchi phenk di to use phir nahi padh sakte. Producer ko dubara bhejna padta. Log ko woh dubara bhejna nahi chahiye. Record retention tak rehta hai, aur naya reader, ya wahi reader peeche khiska hua, purane offset se shuru kar sakta hai.

:::diagram
title: Key 42 ek hi slice pe
caption: Key 42, 8 partitions pe, partition 2 pe jaati hai, aur log end 100 mein se offset 88 ghatao to lag 12 bachta hai.
lane: producer | partition | consumer group
:::

| | queue | append-only log |
| --- | --- | --- |
| Kya hai | Kaam ki ek line | Topic, us log ka naam jo sirf aakhir mein badhta hai |
| Consumer khatam hone ke baad | Ack message hata deta hai, phir use nahi padh sakte | Record retention tak rehta hai |
| Order | Ek line, ek sequence | Order ek partition ke andar hai, key remainder pe tikti hai |
| Replay | Jo message ja chuka, usse phir shuru nahi kar sakte | Purane offset se shuru karo, jab tak log use rakhe |
| Common pitfall | Doosre reader se wahi job ki ummeed | Partitions ke aar paar order maan lena, ya lag 12 ko live metric kehna |

Kaun sa chunoon? Queue lo jab kaam ek baar ho aur use phir padhna na ho. Append-only log lo jab replay chahiye, ek se zyada reader group chahiye, ya key ka order chahiye. `PartitionOf` 2 print karta hai. `ConsumerLag` 12 print karta hai. Key ya end badloge to print badlega.


## Example

Pehle partition. Phir lag. Guess: 2, phir 12.

```java PartitionOf.java run
public class PartitionOf {
    public static void main(String[] args) {
        // key 42 on 8 partitions stays on the remainder
        int key = 42;
        int partitions = 8;
        System.out.println(key % partitions);
    }
}
```

**Expected output**

```output
2
```

Har line pe, `key` 42 hai aur `partitions` 8 hain. `println` `key % partitions` print karta hai. 8 guna 5 barabar 40 hai, aur 42 mein se 40 ghatao to 2 bachta hai, isliye line 2 hai. Comment kehta hai ki key usi remainder pe rehti hai. Wahi key hamesha partition 2 pe jaati hai, isliye uske records ek hi order mein rehte hain.

```java ConsumerLag.java run
public class ConsumerLag {
    public static void main(String[] args) {
        // log end 100, consumer offset 88
        int end = 100;
        int offset = 88;
        System.out.println(end - offset);
    }
}
```

**Expected output**

```output
12
```

Har line pe, `end` 100 hai, log ka end. `offset` 88 hai, consumer ka offset. `println` `end - offset` print karta hai, jo 12 hai. Comment un dono positions ka naam leta hai. Lag 12 ka matlab hai reader end se 12 records peeche hai. Records log mein ab bhi hain. Queue ack ke baad unhe hata deti.

Khud try karo. Key 40, 8 partitions pe, kaun sa remainder chhodti hai?

:::answer
0. 8 guna 5 barabar 40 hai, remainder 0 hai, isliye woh key partition 0 pe jaati. File key 42 rakhti hai, aur `PartitionOf` 2 print karta hai. Key badloge to slice badlega. Lag alag hai: 100 minus 88 phir bhi 12 hai.
:::


## Common mistakes

- Poore topic ko ek order samajhna. Order ek partition ke andar hai, aur key 42 partition 2 pe rehti hai.
- Ack ke baad doosri padhai ki ummeed rakhna. Queue message hata deti hai. Log use retention tak rakhta hai.
- Lag 12 ko kisi cluster ki live metric kehna. End 100 aur offset 88 lesson ke inputs hain.
- Partition count badal kar purani key ko purane slice pe maan lena. Remainder hilta hai.
- Ek hi group ke do consumers ko ek partition dekar us slice ka order todna.

## Summary

- **Partition.** Key 42, 8 partitions pe, remainder 2 chhodti hai, aur `PartitionOf` 2 print karta hai.
- **Order.** Wahi key usi slice pe rehti hai, isliye uske records append ke order mein rehte hain.
- **Lag.** Log end 100 mein se offset 88 ghatao to 12, aur `ConsumerLag` 12 print karta hai.
- **Replay.** Purane offset se phir shuru karte ho, jab tak retention record ko rakhe.
- **Queue.** Ack ke baad message ja chuka hota hai, isliye doosra reader use nahi dekh sakta.

Lag 12 is baat ki nishani hai ki consumer peeche hai. Agle chapter ka naam Backpressure and dead-letter queues hai. Woh batata hai ki line bhar jaaye, ya message hamesha fail ho, to kya karna hai.

## Practice

1. `PartitionOf` kya print karta hai, aur key 40 kahan jaati hai?

:::answer
2. Key 42 modulo 8 barabar 2 hai, kyunki 8 guna 5 barabar 40 hai aur bacha 2 hai. Key 40 modulo 8 barabar 0 hai, isliye woh key partition 0 pe jaati. File 2 print karti hai kyunki file ki key 42 hai. Wahi key, wahi remainder, wahi slice.
:::


2. Lag 12 kaise banta hai, aur log ko phir kyun padh sakte hain?

:::answer
Log end 100 mein se consumer offset 88 ghatao to 12. `ConsumerLag` wahi farq print karta hai. Records retention tak log mein rehte hain, isliye replay purane offset se shuru ho sakta hai. Queue ack ke baad message hata deti hai, aur phir padhne ko kuch nahi bachta.
:::


## Interview Q&A

:::qa
Key 42 partition 2 pe kyun jaati hai?
---
Partition topic ka ek ordered tukda hai, aur key us tukde ko remainder se chunti hai. 8 guna 5 barabar 40 hai, 42 mein se 40 ghatao to 2, isliye `42 % 8` barabar 2 hai. `PartitionOf` 2 print karta hai. Wahi key hamesha wahi remainder chhodti hai, isliye uske records ek hi order mein rehte hain. Key 40 remainder 0 chhodti. Partition count badloge to remainder key ko doosre slice pe le ja sakta hai.
:::


:::qa
Lag kya hai, aur yahan 12 ka matlab kya hai?
---
Lag log end minus consumer offset hai. Offset us partition mein reader ki position hai. End 100 aur offset 88 se 12 bachta hai, aur `ConsumerLag` 12 print karta hai. Woh 12 records log mein ab bhi hain. Number kehta hai reader peeche hai. Yeh lesson assumption hai, kisi cluster ka naapa hua lag nahi. Offset aage badhao to lag ghatta hai.
:::


:::qa
Log replay kyun de sakta hai aur queue kyun nahi?
---
Queue ack ke baad message hata deti hai. Ack woh signal hai ki consumer ne message le liya. Message ja chuka ho to doosri padhai tabhi hoti hai jab producer dubara bheje. Append-only log record ko retention tak rakhta hai. Retention time ya size ki limit hai, uske baad delete hota hai. Replay purane offset se phir shuru karna hai, jab tak record wahan ho. Retention ke baad woh offset nahi rehta.
:::


:::qa
Consumer group har partition ek consumer ko kyun deta hai?
---
Order ek partition ke andar rehta hai. Us group ke do consumer ek hi slice padhein to sequence toot sakti hai aur key ka order kharab ho jaata hai. Group har partition ek consumer ko deta hai taaki woh slice ek sequence rahe. Doosra group alag readers hain, apne offsets ke saath, kyunki log records ab bhi rakhta hai. Ek group doosre ke liye log delete nahi karta.
:::
