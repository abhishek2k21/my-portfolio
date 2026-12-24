---
title: Wrapper classes
slug: wrapper-classes
section: java-core
description: Integer woh object hai jo int rakhta hai. Autoboxing conversion chhupata hai. Cache ki wajah se 127 pe == true hai aur 128 pe false. equals use karo.
tags: [integer, autoboxing, cache]
template: concept
---

## Why it matters

`int` kabhi `null` nahi ho sakta, isliye gayab marks aur `0` marks ek jaise dikhte hain. Agar kisi fee service ko batana ho ki "abhi amount nahi hai," toh use ek object chahiye aur `Integer` wahi kaam karta hai. Yahan sabse bada phanda `==` hai: `127` rakhne wale do variables ek hi cached object ho sakte hain, lekin `128` rakhne wale do alag objects hote hain, aur Java koi exception bhi nahi deta. Interview mein aapse cache, autoboxing, `parseInt` versus `valueOf`, aur `null` ko unbox karne par aane wale crash ke baare mein poocha jata hai. Asli job mein agar kisi student ka mark gayab ho aur woh `null` store ho jaaye, toh baad mein use number samajh kar jodne par program crash ho jata hai.

## Definition

Wrapper ek aisa object hota hai jo apne andar ek primitive value rakhta hai, jaise `Integer` ek `int` rakhta hai. English mein is object ko wrapper kehte hain. Jab compiler khud `int` ko `Integer` mein badal deta hai toh use autoboxing kehte hain, aur wapas `int` nikalne ko unboxing kehte hain. `Integer` `null` ho sakta hai, jabki `int` nahi ho sakta.

Chhota example: `Integer a = 127` aur `Integer b = 127` par `a == b` `true` aata hai, lekin wahi lines `128` ke saath `false` deti hain.

## How it works

### Boxing aur cache

`Integer a = 127` koi primitive slot nahi hai; compiler ise `Integer.valueOf(127)` mein badal deta hai. `-128` se `127` tak (dono shamil), `valueOf` naya object banane ke bajaye ek cached object return karta hai, isliye har `valueOf(127)` ek hi object hota hai aur `==` `true` deta hai. Lekin `valueOf(128)` har baar ek naya object banata hai, isliye `128` wale do variables par `==` `false` ho jata hai, bhale hi dono ki value barabar ho aur `equals` dono mein `true` de.

Yeh cache sirf speed aur memory bachane ke liye hai taaki baar-baar use hone wale chhote numbers har line par naya object na banayein. Yeh is baat ki guarantee nahi hai ki `==` numbers compare karta hai. Is cache range par kabhi bharosa mat kariye, kyunki agar koi test `127` se `128` kar de toh `==` wala check bina kisi error ke `true` se `false` ho jayega.

Unboxing iska ulta hai: `int sum = a + 1` object se number bahar nikalta hai, usme `1` jodta hai, aur ek primitive `int` mein store karta hai. Agar `a` `null` ho, toh yeh line `NullPointerException` throw karti hai (woh program yahan nahi chalaya gaya hai). Iska sahi fix yeh hai ki calculation se pehle `a == null` check karein, ya jab value gayab hona mumkin hi na ho toh `int` hi rakhein. Dhyaan rahe, `null == null` `true` hota hai aur crash nahi karta—crash hamesha unboxing ke waqt hota hai, null check par nahi.

### parseInt aur valueOf

`Integer.parseInt("86")` seedha primitive `86` return karta hai aur koi object nahi banata, jabki `Integer.valueOf("86")` ek `Integer` object return karta hai (jo `86` hone ki wajah se cache se milta hai). Jab aapko hisaab-kitaab ke liye `int` chahiye aur text hona hi chahiye, tab `parseInt` use karein; aur jab aapko object chahiye ho, tab `valueOf` lein. Dono hi `"8a"` jaise galat text par `NumberFormatException` throw karte hain—yeh ek unchecked failure hai jise user ke input par catch karna chahiye, jaisa exceptions chapter mein padha tha.

Objects par `equals` numbers ko compare karta hai, jabki `==` object references ko. Do marks compare karne ke liye hamesha `equals` use karein—yeh `String` jaisa hi sabak hai, bas yahan cache ki wajah se `-128` se `127` ke beech `==` sahi lagta hai aur uske bahar jaate hi toot jata hai.

| | int | Integer |
| --- | --- | --- |
| Kya hai | Primitive number | Object jo woh number rakhe |
| Syntax | `int n = 86;` | `Integer n = 86;` ya `Integer.valueOf(86)` |
| Kab use karo | Hisaab, jab value hamesha ho | Gayab (null), ya API jo object maange |
| Speed ya memory | Bits, object nahi | Object, -128 se 127 cache |
| Common pitfall | "Gayab" nahi dikha sakta | `==` 127 pe true, 128 pe false |

Aapko kaun sa chunna chahiye? Jab tak `null` ya object ki zaroorat na ho, `int` hi use karein. Jab `Integer` rakhein, toh numbers ko `equals` se compare karein, `==` se nahi.

| | parseInt | valueOf |
| --- | --- | --- |
| Kya hai | Text se primitive | Text ya int se Integer |
| Syntax | `Integer.parseInt("86")` | `Integer.valueOf("86")` |
| Kab use karo | Number jodna hai | Object chahiye, baad mein null bhi |
| Speed ya memory | Object nahi | -128 se 127 ke andar cache |
| Common pitfall | Baad mein gayab value unbox karna | Cache ke bahar result pe `==` |

Aapko kaun sa chunna chahiye? Jis number ko jodna ya calculate karna ho uske liye `parseInt` lein, aur jab agla variable `Integer` ho tab `valueOf` chunein. Dono mein se koi bhi `null` string nahi leta, isliye call karne se pehle check zaroor karein.

Baaki wrappers jaise `Long`, `Double`, aur `Boolean` bhi aise hi kaam karte hain, bas `Double` mein chhote numbers wala cache nahi hota jahan `==` dhokha de sake. Har wrapper ke liye `equals` hi behtar hai; humne examples `Integer` par rakhe hain kyunki interviews mein isi cache par sabse zyada sawaal aate hain.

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

`marks + 2` object se number nikalta hai, 2 jodta hai, aur `int` rakhta hai. Print 42 hai, primitive, isliye `total` pe cache ka sawal nahi. Agar `marks` null hota, yeh line throw karti. Fix plus se pehle null test hai. Is program ka `marks` 40 hai, isliye throw nahi.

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

- **Object.** `Integer` `int` rakhta hai aur null ho sakta hai. `int` nahi ho sakta.
- **Cache.** `valueOf` -128 se 127 tak ek object dobara deta hai. 128 har baar naya object hai.
- **equals.** Yeh number compare karta hai. `==` object compare karta hai, jise cache number check jaisa dikhata hai jab tak dikhana band na kare.
- **Unbox.** Hisaab number nikalta hai. Null object throw karta hai.
- **Text.** `parseInt` `int` deta hai. `valueOf` `Integer` deta hai.

Aage ek list jo badhti hai. Library card ki shelf fixed array thi. `ArrayList` woh type hai jo zaroorat pe slot jodti hai. Element ka type angle brackets mein likha jaayega.

## Practice

1. `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;` `a == b` aur `c == d` kya print karte hain? `c.equals(d)` kya print karta hai?

:::answer
a == b true print karta hai. Dono 127 ka cached object hain. c == d false print karta hai. 128 cache ke bahar hai, isliye har assignment naya Integer banata hai. c.equals(d) true print karta hai kyunki dono objects 128 rakhte hain. Jo check marks ke liye == use kare, 127 pe pass hoga aur 128 pe fail, bina exception ke.
:::

2. `Integer marks = null;` aur agli line `int total = marks + 2;` hai. Kya hota hai? Fix kya hai agar gayab marks crash na kare?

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
