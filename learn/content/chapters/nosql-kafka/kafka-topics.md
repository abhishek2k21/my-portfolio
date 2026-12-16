---
title: "Topic ek log hai"
slug: kafka-topics
section: nosql-kafka
description: "Topic append-only list hai. Offset message ki position hai, 0 se. Yeh memory ki list hai. Koi broker process nahi chal raha."
tags: ["kafka", "topic", "offset", "log"]
code: java
template: concept
---

## Why it matters

Redis list pop par message hata deti hai. Ek naya reader purani history nahi dekh paata. Order events ko kai log dubara padhna chahte hain, aur beech mein update chhupana unka hisaab tod deta hai. Interviewer offset 0, replay, aur retention maangta hai, clock ke bina. Bina is idea ke naya reader khali log dekhta hai. Asli job mein order-created aur order-paid log ke end par judte hain, aur har reader apna offset khud yaad rakhta hai.

## Definition

Kafka ka topic ek naam wali log hai. Log ka matlab hai messages sirf aage judte hain. Beech mein update nahi hote. Offset us message ki position hai, aur English mein ise offset kehte hain. Woh 0 se shuru hota hai. Pehla message offset 0 hai. Doosra offset 1 hai. Partition topic ka ek ordered tukda hai. Is chapter mein ek hi tukda hai, isliye offset seedha dikhta hai.

Chhota example: `order-created` offset 0 par hai aur `order-paid` offset 1 par. Naya reader 0 se dono padhta hai. Agla offset 2 hai.

## How it works

### End par jodo, beech mein mat badlo

Topic ek `ArrayList` jaisa hai is model mein. Pehle `order-created`, phir `order-paid`. Loop index ko offset kehta hai. Beech mein `set` nahi hai. Aap offset 0 ko badal nahi sakte bina log ko todhe. Yeh immutability ka chhota roop hai. Galat event aaye to naya event bhejo, jaise `order-cancelled`. Purana mat mitao. Jo reader pehle padh chuka hai, uske paas purana event rehna chahiye. Update chhupaoge to uska hisaab bigdega.

Offset integer hai aur aage badhta hai. Is chhote model mein gap nahi hai. Asli broker kabhi gap dikha sakta hai. Mat kehna ki har cluster par numbers hamesha 0, 1, 2 lagatar honge. Kehna: position aage badhti hai, peeche nahi. Hamara print lagatar hai kyunki ek list hai. Do producers ek saath likhen to order alag ho sakta hai. Yahan ek thread hai.

Topic ka naam subject hai. `orders` mein order events. `payments` mein payment events. Dono ko ek topic mein daaloge to har reader dono ko filter karega. Alag topic alag retention bhi de sakta hai. Hamare print mein naam string ke andar hai, alag variable nahi. Ek list ek subject hai. Key abhi nahi hai. Key baad ke chapter mein partition choose karegi. Yahan offset hi address hai. Reader kehta hai: mujhe offset 1 do. Woh `order-paid` hai.

### Padhne se message nahi mit-ta

Naya reader `replay from 0` karta hai, phir `read 0 order-created`, `read 1 order-paid`, phir `live tail next offset=2`. Live tail ka matlab hai naya message yahin aayega. Purane messages gaye nahi. Redis `LPOP` message hata deta hai. Kafka consumer padh kar bhi message chhodta hai. Queue ek reader ko message dekar hata deti hai. Log kai readers ko wahi message deti hai. Yeh interview ki ek line hai.

Har reader apna offset yaad rakhta hai. Ek reader 1 tak pahunch chuka ho to woh 2 se aage badhega. Doosra reader 0 se shuru ho sakta hai. Topic unka offset nahi mitaata. Is program mein doosra reader hi hai. Apna offset group ke saath rakhna agle chapter ka kaam hai. Yahan itna hai ki log poori hai.

Retention policy batati hai message kitni der rahe. Saat din ya ek size. Uske baad offset gayab ho sakta hai. Yeh pop nahi hai. Yeh expiry hai. Hamare paas expiry nahi hai, isliye replay hamesha 0 se chalta hai. Log tab tak poori hai jab tak retention use rakhe. Forever mat kehna. Disk sasti nahi hoti. Compact topic alag hai. Usme ek key ka latest message rehta hai, purane versions hat sakte hain. Hamara topic compact nahi hai. Dono events rehte hain. Compact tab lo jab latest state chahiye, history nahi. History chahiye to kuch mat hatao.

### Log aur reader alag hain

Topic ko pata nahi kaun padh raha hai. Woh sirf offset se message deta hai. Reader khud yaad rakhe ki woh kahan tak pahuncha. Yeh Redis list se ulta hai, jahan pop reader aur store ko ek kar deta hai. Alag rakhne ka fayda yeh hai ki naya reader purani history padh sakta hai. Nuksan yeh hai ki koi reader offset na badlaye to woh peeche reh jaata hai. Lag baad ka metric hai. Yahan metric nahi hai. Log aur reader do cheezein hain.

Producer woh hai jo append karta hai. Consumer woh hai jo padhta hai. Consumer group, jo kai consumers ko partitions baantta hai, agle chapters mein aayega. Is chapter mein ek reader hai. Use group mat kaho. Ek reader poori list padh sakta hai. Group tab chahiye jab kaam baantna ho aur ek message ek baar process ho.

Ek list ke andar order fixed hai. `order-created` offset 0 par hai aur `order-paid` offset 1 par. Shuru se chalne wala reader 1 ko 0 se pehle nahi dekhega. Do partitions ke beech order ka promise nahi hota. Woh agla chapter hai. Kai slices par 0 hamesha 1 se pehle dikhega, yeh mat kehna. Ek list par haan.

| | Redis list | Kafka topic |
| --- | --- | --- |
| Kya hai | Pop par message hat-ta hai | Append-only log, padhne par rehta hai |
| Syntax | `LPOP` left se nikalta hai | offset 0, phir offset 1 |
| Kab use karo | Ek reader, agla item | Kai readers, purani history |
| Speed ya memory | Message ek baar jaata hai | Retention tak disk par rehta hai |
| Common pitfall | Doosra reader use nahi dekhta | Forever maan lena, ya beech mein update |

Kaun sa chunoon? Sirf agla item ek reader ko dena ho to Redis list. Wahi event kai readers ko, aur baad mein 0 se, dena ho to topic.

Dono files memory ki list hain. Koi socket nahi. Comment `concept-model` hai. Koi broker process nahi chal raha. Add turant return karta hai. Disk flush nahi. Process khatam, list khatam. Durability broker ka kaam hai. Replication is chapter mein nahi. Ek copy hai. Yeh program crash ke baad messages nahi rakhta.

## Example

Do events end par judte hain. Offset 0 par paid hai ya created, guess karo.

```java TopicLogDemo.java run
public class TopicLogDemo {
    public static void main(String[] args) {
        // concept-model: a topic is an append-only log. Kafka is not running.
        java.util.List<String> topic = new java.util.ArrayList<>();
        topic.add("order-created");
        topic.add("order-paid");
        for (int i = 0; i < topic.size(); i++) {
            System.out.println("offset " + i + " " + topic.get(i));
        }
    }
}
```

Pehli line offset 0 par kaun sa event hai? Guess karo.
**Expected output**

```output
offset 0 order-created
offset 1 order-paid
```

Pehla append offset 0 hai. Doosra offset 1 hai. Beech mein koi update nahi hua. Galat event aaye to use mitao mat. Naya event bhejo. Ek list ke andar order pakka hai.

Naya reader shuru se padhta hai. Agla offset 1 hoga ya 2, guess karo.

```java TopicRetainDemo.java run
public class TopicRetainDemo {
    public static void main(String[] args) {
        // concept-model: a new reader replays the log from offset 0. No broker.
        String[] log = {"order-created", "order-paid"};
        System.out.println("replay from 0");
        for (int i = 0; i < log.length; i++) System.out.println("read " + i + " " + log[i]);
        System.out.println("live tail next offset=" + log.length);
    }
}
```

Live tail 2 hai ya log khali ho gayi? Guess karo.
**Expected output**

```output
replay from 0
read 0 order-created
read 1 order-paid
live tail next offset=2
```

Reader 0 se dono messages padhta hai. Log khali nahi hoti. Next offset 2 hai kyunki do messages hain. Naya message wahi aayega. Redis pop hota to pehla read message hata deta. Yahan nahi hata.

Khud try karo. Offset 0 par `order-cancelled` likh kar purana `order-created` mita do. Purana reader kya kho deta hai?

:::answer
Woh pehla event kho deta hai. Log sirf aage badhti hai. Galat khabar ke liye naya event bhejo, offset 2 par. Jo reader offset 0 padh chuka hai, uske hisaab mein created rehna chahiye. Beech ka update us hisaab ko tod deta hai.
:::

## Common mistakes

- Galat event ko mita dena. Naya event bhejo, purana rehne do.
- Padhne ko pop samajhna. Topic message chhodta hai, Redis list hataati hai.
- Retention ko forever keh dena. Time ya size ke baad offset gayab ho sakta hai.
- Is chhote model ke lagatar 0, 1, 2 ko har broker ka rule bana dena. Position aage badhti hai.
- Ek reader ko consumer group keh dena. Group baad mein aata hai, jab kaam baantna ho.

## Summary

- **Append.** `order-created` offset 0 hai aur `order-paid` offset 1 hai. Beech mein update nahi hota.
- **Replay.** Naya reader 0 se dono padhta hai. Next offset 2 hai. Message delete nahi hota.
- **Retention.** Expiry time ya size hai, pop nahi. Is demo mein clock nahi hai.
- **Reader.** Har reader apna offset rakhta hai. Topic ko pata nahi kaun padh raha hai.
- **Memory.** Yeh list crash ke baad nahi bachti. Durability broker ka kaam hai, yahan shape hai.

Agla chapter Partition aur offset hai, jahan har tukde ka offset 0 se shuru hota hai aur same key same tukde par rehti hai.

## Practice

1. Do events ke offset kya hain, aur agla offset kya hoga?

:::answer
`order-created` offset 0 hai. `order-paid` offset 1 hai. Agla likhne wala offset 2 hai. Append sirf end par hota hai. Galat event ko mitao mat. Naya event bhejo.
:::

2. Naya reader message kyun nahi mitaata?

:::answer
Topic padhne par message rakhta hai. Redis `LPOP` hata deta hai. Naya reader 0 se dono events dekhta hai. Live tail agla offset 2 hai. Har reader apna offset rakhta hai. Queue ek reader ko dekar mita deti hai.
:::

## Interview Q&A

:::qa
Topic aur Redis list mein farak kya hai?
---
Redis list pop par message hata deti hai. Topic padhne par message rakhta hai. Kai readers wahi offset 0 aur 1 padh sakte hain. Queue ek reader ko dekar mita deti hai. Offset position hai, 0 se. Log sirf aage badhti hai. Galat event ko mitao mat. Naya event bhejo, jaise cancelled.
:::

:::qa
Offset kya hai?
---
Ek message ki position us ordered tukde mein, 0 se shuru. Pehla event 0 hai, doosra 1, aur agla likhne wala 2. Position peeche nahi jaati. Is chhote model mein gap nahi hai. Asli broker gap dikha sakta hai. Mat kehna ki har cluster par numbers hamesha lagatar honge. Kehna: woh aage badhte hain.
:::

:::qa
Replay 0 se kyun chal raha hai?
---
Is demo mein retention expiry nahi hai. Message delete nahi hota. Naya reader poori list dekh sakta hai. Next offset 2 hai kyunki do messages hain. Asli retention time ya size ke baad mita sakti hai. Forever mat bolo. Compact topic alag hai, latest key rakhta hai. Hamara compact nahi.
:::

:::qa
Yeh Kafka broker kyun nahi hai?
---
`ArrayList` memory mein hai. Port nahi khula. Crash ke baad list nahi bachti. Durability aur replication broker ke hain. Comment `concept-model` hai. Shape sach hai: append, offset, replay. Ek list ko cluster mat kehna. Producer append karta hai aur consumer padhta hai.
:::
