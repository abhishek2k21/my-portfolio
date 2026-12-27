---
title: Wrapper classes
slug: wrapper-classes
section: java-core
description: Integer primitive int ko object mein wrap karta hai. Autoboxing conversion chhupati hai, aur Integer.valueOf -128 se 127 tak cache karta hai—isliye equals use karo.
tags: [integer, autoboxing, cache]
template: concept
---

## Why it matters

Primitive `int` seedhe raw bits rakhta hai (local `int` variable aam taur par method ke stack frame mein rehta hai, jabki `int` field apne object ke andar heap par rehta hai), isliye woh kabhi `null` nahi ho sakta—agar kisi student ka score missing hai, to `0` aur "missing" ek jaise lagenge. `int` ko `Integer` object mein wrap karne se aap `null` rakh sakte ho aur `ArrayList<Integer>` jaise generics mein numbers daal sakte ho (Lists chapter, chapter 29 mein detail aayegi).

Par yahan ek aisa trap hai jo lagbhag har Java developer ko interview mein phansata hai: `Integer a = 127, b = 127;` par `a == b` `true` deta hai, lekin number `128` karte hi `c == d` `false` ho jaata hai (default JVM settings par)! Ek baar aap heap memory mein `Integer.valueOf()` ka cache dekh lo, to yeh poora jaadu samajh aa jayega.

## Definition

**Wrapper class** (`Integer`, `Long`, `Double`, `Boolean`) ek primitive value ko immutable heap object mein wrap karti hai taaki woh `null` ho sake aur generics ya collections mein use ho sake. Compiler `int` aur `Integer` ke beech apne aap conversion karta hai—**autoboxing** `Integer.valueOf(...)` se primitive ko object banati hai, aur **unboxing** `.intValue()` se primitive wapas nikalti hai.

## How it works

### Autoboxing, `-128`..`127` cache, aur `==` jhooth kyun bolta hai

Jab aap `Integer a = 127;` likhte ho, to compiler use `Integer.valueOf(127)` bana deta hai. `Integer.valueOf` ke andar Java `-128` se `127` tak ke saare `Integer` objects ka ek ready-made cache rakhta hai. Isliye `a` aur `b` dono ko heap par **ek hi** cached object ka address milta hai, aur `a == b` check karta hai ki kya dono ek hi address par point kar rahe hain—jawab aata hai `true`.

Ab number `128` karo. Yeh guaranteed `-128`..`127` range ke bahar hai—default JVM par `Integer.valueOf(128)` naya `Integer` object banata hai (halanki `-XX:AutoBoxCacheMax` jaise flag se JVM zyada cache kar sakta hai). Ab `c` aur `d` ke paas do alag addresses hain, isliye dono mein `128` hone ke baad bhi `c == d` `false` deta hai:

```java
Integer a = 127, b = 127;  // dono cached Integer(127) par point karte hain -> a == b true
Integer c = 128, d = 128;  // guaranteed -128..127 cache ke bahar (default JVM par false)
c.equals(d);               // andar ki int value compare karta hai -> true
```

Aur `null` ko unbox karne se bachna: `int total = marks + 2;` likhne par Java use `marks.intValue() + 2` mein badalta hai. Agar `marks` `null` hua, to `.intValue()` turant `NullPointerException` throw kar dega. Isliye pehle `marks != null` check karo, ya jab "missing" valid hi na ho tab primitive `int` hi use karo.

Yahi trap `.equals()` par bhi hai: agar `a` khud `null` hai to `a.equals(b)` `NullPointerException` throw karta hai, kyunki `null` reference par method call ho raha hai. Jab koi bhi side `null` ho sakti ho, to `java.util.Objects.equals(a, b)` use karo—do `null` par `true`, ek `null` par `false`, warna woh `a.equals(b)` call karta hai.

### `Integer.parseInt` vs `Integer.valueOf`

Dono `"86"` jaisi `String` parse karte hain aur `"8a"` par `NumberFormatException` dete hain, par return type alag hai:

| | `Integer.parseInt("86")` | `Integer.valueOf("86")` |
| --- | --- | --- |
| Return type | Primitive `int` | `Integer` object (`-128`..`127` cached) |
| Kab use karo | Bina `null` wale math/comparisons | Collections, generics, ya nullable fields |
| Invalid input (`"8a"`) | `NumberFormatException` throw karta hai | `NumberFormatException` throw karta hai |
| Common pitfall | `null` pass karna (`NumberFormatException`) | Cache range ke bahar `==` se compare karna |

Math ya loop counters ke liye hamesha primitive `int` aur `parseInt` rakho—na heap allocation hogi, na `NullPointerException` ka darr. `Integer` aur `valueOf` sirf tab lo jab sach mein `null` ya generic collection chahiye ho, aur wrappers ko hamesha `.equals()` se compare karo.

## Example

Pehle, `127` guaranteed `Integer` cache hit karta hai (`==` `true` hai), jabki `128` default JVM settings par alag objects banata hai (`==` `false` hai, par spec isko guarantee nahi karta).

```java CacheCheck.java run
public class CacheCheck {
    public static void main(String[] args) {
        // valueOf guarantees cache for -128..127; 128 is outside that guarantee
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

- Wrapper values compare karne ke liye hamesha `.equals()` use karo taaki code `127` par pass hokar `128` par break na ho.

Agle example mein `+` apne aap `Integer marks` ko primitive `int` mein unbox karta hai.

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

- Agar `marks` `null` hota, to unboxing ke waqt `marks + 2` `NullPointerException` throw karta.

Aakhiri example mein `parseInt` primitive `int` deta hai, jabki `valueOf` `Integer` object deta hai.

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

- Dono `"8a"` jaise non-numeric input par `NumberFormatException` throw karte hain.

### Khud try karo

Diya hai `Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200;`. `a == b`, `c == d`, aur `c.equals(d)` kya print karenge?

:::answer
`a == b` `true` print karega (`100` cached hai), `c == d` default JVM settings par `false` print karega (`200` guaranteed cache ke bahar hai, isliye aam taur par alag objects bante hain; bada `-XX:AutoBoxCacheMax` ise `true` bana sakta hai), aur `c.equals(d)` `true` print karega (numeric values match karti hain).
:::

## Common mistakes

- Do `Integer` objects ko `.equals()` ke bajay `==` se compare karna: sirf `-128`..`127` hi guaranteed cached hai, isliye default JVM par bade IDs par `==` fail ho sakta hai (aur agar `-XX:AutoBoxCacheMax` se cache badha ho to `==` `true` bhi de sakta hai—isliye `==` par kabhi bharosa mat karo).
- `marks + 1` ya `int x = map.get("missing")` (maps chapter 31 mein aayenge; missing key par `get` `null` deta hai) jaise expression mein `null` wrapper unbox karna, jisse `NullPointerException` aata hai.
- Jab `a` `null` ho sakta ho tab `a.equals(b)` call karna, jo `NullPointerException` deta hai; iski jagah `Objects.equals(a, b)` use karo.
- Loop counters aur normal math ke liye bhi `int` ki jagah `Integer` use karna, jisse faltu heap allocations aur `NPE` ka risk badhta hai.
- `Integer.parseInt` (primitive `int` deta hai) aur `Integer.valueOf` (`Integer` object deta hai) mein confuse hona.

## Summary

- Wrapper classes (`Integer`, `Long`, `Double`) generics aur collections ke liye primitives ko nullable objects mein wrap karti hain.
- `Integer.valueOf()` `-128` se `127` tak cache karta hai; iske bahar caching JVM-dependent hoti hai (`==` par bharosa mat karo).
- Wrapper values ko hamesha `.equals()` (ya `a` `null` ho sakta ho to `Objects.equals(a, b)`) se compare karo, `==` se kabhi nahi.
- `null` wrapper par arithmetic karne se unboxing ke waqt `NullPointerException` aata hai; pehle `null` check karo.
- Primitive `int` ke liye `Integer.parseInt` aur `Integer` object ke liye `Integer.valueOf` use karo.

## Practice

1. Diya hai `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;`. `a == b`, `c == d`, aur `c.equals(d)` kya print karenge?

:::answer
Default JVM settings par `true`, `false`, aur `true`. `127` guaranteed cache mein hai (`==` `true` hai), `128` uske bahar hai isliye default JVM alag objects banata hai (`==` `false` hai, par guaranteed nahi), aur `equals` values compare karta hai (`true`).
:::

2. Maan lo `Integer marks = null;` aur agli line `int total = marks + 2;` hai. Runtime par kya hoga, aur ise kaise rokein?

:::answer
`marks` unbox karte waqt `NullPointerException` throw hoga. Pehle `if (marks != null)` check karo, ya agar absence valid nahi hai to primitive `int` use karo.
:::

## Interview Q&A

:::qa
`Integer` `127` par `==` `true` aur `128` par `false` kyun hota hai?
---
`Integer a = 127` compile hokar `Integer.valueOf(127)` banta hai, jo `-128`..`127` ke liye cached object deta hai. Guaranteed `-128`..`127` range ke upar default JVM naya `Integer` allocate karta hai (par JVM flags se cache badh sakta hai), isliye `==` alag references compare karke `false` deta hai.
:::

:::qa
Autoboxing aur unboxing kya hain, aur sabse bada pitfall kya hai?
---
Autoboxing primitive ko wrapper mein (`int` -> `Integer`) aur unboxing wapas primitive mein (`Integer` -> `int`) convert karta hai. Sabse bada pitfall `null` wrapper ko unbox karna hai, jo `NullPointerException` throw karta hai.
:::

:::qa
`Integer.parseInt` vs `Integer.valueOf` kab use karein?
---
Math ke liye primitive `int` chahiye to `parseInt` use karo; collections ya nullable fields ke liye `Integer` object chahiye to `valueOf` use karo.
:::

:::qa
Local counters ko `Integer` ke bajay `int` kyun rakhein?
---
Primitive `int` kam memory leta hai, boxing allocations se bachta hai, unboxing par `NullPointerException` nahi de sakta, aur `==` se seedhe compare hota hai.
:::

### Interview me ye bolo:

- "Collections primitives store nahi karti, isliye `int` aur `double` ke liye `Integer` aur `Double` wrapper classes use hoti hain."
- "`Integer.valueOf` sirf `-128` se `127` tak cache guarantee karta hai (JVM zyada cache kar sakta hai), isliye wrappers par `==` ke bajay hamesha `.equals()` lagana chahiye."
- "Agar `Integer` variable `null` ho aur use `int` mein unbox kiya jaaye, to turant `NullPointerException` aata hai."
