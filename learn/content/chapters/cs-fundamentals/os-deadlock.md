---
title: Deadlock
slug: os-deadlock
section: cs-fundamentals
description: "Jab do ya zyada threads aise resources ka wait karte hain jo ek doosre ne pakad rakhe hon, tab system hamesha ke liye ruk jaata hai."
tags: [deadlock, locks, coffman, os]
template: concept
code: none
---

## Why it matters

Production mein ek deadlocked service CPU `0%` dikhati hai, koi exception throw nahi karti, aur phir bhi saari incoming requests timeout hone lagti hain. Database transactions mein two-row updates ulte order mein lock le lein ya microservices mein synchronous calls cycle bana lein, to threads hamesha ke liye block ho jaate hain. Interviewer deadlock isliye poochte hain taaki dekh sakein ki aapko Coffman ki chaar conditions yaad hain aur aap lock ordering ya `jstack` thread dump se ise rok aur debug kar sakte ho.

## Definition

Deadlock ek aisi permanent blocking state hai jahan do ya zyada threads ya processes ek doosre ke paas maujood resources release hone ka wait karte rehte hain, aur koi bhi aage nahi badh paata. Deadlock tabhi possible hota hai jab chaar Coffman conditions ek saath true hon: **Mutual Exclusion**, **Hold and Wait**, **No Preemption**, aur **Circular Wait**.

Socho ek narrow one-lane pul par do gaadiyan aamne-saamne aa gayi hain: har gaadi apni jagah pakad kar khadi hai aur tab tak peeche nahi hategi jab tak saamne wali jagah khali na ho. Dono drivers ek doosre ka wait karte rahenge aur traffic hamesha ke liye jam ho jaayega.

## How it works

### Coffman ki chaar conditions

Deadlock hone ke liye chaaron conditions ka ek saath hona zaroori hai — inmein se ek bhi tod do to deadlock nahi hoga:

1. **Mutual Exclusion:** Resource non-shareable hai; ek waqt par sirf ek hi thread use kar sakta hai (jaise ek mutex lock).
2. **Hold and Wait:** Ek thread kam se kam ek resource pakad kar baitha hai aur doosre resource ke milne ka wait kar raha hai.
3. **No Preemption:** OS ya koi doosra thread zabardasti pakda hua resource cheen nahi sakta; owner khud release karega.
4. **Circular Wait:** Threads ki ek closed chain ban jaati hai jahan Thread A us lock ka wait kar raha hai jo Thread B ke paas hai, aur Thread B us lock ka wait kar raha hai jo Thread A ke paas hai.

### Prevention, Avoidance, aur Detection

**Deadlock Prevention** Coffman ki kisi ek condition ko design se hi tod deta hai. Sabse practical tareeka **Circular Wait** todna hai: har lock ko ek global order (jaise account ID ya lock ID) do aur har thread ko hamesha ascending order mein locks lene ko bolo (`Lock 1` pehle, `Lock 2` baad mein). Doosra tareeka `tryLock(timeout)` hai jo **Hold and Wait** ko todta hai: agar doosra lock na mile to pehla lock release karke backoff ke baad retry karo.

**Deadlock Avoidance** (jaise Banker's Algorithm) har allocation se pehle check karta hai ki system safe state mein rahega ya nahi, lekin iske liye maximum future resource demand pehle se pata honi chahiye, isliye general-purpose OS mein kam use hota hai. **Deadlock Detection** wait-for graph mein cycle dhoondhta hai — databases (jaise PostgreSQL aur MySQL InnoDB) cycle milne par ek victim transaction ko abort aur rollback kar dete hain taaki baaki chal sakein.

:::diagram
title: Circular wait deadlock cycle
caption: Thread A ne Lock 1 pakda hai aur Lock 2 ka wait kar raha hai, jabki Thread B ne Lock 2 pakda hai aur Lock 1 ka wait kar raha hai.
node: ta | Thread A (holds Lock 1)
node: l2 | Lock 2 | ta
node: tb | Thread B (holds Lock 2) | l2
node: l1 | Lock 1 | tb
link: l1 | ta | Held by Thread A
:::

### Handling strategies comparison

| Strategy | Condition targeted | Runtime cost | Real-world usage |
| --- | --- | --- | --- |
| Lock ordering | Breaks Circular Wait | Zero runtime overhead | Kernel locks, multi-account transfers |
| `tryLock` + timeout | Breaks Hold and Wait | Retry / backoff overhead | Distributed locks, high-contention code |
| Banker's Algorithm | Avoids unsafe state | High (needs max demand upfront) | Embedded / static resource systems |
| Wait-for graph + abort | Recovers after cycle forms | Periodic cycle detection scan | Databases (PostgreSQL, MySQL InnoDB) |

## Example

Jab ek JVM service hang ho jaaye aur CPU idle dikhe, to `jstack <pid>` chalakar thread dump liya jaata hai. JVM khud monitor aur `ReentrantLock` cycles detect karke report ke end mein print kar deti hai.

```sh
jstack 1842 | tail -n 22
```

```output
Found one Java-level deadlock:
=============================
"worker-2":
  waiting to lock monitor 0x00007f9a1c004a20 (object 0x0000000712008b10, a java.lang.Object),
  which is held by "worker-1"

"worker-1":
  waiting to lock monitor 0x00007f9a1c004c80 (object 0x0000000712008b20, a java.lang.Object),
  which is held by "worker-2"

Java stack information for the threads listed above:
===================================================
"worker-2":
        at com.app.TransferService.transfer(TransferService.java:42)
        - waiting to lock <0x0000000712008b10> (a java.lang.Object)
        - locked <0x0000000712008b20> (a java.lang.Object)
"worker-1":
        at com.app.TransferService.transfer(TransferService.java:42)
        - waiting to lock <0x0000000712008b20> (a java.lang.Object)
        - locked <0x0000000712008b10> (a java.lang.Object)
```

Is `jstack` output mein cycle bilkul saaf hai: `"worker-1"` ne `<0x0000000712008b10>` lock kiya hua hai aur `<0x0000000712008b20>` ka wait kar raha hai, jabki `"worker-2"` ne `<0x0000000712008b20>` lock kiya hai aur `<0x0000000712008b10>` ka wait kar raha hai. Fix seedha hai: `TransferService.transfer` mein dono account locks ko `min(fromId, toId)` ke order mein acquire karo taaki circular wait kabhi ban hi na paaye.

## Common mistakes

- Deadlock aur livelock ko ek hi samajh lena. Deadlock mein threads `BLOCKED` state mein zero CPU ke saath ruke rehte hain; livelock mein threads lagatar state badalte rehte hain (jaise dono baar-baar lock chhod kar retry karein) par koi progress nahi hoti.
- Yeh sochna ki agar do threads do locks pakdein to deadlock har run mein zaroor hoga. Deadlock timing-dependent race hai: agar Thread A dono locks le kar chhod de isse pehle ki Thread B chal paaye, to us run mein deadlock nahi dikhega.
- Sirf ek lock use karne wale code mein deadlock dhoondhna. Single-lock contention slow performance ya starvation de sakta hai, lekin circular wait ke liye kam se kam do resources chahiye.
- `tryLock` mein bina jittered backoff ke turant retry karna, jo deadlock ko livelock mein badal sakta hai.

## Summary

- **Four Coffman conditions.** Deadlock ke liye Mutual Exclusion, Hold and Wait, No Preemption, aur Circular Wait chaaron ek saath zaroori hain.
- **Break one condition.** In chaaron mein se kisi ek condition ko tod dene se deadlock mathematically impossible ho jaata hai.
- **Lock ordering.** Sabse practical prevention hai ki har thread multiple locks ko hamesha ek fixed global order (jaise ascending ID) mein acquire kare.
- **Deadlock vs Livelock.** Deadlock mein threads permanently blocked rehte hain, jabki livelock mein threads active rehkar ek doosre ke liye yield karte rehte hain bina aage badhe.
- **Production debugging.** `jstack <pid>` (ya database wait-for graphs) se `waiting to lock` aur `locked` addresses dekh kar exact circular cycle pakda jaata hai.

## Practice

1. Ek banking app mein `transfer(fromAccount, toAccount, amount)` method `fromAccount` aur `toAccount` par lock leta hai. Agar Thread 1 `transfer(A, B, 500)` aur Thread 2 `transfer(B, A, 200)` ek saath chalayein, to deadlock kaise banega aur aap use kaise fix karoge?

:::answer
Thread 1 `A` ka lock le kar `B` ka wait karega, jabki Thread 2 `B` ka lock le kar `A` ka wait karega — yeh circular wait cycle bana dega. Ise fix karne ke liye dono locks ko account ID ke ascending order mein acquire karo: pehle `min(fromId, toId)` par lock lo aur phir `max(fromId, toId)` par.
:::

2. Aapki service respond nahi kar rahi hai aur `top` mein CPU usage `0%` dikh rahi hai. `jstack` chalane par do threads ek doosre ke monitors par `BLOCKED` dikhte hain. Kya yeh starvation hai ya deadlock?

:::answer
Yeh deadlock hai. Starvation mein threads `RUNNABLE` hote hain par scheduling priority ki wajah se CPU nahi paate; yahan dono threads ek doosre ke held locks ka wait karte hue permanently `BLOCKED` hain aur `jstack` explicitly circular wait cycle dikha raha hai.
:::

## Interview Q&A

:::qa
Deadlock hone ke liye chaar Coffman conditions kaun si hain?
---
Chaar conditions hain: Mutual Exclusion (ek resource ek waqt par sirf ek thread use kare), Hold and Wait (ek resource pakad kar doosre ka wait karna), No Preemption (resource zabardasti nahi cheena ja sakta), aur Circular Wait (threads ki closed chain jahan har thread agle ke resource ka wait kare).
:::

:::qa
Code mein deadlock rokne ka sabse practical tareeka kya hai?
---
Sabse practical tareeka global lock ordering hai, jo Circular Wait condition todta hai. Jab bhi kisi thread ko multiple locks chahiye hon, unhe hamesha ek fixed canonical order (jaise lock ID ya object hash/ID ke ascending order) mein acquire karo. Doosra option `tryLock` with timeout aur random backoff hai.
:::

:::qa
Deadlock, livelock, aur starvation mein kya difference hai?
---
Deadlock mein threads permanently blocked rehte hain aur CPU use nahi karte. Livelock mein threads blocked nahi hote balki lagatar state change ya retry karte rehte hain bina kisi forward progress ke. Starvation mein ek runnable thread ko high-priority threads ki wajah se lambe waqt tak CPU ya lock nahi milta.
:::

:::qa
Databases jaise PostgreSQL ya MySQL deadlocks ko kaise handle karte hain?
---
Databases lock ordering force karne ke bajaye wait-for graph par deadlock detection chalate hain. Jab engine ko transactions ke beech circular wait cycle milta hai, to woh ek victim transaction ko choose karke abort aur rollback kar deta hai aur error return karta hai, jisse baaki transactions aage badh paate hain.
:::
