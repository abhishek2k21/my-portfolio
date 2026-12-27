---
title: Records
slug: records
section: java-core
description: A Java record is an immutable data carrier that generates its constructor, accessors, equals, hashCode, and toString from a single header.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

Every time you need a small object just to hold two or three values—an API response, a coordinate, or a student's score—a normal Java class forces you to write a constructor, `private final` fields, getters, `equals`, `hashCode`, and `toString`. Miss just one field inside `equals` or forget to update `hashCode` when a new field is added, and you get silent bugs in `HashMap` or `HashSet`. Java 16 introduced `record` so you declare the shape once and let the compiler write all of that boilerplate reliably.

## Definition

A **`record`** is a special, immutable class designed to be a transparent carrier of fixed data, declared in a single header like `record Card(String name, int marks) {}`.

From that one line, the compiler generates `private final` fields for every component, a canonical constructor, component-named accessor methods (`name()` and `marks()`, **not** `getName()`), and value-based `equals`, `hashCode`, and `toString`. Because records are immutable and implicitly extend `java.lang.Record`, they have no setters and cannot extend another class, though they can implement interfaces.

## How it works

### What the compiler generates from one header

When `javac` compiles `record Card(String name, int marks) {}`, it expands that header into a `final` class extending `java.lang.Record`. Each component becomes a `private final` field, and the accessors take the exact component name—`a.name()`, not `a.getName()`.

Because `equals` and `hashCode` are generated from *every* component in the header, two separate `new Card("Meera", 86)` objects are equal by value and collapse into a single entry inside a `HashSet` or `HashMap`. Keep in mind that `==` still checks whether two variables point to the same heap object, so always call `.equals()` when comparing values.

```java
record Card(String name, int marks) {}
Card a = new Card("Meera", 86);
a.name();       // "Meera" (not getName())
a.toString();   // "Card[name=Meera, marks=86]"
```

What if you need validation—say, making sure `marks` isn't negative? You can write a **compact constructor** (`public Card { if (marks < 0) throw new IllegalArgumentException(); }`) without repeating the parameter list. If a value needs to change later, you don't mutate the `Card`; you construct a new `Card` with the updated value.

### Record vs. regular class vs. JavaBean

| | Record | Standard Class | JavaBean |
| --- | --- | --- | --- |
| What it is | Immutable data carrier | General-purpose class | Mutable property bag |
| Syntax | `record Card(String name, int marks)` | Explicit fields & methods | No-arg constructor + `get`/`set` |
| When to use | DTOs, events, map keys | Rich behavior or mutable state | Frameworks requiring setters |
| Common pitfall | Looking for `getName()` or setters | Forgetting `hashCode()` | Mutating keys in a `Map`/`Set` |

If your class is purely "these fields, held together, never changing," reach for `record`. When you need mutable fields, inheritance from a base class, or a framework that insists on a no-arg constructor with setters, stick with a regular `class`.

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

Remember: **records are only shallowly immutable**. If a component holds a mutable `List`, external code can still mutate the list unless your compact constructor makes a **defensive copy** with `List.copyOf(items)`:

```java ShallowRecord.java run
import java.util.ArrayList;
import java.util.List;

public class ShallowRecord {
    public static void main(String[] args) {
        // compact constructor copies the list so caller mutations cannot leak in
        List<String> source = new ArrayList<>(List.of("Java"));
        Bag bag = new Bag(source);
        source.add("SQL");
        System.out.println(bag.items());
    }
}

record Bag(List<String> items) {
    Bag {
        items = List.copyOf(items);
    }
}
```

**Expected output**

```output
[Java]
```

### Try it yourself

Given two separate `new Card("Meera", 86)` instances, what does `equals` return, and what does `toString` produce?

:::answer
`equals` returns `true` and `toString` produces `Card[name=Meera, marks=86]`.
:::

## Common mistakes

- Calling `getName()` instead of `name()`—record accessors drop the `get` prefix and match the component name directly.
- Using `==` instead of `.equals()` to compare two `Card` values; two `new` allocations live at different heap addresses so `==` returns `false`.
- Trying to declare mutable instance fields inside a record body—only `static` fields are allowed outside the header.
- Trying to `extends` another class; every record already extends `java.lang.Record`, though it can `implements` interfaces.

## Summary

- A `record` declares immutable state in its header (`record Card(String name, int marks) {}`).
- The compiler generates `private final` fields, canonical constructor, `equals`, `hashCode`, and `toString`.
- Accessors are named after components (`name()`, `marks()`), with no `get` prefix and no setters.
- `equals` compares all components by value; `toString()` formats as `Card[name=Meera, marks=86]`.
- Records can implement interfaces and be `sealed` subtypes, but cannot extend another class.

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
No, because every record implicitly extends `java.lang.Record`. However, a record can implement interfaces and serve as a permitted subtype of a `sealed` interface. (Sealed types are covered in detail in ch55—just recognize the name for now.)
:::

### Interview me ye bolo:

- "A Java `record` is a `final` transparent data carrier that auto-generates `private final` components, a canonical constructor, accessors like `name()`, and value-based `equals`, `hashCode`, and `toString`."
- "Records are only shallowly immutable—if a component is a `List`, make a defensive copy like `List.copyOf(items)` inside a compact constructor."
- "Records cannot extend another class (they implicitly extend `java.lang.Record`), though they freely implement interfaces, including `sealed` interfaces."
