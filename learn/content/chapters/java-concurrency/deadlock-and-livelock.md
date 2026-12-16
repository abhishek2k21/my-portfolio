---
title: "Deadlock aur livelock"
slug: deadlock-and-livelock
section: java-concurrency
description: "Deadlock waits ka circle hai. Ek lock order use todta hai. Livelock mein threads chalti rehti hain aur kaam aage nahi badhta."
tags: ["deadlock", "livelock", "lock-order"]
code: java
template: concept
---

## Why it matters

Do locks jab ulta order lete hain, dono threads ek doosre ka wait karti hain aur `join` return nahi hota. Build us program pe atak jati hai, isliye ulta order yahan chalta nahi. Interviewer circle, lock order, aur livelock ka farak poochta hai. Asli job mein do services ek doosre ka account lock karti hain, aur har request usi order se lock leti hai taaki queue hamesha ke liye na ruke.

## Definition

Deadlock waits ka circle hai. Har thread woh lock hold karti hai jo agli thread chahti hai, aur koi `unlock` chalta nahi kyunki har ek agli lock ki call ke andar atki hai. English mein is circle ko circular wait kehte hain. Ek fixed order, hamesha `first` phir `second`, circle todta hai. Koi thread baad wala lock pakad kar pehle wale ka wait nahi karti. Chhota sample: dono threads wahi order use karti hain, `50` do baar jodti hain, aur `join` ke baad line `100` hai.

## How it works

### Circle tab banta hai jab order ulta ho

Thread A `first` hold kare aur `second` ka wait kare. Thread B `second` hold kare aur `first` ka wait kare. Dono `synchronized` ke andar hain. Bahar wala block khatam nahi hota, isliye pehla lock chhoot-ta nahi. `join` dono pe wait karta rehta hai. JDK un do objects ka order nahi banata jo aapne `new` kiye. Order aap chunte ho, aur har method usi order ko maane. `SameLockOrder` dono threads se pehle `first` lock karta hai, phir `second`. Ek thread `first` le chuki ho to doosri `first` pe wait karti hai. Pehli `second` le kar `50` jodti hai, blocks khatam hote hain, locks chhoot-te hain, phir doosri andar aati hai. Dono `join` print se pehle hain. Total `100` hai.

Ulta nest, ek jagah `second` ke andar `first`, is file mein hai hi nahi. Woh program deadlock hota aur khatam nahi hota. Lesson use shabdon mein rakhta hai. Run nahi karta.

### Chaar sharatein, ek practical tod

Circle ke saath teen aur sharatein hoti hain. Mutual exclusion: lock ek waqt pe ek thread. Hold and wait: thread ek lock pakad kar doosri ka wait kare. No preemption: bahar se koi uska lock chheen na sake. Circular wait: har thread agli ka resource chahe. Charon ek saath hon to deadlock ho sakta hai. Lock order circular wait todta hai, kyunki koi thread badi lock pakad kar chhoti lock ka wait nahi karti. `tryLock` hold-and-wait tod sakta hai: doosri lock na mile to pehli chhod do. Dono threads baar-baar chhod dein to yeh livelock ban sakta hai. Yeh chapter woh `tryLock` loop nahi chalata, kyunki uska end clock pe tik sakta hai.

Nested `synchronized` ant pe ulta release hota hai. Pehle `second` chhoot-ti hai, phir `first`. Dono threads yeh release bhi same order se karti hain. Reentrancy yahan circle nahi banati. Same thread `first` dubara le sakti hai. Circle do threads ka hai.

### Livelock chalta rehta hai, aage nahi badhta

Livelock mein threads park nahi hoti. Har ek isliye hat jati hai kyunki doosri hati. Core vyast rehti hai aur shared step hota nahi. `PoliteOnce` ek thread ki picture hai. Dono flags true hain, ek aside gina jata hai, `aYields` false ho jata hai, phir line `done` hai. Agar `aYields` hamesha true rehta aur yahi check ghumta rehta, aside badhta rehta aur `done` aata hi nahi. File woh loop nahi karti. Lesson ko khatam hona hai.

Starvation teesri kahani hai. Thread runnable ya waiting rehti hai, aur doosri threads lock baar-baar pehle le leti hain. Fair `ReentrantLock` is bhook ko kam karta hai. Yeh chapter woh schedule nahi chalata. Deadlock wait hai. Livelock motion hai bina progress ke. Starvation ek thread ka peechhe rehna hai jab baaki log aage badhte hain.

| | Deadlock | Livelock |
| --- | --- | --- |
| Kya hai | Waits ka circle, koi unlock nahi | Threads hatt-ti rehti hain, step hota nahi |
| Syntax | Ulta `synchronized` nest | Dono flags hamesha yield |
| Kab use karo | Ise chalao mat, order same rakho | Ek baar hat kar ruk jao |
| Speed ya memory | Threads park, `join` nahi laut-ta | Core vyast, kaam khatam nahi |
| Common pitfall | Do objects ka order JDK pe chhodna | Bina ruke polite retry |

Kaun sa chunoon? Do locks hon to har thread pehle `first`, phir `second`. Hatna ho to ek baar hat kar flag false karo, taaki `done` aa sake.

## Example

Dono threads pehle `first` aur phir `second` lock karti hain, `50` jodti hain, aur `main` print karta hai. Line guess karo. Ulta order chalta nahi.

```java SameLockOrder.java run
public class SameLockOrder {
    static final Object first = new Object();
    static final Object second = new Object();
    static int score = 0;
    public static void main(String[] args) throws Exception {
        // both threads lock first, then second, so the adds can finish
        Thread a = new Thread(() -> add(50));
        Thread b = new Thread(() -> add(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(score);
    }
    static void add(int n) {
        synchronized (first) {
            synchronized (second) {
                score += n;
            }
        }
    }
}
```

**Expected output**

```output
100
```

Jo thread pehle `first` leti hai woh `second` bhi leti hai, `50` jodti hai, aur dono blocks chhodti hai. Doosri tab `first` leti hai. Koi thread `second` pakad kar `first` ka wait nahi karti. Dono `join` ke baad `100` dikhta hai. Ulta nest is method mein likha hi nahi gaya.

Picture ek aside ginti hai, yield rokti hai, aur `done` print karti hai. Dono lines guess karo.

```java PoliteOnce.java run
public class PoliteOnce {
    public static void main(String[] args) {
        // one step aside, then stop yielding so the work can finish
        boolean aYields = true;
        boolean bYields = true;
        int asides = 0;
        if (aYields && bYields) {
            asides += 1;
            aYields = false;
        }
        System.out.println("aside " + asides);
        System.out.println("done");
    }
}
```

**Expected output**

```output
aside 1
done
```

`asides` `1` hota hai aur `aYields` false ho jata hai. Agli line `done` hai. Yeh do threads nahi hain. Yeh woh kahani hai jisme ghumta hua yield hata diya gaya hai. Flags true chhod kar loop lagana livelock hota. File use chalti nahi.

Khud try karo. `add` ki ek copy `second` ke andar `first` lock kare, aur doosri copy purana order rakhe. `join` ka kya hota hai?

:::answer
Woh deadlock ho sakta hai. Ek thread `second` hold karke `first` ka wait kare, doosri `first` hold karke `second` ka wait kare. Dono `join` return nahi karte. Isliye sample dono threads pe ek hi order rakhta hai aur ulta nest chalaata nahi.
:::

## Common mistakes

- Ulta lock order test mein chalana. `join` return nahi hota aur run atak jata hai.
- Yeh maan lena ki JDK aapke do objects ka order bana dega. Order aap likhte ho.
- Livelock ko deadlock kehna. Deadlock park karta hai. Livelock chalta rehta hai aur khatam nahi hota.
- Bina bound ke polite retry. Flag hamesha true ho to aside rukta nahi.
- Sirf ek thread ka order theek rakhna. Doosri method ulta nest kare to circle phir ban sakta hai.

## Summary

- **Circle.** Deadlock mein har thread woh lock hold karti hai jo agli chahti hai, aur unlock chalta nahi.
- **Ek order.** `SameLockOrder` pehle `first` aur phir `second` lock karta hai, isliye `100` print hota hai.
- **Chalao mat.** Ulta nest is chapter mein execute nahi hota, kyunki `join` wapas nahi aata.
- **Livelock.** Threads hatt-ti rehti hain aur shared step hota nahi. `PoliteOnce` ek aside ke baad `done` print karta hai.
- **Starvation.** Ek thread peechhe reh jati hai jab baaki lock lete rehte hain. Woh schedule yahan nahi chalta.

Agla chapter Virtual threads aur CompletableFuture hai. Wahan sasta worker blocking kaam ke liye hai, aur future agli calculation se judta hai.

## Practice

1. `SameLockOrder` `100` kyun print karta hai, aur ulta order file mein kyun nahi hai?

:::answer
Dono threads pehle `first` lock karti hain, phir `second`, aur `50` jodti hain. Koi `second` pakad kar `first` ka wait nahi karti, isliye circle banta nahi. Dono `join` print se pehle hain. Ulta nest deadlock ho sakta hai, isliye woh run nahi hota.
:::

2. `PoliteOnce` `aside 1` ke baad `done` kyun print karta hai?

:::answer
Dono flags shuru mein true hain, isliye ek aside gina jata hai aur `aYields` false ho jata hai. Agli line `done` hai. Loop nahi hai. Flags true reh kar wahi check ghumta to `done` aata nahi. Woh livelock yahan chalta nahi.
:::

## Interview Q&A

:::qa
Deadlock kya hai?
---
Yeh waits ka circle hai. Har thread woh lock hold karti hai jo agli thread chahti hai, aur unlock us call ke andar atka hai jo agli lock maangti hai. `join` return nahi hota. JDK aapke do objects ka order nahi banata. Aap ek order chunte ho aur har thread use maanti hai.
:::

:::qa
Lock order circle kaise todta hai?
---
Har thread pehle `first` lock karti hai, phir `second`. Koi thread baad wala lock pakad kar pehle wale ka wait nahi karti. `SameLockOrder` yahi karta hai, dono adds `100` tak pahunchte hain, aur dono `join` print se pehle hain. Ulta nest is file mein chalta nahi.
:::

:::qa
Livelock deadlock se kaise alag hai?
---
Deadlock mein threads park ho kar wait karti hain. Livelock mein threads chalti rehti hain, har ek doosri ki wajah se hat-ti hai, aur shared step hota nahi. `PoliteOnce` ek aside ginta hai, flag false karta hai, aur `done` print karta hai. Hamesha yield wala loop yahan nahi chalta.
:::

:::qa
tryLock deadlock kyun hata sakta hai aur livelock kyun bana sakta hai?
---
`tryLock` doosri lock na de to pehli chhod sakta hai, isliye hold-and-wait toot-ta hai. Dono threads baar-baar chhod dein aur dubara try karen to kaam aage nahi badhta. Woh livelock hai. Is chapter ka sample fixed order rakhta hai aur woh retry loop nahi chalata.
:::
