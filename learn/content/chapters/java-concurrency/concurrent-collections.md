---
title: "Concurrent collections"
slug: concurrent-collections
section: java-concurrency
description: "merge ek key pe 50 aur 50 jodta hai. putIfAbsent pehli value rakhta hai, aur null value reject hoti hai."
tags: ["concurrent-hash-map", "merge", "put-if-absent"]
code: java
template: concept
---

## Why it matters

`HashMap` do threads ke ek saath `put()` karne ke liye bana hi nahi hai: entries chupchaap gayab ho sakti hain, aur koi saaf exception milega iski bhi guarantee nahi hoti. `ConcurrentHashMap` concurrent `put()`, `get()`, aur `merge()` ke liye bana hai aur har call par poori table ko lock nahi karta. Interviewer aksar check-then-act aur `null` values ke baare mein poochta hai. Asli job mein jab do requests ek hi subject ka score badhati hain, to `containsKey()` ke baad alag se `put()` karne par ek request doosri ka score mita sakti hai.

## Definition

`ConcurrentHashMap` ek aisa map hai jisme kai threads ek saath padh aur likh sakti hain, bina poore map ko lock kiye. English mein iski reads ko **weakly consistent** kehte hain, yani kisi key ko padhne par us key ka latest completed update dikhta hai. `merge()` ek key par lookup, insert, aur update ko ek single atomic step bana deta hai. Chhota example: key `"math"` par `50` ko do baar merge karne par `get()` `100` deta hai, jabki `null` value daalne par `NullPointerException` aata hai.

## How it works

### merge ek key pe atomic hai

`merge(key, value, remapping)` tab `value` insert karta hai jab key absent ho; agar key pehle se present ho, to woh purani aur nayi value ko remapping function mein dekar uske result ko store karta hai. `Integer::sum` dono numbers ko jod deta hai. `MergeScores` mein do threads `"math"` par `50` merge karti hain: pehli call ko key nahi milti to woh `50` rakh deti hai, aur doosri ko `50` milta hai to woh `100` rakh deti hai. Kyunki ek key ke liye yeh poora step atomic hai, lost update nahi hota aur dono `join()` ke baad `get("math")` `100` print karta hai.

Dhyan rahe ki yeh atomicity ek key tak seemit hai, do keys par ek saath nahi: aisa ho sakta hai ki `"math"` update ho chuka ho aur `"lab"` abhi purana ho. Agar do keys ko ek saath atomic roop se badalna ho, to dono numbers ko ek object mein rakhna padta hai; is chapter mein focus ek key ki atomicity par hai.

### putIfAbsent aur null

`putIfAbsent(key, value)` tabhi store karta hai jab key pehle se maujood na ho, aur return mein purani value (ya kuch na hone par `null`) deta hai. `PutIfAbsent` mein pehli call `null` print karti hai (`String.valueOf` ke zariye) aur `100` store karti hai, jabki doosri call pehle se rakha `100` lauta kar `50` ko chhod deti hai. `marks.put("lab", null)` call karne par `NullPointerException` aata hai: `HashMap` ek `null` key aur `null` values maan leta hai, lekin `ConcurrentHashMap` dono reject karta hai kyunki yahan `null` ka matlab "pehle koi value nahi thi" bhi hota hai.

`containsKey()` ke baad `put()` karna ek **check-then-act** race hai: dono threads ek saath key ko absent dekh kar `put()` kar sakti hain, jisse doosra `put()` pehle ko mita dega. Sirf map ka concurrent hona in do alag calls ko atomic nahi banata—isliye `putIfAbsent()`, `merge()`, ya `compute()` use karo taaki check aur write ek hi call mein hon.

### Iterator snapshot nahi hai

`ConcurrentHashMap` ka iterator `HashMap` ke iterator ki tarah `ConcurrentModificationException` nahi phekta. Yeh **weakly consistent** hota hai, yani iteration ke dauran hue updates dikh bhi sakte hain aur nahi bhi—isliye ise snapshot mat samjho. Isi tarah, jab doosri threads likh rahi hon to `size()` par program ka koi decision nahi tikna chahiye; docs ke mutabik `size()` ek transient state dikha sakta hai jo monitoring ke liye theek hai, control flow ke liye nahi.

`Collections.synchronizedMap` poore map ko ek single lock mein band kar deta hai, jisse har call wahi lock leti hai aur iteration ke waqt bhi aapko khud lock pakadna padta hai. `ConcurrentHashMap` alag-alag buckets par writes ko saath chalne deta hai aur `merge()` ya `putIfAbsent()` jaise atomic methods deta hai jo synchronized wrapper mein nahi milte.

| | HashMap | ConcurrentHashMap |
| --- | --- | --- |
| Kya hai | Ek thread ki map | Kai threads ki padhai aur likhai |
| Syntax | `put` | `merge`, `putIfAbsent` |
| Kab use karo | Sirf ek thread likhe | Do requests ek key update karen |
| Speed ya memory | Simple table | Bina poori map lock kiye updates |
| Common pitfall | Do threads ka `put` | `containsKey` ke baad alag `put` |

Kaun sa chunoon? Ek hi thread likhe to `HashMap`. Do threads ek key badlen to `ConcurrentHashMap`, aur compound step `merge` ya `putIfAbsent` se.

## Example

Do threads key `math` mein `50` merge karti hain. `join` ke baad wali line guess karo.

```java MergeScores.java run
import java.util.concurrent.ConcurrentHashMap;
public class MergeScores {
    public static void main(String[] args) throws Exception {
        // two merges on one key add 50 and 50, and the print is after both joins
        ConcurrentHashMap<String, Integer> marks = new ConcurrentHashMap<>();
        Thread a = new Thread(() -> marks.merge("math", 50, Integer::sum));
        Thread b = new Thread(() -> marks.merge("math", 50, Integer::sum));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(marks.get("math"));
    }
}
```

**Expected output**

```output
100
```

Pehla merge key absent paata hai aur `50` rakhta hai. Doosra `50` paata hai aur `50 + 50` rakhta hai. Atomic hone ki wajah se beech wali do `50` ek doosri ko nahi mitati. `get` dono `join` ke baad hai.

Pehla `putIfAbsent` `100` store karta hai. Doosra purani value lautata hai. `null` reject hota hai. Chaar lines guess karo.

```java PutIfAbsent.java run
import java.util.concurrent.ConcurrentHashMap;
public class PutIfAbsent {
    public static void main(String[] args) {
        // the first put stores 100, the second keeps it, and a null value is rejected
        ConcurrentHashMap<String, Integer> marks = new ConcurrentHashMap<>();
        System.out.println(String.valueOf(marks.putIfAbsent("math", 100)));
        System.out.println(marks.putIfAbsent("math", 50));
        try {
            marks.put("lab", null);
            System.out.println("stored");
        } catch (NullPointerException ex) {
            System.out.println("null rejected");
        }
        System.out.println(marks.get("math"));
    }
}
```

**Expected output**

```output
null
100
null rejected
100
```

Pehli return `null` hai, matlab pehle koi value nahi thi. `String.valueOf` word `null` print karta hai. Doosri call stored `100` lautati hai, isliye `50` ignore hota hai. `lab` pe null put map ko badalta nahi. Aakhri line `math` padhti hai aur `100` print karti hai. Yeh file ek thread pe hai, isliye returns order mein hain.

Khud try karo. Do threads `if (!marks.containsKey("math")) marks.put("math", 50)` likhen. `ConcurrentHashMap` hone se kya yeh pair safe ho jata hai?

:::answer
Safe nahi hota. Dono threads key ko absent dekh sakti hain, phir dono `put` kar sakti hain. Doosra `put` pehle ko replace kar deta hai. `putIfAbsent` ya `merge` wahi check aur likhai ek call mein rakhte hain. Alag `containsKey` yeh promise nahi deta.
:::

## Common mistakes

- `HashMap` ko un threads mein share karna jo `put` karti hain. Class concurrent update ka promise nahi karti.
- `containsKey` check karke phir `put` call karna. Woh pair is map pe bhi race hai.
- Iterator ko snapshot kehna. Update beech mein dikhe ya na dikhe, aur exception nahi aati.
- `null` value store karne ki koshish. `NullPointerException` aati hai, `HashMap` ki tarah nahi.
- Do keys ke do `merge` ko ek atomic kahani kehna. Boundary ek key hai.

## Summary

- **Ek key.** `merge` absent pe value rakhta hai aur present pe function se replace karta hai. Do `50` se `100` banta hai.
- **putIfAbsent.** Pehli call `null` return karti hai aur `100` rakhti hai. Doosri `100` lautati hai.
- **null.** Key aur value dono reject hote hain. Sample `null rejected` print karta hai.
- **Check-then-act.** `containsKey` ke baad alag `put` ab bhi race hai.
- **Weak iterator.** Iteration exception nahi deti, aur woh snapshot nahi hai. `get` `join` ke baad hai.

Agla chapter Deadlock aur livelock hai. Wahan waits ka circle ek lock order se toot-ta hai.

## Practice

1. `MergeScores` `100` kyun print karta hai, chahe kaun si thread pehle merge kare?

:::answer
Pehla `merge` `math` absent paata hai aur `50` rakhta hai. Doosra usi key pe `50` jodta hai aur `100` rakhta hai. Ek key ka `merge` atomic hai, isliye dono `50` ek doosri ko nahi mitate. Dono `join` `get` se pehle hain.
:::

2. `PutIfAbsent` ki teesri line `stored` kyun nahi hai?

:::answer
`put("lab", null)` `NullPointerException` throw karta hai. Catch `null rejected` print karta hai. Map null value nahi rakhti. `math` pe `100` pada rehta hai, isliye aakhri line `100` hai. Doosra `putIfAbsent` ne `50` se replace kiya hi nahi.
:::

## Interview Q&A

:::qa
ConcurrentHashMap HashMap se kaise alag hai?
---
`HashMap` do threads ke `put` ka promise nahi karta. Entries kho sakti hain, aur exception zaroori nahi. `ConcurrentHashMap` concurrent padhai aur likhai ke liye bana hai. Ek key ka `merge` aur `putIfAbsent` atomic hain. `null` key aur `null` value dono reject hote hain.
:::

:::qa
merge ek key pe kya karta hai?
---
Key absent ho to woh nayi value rakhta hai. Key present ho to purani aur nayi value ko function se jodta hai aur result store karta hai. `Integer::sum` do `50` ko `100` banata hai. Doosri key is step mein shamil nahi hoti. Dono `join` ke baad `get` woh `100` dikhata hai.
:::

:::qa
containsKey ke baad put race kyun rehti hai?
---
Do threads dono check mein key ko absent dekh sakti hain. Phir dono `put` kar sakti hain, aur doosra pehle ko mita deta hai. Map ka concurrent hona is pair ko ek call nahi banata. `putIfAbsent` check aur store ek hi step mein rakhta hai, aur purani value return karta hai.
:::

:::qa
Iterator snapshot kyun nahi hai?
---
Iterator `ConcurrentModificationException` nahi throw karta. Jo update iteration ke dauran ho, woh dikhe ya na dikhe. Ise weakly consistent kehte hain. `size` bhi beech ki state ho sakti hai jab doosri threads likh rahi hon. Sample ek key `get` karta hai, `join` ke baad.
:::
