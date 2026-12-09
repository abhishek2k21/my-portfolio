---
title: Functional interfaces
slug: functional-interfaces
section: java-core
description: Predicate, Function, Consumer, aur Supplier library ke one-method interfaces hain, aur lambda unme se ek ko target karta hai.
tags: [predicate, function, consumer, supplier]
template: concept
---

## Why it matters

Ab tak har lambda ke liye file mein interface likhna padta tha. Library ke paas woh chaar shapes hain jo aap baar baar banate ho. Test, conversion, action, aur value ka supplier. Unka naam hone se method `Predicate<Integer>` keh sakti hai. Koi bhi caller `marks -> marks >= 40` de sakta hai. Interviewer woh chaar chahta hai. Woh ek abstract method chahta hai, mota interface nahi. Asli job mein filter jo baad ki stream ko mile, aaj predicate ki tarah likha jaata hai.

## Definition

Functional interface ki exactly ek abstract method hoti hai. `Predicate<T>` value test karta hai aur `boolean` deta hai. `Function<T, R>` `T` ko `R` banata hai. `Consumer<T>` value leta hai aur kuch return nahi karta. `Supplier<T>` value deta hai aur kuch nahi leta. English mein inko functional interfaces kehte hain. Chhota example: `marks -> marks >= 40` 86 pe true hai, aur 30 pe false.

## How it works

### Chaar

`Predicate<Integer> pass = marks -> marks >= 40` method `boolean test(T)` se milta hai. `pass.test(86)` true hai. `pass.test(30)` false hai. Type argument input hai. Output ka type argument nahi hai. Output hamesha `boolean` hota hai.

`Function<String, Integer> len = text -> text.length()` method `R apply(T)` se milta hai. Pehla type argument input hai. Doosra result hai. `len.apply("Meera")` 5 hai. Jo function wahi type return kare, woh phir bhi `Function` hai. Koi khaas naam zaroori nahi.

`Consumer<String> say = text -> System.out.println(text)` method `void accept(T)` se milta hai. Yeh action hai. Sample ise guest naam print karne ke liye use karta hai. Consumer jo sirf print kare, theek hai. Consumer jo fee bhi return kare, galat type hai. Woh `Function` hai.

`Supplier<String> guest = () -> "guest"` method `T get()` se milta hai. Input nahi hai. `Optional` ka `orElseGet` supplier lega optional chapter mein. Fallback tab nahi banta jab value maujood ho. Yahan `guest.get()` sirf word return karta hai.

Yeh chaar `java.util.function` mein rehte hain. Aap interfaces nahi likhte. Aap lambdas likhte ho. Interface pe default method, jaise `Predicate.and`, doosri abstract method nahi hoti. Single abstract method lambda ko legal banati hai. `and` dono tests ko jodta hai. `test` hi abstract method rehti hai. Compiler default method ko dusri abstract method nahi maanta. Isliye lambda ab bhi legal hai.

In chaar mein se ek method pass karna hai. Poori class likhne ki zaroorat nahi. Jo shape in chaar mein se nahi hai, jaise do numbers lekar teesra number, woh aapka apna interface hai. Use `Function` ke naam se mat chhupao. Naam se pata chalna chahiye ki call kya karti hai.

### Ek baar ke liye paanchva mat banao

Agar shape test, convert, accept, ya supply hai, yeh chaar use karo. Domain ka naam maayne rakhe to lambda chapter ka `Greeting` ab bhi sahi hai. `hello` us call site pe zyada kehta hai jahan logon ko greet karte ho. `Function<String, String>` itna nahi kehta. Library types behaviour pass karne ke liye hain. Aapke types program ke nouns hain.

| | Predicate | Function | Consumer | Supplier |
| --- | --- | --- | --- | --- |
| Kya hai | Test | Conversion | Action | Source |
| Syntax | `marks -> marks >= 40` | `text -> text.length()` | `text -> System.out.println(text)` | `() -> "guest"` |
| Kab use karo | Value rakhna ya hatana | Ek type ko doosri banana | Print ya save, result nahi | Value jab poocha jaaye |
| Speed ya memory | `test` ki ek call | `apply` ki ek call | `accept` ki ek call | `get` ki ek call |
| Common pitfall | Number return karna boolean ki jagah | Jab result na chahiye tab use karna | Jab result chahiye tab use karna | Mehngi value pehle bana dena |

Shape se milao. Boolean predicate hai. Badli hui value function hai. Side effect consumer hai. Der se mili value supplier hai.

## Example

Chaaron, ek program. Chaar lines guess karo.

```java PredUse.java run
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class PredUse {
    public static void main(String[] args) {
        // four shapes, four library interfaces
        Predicate<Integer> pass = marks -> marks >= 40;
        Function<String, Integer> len = text -> text.length();
        Consumer<String> say = text -> System.out.println(text);
        Supplier<String> guest = () -> "guest";
        System.out.println(pass.test(86));
        System.out.println(pass.test(30));
        System.out.println(len.apply("Meera"));
        say.accept(guest.get());
    }
}
```

**Expected output**

```output
true
false
5
guest
```

`test(86)` true hai. 86, 40 se kam nahi hai. `test(30)` false hai. 30 pass line se neeche hai. `Meera` ke paanch letters hain. `apply` 5 deta hai. Supplier `"guest"` tab banata hai jab `get` chale. Consumer use print karta hai. `say.accept` kuch return nahi karta. Isliye use `println` nahi diya jaata. Print consumer ke andar hai.

`and` default method hai. Dono tests pass hon to result true hai.

```java PassAnd.java run
import java.util.function.Predicate;

public class PassAnd {
    public static void main(String[] args) {
        // and is default; test is still the one abstract method
        Predicate<Integer> pass = marks -> marks >= 40;
        Predicate<Integer> room = marks -> marks < 100;
        System.out.println(pass.and(room).test(86));
        System.out.println(pass.and(room).test(30));
    }
}
```

**Expected output**

```output
true
false
```

86 dono tests par khara hai. 40 se bada hai, aur 100 se chhota hai. 30 pehle test par girta hai. Isliye `and` false hai. `and` doosri abstract method nahi hai. Lambda ab bhi `test` se milta hai.

Khud try karo. `pass.test(40)` `marks >= 40` use karta hai. Boolean kya hai?

:::answer
true. 40, 40 se chhota nahi hai. Predicate >= hai, isliye pass mark khud pass hai. Program mein 30 false tha. Method test hai, apply nahi.
:::

## Common mistakes

- `Consumer` jisse aap fee return ki ummeed rakho. Woh `Function` hai.
- `Predicate` jo number return kare. `test` boolean deta hai.
- Predicate pe `apply` call karna. Method ka naam `test` hai.
- Supplier jiska parameter ho. `get` kuch nahi leta. Lambda `()` hai.
- Apna `Predicate` interface likhna aur library wala chhoot jana.
- Interface pe do abstract methods rakhna aur phir bhi lambda ki ummeed.

## Summary

- **Ek method.** Functional interface ki ek abstract method hoti hai. Default methods nahi ginti.
- **Predicate.** `test` boolean deta hai. Rakhne ya hatane ke liye.
- **Function.** `apply` badalta hai. Pehle input type, phir result type.
- **Consumer.** `accept` kuch karta hai aur kuch return nahi karta.
- **Supplier.** `get` kuch nahi leta aur poochne pe value deta hai.

Aage `String::length` wahi function hai bina `text -> text.length()` likhe. Woh method reference hai.

## Practice

1. `pass` `marks -> marks >= 40` hai. `test(86)` aur `test(30)` kya print karte hain?

:::answer
true aur false. 86 kam se kam 40 hai. 30 nahi. Predicate marks return nahi karta. test boolean deta hai. Function number deta. Yeh nahi deta.
:::

2. `len` `Function<String, Integer>` hai, `text -> text.length()`. `apply("Meera")` kya return karta hai?

:::answer
5. apply String leta hai aur Integer length return karta hai. Meera ke paanch characters hain. Type arguments pehle input, phir result. Predicate is lambda ki tarah compile nahi hota, kyunki length boolean nahi hai.
:::

## Interview Q&A

:::qa
Interface functional kaise banta hai?
---
Exactly ek abstract method. Predicate ke paas test hai, Function ke paas apply, Consumer ke paas accept, Supplier ke paas get. Default method jaise Predicate pe and doosri abstract method nahi, isliye lambda legal rehta hai. Do abstract methods ka matlab class likho, lambda nahi. Kuch code jo ise mark kare, woh optional hai. Abstract methods ki ginti hi rule hai.
:::

:::qa
Predicate Function se kab chuno?
---
Jab result boolean ho jo test ki tarah use ho. marks >= 40 student ko rakhta ya hatata hai. Function conversion hai: naam se length, String se Integer. Number chahiye to Function. Haan ya na chahiye to Predicate. Consumer woh case hai jiska result nahi. Supplier woh case hai jiska input nahi. Shape se milana hi chunav hai.
:::

:::qa
Supplier missing value ke liye kyun maayne rakhta hai?
---
guest.get() lambda tab chalata hai jab aap poocho. Agar aap String fallback = "guest" jaldi likho, aap use tab bhi banate ho jab asli naam maujood ho. Optional.orElseGet Supplier leta hai taaki fallback sirf tab chale jab optional khali ho. Yeh chapter get seedha call karta hai taaki chaar methods dikhein. Optional chapter supplier ko der wale branch ki tarah use karega.
:::

:::qa
Kya har lambda java.util.function use kare?
---
Nahi. Greeting.hello batata hai program kya karta hai. Function<String, String> sirf yeh kehta hai ki string string banti hai. Library types tab use karo jab test ya conversion us method ko do jo aapka domain na jaane. Apna interface tab jab naam hi point ho. Dono functional interfaces hain. Lambda ko farak nahi padta kis package ne unhe declare kiya.
:::

:::qa
Kaun se method naam yaad rakhne hain?
---
Predicate.test, Function.apply, Consumer.accept, Supplier.get. Inhe milana compile error hai, jo kaam aata hai. say.accept print karta hai. Aap accept call ko println nahi dete, kyunki accept void return karta hai. len.apply length deta hai jo print kar sako. pass.test boolean deta hai. guest.get string deta hai. Naam type ka hissa hain.
:::
