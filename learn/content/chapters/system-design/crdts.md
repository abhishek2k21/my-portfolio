---
title: CRDTs
slug: crdts
section: system-design
description: Do replicas 2 aur 3 ko bina lock ke 5 bana dete hain, aur set merge 3 members chhodta hai.
tags: [crdt, merge, replica]
template: concept
code: java
---

## Why it matters

Do machines ek hi state likhti hain jab network beech mein toot jaata hai. Lock ke bina aap yeh nahi bata sakte aakhir kaun si value rehti hai, jab tak merge ka rule na ho. Asli job mein doosri machine offline ho sakti hai, isliye aap hamesha ek lock nahi pakad sakte. Interviewer poochta hai ki concurrent updates kaise milte hain. Yeh lesson mein ek replica ne 2 gine, doosre ne 3, merge 5 hai. Sets {1,2} aur {2,3} milkar 3 members banate hain.

## Definition

CRDT ek data type hai jo concurrent updates ko bina central lock ke merge karti hai. Isi ko CRDT kehte hain. Do replicas alag likh sakte hain. Baad mein woh state jodte hain. Merge ka rule pehle se likha hota hai, isliye dono taraf se milane pe wahi result aata hai.

Lock order banata hai. CRDT woh order nahi maangta. Kuch set types remove pe ek haari hui add gira dete hain. Yeh lost edit hai.

Chhota example yeh hai. 2 aur 3 milkar 5 hote hain. {1,2} aur {2,3} milkar 3 members hote hain. 4 aur 1 bhi 5 banenge. Yeh kisi product ka merge nahi hai.

## How it works

### Counter

`CounterMerge` do replicas ki ginti jodta hai. `replicaA` 2 hai. `replicaB` 3 hai. Print 5 hai. Har replica ne apne increments gine. A ne apni slot pe 2 kiye. B ne apni slot pe 3. Merge slots ka yog hai. Aap max nahi lete, kyunki dono numbers alag replicas ke hain. Max tab hota jab wahi slot do baar aaye, aur bada wala nayi ginti ho. Is lesson ka code alag slots ko ek baar jodta hai. Ek slot ko do baar jodoge to jhoot banega.

Lock hota to ek replica intezar karta aur phir ek hi total likhta. Order lock se aata. CRDT woh order nahi maangta. Dono likh lete hain, phir merge 5 bana deta hai. Partition ke dauran bhi increment rukta nahi. Daam yeh hai ki aapko slot ka rule yaad rakhna hai. 2 aur 3 lesson inputs hain. 4 aur 1 bhi 5 banenge. Number yaad mat karo. Rule yaad karo.

### Set

`SetMerge` {1,2} ko {2,3} se milata hai. `seen` har value pe 1 karta hai, phir bits ka yog nikalta hai. Array 4 lambi hai, taaki 1, 2, aur 3 usme aa saken. 1, 2, aur 3 teen members hain. Shared 2 ek baar gina jata hai. Print 3 hai. Yeh grow-only union hai. Is merge ne koi edit nahi giraya. Jo dono taraf tha, woh ek member bankar reh gaya. Size 4 tab hota jab 2 do baar ginta, aur woh galat hai.

Kuch set types remove allow karte hain. Maan lo ek replica 4 add karta hai aur doosra 4 remove karta hai, aur rule kehta hai ki jis remove ne add dekh liya woh jeet gaya. Merge ke baad 4 gayab hai. Woh add ek lost edit hai. Lock hota to add aur remove ka order hota. Jo baad mein chalta, wahi rehta. CRDT clock ki jagah rule lagata hai, aur kuch set types haari hui add ko wapas nahi laate.

Is lesson ka `SetMerge` remove nahi karta, isliye 3 print hota hai aur kuch nahi girta. Aap drop ka naam isliye rakhte ho taaki set type chunte waqt jaano. Seat ki ginti aise set pe mat rakho jo add gira de. Yeh lesson ki chetavni hai. Kisi product ka claim nahi. Hum yahan counter ko yog se milate hain, set ko union se.

| | CRDT merge | lock |
| --- | --- | --- |
| Kya hai | Replicas state jodte hain | Ek writer pehle chalta hai |
| Counter | 2 aur 3 milkar 5 | Doosri likhai intezar karti hai |
| Set | {1,2} aur {2,3} se 3 members | Likhai ka order banta hai |
| Lost edit | Kuch set types haari add gira dete hain | Lock dono likhai ko order mein rakhta hai |
| Common pitfall | Ek hi slot ko do baar jodna | Replica down ho to lock atak jaata hai |

Kaun sa chunoon? Partition ke dauran likhai chahiye to CRDT, aur rule pehle likho. Order pakka chahiye, jaise ek seat, to lock. 5 aur 3 is lesson ke outputs hain. Inputs badlo to outputs badlenge, rule nahi. 4 add aur 4 remove wale set pe lost edit aa sakta hai.

Dobara. Replica 2 aur 3 ka merge 5 hai. Sets ka merge 3 members hai. Lock order banata hai. CRDT bina central lock ke milata hai. Jo set remove karta hai woh ek haari edit gira sakta hai.

## Example

Pehle counter. Phir set. Guess yeh hai. Pehle 5, phir 3.

```java CounterMerge.java run
public class CounterMerge {
    public static void main(String[] args) {
        // two replicas each counted their own increments
        int replicaA = 2;
        int replicaB = 3;
        System.out.println(replicaA + replicaB);
    }
}
```

**Expected output**

```output
5
```

```java SetMerge.java run
public class SetMerge {
    public static void main(String[] args) {
        // {1,2} merged with {2,3} has three members
        int[] left = {1, 2};
        int[] right = {2, 3};
        int unique = 0;
        int[] seen = new int[4];
        for (int value : left) seen[value] = 1;
        for (int value : right) seen[value] = 1;
        for (int bit : seen) unique += bit;
        System.out.println(unique);
    }
}
```

**Expected output**

```output
3
```

`CounterMerge` 5 print karta hai kyunki 2 + 3 hai. Dono replicas ne apni ginti rakhi. Program mein lock nahi hai. Lock hota to ek replica rukta aur ek total likhta. CRDT dono ko likhne deta hai aur slots jodta hai. 4 + 1 bhi 5 hai. Max mat lena jab slots alag hon.

`SetMerge` 3 print karta hai. Members 1, 2, aur 3 hain. Shared 2 ek baar hai. `seen` ki lambai 4 hai. Yeh union kuch nahi girata. Size 4 galat hota, kyunki shared 2 do baar ginta.

Drop alag type pe hai. Ek replica 4 add kare aur doosra use hata de, aur remove jeet jaye, to 4 merge ke baad nahi rehta. Woh lost edit hai. Is file ka set remove nahi karta, isliye output 3 hai. Aap dono ko mila kar "har CRDT edit girata hai" mat kehna.

Khud try karo. Replicas 4 aur 1 hon to counter kya print kare?

:::answer
5. 4 + 1 hai. Rule wahi hai jo 2 aur 3 pe tha. Alag replicas ki slots judti hain. Max tab lo jab wahi slot do baar aaye. Yahan slots alag hain. Set ka 3 is sawal ka jawab nahi hai.
:::

## Common mistakes

- 2 aur 3 ka max 3 nikalna, jabki slots alag hain aur yog 5 hai.
- Ek hi slot ko do baar jod dena.
- {1,2} aur {2,3} ko 4 members kehna. Shared 2 ek hai, print 3 hai.
- Har set type ko grow-only samajhna. Kuch remove pe edit gira dete hain, jaise 4 add aur 4 remove.
- 5 ko kisi product ka measured counter kehna.
- Seat ko aise set pe rakhna jo haari add wapas nahi lata.

## Summary

- **Counter.** Replica 2 aur replica 3 ka merge 5 hai, aur 4 aur 1 bhi 5 banenge, kyunki har slot apni ginti rakhti hai.
- **Set.** {1,2} aur {2,3} milkar 3 members banate hain, shared 2 ek baar ginta hai. `seen` ki lambai 4 hai.
- **Bina lock.** CRDT concurrent updates ko bina central lock ke merge karta hai.
- **Lock.** Lock likhai ko order deta hai, isliye aap keh sakte ho kaun sa write baad mein tha.
- **Lost edit.** Jo set 4 ko remove karta hai woh haari hui add ko gira sakta hai. Yeh product claim nahi hai.

## Practice

1. Replicas 4 aur 1 hon to merge kya print karta hai?

:::answer
5. 4 + 1 wahi rule hai jo 2 + 3 pe 5 deta hai. Har replica apni slot rakhta hai. Max mat lena jab tak dono numbers ek hi slot ke na hon. Is lesson mein woh alag replicas hain. Set wala 3 is counter ka print nahi hai.
:::

2. Ek set CRDT edit kyun gira sakta hai jab lock use order mein rakhta?

:::answer
Merge rule faisla karti hai, clock nahi. Kuch set types remove ko jeeta hua maante hain, aur add wapas nahi aati. Ek replica 4 add kare aur doosra 4 hata de, to woh lost edit merge ke baad gayab hai. Lock ek likhai ko rukwata hai taaki aap keh sako kaun si baad mein thi. Is lesson ka counter nahi girata: 2 aur 3 se 5. Grow-only set nahi girata: size 3 hai.
:::

## Interview Q&A

:::qa
2 aur 3 merge pe 5 kyun hote hain?
---
Har replica ne apne increments apni slot pe gine. A ki slot 2 hai, B ki slot 3 hai. Merge un slots ka yog hai, max nahi, kyunki dono numbers alag logon ki ginti hain. `CounterMerge` yahi 5 print karta hai. 4 aur 1 bhi 5 banenge. Agar dono reports ek hi slot ki hon to aap bada wala rakhte ho, dono ko nahi jodte. Is file mein slots alag hain.
:::

:::qa
Set merge 3 kyun print karta hai?
---
{1,2} aur {2,3} ka union 1, 2, aur 3 hai. Shared 2 ek member hai, do nahi. `SetMerge` `seen` pe 1 karta hai. Array 4 lambi hai. Bits ka yog 3 nikalta hai. Yeh grow-only merge hai. Isne koi add nahi giraya. Size 4 tab hota jab 2 do baar ginta, aur woh galat hai.
:::

:::qa
Lock aur CRDT mein farq kya hai?
---
Lock ek writer ko pehle chalata hai. Doosri likhai intezar karti hai, isliye order banta hai. CRDT dono replicas ko likhne deta hai aur state ko rule se jodta hai, bina central lock ke. Counter pe rule yog hai, isliye 2 aur 3 se 5. Set pe rule union hai, isliye 3 members. Lock replica down ho to atak sakta hai. CRDT us rukavat ke bina milta hai, aur rule aapko pehle chunna padta hai.
:::

:::qa
Kaun sa set ek edit gira deta hai?
---
Jo set remove allow karta hai, woh ek add ko lost maan sakta hai jab remove ne us add ko dekh liya ho. Ek replica 4 add kare aur doosra 4 hata de, to merge ke baad woh member nahi rehta. Lock hota to add aur remove ka order hota, aur baad wali likhai rehti. Is lesson ka `SetMerge` remove nahi karta, isliye output 3 hai. Seat ya paise aise set pe mat rakho. Yeh kisi product ke andar ka claim nahi hai.
:::
