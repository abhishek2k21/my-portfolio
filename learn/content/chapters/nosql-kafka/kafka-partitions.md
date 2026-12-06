---
title: "Partition aur offset"
slug: kafka-partitions
section: nosql-kafka
description: "Partition topic ka ordered tukda hai. Offset us tukde mein 0 se shuru hota hai. Same key same tukde par rehti hai."
tags: [kafka, partition, offset, key]
---

## Introduction

Partition topic ka ek ordered tukda hai. Ek topic kai partitions rakh sakta hai taaki kai machines likh sakein. Offset usi partition ke andar message ki position hai, aur har partition apna offset 0 se shuru karta hai. Doosre partition ka offset 0 pehle partition ka offset 0 nahi hai. Amazon ka order pipeline yeh file nahi hai. Program concept-model hai. Broker nahi chal raha.

Pehla program do slices dikhata hai. Partition 0 par a phir c, isliye offsets 0 aur 1, next offset 2. Partition 1 par sirf b, offset 0, next offset 1. Doosra program key ko partition choon-ta hai. Formula abs(hashCode) % n hai, n 2. order-1 hamesha partition 0, order-2 hamesha partition 1. Yeh Kafka ka murmur2 nahi hai. Yeh Java ka hashCode hai. Asli broker alag hash use karta hai. Idea same hai: same key, same slice.

## 1. Do tukde

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Do tukde
subtitle: Jaise Amazon ek topic ko 0 aur 1 mein baant kar dikhaye
nodes: P0 | P1 | Next
captions: a c | b | own counter
pill: ok | focus
step: 1. P0 | P0 par a offset 0 hai aur c offset 1. | focus: 0
step: 2. P1 | P1 par b offset 0 hai, yeh P0 ka 0 nahi hai. | focus: 1
step: 3. Next | Next P0 ka 2 hai aur P1 ka 1. | focus: 2
:::

### 1.1 Har tukde ka offset

:::steps
title: Har tukde ka offset
subtitle: Jaise Amazon aur Har tukde ka offset
nodes: P0 | P1 | Next
captions: a c | b | own counter
pill: ok | focus
step: 1. P0 | P0 par a offset 0 hai aur c offset 1. | focus: 0
step: 2. P1 | P1 par b offset 0 hai, yeh P0 ka 0 nahi hai. | focus: 1
step: 3. Next | Next P0 ka 2 hai aur P1 ka 1. | focus: 2
:::

PartitionOffsetDemo do arrays hai. Pehla a aur c. Doosra sirf b. Loop partition number aur uske andar ka offset print karta hai. next partition 0 offset=2 isliye hai kyunki do messages hain. next partition 1 offset=1 kyunki ek message hai. Aap offset ko topic-wide mat samajhna. Address do numbers ka hai: partition aur offset. Sirf offset 0 kehna adhoora hai jab do slices hon. Interview mein dono likho.

Order sirf ek partition ke andar hai. a hamesha c se pehle hai partition 0 par. b aur a ke beech koi promise nahi, kyunki woh alag slices hain. Agar aapka business a ke baad hi b maange, unhe ek hi partition par rakho. Kai partitions tab lo jab order alag keys ka ho. Yahi agla section hai. Abhi itna: parallelism order ko tod sakta hai agar aap use slices ke across maango.

Partition 0 par offsets 0 aur 1 hain. Partition 1 par offset 0 alag hai.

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

**Expected output**

```output
partition 0 offset 0 a
partition 0 offset 1 c
next partition 0 offset=2
partition 1 offset 0 b
next partition 1 offset=1
```

### 1.2 Kitne partitions

:::steps
title: Kitne partitions
subtitle: Jaise Amazon aur Kitne partitions
nodes: Few | Many | Fixed
captions: order | parallel | later
pill: ok | focus
step: 1. Few | Few hon to order sochna aasaan hai. | focus: 0
step: 2. Many | Many hon to kai readers kaam baant sakte hain. | focus: 1
step: 3. Fixed | Fixed count badalna purani key ko hila sakta hai. | focus: 2
:::

Partition count ek faisla hai. Zyada partitions zyada parallel readers dete hain, kyunki ek reader ek partition padhta hai is aam model mein. Kam partitions order ko ek jagah rakhte hain. Hamare paas 2 hain, taaki mod 2 dikhe. Production number yahan nahi hai. 2 padhai hai. Hazaar bolna guess hai. Interview mein bolo: count us parallelism se aata hai jo aap chahte ho, aur order ki zarurat se. Dono ko ek number mein chhupao mat.

Count badalna keys ko naye partition par bhej sakta hai. Purana order-1 partition 0 par tha, naya count use 1 par bhej de. Purani history 0 par reh jaati hai aur nayi 1 par. Reader dono jagah dekhe bina order toot jaata hai. Isliye count ko halka mat badlo. Jab badlo, plan bolo. Is demo mein count 2 fixed hai. Hum use beech mein nahi badalte.

## 2. Key slice choosti hai

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Key slice choosti hai
subtitle: Jaise Amazon order-1 ko hamesha 0 par rakh kar dikhaye
nodes: Hash | Mod | Same
captions: add | 2 | stable
pill: ok | focus
step: 1. Hash | Hash Java hashCode ka absolute value hai. | focus: 0
step: 2. Mod | Mod 2 bacha hua 0 ya 1 partition hai. | focus: 1
step: 3. Same | Same key dubara wahi number deti hai. | focus: 2
:::

### 2.1 abs(hash) mod n

:::steps
title: abs(hash) mod n
subtitle: Jaise Amazon aur abs(hash) mod n
nodes: Hash | Mod | Same
captions: add | 2 | stable
pill: ok | focus
step: 1. Hash | Hash Java hashCode ka absolute value hai. | focus: 0
step: 2. Mod | Mod 2 bacha hua 0 ya 1 partition hai. | focus: 1
step: 3. Same | Same key dubara wahi number deti hai. | focus: 2
:::

KeyToPartitionDemo order-1, order-2, aur phir order-1 chalata hai. Partition abs(hashCode) % n hai, n 2. order-1 dono baar partition 0. order-2 partition 1. Yeh deterministic hai. Random nahi. Kafka ka default partitioner murmur2 hai, Java hashCode nahi. Interview mein mat kehna ki broker yahi hashCode use karta hai. Kehna: same key same partition, hash se. Hamara hash Java ka hashCode hai.

Null key, ya key na ho, to broker round-robin kar sakta hai. Tab order-1 ki do events alag partitions par ja sakti hain aur order tut jaata hai. Isliye jahan order chahiye, key do. Key order id ho, user id nahi, agar aap ek order ki events ka order chahte ho. User id key hogi to us user ke saare orders ek partition par judenge, jo kabhi theek hai aur kabhi ek partition ko bhaari bana deta hai. Key ka matlab bolo.

order-1 hamesha partition 0 hai. order-2 partition 1 hai. abs(hashCode) % 2, Kafka murmur2 nahi.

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

**Expected output**

```output
order-1 -> partition 0
order-2 -> partition 1
order-1 -> partition 0
```

### 2.2 Hot key

:::steps
title: Hot key
subtitle: Jaise Amazon aur Hot key
nodes: One | Heavy | Split
captions: popular | one slice | careful
pill: ok | focus
step: 1. One | One key bahut saari messages bheje to ek hi partition bhaari hota hai. | focus: 0
step: 2. Heavy | Heavy slice baaki slices khali rehne par bhi slow hai. | focus: 1
step: 3. Split | Split us key ko tabhi todo jab order uske andar zaroori na ho. | focus: 2
:::

Hot key ka matlab hai ek key itni garam ki uska partition akele kaam kare aur doosre araam karen. Parallelism ka fayda khatam. Ise dekhne ka tarika size compare karna hai, guess nahi. Hamare teen keys mein yeh nahi dikhta. Naam yaad rakho. Agar order id key hai aur ek order par hazaar events nahi hain, hot key kam hai. Agar key country hai aur ek country sab traffic le jaaye, partition ek reh jaata hai. Key ko itna broad mat banao.

Key badalne se order tut sakta hai. order-1 ko kabhi user id se bhejna aur kabhi order id se, do slices bana dega. Ek key choose karo aur us par tike raho. Version event mein rakho, key mein nahi, jab tak version order ka hissa na ho. Yeh chhote niyam hai. Demo teen calls mein key stable hai. order-1 do baar 0 deta hai. Wahi test.

## 3. Padhna bhi slice se

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Padhna bhi slice se
subtitle: Jaise Amazon offset ko partition ke saath bol kar dikhaye
nodes: Part | Off | Msg
captions: 0 | 1 | c
pill: ok | focus
step: 1. Part | Part batata hai kaun si list. | focus: 0
step: 2. Off | Off us list ka index hai. | focus: 1
step: 3. Msg | Msg c tab milta hai jab dono sahi hon. | focus: 2
:::

### 3.1 Address do numbers

:::steps
title: Address do numbers
subtitle: Jaise Amazon aur Address do numbers
nodes: Part | Off | Msg
captions: 0 | 1 | c
pill: ok | focus
step: 1. Part | Part batata hai kaun si list. | focus: 0
step: 2. Off | Off us list ka index hai. | focus: 1
step: 3. Msg | Msg c tab milta hai jab dono sahi hon. | focus: 2
:::

Reader ko partition 0 offset 1 do to message c hai. Partition 1 offset 1 abhi hai hi nahi, next 1 hai, matlab offset 0 likha ja chuka hai aur 1 khali hai. Galat partition par sahi offset galat message hai ya missing. Isliye commit bhi dono numbers yaad rakhe. Sirf offset commit karna kai slices par bhatakta hai. Agla chapter group ke saath commit ka idea layega. Yahan address seekho.

Lag bhi har partition ka alag hota hai. Formula next offset minus reader offset hai. Partition 0 ka next 2 hai aur reader 0 hai, to lag 2 hai. Partition 1 ka next 1 hai aur reader 0 hai, to lag 1 hai. Dono ka jod 3 hai. Average ek atke hue slice ko chhupa sakta hai. Yeh metric yahan print nahi hota, sirf hisaab hai.

### 3.2 Rebalance ka naam

:::steps
title: Rebalance ka naam
subtitle: Jaise Amazon aur Rebalance ka naam
nodes: Leave | Move | Later
captions: one reader | slices | group
pill: ok | focus
step: 1. Leave | Leave ek reader jaaye to uske slices kisi aur ko milte hain. | focus: 0
step: 2. Move | Move order ko tod sakta hai agar commit peeche ho. | focus: 1
step: 3. Later | Later yeh group ke chapter mein code hai. | focus: 2
:::

Rebalance ka matlab hai partitions ko readers ke beech dubara baantna. Koi reader chala gaya to uska partition doosre ke paas chala jaata hai. Naya reader committed offset se aage badhta hai. Agar commit purana hai to kuch messages do baar process honge. Yeh delivery chapter ka at-least-once hai. Yahan sirf naam hai. Code agle chapter mein hai, do members aur ek ke jaane ka print. Abhi partitions ko address samjho.

Ek partition ek time par ek group mein ek reader ke paas hota hai, aam model mein. Do readers ek hi partition padhen to order aur double work dono hote hain. Isliye group ke andar share hota hai, copy nahi. Do groups hon to dono poori topic padhte hain. Woh agla faisla hai. Is section mein ek hi baat: slice ka owner ek hota hai jab aap ek baar process karna chahte ho.

## 4. Hash ko jhoot mat bolo

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Hash ko jhoot mat bolo
subtitle: Jaise Amazon sum ko broker ka formula mat keh kar dikhaye
nodes: Idea | Code | Real
captions: same key | sum mod 2 | hash
pill: ok | focus
step: 1. Idea | Idea same key same slice hai. | focus: 0
step: 2. Code | Code abs(hashCode) % 2 hai. | focus: 1
step: 3. Real | Real broker murmur2 use karta hai, yeh hashCode nahi. | focus: 2
:::

### 4.1 Paper par jod

:::steps
title: Paper par jod
subtitle: Jaise Amazon aur Paper par jod
nodes: Idea | Code | Real
captions: same key | sum mod 2 | hash
pill: ok | focus
step: 1. Idea | Idea same key same slice hai. | focus: 0
step: 2. Code | Code abs(hashCode) % 2 hai. | focus: 1
step: 3. Real | Real broker murmur2 use karta hai, yeh hashCode nahi. | focus: 2
:::

Students broker ka source padhe bina hash ka naam lete hain aur phir output galat predict karte hain. Hamara program predict karta hai kyunki sum chhota hai. order-1 do baar 0. Yeh test hai. Jab aap asli client chalao, partition number alag ho sakta hai. Idea pass hona chahiye, number hamesha yahi nahi. Comment concept-model yahi seema hai. Page ko pata chalega yeh broker nahi hai.

Partition count 2 formula ka hissa hai. Mod 2 isliye n 2 hai. Count 3 hota to n 3 hota aur numbers badal jaate. Isliye count change keys ko hilata hai. Demo count ko constant rakhta hai. Aap output ko formula se alag mat yaad karo. Formula yaad karo: abs(hashCode) % n. Phir number khud nikal aayega.

### 4.2 Agla group hai

:::steps
title: Agla group hai
subtitle: Jaise Amazon aur Agla group hai
nodes: Slice | People | Once
captions: partitions | members | share
pill: ok | focus
step: 1. Slice | Slice ab address hai. | focus: 0
step: 2. People | People agle chapter mein members hain. | focus: 1
step: 3. Once | Once ka matlab hai ek group mein ek message ek reader. | focus: 2
:::

Partition chapter ka hisaab: do slices, alag offsets, order-1 hamesha 0, order-2 hamesha 1. Address partition plus offset hai. Hot key ek slice ko bhaari karti hai. Count fixed rakho jab tak plan na ho. Agla chapter consumer group hai. Wahan kai readers partitions baantte hain, aur doosra group wahi log dubara padhta hai.

Interview mein pehle ek partition ke andar order bolo, phir slices ke beech order mat bolo. Phir key ka example order-1 do baar. Phir yeh ki hamara sum broker ka hash nahi hai. Teen lines. Amazon jaisa system keys ko slices par rakh sakta hai. Hum unka partition count nahi likh rahe.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A partition is an ordered slice. Each slice has its own offset starting at 0. | Partition ek ordered tukda hai. Har tukde ka offset 0 se shuru hota hai.
line: Partition 0 offset 1 is not partition 1 offset 1. | Partition 0 offset 1, partition 1 offset 1 nahi hai.
line: The same key stays on the same partition. order-1 stays on 0. | Same key same partition par rehti hai. order-1 0 par rehta hai.
line: abs(hashCode) % 2 is not the broker murmur2. | abs(hashCode) % 2 broker ka murmur2 nahi hai.
line: There is no order promise between two partitions. | Do partitions ke beech order ka promise nahi hai.
line: A hot key makes one slice busy and the others idle. | Hot key ek slice ko busy karti hai aur baaki ko khali.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Do tukde.** PartitionOffsetDemo do arrays hai. Pehla a aur c. Doosra sirf b. Loop partition number aur uske andar ka offset print karta hai. next partition 0 offset=2 isliye hai kyunki do messages hain. next partition 1 offset=1 kyunki ek message hai. Aap offset ko topic-wide mat samajhna. Address do numbers ka hai: partition aur offset. Sirf offset 0 kehna adhoora hai jab do slices hon. Interview mein dono likho.
- **2. Key slice choosti hai.** KeyToPartitionDemo order-1, order-2, aur phir order-1 chalata hai. Partition abs(hashCode) % n hai, n 2. order-1 dono baar partition 0. order-2 partition 1. Yeh deterministic hai. Random nahi. Kafka ka default partitioner murmur2 hai, Java hashCode nahi. Interview mein mat kehna ki broker yahi hashCode use karta hai. Kehna: same key same partition, hash se. Hamara hash Java ka hashCode hai.
- **3. Padhna bhi slice se.** Reader ko partition 0 offset 1 do to message c hai. Partition 1 offset 1 abhi hai hi nahi, next 1 hai, matlab offset 0 likha ja chuka hai aur 1 khali hai. Galat partition par sahi offset galat message hai ya missing. Isliye commit bhi dono numbers yaad rakhe. Sirf offset commit karna kai slices par bhatakta hai. Agla chapter group ke saath commit ka idea layega. Yahan address seekho.
- **4. Hash ko jhoot mat bolo.** Students broker ka source padhe bina hash ka naam lete hain aur phir output galat predict karte hain. Hamara program predict karta hai kyunki sum chhota hai. order-1 do baar 0. Yeh test hai. Jab aap asli client chalao, partition number alag ho sakta hai. Idea pass hona chahiye, number hamesha yahi nahi. Comment concept-model yahi seema hai. Page ko pata chalega yeh broker nahi hai.

## Practice Questions

1. Partition 0 aur 1 ka next offset kya hai?

:::answer
**Jawab:** P0 ka 2, kyunki a aur c. P1 ka 1, kyunki sirf b.

1. Offset har slice mein 0 se shuru hota hai.
2. P1 ka 0, P0 ka 0 nahi hai.
3. Address do numbers hain.

**Edges:** Sirf offset bolna adhoora hai.
:::

2. order-1 do baar kis partition par jaata hai?

:::answer
**Jawab:** Partition 0. order-2 partition 1 par jaata hai.

1. abs(hashCode) % 2.
2. Yeh Kafka ka murmur hash nahi hai.
3. Same key same slice.

**Edges:** Null key order tod sakti hai.
:::

3. Do partitions ke beech order kyun nahi hai?

:::answer
**Jawab:** Woh alag lists hain. a aur b ka promise nahi.

1. Ek slice ke andar a c se pehle hai.
2. Business ko ek order chahiye to ek partition.
3. Parallelism across slices order tod sakta hai.

**Edges:** Key wahi rakho jiska order chahiye.
:::

4. Hot key kya karti hai?

:::answer
**Jawab:** Ek partition bhaari ho jaata hai aur baaki araam karte hain.

1. Country jaisi broad key yeh kar sakti hai.
2. Order id aksar chhoti hoti hai.
3. Size compare karo, guess nahi.

**Edges:** Key beech mein mat badlo.
:::

5. Lag ka formula kya hai?

:::answer
**Jawab:** Next offset minus reader offset, har partition par.

1. P0 next 2 reader 0, lag 2.
2. P1 next 1 reader 0, lag 1.
3. Total 3. Ek slice chhupao mat.

**Edges:** Metric is program mein print nahi hota.
:::

6. Count 2 ko 3 karne par kya hilta hai?

:::answer
**Jawab:** Mod badalta hai, purani key naye slice par ja sakti hai.

1. Purani history purane slice par rehti hai.
2. Plan ke bina count mat badlo.
3. Demo count fixed hai.

**Edges:** Formula: sum, remainder by count.
:::

## Assignment

Do arrays se partition 0 aur 1 banao, messages a,c aur b. Har offset aur next offset print karo. Phir order-1 aur order-2 ka partition abs(hashCode) % 2 se nikalo aur order-1 ko do baar chalao. Comment mein likho yeh broker ka hash nahi hai, aur do slices ke beech order nahi hai. Socket mat kholo.

## Q&A

:::qa
Partition aur offset ka address kya hai?
---
Partition kaun si list hai. Offset us list ka index hai, 0 se. Partition 0 offset 1 message c hai. Partition 1 ka offset 0 message b hai. Dono offset 0 alag messages hain.

Sirf offset bolna adhoora hai jab slices kai hon. Commit dono numbers yaad rakhe. Galat slice par sahi offset galat message hai.
:::

:::qa
Same key same partition kyun rakhte hain?
---
Taaki us key ki events ka order ek list mein rahe. order-1 do baar partition 0 par jaata hai is demo mein. Do slices ke beech order ka promise nahi.

Key order id ho jab ek order ka order chahiye. Null key round-robin karke order tod sakti hai. Key beech mein mat badlo.
:::

:::qa
Yeh hashCode Kafka ka murmur2 kyun nahi hai?
---
Broker murmur2 use karta hai. Hamara picker abs(hashCode) % n hai. Asli client par partition number alag ho sakta hai. Idea same hai, number hamesha yahi nahi.

Count formula ka hissa hai. n 2 isliye hai kyunki partitions 2 hain. Count badloge to keys hilengi. Demo count fixed rakhta hai.
:::

:::qa
Hot key parallelism ko kaise khatam karti hai?
---
Ek key ka partition akele kaam karta hai, baaki khali rehte hain. Country jaisi broad key yeh karti hai. Order id aksar chhoti hoti hai.

Size compare karke dekho, guess se nahi. Hamare teen calls mein yeh nahi dikhta. Naam tab bolo jab ek slice bhaari ho.
:::

:::qa
Lag ko ek number mein kyun nahi chhipana?
---
Har partition ka lag alag hai. P0 par 2 aur P1 par 1, total 3. Average ek atke hue slice ko chhupa sakta hai. Formula next minus reader offset hai.

Metric is program mein print nahi hota. Hisaab itna hai. Rebalance purane commit se doosra reader aage badhata hai. Woh agla chapter hai.
:::

:::qa
Yeh broker kyun nahi hai?
---
Do arrays aur ek sum hain. Port nahi khula. Comment concept-model hai. Replication aur disk yahan nahi.

Count 2 padhai hai. Company ka partition count nahi. Hash ka naam tab lo jab source wahi ho. Yahan sum hai.
:::

