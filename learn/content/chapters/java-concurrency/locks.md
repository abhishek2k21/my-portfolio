---
title: "Locks"
slug: locks
section: java-concurrency
description: "ReentrantLock lock aur unlock maangta hai. finally unlock bhoolne se bachata hai. Same thread har lock ka unlock karti hai."
tags: ["reentrant-lock", "unlock", "hold-count"]
code: java
template: concept
---

## Why it matters

`synchronized` block khatam hote hi monitor chhod deta hai, exception pe bhi. `ReentrantLock` khud nahi chhodta. Aap `lock` call karte ho, aur `unlock` likhna padta hai, warna agli har thread usi lock pe ruk jati hai. Interviewer `finally`, hold count, aur fair flag poochta hai. Asli job mein ek method doosre method ko call karti hai jo wahi lock leti hai, aur ek bhoola hua `unlock` poori queue ko rok deta hai.

## Definition

`ReentrantLock` ek lock hai jo aap `lock` se lete ho aur `unlock` se chhodte ho. English mein ise explicit lock kehte hain. Wahi thread use dubara le sakti hai. Har `lock` hold count badhata hai, aur har `unlock` use ghatata hai. Count zero pe lock free hota hai. Doosri thread tab tak `lock()` pe ruki rehti hai. Chhota example: do baar `lock`, ek baar `unlock`, count `2` se `1` pe aata hai. Ek `unlock` use zero nahi karta.

## How it works

### lock, try, finally, unlock

Aam shape yeh hai. `lock.lock()` call karo. `try` mein shared field badlo. `finally` mein `unlock`. `finally` isliye hai kyunki body throw kare to bhi `unlock` chale. Bina `finally` ke exception lock ko pakda chhod jati hai. Agli `lock()` return hi nahi karti. Yeh chapter woh hang nahi chalata. `LockAdds` dono threads ko `finally` deta hai, dono ko `join` karta hai, phir `100` aur `isLocked()` ka `false` print karta hai. `false` ka matlab kisi thread ke paas hold nahi hai.

`unlock` us thread se aana chahiye jo lock hold karti ho. Begani thread ka `unlock` `IllegalMonitorStateException` deta hai. Count jitni baar `lock` hua, utni baar `unlock` chahiye. Ek kam `unlock` count `1` pe chhod deta hai. Lock free nahi hota.

Unlock agle `lock` se pehle happen-before hota hai, usi lock pe. Pehli thread ki likhai doosri thread ko `lock()` return ke baad dikhti hai. Yeh wahi order hai jo monitor deta tha. `+=` poora `try` ke andar hai, taaki read aur write ek hi hold mein hon.

### Hold count aur reentrancy

`getHoldCount()` current thread ke holds ginta hai. Doosri thread ka count nahi batata. `HoldCount` main pe do baar `lock` karta hai. Pehli print `2` hai. Ek `unlock` ke baad `1` hai. Doosra `unlock` `0` chhodta hai. Doosra thread is file mein hai hi nahi, isliye koi wait nahi hai. Same thread do baar isliye le sakti hai taaki ek method, jo lock hold karti ho, doosre method ko call kar sake jo wahi `ReentrantLock` pe `lock` kare. Bina reentrancy ke woh call apne hi lock pe atak jati. Bahar wala method jitni baar lock le, utni baar unlock kare, andar wale unlock ke alawa.

`isLocked()` kisi bhi thread ka hold batata hai. `isHeldByCurrentThread()` sirf caller ka. Sample khatam hone pe `isLocked()` false hai, kyunki dono `finally` chal chuke hain.

### Fair, tryLock, aur Condition

`new ReentrantLock()` unfair lock banata hai. Unfair ka matlab hai koi thread line mein khadi thread se pehle lock le sakti hai, jab lock chhoote hi woh mauke pe ho. Constructor ko `true` do to fair lock banta hai. Fair lock sabse purane waiter ko pehle deta hai, aur us hisaab se slow pad sakta hai. Yeh files default rakhti hain. Fairness yahan print nahi badalti, kyunki dono adds ka total order pe depend nahi karta.

`lock()` intezaar ke dauran interrupt nahi maanta. `lockInterruptibly()` interrupt pe `InterruptedException` deta hai. `tryLock()` wait karta hi nahi. true aaye to lock mil gaya. false aaye to koi aur hold karta hai, aur aap doosra kaam kar sakte ho. Do threads ke beech `tryLock` ka false clock pe tik sakta hai. Yeh chapter woh race print nahi karta.

`newCondition()` ek `Condition` deta hai. `await` `wait` ki tarah lock chhod kar sota hai. `signal` `notify` ki tarah jagata hai. Flag aur `while` yahan bhi chahiye. Yeh samples `Condition` nahi chalate. Unka output `lock` aur `unlock` se nikalta hai, kisi signal ke intezaar se nahi.

| | synchronized | ReentrantLock |
| --- | --- | --- |
| Kya hai | Block ka monitor, ant pe chhoot-ta hai | `lock` aur `unlock` wala lock |
| Syntax | `synchronized (obj) { }` | `lock.lock()` aur `finally` mein `unlock` |
| Kab use karo | Poora critical section ek block ho | `tryLock`, fair flag, ya kai conditions |
| Speed ya memory | JVM ka monitor | Ek lock object, hold count |
| Common pitfall | Do alag objects ko ek lock samajhna | `finally` bhoolna, count ek pe reh jana |

Kaun sa chunoon? Block hamesha chhoot-na chahiye to `synchronized`. `tryLock` ya alag conditions chahiye to `ReentrantLock`, aur har `lock` ka `unlock` `finally` mein.

## Example

Do threads ek `ReentrantLock` ke neeche `50` jodti hain. `unlock` `finally` mein hai. Dono lines guess karo.

```java LockAdds.java run
import java.util.concurrent.locks.ReentrantLock;
public class LockAdds {
    static final ReentrantLock lock = new ReentrantLock();
    static int score = 0;
    public static void main(String[] args) throws Exception {
        // both adds unlock in finally, and the print is after both joins
        Thread a = new Thread(() -> add(50));
        Thread b = new Thread(() -> add(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(score);
        System.out.println(lock.isLocked());
    }
    static void add(int n) {
        lock.lock();
        try {
            score += n;
        } finally {
            lock.unlock();
        }
    }
}
```

**Expected output**

```output
100
false
```

Jo thread pehle `lock()` se bahar aati hai woh `50` jodti hai. `finally` lock chhodta hai. Doosri thread `50` padh kar `100` likhti hai. Dono `join` print se pehle hain. `isLocked()` `false` hai, kyunki hold count zero hai. Total is baat pe nahi tikta ki kaun pehle lock leti hai.

Wahi thread do baar lock karti hai. Teen numbers guess karo.

```java HoldCount.java run
import java.util.concurrent.locks.ReentrantLock;
public class HoldCount {
    public static void main(String[] args) {
        // two locks on one thread need two unlocks before the count is 0
        ReentrantLock lock = new ReentrantLock();
        lock.lock();
        lock.lock();
        System.out.println(lock.getHoldCount());
        lock.unlock();
        System.out.println(lock.getHoldCount());
        lock.unlock();
        System.out.println(lock.getHoldCount());
    }
}
```

**Expected output**

```output
2
1
0
```

Pehli `lock` count `1` karti hai. Doosri use `2` karti hai. Pehla `unlock` `1` chhodta hai, isliye yahi thread lock ab bhi hold karti hai. Doosra `unlock` `0` karta hai. Ek `unlock` do holds clear nahi karta. Doosra `unlock` hata do to agli `lock()` wali thread wait karegi. Woh hang is file mein nahi hai.

Khud try karo. `HoldCount` mein doosra `unlock` hata do. Aakhri `getHoldCount()` kya hai, aur kya lock free hai?

:::answer
Aakhri count `1` hai. Ek `unlock` do holds mein se ek hatata hai. Lock free tab hota hai jab count `0` ho. Agli thread jo `lock()` kare wait karegi. Sample doosra `unlock` isliye rakhta hai, aur woh wait yahan chalta nahi.
:::

## Common mistakes

- `unlock` ko `finally` ke bahar chhodna. Exception ke baad lock pakda reh jata hai.
- Do baar `lock` karke ek baar `unlock` karna. Count `1` pe rehta hai.
- Doosri thread se `unlock` call karna. Woh `IllegalMonitorStateException` deta hai.
- `tryLock` ke false ko har run pe same maan lena. Woh is baat pe tikta hai ki lock us pal free tha ya nahi.
- `getHoldCount` ko doosri thread ka count samajhna. Woh current thread ka number hai.

## Summary

- **Explicit unlock.** `ReentrantLock` block ke ant pe nahi chhoot-ta. `unlock` `finally` mein likho.
- **Hold count.** Same thread har `lock` pe count badhati hai, aur utni hi baar `unlock` chahiye.
- **Happens-before.** `unlock` agle `lock` se pehle hota hai, isliye `LockAdds` `100` print karta hai.
- **Free at the end.** Dono `join` ke baad `isLocked()` `false` hai.
- **Fair aur tryLock.** Default unfair hai. `tryLock` wait nahi karta, aur uska false yahan print nahi hota.

Agla chapter Atomics hai. Wahan ek add ek step mein hota hai, aur `volatile` us step ko atomic nahi banata.

## Practice

1. `LockAdds` do lines kya hain, aur `false` ka matlab kya hai?

:::answer
Pehli line `100` hai. Dono threads `50` jodti hain, ek hi lock pe, aur `main` dono `join` ke baad print karta hai. Doosri line `false` hai. `isLocked()` tab false hota hai jab kisi thread ka hold count zero ho. Dono `finally` blocks `unlock` kar chuke hote hain.
:::

2. `HoldCount` `2`, phir `1`, phir `0` kyun print karta hai?

:::answer
Do `lock` calls current thread ka count `2` kar deti hain. Pehla `unlock` use `1` karta hai, isliye lock ab bhi usi thread ke paas hai. Doosra `unlock` use `0` karta hai. Ek `unlock` do holds ek saath nahi hataata.
:::

## Interview Q&A

:::qa
ReentrantLock synchronized se alag kaise hai?
---
`synchronized` block ke ant pe monitor chhod deta hai, exception pe bhi. `ReentrantLock` tab chhoot-ta hai jab aap `unlock` call karo. Aam shape `lock`, `try`, aur `finally` mein `unlock` hai. Bina `finally` ke exception lock ko pakda chhodti hai, aur agli thread wait karti rehti hai.
:::

:::qa
Hold count kya kehta hai?
---
`getHoldCount()` current thread ki `lock` calls ginta hai jo abhi `unlock` nahi hui. Do baar `lock` count `2` karta hai. Ek `unlock` use `1` chhodta hai. Lock free tab hota hai jab count `0` ho. Doosri thread ka count is method mein nahi aata.
:::

:::qa
Same thread do baar lock kyun le sakti hai?
---
Ek method lock hold karke doosre method ko call kar sakti hai jo wahi lock leti hai. Bina reentrancy ke woh call apne hi wait pe atak jati. Har `lock` ka ek `unlock` chahiye. Bahar wala unlock andar wale unlock ke baad aata hai, jab nested call return ho chuki ho.
:::

:::qa
Fair lock aur tryLock kya karte hain?
---
Default lock unfair hai, isliye koi thread purane waiter se pehle lock le sakti hai. `new ReentrantLock(true)` sabse lambe waiter ko pehle deta hai. `tryLock` wait nahi karta. true ka matlab lock mil gaya. false ka matlab abhi koi aur hold karta hai. Yeh samples fairness aur `tryLock` print nahi karte, kyunki total unpe tikta nahi.
:::
