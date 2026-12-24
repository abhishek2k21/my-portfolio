---
title: Method references
slug: method-references
section: java-core
description: Method reference us method ki taraf ishara hai jo pehle se hai, jaise String::length, aur yeh naya behaviour nahi likhta.
tags: [method-reference, lambda]
template: concept
---

## Why it matters

`text -> text.length()` likhne mein aap ek parameter ka naam sirf isliye rakhte ho taaki pehle se maujood method ko call kar sako. `String::length` bilkul wahi kaam karta hai, aur padhne wale ko seedha dikh jata hai ki kaun sa method chal raha hai bina kisi extra lambda wrapper ke. Interview mein iske chaar forms poochhe jaate hain: static, bound instance, unbound instance, aur constructor. Asli job mein aap `x -> System.out.println(x)` likhne ke bajaye seedha `names.forEach(System.out::println)` likhte ho.

## Definition

Method reference ek aise lambda ka chhota roop hai jo sirf ek pehle se maujood method ko call karta hai aur kuch nahi karta. `::` owner ko method ke naam se alag karta hai, aur iska target type ab bhi ek functional interface hi hota hai. Chhota example: `Function<String, Integer> len = String::length` likhkar `len.apply("Meera")` chalane par `5` milta hai.

## How it works

### Chaar forms

Unbound instance reference jaise `String::length` mein target object call ke waqt argument ban kar aata hai, isliye `len.apply("Meera")` asal mein `"Meera".length()` chalata hai. Bound instance reference jaise `System.out::println` mein object pehle se tay hota hai (`System.out`), isliye `names.forEach(System.out::println)` har naam ke liye `System.out` par `println` call karta hai. Static reference kisi static method ko point karta hai jaise `Integer::compare` ya `Integer::sum`, aur constructor reference (`Card::new`) us functional interface se match karta hai jo `Card` return kare. Is chapter ke examples unbound, bound, aur static forms dikhate hain.

Method reference ka signature functional interface ke single abstract method se match karna zaroori hai. `forEach` ko `Consumer` chahiye aur `System.out::println` string lekar kuch return nahi karta, isliye yeh fit baithta hai; wahin `String::length` ek `int` return karta hai, isliye yeh `Function` mein fit hota hai, `Consumer` mein nahi.

Method reference tabhi use karo jab lambda sirf us ek method ko call kar raha ho. Agar aapko null check lagana hai, koi word jodna hai, ya doosri call karni hai—jaise `name -> name.length() + 1`—to lambda likho.

### Code ki string nahi

`String::length` koi `"length"` naam ki string nahi hai jise runtime par dhoondha jaye. Compiler compile time par hi check kar leta hai ki `String` par `length` hai aur types match karte hain, isliye `String::lenght` jaisi spelling mistake turant compile error degi.

`forEach` list ki copy nahi banata, balki usi order mein elements par chalta hai. Kyunki humara example `ArrayList` use karta hai, isliye `"Aman"` aur phir `"Meera"` add karne par output hamesha isi order mein aayega, jabki `HashSet` kisi fixed order ka vaada nahi karta.

Jab aapko sirf `String` ki length chahiye, to `String::length` bilkul saaf hai; lekin agar length ke saath `"letters"` jodna ho ya khali naam ko `"guest"` banana ho, to uske liye lambda likhna padega. Agle streams chapter mein `Integer::sum` ka use numbers jodne ke liye hoga—abhi yahan stream pipeline laane ki zaroorat nahi hai.

| | method reference | lambda |
| --- | --- | --- |
| Kya hai | Ek maujood method ki taraf pointer | Chhoti body jo aap likho |
| Syntax | `String::length` | `text -> text.length()` |
| Kab use karo | Body sirf wahi call hoti | Aap check, shabd, ya doosra step jodte ho |
| Speed ya memory | Lambda jaisi class generation | Wahi |
| Common pitfall | Jab body shuddh call na ho tab use karna | Lambda jo sirf ek method ko aage bheje |

Method ka naam le kar ruk jao to `::` use karo. Call se zyada likhna ho to lambda likho.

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

`apply("Meera")` `"Meera".length()` hai. Result 5 hai. `forEach` har element pe ek baar `println` call karta hai. Order `add` ka order hai. Pehle Aman, phir Meera. Consumer `System.out` se bound hai. Lambda `text -> System.out.println(text)` wahi lines print karta. Reference wahi lambda hai, parameter ke bina.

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

`Add` ka ek method do ints leta hai aur int deta hai. `Integer.sum` wahi shape hai. Isliye reference compile hota hai. 40 + 10 = 50. Yahan koi list nahi hai. Koi stream nahi hai. Sirf method ka naam hai. Lambda `(left, right) -> Integer.sum(left, right)` wahi number deta hai. Likhai zyada hai.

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
