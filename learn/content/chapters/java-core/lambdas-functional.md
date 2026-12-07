---
title: Lambdas & Functional Interfaces
slug: lambdas-functional
section: java-core
description: Lambdas, method references, Predicate, and Function.
tags: [lambda, functional-interface]
---

## Why it matters

Abhishek, socho dukaan ka ek chhota rule hai. Price 100 se upar ho to costly. Doosra chhota kaam: price mein se 10 hatao. Teesra: naam lo aur `Hello` laga kar wapas do. In kaamon ke liye poori nayi class, naya file, naya `new`, yeh bhaari padhta hai. Lambda us chhote vyavhaar ko ek expression bana deta hai.

Is chapter mein teen sawal hain. Lambda kis class ki jagah leta hai? Arrow wala syntax compiler ko type kahan se milta hai? Method reference usi lambda ka chhota naam kab hai?

Main do program rakhunga. Pehla `Predicate` aur `Function` hai: 150 costly hai, 80 nahi, 50 mein se 10 hatane pe 40 bachta hai. Doosra aapka khud ka interface hai, ek lambda aur ek method reference, dono greeting dete hain. Output neeche hai. Pehle haan ya naa socho, phir chalao.

Backend code mein yeh roz dikhega. Filter ka rule, map ka badlav, sort ki key. Pichhle chapter mein `item -> item.name` already aa chuka hai. Aaj us arrow ko naam denge. Agle chapter mein stream isi lambda ko line mein lagayegi. Yahan lambda khud seekhna hai, stream baad mein.

## Definition

Functional interface ka ek abstract method hota hai. Lambda us method ka chhota implementation hai. Method reference woh lambda hai jo sirf ek maujood method call karta hai. Predicate<T> value test karke boolean lautaata hai. Function<T, R> T ko R banata hai. Lambda us line pe nahi chalta jahan aap use likhte ho. Woh tab chalta hai jab koi method call kare.

## Example

Brute force har chhote test ke liye named class likhta hai. Better step call pe lambda hai. Optimal form, jab lambda sirf ek method call kare, method reference hai jaise String::isBlank. Interface phir bhi wahi hai. Lambda sirf body hai. Badalte local variable ko capture karna illegal hai. Captured variable final hona chahiye ya kabhi na badle.

#### 1.2 One abstract method

Aap yeh interface pehle se jaante ho, `Comparator` ek hai. Usme order wala ek kaam hai. Isliye `item -> item.name` usme baith gaya. `Runnable` bhi aisa hi ek method `run` rakhta hai. Threads wale chapter mein woh dubara dikhega. Yahan naam itna hai: ek abstract method, to lambda uska roop le sakta hai.

#### 2.1 Parameters and arrow

Parameter ka naam aap dete ho. `price` ya `p` ya `amount`, compiler ke liye ek hi hai. Padhne wale ke liye `price` better hai. Chhota naam tab theek hai jab scope ek line ho aur matlab saaf ho. Yahan `price` rakho.

#### 2.2 Predicate and Function

`Function<T, R>` ka ek method hai: `R apply(T value)`. Input ek type, output doosri ya wahi. `tenOff` input `Integer` leta hai aur `Integer` deta hai. `tenOff.apply(50)` 50 mein se 10 hatata hai, 40 deta hai. `apply` woh method hai. Lambda `price -> price - 10` us method ka body hai.

Dono interfaces `java.util.function` mein hain. Us package mein `Consumer` bhi hai, jo value leta hai aur kuch return nahi karta, aur `Supplier`, jo bina input ke value deta hai. Is chapter ke program unhe use nahi karte. Naam pehchaan lo taaki baad ki file mein darna na pade. Aaj `Predicate` aur `Function` kaafi hain.

```java DiscountRules.java run
import java.util.function.Function;
import java.util.function.Predicate;

public class DiscountRules {
    public static void main(String[] args) {
        // Price above 100 is costly
        Predicate<Integer> costly = price -> price > 100;
        Function<Integer, Integer> tenOff = price -> price - 10;
        System.out.println(costly.test(150));
        System.out.println(costly.test(80));
        System.out.println(tenOff.apply(50));
    }
}
```

**Expected output**

```output
true
false
40
```

```bash
javac DiscountRules.java
java DiscountRules
```

`tenOff` price ko badalta nahi jo aapne variable mein rakhi ho. Woh naya number return karta hai. Is program mein `apply` ka result seedha print hota hai. Koi `int price = 50` baad mein 40 nahi ban raha. Lambda ne naya result diya. Purani 50 kahin store hi nahi thi, argument ke alawa.

#### 3.1 Class::method

Kabhi lambda sirf ek maujood method ko call karta hai, aur kuch nahi jodta. Tab method reference chhota hota hai. `GreeterDemo::hello` ka matlab hai: `GreeterDemo` class ka static method `hello` use karo. Lambda `(name) -> GreeterDemo.hello(name)` wahi kaam karta. Reference us lambda ka seedha naam hai jab shapes milte hon.

Shape milna zaroori hai. `Greeter` ka method `String greet(String name)` hai. `hello` bhi `String` leta hai aur `String` deta hai. Isliye `GreeterDemo::hello` ek `Greeter` ban sakta hai. Agar `hello` `int` leta, to yeh reference is interface mein nahi baithta. Compiler match karta hai. Aap `::` se galat method chhipa nahi sakte.

#### 3.2 Your own @FunctionalInterface

Annotation behaviour nahi banata. Interface pehle se functional hai agar abstract method ek hai. Annotation ek check hai. Sample ise laga kar batata hai ki `Greeter` jaan ke ek-method interface hai.

```java GreeterDemo.java run
@FunctionalInterface
interface Greeter {
    String greet(String name);
}

public class GreeterDemo {
    static String hello(String name) {
        return "Hello " + name;
    }

    public static void main(String[] args) {
        // Lambda and a method reference, same greeting shape
        Greeter greeter = (name) -> "Hello " + name;
        System.out.println(greeter.greet("Abhishek"));
        Greeter shorter = GreeterDemo::hello;
        System.out.println(shorter.greet("Riya"));
    }
}
```

**Expected output**

```output
Hello Abhishek
Hello Riya
```

Pehli line lambda se hai. `greet("Abhishek")` arrow ke right pe naam jodta hai. Doosri line method reference se hai. `shorter.greet("Riya")` asal mein `hello("Riya")` chalaata hai, kyunki reference usi method pe hai. Dono strings `Hello` space ke saath jodte hain. Output mein space hai. `HelloAbhishek` nahi.

`Greeter` public nahi hai. File ka public type `GreeterDemo` hai, isliye file ka naam wahi hai. Interface same file mein reh sakta hai. `hello` static hai taaki class ke naam se reference ban sake, object banaye bina. `main` bhi static hai, dono ek hi class mein hain.

> Yaad rakho: lambda tab baithta hai jab interface mein ek hi abstract method ho. Method reference wahi lambda hai jab woh seedha ek method ko call karta hai.

Agar `greet` checked exception throw karta aur `hello` use handle na kare, to reference nahi baithta. Is sample mein koi checked exception nahi hai. Jab aage koi file wala method lambda mein aaye, yeh rule yaad rahega. Abhi greeting text hai, exception nahi.

## Dry run

DiscountRules true print karta hai. Predicate ne price ya flag test kiya aur test pass hua. Lambda aur woh value dhoondo jo use mili, aur bolo true result kyun hai. GreeterDemo Hello Abhishek print karta hai. Function ya method reference ne naam se woh text banaya. Print hi call hai. Lambda pehle likhne se kuch print nahi hua.

## Common mistakes

- Yeh expect karna ki lambda usi line pe chale jahan woh likha hai.
- Lambda jo local counter badale. Variable nahi badalna chahiye.
- Ek expression ki body ke liye poori class. Yeh test ko chhupa deti hai.
- Functional interface ka type bhoolna aur phir hairaan hona ki lambda kaun sa method bharta hai.

## Summary

- **1. The problem lambdas solve.** "Kya yeh price badi hai?" Ek sawal hai, jawab `true` ya `false`.
- **2. Lambda syntax.** Ek parameter ho aur type compiler ko pata ho, to bracket aur type dono chhod sakte ho: `price -> price > 100`.
- **3. Method references.** Kabhi lambda sirf ek maujood method ko call karta hai, aur kuch nahi jodta.
- lambda tab baithta hai jab interface mein ek hi abstract method ho. Method reference wahi lambda hai jab woh seedha ek method ko call karta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Lambda poori class ki jagah kab leta hai, aur kab class behtar rehti hai?

:::answer
**Jawab:** Lambda poori class ki jagah tab leta hai jab behaviour ek chhota sawal ya ek chhota badlav ho, jaise `price > 100`, aur koi doosra method woh rule object maange.

```java TinyRuleAnswer.java run
import java.util.function.Predicate;

public class TinyRuleAnswer {
    public static void main(String[] args) {
        // one comparison is small enough for a lambda
        Predicate<Integer> costly = price -> price > 100;
        System.out.println(costly.test(150));
        System.out.println(costly.test(80));
        System.out.println(costly.test(100));
    }
}
```

**Expected output**

```output
true
false
false
```
:::

2. Functional interface ki pehchan kya hai? Default method us ginati mein aata hai ya nahi?

:::answer
**Jawab:** Functional interface ki pehchan yeh hai ki usme abstract method ek hi ho. Abstract method woh hai jiska body interface mein nahi hai. Default method us ginati mein nahi aata, kyunki uska body pehle se likha hota hai.

```java DefaultMethodAnswer.java run
@FunctionalInterface
interface PriceRule {
    boolean test(int price);

    default int floor() {
        return 100;
    }
}

public class DefaultMethodAnswer {
    public static void main(String[] args) {
        // the default method stays out of the abstract-method count
        PriceRule costly = price -> price > 100;
        System.out.println(costly.test(150));
        System.out.println(costly.floor());
    }
}
```

**Expected output**

```output
true
100
```
:::

3. `costly.test(150)` true kyun hai aur `costly.test(80)` false kyun? `test` naam kahan se aaya?

:::answer
**Jawab:** `costly.test(150)` true hai kyunki `150 > 100`. `costly.test(80)` false hai kyunki `80 > 100` nahi hai. `test` naam `Predicate` ke abstract method se aaya hai. Lambda ka arrow khud method ka naam nahi hai.

```java CostlyTestAnswer.java run
import java.util.function.Predicate;

public class CostlyTestAnswer {
    public static void main(String[] args) {
        // test is Predicate's abstract method; the lambda is only the body
        Predicate<Integer> costly = price -> price > 100;
        System.out.println(costly.test(150));
        System.out.println(costly.test(80));
    }
}
```

**Expected output**

```output
true
false
```
:::

## Interview Q&A

:::qa
Lambda kis problem ko chhota karta hai?
---
Chhota behaviour, jaise "kya price 100 se badi hai", pehle ek poori class maangta tha agar kisi method ko woh rule object ki tarah chahiye tha. Lambda wahi rule ek expression mein likh deta hai. `price -> price > 100` padhte hi kaam dikhta hai. Lambda har class ki jagah nahi hai.
:::

:::qa
Functional interface kya hota hai?
---
Aisa interface jisme abstract method ek ho. Lambda usi method ka body banta hai. Do abstract methods hon to compiler choose nahi kar sakta, isliye lambda nahi baithta. `Predicate` ka abstract method `test` hai. `Function` ka `apply` hai. `Greeter` ka `greet` hai.
:::

:::qa
Predicate aur Function ka farak kya hai?
---
`Predicate<T>` haan ya naa deta hai. Method `test` hai. `costly.test(150)` true hai kyunki 150 bada hai 100 se. `costly.test(80)` false hai. Yeh filter jaisa sawal hai. Agle chapter mein stream isi tarah ki condition use karegi. `Function<T, R>` ek value ko doosri value mein badalta hai. Method `apply` hai. `tenOff.apply(50)` 40 deta hai.
:::

:::qa
Method reference kab lambda se better padhta hai?
---
Jab lambda sirf ek maujood method ko call karta ho aur aage peeche kuch na jodta ho. `GreeterDemo::hello` wahi hai jo `(name) -> GreeterDemo.hello(name)`. Shapes milni chahiye: `hello` bhi `String` leta hai aur `String` deta hai, jaise `greet`. Jab expression mein aur kaam ho, jaise string jodna aur phir kaatna, tab lambda rakho.
:::

:::qa
@FunctionalInterface kyun lagate hain?
---
Taaki interface ek abstract method wala rahe. Aap doosra abstract method jodte ho to compile rukta hai. Bina annotation ke interface phir bhi ban sakta hai, lekin lambda baad mein nahi baithega aur error itna seedha nahi hoga. Annotation ek check hai, naya behaviour nahi. `Greeter` pe yeh annotation sample mein laga hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Lambda expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
2. [Method references](https://docs.oracle.com/javase/tutorial/java/javaOO/methodreferences.html)
3. [Predicate](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Predicate.html)
4. [Function](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/Function.html)
5. [Functional interfaces](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/function/package-summary.html)
6. [Nested classes](https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html)
