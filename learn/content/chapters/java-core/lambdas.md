---
title: Lambdas
slug: lambdas
section: java-core
description: Lambda ek concise anonymous function hai jo single-abstract-method interface ko implement karta hai.
tags: [lambda, effectively-final]
template: concept
---

## Why it matters

Pichhle chapter mein `Greeting` ko ek-line ke kaam ke liye anonymous class se likhne mein paanch lines lag gayi thi: `new Greeting() { public String hello(String name) { ... } }`, aur asli kaam bas `"Hello, " + name` tha. Jab aapko sirf chhota sa behavior pass karna ho—jaise comparator, pass/fail check, ya fee rule—to itna class boilerplate asli logic ko chhupa deta hai.

Lambda yeh saari formality hata kar aapko wahi single-method behavior inline pass karne deta hai, poori compile-time type safety ke saath.

## Definition

**Lambda** ek concise, bina naam wala function hai jo kisi **functional interface** (aisa interface jisme **ek hi abstract method** ho) ko implement karta hai.

Parameters arrow `->` se pehle aate hain, aur expression ya `{ ... }` block `->` ke baad. Parameter types likhne ki zaroorat aam taur par nahi padti kyunki compiler unhe target interface se khud infer kar leta hai, aur surrounding method ka koi bhi local variable jo lambda padhta hai, uska **effectively final** hona zaroori hai (kabhi reassign na hua ho).

## How it works

### Target typing aur single-abstract-method rule kaise kaam karte hain

Dekho `javac` tab kya karta hai jab aap `Greeting greet = name -> "Hello, " + name;` likhte ho:

1. **Target type check:** Compiler left-hand side par `Greeting` dekhta hai aur check karta hai ki usmein **sirf ek** abstract method (`String hello(String name)`) ho. Agar `Greeting` mein do abstract methods hote, to `javac` ko samajh hi nahi aata kaun sa implement ho raha hai aur woh compile error de deta.
2. **Types infer karna:** Kyunki `hello` ek `String` leta hai aur `String` return karta hai, `javac` khud samajh jaata hai ki `name` `String` hai aur `"Hello, " + name` `String` return kar raha hai.
3. **Expression vs block body:** Ek single expression ke liye `{}` aur `return` mat likho (`name -> "Hello, " + name`). Agar aapne braces `{ ... }` lagaye, to non-`void` method mein explicit `return` likhna zaroori hai:

```java
Greeting greet = name -> "Hello, " + name;   // expression body (bina braces ya return)
Charge charge  = (extra) -> {                // block body (braces + explicit return)
    return fee + extra;
};
```

Lambdas ko chhota rakho. Jaise hi lambda kuch lines se bada hone lage, ek named method bana lo taaki padhna aur unit-test karna aasan rahe.

### Captured local variables ka effectively final hona kyun zaroori hai

Maan lo `main` mein `int fee = 40;` hai, aur `Charge charge = extra -> fee + extra;` us `fee` ko use karta hai. Agar aap `charge` banane se pehle ya baad mein `fee = 0;` likh do, to code compile nahi hoga.

Kyun? Kyunki local variables `main` ke stack frame par rehte hain jo `main` khatam hote hi mit jaata hai, jabki `charge` object `main` ke baad bhi zinda reh sakta hai. Isliye lambda `fee` ki value ki ek **copy** capture karta hai. Agar Java `fee` ko baad mein badalne deta, to lambda ki copy aur `main` ke variable mein farak aa jaata—isi confusion ko rokne ke liye captured locals ek hi baar assign ho sakte hain. (Instance aur `static` fields heap par hote hain isliye un par yeh compiler rok nahi hoti, par multiple threads mein shared state badalna phir bhi unsafe hai.)

| | Lambda | Anonymous class | Named method |
| --- | --- | --- | --- |
| Kya hai | Single-method inline behavior | Full class body instance | Class par reusable method |
| Syntax | `name -> "Hello, " + name` | `new Greeting() { ... }` | `String hello(String name)` |
| Kab kaam aata hai | Chhote callbacks, filters, comparators | Multiple methods ya instance fields | Core domain logic jo unit-test ho |
| Common pitfall | Captured local ko reassign karna | 1 method ke liye noisy boilerplate | 30-line ke lambdas likhna |

Chhote inline behavior ke liye lambda use karo, reusable ya complex domain logic ke liye named method, aur anonymous class sirf tab jab aapko fields ya ek se zyada abstract methods chahiye hon.

### `@FunctionalInterface`, `this`, aur lambda ko argument mein pass karna

- **`@FunctionalInterface` optional hai.** Upar `Greeting` aur `Charge` par koi annotation nahi hai, phir bhi lambda chal jaata hai kyunki dono mein exactly ek abstract method hai. `@FunctionalInterface` lagane se bas itna hota hai ki agar koi baad mein doosra abstract method jode to `javac` turant error de.
- **`this` matlab enclosing object.** Lambda naya object scope nahi banata, isliye uske andar `this` us class ke instance ko point karta hai jisme lambda likha hai—aur `static` method ya `static` context mein likhe lambda ke andar `this` illegal hota hai, bilkul normal `static` method ki tarah. Anonymous class ke andar `this` khud anonymous object hota hai.
- **Lambda argument ki tarah pass hota hai.** Sabse common use hai kisi method ko behavior dena jiska parameter functional interface ho, jaise `format("Meera", s -> this.prefix + s)`. Parameter ka type hi lambda ka target type ban jaata hai.

Example section ka `LambdaThisDemo` program teeno cheezein ek saath dikhata hai.

## Example

Pehle do single-method interfaces (`Greeting` aur `Charge`) ko lambdas se implement karein, jisme effectively final local variable `fee` capture hota hai.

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

`fee` `40` par set hai aur kabhi reassign nahi hua, isliye `extra -> fee + extra` use legally capture karke `10` pass karne par `50` return karta hai.

Agla, ek boolean predicate interface `Pass` implement karein.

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

### Khud try karo

`fee` `40` hai, aur lambda `extra -> fee + extra` hai. `total(10)` kya print karega, aur lambda banane se pehle `fee = 0;` likhne par kya hoga?

:::answer
Yeh `50` print karega. `fee = 0;` karne se compile error aayega kyunki captured local variables ka effectively final hona zaroori hai.
:::

Anonymous class ke ulat (jahan `this` anonymous object ko point karta hai), lambda ke andar `this` **enclosing class instance** ko point karta hai. `@FunctionalInterface` optional hai, par lagane se agar koi doosra abstract method jode to `javac` turant error deta hai.

```java LambdaThisDemo.java run
@FunctionalInterface
interface Formatter {
    String apply(String text);
}

public class LambdaThisDemo {
    private final String prefix = "HI ";

    String run() {
        // lambda "this" refers to LambdaThisDemo; passed directly as an argument
        return format("Meera", s -> this.prefix + s);
    }

    static String format(String input, Formatter fn) {
        return fn.apply(input);
    }

    public static void main(String[] args) {
        System.out.println(new LambdaThisDemo().run());
    }
}
```

**Expected output**

```output
HI Meera
```

## Common mistakes

- Aise interface par lambda lagana jisme do ya zyada abstract methods hon—lambdas sirf single-abstract-method interfaces par compile hote hain.
- Lambda ke andar use hone wale local variable ko reassign karna, jisse effectively final rule toot jaata hai.
- Ye sochna ki lambda sirf `@FunctionalInterface` wale interfaces par chalta hai—exactly ek abstract method wala koi bhi interface valid target hai.
- Multi-line business logic ko lambda mein bhar dena, jabki use named method mein nikaalna chahiye.
- Non-`void` method ke liye `{ ... }` block body likhna aur explicit `return` lagana bhool jaana.

## Summary

- Lambda bina anonymous-class boilerplate ke functional interface ke single abstract method ko implement karta hai.
- Single expression ke liye `param -> expr` aur multi-statement blocks ke liye `(params) -> { return ...; }` use karein.
- Captured local variables ka effectively final hona zaroori hai (ek baar assign, kabhi reassign nahi).
- Koi bhi single-abstract-method interface lambda target ban sakta hai (`@FunctionalInterface` optional hai), lambda ke andar `this` enclosing instance hota hai, aur lambda aksar seedha method argument mein pass hota hai.
- Inline behavior ke liye lambdas ko chhota rakhein aur complex logic named methods mein le jaayein.

## Practice

1. `Greeting greet = name -> "Hello, " + name;` ke saath `greet.hello("Meera")` kya print karega?

:::answer
`Hello, Meera`.
:::

2. `int fee = 40;` aur `extra -> fee + extra` ke saath `total(10)` kya return karega, aur `fee = 0;` compile kyun nahi hoga?

:::answer
`50`. `fee = 0;` likhne se captured local variables ka effectively-final rule toot jaata hai.
:::

## Interview Q&A

:::qa
Java mein lambda kya hai?
---
Lambda ek concise anonymous function hai jo functional interface ke single abstract method ko implement karta hai. Compiler target interface se parameter types infer karta hai aur peeche implementation generate karta hai.
:::

:::qa
Effectively final ka kya matlab hai?
---
Lambda ke dwara capture kiya gaya local variable enclosing method mein dubara reassign nahi ho sakta, bhale hi us par `final` keyword na laga ho. Aisa isliye kyunki lambda variable ki value ki copy capture karta hai.
:::

:::qa
Lambda anonymous class se kaise alag hai?
---
Anonymous class fields define kar sakti hai aur multiple abstract methods implement kar sakti hai, jabki lambda minimal syntax ke saath sirf ek abstract method implement karta hai. Anonymous class ke andar `this` anonymous object hota hai; lambda ke andar `this` enclosing class ka instance hota hai (aur `static` context mein lambda ke andar `this` illegal hai, bilkul kisi bhi `static` method ki tarah). Dono effectively final local variables capture kar sakte hain.
:::

:::qa
Lambda likhne se kab bachna chahiye?
---
Jab target interface mein ek se zyada abstract methods hon, jab aapko mutable instance state chahiye ho, ya jab logic itni complex ho ki ek named method padhne, debug karne aur unit-test karne mein zyada saaf rahe.
:::

### Interview me ye bolo:

- "Lambda kisi bhi single-abstract-method interface ko implement karta hai (`@FunctionalInterface` annotation optional hai, par safety ke liye lagana chahiye) aur seedha method argument mein pass ho sakta hai."
- "Anonymous class ke ulat, lambda ke andar `this` lambda ko nahi balki bahar wali enclosing class ke instance ko point karta hai."
- "Lambda sirf unhi local variables ko capture kar sakta hai jo `final` ya effectively final hon."
