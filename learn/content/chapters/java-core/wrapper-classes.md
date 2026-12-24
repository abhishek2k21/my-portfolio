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

`127` `Integer.valueOf` se cache hota hai, jabki `128` nahi hota. Print hone wali chaaron boolean lines guess karo.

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

`a` aur `b` dono compile hoke `Integer.valueOf(127)` bante hain, jo wahi cached object return karta hai, isliye `a == b` `true` hai. Iske ulta, `128` `-128` se `127` ke cache se bahar hai, isliye `c` aur `d` do alag objects hain aur `c == d` `false` aata hai. Kyunki `equals` andar ke `int` numbers ko compare karta hai, `a.equals(b)` aur `c.equals(d)` dono `true` print karte hain. Hamesha `equals` use karein taaki aapka code `127` par pass hokar `128` par chupke se fail na ho jaye.

Agle example mein addition apne aap `Integer` ko `int` mein unbox karta hai. Output guess karo.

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

`marks + 2` `Integer` object se `40` nikalta hai, usmein `2` jodta hai, aur `42` ko primitive `int total` mein store karta hai. Agar `marks` `null` hota, toh unboxing par `NullPointerException` aata, isliye kisi nullable wrapper par calculation karne se pehle hamesha `marks == null` check karein.

Teesre example mein `"86"` ko primitive `int` aur `Integer` object dono mein parse kiya gaya hai. Dono lines guess karo.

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

Dono lines `86` print karti hain, halanki unke types alag hain: `plain` ek primitive `int` hai, jabki `box` ek `Integer` object hai (cache se, kyunki `86` `-128` se `127` ke beech hai). Dono mein se kisi ko bhi `"8a"` jaisa galat text dene par `NumberFormatException` aata hai, jise user input parse karte waqt catch karna chahiye.

Khud try karo. Maan lo `Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200;` diya hai. `a == b`, `c == d`, aur `c.equals(d)` kya print karenge?

:::answer
`a == b` `true` print karega kyunki `100` `-128` se `127` ke beech hai aur dono variables ek hi cached `Integer` object ko point karte hain. `c == d` `false` print karega kyunki `200` cache ke bahar hai, isliye har assignment naya object banata hai. `c.equals(d)` `true` print karega kyunki dono objects mein ek hi number (`200`) hai.
:::

## Common mistakes

- Chhote numbers (jaise `127`) par chal gaya isliye do `Integer` objects ko `==` se compare karna.
- `marks + 1` jaise expressions mein bina `null` check kiye `null` `Integer` ko unbox karna, jisse `NullPointerException` aata hai.
- `parseInt` (`int`) aur `valueOf` (`Integer`) ke return types mein confuse hona.
- Har local variable ko `Integer` bana dena jab `null` mumkin hi na ho; primitive `int` zyada simple hai aur cache ya null ke phande se bachata hai.
- `NumberFormatException` ko catch karke chupke se `0` maan lena, jisse galat user input chhup jata hai.
- Yeh maan lena ki `Double` mein bhi `Integer` jaisa small-value cache hota hai; sabhi wrapper objects ko hamesha `equals` se compare karein.

## Summary

- **Object wrapper:** `Integer` ek `int` ko object mein rakhta hai aur `null` ho sakta hai, jabki `int` `null` nahi ho sakta.
- **Integer cache:** `Integer.valueOf` `-128` se `127` tak ki values cache karta hai; iske bahar har baar naya object banta hai.
- **Values ke liye `equals`:** `equals` numbers ko sahi se compare karta hai, jabki `==` object references compare karta hai.
- **Unboxing:** Arithmetic operation apne aap primitive `int` nikalta hai, aur agar wrapper `null` ho toh `NullPointerException` throw karta hai.
- **Strings parse karna:** `Integer.parseInt` primitive `int` deta hai, jabki `Integer.valueOf` `Integer` object deta hai.

Agle chapter mein aap Exceptions seekhenge—kaise `NumberFormatException` ya `null` references jaisi runtime errors ko program crash kiye bina cleanly handle kiya jata hai.

## Practice

1. Diya hai `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;`. `a == b`, `c == d`, aur `c.equals(d)` kya print karenge?

:::answer
`a == b` `true` print karega kyunki dono `127` ka cached object share karte hain. `c == d` `false` print karega kyunki `128` `-128` se `127` ke cache se bahar hai, isliye `c` aur `d` alag objects hain. `c.equals(d)` `true` print karega kyunki `equals` unke numbers (`128`) ko compare karta hai.
:::

2. Maan lo `Integer marks = null;` aur agli line `int total = marks + 2;` hai. Runtime par kya hoga, aur jab marks gayab hon tab crash se kaise bachein?

:::answer
Yeh `NullPointerException` throw karega kyunki `+` operator `marks` ko `int` mein unbox karne ki koshish karta hai aur `null` ke andar koi value nahi hai. Crash se bachne ke liye arithmetic karne se pehle `if (marks == null)` check karein (ya agar marks hamesha maujood hon toh primitive `int` use karein).
:::

## Interview Q&A

:::qa
Do `127` wale `Integer` par `==` `true` aur `128` par `false` kyun hota hai?
---
`Integer a = 127;` compile hote waqt `Integer.valueOf(127)` banta hai. Java `-128` se `127` tak ke `Integer` objects cache karta hai, isliye `a` aur `b` ek hi object ko point karte hain aur `a == b` `true` hota hai. `128` ke liye `valueOf(128)` har baar naya object banata hai, isliye `c == d` `false` hota hai. Dono cases mein `equals` `true` deta hai kyunki woh numeric value compare karta hai.
:::

:::qa
Autoboxing aur unboxing kya hain?
---
Autoboxing ka matlab hai compiler ka khud primitive ko uske wrapper mein badalna (`Integer marks = 40;` jo `Integer.valueOf(40)` banta hai), aur unboxing ka matlab hai wrapper se wapas primitive nikalna (`int total = marks + 2;`). Bhale hi yeh apne aap hota hai, unboxing se pehle `null` check karne ki zimmedari aapki hi hoti hai.
:::

:::qa
`Integer.valueOf` ki jagah `Integer.parseInt` kab use karna chahiye?
---
Jab aapko calculation ke liye primitive `int` chahiye aur `null` ki zaroorat na ho, tab `parseInt` use karein. Jab aapko `Integer` object chahiye (jaise collection mein rakhne ya nullable value dikhane ke liye), tab `valueOf` use karein. Dono galat string par `NumberFormatException` throw karte hain.
:::

:::qa
`Integer` `null` kyun ho sakta hai jabki `int` nahi ho sakta?
---
`int` seedhe numeric bits store karta hai aur usmein "gayab" dikhane ke liye koi extra state nahi hoti. `Integer` ek object reference hai jo `null` ko point karke value na hone ko dikha sakta hai—jiske liye unboxing se pehle `null` check aur comparison ke liye `equals` zaroori hota hai.
:::

:::qa
Kya har number ko `Integer` banana chahiye taaki `null` mil sake?
---
Nahi. Loop counters, array indices, aur aise totals jo hamesha maujood hote hain, unhe primitive `int` hi rakhna chahiye—yeh halka hota hai, unboxing par `NullPointerException` nahi deta, aur `==` se seedhe compare hota hai. `Integer` sirf wahan rakhein jahan value gayab ho sakti hai (jaise optional form fields ya generics), aur `null` check ke baad ek baar unbox kar lein.
:::
