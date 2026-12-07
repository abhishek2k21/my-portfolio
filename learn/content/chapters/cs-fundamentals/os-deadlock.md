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

### 1.1 A aur B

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

Cycle do se badi ho sakti hai. A, B, C ek ring. Do ka example chhota hai isliye print mein wahi hai. Teen ka idea same hai: har koi agla chahta hai aur apna nahi chhodta. Detection graph mein nodes threads hain aur edge wait hai. Cycle ho to deadlock. Hamne graph code nahi likha. Do nodes kaafi hain. Bolo: cycle hi definition ka dil hai.

Livelock alag hai. Dono chalte rehte hain, wait nahi, par kaam nahi hota, jaise dono side step lete rahein. Starvation alag hai, ek ko kabhi resource nahi milta jabki doosre chalte hain. Deadlock mein koi nahi chalta. Teen naam alag rakho. Hamara trace deadlock ka hai, livelock ka loop nahi, starvation ka priority nahi.

## 2. Chaar conditions

### 2.1 Sab true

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

Prevention ek condition hataata hai. Lock ordering circular wait hatata hai. Saare locks ek saath lena hold and wait kam karta hai, par aap zyada locks der tak rokte ho. Try lock timeout no preemption jaisa nahi, woh wait chhodna hai. Mutual exclusion tab hatao jab resource share ho sake, jaise read-only file. Lock ko share nahi kar sakte agar likhai hai. Sabse practical ordering hai. Baaki ke costs bolo.

Detection alag hai prevention se. Chalne do, graph mein cycle dhundo, phir ek ko abort karo. Database kabhi yeh karti hai. OS har lock par yeh nahi karti, mehnga hai. Hamne detector nahi likha. Bolo: ordering pehle, detection jab aap abort seh sako. Abort ka matlab us thread ka kaam hataana aur shayad dobara. Side effect, jaise email, abort se nahi mit'ti.

## 3. Banker ka naam

### 3.1 Pehle se max

Banker's algorithm avoidance hai. Har thread apna maximum pehle batata hai. OS tabhi lock deti hai jab koi safe sequence bache, jismein sab apna max lekar khatam ho sakein. Unsafe ka matlab abhi deadlock nahi, par aage ho sakta hai. Yeh ordering se mehnga hai aur maximum sach hona chahiye. Galat max, galat safe. Hamne numbers nahi chalaye. Naam aur farq kaafi hai. Interview mein matrix mat banao jab tak poochha na jaaye.

Avoidance, prevention, aur detection teen alag hain. Prevention condition todta hai, jaise order. Avoidance state ko unsafe hone se rokta hai, banker. Detection cycle dhundhta hai baad mein. Hamara code prevention ka trace hai, strings se, aur conditions ka AND. Banker ka loop nahi. Teen naam ek sentence mein mat gholna.

### 3.2 Database bhi

Do transactions ek doosri ki row ka wait karen to wahi deadlock hai. Database cycle dekh kar ek ko rollback karti hai. Application ko retry karna chahiye. Retry idempotent ho, delivery chapter wala pay-9. Yahan SQL nahi chala. Idea yahi hai ki OS ka lock aur DB ka row lock same cycle hai. Alag syntax, same wait.

Timeout bhi ek practical tool hai. Bahut der wait, chhod do, retry. Yeh detection nahi, kyunki cycle prove nahi hui. Ho sakta hai doosra thread slow ho, deadlock na ho. Phir bhi timeout system ko zinda rakhta hai. Cost galat retry hai. Idempotent ho to cost kam. Hamne timeout code nahi likha. Trace return karta hai turant.

## 4. Hang mat chalao

### 4.1 Test zinda rahe

Lesson program ko terminate hona chahiye. Deadlock ka demo jo atak jaaye, woh demo nahi, bug hai. Isliye strings. Aap figure dekh rahe ho. Jab aap khud synchronized likho, order same rakho aur ek test mein timeout mat lagane ki zarurat na pade. Agar test kabhi kabhi atke, order toot raha hai. Flaky hang ko race mat kehna. Use deadlock ki smell kehna.

Nested locks kam rakho. Ek lock kaafi ho to doosra mat lo. Do chahiye to ek order likho file ke upar comment mein. Hamare trace mein order ulta hai jaan bujh kar, taaki cycle dikhe. Sahi code mein ulta mat chhodo. Comment mein sahi order likho. Yahi review ka kaam hai.

### 4.2 Agla network hai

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
- **5. Edge.** Asli synchronized is order par atak jaata.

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

