---
title: "Topic ek log hai"
slug: kafka-topics
section: nosql-kafka
description: "Topic append-only list hai. Offset message ki position hai, 0 se. Broker nahi chal raha."
tags: [kafka, topic, offset, log]
---

## Introduction

Kafka ka topic ek naam wali log hai. Log ka matlab hai messages sirf aage judte hain, beech mein update nahi hote. Offset us message ki position hai, 0 se shuru. Pehla message offset 0 hai, doosra offset 1. Partition topic ka ek ordered tukda hai. Is chapter mein ek hi tukda hai, taaki offset seedha dikhe. Agla chapter kai partitions lega. Flipkart ka order bus yeh file nahi hai. Program concept-model hai. Koi broker nahi chal raha.

Pehla program order-created aur order-paid append karta hai aur offset 0 aur 1 print karta hai. Doosra program naya reader ban kar 0 se replay karta hai aur batata hai agla offset 2 hoga. Redis list pop karti thi. Topic pop nahi karta. Message log mein rehta hai jab tak retention use mitaaye. Retention is program mein time nahi hai. Sirf yeh hai ki reader ke padhne se message nahi mit-ta.

## 1. Append only

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Append only
subtitle: Jaise Flipkart do order events ko aage jod kar dikhaye
nodes: Append | Zero | One
captions: end | created | paid
pill: ok | focus
step: 1. Append | Append message ko list ke end mein rakhta hai. | focus: 0
step: 2. Zero | Zero pehli message order-created hai. | focus: 1
step: 3. One | One doosri message order-paid hai. | focus: 2
:::

### 1.1 Offset 0 aur 1

:::steps
title: Offset 0 aur 1
subtitle: Jaise Flipkart aur Offset 0 aur 1
nodes: Append | Zero | One
captions: end | created | paid
pill: ok | focus
step: 1. Append | Append message ko list ke end mein rakhta hai. | focus: 0
step: 2. Zero | Zero pehli message order-created hai. | focus: 1
step: 3. One | One doosri message order-paid hai. | focus: 2
:::

TopicLogDemo ek ArrayList hai. Pehle order-created, phir order-paid. Loop index ko offset kehta hai. Print offset 0 order-created aur offset 1 order-paid. Beech mein set nahi hai. Aap offset 0 ko badal nahi sakte bina log ko todhe. Yeh immutability ka chhota roop hai. Galat event aaye to naya event bhejo, jaise order-cancelled, purana mat mitao. Readers jo pehle padh chuke hain unke paas purana event rehna chahiye. Update chhupaoge to unka hisaab bigdega.

Offset integer hai aur badhta hai. Gap is chhote model mein nahi hai. Asli broker kabhi gap de sakta hai. Interview mein mat kehna ki offset hamesha 0, 1, 2 lagatar hi hoga har cluster par. Kehna: position badhti hai, peeche nahi. Hamara print lagatar hai kyunki ek list hai. Do producers ek saath likhen to order alag ho sakta hai. Yahan ek thread hai.

Do events append hote hain. Offset 0 created hai aur offset 1 paid hai.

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

**Expected output**

```output
offset 0 order-created
offset 1 order-paid
```

### 1.2 Naam topic ka hai

:::steps
title: Naam topic ka hai
subtitle: Jaise Flipkart aur Naam topic ka hai
nodes: Name | One | Many
captions: orders | log | later
pill: ok | focus
step: 1. Name | Name orders jaisa hota hai, events ka subject. | focus: 0
step: 2. One | One log is chapter mein hai. | focus: 1
step: 3. Many | Many topics tab jab subjects alag hon. | focus: 2
:::

Topic ka naam subject hai. orders mein order events. payments mein payment events. Dono ko ek topic mein daaloge to har reader dono ko filter karega. Alag topic alag retention bhi de sakta hai. Hamare print mein topic ka naam string order-created ke andar hai, alag variable nahi. Idea yeh hai ki ek list ek subject hai. Doosra subject doosri list. Company ka topic count yahan nahi hai.

Key abhi nahi hai. Key baad mein partition choose karegi. Is chapter mein sab messages ek hi list mein hain, order ke saath. Key ke bina bhi log sahi hai jab ek hi slice ho. Agla chapter key se slice choose karega. Yahan offset hi address hai. Reader kehta hai: mujhe offset 1 do. Woh order-paid hai.

## 2. Replay

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Replay
subtitle: Jaise Flipkart naya reader 0 se shuru karke dikhaye
nodes: Keep | Read | Next
captions: both | from 0 | offset 2
pill: ok | focus
step: 1. Keep | Keep dono messages list mein rehte hain. | focus: 0
step: 2. Read | Read naya reader 0 se dono padhta hai. | focus: 1
step: 3. Next | Next agla likhne wala offset 2 hai. | focus: 2
:::

### 2.1 Padhne se message nahi mit-ta

:::steps
title: Padhne se message nahi mit-ta
subtitle: Jaise Flipkart aur Padhne se message nahi mit-ta
nodes: Keep | Read | Next
captions: both | from 0 | offset 2
pill: ok | focus
step: 1. Keep | Keep dono messages list mein rehte hain. | focus: 0
step: 2. Read | Read naya reader 0 se dono padhta hai. | focus: 1
step: 3. Next | Next agla likhne wala offset 2 hai. | focus: 2
:::

TopicRetainDemo pehle replay from 0 print karta hai, phir read 0 order-created, read 1 order-paid, phir live tail next offset=2. Live tail ka matlab hai naya message yahin aayega. Purane messages gaye nahi. Redis LPOP message hata deta hai. Kafka consumer padh kar bhi message chhodta hai. Yeh farq interview mein ek line hai. Queue ek reader ko message dekar hata deti hai. Log kai readers ko wahi message deti hai.

Har reader apna offset yaad rakhta hai. Ek reader 1 tak pahunch chuka ho to woh 2 se aage badhega. Doosra reader 0 se shuru ho sakta hai. Topic unka offset nahi mitaata. Is program mein doosra reader hi hai, pehla khatam ho chuka maan lo. Apna offset rakhna agle consumer chapter ka kaam hai, group ke saath. Yahan sirf yeh hai ki log poori hai.

Naya reader 0 se dono events padhta hai. Agla offset 2 hai. Message delete nahi hota.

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

**Expected output**

```output
replay from 0
read 0 order-created
read 1 order-paid
live tail next offset=2
```

### 2.2 Retention alag sawal hai

:::steps
title: Retention alag sawal hai
subtitle: Jaise Flipkart aur Retention alag sawal hai
nodes: Time | Size | Keep
captions: later | later | now
pill: ok | focus
step: 1. Time | Time ke baad broker message mita sakta hai. | focus: 0
step: 2. Size | Size poori disk par bhi mita sakta hai. | focus: 1
step: 3. Keep | Keep is demo mein koi clock nahi hai. | focus: 2
:::

Retention policy batati hai message kitni der rahe. Saat din ya ek size. Uske baad offset gayab ho sakta hai aur purana reader wahan se nahi padh paayega. Yeh pop nahi hai. Yeh expiry hai. Hamare paas expiry nahi hai, isliye replay hamesha 0 se chalta hai. Interview mein bolo: log tab tak poori hai jab tak retention use rakhe. Hamesha forever mat kehna. Disk sasti nahi hoti.

Compact topic alag hai. Usme ek key ka latest message rehta hai, purane versions hat sakte hain. Hamara topic compact nahi hai. Dono events rehte hain, chahe key same ho. Compact tab socho jab aap latest state chahte ho, history nahi. History chahiye to delete mat karo. Yeh do policies hain. Ek program mein ek policy. Hamari policy: kuch mat hatao.

## 3. Reader alag hai

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Reader alag hai
subtitle: Jaise Flipkart log ko consumer se alag rakh kar dikhaye
nodes: Write | Store | Serve
captions: append | keep | offset
pill: ok | focus
step: 1. Write | Write sirf end par judta hai. | focus: 0
step: 2. Store | Store message ko reader ke hisaab se nahi mitaata. | focus: 1
step: 3. Serve | Serve offset se message deta hai. | focus: 2
:::

### 3.1 Log writer ka kaam

:::steps
title: Log writer ka kaam
subtitle: Jaise Flipkart aur Log writer ka kaam
nodes: Write | Store | Serve
captions: append | keep | offset
pill: ok | focus
step: 1. Write | Write sirf end par judta hai. | focus: 0
step: 2. Store | Store message ko reader ke hisaab se nahi mitaata. | focus: 1
step: 3. Serve | Serve offset se message deta hai. | focus: 2
:::

Topic ko pata nahi kaun padh raha hai. Woh sirf offset se message deta hai. Reader khud yaad rakhe ki woh kahan tak pahuncha. Yeh Redis list se ulta hai, jahan pop reader aur store ko ek kar deta hai. Alag rakhne ka fayda yeh hai ki naya reader purani history padh sakta hai. Nuksan yeh hai ki koi reader offset na badlaye to woh peeche reh jaata hai. Lag baad ka metric hai. Yahan metric nahi hai. Sirf idea: log aur reader do cheezein hain.

Producer woh hai jo append karta hai. Consumer woh hai jo padhta hai. Dono shabd yahan itne hain. Consumer group, jo kai consumers ko partitions baantta hai, agle chapters mein define hoga. Is chapter mein ek reader hai. Use group mat bulao. Ek reader poori list padh sakta hai. Group tab chahiye jab ek list kai logon mein baantni ho aur ek message ek hi baar process ho.

### 3.2 Order ek list mein

:::steps
title: Order ek list mein
subtitle: Jaise Flipkart aur Order ek list mein
nodes: Same | Split | Wait
captions: offsets | later | now
pill: ok | focus
step: 1. Same | Same list mein offset 0 hamesha 1 se pehle hai. | focus: 0
step: 2. Split | Split agle chapter mein kai partitions honge. | focus: 1
step: 3. Wait | Wait abhi ek list ka order kaafi hai. | focus: 2
:::

Ek partition, ya is demo ki ek list, ke andar order fixed hai. order-created offset 0 par hai aur order-paid offset 1 par. Reader 0 ke bina 1 ko pehle nahi dekhega agar woh shuru se chale. Do partitions ke beech order ka promise nahi hota. Woh agla chapter hai. Yahan mat bolna ki kai machines par bhi 0 hamesha 1 se pehle dikhega. Ek list par haan. Kai slices par nahi.

Key same rakhne se ek slice par order banta hai. order-1 ki saari events ek partition par. Abhi key hai hi nahi, ek list hai, isliye order apne aap hai. Jab aap do lists banao, key ke bina order tut sakta hai. Agla program key dikhayega. Is chapter ko ek list par khatam karo.

## 4. Broker nahi chala

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Broker nahi chala
subtitle: Jaise Flipkart list ko cluster mat keh kar dikhaye
nodes: List | Port | Name
captions: java | closed | topic
pill: ok | focus
step: 1. List | List Java ki ArrayList hai. | focus: 0
step: 2. Port | Port broker ka nahi khula. | focus: 1
step: 3. Name | Name offset aur topic wahi hain jo log bolte hain. | focus: 2
:::

### 4.1 Concept model

:::steps
title: Concept model
subtitle: Jaise Flipkart aur Concept model
nodes: List | Port | Name
captions: java | closed | topic
pill: ok | focus
step: 1. List | List Java ki ArrayList hai. | focus: 0
step: 2. Port | Port broker ka nahi khula. | focus: 1
step: 3. Name | Name offset aur topic wahi hain jo log bolte hain. | focus: 2
:::

Dono files mein concept-model comment hai. Koi socket nahi. Aap log aur offset seekh rahe ho. Jab aap Kafka local chalao, produce aur consume yahi do messages dikhayenge agar aap ek partition rakho. Replication, jo message ki copies hain, is chapter mein nahi. Ek copy hai. Leader aur follower tab padho jab aap machine girne ki baat karo. Abhi ek list girti nahi.

Acknowledged write, jo producer ko tab pata chale jab log ne likh liya, yahan nahi hai. Hamara add turant return karta hai, memory mein. Disk flush nahi. Interview mein mat kehna ki yeh program crash ke baad messages rakhta hai. Nahi rakhta. Process khatam, list khatam. Durability broker ka kaam hai. Yahan shape hai.

### 4.2 Agla slice hai

:::steps
title: Agla slice hai
subtitle: Jaise Flipkart aur Agla slice hai
nodes: One | Many | Key
captions: list | partitions | same key
pill: ok | focus
step: 1. One | One list is chapter ki poori kahani hai. | focus: 0
step: 2. Many | Many slices agle chapter mein offset alag rakhenge. | focus: 1
step: 3. Key | Key same message ko same slice par bhejegi. | focus: 2
:::

Topic chapter ka hisaab: offset 0 created, offset 1 paid, replay 0 se, next offset 2. Padhne se delete nahi hota. Ek list ke andar order hai. Partition ka naam aa chuka hai: topic ka ordered tukda. Agle chapter mein do tukde honge aur offset har tukde mein 0 se shuru hoga. Consumer group uske baad. Abhi ek reader hai.

Interview mein Redis list aur Kafka topic ka ek farq bolo: pop versus rehte raho. Phir offset 0 aur 1 likho. Phir bolo retention forever nahi hoti, is demo mein clock nahi hai. Flipkart jaisa system order events append kar sakta hai. Hum unke topic names nahi likh rahe, sirf shape likh rahe hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A topic is an append-only log. Offset 0 is the first message. | Topic append-only log hai. Offset 0 pehla message hai.
line: A read does not delete the message. A new reader can start at 0. | Padhne se message nahi mit-ta. Naya reader 0 se shuru kar sakta hai.
line: A partition is one ordered slice of a topic. | Partition topic ka ek ordered tukda hai.
line: Retention is expiry, not a pop. This demo has no clock. | Retention expiry hai, pop nahi. Is demo mein clock nahi hai.
line: The producer appends. The consumer reads. There is no group yet. | Producer append karta hai. Consumer padhta hai. Group abhi nahi hai.
line: This list is in memory. It is not a broker. | Yeh list memory mein hai. Yeh broker nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Append only.** TopicLogDemo ek ArrayList hai. Pehle order-created, phir order-paid. Loop index ko offset kehta hai. Print offset 0 order-created aur offset 1 order-paid. Beech mein set nahi hai. Aap offset 0 ko badal nahi sakte bina log ko todhe. Yeh immutability ka chhota roop hai. Galat event aaye to naya event bhejo, jaise order-cancelled, purana mat mitao. Readers jo pehle padh chuke hain unke paas purana event rehna chahiye. Update chhupaoge to unka hisaab bigdega.
- **2. Replay.** TopicRetainDemo pehle replay from 0 print karta hai, phir read 0 order-created, read 1 order-paid, phir live tail next offset=2. Live tail ka matlab hai naya message yahin aayega. Purane messages gaye nahi. Redis LPOP message hata deta hai. Kafka consumer padh kar bhi message chhodta hai. Yeh farq interview mein ek line hai. Queue ek reader ko message dekar hata deti hai. Log kai readers ko wahi message deti hai.
- **3. Reader alag hai.** Topic ko pata nahi kaun padh raha hai. Woh sirf offset se message deta hai. Reader khud yaad rakhe ki woh kahan tak pahuncha. Yeh Redis list se ulta hai, jahan pop reader aur store ko ek kar deta hai. Alag rakhne ka fayda yeh hai ki naya reader purani history padh sakta hai. Nuksan yeh hai ki koi reader offset na badlaye to woh peeche reh jaata hai. Lag baad ka metric hai. Yahan metric nahi hai. Sirf idea: log aur reader do cheezein hain.
- **4. Broker nahi chala.** Dono files mein concept-model comment hai. Koi socket nahi. Aap log aur offset seekh rahe ho. Jab aap Kafka local chalao, produce aur consume yahi do messages dikhayenge agar aap ek partition rakho. Replication, jo message ki copies hain, is chapter mein nahi. Ek copy hai. Leader aur follower tab padho jab aap machine girne ki baat karo. Abhi ek list girti nahi.

## Practice Questions

1. Do events ke offset kya hain?

:::answer
**Jawab:** order-created offset 0. order-paid offset 1.

1. Append sirf end par hota hai.
2. Beech mein update nahi.
3. Agla offset 2 hoga.

**Edges:** Galat event ko mitao mat. Naya event bhejo.
:::

2. Naya reader kya karta hai?

:::answer
**Jawab:** 0 se dono messages padhta hai. Log khali nahi hoti.

1. Redis LPOP hata deta hai.
2. Topic padhne par nahi hataata.
3. Live tail agla offset 2 hai.

**Edges:** Har reader apna offset rakhta hai.
:::

3. Partition is chapter mein kya hai?

:::answer
**Jawab:** Topic ka ek ordered tukda. Yahan ek tukda hai, isliye ek list.

1. Offset usi tukde ke andar 0 se badhta hai.
2. Kai tukdon ke beech order ka promise nahi.
3. Woh agla chapter hai.

**Edges:** Key abhi nahi hai.
:::

4. Retention pop se alag kaise hai?

:::answer
**Jawab:** Retention time ya size ke baad expiry hai. Pop reader ke padhte hi hata deta hai.

1. Is demo mein clock nahi hai.
2. Replay hamesha 0 se chalta hai.
3. Forever mat kehna.

**Edges:** Compact topic latest key rakhta hai. Hamara compact nahi hai.
:::

5. Producer aur consumer kaun hain?

:::answer
**Jawab:** Producer append karta hai. Consumer padhta hai. Group abhi nahi.

1. Ek reader poori list padh sakta hai.
2. Group tab jab baantna ho.
3. Topic ko pata nahi kaun padh raha hai.

**Edges:** Lag metric yahan nahi hai.
:::

6. Crash ke baad message kyun nahi bachta?

:::answer
**Jawab:** List memory mein hai. Disk flush nahi. Durability broker ka kaam hai.

1. Add turant return karta hai.
2. Process khatam, list khatam.
3. Replication is chapter mein nahi.

**Edges:** Shape dikh rahi hai, cluster nahi.
:::

## Assignment

Ek list mein order-created aur order-paid append karo aur offset 0 aur 1 print karo. Phir 0 se replay karo aur next offset 2 print karo. Beech mein message update mat karo. Comment mein likho pop aur retention alag hain, aur is program mein clock nahi hai. Socket mat kholo.

## Q&A

:::qa
Topic aur Redis list mein farq kya hai?
---
Redis list pop par message hata deti hai. Topic padhne par message rakhta hai. Kai readers wahi offset 0 aur 1 padh sakte hain. Queue ek reader ko dekar mita deti hai.

Offset position hai, 0 se. Log sirf aage badhti hai. Galat event ko mitao mat. Naya event bhejo, jaise cancelled. Purana reader apna hisaab na tode.
:::

:::qa
Offset kya hai?
---
Ek message ki position us ordered tukde mein, 0 se shuru. Pehla event 0, doosra 1, agla likhne wala 2. Position peeche nahi jaati.

Is chhote model mein gap nahi hai. Asli broker gap de sakta hai. Mat kehna ki har cluster par numbers hamesha lagatar honge. Kehna: aage badhte hain.
:::

:::qa
Partition ka pehla matlab kya hai?
---
Topic ka ek ordered tukda. Is chapter mein ek tukda hai, isliye ek list aur uske andar order pakka hai. Kai tukdon ke beech order ka promise nahi.

Agla chapter do tukde dikhayega aur har tukde ka offset 0 se shuru hoga. Key same slice choose karegi. Abhi key nahi hai.
:::

:::qa
Replay 0 se kyun chal raha hai?
---
Is demo mein retention expiry nahi hai. Message delete nahi hota. Naya reader poori list dekh sakta hai. Next offset 2 hai kyunki do messages hain.

Asli retention time ya size ke baad mita sakti hai. Forever mat bolo. Compact topic alag hai, latest key rakhta hai. Hamara compact nahi.
:::

:::qa
Consumer group is chapter mein kyun nahi hai?
---
Ek reader poori list padh sakta hai. Group tab chahiye jab kaam baantna ho aur ek message ek baar process ho. Woh definition agle chapter mein aayegi, partitions ke saath.

Producer append karta hai. Consumer padhta hai. Topic ko pata nahi kaun padh raha hai. Reader apna offset khud rakhta hai.
:::

:::qa
Yeh Kafka broker kyun nahi hai?
---
ArrayList memory mein hai. Port nahi khula. Crash ke baad list nahi bachti. Durability aur replication broker ke hain. Comment concept-model hai.

Shape sach hai: append, offset, replay. Company ka topic name yahan nahi hai. Ek list ko cluster mat kehna.
:::

