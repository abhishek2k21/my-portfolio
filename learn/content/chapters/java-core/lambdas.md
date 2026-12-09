---
title: Lambdas
slug: lambdas
section: java-core
description: Lambda ek chhoti function hai jise aap pass kar sakte ho, jab interface ki ek abstract method ho.
tags: [lambda, effectively-final]
template: concept
---

## Why it matters

`AnonGreet` ne hello kehne mein kai lines kharch ki. Class sirf `hello` rakhne ke liye thi. Lambda wahi method hai, chhoti function ki tarah. Interface rehta hai, isliye caller ke paas type hai. Interviewer single-method rule aur effectively final locals chahta hai. Asli job mein fee line `extra -> fee + extra` method ko milti hai. `AddFee` naam ki class ki jagah, jise koi dubara use nahi karega.

## Definition

Lambda ek chhoti function hai jise aap pass kar sakte ho. Woh ek abstract method ki body hai, class likhe bina. Parameters `->` se pehle hain. Expression ya block `->` ke baad method ki body hai. English mein isko lambda kehte hain. Chhota example: `name -> "Hello, " + name`, phir `hello("Meera")`, `Hello, Meera` print karta hai.

## How it works

### Ek method

Target type woh interface hai jiski ek abstract method ho. `Greeting` ke paas `hello` hai. Lambda ki parameter list milni chahiye. `name -> "Hello, " + name` wahi `hello` hai. Compiler class likhta hai. Aap use naam nahi dete. Interface ki do abstract methods hon to lambda fit nahi hota. Tab class likho. Functional-interfaces wala chapter library ke interfaces ka naam lega. Woh `Predicate`, `Function`, `Consumer`, aur `Supplier` hain. Yeh chapter do interfaces use karta hai. Dono file mein dikhte hain.

Block body braces aur `return` use karti hai. Expression body mein `return` nahi hota. Braces bhi nahi hote. Jab body ek value ho, expression rakho. Lambi kahani ke liye lambda mat use karo. Named method test karna aasaan hai.

### Effectively final

Lambda local variable tab padh sakta hai jab woh variable dubara assign na ho. `int fee = 40` aur `extra -> fee + extra` legal hai. Lambda ke baad `fee = fee + 1` legal nahi. Declaration aur lambda ke beech bhi legal nahi. Variable pe `final` likhna zaroori nahi. Woh bas badle nahi. Yahi effectively final hai. Wajah wahi chhupi copy hai jo anonymous class banati thi. Agar `fee` badal sake, lambda ko nahi pata kaun si value pakadni hai.

Aas paas ke object ke fields alag hain. Instance method ka lambda fields padh aur likh sakta hai. Sample methods `static` hain. Isliye captured values locals hain. Aisa field capture mat karo jise kai threads counter maan lein. Threads baad mein hain. Yahan rule local pe hai.

Lambdas har method ki jagah nahi. ATM ka `withdraw` named method rehta hai. Lambda woh behaviour hai jo aap pass karte ho. Agar use naam do, call karo, aur test karo, to method likho.

| | lambda | anonymous class | named method |
| --- | --- | --- | --- |
| Kya hai | Ek method, source mein class nahi | Ek object, class ki body | Method jise naam se call karo |
| Syntax | `name -> "Hello, " + name` | `new Greeting() { ... }` | `String hello(String name)` |
| Kab use karo | Value jo ek baar pass ho | Fields, ya ek se zyada methods | Logic jo test aur reuse ho |
| Speed ya memory | Compiler phir bhi class banata hai | Wahi | Aam method |
| Common pitfall | Captured local dubara assign karna | Lamba body | Jahan sirf behaviour pass karna tha wahan use karna |

Chhota behaviour lambda se pass karo. Naam madad kare to named method rakho. State ho, ya doosri method ho, to anonymous class lo.

## Example

Hello, phir fee. Dono lines guess karo.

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

`greet` ek lambda hai. `greet.hello("Meera")` use chalata hai. Parameter `name` `Meera` hai. Result string `"Hello, Meera"` hai. `fee` 40 hai. Use dubara assign nahi kiya. Isliye `charge` use padh sakta hai. 40 + 10 = 50. Agli line `fee = 0` hoti to lambda compile nahi hota. Fix yeh hai: `fee` ko waise hi rakho. Ya fee ko parameter banao, capture chhod do.

Anonymous form lambi thi. Woh bhi wahi hello print karti thi. Aap use dekh chuke ho. Lambda wahi program hai. Class ki lambi lines nahi hain. Interface `Greeting` nahi badla.

Doosra interface pass marks check karta hai. Body ek comparison hai. Class nahi.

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

40 barabar hai. Isliye pehli line true hai. 39 chhota hai. Isliye doosri line false hai. `Pass` ka ek hi method `ok` hai. Isliye lambda legal hai. Do abstract methods hote to yeh assign compile nahi hota.

Khud try karo. `fee` 40 hai aur lambda `extra -> fee + extra` hai. `total(10)` call ho chuka hai. Kya print hota hai, aur lambda banne se pehle `fee` dubara assign karo to kya hota hai?

:::answer
50. Lambda 40 padhta hai aur 10 jodta hai. Lambda se pehle fee dubara assign ho to file compile nahi hoti. Local effectively final hona chahiye. fee ko parameter banana capture se bachata hai.
:::

## Common mistakes

- Do abstract methods wale interface ke liye lambda.
- Local ko lambda ke capture ke baad assign karna.
- 40 line ka lambda. Method ko naam do.
- `withdraw` ko lambda se badalna kyunki lambdas naye hain.
- Parameter type bhoolna jab compiler infer na kar sake. Tab `(String name) -> ...` likho.
- Lambda ka naam expect karna jise doosri file se call karo. Variable hi naam hai.

## Summary

- **Ek method.** Lambda target interface ki single abstract method implement karta hai.
- **Teer.** Parameters, phir `->`, phir expression ya block.
- **Effectively final.** Captured local dubara assign nahi hota. `final` optional hai.
- **Har method nahi.** Named methods un behaviour ke liye rehte hain jo aap test aur reuse karte ho.
- **Wahi class, kam source.** Compiler phir bhi class banata hai. Aap nahi likhte.

Aage library un aam one-method interfaces ka naam leti hai: `Predicate`, `Function`, `Consumer`, aur `Supplier`.

## Practice

1. `Greeting greet = name -> "Hello, " + name` aur `greet.hello("Meera")`. Kya print hota hai?

:::answer
Hello, Meera. Lambda hello hai. name Meera hai. Expression return value hai. Source mein new Greeting class nahi. Interface ki ek abstract method hai, isliye lambda fit hota hai.
:::

2. `int fee = 40` aur `extra -> fee + extra`, phir `total(10)`. Result kya hai, aur lambda se pehle `fee = 0` illegal kyun hai?

:::answer
50. Lambda local 40 padhta hai. fee dubara assign karna ka matlab local effectively final nahi, isliye capture compile nahi hota. fee ko chhod do, ya parameter banao. Rule wahi hai jo anonymous classes ka tha.
:::

## Interview Q&A

:::qa
Lambda kya hai?
---
Lambda ek chhoti function hai jise aap pass karte ho. Woh interface ki single abstract method ki body hai, class likhe bina. name -> "Hello, " + name Greeting.hello implement karta hai. Compiler class banata hai. Aap parameter aur result likhte ho. Interface ki do abstract methods hon to lambda fit nahi hota, aur aap class likhte ho. Lamba body named method hona chahiye, chahe lambda compile ho jaaye.
:::

:::qa
Effectively final ka matlab kya hai?
---
Jo local lambda capture kare, use value milne ke baad dubara assign nahi hona chahiye. final keyword zaroori nahi. int fee = 40 ko extra -> fee + extra padh sakta hai. fee = 0 us line se pehle ya baad, agar doosri assignment ho, compile nahi hota. Lambda woh value rakhta hai jo usne dekhi. Fields alag hain. Instance lambda fields use kar sakta hai. Is chapter ke samples static hain, isliye captures locals hain.
:::

:::qa
Lambda anonymous class se alag kaise hai?
---
AnonGreet ne new Greeting() aur hello method likha taaki Hello, Meera aaye. LambdaGreet name -> "Hello, " + name assign karta hai aur wahi line print karta hai. Interface nahi badla. Anonymous class fields aur kai methods rakh sakti hai. Lambda ek method hai. Dono locals capture kar sakte hain jo dubara assign na hon. Jab itna hi chahiye, lambda rakho.
:::

:::qa
Lambda kab nahi use karna chahiye?
---
Jab behaviour ka naam ho jise aap test karoge, jaise withdraw ya compareTo. Jab interface ki ek se zyada abstract methods hon. Jab body itni lambi ho ki bina naam ka stack trace dukh de. Lambda behaviour pass karne ke liye hai. Yeh class ki har method likhne ka naya tareeka nahi. Fee capture achha lambda hai. ATM ka withdraw nahi.
:::

:::qa
Kya parameter ko type chahiye?
---
Nahi, jab compiler interface se dekh sake. Greeting.hello String leta hai, isliye name String hai. Jab compiler infer na kar sake, type likho: (String name) -> .... Zero parameters () hain. Ek parameter parentheses chhod sakta hai. Kai parameters ko parentheses chahiye. Expression form ko return nahi chahiye. Block ko return chahiye agar method value deti ho.
:::
