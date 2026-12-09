---
title: "Backpressure and dead-letter queues"
slug: backpressure-dlq
section: system-design
description: "Capacity 4 pe 6 arrivals mein se 2 reject hote hain. Limit 3 pe counts 1, 3, 0, 5 mein se 2 DLQ jaate hain."
tags: ["backpressure","dlq","poison"]
template: concept
code: java
---

## Why it matters

Tez producer aur dheema consumer ek line bana dete hain. Line ki koi hadd na ho to woh tab tak badhti hai jab tak memory fail na ho, aur producer ko slow down ka signal nahi milta. Interviewer poochta hai ki line bharne pe producer ko kya mehsoos hota hai, aur jo message har baar fail ho uska kya karna hai. Asli job mein kaam ka jhatka process ko na bhare, aur ek kharab kaam peeche ke saare kaam ko na jam kare. Is lesson ki assumption yeh hai: capacity 4 pe 6 arrivals aate hain, 2 reject hote hain, aur failures 1, 3, 0, 5 limit 3 pe 2 messages side line mein jaate hain. Yeh kisi queue ki naapi hui rate nahi hai.

## Definition

Backpressure woh signal hai jo tez producer ko dheema hone ko kehta hai. Bounded queue ki ek maximum depth hoti hai. Arrivals us depth se aage badhein to extra jobs reject ho jaate hain, aur producer seekh jaata hai ki line bhari hai. Poison message har baar fail hota hai. Woh head pe rahe aur aap use hamesha retry karo, to peeche wala koi nahi badhta. Failure limit ke baad use dead-letter queue mein bhejte ho, ek side line jise baad mein dekhoge.

Chaar khanon wali shelf socho. Chhe box aayein. Do ko baithne ki jagah nahi, isliye uthane wale ko rukna padta hai. Jo box kitni bhi baar ghumao fit na ho, use shelf se hatao, warna peeche ka har box wait karta hai.

Chhota example: capacity 4 aur 6 arrivals se 2 reject hote hain, aur `BoundReject` 2 print karta hai. Failures 1, 3, 0, aur 5, limit 3, un do counts ko hilaate hain jo 3 tak pahunchte hain, aur `PoisonMove` 2 print karta hai.

## How it works

### Jo line na keh sake

Tez producer aur dheema consumer waiting jobs ki line bana dete hain. Unbounded queue ki koi maximum depth nahi hoti. Har send accept ho jaata hai, isliye producer safalta mehsoos karta hai aur chalta rehta hai. Line tab tak badhti hai jab tak memory fail na ho. Bounded queue capacity pe rukti hai. Yahan capacity 4 hai aur 6 jobs aati hain, isliye `arrivals - capacity` barabar 2 hai. `BoundReject` 2 print karta hai. Woh rejection backpressure hai. Producer seekh jaata hai ki use dheema hona hai, line hamesha badhti rahe yeh nahi. Is lesson mein reject hota hai, aur print rejected count hai. Producer ko signal milta hai ki line bhari hai.

Load shedding full system pe alag choice hai. Aap low-priority kaam jaan kar giraate ho taaki zaroori kaam fit rahe. Low-priority woh kaam hai jo caller miss kar sake, jaise ek status ping. Payment chupke gayab nahi honi chahiye. Shedding yeh choice hai ki kya giraana hai. Is file ka reject jobs ki ranking nahi hai. Woh un arrivals ki ginti hai jo fit nahi hue. Capacity 4 aur 4 arrivals pe reject 0 hota hai, kyunki kuch bacha nahi. File 6 arrivals rakhti hai, isliye 2 print karti hai. Yeh lesson assumption hai, naapi hui reject rate nahi.

### Jo message head rok de

Poison message har baar fail hota hai. Yeh chhota blip nahi hai jo agli koshish theek kar de. Use head pe hamesha retry karo to peeche ke messages nahi badhte. Us atkan ka naam head-of-line blocking hai: pehla message baaki line ko rok leta hai. Failure limit us loop ko rokta hai. Yahan counts 1, 3, 0, aur 5 hain, aur limit 3 hai. Count tab hilta hai jab woh kam se kam 3 ho. Count 1 abhi limit se neeche hai, isliye use phir try kar sakte ho. Count 0 fail hua hi nahi. Count 3 aur 5 limit tak pahunch chuke hain, isliye do messages hilte hain. `PoisonMove` 2 print karta hai.

Dead-letter queue, DLQ, woh side line hai jahan yeh messages jaate hain. Main line naya kaam le sakti hai. Side line baad mein dekhte ho, jab pata ho message kyun fail hua. Replay ka matlab hai theek kiya hua message main line pe wapas rakhna. Fail ka reason jaane se pehle replay mat karo. Wahi poison jaldi wapas bhejo to phir fail hota hai aur head phir ruk sakta hai. Limit 3 lesson ka input hai. Use badhao to kam counts hilen. Use ghatao to count 1 bhi hil jaaye.

:::diagram
title: Do arrivals laut aate hain, do failures nikalte hain
caption: Capacity 4, 6 arrivals mein se 2 ko reject karti hai, aur jiski failures 3 tak pahunchin woh main line chhod kar DLQ mein jaata hai.
lane: producer | bounded queue | consumer | DLQ
:::

| | unbounded queue | bounded reject | dead-letter queue |
| --- | --- | --- | --- |
| Kya hai | Line jiski koi maximum depth nahi | Line jo capacity pe rukti hai aur baaki mana karti hai | Side line un messages ki jo failure limit ke paar hon |
| Producer ko kya mehsoos hota hai | Har send accept hota hai, slow down nahi hota | Rejection, dheeme hone ka signal | Poison nikalte hi main line naya kaam le sakti hai |
| Poison message ka kya hota hai | Head pe baith kar hamesha retry ho sakta hai | Bhari line naye arrivals reject karti hai, poison phir bhi head rok sakta hai | Limit ke baad side mein chala jaata hai, peeche wale chal padte hain |
| Kab use karo | Chhota jhatka jo aap sambhal sako, alag alarm ke saath | Producer jo dheema ho sake ya baad mein try kare | Jo message har baar fail ho aur line na roke |
| Common pitfall | Line tab tak badhti hai jab tak memory fail na ho | Reject ko bujha hua raaz maan lena, baad ki koshish ka plan na ho | Reason jaane se pehle message replay kar dena |

Kaun sa chunoon? Bounded reject lo jab producer dheema ho sake ya caller baad mein try kare. Dead-letter queue lo jab message limit ke paar fail ho chuka ho aur head chhodna ho. Unbounded line sirf chhote jhatke ke liye hai jise aap sambhal sako, aur usse alarm chahiye. `BoundReject` 2 print karta hai. `PoisonMove` 2 print karta hai. Capacity ya limit badloge to print badlega.


## Example

Pehle reject. Phir move. Guess: 2, phir 2.

```java BoundReject.java run
public class BoundReject {
    public static void main(String[] args) {
        // capacity 4, six arrivals, the rest are rejected
        int capacity = 4;
        int arrivals = 6;
        int rejected = arrivals - capacity;
        System.out.println(rejected);
    }
}
```

**Expected output**

```output
2
```

Har line pe, `capacity` 4 hai, maximum depth. `arrivals` 6 hain. `rejected` `arrivals - capacity` hai, isliye 6 - 4, yani 2. `println` 2 print karta hai. Comment kehta hai baaki reject hote hain. Woh 2 backpressure ka signal hai: producer seekhta hai ki use dheema hona hai. Wahi capacity pe 4 arrivals aayein to reject 0 hota.

```java PoisonMove.java run
public class PoisonMove {
    public static void main(String[] args) {
        // move a message once its failures reach 3
        int[] failures = {1, 3, 0, 5};
        int limit = 3;
        int moved = 0;
        for (int count : failures) if (count >= limit) moved += 1;
        System.out.println(moved);
    }
}
```

**Expected output**

```output
2
```

Har line pe, `failures` 1, 3, 0, aur 5 rakhta hai. `limit` 3 hai. `moved` 0 se shuru hota hai. Loop har count dekhta hai aur 1 jodta hai jab count limit se kam na ho. Count 3 qualify karta hai, count 5 qualify karta hai, isliye `moved` 2 ban jaata hai. Count 1 aur 0 rukte hain. `println` 2 print karta hai. Woh do messages head chhod kar side line mein jaate hain.

Khud try karo. Capacity 4 aur 4 arrivals kitne reject karte hain?

:::answer
0. Chaar mein se chaar ghatao to 0, kuch bacha nahi, producer ko reject nahi milta. File 6 arrivals rakhti hai, aur `BoundReject` 2 print karta hai. Poison counts alag print hain: 1, 3, 0, aur 5, limit 3, phir bhi 2 hilaate hain.
:::


## Common mistakes

- Unbounded line ko safe kehna. Producer dheema nahi hota, aur line tab tak badhti hai jab tak memory fail na ho.
- Reject 2 ko raaz samajhna. Capacity 4 aur 6 arrivals se 2 bachta hai, aur wahi signal hai.
- Poison message ko head pe hamesha retry karna. Count 3 aur 5 limit 3 tak pahunch chuke hain, unhe hatna chahiye.
- Fail ka reason jaane se pehle replay karna. Wahi fail head ko phir rok sakta hai.
- Dono print 2 ko kisi queue ki naapi hui rate kehna. Inputs lesson ki assumption hain.

## Summary

- **Bound.** Capacity 4 aur 6 arrivals se 2 reject hote hain, aur `BoundReject` 2 print karta hai.
- **Signal.** Woh rejection producer ko dheema hone ko kehta hai, line hamesha badhe yeh nahi.
- **Poison.** Jo message har baar fail ho, woh head pe na baithe, warna peeche wala nahi badhta.
- **Limit.** Counts 1, 3, 0, aur 5, limit 3, un do ko hilaate hain jo kam se kam 3 hain.
- **Replay.** Theek kiya hua message main line pe tabhi wapas rakho jab fail ka reason pata ho.

Bounded queue ek pipe hai. Agle chapter ka naam Event-driven architecture hai. Woh kai services ki baat karta hai jo events pe react karti hain, aur outbox ki jo database aur event ko saath rakhta hai.

## Practice

1. `BoundReject` kya print karta hai, aur capacity 4 pe 4 arrivals kitne reject karte hain?

:::answer
2. Arrivals 6 hain aur capacity 4 hai, isliye 6 - 4 barabar 2 hai. Woh reject dheeme hone ka signal hai. Wahi capacity pe 4 arrivals 0 reject karte hain, kyunki kuch bacha nahi. File 2 print karti hai kyunki file ke arrivals 6 hain.
:::


2. Limit 3 pe 1, 3, 0, aur 5 mein se kitne hilte hain, aur replay kab safe hai?

:::answer
2. Count 3 aur 5 kam se kam 3 hain, isliye `PoisonMove` do baar 1 jodta hai aur 2 print karta hai. Count 1 aur 0 main line pe rehte hain. Replay tab safe hai jab fail ka reason pata ho. Wahi poison jaldi wapas bhejo to woh head phir rok sakta hai.
:::


## Interview Q&A

:::qa
Reject 2 ko backpressure kyun kehte hain?
---
Bounded queue ki maximum depth hoti hai. Capacity 4, 6 arrivals nahi sambhal sakti, isliye 2 reject hote hain, aur `BoundReject` 2 print karta hai. Producer seekh jaata hai ki use dheema hona hai, line hamesha badhe yeh nahi. Unbounded line har send accept karti hai, isliye producer ko tab pata chalta hai jab memory fail ho. Reject ki jagah wait karwana doosra tarika hai. Is lesson ka signal reject hai, aur print 2 hai.
:::


:::qa
Poison message head kyun chhode?
---
Poison message har baar fail hota hai, ek baar fail karke theek nahi hota. Use head pe hamesha retry karo to peeche ke messages nahi badhte. Iska naam head-of-line blocking hai: pehla message line rok leta hai. Failure limit ke baad use dead-letter queue mein bhejo, side line jise baad mein dekhoge. Counts 1, 3, 0, aur 5, limit 3, un do ko hilaate hain jo kam se kam 3 hain. `PoisonMove` 2 print karta hai. Count 1 ko ab bhi try kar sakte ho.
:::


:::qa
Load shedding is reject se alag kaise hai?
---
Load shedding full system pe low-priority kaam jaan kar giraati hai, taaki zaroori kaam fit rahe. Low-priority woh kaam hai jo caller miss kar sake, jaise status ping. Payment chupke gayab nahi honi chahiye. `BoundReject` ka reject ranking nahi hai. Woh arrivals minus capacity hai, 6 minus 4, jo 2 print hota hai. Shedding chunti hai kya giraana hai. Yeh file ginti hai kya fit nahi hua.
:::


:::qa
Side line se message replay kab safe hai?
---
Replay ka matlab hai theek kiya hua message main line pe wapas rakhna. Fail ka reason jaane se pehle yeh mat karo. Wahi poison jaldi wapas bhejo to phir fail hota hai aur head phir ruk sakta hai. Dead-letter queue use side mein rakhti hai taaki main line chale. Fail dekho, reason theek karo, tab wapas rakho. Limit 3 aur counts 1, 3, 0, 5 lesson ke inputs hain, naapi hui failure rate nahi.
:::
