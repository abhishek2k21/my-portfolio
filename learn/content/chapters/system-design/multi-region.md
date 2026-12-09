---
title: "Multi-region and active-active"
slug: multi-region
section: system-design
description: "Distances 20, 80, aur 150 mein sabse paas index 0 hai, aur dono regions likhein to conflict 1 hai."
tags: ["multi-region", "active-active", "conflict"]
template: concept
code: java
---

## Why it matters

Do shehron mein machines ke do alag set hon to user paas wale ko chunta hai, lekin likhai ka ek hi sach banana mushkil ho jata hai. Interviewer poochta hai ki dono jagah likhne pe kaun si value rehti hai. Asli job mein fee counter ka door wala user writer tak ka distance bharta hai, aur paas wala region sirf standby ho to woh likh nahi sakta. Yeh lesson assumption hai: distances 20, 80, aur 150 hain, sabse chhota index 0 hai. Dono regions same key likhein to conflict 1 hai. Yeh kisi product ka naapa hua map nahi hai.

## Definition

Region doosri jagah ki machines ka alag set hai. Active-passive mein ek region likhta hai aur doosra standby bankar intezar karta hai. Failover us standby ko writer bana deta hai. Active-active mein dono regions likhte hain. Geo-routing user ko sabse paas region bhejti hai.

Do fee counters socho, do shehron mein. Ek hi daftar pe mohar lage to doosra daftar ruk kar wait karta hai. Dono daftar mohar laga den, aur daak abhi na pahunche, to ek hi receipt do baar likh sakti hai.

Chhota example: distances 20, 80, aur 150 mein `NearestRegion` index 0 print karta hai. Dono taraf likhai ho to `WriteConflict` 1 print karta hai.

## How it works

### Active-passive

Active-passive mein likhai ek hi region pe hoti hai. Doosra region standby hai. Woh rows ki copy rakh sakta hai, lekin naya write nahi leta. Conflict nahi banta, kyunki doosri likhai hai hi nahi. Writer gir jaye to failover standby ko writer bana deta hai. Us promotion se pehle nayi likhai rukti hai. Yahi daam hai bina conflict ke: ek hi qalam, aur qalam tootne pe intezar.

Door wala user writer tak ka distance bharta hai. Is lesson ki list mein 20, 80, aur 150 hain. Writer agar sabse door wale pe ho to user 150 bharta hai, chahe paas wala region khada ho. Paas wala standby hai, likhta nahi. Isliye active-passive tab theek hai jab ek hi likhai ka order pakka chahiye aur door ka user woh wait seh sake.

### Active-active aur paas wala index

Active-active mein dono regions likhte hain. Geo-routing user ko sabse paas bhejti hai, taaki woh 150 na bhare jab 20 available ho. `NearestRegion` array `{20, 80, 150}` rakhta hai. `best` 0 se shuru hota hai, yaani pehli distance. Loop `i` ko 1 se chalata hai. 80, 20 se chhota nahi hai. 150 bhi 20 se chhota nahi hai. `best` 0 rehta hai aur print 0 hai. Yahi nearest index hai. Tie pe pehla index rehta hai, kyunki check strict chhota hai. Is list mein tie nahi hai.

Cross-region replication kamre ke andar ki replication se dheemi hoti hai. Kamra yahan ek hi region hai, jahan machines paas hain. Doosri jagah ki copy baad mein pahunchti hai. Isliye region B pe abhi hui likhai ko region A ki local read ka wada mat karo. User ne A pe likha aur B pe turant padha, to purani value mil sakti hai. Wada tab do jab replication us key ko B tak le ja chuki ho.

### Conflict

Same key dono regions pe likh jaaye, replication se pehle, to conflict hai. `WriteConflict` `wroteA` 1 aur `wroteB` 1 rakhta hai. Dono 1 hon to conflict 1 hai, warna 0. Program 1 print karta hai. Woh jeetne wala number nahi chunta. Woh sirf flag hai.

Jeet ka rule alag se likhna padta hai. Last write wins ka matlab hai jo timestamp baad ka ho, wahi value reh jaaye. Do regions ki ghadi thodi alag ho sakti hai, isliye "baad" galat likhai ko jeeta hua dikha sakta hai. Doosra rule dono values rakhta hai aur unhe merge karta hai. Merge alag chapter ka kaam hai. Is lesson ka code sirf 1 print karta hai jab dono ne likha. Ek taraf 0 ho to print 0 hota, kyunki doosri likhai aayi hi nahi.

:::diagram
title: User paas wale region pe jaata hai
caption: Geo router user ko sabse paas region bhejta hai. Dono regions likh sakte hain, aur copy doosri jagah replication ke baad pahunchti hai.
lane: user | geo router | region A | region B
:::

| | active-passive | active-active |
| --- | --- | --- |
| Kya hai | Ek region likhta hai, doosra standby | Dono regions likhte hain |
| Kaun likh sakta hai | Sirf writer | Dono, user paas wale pe |
| Conflict | Nahi, kyunki ek hi likhai hai | Same key pe 1, jab dono likhen |
| Kab use karo | Order pakka ho, door ka user wait kare | Paas ki likhai ho, conflict ka rule ho |
| Common pitfall | Door wala user lamba distance bharta hai | Local read ka wada, copy se pehle |

Kaun sa chunoon? Ek hi writer chahiye aur door ka wait theek ho to active-passive. User ko index 0 jaisi paas ki likhai chahiye, aur conflict ka rule pehle se likha ho, to active-active. Prints 0 aur 1 hain. Distances ya flags badlo to prints badlenge.

Dobara. 20 sabse chhota hai, isliye index 0. Standby likhta nahi, isliye active-passive pe conflict nahi. Dono likhen to flag 1 hai. Doosri region ki nayi likhai local read nahi hai jab tak copy na pahunche.

## Example

Pehle nearest index. Phir conflict. Guess: 0, phir 1.

```java NearestRegion.java run
public class NearestRegion {
    public static void main(String[] args) {
        // distances in ms, pick the index of the smallest
        int[] distance = {20, 80, 150};
        int best = 0;
        for (int i = 1; i < distance.length; i++) {
            if (distance[i] < distance[best]) best = i;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
0
```

```java WriteConflict.java run
public class WriteConflict {
    public static void main(String[] args) {
        // both regions wrote the same key before replication
        int wroteA = 1;
        int wroteB = 1;
        int conflict = (wroteA == 1 && wroteB == 1) ? 1 : 0;
        System.out.println(conflict);
    }
}
```

**Expected output**

```output
1
```

`NearestRegion` ki comment kehti hai ki distances ms mein hain aur sabse chhote ka index chahiye. Array `{20, 80, 150}` hai. `best` 0 se shuru hota hai. Loop `i` ko 1 se chalata hai. `i` 1 pe 80 hai, aur 80, 20 se chhota nahi, isliye `best` 0 rehta hai. `i` 2 pe 150 hai, woh bhi 20 se chhota nahi. `println` 0 likhta hai. Yeh ms kisi safar ka naapa hua time nahi hai. Yeh lesson ki list hai.

`WriteConflict` ki comment kehti hai ki dono regions ne same key likhi, replication se pehle. `wroteA` 1 hai. `wroteB` 1 hai. Condition dono ko 1 maangti hai. Dono 1 hain, isliye `conflict` 1 hota hai. `println` 1 likhta hai. Ek taraf 0 hota to print 0 hota. File jeetne wali value nahi chunti.

Khud try karo. Distances 90, 40, aur 150 hon to kaun sa index chunta? File kya print karti hai?

:::answer
Index 1. 40 sabse chhota hai, aur woh doosri jagah hai. File `{20, 80, 150}` rakhti hai, isliye 0 print hota hai. 40 us array mein hai hi nahi. Conflict wala file phir bhi 1 print karta hai.
:::

## Common mistakes

- Dono regions ne likha ho aur conflict ko 0 kehna. `WriteConflict` 1 print karta hai.
- Doosri region ki abhi ki likhai ko local read ka wada karna.
- Distances 20, 80, aur 150 ko kisi product ka naapa hua map kehna.
- Standby ko writer samajhna. Active-passive mein sirf ek region likhta hai.
- Last write wins ko ghadi ke bina pakka jeet kehna. Clocks thodi alag ho sakti hain.

## Summary

- **Nearest.** Distances 20, 80, aur 150 mein sabse chhota index 0 hai.
- **Passive.** Ek region likhta hai, standby intezar karta hai, conflict nahi banta.
- **Active.** Dono regions likhte hain, aur user geo-routing se paas wale pe jaata hai.
- **Conflict.** Same key dono taraf, replication se pehle, to flag 1 hai.
- **Copy.** Cross-region replication dheemi hai, isliye local read ka wada mat karo.

Agle chapter mein retry aur backoff hai. Cross-region call zyada baar fail hoti hai, aur woh chapter dikhata hai ki turant retry failure ko aur bura kyun bana deta hai.

## Practice

1. `NearestRegion` kya print karta hai, aur 0 kyun hai?

:::answer
0. Array 20, 80, aur 150 hai. `best` 0 se shuru hota hai. 80 aur 150 dono 20 se bade hain, isliye index nahi badalta. Print 0 hai. Yeh lesson ki distances hain, kisi product ka map nahi. List badlo to index badal sakta hai.
:::

2. `WriteConflict` 1 kab print karta hai?

:::answer
Jab `wroteA` aur `wroteB` dono 1 hon. Iska matlab dono regions ne same key likhi, replication se pehle. Program jeetne wali value nahi chunta. Ek flag 0 ho to print 0 hai, kyunki doosri likhai aayi hi nahi. Last write wins alag rule hai, ghadi ke saath.
:::

## Interview Q&A

:::qa
Index 0 kyun chuna jata hai?
---
`NearestRegion` distances `{20, 80, 150}` rakhta hai aur sabse chhote ka index nikalta hai. `best` 0 se shuru hota hai. 80, 20 se chhota nahi. 150 bhi nahi. Isliye print 0 hai. Geo-routing user ko usi index wale region pe bhejti hai, taaki woh door wala distance na bhare. Yeh ms lesson ke inputs hain, kisi product ka naapa hua map nahi. Array badloge to index badal sakta hai.
:::

:::qa
Active-passive mein conflict kyun nahi banta?
---
Sirf ek region likhta hai. Doosra standby hai, copy rakh sakta hai, naya write nahi leta. Do likhai na hon to same key pe do values nahi banti. Failover standby ko writer banata hai, aur usse pehle nayi likhai ruk sakti hai. Door wala user writer tak ka distance bharta hai, chahe paas mein standby khada ho. Bina conflict ka daam yahi intezar hai.
:::

:::qa
Conflict 1 ka matlab kya hai?
---
`WriteConflict` tab 1 print karta hai jab `wroteA` aur `wroteB` dono 1 hon. Dono regions ne same key likhi, aur replication abhi nahi aayi. Program yeh nahi batata kaun si value jeeti. Last write wins baad wala timestamp rakhta hai, lekin do ghadiyan alag ho sakti hain. Dono values rakh kar merge karna alag chapter hai. Ek taraf 0 ho to print 0 hai.
:::

:::qa
Doosri region ki likhai ko local read kyun nahi kehna?
---
Cross-region replication kamre ke andar ki replication se dheemi hoti hai. Region A ki likhai region B pe usi pal nahi dikhti. User ne A pe likha aur B pe turant padha to purani value mil sakti hai. Wada tab do jab copy us key ko doosri jagah le ja chuki ho. Active-active paas ki likhai deta hai, instant doosri-jagah ki read nahi. Yeh lesson ka rule hai, kisi product ka naapa hua delay nahi.
:::
