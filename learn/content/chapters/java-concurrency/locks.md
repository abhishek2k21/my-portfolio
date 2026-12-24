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

`synchronized` block khatam hote hi monitor apne aap chhod deta hai, chahe andar exception hi kyun na aa jaye. Lekin `ReentrantLock` khud release nahi hota: aapko `lock()` call karne ke baad khud `unlock()` likhna padta hai, warna baaki saari threads usi lock par hamesha ke liye atak jaati hain. Interviewer aksar `finally`, hold count, aur fair flag ke baare mein poochta hai. Asli job mein ek method doosre method ko call karti hai jo wahi lock leti hai, aur ek bhoola hua `unlock()` poori queue ko rok deta hai.

## Definition

`ReentrantLock` ek lock hai jise aap `lock()` se acquire karte ho aur `unlock()` se release karte ho—English mein ise **explicit lock** kehte hain. Ek hi thread ise kai baar le sakti hai: har `lock()` hold count badhata hai aur har `unlock()` use ghatata hai, aur jab count zero hota hai tab lock doosri thread ke liye free hota hai. Chhota example: do baar `lock()` aur ek baar `unlock()` karne par hold count `2` se `1` par aata hai, yani lock abhi bhi held hai.

## How it works

### lock, try, finally, unlock

Iska standard pattern yeh hai: `lock.lock()` call karo, `try` block ke andar shared field update karo, aur `finally` block mein `lock.unlock()` call karo. `finally` isliye zaroori hai taaki agar `try` ke andar exception aa jaye to bhi `unlock()` zaroor chale—bina `finally` ke exception aane par lock pakda reh jaayega aur agla `lock()` call kabhi return nahi karega. `LockAdds` dono threads mein `finally` lagata hai, dono ko `join()` karta hai, aur phir `100` ke saath `isLocked()` se `false` print karta hai taaki pakka ho ki ab kisi ke paas lock nahi hai.

`unlock()` sirf wahi thread call kar sakti hai jiske paas lock hai; kisi doosri thread se `unlock()` call karne par `IllegalMonitorStateException` aata hai. Jitni baar `lock()` call hua hai, utni hi baar `unlock()` bhi chahiye—ek bhi `unlock()` chhoot gaya to hold count `1` par reh jaayega aur lock free nahi hoga.

Ek `unlock()` usi `ReentrantLock` ke agle `lock()` se pehle happen-before hota hai, isliye pehli thread ne jo likha hai woh doosri thread ko `lock()` return hote hi dikh jaata hai. Poora `+=` operation `try` ke andar rakhne se read aur write ek hi lock hold mein poore hote hain.

### Hold count aur reentrancy

`getHoldCount()` current thread ke holds ginta hai (yeh doosri thread ka count nahi batata). `HoldCount` mein `main` do baar `lock()` call karta hai to `2` print hota hai, ek `unlock()` ke baad `1`, aur doosre `unlock()` ke baad `0`. Reentrancy ka faayda yeh hai ki ek method, jiske paas pehle se lock hai, kisi doosre method ko call kar sakti hai jo usi `ReentrantLock` par `lock()` maangta ho—bina reentrancy ke woh call apne hi lock par atak jaati, jabki ab har method apna `lock()` aur `unlock()` pair sambhalta hai.

`isLocked()` batata hai ki *koi bhi* thread lock hold kar rahi hai ya nahi, jabki `isHeldByCurrentThread()` sirf caller thread ke baare mein batata hai. Sample ke ant mein `isLocked()` `false` hota hai kyunki dono `finally` blocks chal chuke hote hain.

### Fair, tryLock, aur Condition

`new ReentrantLock()` default roop se ek unfair lock banata hai, matlab koi nayi aayi thread line mein khadi threads se pehle lock le sakti hai agar lock chhoot-te hi woh turant maujood ho. Constructor mein `true` pass karne par fair lock banta hai jo sabse purane waiter ko pehle mauka deta hai, halanki is bookkeeping ki wajah se woh thoda slow ho sakta hai. Yeh examples default unfair mode rakhte hain kyunki dono adds ka total order par depend nahi karta.

Aam `lock()` intezaar ke dauran interrupt ko ignore karta hai, jabki `lockInterruptibly()` interrupt hone par `InterruptedException` throw karta hai. `tryLock()` bilkul wait nahi karta: agar lock turant mil jaye to `true` deta hai, warna `false` deta hai taaki aap koi aur kaam kar sako. Do threads ke beech `tryLock()` ka `false` aana runtime timing par depend karta hai, isliye yeh chapter us race ko print nahi karta.

`newCondition()` ek `Condition` object deta hai jiske `await()` aur `signal()` bilkul `wait()` aur `notify()` ki tarah kaam karte hain (flag aur `while` loop ke saath). Yeh samples `Condition` chalane ke bajaye sirf `lock()` aur `unlock()` par dhyan dete hain taaki output signal ki timing par na tike.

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
