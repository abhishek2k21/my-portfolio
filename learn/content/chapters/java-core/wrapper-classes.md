---
title: Wrapper Classes
slug: wrapper-classes
section: java-core
description: Integer and the other wrappers, autoboxing, parsing, aur the cache trap.
tags: [wrapper, autoboxing, integer]
---

## Why it matters

Primitive type seedha value rakhta hai. `int` ek number hai, object nahi. Uska koi method nahi, aur woh `null` nahi ho sakta. Kai jagah Java ko object chahiye: collection, generic type, aur woh API jo "value gayab hai" dikhane ke liye `null` rakhti hai. Wrapper class us primitive ki object form hai. `int` ka wrapper `Integer` hai.

Is chapter mein teen hisse hain. Pehle wrappers kyun hain, aur collection unhe kyun maangta hai. Phir boxing: compiler primitive aur wrapper ke beech value kaise khiskata hai, aur `null` ko `int` banate hi program kyun girta hai. Ant mein `parseInt`, `valueOf`, aur `Integer` ka cache jo `-128` se `127` tak `==` ko jhoot ka sach dikha sakta hai.

Abhishek, payment code mein yeh trap seedha nuksaan karta hai. Do `Integer` objects dono 200 hon, aur `==` false bole. Card ki fee aur UPI ka amount number se same hain, reference se nahi. Compare galat tool se karoge to sahi payment bhi reject ho jayegi. Is chapter ka cache wala program wahi dikhata hai.

## Definition

Wrapper primitive ka object hai. Integer int ko lapeta hai, Double double ko, Boolean boolean ko. Autoboxing primitive ko wrapper banata hai jab method object maange. Unboxing wapas karta hai. Null ka unboxing NullPointerException deta hai. Integer.parseInt text padh kar primitive lautaata hai. Chhote Integer cache ki wajah se kuch == checks ittefaq se pass ho jaate hain.

## Example

Brute force har number ko text ki tarah rakhta hai aur har use pe parse karta hai. Better step ek baar parse karke int banata hai. Optimal choice arithmetic ke liye primitive hai aur wrapper sirf wahan jahan object zaroori ho, jaise numbers ki list. Wrappers ko == se compare karna brute mistake hai. equals ya primitive comparison optimal check hai.

#### 1.1 Object form of a primitive

`int age = 24` ek primitive hai. `Integer age = Integer.valueOf(24)` usi number ka object hai. Object ke paas methods hain. Primitive ke paas nahi. `Integer.parseInt` aur `Integer.valueOf` class ke static methods hain. `int` pe aap `parseInt` nahi likh sakte, kyunki `int` class nahi hai.

Har primitive ka ek hi wrapper naam hai. `int` ka `Integer`, `char` ka `Character`, `boolean` ka `Boolean`. Spelling mein `int` chhota hai aur `Integer` class hai, isliye bada I. `char` ka wrapper `Char` nahi kehlata. `Character` poora word hai. Galat naam "cannot find symbol" ban jaata hai.

Wrapper object heap pe rehta hai. Primitive variable apni value khud rakhta hai. Assignment `Integer boxed = age` ek naya reference banati hai, number ki copying jaisi seedhi baat nahi. Agle section ka autobox yahi kaam compiler se karwata hai. Aap khud `valueOf` na likho, tab bhi woh call ho sakti hai.

#### 1.2 Collections need objects

Isliye wrapper "extra class" nahi hai. Woh collection ka ticket hai. Bina ticket ke number list mein baith hi nahi sakta. Aage ke chapters `List<Integer>` aur `Box<Integer>` dikhayenge. Wahan `int` seedha type parameter nahi banega. Yahan se yeh yaad rakho: generic angle brackets ke andar reference type aata hai.

#### 2.1 Autobox and unbox

Autoboxing woh conversion hai jisme compiler primitive ko wrapper bana deta hai. Unboxing ulta hai: wrapper se primitive. `Integer boxed = age` jab `age` ek `int` hai, to compiler `Integer.valueOf(age)` laga deta hai. `int again = boxed` pe compiler `boxed.intValue()` laga deta hai. Aapki line chhoti dikhti hai. Bytecode mein method call hoti hai.

`FormAge` yeh dono conversion, parsing, aur cache ko ek file mein dikhata hai. Pehle do prints parsing aur box-unbox hain. Aakhri do prints cache hain, jinhe agla section kholega. Program ko yahin padh lo, cache ki lines ko abhi note kar lo.

```java FormAge.java run
public class FormAge {
    public static void main(String[] args) {
        // 127 stays in the Integer cache, 200 does not
        String typed = "24";
        int age = Integer.parseInt(typed);
        Integer boxed = age;
        int again = boxed;
        System.out.println(age);
        System.out.println(again);
        System.out.println(Integer.valueOf(127) == Integer.valueOf(127));
        System.out.println(Integer.valueOf(200) == Integer.valueOf(200));
    }
}
```

**Expected output**

```output
24
24
true
false
```

`typed` text hai, number nahi. `parseInt` use `int` 24 banata hai. `boxed = age` autobox hai. `again = boxed` unbox hai. Dono prints 24 hain, kyunki number bacha hua hai. Wrapper ek chakkar laga ke wapas primitive ban sakta hai, jab tak woh `null` na ho.

#### 2.2 null unbox crashes

`Integer empty = null` ek reference hai jo kisi object pe nahi hai. Use `int` mein daalte hi compiler `empty.intValue()` likh deta hai. `null` pe method call `NullPointerException` hai. Yeh compile time pe nahi rukta, kyunki type `Integer` hai aur `null` us type ki valid value hai. Girna runtime pe hota hai.

```java UnboxTrap.java run
public class UnboxTrap {
    public static void main(String[] args) {
        // unboxing a null Integer throws NullPointerException
        Integer empty = null;
        String result;
        try {
            int value = empty;
            result = String.valueOf(value);
        } catch (NullPointerException ex) {
            result = "null unbox";
        }
        System.out.println(result);
    }
}
```

**Expected output**

```output
null unbox
```

`null` aur `0` alag hain. `intValue` `null` pe zero nahi deta. Woh girta hai. Koi purani aadat yeh soch sakti hai ki khali ka matlab zero hai. Java ka unbox aisa nahi maanta. Zero chahiye ho to khud likho: null ho to 0, warna `intValue`. Woh faisla aapka code kare, chup chap conversion nahi.

#### 3.1 parseInt and valueOf

`Integer.valueOf(String)` `Integer` object deta hai. Andar woh parse karta hai aur phir box karta hai. `Integer.valueOf(int)` seedha object deta hai, aur cache wala rasta yahin hai. Naam same hai, parameter alag hai. Overload hai. String wala parse hai. int wala box hai.

#### 3.2 Integer cache from -128 to 127

`equals` number dekhta hai. `Integer.valueOf(200).equals(Integer.valueOf(200))` true hoga, chahe `==` false ho. Payment, fee, aur age ko wrapper pe `equals` se milao, ya unbox karke `int` pe `==` karo. `==` ko tabhi chhodo jab aap jaan ke identity poochh rahe ho. Roz ke number pe aap identity nahi poochh rahe.

> Yaad rakho: Integer ka cache -128 se 127 tak hai. Us range ke bahar == do wrappers ko alag bol sakta hai, chahe number same ho. Number ke liye equals use karo.

## Dry run

FormAge 24 print karta hai. Form ka text number mein parse hua, aur 24 wahi number hai. Agar text poora number na hota, parseInt throw karta. UnboxTrap null unbox print karta hai. Code ne null Integer ke unboxing ki failure pakdi. Us line mein null shabd hi lesson hai: wrapper null tha, aur primitive conversion nahi chal saki.

## Common mistakes

- Integer a = 200; Integer b = 200; aur a == b pe bharosa. Cache yeh promise nahi karti.
- Null Integer ko int mein unbox karna.
- Tight arithmetic loop mein wrapper, har step pe boxing ka kharcha.
- Khaali text pe parseInt. Yeh NumberFormatException deta hai. Pehle text check karo.

## Summary

- **1. Why wrappers.** `Integer age = Integer.valueOf(24)` usi number ka object hai.
- **2. Boxing.** Autoboxing woh conversion hai jisme compiler primitive ko wrapper bana deta hai.
- **3. Parsing and cache.** `Integer.parseInt(String)` primitive `int` deta hai.
- Integer ka cache -128 se 127 tak hai. Us range ke bahar == do wrappers ko alag bol sakta hai, chahe number same ho. Number ke liye equals use karo.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `int` `null` kyun nahi ho sakta, aur `Integer` kyun ho sakta hai? Form ki khali umar pe kaun sa type behtar hai?

:::answer
**Jawab:** `int` `null` nahi ho sakta kyunki primitive ke paas reference nahi hota. Uske andar hamesha koi number hota hai. `Integer` object hai, isliye uska reference `null` ho sakta hai, matlab koi object hai hi nahi.

```java NullAgeAnswer.java run
public class NullAgeAnswer {
    public static void main(String[] args) {
        // a blank form age fits in Integer; int must hold a number
        Integer blank = null;
        int filled = 24;
        int zero = 0;
        System.out.println(blank == null);
        System.out.println(filled);
        System.out.println(zero);
    }
}
```

**Expected output**

```output
true
24
0
```
:::

2. `ArrayList<int>` compile kyun nahi hota? List mein number rakhna ho to type kya likhoge?

:::answer
**Jawab:** `ArrayList<int>` compile nahi hota kyunki type argument reference maangta hai. `int` primitive hai, class nahi. List mein number rakhna ho to `List<Integer>` ya `ArrayList<Integer>` likho. `add(24)` pe compiler `24` ko `Integer` bana deta hai. 1. `List<Integer> ages` wada hai: is list ki value `Integer` hogi. 2.

```java ListIntegerAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class ListIntegerAnswer {
    public static void main(String[] args) {
        // a list stores Integer objects, not the primitive int
        List<Integer> ages = new ArrayList<>();
        ages.add(24);
        System.out.println(ages.get(0));
        System.out.println(ages.size());
        System.out.println(new ArrayList<Integer>().isEmpty());
    }
}
```

**Expected output**

```output
24
1
true
```
:::

3. `Integer boxed = age` pe compiler kaun sa method laga deta hai? `int again = boxed` pe kaun sa?

:::answer
**Jawab:** `Integer boxed = age` pe compiler `Integer.valueOf(age)` laga deta hai. Ise autobox kehte hain: primitive se wrapper. `int again = boxed` pe compiler `boxed.intValue()` laga deta hai. Ise unbox kehte hain: wrapper se primitive. `age` ki value `24` hai. 1. `int age = 24` primitive hai.

```java BoxUnboxAnswer.java run
public class BoxUnboxAnswer {
    public static void main(String[] args) {
        // the short assignments are valueOf and intValue
        int age = 24;
        Integer boxed = Integer.valueOf(age);
        int again = boxed.intValue();
        Integer shortForm = age;
        int shortAgain = shortForm;
        System.out.println(age);
        System.out.println(again);
        System.out.println(shortAgain);
    }
}
```

**Expected output**

```output
24
24
24
```
:::

## Interview Q&A

:::qa
Wrapper class primitive se alag kya hai?
---
Primitive seedha value hai. `int`, `double`, `boolean` null nahi ho sakte aur unpe methods nahi hote. Wrapper us value ka object hai. `Integer` `int` ka object hai, `Character` `char` ka, `Boolean` `boolean` ka. Object null ho sakta hai aur uspe `equals`, `intValue`, aur static `parseInt` jaise methods hote hain. `java.lang` mein yeh classes automatic milti hain.
:::

:::qa
Autoboxing aur unboxing kya karte hain?
---
Autoboxing primitive ko wrapper bana deta hai. `Integer boxed = age` ke peeche `Integer.valueOf(age)` hota hai. Unboxing wrapper ko primitive bana deta hai. `int again = boxed` ke peeche `boxed.intValue()` hota hai. `FormAge` mein dono ke baad print 24 hi rehta hai. Yeh conversion tab girti hai jab wrapper null ho.
:::

:::qa
parseInt aur valueOf mein kya farak hai?
---
`Integer.parseInt("24")` primitive 24 deta hai. Text kharab ho to `NumberFormatException` aati hai. `Integer.valueOf("24")` `Integer` object deta hai. `Integer.valueOf(24)` bhi object deta hai, aur `-128` se `127` tak cache use karta hai. Naam ek hai, parameter batata hai ki parse ho raha hai ya box. Jo method `int` maange, use `parseInt` seedha de sakta hai.
:::

:::qa
Integer cache == ko kaise dhoka deta hai?
---
`valueOf` `-128` se `127` tak same cached object de sakta hai. `FormAge` mein `valueOf(127) == valueOf(127)` true hai, kyunki dono references ek object pe hain. `valueOf(200) == valueOf(200)` false hai, kyunki 200 us wade ke bahar hai aur do alag objects ban sakte hain. Number same hai, `==` false hai.
:::

:::qa
null ko int mein daalne se kya hota hai?
---
Compiler unbox likh deta hai, yani `intValue()`. `null` pe woh call `NullPointerException` hai. `UnboxTrap` try ke andar yahi karta hai aur catch `null unbox` rakhta hai. `String.valueOf` wali line chalti hi nahi, kyunki girna usse pehle ho jaata hai. `null` zero nahi hai. Unbox zero nahi bhar deta.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Number classes](https://docs.oracle.com/javase/tutorial/java/data/numberclasses.html)
2. [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html)
3. [Numbers and strings](https://docs.oracle.com/javase/tutorial/java/data/index.html)
4. [Autoboxing](https://docs.oracle.com/javase/tutorial/java/data/autoboxing.html)
5. [Primitive types](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)
6. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
