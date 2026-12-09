---
title: Local var
slug: var-keyword
section: java-core
description: var asks the compiler to write the type of a local variable. The variable is still a String or an int. Fields cannot use var.
tags: [var, local, inference]
template: concept
---

## Why it matters

A long type name on a local can hide the value you care about. `var` lets the compiler write that type from the right-hand side. It does not make the variable dynamic, and it is not allowed on a field. Interviewers want "local only" and "the type is still fixed." Where you'll see this in a real job: `var name = "Meera"` is a `String`, and `var names = new ArrayList<String>()` is still a list of strings.

## Definition

`var` is a local-variable declaration. The compiler infers the type from the initializer. After that line the variable has a real type. Assigning a different type does not compile. There is no `var` for fields, parameters, or a method's return type.

Think of a labelled jar. `var` lets the shop print the label from what you put in. The jar is still a jam jar. You cannot later drop a spoon in and pretend the label changed. You also cannot leave the jar empty and ask the shop to guess.

Tiny example: `var name = "Meera"` prints Meera. `var marks = 86` prints 86. One is a `String`. One is an `int`.

## How it works

### The compiler writes the type

`var name = "Meera"` is the same as `String name = "Meera"` once the file compiles. `var marks = 86` is an `int`, not an `Integer`, because the literal 86 is an `int`. The print is the value. Nothing about `var` changes `toString` or `equals`. A later `name = 86` does not compile, because `name` is a `String`. The sample does not try that assignment.

`var` needs an initializer. `var name;` has nothing to infer from, so it does not compile. `var n = null;` also fails, because null has no type. Give the variable a value on the same line.

The diamond and the generic still matter. `var names = new ArrayList<String>()` infers `ArrayList<String>`. `names.add("Meera")` is legal. `names.add(86)` is not, because the element type is `String`. `get(0)` prints Meera. If you write `new ArrayList<>()` with `var`, the compiler may infer a list of `Object`, and the add of a string still works while the later `get` is an `Object`. Write the type argument. `var` does not remove generics. The generics chapter still applies.

### Where var is illegal

A field cannot be `var`. The class file needs the field's type without looking at a constructor that might not have run. A parameter cannot be `var`. The caller needs a type. A return type cannot be `var`. The caller of the method needs a type. This chapter's programs use `var` only inside `main`.

`var` is not JavaScript `var` and not a dynamic language. The type is fixed at compile time. There is no runtime lookup of "whatever this happens to be." Refactoring tools still see a `String`.

A lambda's parameter can use `var` in later Java, and this chapter does not need that form. The locals in the sample are enough. Do not put `var` on the left of a method call whose return type you do not want to name if the line is the only documentation. `var card = new Card("Meera", 86)` is fine when `Card` is on the right. `var x = helper()` is harder to read. Prefer the explicit type when the right-hand side is not obvious.

| | var local | explicit local | field |
| --- | --- | --- | --- |
| What it is | The compiler writes the type | You write the type | You must write the type |
| Syntax | `var name = "Meera"` | `String name = "Meera"` | `String name;` |
| When to use | The right-hand side shows the type | The line is clearer with the name | Always explicit |
| Performance or memory | Same as the explicit local | The same | The field is on the object |
| Common pitfall | Thinking the type can change later | A very long type hiding the value | `var` on a field, which does not compile |

Which one should you pick? If the right-hand side is `new ArrayList<String>()` or a string literal, `var` is readable. If the right-hand side is a method with a vague name, write the type. Never on a field.

The stack chapter still applies. `var marks = 86` is a local `int` in the frame. `var names = new ArrayList<String>()` is a local reference, and the list object is on the heap. `var` does not move anything.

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

`name` is a `String` because the literal is a string. `marks` is an `int` because 86 is an int literal. The list's type argument is `String`, so `add` takes a name and `get` returns one. `var` did not widen that to "any object." A field written as `var` would not compile, so neither program has a field declared that way.

Try it yourself. `var marks = 86`. What is printed, and can the next line be `marks = "Meera"`?

:::answer
86. marks is an int, so assigning a String does not compile. var inferred the type once, from the initializer. It does not mean the variable can hold a different type later. A second line that assigns another int, such as 90, would compile. This sample does not reassign.
:::

## Common mistakes

- A field declared with `var`.
- `var name;` with no initializer.
- Believing `var` is a dynamic type that can hold a string and then an int.
- `new ArrayList<>()` next to `var`, so the element type becomes unclear.
- Using `var` when the right-hand side is a method whose type you cannot see.
- Treating `var` as a change to `equals` or `toString`.

## Summary

- **Name.** `var name = "Meera"` is a `String`. The print is Meera.
- **Mark.** `var marks = 86` is an `int`. The print is 86.
- **List.** `var names = new ArrayList<String>()` still holds strings. `get(0)` is Meera.
- **Fixed.** A later assignment of a different type does not compile.
- **Local.** Fields, parameters, and return types stay explicit.

Next, a record is a small immutable carrier with `equals`, `hashCode`, and `toString` written for you.

## Practice

1. `var name = "Meera"` and `var marks = 86`. What is printed, and what types did the compiler pick?

:::answer
Meera, then 86. name is a String because the literal is a string. marks is an int because 86 is an int literal, not an Integer object. var did not create a new kind of value. A later marks = "Meera" does not compile.
:::

2. `var names = new ArrayList<String>()` then `add("Meera")` and `get(0)`. What is printed, and why is var on a field illegal?

:::answer
Meera. The type argument String is still there, so get returns a String. var only skipped writing ArrayList on the left. A field cannot use var, because the class must state the field's type without an initializer the compiler can see at the declaration in the same way. Parameters and return types are explicit for the same reason.
:::

## Interview Q&A

:::qa
Does var change the type at run time?
---
No. The compiler infers the type from the initializer and then the variable is that type. var name = "Meera" is a String. var marks = 86 is an int. Assigning a String to marks does not compile. There is no runtime switch of types. equals, hashCode, and toString behave as they do for the inferred type. var is not a dynamic language feature.
:::

:::qa
Why can't a field be var?
---
A field's type is part of the class. Other code reads it without looking at one constructor's assignment. var needs an initializer on the same line so the compiler can see the type. Fields can be assigned later, in a constructor, and that is too late and too scattered for inference in this language. Parameters and return types are explicit so callers can compile against them. var stays inside a method.
:::

:::qa
What goes wrong with var and the diamond?
---
var names = new ArrayList<>() gives the compiler little to go on, and the list can end up as a list of Object. Add still accepts a string, and get returns Object, so a later use that expects a String needs a cast or fails. Write new ArrayList<String>() on the right. var then infers ArrayList of String, and get(0) after add("Meera") prints Meera. Generics did not go away.
:::

:::qa
When is an explicit type clearer?
---
When the right-hand side is a method call whose name does not say the type. var x = lookup() forces the reader to open lookup. String name = lookup() tells them. var is a good fit for a constructor call or a literal, where the type is on the line. It is a bad fit for a field, which cannot use it, and for a line that is the only clue to a vague method.
:::

:::qa
Where does a var local live?
---
In the stack frame, like any local. var marks = 86 is an int in the frame. var names = new ArrayList<String>() is a reference in the frame, and the list object is on the heap. var does not allocate a special slot and does not change garbage collection. The memory chapter's split still holds. Only the spelling of the local's type changed.
:::
