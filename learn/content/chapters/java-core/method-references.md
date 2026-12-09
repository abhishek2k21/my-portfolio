---
title: Method references
slug: method-references
section: java-core
description: Method reference us method ki taraf ishara hai jo pehle se hai. String::length function hai. System.out::println consumer hai. Yeh naya behaviour nahi.
tags: [method-reference, lambda]
template: concept
---

## Why it matters

`text -> text.length()` parameter ko sirf isliye naam deta hai taaki pehle se maujood method call ho. `String::length` wahi baat kehta hai. Reader dekhta hai kaun si method chalti hai, uske ird gird chhota lambda nahi. Interviewer chaar forms chahta hai: static, bound instance, unbound instance, aur constructor. Asli job mein `names.forEach(System.out::println)` us lambda ki jagah jo sirf apna argument print kare.

## Definition

Method reference woh lambda hai jo ek maujood method call kare aur kuch aur na kare. `::` owner ko method se alag karta hai. Target type phir bhi functional interface hai.

Deewar pe latke tool ki taraf ishara socho, yeh bayaan karne ki jagah ki aap use kaise pakadoge. `String::length` `length` ki taraf ishara hai. Aap haath nahi likhte.

Chhota example: `Function<String, Integer> len = String::length` phir `apply("Meera")` 5 hai.

## How it works

### Chaar forms

Unbound instance reference `String::length` hai. String argument ban kar aata hai. `len.apply("Meera")` `"Meera".length()` call karta hai. Bound instance reference `System.out::println` hai. Object pehle se chuna hai. `names.forEach(System.out::println)` har naam pe `System.out` ka `println` call karta hai. Static reference `Integer::compare` ya `Integer::sum` hota. Constructor reference `Card::new` hai, us functional interface se milta hua jiski method `Card` return kare. Is chapter ka program unbound aur bound forms use karta hai. Constructor form wahi `::` hai `new` ke saath.

Reference single abstract method se milna chahiye. `forEach` `Consumer` chahta hai. `System.out::println` string leta hai aur kuch return nahi karta, isliye fit hai. `String::length` int return karta hai, isliye `Function` pe fit hai, `Consumer` pe nahi.

Reference tab use karo jab lambda sirf ek method call kare. Agar aap shabd, null check, ya doosri call jodte ho, lambda likho. `name -> name.length() + 1` `String::length` nahi hai.

### Code ki string nahi

`String::length` woh text `"length"` nahi hai jise aap baad mein dhoondo. Compiler check karta hai ki `length` hai aur types milte hain. Typo compile nahi hota. Yeh string se zyada safe hai.

List copy nahi hoti. `forEach` un naam ko chalta hai jo aapne add kiye, list ke order mein. Aman phir Meera `add` ka order hai, isliye print stable hai. `HashSet` ka forEach woh order vaada nahi karta. Yeh program `ArrayList` use karta hai.

Mess counter pe wahi farak dikhta hai. Slip pe naam already `String` hai, aur aap sirf uski length chahte ho, isliye `String::length` seedha method ka naam hai. Agar length ke saath "letters" jodna ho, ya khali naam ko guest banana ho, to lambda likho, kyunki reference ke paas extra shabd rakhne ki jagah nahi hai. `Integer::sum` agle streams chapter mein do lengths jodne ka static reference hoga. Yahan use chhupao mat. Pehle yeh do forms, unbound aur bound, output mein dikhne chahiye. Compiler method ka hona compile time pe check karta hai, isliye galat naam `String::lenght` compile nahi hoga. Yeh runtime pe dhoondhi gayi string se alag hai.

| | method reference | lambda |
| --- | --- | --- |
| Kya hai | Ek maujood method ki taraf pointer | Chhoti body jo aap likho |
| Syntax | `String::length` | `text -> text.length()` |
| Kab use karo | Body sirf wahi call hoti | Aap check, shabd, ya doosra step jodte ho |
| Speed ya memory | Lambda jaisi class generation | Wahi |
| Common pitfall | Jab body shuddh call na ho tab use karna | Lambda jo sirf ek method ko aage bheje |

Kaun sa chunoon? Method ka naam le kar ruk jao to `::` use karo. Call se zyada likhna ho to lambda.

## Example

Length, phir har naam. Teen lines guess karo.

```java RefUse.java run
import java.util.ArrayList;
import java.util.function.Function;

public class RefUse {
    public static void main(String[] args) {
        // String::length is the method, not a new class
        Function<String, Integer> len = String::length;
        System.out.println(len.apply("Meera"));
        ArrayList<String> names = new ArrayList<String>();
        names.add("Aman");
        names.add("Meera");
        names.forEach(System.out::println);
    }
}
```

**Expected output**

```output
5
Aman
Meera
```

`apply("Meera")` `"Meera".length()` hai, jo 5 hai. `forEach` har element pe ek baar `println` call karta hai, add ke order mein. Consumer `System.out` se bound hai. Lambda `text -> System.out.println(text)` wahi lines print karta. Reference wahi lambda hai, parameter ke bina.

Static form dono numbers ko arguments banata hai. `Integer::sum` lambi body nahi hai.

```java SumRef.java run
public class SumRef {
    public static void main(String[] args) {
        // static method, both numbers arrive as arguments
        Add add = Integer::sum;
        System.out.println(add.apply(40, 10));
    }
}

interface Add {
    int apply(int left, int right);
}
```

**Expected output**

```output
50
```

`Add` ka ek method do ints leta hai aur int deta hai. `Integer.sum` wahi shape hai, isliye reference compile hota hai. 40 + 10 = 50. Yahan koi list nahi, aur koi stream nahi. Sirf method ka naam hai. Lambda ` (left, right) -> Integer.sum(left, right)` wahi number deta, zyada likhai ke saath.

Khud try karo. `String::length` `"Aman"` pe apply hota hai. Integer kya hai?

:::answer
4. Aman ke chaar characters hain. Reference mein argument nahi hai. apply Aman deta hai, aur length us string pe chalti hai. Program mein Meera 5 tha kyunki Meera ke paanch characters hain.
:::

## Common mistakes

- `String::length` jahan null check bhi chahiye. Lambda likho.
- `HashSet` pe `System.out::println` aur fixed order ki ummeed.
- Constructor reference jiske parameters `new` se na milen.
- `length` ko string likhna aur ummeed ki compiler use dhoondh lega.
- Do-step body ke liye reference. Doosra step lambda mein hai.
- Bhoolna ki `forEach` consumer chahta hai. `String::length` uspe fit nahi hota.

## Summary

- **Ek call.** Method reference woh lambda hai jo sirf maujood method call kare.
- **Unbound.** `String::length` argument ko receiver banata hai.
- **Bound.** `System.out::println` object pehle se jaanta hai.
- **Static aur new.** `Integer::sum` aur `Card::new` doosri do forms hain.
- **Order.** `ArrayList.forEach` add ke order pe chalta hai. Hash set nahi.

Aage stream filter, map, aur reduce karti hai bina haath se likhe loop ke. Method references us pipeline ko `length` aur `sum` ka naam dete hain.

## Practice

1. `Function<String, Integer> len = String::length` aur `apply("Meera")`. Kya print hota hai?

:::answer
5. Reference String.length hai. apply Meera ko receiver banata hai. Result character count hai. Lambda text -> text.length() wahi function hai, parameter ke naam ke saath.
:::

2. `ArrayList` Aman phir Meera add karti hai, aur `forEach(System.out::println)` chalta hai. Do lines kya hain?

:::answer
Aman phir Meera. forEach list ko add ke order mein chalta hai. println System.out se bound hai. HashSet yeh order vaada nahi karta. List karti hai.
:::

## Interview Q&A

:::qa
Method reference kya hai?
---
Yeh woh lambda hai jiski body ek maujood method hai. String::length ka matlab argument lo aur uspe length call karo. System.out::println ka matlab System.out pe println call karo, argument ke saath. Compiler method aur functional interface check karta hai. Typo compile nahi hota. Use karo jab lambda sirf call aage bheje. Check ya doosri call jodni ho to lambda likho.
:::

:::qa
Chaar forms kya hain?
---
Static, jaise Integer::sum. Bound instance, jaise System.out::println, jahan object fixed hai. Unbound instance, jaise String::length, jahan argument receiver banta hai. Constructor, jaise Card::new, jahan method new hai. Is chapter ka program length ke liye unbound form aur println ke liye bound form use karta hai. Target type faisla karta hai kaun si form fit hai.
:::

:::qa
Yahan forEach ka order stable kyun hai?
---
Naam ArrayList mein hain. forEach index 0, phir 1 chalta hai. Aman pehle add hua, isliye Aman pehle print hota hai. HashSet ka forEach order ka vaada nahi karta, jo sets wale chapter ne kaha. List ko set se mat badlo aur wahi expected lines mat rakho. Reference sort nahi karta. Collection ki walk karti hai.
:::

:::qa
Lambda kab saaf hai?
---
Jab body shuddh call na ho. name -> name == null ? 0 : name.length() lambda hai. String::length null check nahi kehta. extra -> fee + extra local capture karta hai aur jodta hai. Koi ek method poora expression nahi hai. Reference boring forward ke liye hai. Lambda extra shabd ke liye.
:::

:::qa
Kya method reference nayi tarah ka object banata hai?
---
Woh lambda ki tarah compile hota hai. Compiler phir bhi class banata hai jo functional interface implement kare. Aap woh class nahi dekhte. Run time pe string lookup nahi. String::length file compile hote waqt String se check hota hai. Isliye gayab method compile error hai, line chalte waqt ka surprise nahi.
:::
