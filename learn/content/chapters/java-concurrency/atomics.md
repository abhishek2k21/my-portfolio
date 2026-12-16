---
title: "Atomics"
slug: atomics
section: java-concurrency
description: "addAndGet 50 aur 50 ko 100 banata hai. compareAndSet jo 0 expect kare, value 100 hone ke baad fail hota hai."
tags: ["atomic", "compare-and-set", "volatile"]
code: java
template: concept
---

## Why it matters

`synchronized` poora block ek thread ko deta hai. Kabhi kaam sirf ek number ka update hota hai, aur uske liye monitor bhaari padta hai. `AtomicInteger` wahi read, add, aur write ek step mein karta hai. Interviewer `volatile` ko isse mix karta hai, kyunki dono latest value ki baat karte hain. Asli job mein do requests ek counter badhti hain, aur `volatile` wala `++` ek request ki likhai kho sakta hai.

## Definition

Atomic update ka matlab hai ek variable ka naya value ya to poora lag jaye, ya lage hi nahi. Beech ka aadha update kisi ko na dikhe. English mein is step ko compare-and-set kehte hain. `AtomicInteger` ek `int` rakhta hai aur use isi step se badalta hai. `addAndGet(50)` tab tak try karta hai jab tak dekhi hui value us value plus `50` se replace na ho. Chhota example: value `100` ho chuki ho aur agli call `0` expect kare, to call `false` deti hai aur `100` wahi rehta hai.

## How it works

### addAndGet andar loop hai

`addAndGet` aapko ek call dikhta hai. Andar woh current value padhta hai, usme delta jodta hai, aur `compareAndSet` se purani value ko nayi se badalne ki koshish karta hai. `compareAndSet` tabhi likhta hai jab slot ab bhi wahi ho jo abhi padha tha. Do threads dono `0` dekhen to sirf ek swap `50` likhta hai. Doosra swap fail hota hai, nayi value `50` padhta hai, aur `100` likh kar jeet jata hai. Isliye `AtomicAdds` ka total order pe depend nahi karta. Dono `join` print se pehle hain, isliye `get()` `100` dekhta hai. Bina `join` ke print `0` ya `50` dekh sakta hai, chahe atomic call khud sahi ho.

Fail hona crash nahi hai. `false` ka matlab kisi aur ne value badal di, aur aapki nayi value store nahi hui. Retry nayi value padh kar dubara try karta hai. `addAndGet` yeh retry khud karta hai. `CasScore` retry nahi karta. Woh fail dikhata hai: pehli call `0` ko `100` banati hai aur `true` deti hai. Doosri call phir `0` expect karti hai, slot `100` hai, `false` aata hai, aur `get()` `100` hi deta hai. Failed call ne `50` nahi likha.

### volatile latest value dikhata hai, increment nahi bachata

`volatile` likhai usi variable ki baad wali `volatile` padhai se pehle happen-before hoti hai. Writer `ready = true` kare, reader baad mein `ready` padhe, to use `true` dikhe, aur us likhai se pehle ki writes bhi dikhein jab reader ne volatile read ke baad unhe padha. Yeh publication hai. Yeh compound increment nahi hai.

`volatile int score; score++` phir bhi load, add, aur store hai. Do threads dono `0` load kar sakti hain aur dono `1` store kar sakti hain. `volatile` store ko phatne se nahi bachata, aur do stores ko ek kahani bhi nahi banata. Atomic class isi compound step ke liye hai. Flag jo sirf ek thread likhe aur doosri padhe, `volatile` uske liye kaafi ho sakta hai. Counter jo kai threads badlen, `AtomicInteger` chahiye.

### Ek variable, ek kahani

Do alag `AtomicInteger` mil kar ek atomic action nahi bante. Price badal kar phir quantity badalna beech mein dikh sakta hai. Dono ko ek saath badalna ho to ek object banao jisme dono numbers hon, aur us object ka reference ek `AtomicReference` se swap karo. Yeh chapter woh doosra class chalaata nahi. Yahan yaad itna hai ki atomic boundary ek variable hai.

`get()` latest value deta hai. `addAndGet` nayi value return bhi karta hai. Sample return ko chhod kar `join` ke baad `get` print karta hai, taaki dono threads ki likhai shamil ho. Ek thread ka return sirf uski increment hai, total nahi. `compareAndSet(expect, update)` expect match pe `true` aur update store karta hai. Match na ho to `false`, aur slot nahi badalta.

| | volatile | AtomicInteger |
| --- | --- | --- |
| Kya hai | Ek read ya ek write ko publish karna | Ek variable ka compare-and-set |
| Syntax | `volatile int ready` | `score.addAndGet(50)` |
| Kab use karo | Ek writer flag likhe, reader use padhe | Kai threads ek counter badlen |
| Speed ya memory | Ek variable, koi loop nahi | Fail pe andar retry |
| Common pitfall | `volatile` pe `++` ko atomic maan lena | Do atomics ko ek transaction maan lena |

Kaun sa chunoon? Sirf flag publish karna ho to `volatile`. Shared counter ka add chahiye to `AtomicInteger`. Dono kaam ek doosre ki jagah nahi lete.

## Example

Do threads `addAndGet(50)` call karti hain. `main` unhe `join` karke value print karta hai. Line guess karo.

```java AtomicAdds.java run
import java.util.concurrent.atomic.AtomicInteger;
public class AtomicAdds {
    public static void main(String[] args) throws Exception {
        // addAndGet is one atomic step, and the print is after both joins
        AtomicInteger score = new AtomicInteger(0);
        Thread a = new Thread(() -> score.addAndGet(50));
        Thread b = new Thread(() -> score.addAndGet(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(score.get());
    }
}
```

**Expected output**

```output
100
```

Ek call `0` ko `50` karti hai. Doosri `50` ko `100` karti hai, chahe dono ne shuru mein `0` dekha ho. Jo pehle swap haar jati hai woh retry karke jeet ti hai. `join` print ko itna late karta hai ki dono dikhein. Kaun pehle chali, line `100` hi rehti hai.

`compareAndSet(0, 100)` pehle chalti hai. Phir `compareAndSet(0, 50)`. Teesri line value hai. Teen lines guess karo.

```java CasScore.java run
import java.util.concurrent.atomic.AtomicInteger;
public class CasScore {
    public static void main(String[] args) {
        // the second compareAndSet expects 0 after the value is already 100
        AtomicInteger score = new AtomicInteger(0);
        System.out.println(score.compareAndSet(0, 100));
        System.out.println(score.compareAndSet(0, 50));
        System.out.println(score.get());
    }
}
```

**Expected output**

```output
true
false
100
```

`true` ka matlab expect match hua aur `100` store hua. `false` ka matlab slot ab `0` nahi hai. Failed call `50` nahi likhti. Teesri line `100` hai. Yeh file ek thread pe hai, isliye order fixed hai. Retry chahiye to nayi value padho aur call dubara karo. Sample failure chhupata nahi.

Khud try karo. `CasScore` ki doosri call `compareAndSet(100, 50)` ho. `false` ki jagah kya aayega, aur aakhri `get` kya hoga?

:::answer
Doosri line `true` hogi. Expect `100` ab slot se milta hai, isliye update `50` store hota hai. Aakhri `get` `50` hoga. Purani file `0` expect karti hai, isliye wahan `false` aur `100` hain. Failed call likhti nahi. Match wali call likhti hai.
:::

## Common mistakes

- `volatile` pe `++` likh kar use atomic kehna. Woh ab bhi load aur store hai.
- `false` `compareAndSet` ko ignore karna. Value badal chuki hai, aur aapka update laga nahi.
- Do `AtomicInteger` update karke us pair ko ek atomic action kehna.
- `addAndGet` ke baad `join` chhod dena aur caller se jaldi `get` print karna.
- `addAndGet` ki return value ko total samajhna. Woh us call ke baad ki value hai, dono threads ka end nahi.

## Summary

- **Ek step.** `addAndGet` dekhi hui value ko nayi value se tab tak badalta hai jab tak swap na jeete.
- **Do adds.** `50` ki do calls `100` print karti hain, kyunki haara hua swap retry karta hai.
- **false.** Jo `compareAndSet` expect se match na kare woh likhta nahi. `CasScore` `100` pe rukta hai.
- **volatile.** Woh ek write ko baad ki read tak dikhata hai. Woh `++` ko atomic nahi banata.
- **Ek variable.** Do atomic fields ek transaction nahi hain. Print `join` ke baad hai.

Agla chapter ExecutorService hai. Wahan pool task leta hai, aur `Future` result ka wait karta hai.

## Practice

1. `AtomicAdds` `100` kyun print karta hai jab dono threads `0` dekh sakti hain?

:::answer
`addAndGet` compare-and-set hai. Sirf ek thread `0` ko `50` bana pati hai. Doosri ka swap fail hota hai, woh `50` padhti hai, aur `100` likhti hai. Dono `join` `get` se pehle hain. Total is baat pe nahi tikta ki kaun pehle swap jeeti.
:::

2. `CasScore` ki doosri line `false` kyun hai, aur teesri `50` kyun nahi?

:::answer
Pehli call `0` ko `100` kar chuki hai. Doosri call phir `0` expect karti hai, isliye match nahi hota aur `false` aata hai. Failed call `50` store nahi karti. `get()` `100` deta hai.
:::

## Interview Q&A

:::qa
AtomicInteger ka addAndGet andar kya karta hai?
---
Woh current value padhta hai, delta jodta hai, aur compare-and-set se purani value ko nayi se badalta hai. Koi aur beech mein jeet jaye to swap fail hota hai aur loop nayi value se dubara try karta hai. Aapko ek call dikhti hai. Do threads `50` jod kar `100` pe rukti hain.
:::

:::qa
compareAndSet false hone ka matlab kya hai?
---
Slot woh value nahi hai jo aapne expect ki. Call update store nahi karti, aur exception bhi nahi deti. `CasScore` mein doosri call `0` expect karti hai jab value `100` hai, isliye `false` aata hai aur `get` `100` rehta hai. Retry ke liye nayi value padh kar call dubara karo.
:::

:::qa
volatile increment ko atomic kyun nahi banata?
---
`volatile` ek write ko usi variable ki baad wali read se pehle happen-before banata hai. `++` load, add, aur store hai. Do threads dono purana number padh sakti hain aur dono wahi naya number likh sakti hain. Flag publish karne ke liye `volatile` theek hai. Shared counter ke liye `AtomicInteger` chahiye.
:::

:::qa
Do AtomicInteger ek saath update karna atomic kyun nahi hai?
---
Har object apni value ko alag step mein badalta hai. Pehli update dikh sakti hai jab doosri abhi purani ho. Dono numbers ek kahani hon to ek object banao aur uska reference ek swap se badlo. Is chapter ka sample ek hi counter hai.
:::
