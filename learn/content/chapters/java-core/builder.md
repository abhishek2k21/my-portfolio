---
title: "Builder"
slug: builder
section: java-core
description: "Builder pattern named fluent setters (jo this return karein) aur final build() call se positional argument bugs ke bina objects banata hai."
tags: ["builder", "constructor", "chain"]
code: java
template: concept
---

## Why it matters

Jab constructor ek saath kai `String` arguments leta hai (`new Label("medium", "cheese")`), to do arguments swap karne par bhi code compile ho jaata hai aur chupchap `"cheese medium"` bana deta hai. Builder positional parameters ko named methods se badal deta hai taaki call site par har value ka role saaf dikhe.

Asli job mein yeh yahan dikhega: HTTP request configs, DTOs, ya `HttpClient`/`UriComponentsBuilder` objects ko kai optional fields ke saath banana, bina lambi telescoping constructors likhe.

## Definition

**Builder** pattern named setter methods ke zariye step by step object banata hai aur aakhir mein `build()` se final result deta hai.
- Har setter (`size(...)`, `cheese(...)`) ek field store karta hai aur `this` return karta hai taaki calls chain ho sakein.
- `build()` call hone tak aapke paas builder hota hai—finished result nahi.
- Setters ka call order final output order तय nahi karta; `build()` assembly aur validation control karta hai.

## How it works

### 1. Fluent Chaining aur `build()`

```text
String line = new LabelBuilder()
    .size("medium")   // LabelBuilder (this) return karta hai
    .cheese("cheese") // LabelBuilder (this) return karta hai
    .build();         // assemble karke final String return karta hai
```

- **Compile-time safety:** Jahan `String` chahiye wahan adhoora `LabelBuilder` pass karne par compile error aata hai.
- **Order independence:** `.cheese("cheese").size("medium")` call karne par bhi wahi `"medium cheese"` milta hai kyunki `build()` `size + " " + cheese` format karta hai.
- **Validation:** Agar koi zaroori setter skip ho jaaye, to woh field `null` rehti hai (`"null cheese"`) jab tak `build()` validate na kare.

### 2. Builder vs Positional Constructor

| | Builder | Positional constructor |
| --- | --- | --- |
| Kya hai | Named fluent setters + `build()` | Ek positional call mein saare arguments |
| Syntax | `.size("medium").cheese("cheese").build()` | `new Label("medium", "cheese")` |
| Kab use karo | Ek hi type ki kai fields ya optional fields | Kam arguments aur alag types |
| Common pitfall | `build()` bhoolna, ya required fields skip karna | Do `String` arguments chupchap swap ho jaana |

Kaun sa chunein? Jab ek hi type ke kai parameters ya optional fields hon tab **builder** chunein; jab sirf 2–3 distinct-type arguments hon tab normal **constructor** use karein.

## Example

Pehle `size("medium")` aur `cheese("cheese")` chain karein aur `build()` se finalize karein.

```java DeskLabel.java run
public class DeskLabel {
    public static void main(String[] args) {
        // builder stores size and cheese, then joins the two words
        String line = new LabelBuilder().size("medium").cheese("cheese").build();
        System.out.println(line);
    }
}

class LabelBuilder {
    private String size;
    private String cheese;

    LabelBuilder size(String size) {
        this.size = size;
        return this;
    }

    LabelBuilder cheese(String cheese) {
        this.cheese = cheese;
        return this;
    }

    String build() {
        return size + " " + cheese;
    }
}
```

**Expected output**

```output
medium cheese
```

- Har setter `this` return karta hai, aur `build()` `"medium cheese"` return karta hai.

Ab `size("medium")` se pehle `cheese("cheese")` call karein—`build()` ab bhi `size` ko pehle format karta hai.

```java CheeseFirst.java run
public class CheeseFirst {
    public static void main(String[] args) {
        // cheese is set first; build still joins size, a space, then cheese
        String line = new LabelBuilder().cheese("cheese").size("medium").build();
        System.out.println(line);
    }
}

class LabelBuilder {
    private String size;
    private String cheese;

    LabelBuilder size(String size) {
        this.size = size;
        return this;
    }

    LabelBuilder cheese(String cheese) {
        this.cheese = cheese;
        return this;
    }

    String build() {
        return size + " " + cheese;
    }
}
```

**Expected output**

```output
medium cheese
```

- Setter call order se farak nahi padta kyunki `build()` hamesha `size + " " + cheese` jodta hai.

### Khud try karo

Agar aap `build()` bhool jayein, to aapke paas kis type ki value hogi, aur agar `size` kabhi set na ho to `build()` kya return karega?

:::answer
`build()` ke bina expression ka type `String` ke bajay `LabelBuilder` hoga (jahan `String` chahiye wahan compile error). Agar `size` set na ho, to woh `null` rehta hai aur `build()` `"null cheese"` return karta hai.
:::

## Common mistakes

- **`build()` bhoolna:** Finished result ke bajay `LabelBuilder` milta hai.
- **Setter order ko output order samajhna:** Assembly order `build()` tay karta hai (`size` phir `cheese`).
- **1–2 fields ke liye builder likhna:** Jahan simple constructor saaf ho wahan extra boilerplate badhta hai.
- **`build()` mein validation chhodna:** Unset fields `null` reh jaati hain jab tak `build()` check na kare.

## Summary

- Builder pattern `this` return karne wale named fluent setters use karta hai taaki call sites self-documenting rahein.
- `build()` call karne par final `String` (`"medium cheese"`) milta hai; bina `build()` ke aapke paas `LabelBuilder` rehta hai.
- Setter order output order par asar nahi daalta: `.cheese(...).size(...)` ab bhi `"medium cheese"` deta hai.
- Jab ek hi type (jaise `String`) ke kai fields hon, to builders silent positional argument swaps ko rokte hain.
- Jab arguments kam aur distinct types ke hon, tab normal constructor use karein.

Aage `Factory` dikhayega ki `new` calls ko ek factory method ke peeche kaise centralize karte hain taaki callers sirf interfaces par depend karein.

## Practice

1. `size("medium")` aur `cheese("cheese")` call karne ke baad `build()` kya print karta hai?

:::answer
`medium cheese`. Setters `LabelBuilder` par dono fields store karte hain, aur `build()` unhe ek space se jodta hai.
:::

2. Jab dono parameters `String` hon to `new Label("cheese", "medium")` compile kyun ho jaata hai, aur builder ise kaise rokta hai?

:::answer
Dono parameters ka type `String` hai, isliye unhe swap karna type-valid rehta hai. Builder named methods (`size`, `cheese`) use karta hai taaki call site par har argument ka matlab saaf rahe.
:::

## Interview Q&A

:::qa
Constructors ke muqable Builder pattern kaun si problem solve karta hai?
---
Yeh positional argument swaps (khaaskar kai `String` ya optional fields ke saath) rokta hai aur `this` return karne wale named fluent setters + final `build()` method dekar telescoping constructor overloads se bachata hai.
:::

:::qa
Agar cheese pehle aur size baad mein set ho, to build() kya return karega?
---
`"medium cheese"`. Har setter apni field alag store karta hai, aur `build()` final formatting (`size + " " + cheese`) control karta hai.
:::

:::qa
Agar build() bhool jayein, ya koi setter skip karein to kya hoga?
---
`build()` bhoolne par `String` ke bajay `LabelBuilder` milta hai. Setter skip karne par woh field `null` rehti hai (`"null cheese"`), jab tak `build()` required fields validate na kare.
:::

:::qa
Builder se behtar normal constructor kab hota hai?
---
Jab class mein distinct types ke sirf 2–3 required arguments hon, tab normal constructor zyada simple rehta hai aur extra boilerplate se bachata hai.
:::
