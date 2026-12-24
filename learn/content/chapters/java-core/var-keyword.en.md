---
title: Local var
slug: var-keyword
section: java-core
description: var asks the compiler to read the type from the first value. The type stays fixed. A field cannot use var.
tags: [var, local, inference]
template: concept
---

## Why it matters

A long type name on a local variable can clutter a line and hide the value you actually care about. `var` lets the compiler infer that type from the right-hand side, without making the variable dynamic. Interviewers focus on two rules: `var` works only for local variables, and the inferred type stays fixed forever. Where you'll see this in a real job: writing `var name = "Meera"` (which is still a `String`) or `var names = new ArrayList<String>()` (which is still a list of strings).

## Definition

`var` is a local-variable declaration that asks the compiler to infer the variable's type from its first value. Once inferred, the type is fixed—assigning a different type later will not compile—and `var` cannot be used for class fields, method parameters, or return types.

Tiny example: `var name = "Meera"` is a `String` that prints `Meera`, and `var marks = 86` is an `int` that prints `86`.

## How it works

### The compiler writes the type

Once compiled, `var name = "Meera"` is identical to `String name = "Meera"`, and `var marks = 86` is a primitive `int` (not an `Integer`) because `86` is an `int` literal. Using `var` does not change `toString` or `equals`, and trying to assign `name = 86` later fails to compile because `name` is strictly a `String`.

`var` always needs an initializer on the same line: `var name;` has nothing to infer from, and `var n = null;` also fails because `null` has no type.

Generics and the diamond operator still matter. Writing `var names = new ArrayList<String>()` infers `ArrayList<String>`, so `names.add("Meera")` works and `names.add(86)` is rejected. If you leave the diamond empty as `new ArrayList<>()`, the compiler infers a list of `Object`, so always keep the type argument on the right.

### Where var is illegal

You cannot use `var` for class fields, method parameters, or return types, because callers and the class file need those types explicitly without looking at a constructor or method body. In our examples, `var` is used only inside `main`.

Java's `var` is not like JavaScript's `var`: Java is still statically typed, the type is locked at compile time, and refactoring tools still see `String` or `int`.

While newer Java versions allow `var` on lambda parameters, we do not need that here. Also avoid `var` when the right-hand side is a vague method call like `var x = helper()`, because it hides the type from the reader—use `var` when the type is obvious on the right, like `var card = new Card("Meera", 86)`.

| | var local | explicit local | field |
| --- | --- | --- | --- |
| What it is | The compiler writes the type | You write the type | You must write the type |
| Syntax | `var name = "Meera"` | `String name = "Meera"` | `String name;` |
| When to use | The right-hand side shows the type | The line is clearer with the name | Always explicit |
| Performance or memory | Same as the explicit local | The same | The field is on the object |
| Common pitfall | Thinking the type can change later | A very long type hiding the value | `var` on a field, which does not compile |

Which one should you pick? If the right-hand side is `new ArrayList<String>()`, `var` is readable. A string literal is readable too. If the right-hand side is a method with a vague name, write the type. Never use `var` on a field.

The stack chapter still applies. `var marks = 86` is a local `int` in the frame. `var names = new ArrayList<String>()` is a local reference. The list object is on the heap. `var` does not move anything.

## Example

First, infer a `String` and an `int`, and then infer an `ArrayList<String>`. Guess the output lines.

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

`name` is inferred as `String` from `"Meera"`, `marks` is inferred as `int` from `86`, and `names` is inferred as `ArrayList<String>` because `<String>` is written on the right—so `add` expects a `String` and `get(0)` returns `"Meera"` without any cast. Declaring a class field with `var` would fail to compile, so both examples keep `var` strictly inside `main`.

Try it yourself: `var marks = 86`. What is printed, and could the next line be `marks = "Meera"`?

:::answer
`86` is printed, and `marks = "Meera"` will not compile. The compiler inferred `marks` as `int` from its initial value `86` and locked that type, so assigning a `String` is rejected (though reassigning another `int` like `90` would compile).
:::

## Common mistakes

- Trying to declare a class field, method parameter, or return type with `var`.
- Writing `var name;` without an initializer on the same line.
- Assuming `var` is dynamic and can hold a `String` first and an `int` later.
- Combining `var` with an empty diamond (`var names = new ArrayList<>()`), which infers `ArrayList<Object>` instead of `ArrayList<String>`.
- Using `var` when the right-hand side is a vague method call whose return type is not obvious to readers.
- Assuming `var` changes how `equals` or `toString` behaves.

## Summary

- **String inference:** `var name = "Meera"` has static type `String` and prints `Meera`.
- **Primitive inference:** `var marks = 86` has static type `int` and prints `86`.
- **Generic list inference:** `var names = new ArrayList<String>()` stays `ArrayList<String>`, so `get(0)` returns `Meera`.
- **Fixed type:** Reassigning a different type later fails at compile time.
- **Local only:** Fields, parameters, and return types must still be written explicitly.

Next, a `record` is a compact immutable data carrier whose fields stay fixed after construction and whose `equals`, `hashCode`, and `toString` are generated automatically.

## Practice

1. You write `var name = "Meera";` and `var marks = 86;`. What is printed, and what types did the compiler infer?

:::answer
`Meera`, then `86`. The compiler inferred `String` for `name` and primitive `int` (not `Integer`) for `marks`, so a later `marks = "Meera"` would fail to compile.
:::

2. You write `var names = new ArrayList<String>();`, call `add("Meera")`, and print `names.get(0)`. What is printed, and why is `var` illegal on a class field?

:::answer
`Meera`. Because `<String>` is kept on the right-hand side, `names` has type `ArrayList<String>` and `get(0)` returns a `String`. A class field cannot use `var` because its type is part of the class signature and must be explicit without inspecting constructors or initializers (the same applies to parameters and return types).
:::

## Interview Q&A

:::qa
Does var change a variable's type at runtime?
---
No. `var` is pure compile-time type inference: the compiler reads the type from the initializer (`String` for `"Meera"`, `int` for `86`) and locks it into the bytecode. Assigning a `String` to `marks` later fails to compile, and `equals`, `hashCode`, and `toString` behave identically to an explicitly typed variable.
:::

:::qa
Why can't a class field use var?
---
A field's type is part of the class contract read by other classes without inspecting constructor bodies, and fields are often initialized later inside constructors rather than on the declaration line. For the same reason, method parameters and return types must be explicit, keeping `var` strictly for local variables.
:::

:::qa
What goes wrong when you mix var with the diamond operator?
---
Writing `var names = new ArrayList<>()` gives the compiler no element type to infer, so it defaults to `ArrayList<Object>`—`add("Meera")` still compiles, but `get(0)` returns `Object` instead of `String`. Always keep the type argument on the right (`new ArrayList<String>()`) when using `var`.
:::

:::qa
When is an explicit type clearer than var?
---
When the right-hand side is a method call whose name does not reveal the return type—`var x = lookup()` forces readers to jump to `lookup`, whereas `String name = lookup()` makes the type immediate. Use `var` when the type is obvious on the right, such as a literal or `new ArrayList<String>()`.
:::

:::qa
Where does a var local variable live in memory?
---
In the exact same stack frame slot as an explicitly typed local: `var marks = 86` is a primitive `int` on the stack, and `var names = new ArrayList<String>()` is a stack reference pointing to an `ArrayList` on the heap. `var` changes only source syntax, not memory layout or garbage collection.
:::
