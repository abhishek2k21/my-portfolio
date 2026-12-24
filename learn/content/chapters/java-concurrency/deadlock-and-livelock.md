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

Jab do threads do locks ko ulte order mein leti hain, to dono ek doosre ka intezaar karti reh jaati hain aur `join()` kabhi return nahi hota. Build aise program par atak jaayega, isliye ulta order yahan run nahi kiya gaya hai. Interviewer aksar is cycle, lock ordering, aur deadlock vs livelock ka farak poochta hai. Asli job mein do services transfer ke dauran accounts lock karti hain, aur har request locks ko ek hi fixed order mein leti hai taaki poori queue hamesha ke liye jam na ho.

## Definition

**Deadlock** waits ka ek aisa circle hai jisme har thread woh lock hold karti hai jo agli thread ko chahiye, aur koi bhi `unlock` nahi chal paata kyunki har thread agle lock ki call par ruki hai—English mein ise **circular wait** kehte hain. Ek fixed order (hamesha pehle `first`, phir `second`) is circle ko tod deta hai kyunki koi bhi thread baad wala lock pakad kar pehle wale lock ka intezaar nahi karti. Chhota example: dono threads yahi order follow karke `50` jodti hain, aur `join()` ke baad `100` print hota hai.

## How it works

### Circle tab banta hai jab order ulta ho

Maan lo Thread A ne `first` hold kiya hai aur `second` ka wait kar rahi hai, jabki Thread B ne `second` hold kiya hai aur `first` ka wait kar rahi hai. Dono apne bahar wale `synchronized` block ke andar atki hain, isliye pehla lock kabhi release nahi hota aur `join()` dono par wait karta rehta hai. JDK aapke `new` se banaye do objects ka koi order khud tay nahi karta—order aapko khud chunn-na hota hai aur har jagah usi ko follow karna hota hai. `SameLockOrder` mein dono threads pehle `first` aur phir `second` lock karti hain: agar ek thread `first` le chuki hai, to doosri `first` par wait karti hai jab tak pehli `second` lekar `50` jode aur dono blocks se bahar aa kar locks release na kar de.

Ulta nest (ek jagah `second` ke andar `first`) is runnable file mein nahi rakha gaya hai kyunki woh deadlock hokar build ko rok dega.

### Chaar shartein, ek practical tod

Deadlock tabhi ho sakta hai jab chaar shartein ek saath poori hon: **mutual exclusion** (ek waqt par ek thread lock rakhe), **hold and wait** (ek lock pakad kar doosre ka wait kare), **no preemption** (koi bahar se lock chheen na sake), aur **circular wait** (har thread agli thread ka lock chahe). Sabhi threads mein ek hi lock order rakhne se circular wait toot jaata hai. `tryLock()` se hold-and-wait toda ja sakta hai—doosra lock na mile to pehla chhod do—lekin agar dono threads ek saath baar-baar lock chhod kar retry karein to woh livelock ban sakta hai (yeh loop yahan run nahi kiya gaya kyunki iska khatam hona timing par depend karta hai).

Nested `synchronized` blocks ant mein ulte order mein release hote hain: pehle `second` chhoot-ta hai, phir `first`, aur dono threads isi order mein release karti hain. Reentrancy yahan deadlock nahi banati kyunki wahi thread `first` dubara le sakti hai; deadlock ka circle do threads ke beech banta hai.

### Livelock chalta rehta hai, aage nahi badhta

**Livelock** mein threads park ya block nahi hotin, balki ek doosre ko rasta dene ke chakkar mein lagataar side hatt-ti rehti hain—CPU core busy rehta hai par kaam aage nahi badhta. `PoliteOnce` is situation ko ek thread par dikhata hai: dono flags `true` se shuru hote hain, ek baar side hatna count hota hai, `aYields` `false` ho jaata hai, aur program `done` print kar deta hai. Agar `aYields` loop mein `true` hi rehta, to count badhta rehta aur `done` kabhi nahi aata.

**Starvation** teesri problem hai, jahan ek thread runnable ya waiting rehti hai jabki baaki threads baar-baar usse pehle lock le leti hain; fair `ReentrantLock` is starvation ko kam karne mein madad karta hai. Seedhe shabdon mein: deadlock hamesha ka wait hai, livelock bina progress ke hilna-dulna hai, aur starvation ek thread ka peechhe chhoot jaana hai jabki baaki aage badh rahi hon.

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
