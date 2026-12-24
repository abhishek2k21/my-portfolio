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

`synchronized` poora block ek waqt par ek thread ko deta hai, jo sirf ek number update karne ke liye zaroorat se zyada bhaari pad sakta hai. `AtomicInteger` wahi read, add, aur write bina monitor lock ke ek atomic step mein karta hai. Interviewer aksar isko `volatile` se mix karke poochta hai kyunki dono latest value dikhane ki baat karte hain. Asli job mein jab do requests ek shared counter badhati hain, to `volatile` par likha `++` ek request ka update kho sakta hai.

## Definition

**Atomic update** ka matlab hai kisi variable ki nayi value ya to poori tarah update ho jaye, ya bilkul na ho—beech ka aadha-adhoora state kabhi dikhai na de. English mein is step ko **compare-and-set (CAS)** kehte hain. `AtomicInteger` ek `int` rakhta hai aur use isi step se badalta hai: `addAndGet(50)` tab tak retry karta hai jab tak woh dekhi hui value ko `value + 50` se replace na kar de. Chhota example: agar value pehle se `100` ho aur `compareAndSet(0, 50)` abhi bhi `0` expect kare, to call `false` return karti hai aur `100` waisa hi rehta hai.

## How it works

### addAndGet andar loop hai

`addAndGet()` bahar se ek call dikhta hai, lekin andar ek loop chalata hai: woh current value padhta hai, usme delta jodta hai, aur `compareAndSet` se purani value ko nayi se badalne ki koshish karta hai. `compareAndSet` tabhi likhta hai jab slot mein abhi bhi wahi value ho jo abhi padhi gayi thi. Agar do threads dono `0` dekhein, to sirf ek swap `50` likh paayega; doosra swap fail hoga, nayi value `50` padhega, aur retry mein `100` likh kar jeet jaayega. Isi liye `AtomicAdds` ka total thread order par depend nahi karta, halanki `main` ko phir bhi dono `join()` ke baad hi `get()` print karna hota hai taaki print jaldi chalkar `0` ya `50` na dekh le.

`compareAndSet` se `false` aana koi error ya crash nahi hai—iska matlab bas itna hai ki kisi aur ne beech mein value badal di, isliye aapki nayi value store nahi hui. `addAndGet` yeh retry khud sambhalta hai, jabki `CasScore` retry nahi karta taaki failure saaf dikhe: pehli call `0` ko `100` bana kar `true` deti hai, aur doosri call phir `0` expect karti hai jabki slot `100` ho chuka hai, isliye `false` aata hai aur `get()` `100` hi rehta hai (failed call `50` nahi likhti).

### volatile latest value dikhata hai, increment nahi bachata

Ek `volatile` write usi variable ki baad wali `volatile` read se pehle happen-before hoti hai. Agar writer `ready = true` set kare aur reader baad mein `ready` padhe, to reader ko `true` dikhega aur us `volatile` write se pehle ki saari writes bhi visible ho jaayengi. Yeh visibility (publication) ki guarantee hai, compound increment ki nahi.

`volatile int score; score++` ab bhi load, add, aur store teen steps mein hi toot-ta hai. Do threads ek saath `0` load karke dono `1` store kar sakti hain, aur `volatile` ek store ko doosre se overwrite hone se nahi bachata. Isliye aisa flag jise ek thread likhe aur baaki padhein `volatile` ho sakta hai, lekin agar kai threads ek counter ko badhati hain to `AtomicInteger` chahiye.

### Ek variable, ek kahani

Do alag `AtomicInteger` objects mil kar ek atomic transaction nahi bante: pehle price aur phir quantity badalne ke beech ka state doosri thread ko dikh sakta hai. Agar dono numbers ko ek saath atomic roop se badalna ho, to dono ko ek object mein rakh kar uska reference ek `AtomicReference` se swap karna padta hai (yeh chapter us class ko run nahi karta; yahan mukhya baat yeh hai ki atomic boundary ek single variable par hoti hai).

`get()` latest value deta hai, aur `addAndGet()` us thread ke increment ke baad ki nayi value return karta hai. Sample har thread ke return ko ignore karke dono `join()` ke baad `get()` print karta hai taaki dono updates jud kar `100` dikhein. `compareAndSet(expect, update)` tab `true` dekar `update` store karta hai jab current value `expect` se match kare; match na hone par `false` deta hai aur slot waisa hi rehta hai.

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
