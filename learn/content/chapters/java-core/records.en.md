---
title: Records
slug: records
section: java-core
description: A Java record is an immutable data carrier that generates its constructor, accessors, equals, hashCode, and toString from a single header.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

Writing DTOs, API responses, or value objects as standard classes requires repetitive constructors, getters, `equals`, `hashCode`, and `toString`—and forgetting one field in `equals` or `hashCode` introduces subtle bugs. A `record` generates all of them accurately from one line.

Where you'll see this in a real job: API request/response DTOs, event payloads, composite map keys, and immutable domain values.

## Definition

A **`record`** is a compact, immutable data class whose state is declared in its header: `record Card(String name, int marks) {}`.
- Generates `private final` fields, a canonical constructor, `equals`, `hashCode`, and `toString`.
- Generates component-named accessors (`name()`, `marks()`), **not** `getName()`.
- Has **no setters** and cannot extend another class (it implicitly extends `java.lang.Record`).

## How it works

### 1. Generated Members & Value Equality

Because `equals` and `hashCode` compare all header components by value, two separate `new Card("Meera", 86)` instances are equal and collapse into one entry in a `HashSet`. Always use `.equals()` for value comparison (`==` still checks reference identity).

```text
record Card(String name, int marks) {}
Card a = new Card("Meera", 86);
a.name();       // "Meera" (not getName())
a.toString();   // "Card[name=Meera, marks=86]"
```

If state needs to change, construct a new `Card` rather than mutating fields. Records can implement interfaces, declare `static` fields/methods, and use a compact constructor for validation.

### 2. Record vs. Class vs. JavaBean

| | Record | Standard Class | JavaBean |
| --- | --- | --- | --- |
| What it is | Immutable data carrier | General-purpose class | Mutable property bag |
| Syntax | `record Card(String name, int marks)` | Explicit fields & methods | No-arg constructor + `get`/`set` |
| When to use | DTOs, events, map keys | Rich behavior or mutable state | Frameworks requiring setters |
| Common pitfall | Looking for `getName()` or setters | Forgetting `hashCode()` | Mutating keys in a `Map`/`Set` |

Which one should you pick? Use a `record` for immutable data carriers; use a regular `class` when you need mutable state, inheritance, or framework-mandated setters.

## Example

First, inspect `name()`, `toString()`, and value-based `equals` on two identical `Card` records.

```java CardRecord.java run
public class CardRecord {
    public static void main(String[] args) {
        // the record writes equals, hashCode, and toString
        Card a = new Card("Meera", 86);
        Card b = new Card("Meera", 86);
        System.out.println(a.name());
        System.out.println(a);
        System.out.println(a.equals(b));
    }
}

record Card(String name, int marks) {}
```

**Expected output**

```output
Meera
Card[name=Meera, marks=86]
true
```

Next, compare two `Card` records with different `marks`.

```java CardMatch.java run
public class CardMatch {
    public static void main(String[] args) {
        // different marks are not equal
        Card a = new Card("Meera", 86);
        Card b = new Card("Meera", 70);
        System.out.println(a.equals(b));
        System.out.println(a.marks());
    }
}

record Card(String name, int marks) {}
```

**Expected output**

```output
false
86
```

### Try it yourself

Given two separate `new Card("Meera", 86)` instances, what does `equals` return, and what does `toString` produce?

:::answer
`equals` returns `true` and `toString` produces `Card[name=Meera, marks=86]`.
:::

## Common mistakes

- **Calling `getName()`:** Record accessors match the component name (`name()`, `marks()`), without a `get` prefix.
- **Using `==` instead of `equals`:** Two separate `new Card(...)` allocations have different references (`==` is `false`) even when their values match.
- **Adding mutable instance fields:** Records cannot declare non-static fields outside the header.
- **Extending a class:** A record already extends `java.lang.Record` and can only implement interfaces.

## Summary

- A `record` declares immutable state in its header (`record Card(String name, int marks) {}`).
- The compiler generates `private final` fields, canonical constructor, `equals`, `hashCode`, and `toString`.
- Accessors are named after components (`name()`, `marks()`), with no `get` prefix and no setters.
- `equals` compares all components by value; `toString()` formats as `Card[name=Meera, marks=86]`.
- Records can implement interfaces and be `sealed` subtypes, but cannot extend another class.

Next, `Switch expressions` shows how to return values cleanly from multi-branch logic without fall-through bugs.

## Practice

1. You create `new Card("Meera", 86)`, print `name()`, print the card itself, and print `equals` against another `new Card("Meera", 86)`. What are the three output lines?

:::answer
`Meera`, `Card[name=Meera, marks=86]`, and `true`.
:::

2. One card is `"Meera"` with `86` and the other is `"Meera"` with `70`. What does `equals` print, and what does `marks()` print on the first card?

:::answer
`false`, then `86`.
:::

## Interview Q&A

:::qa
What does the compiler generate for a record?
---
It generates `private final` fields for each header component, a canonical constructor, component-named accessors (`name()`, `marks()`), and value-based `equals`, `hashCode`, and `toString`.
:::

:::qa
Why does a record have no setters?
---
Records represent immutable data values. Keeping components `final` guarantees thread-safe sharing and preserves `hashCode` stability when records are used as `Map` keys or `Set` elements.
:::

:::qa
How is a record different from a JavaBean?
---
A JavaBean is mutable with a no-arg constructor and `get`/`set` methods. A record is immutable with component-named accessors, no setters, and a canonical constructor.
:::

:::qa
Can a record extend another class?
---
No, because every record implicitly extends `java.lang.Record`. However, a record can implement interfaces and serve as a permitted subtype of a `sealed` interface.
:::