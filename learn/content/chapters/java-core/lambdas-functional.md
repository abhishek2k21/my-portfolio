---
title: Lambdas & Functional Interfaces
slug: lambdas-functional
section: java-core
description: Lambdas, method references, Predicate, and Function.
tags: [lambda, functional-interface]
---

## Introduction

Abhishek, socho dukaan ka ek chhota rule hai. Price 100 se upar ho to costly. Doosra chhota kaam: price mein se 10 hatao. Teesra: naam lo aur `Hello` laga kar wapas do. In kaamon ke liye poori nayi class, naya file, naya `new`, yeh bhaari padhta hai. Lambda us chhote vyavhaar ko ek expression bana deta hai.

Is chapter mein teen sawal hain. Lambda kis class ki jagah leta hai? Arrow wala syntax compiler ko type kahan se milta hai? Method reference usi lambda ka chhota naam kab hai?

Main do program rakhunga. Pehla `Predicate` aur `Function` hai: 150 costly hai, 80 nahi, 50 mein se 10 hatane pe 40 bachta hai. Doosra aapka khud ka interface hai, ek lambda aur ek method reference, dono greeting dete hain. Output neeche hai. Pehle haan ya naa socho, phir chalao.

Backend code mein yeh roz dikhega. Filter ka rule, map ka badlav, sort ki key. Pichhle chapter mein `item -> item.name` already aa chuka hai. Aaj us arrow ko naam denge. Agle chapter mein stream isi lambda ko line mein lagayegi. Yahan lambda khud seekhna hai, stream baad mein.

## 1. The problem lambdas solve

:::company
name: Amazon
hi: Ek system jaise Amazon ek discount rule ko chhoti lambda ki tarah likhe, poori nayi class ke bina. Yeh Amazon ka internal code nahi hai.
en: A system like Amazon's could write a discount rule as a lambda, without a whole new class. This is an analogy, not Amazon's source.
:::

:::steps
title: A small discount rule
subtitle: Jaise Amazon price wale rule ko lambda mein likhe
nodes: Price | Lambda | Answer
captions: 150 | rule | true
pill: ok | one method
step: 1. Rule chhota hai | Poori nayi class ke bina expression | focus: 0
step: 2. Ek abstract method | Lambda usi method ki body hai | focus: 1
step: 3. Answer | Yeh node Answer hai. Picture mein iska kaam true hai. | focus: 2
:::

### 1.1 A tiny behaviour

:::steps
title: A tiny behaviour
subtitle: Jaise A tiny behaviour ko chhote example se trace karo
nodes: true | false | price -> price > 100 | price -> price - 10
captions: shuru | check | result | edge
pill: ok | trace
step: 1. true | Ek behaviour ek sawal ya ek badlav hai. | focus: 0
step: 2. false | "Kya yeh price badi hai?" Ek sawal hai, jawab ya . | focus: 1
step: 3. price -> price > 100 | "Is price mein se 10 hatao." Ek badlav hai, jawab naya number. | focus: 2
step: 4. price -> price - 10 | "Is naam ko hello bolo." Ek badlav hai, jawab naya text. | focus: 3
:::

Ek behaviour ek sawal ya ek badlav hai. "Kya yeh price badi hai?" Ek sawal hai, jawab `true` ya `false`. "Is price mein se 10 hatao." Ek badlav hai, jawab naya number. "Is naam ko hello bolo." Ek badlav hai, jawab naya text. In teeno ko ek method mein likh sakte ho. Woh kaafi hai jab aap hi us method ko call karte ho.

Baat tab badalti hai jab koi doosra method aapse rule maange. Sort maangta hai comparator. Baad mein stream maangegi filter. Woh methods aapse ek object maangte hain jiske andar woh chhota behaviour ho. Purana tarika yeh tha ki aap ek class likho, ek method likho, object banao, aur woh object de do. Class ka naam sochna padta hai ek line ke kaam ke liye. File bhi badh jaati hai. Padhte waqt behaviour chhup jaata hai, class ke naam ke peeche.

Lambda wahi behaviour hai, bina naye type ke naam ke. `price -> price > 100` padh kar saaf hai: price lo, dekho kya woh 100 se badi hai. `price -> price - 10` padh kar saaf hai: price lo, 10 kam karke do. Jo kaam ek method call jitna hai, uske liye yeh form kaafi hai. Jo kaam dus fields aur dus methods maange, uske liye class ab bhi sahi hai. Lambda class ka replacement nahi hai. Lambda chhoti behaviour ka form hai.

Local variable jo lambda use kare, woh badalna nahi chahiye uske baad. Use effectively final kehte hain. Aap `int limit = 100` likho aur lambda `price > limit` kare, yeh chalega jab tak aap `limit` ko dubara assign na karo. Assign kar doge to compiler rok dega. Field badal sakti hai. Local variable jo lambda ne pakda hai, woh nahi. Is chapter ke programs naya assign nahi karte, isliye yeh rukawat aati nahi. Jab aaye, to naya variable banao, purane ko mat badlo.

### 1.2 One abstract method

Lambda tabhi kisi type mein baithta hai jab us type ka ek hi abstract method ho. Us type ko functional interface kehte hain. Abstract method woh hai jiska body interface mein nahi hai. Lambda usi ek method ka body ban jaata hai. Do abstract methods hon to compiler poochega: yeh lambda kaun sa bhare? Woh decide nahi kar sakta. Isliye rule ek hai.

Aap yeh interface pehle se jaante ho, `Comparator` ek hai. Usme order wala ek kaam hai. Isliye `item -> item.name` usme baith gaya. `Runnable` bhi aisa hi ek method `run` rakhta hai. Threads wale chapter mein woh dubara dikhega. Yahan naam itna hai: ek abstract method, to lambda uska roop le sakta hai.

Default methods aur static methods is ginati mein nahi aate. Woh body rakhte hain. Interface mein kai default methods ho sakti hain, aur abstract phir bhi ek ho, to lambda chalega. `@FunctionalInterface` lagane ka maksat yahi check hai. Woh agle section mein khulega, jab aap apna interface likhoge. Bina annotation ke bhi rule wahi hai. Annotation compiler se woh rule check karwata hai.

Purani anonymous class wahi ek method likhti thi, `new Predicate<Integer>() { ... }` ke andar `test`. Lambda usi `test` ko chhota likhta hai. Output same ho sakta hai. Padhai mein lambda chhota hai, isliye yahi use karenge. Anonymous class ko bhoolne ki cheez mat samajhna. Purana code usme milega. Naya chhota rule lambda mein likhna.

## 2. Lambda syntax

:::company
name: Amazon
hi: Ek system jaise Amazon ek discount rule ko chhoti lambda ki tarah likhe, poori nayi class ke bina. Yeh Amazon ka internal code nahi hai.
en: A system like Amazon's could write a discount rule as a lambda, without a whole new class. This is an analogy, not Amazon's source.
:::

:::steps
title: Test, then take ten off
subtitle: Jaise Amazon pehle costly pooche, phir das rupaye hataye
nodes: Costly | Arrow | Ten off
captions: test | -> | apply
pill: ok | typed
step: 1. 150 costly hai | test true deta hai | focus: 0
step: 2. 50 se das hatao | apply 40 deta hai | focus: 1
step: 3. Ten off | Yeh node Ten off hai. Picture mein iska kaam apply hai. | focus: 2
:::

### 2.1 Parameters and arrow

:::steps
title: Parameters and arrow
subtitle: Jaise Parameters and arrow ko chhote example se trace karo
nodes: -> | price -> price > 100 | () -> "Hello" | (name) -> "Hello " + name
captions: shuru | check | result | edge
pill: ok | trace
step: 1. -> | Uske left pe parameter hain. | focus: 0
step: 2. price -> price > 100 | Ek parameter ho aur type compiler ko pata ho, to bracket aur type dono chhod sakte ho: . | focus: 1
step: 3. () -> "Hello" | Do parameter hon to bracket chahiye. | focus: 2
step: 4. (name) -> "Hello " + name | Zero parameter ho to khaali bracket: . | focus: 3
:::

Arrow `->` hai. Uske left pe parameter hain. Uske right pe kaam hai. Ek parameter ho aur type compiler ko pata ho, to bracket aur type dono chhod sakte ho: `price -> price > 100`. Do parameter hon to bracket chahiye. Zero parameter ho to khaali bracket: `() -> "Hello"`. Sample mein greeting wale lambda pe bracket hain, `(name) -> "Hello " + name`, ek parameter ke saath bhi bracket sahi hain. Dono forms ek parameter pe chalte hain.

Right side ek expression ho to `return` aur curly braces nahi chahiye. Expression ki value hi return hai. `price > 100` ek boolean hai. `price - 10` ek number hai. `"Hello " + name` ek String hai. Jab body mein do statements hon, tab braces lagte hain aur value wapas bhejni ho to `return` likhte ho. Is chapter ke programs ek expression se kaam chala lete hain. Braces tab jab log likhna ho ya do lines hon.

Type aap likh bhi sakte ho: `(Integer price) -> price > 100`. Jab compiler type pehle se jaanta ho, to likhna extra hai. Woh type kahan se aata hai? Variable ke left se. `Predicate<Integer> costly` bol chuka hai ki input `Integer` hai aur result boolean hai. Lambda ko dobara `Integer` likhne ki zaroorat nahi. Agar aap lambda ko kisi variable mein na daalo aur compiler ke paas koi target type na ho, to woh arrow akela compile nahi hoga. Lambda ko ek functional type chahiye.

Parameter ka naam aap dete ho. `price` ya `p` ya `amount`, compiler ke liye ek hi hai. Padhne wale ke liye `price` better hai. Chhota naam tab theek hai jab scope ek line ho aur matlab saaf ho. Yahan `price` rakho.

### 2.2 Predicate and Function

`Predicate<T>` ka ek method hai: `boolean test(T value)`. Yeh haan ya naa wala behaviour hai. `costly` ek `Predicate<Integer>` hai. `costly.test(150)` poochta hai kya 150 bada hai 100 se. Haan, `true`. `costly.test(80)` naa, `false`. `test` woh abstract method hai jise lambda ne bhara. Aap `test` hi call karte ho. Arrow khud method ka naam nahi hai.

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

150 bada hai 100 se, isliye pehli line `true` hai. 80 chhota hai, doosri line `false` hai. 50 minus 10 barabar 40 hai, teesri line wahi hai. `test` aur `apply` alag naam hain kyunki interfaces alag hain. Dono lambdas ko ek doosre mein mat daalna. `Predicate` wala lambda boolean deta hai. `Function` wala number. Variable ka type yeh check karta hai.

```bash
javac DiscountRules.java
java DiscountRules
```

`tenOff` price ko badalta nahi jo aapne variable mein rakhi ho. Woh naya number return karta hai. Is program mein `apply` ka result seedha print hota hai. Koi `int price = 50` baad mein 40 nahi ban raha. Lambda ne naya result diya. Purani 50 kahin store hi nahi thi, argument ke alawa.

## 3. Method references

:::company
name: Amazon
hi: Ek system jaise Amazon ek discount rule ko chhoti lambda ki tarah likhe, poori nayi class ke bina. Yeh Amazon ka internal code nahi hai.
en: A system like Amazon's could write a discount rule as a lambda, without a whole new class. This is an analogy, not Amazon's source.
:::

:::steps
title: Greeting by method name
subtitle: Jaise Amazon greeting ko method ke naam se jode
nodes: Name | Reference | Hello
captions: Riya | ::hello | text
pill: ok | same shape
step: 1. Lambda greeting likhe | Hello aur naam judte hain | focus: 2
step: 2. Reference wahi method hai | Shape mile to :: baithta hai | focus: 1
step: 3. Name | Yeh node Name hai. Picture mein iska kaam Riya hai. | focus: 0
:::

### 3.1 Class::method

:::steps
title: Class::method
subtitle: Jaise Class::method ko chhote example se trace karo
nodes: GreeterDemo::hello | GreeterDemo | hello | (name) -> GreeterDemo.hello(
captions: shuru | check | result | edge
pill: ok | trace
step: 1. GreeterDemo::hello | Kabhi lambda sirf ek maujood method ko call karta hai, aur kuch nahi jodta. | focus: 0
step: 2. GreeterDemo | Tab method reference chhota hota hai. | focus: 1
step: 3. hello | ka matlab hai: class ka static method use karo. | focus: 2
step: 4. (name) -> GreeterDemo.hello( | Reference us lambda ka seedha naam hai jab shapes milte hon. | focus: 3
:::

Kabhi lambda sirf ek maujood method ko call karta hai, aur kuch nahi jodta. Tab method reference chhota hota hai. `GreeterDemo::hello` ka matlab hai: `GreeterDemo` class ka static method `hello` use karo. Lambda `(name) -> GreeterDemo.hello(name)` wahi kaam karta. Reference us lambda ka seedha naam hai jab shapes milte hon.

Shape milna zaroori hai. `Greeter` ka method `String greet(String name)` hai. `hello` bhi `String` leta hai aur `String` deta hai. Isliye `GreeterDemo::hello` ek `Greeter` ban sakta hai. Agar `hello` `int` leta, to yeh reference is interface mein nahi baithta. Compiler match karta hai. Aap `::` se galat method chhipa nahi sakte.

Static method pe class ka naam aata hai, phir `::`, phir method ka naam. Object ka method ho to us object ka naam `::` ke left pe aa sakta hai. Constructor ke liye `ClassName::new` hota hai. Is program mein sirf static form hai, kyunki `hello` static hai. Teeno naam yaad rakhne hain, use abhi ek hi karna hai.

Method reference tab padhta hai jab method ka naam khud behaviour bata de. `hello` greeting hai, isliye reference saaf hai. Jab lambda ke andar thodi aur likhai ho, jaise `"Hello " + name` ko upper case karna, tab reference chhota nahi padta. Lambda rakho. Chhota form tab lo jab woh zyada saaf ho, har jagah nahi.

### 3.2 Your own @FunctionalInterface

:::steps
title: Your own @FunctionalInterface
subtitle: Jaise Your own @FunctionalInterface ko chhote example se trace karo
nodes: Greeter | greet | @FunctionalInterface | greet("Abhishek")
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Greeter | Aap apna interface likh sakte ho. | focus: 0
step: 2. greet | compiler se kehta hai: is interface mein abstract method ek hi rehna chahiye. | focus: 1
step: 3. @FunctionalInterface | Aap kal ek doosra abstract method jod doge to yeh file compile nahi hogi. | focus: 2
step: 4. greet("Abhishek") | Bina annotation ke doosra method compile ho sakta hai, aur phir lambda baithna band ho jayega, error ka sentence kam saaf hoga. | focus: 3
:::

Aap apna interface likh sakte ho. `Greeter` mein ek method hai, `greet`. `@FunctionalInterface` compiler se kehta hai: is interface mein abstract method ek hi rehna chahiye. Aap kal ek doosra abstract method jod doge to yeh file compile nahi hogi. Bina annotation ke doosra method compile ho sakta hai, aur phir lambda baithna band ho jayega, error ka sentence kam saaf hoga. Annotation woh galti turant dikhata hai.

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

## Summary

- **1. The problem lambdas solve.** "Kya yeh price badi hai?" Ek sawal hai, jawab `true` ya `false`.
- **2. Lambda syntax.** Ek parameter ho aur type compiler ko pata ho, to bracket aur type dono chhod sakte ho: `price -> price > 100`.
- **3. Method references.** Kabhi lambda sirf ek maujood method ko call karta hai, aur kuch nahi jodta.
- lambda tab baithta hai jab interface mein ek hi abstract method ho. Method reference wahi lambda hai jab woh seedha ek method ko call karta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Lambda poori class ki jagah kab leta hai, aur kab class behtar rehti hai?

:::answer
Sawal ke sample se shuru karo. Arrow wala syntax compiler ko type kahan se milta hai? Method reference usi lambda ka chhota naam kab hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. Functional interface ki pehchan kya hai? Default method us ginati mein aata hai ya nahi?

:::answer
Sawal ke sample se shuru karo. Lambda tabhi kisi type mein baithta hai jab us type ka ek hi abstract method ho. Us type ko functional interface kehte hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `costly.test(150)` true kyun hai aur `costly.test(80)` false kyun? `test` naam kahan se aaya?

:::answer
`costly.test(150)`, `costly.test(80)`, `test` se shuru karo. `Predicate<T>` ka ek method hai: `boolean test(T value)`. `costly.test(150)` poochta hai kya 150 bada hai 100 se. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `tenOff.apply(50)` 40 kyun deta hai? `apply` aur `test` ek doosre ki jagah kyun nahi chal sakte?

:::answer
`tenOff.apply(50)`, `apply`, `test` se shuru karo. 150 bada hai 100 se, isliye pehli line `true` hai. 50 minus 10 barabar 40 hai, teesri line wahi hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `GreeterDemo::hello` lambdas se chhota kab hai? Method ke parameter match na karein to kya hoga?

:::answer
`GreeterDemo::hello` se shuru karo. Kabhi lambda sirf ek maujood method ko call karta hai, aur kuch nahi jodta. `GreeterDemo::hello` ka matlab hai: `GreeterDemo` class ka static method `hello` use karo. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `@FunctionalInterface` hatane se greeting ka output badalta hai ya compile-time check hatt jaata hai? Do abstract methods hone pe lambda kyun rukta hai?

:::answer
`@FunctionalInterface` se shuru karo. Default methods aur static methods is ginati mein nahi aate. Interface mein kai default methods ho sakti hain, aur abstract phir bhi ek ho, to lambda chalega. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

Ek `Predicate<Integer>` banao jo marks 40 ya usse upar hone pe true de. `test` se 40, 39, aur 80 check karo. Teen lines print hon: true, false, true, agar aap yeh teen numbers isi order mein bhejte ho. Phir ek `Function<Integer, Integer>` banao jo number mein 5 jod de. `apply(35)` print karo. Result 40 hona chahiye. File ka naam public class se milao.

Doosri file mein apna interface banao, ek hi abstract method, jo `String` le aur `String` de. Naam aapka ho, `Greeter` copy karna zaroori nahi. `@FunctionalInterface` lagao. Ek lambda se Riya ko bye bolo, ek static method se Abhishek ko bye bolo, aur method reference us static method pe lagao. Dono `greet` jaisi call se print karo. Text aap choose karo, bas dono raaste same words banayein taaki farak sirf naam ka ho.

Bonus: lambda ke bahar ek `int limit` rakho aur predicate use kare. Phir us variable ko dubara assign karke dekho compiler kya kehta hai. Jo line compile na kare use hata dena, assignment wali file chalni chahiye. Checked exception is assignment mein mat jodna.

## Q&A

:::qa
Lambda kis problem ko chhota karta hai?
---
Chhota behaviour, jaise "kya price 100 se badi hai", pehle ek poori class maangta tha agar kisi method ko woh rule object ki tarah chahiye tha. Lambda wahi rule ek expression mein likh deta hai. `price -> price > 100` padhte hi kaam dikhta hai.

Lambda har class ki jagah nahi hai. Dus fields aur dus methods hon to class likho. Ek sawal ya ek badlav ho, aur target type ek abstract method wala ho, tab lambda sahi hai. Pichhle chapter ka naam wala sort isi form ko use kar chuka hai.
:::

:::qa
Functional interface kya hota hai?
---
Aisa interface jisme abstract method ek ho. Lambda usi method ka body banta hai. Do abstract methods hon to compiler choose nahi kar sakta, isliye lambda nahi baithta. `Predicate` ka abstract method `test` hai. `Function` ka `apply` hai. `Greeter` ka `greet` hai.

Default aur static methods is ek ki ginati ko nahi badalte, kyunki unke paas body hoti hai. `@FunctionalInterface` yeh rule compiler se check karwata hai. Annotation ke bina bhi ek abstract method kaafi hai. Annotation doosra method jodte hi error dikha deta hai.
:::

:::qa
Predicate aur Function ka farak kya hai?
---
`Predicate<T>` haan ya naa deta hai. Method `test` hai. `costly.test(150)` true hai kyunki 150 bada hai 100 se. `costly.test(80)` false hai. Yeh filter jaisa sawal hai. Agle chapter mein stream isi tarah ki condition use karegi.

`Function<T, R>` ek value ko doosri value mein badalta hai. Method `apply` hai. `tenOff.apply(50)` 40 deta hai. Woh purani variable ko chup chap nahi badalta. Naya result return hota hai. Dono ko ek type mein mat milao. Boolean wala lambda `Function` ke number wali jagah nahi baithta.
:::

:::qa
Method reference kab lambda se better padhta hai?
---
Jab lambda sirf ek maujood method ko call karta ho aur aage peeche kuch na jodta ho. `GreeterDemo::hello` wahi hai jo `(name) -> GreeterDemo.hello(name)`. Shapes milni chahiye: `hello` bhi `String` leta hai aur `String` deta hai, jaise `greet`.

Jab expression mein aur kaam ho, jaise string jodna aur phir kaatna, tab lambda rakho. Reference chhota tab hai jab method ka naam kaafi ho. Galat parameter wala method `::` se chhip jaaye, aisa nahi hota. Compiler match karta hai.
:::

:::qa
@FunctionalInterface kyun lagate hain?
---
Taaki interface ek abstract method wala rahe. Aap doosra abstract method jodte ho to compile rukta hai. Bina annotation ke interface phir bhi ban sakta hai, lekin lambda baad mein nahi baithega aur error itna seedha nahi hoga. Annotation ek check hai, naya behaviour nahi.

`Greeter` pe yeh annotation sample mein laga hai. `greet` ek hi abstract method hai. Output annotation se nahi banta. Output `greet` ki body se banta hai, chahe woh lambda ho ya `hello` ka reference.
:::

:::qa
Lambda local variable ko badal kyun nahi sakta?
---
Jo local variable lambda use karta hai, use ek hi baar set hona chahiye. Compiler kehte hain effectively final. Aap `limit` ko lambda mein padho, theek hai. Uske baad `limit = 200` likh doge to compile nahi hoga. Isse lambda ke andar ki copy aur bahar ki value alag-alag nahi hoti.

Field is rule mein nahi aati. Field badal sakti hai. Local variable ya parameter, jo lambda ne pakda, dubara assign mat karo. Naya number chahiye to naya variable banao. Is chapter ke programs assign dubara nahi karte, isliye yeh error sample mein nahi aata.
:::
