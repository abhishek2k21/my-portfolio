---
title: Lambdas
slug: lambdas
section: java-core
description: Lambda ek chhoti function hai jise aap pass kar sakte ho, jab interface ki ek abstract method ho.
tags: [lambda, effectively-final]
template: concept
---

## Why it matters

`AnonGreet` ko sirf hello kehne ke liye kai lines likhni padi thin, kyunki poori class sirf `hello` method rakhne ke liye banayi gayi thi. Lambda usi method ko ek chhote function ki tarah likhne deta hai jise aap pass kar sakte ho, jabki interface apni jagah rehta hai taaki caller ke paas type bana rahe. Interview mein aksar single-method rule aur effectively final local variables ke baare mein poocha jata hai. Asli job mein aap `AddFee` naam ki alag class banane ke bajaye seedha `extra -> fee + extra` jaisi line method ko pass kar dete ho.

## Definition

Lambda ek chhota function hai jise aap pass kar sakte ho—yani kisi ek abstract method ki body, bina poori class likhe. Parameters `->` se pehle aate hain, aur `->` ke baad ki expression ya block us method ki body hoti hai. Chhota example: `name -> "Hello, " + name` likhkar `hello("Meera")` call karne par `Hello, Meera` print hota hai.

## How it works

### Ek method

Lambda ka target type hamesha ek aisa interface hota hai jisme sirf ek abstract method ho. `Greeting` mein sirf `hello` hai, isliye lambda ki parameter list usse match karti hai aur `name -> "Hello, " + name` uska `hello` ban jata hai. Compiler peeche khud class bana deta hai, aapko use naam dene ki zaroorat nahi hoti. Agar interface mein do abstract methods hon to lambda fit nahi hoga aur aapko normal class likhni padegi. Agle functional-interfaces chapter mein hum library ke `Predicate`, `Function`, `Consumer`, aur `Supplier` interfaces dekhenge; abhi is chapter mein do simple interfaces use kiye gaye hain.

Block body mein curly braces `{}` aur `return` likhna padta hai, jabki single-expression body mein na braces hote hain aur na `return`. Jab body sirf ek value ho to expression form rakho, aur lambi logic ke liye lambda mat likho—ek named method test aur read karne mein zyada aasaan hota hai.

### Effectively final

Lambda kisi local variable ko tabhi padh sakta hai jab woh variable dubara assign na kiya gaya ho. `int fee = 40` ke saath `extra -> fee + extra` bilkul sahi hai, lekin lambda ke pehle ya baad `fee = fee + 1` likhna illegal hai. Variable par `final` likhna zaroori nahi hai, bas uski value badalni nahi chahiye—isi ko effectively final kehte hain. Iski wajah wahi hidden copy hai jo anonymous class banati thi: agar `fee` badal sakta, to lambda ko pata nahi chalta ki kaun si value rakhni hai.

Object ke fields ka hisaab alag hota hai, kyunki instance method ke andar bana lambda fields ko padh aur likh sakta hai. Kyunki humare sample methods `static` hain, isliye yahan saare captured variables locals hi hain. Phir bhi aisa field capture mat karo jise kai threads counter ki tarah badal rahe hon (threads aage aayenge).

Lambdas har method ko replace karne ke liye nahi hain. ATM ka `withdraw` ek named method hi rahega; lambda sirf us chhote behaviour ke liye hai jise aap pass karte ho. Agar kisi kaam ko naam dekar baar-baar call aur test karna hai, to normal method hi likho.

| | lambda | anonymous class | named method |
| --- | --- | --- | --- |
| Kya hai | Ek method, source mein class nahi | Ek object, class ki body | Method jise naam se call karo |
| Syntax | `name -> "Hello, " + name` | `new Greeting() { ... }` | `String hello(String name)` |
| Kab use karo | Value jo ek baar pass ho | Fields, ya ek se zyada methods | Logic jo test aur reuse ho |
| Speed ya memory | Compiler phir bhi class banata hai | Wahi | Aam method |
| Common pitfall | Captured local dubara assign karna | Lamba body | Jahan sirf behaviour pass karna tha wahan use karna |

Chhota behaviour lambda se pass karo. Naam madad kare to named method rakho. State ho, ya doosri method ho, to anonymous class lo.

## Example

Pehle lambdas ki madad se user ko greet karte hain aur ek fee calculate karte hain. Dono output lines guess karein.

```java LambdaGreet.java run
public class LambdaGreet {
    public static void main(String[] args) {
        // the lambda is the hello method
        Greeting greet = name -> "Hello, " + name;
        System.out.println(greet.hello("Meera"));
        int fee = 40;
        Charge charge = extra -> fee + extra;
        System.out.println(charge.total(10));
    }
}

interface Greeting {
    String hello(String name);
}

interface Charge {
    int total(int extra);
}
```

**Expected output**

```output
Hello, Meera
50
```

Yahan `greet` `Greeting.hello` ko lambda ke roop mein implement karta hai, isliye `greet.hello("Meera")` `"Hello, Meera"` return karta hai. Aage `fee` `40` hai aur use dubara assign nahi kiya gaya hai, isliye woh effectively final hai aur `charge` use capture karke `40 + 10 = 50` return kar sakta hai. Agar baad mein `fee = 0` likh diya jaaye toh code compile nahi hoga—ya toh `fee` ko na badlein ya use parameter ke roop mein pass karein.

Dekhein ki anonymous class wale tareeke (`AnonGreet`) se yeh kitna chhota hai, jabki `Greeting` interface bilkul wahi hai.

Ab ek doosra single-method interface `Pass` dekhte hain, jiski body ek simple boolean comparison hai.

```java LambdaPass.java run
public class LambdaPass {
    public static void main(String[] args) {
        // a second interface, still one method
        Pass pass = marks -> marks >= 40;
        System.out.println(pass.ok(40));
        System.out.println(pass.ok(39));
    }
}

interface Pass {
    boolean ok(int marks);
}
```

**Expected output**

```output
true
false
```

`40` pass line ke barabar hai isliye `pass.ok(40)` `true` deta hai, jabki `39` kam hai isliye `pass.ok(39)` `false` deta hai. Kyunki `Pass` mein sirf ek abstract method (`ok`) hai, lambda bilkul sahi fit hota hai; doosra abstract method jodne par compile error aa jayega.

Khud try karo: `fee` `40` hai aur lambda `extra -> fee + extra` hai. `total(10)` kya print karega, aur lambda banane se pehle `fee` dubara assign karne par kya hoga?

:::answer
Yeh `50` print karega kyunki lambda `40` padhkar usmein `10` jodta hai. Agar lambda se pehle (ya baad mein) `fee` dubara assign kiya jaaye toh file compile nahi hogi, kyunki captured local variables ka effectively final hona zaroori hai. `fee` ko parameter ki tarah pass karne se capture ki zaroorat nahi padti.
:::

## Common mistakes

- Do ya zyada abstract methods wale interface ke liye lambda likhne ki koshish karna.
- Jis local variable ko lambda capture karta hai use dubara assign karna.
- 40 line ka lamba lambda likhna, jabki ek saaf named method banana chahiye.
- Sirf naya syntax hone ke kaaran `withdraw` jaise core methods ko lambda se badalna.
- Jab compiler parameter type infer na kar paaye tab explicit type na likhna (zaroorat par `(String name) -> ...` likhein).
- Yeh ummeed karna ki lambda ka koi naam hoga jise doosri file se call kiya ja sake—sirf use hold karne wale variable ka naam hota hai.

## Summary

- **Single abstract method:** Lambda apne target interface ke ekमात्र abstract method ko implement karta hai.
- **Arrow syntax:** Parameters `->` se pehle aate hain, aur uske baad expression ya `{}` block likha jata hai.
- **Effectively final:** Captured local variables ko dubara assign nahi kiya ja sakta, halanki `final` keyword lagana optional hai.
- **Sahi jagah use:** Reusable aur testable domain logic ke liye named methods rakhein, aur chhote pass-around behaviours ke liye lambdas use karein.
- **Kam boilerplate:** Compiler peeche khud hi backing class bana deta hai, aapko nahi likhni padti.

Aage aap standard library ke built-in single-method interfaces dekhenge: `Predicate`, `Function`, `Consumer`, aur `Supplier`.

## Practice

1. `Greeting greet = name -> "Hello, " + name;` ke saath `greet.hello("Meera")` kya print karega?

:::answer
`Hello, Meera`. Lambda seedha `Greeting.hello` ko implement karta hai—`name` mein `"Meera"` aata hai aur expression `"Hello, Meera"` return karti hai, bina alag se `Greeting` class likhe.
:::

2. `int fee = 40;` aur `extra -> fee + extra` ke saath `total(10)` kya return karega, aur lambda se pehle `fee = 0;` likhna compile kyun nahi hota?

:::answer
`50`, kyunki lambda `40` capture karke `10` jodta hai. `fee = 0;` likhne par `fee` effectively final nahi rehta, isliye compiler capture ko mana kar deta hai—bilkul waise hi jaise anonymous classes mein hota hai. `fee` ko na badlein ya use parameter ke roop mein pass karein.
:::

## Interview Q&A

:::qa
Java mein lambda kya hota hai?
---
Lambda ek chhota function hai jise aap value ki tarah pass kar sakte hain—yani kisi interface ke single abstract method ki body, bina poori class likhe. Jaise `name -> "Hello, " + name` `Greeting.hello` ko implement karta hai aur compiler peeche class bana deta hai. Agar interface mein ek se zyada abstract methods hon toh lambda nahi chalega, aur agar body lambi ho toh named method zyada saaf rehta hai.
:::

:::qa
Effectively final ka kya matlab hai?
---
Jis local variable ko lambda capture karta hai, use pehli assignment ke baad dubara assign nahi kiya ja sakta, bhale hi uspe `final` keyword na laga ho. `LambdaGreet` mein `int fee = 40` ko `extra -> fee + extra` capture kar sakta hai, lekin method mein kahin bhi `fee = 0` likhne par compile error aayega kyunki lambda value ki copy rakhta hai. (Instance fields par yeh rok nahi lagti, par hamare static examples sirf locals capture karte hain.)
:::

:::qa
Lambda anonymous class se kaise alag hai?
---
Anonymous class (`new Greeting() { ... }`) poori class body likhti hai aur usmein fields ya kai methods ho sakte hain, jabki lambda kam boilerplate ke saath sirf ek abstract method implement karta hai (jaise `LambdaGreet` `Greeting` ke liye karta hai). Dono effectively final locals capture kar sakte hain; jab sirf ek method chahiye ho toh lambda chunein.
:::

:::qa
Lambda kab use nahi karna chahiye?
---
Jab interface mein ek se zyada abstract methods hon, jab logic core domain behaviour ho jise aap naam dekar unit-test karna chahte hon (jaise `withdraw` ya `compareTo`), ya jab body itni lambi ho ki bina naam wale stack trace se debugging mushkil ho jaaye. Lambda sirf chhote pass-around behaviours ke liye use karein.
:::

:::qa
Kya lambda parameters ko explicit type dena zaroori hai?
---
Aam taur par nahi, kyunki compiler target interface se parameter types samajh leta hai (`Greeting.hello` ke liye `name` apne aap `String` maana jata hai). Explicit types jaise `(String name) -> ...` sirf tab likhein jab compiler infer na kar paaye. Zero parameters ke liye `()`, ek inferred parameter par bina parentheses, aur multi-statement blocks mein `{ return ...; }` use karein.
:::
