---
title: var
slug: var-keyword
section: java-core
description: var keyword compile time par initializer se local variable ka static type infer karta hai aur Java ko strongly typed rakhta hai.
tags: [var, local, inference]
template: concept
---

## Why it matters

`Map<String, List<OrderItem>>` jaise lambe generic type names local declarations ko clutter karte hain aur asli logic se dhyaan hatate hain. `var` compiler ko right-hand side se woh exact type infer karne deta hai, bina variable ko dynamic banaye.

Asli job mein yeh yahan dikhega: verbose local declarations (`var entries = new ArrayList<String>()`) ya loop variables ko chhota karna, poori compile-time type safety ke saath.

## Definition

**`var`** **local variable type inference** (Java 10+) ke liye ek reserved type name hai.
- Compiler initializer se static type infer karta hai aur **use lock kar deta hai**—reassign ki jaane wali values usi type ki honi chahiye.
- Usi line par initializer zaroori hai (`var x;` aur `var x = null;` compile nahi hote).
- Class fields, method parameters, aur return types par **illegal** hai.

## How it works

### 1. Compile-Time Inference, Dynamic Typing Nahi

Compile hone ke baad `var name = "Meera"` bytecode mein bilkul `String name = "Meera"` jaisa hota hai, aur `var marks = 86` ek primitive `int` hai. Memory layout (stack primitive vs. heap object reference) aur `equals`/`toString` behavior nahi badalta.

```text
var name = "Meera";                 // String infer hua; name = 86 compile nahi hoga
var names = new ArrayList<String>(); // ArrayList<String> infer hua
var bad = new ArrayList<>();         // PITFALL: ArrayList<Object> infer hua!
```

Collections ke saath `var` use karte waqt generic type argument hamesha right-hand side par rakhein; khali diamond `<>()` `Object` infer kar leta hai.

### 2. `var` vs. Explicit Types Kahan Use Karein

| | `var` local | Explicit local | Field / Parameter |
| --- | --- | --- | --- |
| Type resolution | Compile time par infer | Explicitly likha | Explicit hona zaroori |
| Syntax | `var name = "Meera"` | `String name = "Meera"` | `private String name;` |
| Kab use karo | RHS par type saaf ho (`new ...`, literal) | RHS vague method ho (`lookup()`) | Hamesha required |
| Common pitfall | Khali diamond `new ArrayList<>()` | Verbose generic boilerplate | `var` use karna (compile error) |

Kaun sa chunein? Jab right-hand side se type saaf dikhe (`new ArrayList<String>()`, `"Meera"`) tab `var` use karein. Jab right-hand side koi opaque method call ho (`String id = fetchId()`) tab explicit type likhein.

## Example

Pehle `var` se ek `String` aur ek primitive `int` infer karein.

```java VarLocal.java run
public class VarLocal {
    public static void main(String[] args) {
        // var is still a String and an int
        var name = "Meera";
        var marks = 86;
        System.out.println(name);
        System.out.println(marks);
    }
}
```

**Expected output**

```output
Meera
86
```

Agla, right-hand side par `<String>` rakhkar `ArrayList<String>` infer karein.

```java VarList.java run
import java.util.ArrayList;

public class VarList {
    public static void main(String[] args) {
        // var is still ArrayList of String
        var names = new ArrayList<String>();
        names.add("Meera");
        System.out.println(names.get(0));
    }
}
```

**Expected output**

```output
Meera
```

### Khud try karo

`var marks = 86`. Kya print hoga, aur kya agli line `marks = "Meera"` ho sakti hai?

:::answer
`86` print hoga, aur `marks = "Meera"` compile nahi hoga kyunki `marks` primitive `int` ke roop mein lock ho chuka hai.
:::

## Common mistakes

- **Fields, parameters, ya return types par `var` use karna:** Sirf local variables (aur Java 11+ lambda parameters) mein `var` allowed hai.
- **Initializer chhodna ya `null` dena:** `var x;` aur `var x = null;` compile nahi hote kyunki infer karne ke liye koi type nahi hota.
- **`var` ko khali diamond `<>` ke saath milana:** `var list = new ArrayList<>()` `ArrayList<String>` ke bajaye `ArrayList<Object>` infer karta hai.
- **Unclear return types chhupana:** `var x = process()` padhne walon ko `process()` dekhne par majboor karta hai; jab RHS self-evident na ho tab explicit types likhein.

## Summary

- `var` compile time par initializer se local variable ka static type infer karta hai.
- Inferred type permanently lock ho jaata hai (`var marks = 86` `int` hai aur baad mein `String` nahi rakh sakta).
- `var` ko hamesha declaration line par hi non-`null` expression se initialize karein.
- Khali diamond `<>()` ke bajaye generic type arguments right par rakhein (`new ArrayList<String>()`).
- Class fields, method parameters, aur return types par `var` mana hai.

Aage `Records` compact, immutable data carriers laata hai jo getter/equals/toString boilerplate khatam karte hain.

## Practice

1. Aap `var name = "Meera";` aur `var marks = 86;` likhte hain. Kya print hoga, aur compiler ne kaun se types infer kiye?

:::answer
`Meera`, phir `86`. Compiler ne `name` ke liye `String` aur `marks` ke liye primitive `int` infer kiya.
:::

2. Aap `var names = new ArrayList<String>();` likhte hain, `add("Meera")` call karte hain, aur `names.get(0)` print karte hain. Kya print hoga, aur class field par `var` illegal kyun hai?

:::answer
`Meera`. Class fields class ke public/binary contract ka hissa hote hain aur constructors mein initialize ho sakte hain, isliye unke types explicit hone chahiye.
:::

## Interview Q&A

:::qa
Kya var Java ko dynamically typed banata hai?
---
Nahi. `var` sirf compile-time type inference hai. Compiler initializer se exact static type nikal kar bytecode mein likhta hai; incompatible type reassign karne par code compile nahi hota.
:::

:::qa
Class field mein var kyun nahi use kar sakte?
---
Field types class contract ka hissa hote hain jinhein external callers bina constructor body dekhe padhte hain, aur fields aksar inline ke bajaye constructors mein initialize hoti hain.
:::

:::qa
Jab aap var list = new ArrayList<>() likhte hain to kya hota hai?
---
Right par koi type argument na hone se compiler `ArrayList<String>` ke bajaye `ArrayList<Object>` infer kar leta hai. `var` ke saath right par hamesha type parameter rakhein.
:::

:::qa
Kya var memory allocation ya performance badalta hai?
---
Nahi. `var marks = 86` ab bhi stack par primitive `int` hai, aur `var names = new ArrayList<String>()` ab bhi heap object ka stack reference hai. Yeh sirf source syntax badalta hai.
:::