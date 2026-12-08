---
title: Wrapper classes
slug: wrapper-classes
section: java-core
description: Integer woh object hai jo int rakhta hai. Autoboxing conversion chhupata hai. Cache ki wajah se 127 pe == true hai aur 128 pe false. equals use karo.
tags: [integer, autoboxing, cache]
template: concept
---

## Why it matters

`int` null nahi ho sakta, isliye gayab marks aur 0 ek jaise dikhte hain. Fee service ko "abhi amount nahi" kehna ho to object chahiye. `Integer` wahi object hai. Phanda `==` hai. Do variables jo 127 rakhein wahi object ho sakte hain, aur jo 128 rakhein nahi, bina exception ke. Interviewer cache, autoboxing, `parseInt` versus `valueOf`, aur woh null chahta hai jo unbox pe crash kare. Asli job mein marks gayab hota hai, null store hota hai, aur phir use number ki tarah jod diya jata hai.

## Definition

Wrapper woh object hai jo ek primitive rakhta hai. `Integer` ek `int` rakhta hai. Autoboxing compiler ka `int` ko `Integer` banana hai, aur unboxing ulta.

Sikke ko lifaafe mein socho. Sikka `int` hai. Lifafa `Integer` hai. Lifafa na ho, woh null hai. Sikka null nahi ho sakta. Gayab lifafa khol kar sikka jodna wahi crash hai.

Chhota example: `Integer a = 127` aur `Integer b = 127` pe `a == b` true hai. Wahi lines 128 pe false hain.

## How it works

### Boxing aur cache

`Integer a = 127` primitive slot nahi hai. Compiler `Integer.valueOf(127)` likhta hai. `valueOf` hamesha naya object nahi banata. -128 se 127 tak, dono simit, woh cached object deta hai. Program mein har `valueOf(127)` wahi object hai, isliye `==` true hai. `valueOf(128)` har baar naya object banata hai, isliye do variables jo 128 rakhein do objects hain aur `==` false hai. Numbers dono taraf barabar hain. `equals` value pe chalta hai aur dono jodon pe true hai.

Cache isliye hai taaki chhote numbers, jo programs baar baar use karte hain, har line pe naya object na hon. Yeh speed ka chunav hai, yeh vaada nahi ki `==` numbers compare karta hai. Range `Integer` ke liye language ka hissa hai. Ispe bharosa mat karo. Jo reader 127 ko 128 kar de, test true se false ho jaayega aur stack trace nahi aayegi.

Unboxing doosri disha hai. `int sum = a + 1` lifafa kholta hai, 1 jodta hai, aur primitive rakhta hai. `a` 127 tha, to `sum` 128 hai. Agar `a` null ho, kholna `NullPointerException` throw karta hai. Woh program yahan nahi chalta. Fix arithmetic se pehle `a == null` check karna hai, ya primitive rakhna jab gayab hona mumkin na ho. `null == null` true hai aur throw nahi karta. Throw unbox hai, null check nahi.

### parseInt aur valueOf

`Integer.parseInt("86")` primitive `86` return karta hai. Woh box nahi karta. `Integer.valueOf("86")` `Integer` return karta hai, aur 86 cache ke andar hai, isliye cached object hai. `parseInt` tab jab `int` chahiye hisaab ke liye aur text hona hi chahiye. `valueOf` tab jab object chahiye. Dono `"8a"` pe `NumberFormatException` throw karte hain. Woh failure unchecked hai. Yeh chapter galat text nahi chalata. Jab text insaan se aaye, use pakdo, jo exceptions wala chapter hai.

Objects pe `equals` numbers compare karta hai. `==` lifaafe compare karta hai. Do marks ka check `equals` hona chahiye, `String` wala hi lesson, alag wajah se: cache `==` ko sahi dikhata hai jab tak number -128 se 127 ke bahar na nikal jaaye.

| | int | Integer |
| --- | --- | --- |
| Kya hai | Primitive number | Object jo woh number rakhe |
| Syntax | `int n = 86;` | `Integer n = 86;` ya `Integer.valueOf(86)` |
| Kab use karo | Hisaab, jab value hamesha ho | Gayab (null), ya API jo object maange |
| Speed ya memory | Bits, object nahi | Object, -128 se 127 cache |
| Common pitfall | "Gayab" nahi dikha sakta | `==` 127 pe true, 128 pe false |

Kaun sa chunoon? `int` use karo jab tak null ya object na chahiye. Jab `Integer` ho, `equals` se compare karo. Numbers milte hain ya nahi, yeh `==` se mat poochho.

| | parseInt | valueOf |
| --- | --- | --- |
| Kya hai | Text se primitive | Text ya int se Integer |
| Syntax | `Integer.parseInt("86")` | `Integer.valueOf("86")` |
| Kab use karo | Number jodna hai | Object chahiye, baad mein null bhi |
| Speed ya memory | Object nahi | -128 se 127 ke andar cache |
| Common pitfall | Baad mein gayab value unbox karna | Cache ke bahar result pe `==` |

Kaun sa chunoon? `parseInt` us number ke liye jo jodoge. `valueOf` jab agla holder `Integer` ho. Dono null string nahi lete. Call se pehle check karo.

Doosre wrappers yahi shape hain: `Long`, `Double`, `Boolean`. `Double` pe chhote integer wala cache nahi jo `==` ko safe banaye. Har wrapper pe `equals` behtar hai. Programs `Integer` pe rehte hain kyunki wahi cache hai jo poocha jata hai.

## Example

127 cache hai. 128 nahi. Chaar lines guess karo.

```java CacheCheck.java run
public class CacheCheck {
    public static void main(String[] args) {
        // valueOf caches -128 through 127; 128 is a new object each time
        Integer a = 127;
        Integer b = 127;
        Integer c = 128;
        Integer d = 128;
        System.out.println(a == b);
        System.out.println(c == d);
        System.out.println(a.equals(b));
        System.out.println(c.equals(d));
    }
}
```

**Expected output**

```output
true
false
true
true
```

`a` aur `b` dono `valueOf(127)` hain, ek cached object, isliye `==` true hai. `c` aur `d` do objects hain jo 128 rakhte hain, isliye `==` false hai. `equals` dono baar true hai kyunki numbers milte hain. Marks check ka fix `equals` hai. Test 127 se 128 karna aur `==` ko `equals` na karna, yahi tarika hai jisse hara test laal ho jaaye.

Jod unbox karta hai. Line guess karo.

```java UnboxSum.java run
public class UnboxSum {
    public static void main(String[] args) {
        // + unboxes, then the result is a primitive
        Integer marks = 40;
        int total = marks + 2;
        System.out.println(total);
    }
}
```

**Expected output**

```output
42
```

`marks + 2` lifafa kholta hai, 2 jodta hai, aur `int` rakhta hai. Print 42 hai, primitive, isliye `total` pe cache ka sawal nahi. Agar `marks` null hota, yeh line throw karti. Fix plus se pehle null test hai. Is program ka `marks` 40 hai, isliye throw nahi.

Text se number, do tareeke. Dono lines guess karo.

```java ParseCheck.java run
public class ParseCheck {
    public static void main(String[] args) {
        // parseInt is the primitive; valueOf is the object
        int plain = Integer.parseInt("86");
        Integer box = Integer.valueOf("86");
        System.out.println(plain);
        System.out.println(box);
    }
}
```

**Expected output**

```output
86
86
```

Dono lines ek jaisi dikhti hain kyunki `Integer` print karne pe number dikhta hai. Types alag hain. `plain` `int` hai. `box` object hai, aur 86 cache ke andar hai. `"8a"` dono calls se `NumberFormatException` throw karega. Woh text nahi chalta. Jab insaan ne string type ki ho, use pakdo.

Khud try karo. `Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200;` `a == b`, `c == d`, aur `c.equals(d)` kya print karte hain?

:::answer
a == b true hai kyunki 100, -128 se 127 ke andar hai aur dono variables cached object share karte hain. c == d false hai kyunki 200 cache ke bahar hai aur har valueOf naya object banata hai. c.equals(d) true hai kyunki numbers milte hain. Jab sawal number ka ho, equals use karo.
:::

## Common mistakes

- Do `Integer` pe `==` isliye lagana kyunki 127 pe chal gaya.
- Null `Integer` ko `marks + 1` mein unbox karna aur `NullPointerException` ki ummeed na rakhna.
- `parseInt` aur `valueOf` ko ek type samajhna. Ek `int` hai, ek `Integer`.
- Har local ko wrapper banana jo kabhi null nahi. `int` seedha hai aur cache se dangaa nahi karta.
- Format error pakad kar 0 se aage badhna, jo kharab string ko waise chhupata hai jaise khali catch fee ko.
- Sochna ki `Double` pe wahi cache trick hai. Wrappers ko `equals` se compare karo.

## Summary

- **Lifafa.** `Integer` `int` rakhta hai aur null ho sakta hai. `int` nahi ho sakta.
- **Cache.** `valueOf` -128 se 127 tak ek object dobara deta hai. 128 har baar naya object hai.
- **equals.** Yeh number compare karta hai. `==` object compare karta hai, jise cache number check jaisa dikhata hai jab tak dikhana band na kare.
- **Unbox.** Hisaab lifafa kholta hai. Null lifafa throw karta hai.
- **Text.** `parseInt` `int` deta hai. `valueOf` `Integer` deta hai.

Aage ek list jo badhti hai. Library card ki shelf fixed array thi. `ArrayList` woh type hai jo zaroorat pe slot jodti hai, aur element ka type angle brackets mein likha jaayega.

## Practice

1. `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;` `a == b` aur `c == d` kya print karte hain, aur `c.equals(d)` kya print karta hai?

:::answer
a == b true print karta hai. Dono 127 ka cached object hain. c == d false print karta hai. 128 cache ke bahar hai, isliye har assignment naya Integer banata hai. c.equals(d) true print karta hai kyunki dono objects 128 rakhte hain. Jo check marks ke liye == use kare, 127 pe pass hoga aur 128 pe fail, bina exception ke.
:::

2. `Integer marks = null;` aur agli line `int total = marks + 2;` hai. Kya hota hai, aur fix kya hai agar gayab marks crash na kare?

:::answer
Line NullPointerException throw karti hai. Plus marks ko unbox karta hai, aur null ke andar koi int nahi. Fix arithmetic se pehle marks == null check karna hai aur add chhodna, ya int rakhna jab marks hamesha ho. marks == null print karna safe hai aur throw nahi karta. Crash unbox hai.
:::

## Interview Q&A

:::qa
127 ke do Integer pe == true kyun hai aur 128 pe false?
---
Integer a = 127 compile hote waqt Integer.valueOf(127) hai. valueOf -128 se 127 tak har value ka ek cached object deta hai, isliye dono variables us object pe hain aur == true hai. valueOf(128) har call pe naya object banata hai, isliye == false hai chahe dono 128 rakhein. equals dono cases mein true hai kyunki woh number compare karta hai. Cache memory ka chunav hai. Yeh numeric comparison nahi hai.
:::

:::qa
Autoboxing kya hai?
---
Compiler valueOf daalta hai jab aap int ko Integer mein assign karte ho, aur unbox daalta hai jab aap Integer ko int ki tarah use karte ho. Integer marks = 40 aur int total = marks + 2 dono dishaayein hain. Aap conversion nahi likhte. Null ki zimmedari phir bhi aapki hai. Null unbox karna NullPointerException throw karta hai. Primitive int null nahi ho sakta, isliye crash sirf wrapper pe aata hai.
:::

:::qa
parseInt kab chunoge, valueOf kyun nahi?
---
parseInt int return karta hai. Use karo jab hisaab karna ho aur text hona hi chahiye. valueOf Integer return karta hai, cache use karke jab number -128 se 127 ke andar ho. Use karo jab agla variable object ho, jise baad mein null kar sako. Dono NumberFormatException throw karte hain jab text number na ho. Woh exception unchecked hai. Jab insaan ne text type kiya ho, use pakdo. Use pakad kar 0 mat maan lo jab tak 0 imaan daar fallback na ho jo user ko dikhao.
:::

:::qa
Integer null kyun ho sakta hai aur int nahi?
---
int number ke bits hain. "Gayab" ke liye extra state nahi. Integer reference hai. Reference kisi object pe na point kare, woh null hai. Isliye gayab marks Integer hai aur jo marks hamesha ho woh int reh sakta hai. Object ki keemat woh null hai jise unbox se pehle check karna hai. Null Integer jodna crash hai. Do Integer ko == se compare karna cache ka phanda hai. equals number check hai, jab aap jaante ho woh null nahi.
:::

:::qa
Kya har number Integer hona chahiye taaki null mile?
---
Nahi. Loop ka index, count, aur total jo hamesha ho, int hone chahiye. Unhe unbox bhool nahi sakte, aur == numeric equality hai. Integer boundary pe rakho jahan gayab hona asli ho: form ka field jo student khali chhode, column jo null allow kare. Hisaab ke andar, null check ke baad ek baar unbox karo aur int rakho. Cache ka dangaa sirf wrapper pe rehta hai.
:::
