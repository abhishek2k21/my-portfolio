---
title: Deadlock
slug: os-deadlock
section: cs-fundamentals
description: "Do threads do locks ulta pakadte hain. Chaar conditions ek saath hon to deadlock possible hai. Program atakta nahi."
tags: [deadlock, locks, coffman, os]
---

## Introduction

Deadlock tab hota hai jab do ya zyada threads ek doosre ka resource wait karte hain aur koi aage nahi badhta. Resource yahan lock hai, ek shared cheez jispar ek waqt par ek owner. Uber ka matching engine yeh file nahi hai. Program sirf lines print karta hai. Woh synchronized block mein atakta nahi, kyunki asal locks nahi liye gaye. Trace samajhne ke liye hai, hang dikhane ke liye nahi.

Pehla program A ko lock 1 deta hai, B ko lock 2, phir A lock 2 ka wait, B lock 1 ka wait. Aakhri line kehti hai each waits for the lock the other holds. Doosra program chaar conditions true karta hai: mutual exclusion, hold and wait, no preemption, circular wait. Charon true hon to deadlock possible=true. Ek bhi false ho to yeh combination possible nahi. Prevention ek condition todna hai.

## 1. Ulta order

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Ulta order
subtitle: Jaise Uber lock 1 aur lock 2 ko ulta pakad kar dikhaye
nodes: Hold | Wait | Stop
captions: owns | needs | cycle
pill: ok | focus
step: 1. Hold | Hold A ke paas lock 1 hai aur B ke paas lock 2. | focus: 0
step: 2. Wait | Wait A lock 2 chahta hai aur B lock 1. | focus: 1
step: 3. Stop | Stop cycle hai, koi chhodta nahi. | focus: 2
:::

### 1.1 A aur B

:::steps
title: A aur B
subtitle: Jaise Uber aur A aur B
nodes: Hold | Wait | Stop
captions: owns | needs | cycle
pill: ok | focus
step: 1. Hold | Hold A ke paas lock 1 hai aur B ke paas lock 2. | focus: 0
step: 2. Wait | Wait A lock 2 chahta hai aur B lock 1. | focus: 1
step: 3. Stop | Stop cycle hai, koi chhodta nahi. | focus: 2
:::

DeadlockTraceDemo paanch lines print karke return karta hai. Pehli do holds hain. Agla do waits hain. Aakhri line cycle ka naam hai. Agar yeh asli synchronized hota, A lock 1 pakad kar lock 2 ka wait karta, B lock 2 pakad kar lock 1 ka wait, process kabhi return nahi karta. Test timeout par fail. Isliye humne locks ko strings se replace kiya. Aap cycle padh sakte ho. Aap hang nahi dekhte. Yeh jaan bujh kar hai.

Order same rakhne se cycle tut'ti hai. Dono pehle lock 1, phir lock 2. Jo pehle lock 1 le, woh lock 2 bhi le lega, doosra lock 1 par wait karega, pehla chhod dega, doosra aage badhega. Circular wait nahi banti. Yeh lock ordering hai, sabse sasta prevention. Har lock ka ek global order likho aur usi order mein lo. Interview mein pehle yeh bolo, phir conditions.

A lock 1 rakhta hai, B lock 2. Phir dono ek doosre ka wait karte hain. Program return karta hai.

```java DeadlockTraceDemo.java run
public class DeadlockTraceDemo {
    public static void main(String[] args) {
        // Opposite lock order. This trace prints the wait and does not hang.
        System.out.println("thread A holds lock 1");
        System.out.println("thread B holds lock 2");
        System.out.println("thread A waits for lock 2");
        System.out.println("thread B waits for lock 1");
        System.out.println("deadlock: each waits for the lock the other holds");
    }
}
```

**Expected output**

```output
thread A holds lock 1
thread B holds lock 2
thread A waits for lock 2
thread B waits for lock 1
deadlock: each waits for the lock the other holds
```

### 1.2 Teen threads bhi

:::steps
title: Teen threads bhi
subtitle: Jaise Uber aur Teen threads bhi
nodes: A | B | C
captions: 1 | 2 | 3
pill: ok | focus
step: 1. A | A lock 1 rakh kar 2 chahe. | focus: 0
step: 2. B | B lock 2 rakh kar 3 chahe. | focus: 1
step: 3. C | C lock 3 rakh kar 1 chahe. | focus: 2
:::

Cycle do se badi ho sakti hai. A, B, C ek ring. Do ka example chhota hai isliye print mein wahi hai. Teen ka idea same hai: har koi agla chahta hai aur apna nahi chhodta. Detection graph mein nodes threads hain aur edge wait hai. Cycle ho to deadlock. Hamne graph code nahi likha. Do nodes kaafi hain. Bolo: cycle hi definition ka dil hai.

Livelock alag hai. Dono chalte rehte hain, wait nahi, par kaam nahi hota, jaise dono side step lete rahein. Starvation alag hai, ek ko kabhi resource nahi milta jabki doosre chalte hain. Deadlock mein koi nahi chalta. Teen naam alag rakho. Hamara trace deadlock ka hai, livelock ka loop nahi, starvation ka priority nahi.

## 2. Chaar conditions

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Chaar conditions
subtitle: Jaise Uber Coffman ki list ko true karke dikhaye
nodes: ME | HW | NP
captions: one owner | keep and ask | no steal
pill: ok | focus
step: 1. ME | ME mutual exclusion hai, ek owner. | focus: 0
step: 2. HW | HW hold and wait hai, rakhte hue aur maango. | focus: 1
step: 3. NP | NP no preemption hai, lock chheena nahi jaata. | focus: 2
:::

### 2.1 Sab true

:::steps
title: Sab true
subtitle: Jaise Uber aur Sab true
nodes: ME | HW | NP
captions: one owner | keep and ask | no steal
pill: ok | focus
step: 1. ME | ME mutual exclusion hai, ek owner. | focus: 0
step: 2. HW | HW hold and wait hai, rakhte hue aur maango. | focus: 1
step: 3. NP | NP no preemption hai, lock chheena nahi jaata. | focus: 2
:::

Coffman ki chaar conditions deadlock ke liye zaroori maani jaati hain. Mutual exclusion: resource ek waqt par ek thread. Hold and wait: ek lock rakhte hue doosra maango. No preemption: OS lock chheen kar doosre ko na de. Circular wait: cycle. CoffmanCheckDemo chaaron ko true karta hai aur deadlock possible=true print karta hai. Yeh AND hai. Ek false, poora false. Program boolean multiply karta hai, koi scheduler nahi.

Necessary ka matlab hai bina inke yeh deadlock nahi. Sufficient har system mein automatic nahi, kyunki timing bhi chahiye. Conditions true hon aur phir bhi race na bane, agar dono kabhi saath na pahunchen. Bolo: possible, pakka nahi. Hamara print possible kehta hai, happened nahi. Pehla program happened ka trace hai strings par. Dono ko ek event mat bolo.

Chaaron conditions true hain, isliye deadlock possible true hai. Ek false poora false kar deta.

```java CoffmanCheckDemo.java run
public class CoffmanCheckDemo {
    public static void main(String[] args) {
        // Four conditions together mean deadlock can occur. One false condition blocks it.
        boolean mutual = true;
        boolean holdAndWait = true;
        boolean noPreempt = true;
        boolean circular = true;
        System.out.println("mutual exclusion=" + mutual);
        System.out.println("hold and wait=" + holdAndWait);
        System.out.println("no preemption=" + noPreempt);
        System.out.println("circular wait=" + circular);
        boolean possible = mutual && holdAndWait && noPreempt && circular;
        System.out.println("deadlock possible=" + possible);
    }
}
```

**Expected output**

```output
mutual exclusion=true
hold and wait=true
no preemption=true
circular wait=true
deadlock possible=true
```

### 2.2 Ek tod do

:::steps
title: Ek tod do
subtitle: Jaise Uber aur Ek tod do
nodes: Order | All | Try
captions: cycle | no hold | timeout
pill: ok | focus
step: 1. Order | Order cycle todta hai, lock 1 hamesha pehle. | focus: 0
step: 2. All | All resources ek saath maango, hold and wait kam. | focus: 1
step: 3. Try | Try timeout se wait chhod do. | focus: 2
:::

Prevention ek condition hataata hai. Lock ordering circular wait hatata hai. Saare locks ek saath lena hold and wait kam karta hai, par aap zyada locks der tak rokte ho. Try lock timeout no preemption jaisa nahi, woh wait chhodna hai. Mutual exclusion tab hatao jab resource share ho sake, jaise read-only file. Lock ko share nahi kar sakte agar likhai hai. Sabse practical ordering hai. Baaki ke costs bolo.

Detection alag hai prevention se. Chalne do, graph mein cycle dhundo, phir ek ko abort karo. Database kabhi yeh karti hai. OS har lock par yeh nahi karti, mehnga hai. Hamne detector nahi likha. Bolo: ordering pehle, detection jab aap abort seh sako. Abort ka matlab us thread ka kaam hataana aur shayad dobara. Side effect, jaise email, abort se nahi mit'ti.

## 3. Banker ka naam

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Banker ka naam
subtitle: Jaise Uber avoidance ko ordering se alag rakh kar dikhaye
nodes: Max | Need | Safe
captions: claim | left | path
pill: ok | focus
step: 1. Max | Max har thread batata hai kitna maang sakta hai. | focus: 0
step: 2. Need | Need max minus jo abhi hai. | focus: 1
step: 3. Safe | Safe ek aisa order hai jismein sab khatam ho sakein. | focus: 2
:::

### 3.1 Pehle se max

:::steps
title: Pehle se max
subtitle: Jaise Uber aur Pehle se max
nodes: Max | Need | Safe
captions: claim | left | path
pill: ok | focus
step: 1. Max | Max har thread batata hai kitna maang sakta hai. | focus: 0
step: 2. Need | Need max minus jo abhi hai. | focus: 1
step: 3. Safe | Safe ek aisa order hai jismein sab khatam ho sakein. | focus: 2
:::

Banker's algorithm avoidance hai. Har thread apna maximum pehle batata hai. OS tabhi lock deti hai jab koi safe sequence bache, jismein sab apna max lekar khatam ho sakein. Unsafe ka matlab abhi deadlock nahi, par aage ho sakta hai. Yeh ordering se mehnga hai aur maximum sach hona chahiye. Galat max, galat safe. Hamne numbers nahi chalaye. Naam aur farq kaafi hai. Interview mein matrix mat banao jab tak poochha na jaaye.

Avoidance, prevention, aur detection teen alag hain. Prevention condition todta hai, jaise order. Avoidance state ko unsafe hone se rokta hai, banker. Detection cycle dhundhta hai baad mein. Hamara code prevention ka trace hai, strings se, aur conditions ka AND. Banker ka loop nahi. Teen naam ek sentence mein mat gholna.

### 3.2 Database bhi

:::steps
title: Database bhi
subtitle: Jaise Uber aur Database bhi
nodes: Row | Order | Abort
captions: locks | same | victim
pill: ok | focus
step: 1. Row | Row locks bhi cycle bana sakte hain. | focus: 0
step: 2. Order | Order tables ko ek sequence mein lock karo. | focus: 1
step: 3. Abort | Abort database kabhi ek transaction ko victim banati hai. | focus: 2
:::

Do transactions ek doosri ki row ka wait karen to wahi deadlock hai. Database cycle dekh kar ek ko rollback karti hai. Application ko retry karna chahiye. Retry idempotent ho, delivery chapter wala pay-9. Yahan SQL nahi chala. Idea yahi hai ki OS ka lock aur DB ka row lock same cycle hai. Alag syntax, same wait.

Timeout bhi ek practical tool hai. Bahut der wait, chhod do, retry. Yeh detection nahi, kyunki cycle prove nahi hui. Ho sakta hai doosra thread slow ho, deadlock na ho. Phir bhi timeout system ko zinda rakhta hai. Cost galat retry hai. Idempotent ho to cost kam. Hamne timeout code nahi likha. Trace return karta hai turant.

## 4. Hang mat chalao

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Hang mat chalao
subtitle: Jaise Uber strings se cycle dikha kar dikhaye
nodes: Print | Return | Real
captions: five lines | exit | would stick
pill: ok | focus
step: 1. Print | Print paanch lines cycle dikhati hain. | focus: 0
step: 2. Return | Return process khatam hota hai. | focus: 1
step: 3. Real | Real locks hote to yeh return nahi hota. | focus: 2
:::

### 4.1 Test zinda rahe

:::steps
title: Test zinda rahe
subtitle: Jaise Uber aur Test zinda rahe
nodes: Print | Return | Real
captions: five lines | exit | would stick
pill: ok | focus
step: 1. Print | Print paanch lines cycle dikhati hain. | focus: 0
step: 2. Return | Return process khatam hota hai. | focus: 1
step: 3. Real | Real locks hote to yeh return nahi hota. | focus: 2
:::

Lesson program ko terminate hona chahiye. Deadlock ka demo jo atak jaaye, woh demo nahi, bug hai. Isliye strings. Aap figure dekh rahe ho. Jab aap khud synchronized likho, order same rakho aur ek test mein timeout mat lagane ki zarurat na pade. Agar test kabhi kabhi atke, order toot raha hai. Flaky hang ko race mat kehna. Use deadlock ki smell kehna.

Nested locks kam rakho. Ek lock kaafi ho to doosra mat lo. Do chahiye to ek order likho file ke upar comment mein. Hamare trace mein order ulta hai jaan bujh kar, taaki cycle dikhe. Sahi code mein ulta mat chhodo. Comment mein sahi order likho. Yahi review ka kaam hai.

### 4.2 Agla network hai

:::steps
title: Agla network hai
subtitle: Jaise Uber aur Agla network hai
nodes: Locks | Layers | Go
captions: done | osi | packets
pill: ok | focus
step: 1. Locks | Locks yahan cycle aur chaar conditions hain. | focus: 0
step: 2. Layers | Layers agle chapter mein packet ki yatra hai. | focus: 1
step: 3. Go | Go OS se network par, bina hang ke. | focus: 2
:::

Deadlock chapter ka hisaab: A lock 1, B lock 2, cross wait, program return. Chaaron conditions true, possible true. Ordering cycle todti hai. Banker avoidance hai, code nahi. Detection abort hai, code nahi. Agla chapter OSI aur TCP/IP hai, packet layers. Uber jaisa system locks rakh sakta hai. Hum unka lock tree nahi likh rahe.

Interview mein pehle cycle ki do lines, phir ek condition ka naam jo aap todoge, aksar circular wait by ordering. Phir yeh ki demo atka nahi. Teen kadam. Possible aur happened alag rakho, kyunki strings par cycle dikhi aur asli lock nahi liya gaya. Test ko hamesha return karna chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A holds lock 1 and waits for lock 2. B holds lock 2 and waits for lock 1. | A lock 1 rakhta hai aur lock 2 ka wait karta hai. B ulta karta hai.
line: All four Coffman conditions together make deadlock possible, not certain. | Coffman ki chaar conditions ek saath deadlock possible banati hain, pakka nahi.
line: I take locks in one global order so the cycle cannot form. | Main locks ek global order mein leta hoon taaki cycle na bane.
line: The banker is avoidance. Ordering is prevention. Detection aborts later. | Banker avoidance hai. Ordering prevention hai. Detection baad mein abort karti hai.
line: Livelock keeps moving. Deadlock does not move. | Livelock chalta rehta hai. Deadlock nahi chalta.
line: This trace uses strings. It does not take real locks. | Yeh trace strings use karta hai. Yeh asli locks nahi leta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Ulta order.** DeadlockTraceDemo paanch lines print karke return karta hai. Pehli do holds hain. Agla do waits hain. Aakhri line cycle ka naam hai. Agar yeh asli synchronized hota, A lock 1 pakad kar lock 2 ka wait karta, B lock 2 pakad kar lock 1 ka wait, process kabhi return nahi karta. Test timeout par fail. Isliye humne locks ko strings se replace kiya. Aap cycle padh sakte ho. Aap hang nahi dekhte. Yeh jaan bujh kar hai.
- **2. Chaar conditions.** Coffman ki chaar conditions deadlock ke liye zaroori maani jaati hain. Mutual exclusion: resource ek waqt par ek thread. Hold and wait: ek lock rakhte hue doosra maango. No preemption: OS lock chheen kar doosre ko na de. Circular wait: cycle. CoffmanCheckDemo chaaron ko true karta hai aur deadlock possible=true print karta hai. Yeh AND hai. Ek false, poora false. Program boolean multiply karta hai, koi scheduler nahi.
- **3. Banker ka naam.** Banker's algorithm avoidance hai. Har thread apna maximum pehle batata hai. OS tabhi lock deti hai jab koi safe sequence bache, jismein sab apna max lekar khatam ho sakein. Unsafe ka matlab abhi deadlock nahi, par aage ho sakta hai. Yeh ordering se mehnga hai aur maximum sach hona chahiye. Galat max, galat safe. Hamne numbers nahi chalaye. Naam aur farq kaafi hai. Interview mein matrix mat banao jab tak poochha na jaaye.
- **4. Hang mat chalao.** Lesson program ko terminate hona chahiye. Deadlock ka demo jo atak jaaye, woh demo nahi, bug hai. Isliye strings. Aap figure dekh rahe ho. Jab aap khud synchronized likho, order same rakho aur ek test mein timeout mat lagane ki zarurat na pade. Agar test kabhi kabhi atke, order toot raha hai. Flaky hang ko race mat kehna. Use deadlock ki smell kehna.

## Practice Questions

1. Trace ki aakhri line kya kehti hai?

:::answer
**Jawab:** each waits for the lock the other holds.

1. A lock 1 hold karta hai.
2. B lock 2 hold karta hai.
3. Program return karta hai.

**Edges:** Asli synchronized is order par atak jaata.
:::

2. Chaar conditions ka AND kya deta hai?

:::answer
**Jawab:** deadlock possible=true jab sab true hon.

1. Ek false poora false.
2. Possible pakka happened nahi.
3. Timing bhi chahiye.

**Edges:** Program scheduler nahi chalaata.
:::

3. Lock ordering kaun si condition todti hai?

:::answer
**Jawab:** Circular wait. Dono pehle lock 1, phir lock 2.

1. Ye sasta prevention hai.
2. Hold and wait ek saath lene se kam hota hai.
3. Usme aap zyada der lock rokte ho.

**Edges:** Mutual exclusion likhai par nahi hata sakte.
:::

4. Livelock deadlock se alag kaise hai?

:::answer
**Jawab:** Livelock mein dono chalte hain, kaam nahi. Deadlock mein koi nahi chalta.

1. Starvation mein ek ko kabhi nahi milta.
2. Trace deadlock ka hai.
3. Teen naam alag rakho.

**Edges:** Side step wala example livelock hai.
:::

5. Banker ordering se alag kaise hai?

:::answer
**Jawab:** Banker max pehle maangta hai aur safe sequence dekhta hai. Ordering sirf sequence of locks hai.

1. Unsafe abhi deadlock nahi.
2. Galat max galat safe.
3. Matrix yahan nahi chali.

**Edges:** Detection abort karti hai, banker nahi.
:::

6. Timeout detection kyun nahi hai?

:::answer
**Jawab:** Cycle prove nahi hui. Doosra slow ho sakta hai. Phir bhi system zinda rehta hai.

1. Retry idempotent hona chahiye.
2. Code mein timeout nahi hai.
3. Trace turant return karta hai.

**Edges:** Email abort se nahi mit'ti.
:::

## Assignment

Paanch lines print karo: A holds lock 1, B holds lock 2, A waits for 2, B waits for 1, aur cycle ki ek line. Phir chaar booleans true karke deadlock possible true print karo. synchronized se asal lock mat lena. Comment mein sahi order likho, lock 1 phir lock 2, jo is trace ka ulta hai.

## Q&A

:::qa
Deadlock ki cycle is trace mein kya hai?
---
A lock 1 rakhta hai aur lock 2 chahta hai. B lock 2 rakhta hai aur lock 1 chahta hai. Koi chhodta nahi. Program strings print karke return karta hai, asal lock nahi leta.

Asli synchronized is order par hang karta. Test timeout par fail hota. Isliye demo strings hai. Aap cycle padhte ho, process atakta nahi.
:::

:::qa
Coffman ki chaar conditions kya hain?
---
Mutual exclusion, ek owner. Hold and wait, ek rakhte hue doosra maango. No preemption, lock chheena nahi jaata. Circular wait, cycle. Charon ka AND possible banata hai.

Ek false poora false. Possible ka matlab hamesha hoga nahi. Timing bhi chahiye. Print possible kehta hai, pehla program strings par cycle dikhata hai. Dono ek event nahi.
:::

:::qa
Sabse sasta prevention kya hai?
---
Lock ordering. Har lock ka ek global order, dono threads wahi order. Yeh circular wait todta hai. Dono pehle 1 phir 2.

Saare locks ek saath lena hold and wait kam karta hai par der tak zyada lock rokta hai. Try timeout wait chhodta hai, cycle prove nahi karta. Ordering practical hai.
:::

:::qa
Banker kya karta hai?
---
Har thread ka maximum pehle sunta hai aur lock tabhi deta hai jab safe sequence bache. Unsafe abhi deadlock nahi, aage ka risk hai. Galat max galat faisla hai.

Yeh avoidance hai, ordering nahi, detection nahi. Hamne matrix nahi chalayi. Naam aur farq kaafi hain jab tak poochha na jaaye.
:::

:::qa
Livelock aur starvation alag kyun hain?
---
Livelock mein dono chalte hain aur kaam nahi hota. Starvation mein ek ko kabhi resource nahi milta, doosre chalte hain. Deadlock mein cycle par koi nahi chalta.

Trace deadlock dikhata hai. Livelock ka side step aur starvation ka priority yahan code nahi. Teen naam alag bolo.
:::

:::qa
Database deadlock OS lock se kaise milta hai?
---
Do transactions ek doosri ki row ka wait karen to wahi cycle hai. Database ek ko rollback karti hai. Application retry kare, idempotent id ke saath.

Timeout cycle prove nahi karta. Slow bhi timeout ho sakta hai. Email abort se nahi mit'ti. Yahan SQL nahi chala. Idea same wait hai.
:::

