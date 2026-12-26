---
title: Optional
slug: optional
section: java-core
description: Optional explicitly ek aisi value model karta hai jo present ya empty ho sakti hai, aur silent null returns ko safe unwrapping se replace karta hai.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

Jab koi lookup method record na milne par chupchaap `null` return kar deta hai, to method signature dekh kar caller ko koi warning nahi milti. Code aaram se compile ho jata hai, aur phir teen methods aage jaakar app `NullPointerException` se crash ho jaati hai.

`Optional` isi possibility ko seedhe return type mein dikha deta hai. Chupchaap `null` dene ke bajaye method ek `Optional<T>` box return karta hai jisme ya to value hogi ya woh empty hoga—taaki caller ko missing case wahin handle karna pade.

## Definition

**`Optional<T>`** ek immutable container hai jisme ya to ek non-null value hoti hai ya kuch nahi (`Optional.empty()`).

`null` aa sakta hai ya nahi, iske hisaab se ise do tareekon se banate hain:
- `Optional.of(val)` aisi value wrap karta hai jo kabhi `null` nahi honi chahiye—agar `val` `null` hua, to turant `NullPointerException` aata hai.
- `Optional.ofNullable(val)` non-null `val` ko wrap karta hai, aur `val` `null` hone par `Optional.empty()` return karta hai.

Value bahar nikalne ke liye `orElse(...)`, `orElseGet(...)`, ya `orElseThrow(...)` use karte hain.

## How it works

### `orElse` banaam `orElseGet` ko trace karna

Production code mein `Optional` ka sabse bada trap yahin hai. Maan lo `opt` mein pehle se `"Meera"` rakha hai, aur aap yeh do lines dekhte ho:

```text
String name = opt.orElse("guest");                // saste constants ke liye theek
String user = opt.orElseGet(() -> loadDefault()); // lazy: present hone par loadDefault() skip
```

Kyunki `orElse(...)` ek normal Java method call hai, uska argument **pehle** evaluate hota hai—is baat se pehle ki `orElse` check kare ki `Optional` bhara hai ya khaali. Agar tum `opt.orElse(loadDefault())` likhoge, to Java har baar `loadDefault()` chalayega—bhale hi `"Meera"` pehle se `opt` ke andar maujood ho.

`orElseGet(supplier)` isliye behtar hai kyunki yeh ek `Supplier` lambda leta hai. Java `supplier.get()` ko sirf tabhi chalata hai jab `opt` sach mein empty ho; agar `"Meera"` present hai, to `loadDefault()` bilkul nahi chalega. Aur bina check kiye `.get()` kabhi mat chalana—empty `Optional` par `.get()` `NoSuchElementException` phekta hai, jo `null` jitna hi khatarnak hai.

### Unwrapping options aur design rules

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| Kya karta hai | Value ya eager default deta hai | Value ya lazy supplier deta hai | Value deta hai ya throw karta hai |
| Syntax | `opt.orElse("guest")` | `opt.orElseGet(() -> "guest")` | `opt.get()` |
| Kab use karo | Saste constants | DB/API calls, object creation | Naye code mein avoid karein |
| Common pitfall | `orElse` mein mehnge calls dena | Constants ko unnecessary wrap karna | `NoSuchElementException` throw karna |

`Optional` ko sirf **method return type** ke roop mein rakho (jaise repository `findById(...)` ya `stream.findFirst()`). Class fields ya method parameters mein `Optional` mat lagao—warna koi caller `Optional` ki jagah hi `null` pass kar dega, aur absence ke do-do matlab ban jayenge.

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

- Bina check kiye `.get()` call karna; empty `Optional` par yeh `NoSuchElementException` throw karta hai, isliye `orElse`, `orElseGet`, ya `orElseThrow` use karein.
- `orElse(...)` ke andar koi database call ya object creation pass kar dena, kyunki woh value present hone par bhi eagerly chal jata hai—mehnge fallback ke liye `orElseGet(...)` lagayein.
- `Optional` ko class field ya method parameter bana dena, jisse `null` `Optional` reference aa sakta hai aur faltu wrapper overhead badhta hai.
- Jab `val` `null` ho sakta ho tab `Optional.of(val)` call kar dena; yeh turant `NullPointerException` deta hai, isliye nullable values ke liye `Optional.ofNullable(val)` use karein.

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
