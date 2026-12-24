---
title: Records
slug: records
section: java-core
description: A record keeps its state in the header. The fields are fixed after construction. equals compares the values.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

Even a simple class that only holds a name and marks still needs a constructor, accessors, `equals`, `hashCode`, and `toString`, and it is easy to forget one of them. A `record` generates all of those automatically from a single header line. Interviewers often ask about the canonical constructor, accessor naming (`name()` instead of `getName()`), and why a record is not a mutable JavaBean with setters. Where you'll see this in a real job: two `Card` records for `"Meera"` with `86` marks print the same text and compare equal without extra boilerplate.

## Definition

A `record` is a compact class whose state is declared by the components in its header, with fields that stay fixed after construction and an `equals` method that compares values. The compiler automatically generates the constructor, an accessor for each component, `hashCode`, and `toString`, with no setters.

Tiny example: `new Card("Meera", 86)` returns `"Meera"` from `name()`, prints `Card[name=Meera, marks=86]`, and returns `true` when compared with `equals` to another card with the same values.

## How it works

### What the header buys

Declaring `record Card(String name, int marks) {}` defines two components, and `new Card("Meera", 86)` calls the generated canonical constructor. Notice that the accessor is `name()`, not `getName()`, and `toString()` formats it cleanly as `Card[name=Meera, marks=86]`. Because `equals` compares all components by value and `hashCode` agrees with `equals`, a `HashSet` will treat two `new Card("Meera", 86)` instances as equal and keep only one.

All components in a record are `final`, so there are no setters—if marks change, you build a new `Card`, much like `String` or `LocalDate` return new values instead of mutating old ones. A record can still define extra methods or a compact constructor for validation, though our examples keep the header simple.

A record can implement interfaces, but it cannot extend another class because it already extends `java.lang.Record` (just like an `enum` already extends `Enum`). Later, in the sealed-classes chapter, you will see how a record can also be a permitted subtype.

### Not a JavaBean

A traditional JavaBean has a no-argument constructor, `get` and `set` methods, and mutable fields. A record has no setters and no no-arg constructor unless you add extra constructors (which must delegate to the canonical one). If a framework requires setters, use a regular class; if you need an immutable data carrier to put in a list, compare, and print, use a record instead of fighting the type with setters.

Because `equals` compares component values rather than object identity, two separate `new Card("Meera", 86)` objects are equal, whereas `Meera` with `70` is not equal to `Meera` with `86`. Meanwhile, `==` still checks reference identity and returns `false` for two separate allocations, so always use `equals` for value comparison.

A record is still a class: it can sit inside an `ArrayList`, work with `var`, and declare static fields. However, it cannot declare extra mutable instance fields outside the header, because the header is the entire state.

| | record | class you write | JavaBean |
| --- | --- | --- | --- |
| What it is | A carrier from a header | A type you fill in | A mutable property bag |
| Syntax | `record Card(String name, int marks)` | fields, constructor, equals | get and set, often a no-arg constructor |
| When to use | Name and marks you compare and print | Behaviour, mutable fields | A framework that demands setters |
| Performance or memory | Final components, one object | Whatever you allocate | Often more mutable state |
| Common pitfall | Looking for getName or a setter | Forgetting hashCode | Using it when the data should not change |

Which one should you pick? Data you build and do not edit is a record. Behaviour and hidden mutable fields stay a class. An API shaped around setters stays a bean. Do not turn a record into a bean.

The printed form uses the component names from the header. Rename `marks` and `toString` changes. A test that locks the string must move with the header. `equals` moves with that header too.

## Example

First, compare two equal `Card` records, and then two that differ by `marks`. Guess the output lines.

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

Notice that `a.name()` is the generated accessor, `toString()` prints `Card[name=Meera, marks=86]` in header order, and `a.equals(b)` returns `true` when both components match and `false` when `marks` differ. `a.marks()` remains `86` because records have no setters to mutate `a`.

Try it yourself: given two separate `new Card("Meera", 86)` instances, what does `equals` return, and what does `toString` look like?

:::answer
`equals` returns `true` and `toString` produces `Card[name=Meera, marks=86]`. Even though the two instances are separate allocations (so `==` would be `false`), their component values match (`name()` is used rather than `getName()`). A card with `70` marks would not be equal.
:::

## Common mistakes

- Calling `getName()` on a record instead of the generated `name()` accessor.
- Looking for a setter on a record—create a new record instance when values change.
- Using `==` instead of `equals` to compare two records with the same values.
- Forgetting that differing `marks` (or any component) makes `equals` return `false`.
- Trying to declare a mutable instance field inside the record body—all instance state belongs in the header.
- Treating a record like a mutable JavaBean when a framework requires `setMarks`.

## Summary

- **Header state:** `record Card(String name, int marks)` declares the record's entire state.
- **Accessors:** Components are read via `name()` and `marks()`, not `getName()` or `getMarks()`.
- **Generated text:** `toString()` formats as `Card[name=Meera, marks=86]`.
- **Value equality:** `equals` returns `true` when all components match (`86` vs. `70` returns `false`).
- **Immutability:** Fields are `final` after construction; updated marks require a new `Card`.

Next, switch expressions can return a single value cleanly without classic fall-through bugs.

## Practice

1. You create `new Card("Meera", 86)`, print `name()`, print the card itself, and print `equals` against a second `new Card("Meera", 86)`. What are the three output lines?

:::answer
`Meera`, `Card[name=Meera, marks=86]`, and `true`. The record generates `name()`, `toString()`, and value-based `equals` from the header, so two separate allocations with matching values compare equal (whereas `==` would be `false`).
:::

2. One card is `"Meera"` with `86` and the other is `"Meera"` with `70`. What does `equals` print, and what does `marks()` print on the first card?

:::answer
`false`, then `86`. Even though the names match, the marks differ, so `equals` returns `false`. `marks()` on the first card still returns `86` because records are immutable.
:::

## Interview Q&A

:::qa
What does the compiler generate for a record?
---
From the header, the compiler generates a `private final` field for each component, a canonical constructor, an accessor named after each component (`name()`, `marks()`), and `equals`, `hashCode`, and `toString` (formatting as `Card[name=Meera, marks=86]`). Because `hashCode` agrees with `equals`, a `HashSet` collapses two equal `Card` instances into one.
:::

:::qa
Why does a record have no setName method?
---
All record components are `final` because a record represents an immutable value—just like `String` or `LocalDate`. Allowing a setter would also break `HashSet` and `HashMap` contracts if a record mutated its own `hashCode` while stored in a bucket. If you need mutable fields, use a regular class instead of forcing setters onto a record.
:::

:::qa
How is a record different from a JavaBean?
---
A JavaBean is typically a mutable class with a no-argument constructor and `get`/`set` methods, whereas a record has immutable components, component-named accessors (`name()`, `marks()`), no setters, and no default no-arg constructor. Frameworks that inject properties via setters expect a bean, while data carriers you sort, compare, and print fit a record.
:::

:::qa
What does equals compare on a record?
---
It compares every component in header order by value (`Objects.equals` for references, value equality for primitives). Two separate `new Card("Meera", 86)` objects are `equals`, while `70` and `86` are not; meanwhile, `==` still checks object identity and returns `false` for separate allocations.
:::

:::qa
Can a record extend another class?
---
No, because every record implicitly extends `java.lang.Record` (just as every `enum` extends `java.lang.Enum`). However, a record can implement interfaces, declare `static` members, and include a compact constructor for validation—and as you will see next, a record can be a permitted subtype of a `sealed` interface.
:::
