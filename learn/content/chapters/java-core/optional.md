---
title: Optional
slug: optional
section: java-core
description: Optional explicitly ek aisi value model karta hai jo present ya empty ho sakti hai, aur silent null returns ko safe unwrapping se replace karta hai.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

Missing record ke liye `null` return karne par callers null check bhool sakte hain aur baad mein `NullPointerException` se crash ho jaate hain. `Optional` callers ko call site par hi missing case explicitly handle karne par majboor karta hai.

Asli job mein yeh yahan dikhega: repository `findById(...)` methods, config lookups, ya `findFirst()` jaise stream terminal calls.

## Definition

**`Optional<T>`** ek container hai jisme ya to ek non-null value hoti hai ya kuch nahi (`Optional.empty()`).
- `Optional.of(val)` non-null value wrap karta hai aur `val` `null` hone par turant `NullPointerException` throw karta hai.
- `Optional.ofNullable(val)` `val` wrap karta hai, ya `val` `null` hone par `Optional.empty()` return karta hai.
- `orElse(...)`, `orElseGet(...)`, ya `orElseThrow(...)` se safely unwrap karein.

## How it works

### 1. `orElse` vs. `orElseGet`

`orElse(defaultVal)` `defaultVal` ko **eagerly** evaluate karta hai—tab bhi jab `Optional` mein pehle se value ho. `"guest"` jaise constant ke liye yeh theek hai, par database call ya object allocation ke liye wasteful hai.

`orElseGet(supplier)` **lazy** hai—`Supplier` lambda sirf tab chalta hai jab `Optional` empty ho:

```text
String name = opt.orElse("guest");                // saste constants ke liye theek
String user = opt.orElseGet(() -> loadDefault()); // lazy: present hone par loadDefault() skip
```

`Optional` par bina check kiye `.get()` kabhi call na karein—empty hone par yeh `NoSuchElementException` throw karta hai.

### 2. Design Rules

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| Kya karta hai | Value ya eager default deta hai | Value ya lazy supplier deta hai | Value deta hai ya throw karta hai |
| Syntax | `opt.orElse("guest")` | `opt.orElseGet(() -> "guest")` | `opt.get()` |
| Kab use karo | Saste constants | DB/API calls, object creation | Naye code mein avoid karein |
| Common pitfall | `orElse` mein mehnge calls dena | Constants ko unnecessary wrap karna | `NoSuchElementException` throw karna |

`Optional` ko sirf **method return type** ke roop mein use karein, kabhi class field ya method parameter ke roop mein nahi (`null` `Optional` iska maqsad khatam kar deta hai).

## Example

Pehle `orElse` aur `orElseGet` ke saath ek present `Optional` aur ek empty `Optional` unwrap karein.

```java MissingName.java run
import java.util.Optional;

public class MissingName {
    public static void main(String[] args) {
        // empty stays empty until orElse
        System.out.println(Optional.of("Meera").orElse("guest"));
        Optional<String> missing = Optional.empty();
        System.out.println(missing.orElse("guest"));
        System.out.println(missing.orElseGet(() -> "guest"));
    }
}
```

**Expected output**

```output
Meera
guest
guest
```

Agla, dekhein jab value present ho to `orElseGet` supplier ko skip kar deta hai.

```java PresentName.java run
import java.util.Optional;

public class PresentName {
    public static void main(String[] args) {
        // the supplier does not run when a value is present
        Optional<String> name = Optional.of("Meera");
        System.out.println(name.orElseGet(() -> "guest"));
    }
}
```

**Expected output**

```output
Meera
```

### Khud try karo

`Optional.empty().orElse("guest")` aur `Optional.of("Meera").orElse("guest")` ko compare karein. Kaun sa `"guest"` print karega?

:::answer
`Optional.empty().orElse("guest")` `"guest"` print karega, jabki `Optional.of("Meera").orElse("guest")` `"Meera"` print karega.
:::

## Common mistakes

- **Bina check kiye `get()` call karna:** Empty `Optional` par `NoSuchElementException` throw hota hai; `orElse`, `orElseGet`, ya `orElseThrow` use karein.
- **`orElse(...)` mein mehnga kaam pass karna:** Argument tab bhi evaluate hota hai jab value present ho; `orElseGet(...)` use karein.
- **Fields ya parameters mein `Optional` use karna:** Isse `null` `Optional` reference aa sakta hai aur extra wrapper overhead badhta hai.
- **`Optional.of(null)` call karna:** Turant `NullPointerException` throw hota hai; legacy nullable values ke liye `Optional.ofNullable(...)` use karein.

## Summary

- `Optional<T>` explicitly ek aisi return value model karta hai jo present ya empty ho sakti hai.
- `Optional.of(val)` `null` ko turant reject karta hai; `Optional.ofNullable(val)` `null` ko `Optional.empty()` mein badal deta hai.
- `orElse(val)` apna fallback eagerly evaluate karta hai; isse sirf saste constants ke liye use karein.
- `orElseGet(supplier)` apna fallback lazily evaluate karta hai, aur sirf empty hone par hi chalta hai.
- Raw `get()` se bachein aur `Optional` ko field ya parameter type ke roop mein use na karein.

Aage `LocalDate` aur `LocalTime` `java.util.Date` ke mutability bugs ke bina dates aur times ko saaf tareeke se model karte hain.

## Practice

1. `Optional.of("Meera").orElse("guest")` aur `Optional.empty().orElse("guest")` kya return karte hain?

:::answer
`"Meera"` aur `"guest"`.
:::

2. Ek `Optional` empty hai aur aap `orElseGet` mein `() -> "guest"` pass karte hain. Kya supplier chalega, aur kya print hoga?

:::answer
Haan, supplier chalega aur `"guest"` print hoga.
:::

## Interview Q&A

:::qa
null ke bajaye Optional kyun return karein?
---
`null` return karne par callers null checks bhool sakte hain aur baad mein `NullPointerException` se fail ho jaate hain. `Optional` absence ko return type mein encode karta hai aur `orElse`, `orElseGet`, ya `orElseThrow` se safe unwrapping force karta hai.
:::

:::qa
orElse aur orElseGet mein kya farak hai?
---
`orElse(value)` hamesha `value` ko evaluate karta hai, bhale hi `Optional` non-empty ho. `orElseGet(supplier)` `Supplier` lambda ko sirf tab invoke karta hai jab `Optional` empty ho, jisse bekaar kaam bachta hai.
:::

:::qa
Optional ko field ya method parameter ke roop mein kyun use nahi karna chahiye?
---
`Optional` ek return type ke roop mein design kiya gaya hai. Isse fields ya parameters mein use karne par callers `Optional` ke liye khud `null` pass kar sakte hain, jisse absence ke do roop aur wrapper overhead banta hai.
:::

:::qa
Optional.of vs Optional.ofNullable kab use karein?
---
Jab `val` kabhi `null` nahi hona chahiye tab `Optional.of(val)` use karein (yeh `NullPointerException` ke saath fail-fast karta hai). Jab `val` legitimately `null` ho sakta ho (jaise legacy API return wrap karna) tab `Optional.ofNullable(val)` use karein.
:::