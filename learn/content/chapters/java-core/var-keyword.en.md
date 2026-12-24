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

A name and a mark, then a one-element list. Guess the lines.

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

`name` is a `String` because the literal is a string. `marks` is an `int` because 86 is an int literal. The list's type argument is `String`. `add` takes a name. `get` returns a name. `var` did not widen that to "any object." A field written as `var` would not compile. Neither program declares a field that way.

Try it yourself. `var marks = 86`. What is printed? Can the next line be `marks = "Meera"`?

:::answer
86. marks is an int, so assigning a String does not compile. var read the type once, from the first value. The variable cannot hold a different type later. A second line that assigns another int, such as 90, would compile. This sample does not reassign.
:::

## Common mistakes

- A field declared with `var`.
- `var name;` with no initializer.
- Believing `var` can hold a string and then an int.
- `new ArrayList<>()` next to `var`, so the element type becomes unclear.
- Using `var` when the right-hand side is a method whose type you cannot see.
- Treating `var` as a change to `equals` or `toString`.

## Summary

- **Name.** `var name = "Meera"` is a `String`. The print is Meera.
- **Mark.** `var marks = 86` is an `int`. The print is 86.
- **List.** `var names = new ArrayList<String>()` still holds strings. `get(0)` is Meera.
- **Fixed.** A later assignment of a different type does not compile.
- **Local.** Fields, parameters, and return types stay explicit.

Next, a record is a small carrier. The fields are fixed after construction. `equals`, `hashCode`, and `toString` are written for you.

## Practice

1. `var name = "Meera"` and `var marks = 86`. What is printed? What types did the compiler pick?

:::answer
Meera, then 86. name is a String because the literal is a string. marks is an int because 86 is an int literal, not an Integer object. var did not create a new kind of value. A later marks = "Meera" does not compile.
:::

2. `var names = new ArrayList<String>()` then `add("Meera")` and `get(0)`. What is printed, and why is var on a field illegal?

:::answer
Meera. The type argument String is still there, so get returns a String. var only skipped writing ArrayList on the left. A field cannot use var, because the class must state the field's type. Parameters and return types are explicit for the same reason.
:::

## Interview Q&A

:::qa
Does var change the type at run time?
---
No. The compiler reads the type from the first value. After that line the variable is that type. var name = "Meera" is a String. var marks = 86 is an int. Assigning a String to marks does not compile. There is no runtime switch of types. equals, hashCode, and toString behave as they do for the inferred type. var is not a dynamic language feature.
:::

:::qa
Why can't a field be var?
---
A field's type is part of the class. Other code reads it without looking at one constructor's assignment. var needs a first value on the same line so the compiler can see the type. Fields can be assigned later, in a constructor. That is too late for inference in this language, and the assignments are scattered. Parameters are explicit so callers can compile against them. Return types are explicit too. var stays inside a method.
:::

:::qa
What goes wrong with var and the diamond?
---
var names = new ArrayList<>() gives the compiler little to go on. The list can end up as a list of Object. Add still accepts a string. get returns Object. A later use that expects a String needs a cast, or it fails. Write new ArrayList<String>() on the right. var then infers ArrayList of String. get(0) after add("Meera") prints Meera. Generics did not go away.
:::

:::qa
When is an explicit type clearer?
---
When the right-hand side is a method call whose name does not say the type. var x = lookup() forces the reader to open lookup. String name = lookup() tells them the type. var is a good fit for a constructor call. It is a good fit for a literal, because the type is on the line. It is a bad fit for a field, which cannot use it. It is a bad fit for a line that is the only clue to a vague method.
:::

:::qa
Where does a var local live?
---
In the stack frame, like any local. var marks = 86 is an int in the frame. var names = new ArrayList<String>() is a reference in the frame. The list object is on the heap. var does not allocate a special slot. It does not change garbage collection. The memory chapter's split still holds. Only the spelling of the local's type changed.
:::
