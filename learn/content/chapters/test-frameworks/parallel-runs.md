---
title: "Parallel Runs"
slug: parallel-runs
section: test-frameworks
description: "junit.jupiter.execution.parallel.enabled=true tests ko saath chala sakta hai. Har test apna result store karta hai. Shared counter race karta hai."
tags: ["parallel", "junit", "result"]
code: none
template: concept
---

## Why it matters

Agar test suite lambi ho to ek ke baad ek tests chalane mein bahut time lagta hai, isliye teams parallel mode on kar deti hain. Par agar us mode mein do tests ek hi shared counter badhayein, to dono ek hi purani value padh kar ek doosre ko overwrite kar sakte hain—kabhi result `2` aayega aur kabhi `1`. Interviews mein poochha jaata hai ki parallel property kahan likhte hain aur shared state kyun toot-ti hai, kyunki asli job mein har test apna local result rakhta hai taaki koi aur test use badal na sake.

## Definition

Parallel execution ka matlab hai ki JUnit kai test methods ko ek ke baad ek ke bajaye ek saath chala sakta hai. `junit-platform.properties` mein `junit.jupiter.execution.parallel.enabled=true` is mode ko on karta hai, aur har test apna result alag rakhta hai taaki shared counter jaisi race condition na bane.

Chhota example: `cardA` apni local variable mein `"a"` rakhta hai aur `cardB` `"b"`—dono ek saath chalne par bhi ek doosre ko nahi chhoote.

## How it works

### Property mode kholti hai

JUnit default mein tests ko ek ke baad ek chalata hai. Parallel tab chalta hai jab aap use maango. Maang `src/test/resources/junit-platform.properties` mein ek line hai.

```
junit.jupiter.execution.parallel.enabled=true
```

`true` parallel support on karta hai, aur uske saath `junit.jupiter.execution.parallel.mode.default=concurrent` likhne se methods sach mein ek saath chalte hain—bina is doosri line ke `enabled=true` hone par bhi methods ek ke baad ek hi chalenge kyunki default mode `same_thread` hota hai. Is file ko `src/test/resources/` mein rakho taaki production JAR mein na jaaye aur JUnit ise load kar sake; galat folder mein rakhne par parallel mode chupchaap off hi rehta hai.

### Shared counter race karta hai

Maan lo dono tests ek shared `static int counter` pe `counter++` karte hain: ek thread mein pehle `1` aur phir `2` banta hai, par do threads ek saath chalne par dono purana `0` padh kar `1` likh sakte hain. Isse bina code badle test kabhi pass aur kabhi fail hota hai—isi ko race condition kehte hain.

Shared counter isliye fail hota hai kyunki parallel threads ek hi shared memory ko ek saath chhooti hain. JUnit har test ke liye naya class object banata hai, par `static` field object se bahar hoti hai isliye naya object use nahi bacha sakta. Seedha rule yahi hai: har test ka result usi method ke local variable mein rakho.

### Har test apna result rakhta hai

`cardA` ke andar `String result = "a"` ek local variable hai jise `cardB` na dekh sakta hai aur na badal sakta hai, aur `assertEquals("a", result)` seedha usi local value ko check karta hai. Ek test ka result doosre test ko kabhi mat do—parallel mode mein ho sakta hai doosra test pehle wale ke khatam hone se pehle hi chal pade. Pehle results ko independent rakho, tabhi parallel execution tez aur bharosemand hoti hai.

| | Local result | Shared counter |
| --- | --- | --- |
| Kya hai | Method ke andar ek variable | `static int` jo dono badalte hain |
| Syntax | `String result = "a"` | `counter++` |
| Kab use karo | Parallel mode on ho | Kabhi nahi, jab do tests saath chalen |
| Speed ya memory | Ek chhoti string, koi lock nahi | Do likhaai ek number pe |
| Common pitfall | Result ko static bana dena | Aakhri number ko hamesha 2 maan lena |

Local result chuno, kyunki parallel mode mein wahi value doosre test se safe rehti hai. Shared counter kabhi 2 dikhta hai aur kabhi 1.

`enabled=true` suite ko tez kar sakta hai, kyunki intezaar ek line mein nahi rehta. Tez tabhi sach hai jab tests ek doosre ki memory na chhooen. Race wali suite tez bhi hai aur jhoothi bhi. Pehle result alag rakho, phir property on karo.

## Example

Properties file aur test neeche hain. Test koi thread start nahi karta. Woh result store karta hai.

```
junit.jupiter.execution.parallel.enabled=true
junit.jupiter.execution.parallel.mode.default=concurrent
```

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class OwnResult {
    @Test
    void cardA() {
        String result = "a";
        assertEquals("a", result);
    }

    @Test
    void cardB() {
        String result = "b";
        assertEquals("b", result);
    }
}
```

`cardA` sirf `"a"` rakhta hai. `cardB` sirf `"b"` rakhta hai. Dono local hain. Koi static counter nahi hai.

Neeche wali lines ek lesson sample hain. Kaun sa naam pehle hai, yeh guess karo.

```output
cardB: pass
cardA: pass
```

Sample mein `cardB` pehle hai. Dono pass hain, kyunki har ek ne apna result dekha. Agli run pe order ulat sakta hai. Result `"a"` aur `"b"` ulat nahi hote, kyunki woh share nahi hote. Yeh kisi company ki timing report nahi hai.

Khud try karo. Dono methods ek `static int counter` ko `++` karenge aur aakhri value 2 expect karenge. Parallel mode mein woh expect kyun pakka nahi?

:::answer
Do threads purana 0 padh sakte hain aur dono 1 likh sakte hain. Aakhri value 2 bhi ho sakti hai aur 1 bhi. Test kabhi pass hota hai aur kabhi fail, bina body ke rule badle. Local string yeh race nahi karti, kyunki doosra method use dekhta hi nahi.
:::

## Common mistakes

- `static int counter` ko do tests se badalna aur hamesha 2 expect karna.
- Parallel on karke `System.out` ke order ko saboot maan lena.
- Properties file ko `src/main/resources` mein rakh dena.
- Sirf `enabled=true` likhna aur `mode.default=concurrent` bhool jaana.
- Ek test ka result doosre test ko return karke dena.

## Summary

- **Property.** `junit.jupiter.execution.parallel.enabled=true` parallel mode kholta hai.
- **Mode.** `mode.default=concurrent` methods ko saath chalne deta hai.
- **Local result.** `cardA` `"a"` rakhta hai aur `cardB` `"b"` rakhta hai.
- **Race.** Shared `counter++` kabhi 2 hota hai aur kabhi 1.
- **No print order.** Yahan koi thread print nahi karta, kyunki print ka order race karta hai.

Agla chapter TestNG hai. Wahan `@Test(priority = 1, groups = "smoke")` method pe lagta hai, aur JUnit tag se farak dikhta hai.

## Practice

1. `enabled=true` ke baad `mode.default` `concurrent` kyun likhte ho?

:::answer
enabled true runner ko parallel ki ijazat deta hai. Default mode same_thread ho to methods phir bhi ek ke baad ek chal sakte hain. concurrent methods ko saath chalne deta hai. Dono lines junit-platform.properties mein test resources ke andar rehti hain. Galat folder pe runner file dekhta hi nahi.
:::

2. `cardA` ka result `cardB` kyun nahi badal sakta?

:::answer
result ek local string hai. cardB us variable ko dekh nahi sakta. assertEquals usi method ki string se compare karta hai. Static counter is protection ko todta hai, kyunki static naya object banne pe bhi share rehta hai. Is test mein koi static field nahi hai.
:::

## Interview Q&A

:::qa
Parallel execution JUnit 5 mein kaise on hota hai?
---
src/test/resources/junit-platform.properties mein junit.jupiter.execution.parallel.enabled=true likhte ho. Methods ko saath chalne ke liye mode.default=concurrent bhi likhte ho. Bina doosri line ke default same_thread reh sakta hai. File test resources mein rehti hai, main resources mein nahi. Runner us file ko test ke waqt padhta hai.
:::

:::qa
Shared counter parallel mode mein kyun toot jaata hai?
---
Do tests ek static int ko increment karte hain. Do threads purana value padh sakte hain aur dono wahi naya value likh sakte hain. Aakhri number 2 bhi ho sakta hai aur 1 bhi. Test kabhi pass hota hai aur kabhi fail. JUnit har test ka naya object banata hai, par static us object se bahar hota hai. Isliye counter share rehta hai.
:::

:::qa
cardA aur cardB result ko kaise alag rakhte hain?
---
Har method apni local string store karta hai. cardA "a" rakhta hai aur assertEquals("a", result) usi se compare karta hai. cardB "b" rakhta hai. Doosra method pehli string dekh nahi sakta. Saath chalne pe bhi "a" "b" nahi banta. Koi Thread start nahi hota aur koi print order saboot nahi hai.
:::

:::qa
Test ka result doosre test ko return kyun nahi karte?
---
Doosra test us return pe tike to parallel mode mein return abhi aaya hi na ho. Order ka bharosa kam ho jaata hai. Pichhla rule yahin bhi hai: ek test doosre ka result nahi padhta. Local assert apne store kiye hue value pe khada rehta hai. Shared return wahi race hai jo counter mein thi.
:::
