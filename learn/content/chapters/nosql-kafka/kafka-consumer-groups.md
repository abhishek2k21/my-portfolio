---
title: "Consumer group"
slug: kafka-consumer-groups
section: nosql-kafka
description: "Consumer group partitions baantta hai taaki ek slice ek member padhe. Doosra group wahi log dubara padhta hai."
tags: [kafka, consumer-group, rebalance, offset]
---

## Introduction

Consumer group consumers ka ek set hai jo ek topic ke partitions aapas mein baantte hain. Group ke andar ek partition ek hi member ke paas hota hai, isliye ek message us group mein ek baar process hota hai. Doosra group alag set hai. Woh wahi log dubara padhta hai, apne offsets ke saath. Uber ka trip pipeline yeh file nahi hai. Program concept-model hai. Broker nahi chal raha.

Pehla program billing group dikhata hai. Member A partition 0 padhta hai, order-created. Member B partition 1 padhta hai, order-paid. Analytics group ka member C dono partitions padhta hai, kyunki us group mein woh akela hai. Doosra program rebalance hai. Do members hain, B chala jaata hai, A dono partitions le leta hai. Commit yahan print nahi hota. Idea yeh hai ki naya owner purane offset se aage badhe.

## 1. Group ka matlab

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Group ka matlab
subtitle: Jaise Uber billing ko do members mein baant kar dikhaye
nodes: A | B | Once
captions: p0 | p1 | group
pill: ok | focus
step: 1. A | A partition 0 padhta hai, order-created. | focus: 0
step: 2. B | B partition 1 padhta hai, order-paid. | focus: 1
step: 3. Once | Once ka matlab hai billing mein message do baar nahi jaata. | focus: 2
:::

### 1.1 Ek slice, ek member

:::steps
title: Ek slice, ek member
subtitle: Jaise Uber aur Ek slice, ek member
nodes: A | B | Once
captions: p0 | p1 | group
pill: ok | focus
step: 1. A | A partition 0 padhta hai, order-created. | focus: 0
step: 2. B | B partition 1 padhta hai, order-paid. | focus: 1
step: 3. Once | Once ka matlab hai billing mein message do baar nahi jaata. | focus: 2
:::

ConsumerGroupDemo pehli do lines billing ki hain. A sirf partition 0 offset 0 padhta hai. B sirf partition 1 offset 0. Dono ek hi group mein hain, isliye kaam banta hai, copy nahi. Agar A aur B dono partition 0 padhen, to order-created do baar bill ban sakta hai. Group yeh rokta hai assignment se: ek partition ek member. Yeh lock jaisa hai, lekin slice par, message par nahi. Message lock alag pattern hai.

Members se zyada partitions hon to ek member kai slices le sakta hai. Members zyada hon aur partitions kam, to kuch members khali baithte hain. Do partitions aur teen members mein ek member ke paas koi slice nahi. Isi liye partition count parallelism ki ceiling hai. Pehle chapter ne count ko fixed rakha. Yahan wajah dikhti hai. Extra member kharidne se kaam nahi badhta jab slice hi do hon.

### 1.2 Offset group ka hai

:::steps
title: Offset group ka hai
subtitle: Jaise Uber aur Offset group ka hai
nodes: Group | Part | Off
captions: billing | 0 | remember
pill: ok | focus
step: 1. Group | Group billing apna offset rakhta hai. | focus: 0
step: 2. Part | Part 0 ka offset A padh kar aage badhega. | focus: 1
step: 3. Off | Off doosre group ko nahi milta. | focus: 2
:::

Committed offset woh number hai jahan tak group ne safalta se process kar liya. Agla start wahi se hota hai, 0 se nahi, jab tak aap reset na karo. Is program mein commit print nahi hai. Readers offset 0 dikhate hain, matlab shuru. Idea bolo: group partition ke saath offset yaad rakhta hai. Sirf member yaad nahi rakhta, kyunki member jaa sakta hai. Rebalance mein naya member wahi offset uthata hai. Yahi doosra program ka reason hai.

Commit har message par mehnga ho sakta hai aur har sau par risk. Kam commit, crash par zyada dobara. Zyada commit, zyada likhai. Yeh delivery chapter se judta hai. Yahan sirf itna: offset group ki property hai. Auto commit, jo time par khud commit kare, aasan hai aur process se pehle commit ho jaaye to message lost ho sakta hai. Manual commit process ke baad safer hai aur dobara de sakta hai. Dono naam aage aayenge.

## 2. Doosra group

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Doosra group
subtitle: Jaise Uber analytics ko wahi events dubara dekar dikhaye
nodes: Alone | P0 | P1
captions: one member | created | paid
pill: ok | focus
step: 1. Alone | Alone analytics mein sirf C hai. | focus: 0
step: 2. P0 | P0 C order-created padhta hai. | focus: 1
step: 3. P1 | P1 C order-paid bhi padhta hai. | focus: 2
:::

### 2.1 C dono slices padhta hai

:::steps
title: C dono slices padhta hai
subtitle: Jaise Uber aur C dono slices padhta hai
nodes: Alone | P0 | P1
captions: one member | created | paid
pill: ok | focus
step: 1. Alone | Alone analytics mein sirf C hai. | focus: 0
step: 2. P0 | P0 C order-created padhta hai. | focus: 1
step: 3. P1 | P1 C order-paid bhi padhta hai. | focus: 2
:::

Program ki teesri aur chauthi line analytics ki hain. C partition 0 aur partition 1 dono padhta hai. Billing ne unhe baant liya tha. Analytics ne nahi, kyunki member ek hai. Dono groups message ko independently padhte hain. Billing ka padhna analytics ka offset nahi badalta. Yeh log ka fayda hai. Queue mein ek reader message le jaata to doosra use na dekhta. Yahan dono dekhte hain.

Do groups tab banate hain jab do kaam hon. Billing paisa kaat-ti hai. Analytics report banati hai. Ek group mein dono kaam ek member par mat daalo agar unki speed alag ho. Dheema analytics tez billing ko rok dega agar woh ek hi thread ho. Alag group alag speed. Yeh scale ka chhota idea hai, machine count nahi. Hamare paas teen naam hain, A B aur C. Woh processes nahi hain. Print hai.

Billing A aur B partitions baantte hain. Analytics ka C dono dubara padhta hai.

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

**Expected output**

```output
group billing member A reads partition 0 offset 0 order-created
group billing member B reads partition 1 offset 0 order-paid
group analytics member C reads partition 0 offset 0 order-created
group analytics member C reads partition 1 offset 0 order-paid
```

### 2.2 Galat group id

:::steps
title: Galat group id
subtitle: Jaise Uber aur Galat group id
nodes: Id | Share | New
captions: name | offsets | restart
pill: ok | focus
step: 1. Id | Id group ka naam hai, member ka nahi. | focus: 0
step: 2. Share | Share wahi id wahi offsets. | focus: 1
step: 3. New | New id shuru se padhegi, 0 se. | focus: 2
:::

Group id string hai, jaise billing. Do processes same id rakhte hain to woh ek group hain. Galti se nayi id, jaise billing-2, naya group bana deti hai aur woh 0 se padhega. Purane bills dubara ban sakte hain. Isliye id ko config mein rakho, code mein random mat banao. Hamare print mein naam billing aur analytics hain, random nahi. Restart par same id wahi offset. Yeh tab kaam karta hai jab commit save ho. Yahan commit save nahi, sirf naam.

Member id alag hai, A ya B. Woh rebalance mein badal sakta hai. Group id nahi badalni chahiye jab aap wahi kaam jari rakhna chahte ho. Dono ids ko ek mat samajhna. Log file mein group id dikhe to offsets uski hain. Member id dikhe to sirf yeh ki kaun si process abhi zinda hai. Crash ke baad member id nayi ho sakti hai aur group id wahi.

## 3. Rebalance

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Rebalance
subtitle: Jaise Uber B ke jaane par A ko dono slices dekar dikhaye
nodes: Two | Leave | One
captions: A and B | B | A both
pill: ok | focus
step: 1. Two | Two members shuru mein hain, A p0 aur B p1. | focus: 0
step: 2. Leave | Leave B jaata hai. | focus: 1
step: 3. One | One A dono partitions le leta hai. | focus: 2
:::

### 3.1 B chala gaya

:::steps
title: B chala gaya
subtitle: Jaise Uber aur B chala gaya
nodes: Two | Leave | One
captions: A and B | B | A both
pill: ok | focus
step: 1. Two | Two members shuru mein hain, A p0 aur B p1. | focus: 0
step: 2. Leave | Leave B jaata hai. | focus: 1
step: 3. One | One A dono partitions le leta hai. | focus: 2
:::

RebalanceDemo pehle members=2 partitions=2 print karta hai. A owns partition 0. B owns partition 1. Phir B leaves. Phir A owns partition 0 aur A owns partition 1. Khali member nahi bachta. Yeh assignment dubara hui. Jo B padh raha tha, ab A padhega. Agar B ne commit nahi kiya aur crash hua, A wahi messages dubara dekhega. Agar commit ho chuka, A aage se chalega. Program yeh farq print nahi karta. Aap use delivery chapter se jodoge.

Rebalance ke dauran processing ruk sakti hai. Naya assignment tay hone tak members wait karte hain. Lambi rebalance, lambi rukawat. Isliye members ko baar baar mat girao. Ek deploy mein sab ek saath restart hon to kai rebalances hoti hain. Rolling restart kam jhatka deta hai. Yeh operations ki baat hai, is Java file mein nahi. Interview mein ek line kaafi hai: B gaya, A ne slice liya, commit purana ho to dohraega.

B jaata hai aur A dono partitions le leta hai. Pehle A p0 aur B p1 tha.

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

**Expected output**

```output
members=2 partitions=2
A owns partition 0
B owns partition 1
B leaves
A owns partition 0
A owns partition 1
```

### 3.2 Sticky assignment

:::steps
title: Sticky assignment
subtitle: Jaise Uber aur Sticky assignment
nodes: Keep | Move | Cost
captions: A stays | only B's | less replay
pill: ok | focus
step: 1. Keep | Keep A ka partition 0 usi ke paas chhodo. | focus: 0
step: 2. Move | Move sirf B ka partition 1 A ko do. | focus: 1
step: 3. Cost | Cost kam hoti hai jab zarurat se zyada slice na hile. | focus: 2
:::

Hamara print sticky hai: A pehle bhi 0 rakhta hai aur baad mein bhi. Sirf 1 uske paas aaya. Kuch purane algorithms sab slices hila dete the. Har hilawat commit aur cache ko thanda karti hai. Sticky ka matlab hai jitna ban sake purana owner rakho. Naam itna hai. Code mein hum ne yeh lines fixed likhi hain, algorithm generic nahi. Do members aur do partitions ke liye yeh kaafi hai.

Naya member join kare to bhi rebalance hoti hai. A ke paas dono hon aur C aaye, to ek slice C ko jaani chahiye. Sticky phir bhi A ka ek slice chhod sakti hai. Hamne join print nahi kiya. Sirf leave. Interview mein dono bolo: join aur leave, dono assignment badalte hain. Khali rebalance sirf crash nahi hai.

## 4. Ek baar ka matlab

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Ek baar ka matlab
subtitle: Jaise Uber group ke andar once aur groups ke beech dubara dikhaye
nodes: Share | Not | Copy
captions: members | twice | other group
pill: ok | focus
step: 1. Share | Share kaam members mein banta hai. | focus: 0
step: 2. Not | Not ka matlab ek message do members ko nahi milta. | focus: 1
step: 3. Copy | Copy doosra group hai, galti nahi. | focus: 2
:::

### 4.1 Group ke andar

:::steps
title: Group ke andar
subtitle: Jaise Uber aur Group ke andar
nodes: Share | Not | Copy
captions: members | twice | other group
pill: ok | focus
step: 1. Share | Share kaam members mein banta hai. | focus: 0
step: 2. Not | Not ka matlab ek message do members ko nahi milta. | focus: 1
step: 3. Copy | Copy doosra group hai, galti nahi. | focus: 2
:::

Once group ke andar hai. Billing A aur B ek hi order-created do baar nahi lenge, jab assignment sahi ho. Across groups once nahi hai. Analytics wahi event lega. Yeh bug nahi hai agar analytics ko chahiye. Bug tab hai jab aap do billing groups bana do alag id se. Dono paise kaatenge. Id ek rakho jahan ek baar chahiye. Do id rakho jahan do kaam hon.

Exactly once abhi nahi. Group assignment duplicate ko kam karta hai, khatam nahi karta jab commit aur process alag hon. Delivery chapter honestly bolega: at least once duplicate de sakta hai, at most once kho sakta hai, exactly once ek boundary maangta hai. Group ko exactly once mat bol dena. Woh sharing hai.

### 4.2 Agla delivery hai

:::steps
title: Agla delivery hai
subtitle: Jaise Uber aur Agla delivery hai
nodes: Once | Twice | Lost
captions: share | commit late | commit early
pill: ok | focus
step: 1. Once | Once group sharing hai. | focus: 0
step: 2. Twice | Twice tab jab process ke baad commit na ho. | focus: 1
step: 3. Lost | Lost tab jab commit process se pehle ho. | focus: 2
:::

Group chapter ka hisaab: billing A p0 aur B p1. Analytics C dono. B gaya to A dono leta hai. Offset group ka hai. Id galat ho to 0 se replay. Exactly once ka claim nahi. Agla chapter teen delivery modes hai, crash ke hisaab se. Uber jaisa system groups rakh sakta hai. Hum unke member count nahi likh rahe.

Interview mein pehle ek group ka split bolo, phir doosra group ka replay, phir rebalance ki ek line. Teen scenes. Phir yeh ki yeh broker nahi, print hai. Concept-model comment dono files mein hai. Partition wala sum yahan nahi dohraaya. Woh pehle chapter ka hai, aur yahan sirf members ka assignment hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A consumer group splits partitions so one slice has one member. | Consumer group partitions baantta hai taaki ek slice ka ek member ho.
line: A second group reads the same log with its own offsets. | Doosra group wahi log apne offsets se padhta hai.
line: When B leaves, A takes both partitions. That is a rebalance. | Jab B jaata hai, A dono partitions le leta hai. Yeh rebalance hai.
line: A new group id starts at offset 0 and can repeat old work. | Nayi group id offset 0 se shuru hoti hai aur purana kaam dohra sakti hai.
line: Once is inside one group. It is not exactly once. | Once ek group ke andar hai. Yeh exactly once nahi hai.
line: Extra members sit idle when there are only two partitions. | Extra members khali baithte hain jab partitions sirf do hon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Group ka matlab.** ConsumerGroupDemo pehli do lines billing ki hain. A sirf partition 0 offset 0 padhta hai. B sirf partition 1 offset 0. Dono ek hi group mein hain, isliye kaam banta hai, copy nahi. Agar A aur B dono partition 0 padhen, to order-created do baar bill ban sakta hai. Group yeh rokta hai assignment se: ek partition ek member. Yeh lock jaisa hai, lekin slice par, message par nahi. Message lock alag pattern hai.
- **2. Doosra group.** Program ki teesri aur chauthi line analytics ki hain. C partition 0 aur partition 1 dono padhta hai. Billing ne unhe baant liya tha. Analytics ne nahi, kyunki member ek hai. Dono groups message ko independently padhte hain. Billing ka padhna analytics ka offset nahi badalta. Yeh log ka fayda hai. Queue mein ek reader message le jaata to doosra use na dekhta. Yahan dono dekhte hain.
- **3. Rebalance.** RebalanceDemo pehle members=2 partitions=2 print karta hai. A owns partition 0. B owns partition 1. Phir B leaves. Phir A owns partition 0 aur A owns partition 1. Khali member nahi bachta. Yeh assignment dubara hui. Jo B padh raha tha, ab A padhega. Agar B ne commit nahi kiya aur crash hua, A wahi messages dubara dekhega. Agar commit ho chuka, A aage se chalega. Program yeh farq print nahi karta. Aap use delivery chapter se jodoge.
- **4. Ek baar ka matlab.** Once group ke andar hai. Billing A aur B ek hi order-created do baar nahi lenge, jab assignment sahi ho. Across groups once nahi hai. Analytics wahi event lega. Yeh bug nahi hai agar analytics ko chahiye. Bug tab hai jab aap do billing groups bana do alag id se. Dono paise kaatenge. Id ek rakho jahan ek baar chahiye. Do id rakho jahan do kaam hon.

## Practice Questions

1. Billing group A aur B kya padhte hain?

:::answer
**Jawab:** A partition 0 order-created. B partition 1 order-paid.

1. Ek slice ek member.
2. Dono ek hi event do baar nahi lete.
3. Yeh copy nahi, baant hai.

**Edges:** Teen members aur do partitions mein ek khali rahega.
:::

2. Analytics C kyun dono padhta hai?

:::answer
**Jawab:** Us group mein woh akela hai, isliye dono slices uske paas hain.

1. Billing ka offset analytics ka nahi hai.
2. Do kaam, do groups.
3. Queue hota to doosra reader na dekhta.

**Edges:** Dheema kaam tez kaam ko alag group chahiye.
:::

3. B leave kare to kaun own karta hai?

:::answer
**Jawab:** A dono. Pehle A p0 aur B p1 tha.

1. Yeh rebalance hai.
2. Sticky A ka 0 nahi hataata.
3. Commit purana ho to messages dohra sakte hain.

**Edges:** Join bhi rebalance hai, sirf crash nahi.
:::

4. Group id aur member id alag kyun hain?

:::answer
**Jawab:** Group id offsets ki hai. Member id process ki hai aur badal sakti hai.

1. billing-2 nayi id 0 se padhegi.
2. Random id mat banao.
3. Same id restart par wahi offset, jab commit save ho.

**Edges:** Is demo mein commit save nahi hai.
:::

5. Once ka matlab groups ke beech kyun nahi hai?

:::answer
**Jawab:** Har group apna offset rakhta hai. Analytics ko wahi event chahiye ho sakta hai.

1. Do billing ids double charge kar sakti hain.
2. Ek id jahan ek baar chahiye.
3. Group exactly once nahi hai.

**Edges:** Delivery chapter duplicate aur loss kholega.
:::

6. Extra member kab bekaar hai?

:::answer
**Jawab:** Jab partitions kam hon. Do slices, teesra member khali.

1. Partition count parallelism ki ceiling hai.
2. Count badalna keys hila sakta hai.
3. Pehle slices, phir members.

**Edges:** Yeh broker nahi, print hai.
:::

## Assignment

Do partitions aur billing group likho: A sirf p0, B sirf p1, messages order-created aur order-paid. Analytics group mein akela C dono padhe. Phir B ko hatao aur A ko dono slices do. Comment mein likho galat group id 0 se replay karegi, aur yeh exactly once nahi hai. Socket mat kholo.

## Q&A

:::qa
Consumer group kya hai?
---
Consumers ka set jo topic ke partitions baantta hai. Andar ek partition ek member ke paas hota hai, isliye us group mein message ek baar process hota hai. Doosra group apne offsets se wahi log dubara padhta hai.

Billing A p0 aur B p1. Analytics C dono, kyunki akela hai. Queue mein doosra reader message nahi dekhta. Log mein dekhta hai. Yeh broker nahi, print hai.
:::

:::qa
Offset member ka kyun nahi hota?
---
Member crash ho sakta hai. Group id wahi rehti hai aur naya member committed offset se aage badhta hai. Member id badal sakti hai.

Galti se nayi group id, jaise billing-2, 0 se padhegi aur purane kaam dohra sakte hain. Id config mein rakho, random mat banao. Is demo mein commit save nahi hai.
:::

:::qa
Rebalance kya karti hai?
---
Partitions ko members ke beech dubara baantti hai. B jaaye to A uska slice le leta hai. Join par bhi assignment badalta hai. Sirf crash nahi.

Sticky purana owner jitna ban sake rakhti hai. Hamare print mein A ka p0 nahi hilta, sirf p1 aata hai. Processing ruk sakti hai jab tak assignment tay na ho.
:::

:::qa
Do groups double charge kab karte hain?
---
Jab dono billing hon, alag id se. Har group message padhega aur paise kaat sakta hai. Analytics alag id theek hai kyunki kaam alag hai.

Once group ke andar hai, groups ke beech nahi. Exactly once ka claim mat karo. Commit aur process alag hon to duplicate reh sakta hai.
:::

:::qa
Zyada members kyun bekaar ho jaate hain?
---
Ek partition ek member leta hai. Do partitions hain to teesra member khali hai. Partition count parallelism ki ceiling hai.

Count badalna keys ko hila sakta hai, pichhle chapter wala risk. Pehle slices ka faisla, phir members. Extra process kharidna slice ke bina kaam nahi badhata.
:::

:::qa
Yeh rebalance asli broker ka event kyun nahi hai?
---
Lines fixed print hain. Koi heartbeat, koi socket, koi commit log nahi. Comment concept-model hai. Do JVMs nahi chale.

Shape sach hai: B gaya, A ne dono liye. Crash ke baad duplicate commit par depend karta hai. Woh agla chapter hai. Member count company ka nahi hai.
:::

