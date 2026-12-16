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

`HashMap` do threads ke `put` ke liye bana hi nahi hai. Entries kho sakti hain, aur JDK ek saaf exception ka promise nahi karta. `ConcurrentHashMap` concurrent `put`, `get`, aur `merge` ke liye hai. Woh poori table har call pe lock nahi karti. Interviewer check-then-act aur null value poochta hai. Asli job mein do requests ek hi subject ka score jodti hain, aur `containsKey` ke baad wala `put` ek score ko doosre se mita sakta hai.

## Definition

`ConcurrentHashMap` aisi map hai jisme kai threads ek saath padh aur likh sakte hain, bina poori map lock kiye. English mein retrieval ko weakly consistent kehte hain: ek key ki padhai us key ka latest completed update dikhati hai. `merge` ek key pe insert aur update ko ek atomic step banata hai. Chhota example: key `math` pe `50` do baar merge ho to `get` `100` deta hai, aur `null` value `NullPointerException` deti hai.

## How it works

### merge ek key pe atomic hai

`merge(key, value, remapping)` key absent ho to `value` insert karta hai. Key present ho to purani value aur nayi value function ko deta hai, aur result se replace karta hai. `Integer::sum` dono numbers jodta hai. `MergeScores` do threads se `math` pe `50` merge karta hai. Pehla call key nahi dhoondhta aur `50` rakhta hai. Doosra `50` dhoondhta hai aur `100` rakhta hai. Yeh combination ek key ke liye atomic hai, isliye dono `0` jaisa lost update nahi hota. Dono `join` `get` se pehle hain. Kaun pehle merge kare, line `100` rehti hai.

Do keys ki kahani atomic nahi hoti. `math` update ho chuka ho aur `lab` abhi purana ho, yeh beech dikh sakta hai. Dono keys ek saath chahiye hon to ek aisi structure chahiye jo dono numbers ek swap mein badle. Yeh chapter woh doosri key usi step mein nahi badalta. Yahan boundary ek key hai.

### putIfAbsent aur null

`putIfAbsent(key, value)` tab store karta hai jab key absent ho. Return purani value hai, ya `null` jab pehle kuch nahi tha. `PutIfAbsent` pehli call pe `null` print karta hai, kyunki `String.valueOf` us `null` ko word `null` banata hai. Doosri call `100` return karti hai aur `50` ko chhod deti hai. Slot `100` rehta hai. `map.put("lab", null)` `NullPointerException` throw karta hai. `HashMap` ek null key aur null values maan leta hai. `ConcurrentHashMap` dono mana karta hai, kyunki `null` ka matlab yahan "pehle value nahi thi" bhi hai. Catch `null rejected` print karta hai. `math` phir bhi `100` hai.

`containsKey` ke baad `put` check-then-act hai. Do threads dono key ko absent dekh sakti hain. Dono `put` kar sakti hain. Doosra `put` pehle ko mita deta hai. Map concurrent hone se yeh pair safe nahi hota. `putIfAbsent` ek winner rakhta hai. `compute` bhi poora function ek key pe atomic chalata hai. Sample `putIfAbsent` dikhata hai, kyunki return value yeh batati hai ki pehle se kya pada tha.

### Iterator snapshot nahi hai

Is map ka iterator `ConcurrentModificationException` nahi phekta, `HashMap` ke iterator ki tarah. Iteration ke dauran ka update dikhe ya na dikhe. Ise weakly consistent kehte hain. Use snapshot mat kaho. `size()` bhi tab hi program ka faisla nahi hona chahiye jab doosri threads likh rahi hon. Docs kehte hain ki `size` beech ki state ho sakti hai, monitoring ke liye theek, control ke liye nahi. Sample `size` print nahi karta. Woh `get` karta hai, `join` ke baad, ek key pe.

`Collections.synchronizedMap` poori map ek lock se wrap karta hai. Har call lock leti hai, aur iteration ko aapko khud usi lock pe rakhna padta hai. `ConcurrentHashMap` alag buckets pe likhai ko zyada saath chalane deta hai. Ek key ka atomic method phir bhi chahiye. Wrapper `merge` jaisa step nahi de deta.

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
