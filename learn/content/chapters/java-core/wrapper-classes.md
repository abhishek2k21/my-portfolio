---
title: Wrapper classes
slug: wrapper-classes
section: java-core
description: Integer primitive int ko object mein wrap karta hai. Autoboxing conversion chhupati hai, aur Integer.valueOf -128 se 127 tak cache karta hai—isliye equals use karo.
tags: [integer, autoboxing, cache]
template: concept
---

## Why it matters

Primitive `int` `null` nahi ho sakta, jisse "missing" aur `0` ek jaise dikhte hain. `Integer` `null` allow karta hai, par do `Integer`s ko `==` se compare karne mein trap hai: `127 == 127` `true` hai (cached), jabki `128 == 128` `false` hai (do alag objects).

Asli job mein yeh yahan dikhega: nullable DTO fields, `Map<String, Integer>` lookups, aur JSON deserialization jahan `null` unbox karne par `NullPointerException` aata hai.

## Definition

**Wrapper class** (`Integer`, `Long`, `Double`, `Boolean`) ek primitive value ko object mein wrap karti hai.
- **Autoboxing / unboxing:** Compiler `Integer.valueOf(...)` aur `.intValue()` se `int` <-> `Integer` automatically convert karta hai.
- **Nullable:** Wrappers `null` ho sakte hain, primitives nahi—`null` unbox karne par `NullPointerException` aata hai.
- **Integer cache (`-128` se `127`):** `Integer.valueOf()` is range mein cached objects reuse karta hai, isliye `==` references compare karta hai, values nahi.

## How it works

### 1. Autoboxing, Cache, aur `==` vs `equals`

`Integer a = 127;` compile hokar `Integer.valueOf(127)` banta hai. `-128`..`127` ki values same cached object return karti hain; iske bahar har baar naya `Integer` allocate hota hai:

```text
Integer a = 127, b = 127;  // a == b true hai (same cached object)
Integer c = 128, d = 128;  // c == d false hai (do alag objects)
c.equals(d);               // true (numeric value compare karta hai)
```

- **`null` unbox karne par crash:** Agar `marks` `null` ho, to `int sum = marks + 2;` `NullPointerException` throw karta hai. Pehle `marks != null` check karo, ya jab absence possible na ho tab primitive `int` rakho.

### 2. `Integer.parseInt` vs `Integer.valueOf`

| | `Integer.parseInt("86")` | `Integer.valueOf("86")` |
| --- | --- | --- |
| Return type | Primitive `int` | `Integer` object (`-128`..`127` cached) |
| Kab use karo | Bina `null` wale math/comparisons | Collections, generics, ya nullable fields |
| Invalid input (`"8a"`) | `NumberFormatException` throw karta hai | `NumberFormatException` throw karta hai |
| Common pitfall | `null` pass karna (`NumberFormatException`) | Cache range ke bahar `==` se compare karna |

Kaun sa chunein? Arithmetic ke liye default `int` aur `parseInt` rakho; `Integer` aur `valueOf` sirf tab lo jab object ya `null` chahiye, aur wrappers ko hamesha `equals()` se compare karo.

## Example

Pehle, `127` `Integer` cache hit karta hai (`==` `true` hai), jabki `128` alag objects banata hai (`==` `false` hai).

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
`a == b` `true` print karega (`100` cached hai), `c == d` `false` print karega (`200` alag objects banata hai), aur `c.equals(d)` `true` print karega (numeric values match karti hain).
:::

## Common mistakes

- **Wrappers ko `==` se compare karna:** `-128`..`127` ke liye chalta hai aur bade numbers par silently fail hota hai.
- **`null` unbox karna:** `marks + 1` ya `int x = map.get("missing")` par `NullPointerException` aata hai.
- **Har jagah `Integer` use karna:** Counters, indices, aur non-null math ke liye primitive `int` rakho taaki allocations aur `NPE` se bacho.
- **`parseInt` aur `valueOf` mein confuse hona:** `parseInt` `int` deta hai; `valueOf` `Integer` deta hai.

## Summary

- Wrapper classes (`Integer`, `Long`, `Double`) generics aur collections ke liye primitives ko nullable objects mein wrap karti hain.
- `Integer.valueOf()` `-128` se `127` tak cache karta hai; iske bahar naye objects bante hain.
- Wrapper values ko hamesha `.equals()` se compare karo, `==` se kabhi nahi.
- `null` wrapper par arithmetic karne se unboxing ke waqt `NullPointerException` aata hai; pehle `null` check karo.
- Primitive `int` ke liye `Integer.parseInt` aur `Integer` object ke liye `Integer.valueOf` use karo.

Aage `Exceptions` dikhayega ki Java `NumberFormatException` aur `NullPointerException` jaisi runtime failures ko cleanly kaise handle karta hai.

## Practice

1. Diya hai `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;`. `a == b`, `c == d`, aur `c.equals(d)` kya print karenge?

:::answer
`true`, `false`, aur `true`. `127` cached hai (`==` `true` hai), `128` alag objects banata hai (`==` `false` hai), aur `equals` values compare karta hai (`true`).
:::

2. Maan lo `Integer marks = null;` aur agli line `int total = marks + 2;` hai. Runtime par kya hoga, aur ise kaise rokein?

:::answer
`marks` unbox karte waqt `NullPointerException` throw hoga. Pehle `if (marks != null)` check karo, ya agar absence valid nahi hai to primitive `int` use karo.
:::

## Interview Q&A

:::qa
`Integer` `127` par `==` `true` aur `128` par `false` kyun hota hai?
---
`Integer a = 127` compile hokar `Integer.valueOf(127)` banta hai, jo `-128`..`127` ke liye cached object deta hai. `127` ke upar `valueOf` har baar naya `Integer` allocate karta hai, isliye `==` alag references compare karke `false` deta hai.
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
