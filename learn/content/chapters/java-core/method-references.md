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

Pehle method references ki madad se string ki length nikalte hain aur list ke har naam ko print karte hain. Teen output lines guess karein.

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

`len.apply("Meera")` `"Meera".length()` chalakar `5` return karta hai. Uske baad `names.forEach(System.out::println)` insertion order mein har naam ke liye `System.out` par `println` call karta hai (`"Aman"` phir `"Meera"`). `String::length` aur `System.out::println` bilkul `text -> text.length()` aur `text -> System.out.println(text)` lambdas ki tarah hi kaam karte hain, bas parameter ka naam likhna nahi padta.

Agla example static method reference ka hai, jisme dono numbers arguments ki tarah `Integer.sum` ko pass hote hain.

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

`Add.apply` do `int` lekar ek `int` return karta hai, jo `Integer.sum(int, int)` se seedha match karta hai, isliye `add.apply(40, 10)` `50` return karta hai. Yeh `(left, right) -> Integer.sum(left, right)` ka hi chhota roop hai.

Khud try karo: `String::length` ko `"Aman"` par apply kiya gaya hai. `apply("Aman")` kaunsa integer return karega?

:::answer
`4`. `"Aman"` mein chaar characters hain; `apply("Aman")` `"Aman"` ko receiver banakar `String.length()` chalata hai, bilkul waise hi jaise `"Meera"` ne `5` diya tha.
:::

## Common mistakes

- Jab null check ki bhi zaroorat ho tab `String::length` use karne ki koshish karna—wahan lambda likhein.
- `HashSet` par `forEach(System.out::println)` chalakar fixed print order ki ummeed karna.
- `Card::new` jaisa constructor reference likhna jab koi constructor functional interface ke parameters se match na karta ho.
- `length` ko runtime par dhoondhi jaane wali string samajhna, jabki compiler use compile time par check karta hai.
- Jab body mein do steps hon tab method reference use karna—extra steps lambda mein aate hain.
- `forEach` ko `String::length` pass karna, jabki `forEach` `Function` ke bajaye `Consumer` (`void` return) chahta hai.

## Summary

- **Single call:** Method reference ek aise lambda ka shorthand hai jo sirf ek maujood method call karta hai.
- **Unbound instance:** `String::length` aane wale argument ko receiver object banata hai.
- **Bound instance:** `System.out::println` mein target object (`System.out`) pehle se tay rehta hai.
- **Static aur constructor:** `Integer::sum` aur `Card::new` baaki do forms hain.
- **Order collection par depend karta hai:** `ArrayList.forEach` insertion order rakhta hai, jabki `HashSet` nahi.

Aage streams aapko bina manual loop likhe filter, map, aur reduce karne dete hain, jahan pipeline mein `String::length` aur `Integer::sum` jaise method references use hote hain.

## Practice

1. `Function<String, Integer> len = String::length;` ke saath `len.apply("Meera")` kya print karega?

:::answer
`5`. `apply` `"Meera"` ko receiver banakar `String.length()` call karta hai aur character count return karta hai, jo `text -> text.length()` ke barabar hai.
:::

2. Ek `ArrayList` mein `"Aman"` aur phir `"Meera"` add karke `forEach(System.out::println)` chalaya jata hai. Dono output lines kya hongi?

:::answer
Pehle `Aman` aur phir `Meera`. `forEach` `ArrayList` ko insertion order mein visit karke `System.out` par `println` call karta hai (`HashSet` is order ki guarantee nahi deta).
:::

## Interview Q&A

:::qa
Method reference kya hota hai?
---
Method reference ek aise lambda ka shorthand hai jiski body sirf ek maujood method ko call karti hai—jaise `text -> text.length()` ke liye `String::length` ya `text -> System.out.println(text)` ke liye `System.out::println`. Compiler compile time par hi check kar leta hai ki method maujood hai aur target functional interface se match karta hai. Jab null check ya extra logic chahiye ho tab lambda likhein.
:::

:::qa
Method references ki chaar forms kaun si hain?
---
1. Static method (`Integer::sum`), jahan saare parameters method arguments ban jaate hain.
2. Bound instance (`System.out::println`), jahan receiver object (`System.out`) pehle se tay hota hai.
3. Unbound instance (`String::length`), jahan pehla argument receiver object ban jata hai.
4. Constructor (`Card::new`), jo functional interface ke parameters wale constructor se match karta hai.
Target functional interface tay karta hai ki kaun si form fit hogi.
:::

:::qa
RefUse mein forEach ka output order stable kyun hai?
---
Kyunki `names` ek `ArrayList` hai, isliye `forEach` pehle index `0` (`"Aman"`) aur phir index `1` (`"Meera"`) par chalta hai. Method references elements ko sort ya reorder nahi karte; agar aap `ArrayList` ko `HashSet` se badal dein toh `forEach` insertion order ki guarantee nahi dega.
:::

:::qa
Lambda method reference se zyada saaf kab hota hai?
---
Jab body ek simple call se zyada kuch kare—jaise `name -> name == null ? 0 : name.length()` mein null check hai, aur `extra -> fee + extra` ek local variable capture karke jodta hai. Dono ko single method reference se nahi likha ja sakta.
:::

:::qa
Kya method reference runtime reflection se kaam karta hai?
---
Nahi. Yeh lambda ki tarah hi compile hokar functional interface ki implementation class banata hai, bina kisi runtime string lookup ke. `String::length` compile time par `String` ke against check hota hai, isliye `String::lenght` jaisi spelling mistake turant compile error deti hai.
:::
