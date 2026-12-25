---
title: Local var
slug: var-keyword
section: java-core
description: The var keyword infers a local variable's static type from its initializer at compile time while keeping Java strongly typed.
tags: [var, local, inference]
template: concept
---

## Why it matters

Long generic type names like `Map<String, List<OrderItem>>` clutter local declarations and distract from the actual logic. `var` lets the compiler infer that exact type from the right-hand side without making the variable dynamic.

Where you'll see this in a real job: shortening verbose local declarations (`var entries = new ArrayList<String>()`) or loop variables while keeping full compile-time type safety.

## Definition

**`var`** is a reserved type name for **local variable type inference** (Java 10+).
- The compiler infers the static type from the initializer and **locks it**—reassigned values must match that type.
- Requires an initializer on the same line (`var x;` and `var x = null;` do not compile).
- **Illegal** on class fields, method parameters, and return types.

## How it works

### 1. Compile-Time Inference, Not Dynamic Typing

Once compiled, `var name = "Meera"` is identical in bytecode to `String name = "Meera"`, and `var marks = 86` is a primitive `int`. Memory layout (stack primitive vs. heap object reference) and `equals`/`toString` behavior do not change.

```text
var name = "Meera";                 // inferred as String; name = 86 fails to compile
var names = new ArrayList<String>(); // inferred as ArrayList<String>
var bad = new ArrayList<>();         // PITFALL: inferred as ArrayList<Object>!
```

Always keep the generic type argument on the right-hand side when using `var` with collections; an empty diamond `<>()` infers `Object`.

### 2. Where to Use `var` vs. Explicit Types

| | `var` local | Explicit local | Field / Parameter |
| --- | --- | --- | --- |
| Type resolution | Inferred at compile time | Written explicitly | Must be explicit |
| Syntax | `var name = "Meera"` | `String name = "Meera"` | `private String name;` |
| When to use | Type is obvious on RHS (`new ...`, literal) | RHS is a vague method (`lookup()`) | Always required |
| Common pitfall | Empty diamond `new ArrayList<>()` | Verbose generic boilerplate | Using `var` (compile error) |

Which one should you pick? Use `var` when the right-hand side makes the type obvious (`new ArrayList<String>()`, `"Meera"`). Write the explicit type when the right-hand side is an opaque method call (`String id = fetchId()`).

## Example

First, infer a `String` and a primitive `int` with `var`.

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

Next, infer `ArrayList<String>` by keeping `<String>` on the right-hand side.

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

### Try it yourself

`var marks = 86`. What is printed, and could the next line be `marks = "Meera"`?

:::answer
`86` is printed, and `marks = "Meera"` will not compile because `marks` is locked as primitive `int`.
:::

## Common mistakes

- **Using `var` on fields, parameters, or return types:** Only local variables (and Java 11+ lambda parameters) allow `var`.
- **Omitting the initializer or passing `null`:** `var x;` and `var x = null;` fail to compile because there is no type to infer.
- **Combining `var` with an empty diamond `<>`:** `var list = new ArrayList<>()` infers `ArrayList<Object>` instead of `ArrayList<String>`.
- **Hiding unclear return types:** `var x = process()` forces readers to inspect `process()`; prefer explicit types when the RHS isn't self-evident.

## Summary

- `var` infers a local variable's static type from its initializer at compile time.
- The inferred type is permanently locked (`var marks = 86` is `int` and cannot later hold a `String`).
- Always initialize `var` on the declaration line with a non-`null` expression.
- Keep generic type arguments on the right (`new ArrayList<String>()`) instead of an empty diamond `<>()`.
- `var` is forbidden on class fields, method parameters, and return types.

Next, `Records` introduces compact, immutable data carriers that eliminate getter/equals/toString boilerplate.

## Practice

1. You write `var name = "Meera";` and `var marks = 86;`. What is printed, and what types did the compiler infer?

:::answer
`Meera`, then `86`. The compiler inferred `String` for `name` and primitive `int` for `marks`.
:::

2. You write `var names = new ArrayList<String>();`, call `add("Meera")`, and print `names.get(0)`. What is printed, and why is `var` illegal on a class field?

:::answer
`Meera`. Class fields form part of the class's public/binary contract and may be initialized in constructors, so their types must be explicit.
:::

## Interview Q&A

:::qa
Does var make Java dynamically typed?
---
No. `var` is purely compile-time type inference. The compiler determines the exact static type from the initializer and writes it into the bytecode; reassigning an incompatible type fails to compile.
:::

:::qa
Why can't a class field use var?
---
Field types are part of the class contract read by external callers without inspecting constructor bodies, and fields are often initialized later in constructors rather than inline.
:::

:::qa
What happens when you write var list = new ArrayList<>()?
---
With no type argument on the right, the compiler infers `ArrayList<Object>` instead of `ArrayList<String>`. Always keep the type parameter on the right when using `var`.
:::

:::qa
Does var change memory allocation or performance?
---
No. `var marks = 86` is still a primitive `int` on the stack, and `var names = new ArrayList<String>()` is still a stack reference to a heap object. It only affects source syntax.
:::