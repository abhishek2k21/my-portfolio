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

Two equal cards, then two that differ by marks. Guess the lines.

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

`name()` is the accessor. The printed card writes both components in header order. `equals` is true when both components match. It is false when the marks differ. `marks()` on the first card is still 86. There is no setter that could change `a` during the compare.

Try it yourself. Two `new Card("Meera", 86)`. What does `equals` return? What does `toString` look like?

:::answer
true. toString is Card[name=Meera, marks=86]. The values match, so equals matches, even though the two objects are separate allocations. == would be false. A card with 70 marks is not equal. The accessor is name(), not getName().
:::

## Common mistakes

- Calling `getName()` on a record. The accessor is `name()`.
- Expecting a setter. Build a new record.
- Using `==` on two cards with the same values.
- Forgetting that different marks make `equals` false.
- Adding a mutable instance field. The header is the state.
- Treating a record as a bean because a framework asked for `setMarks`.

## Summary

- **Header.** `record Card(String name, int marks)` is the whole state.
- **Accessor.** `name()` prints Meera. There is no `getName`.
- **Text.** `toString` is `Card[name=Meera, marks=86]`.
- **Equals.** The same values are true. Marks 86 and 70 are false.
- **Fixed.** The fields are fixed after construction. New marks are a new card.

Next, a switch expression can return one grade. The classic form can fall into the next case. The arrow form stops after one case.

## Practice

1. Print `new Card("Meera", 86)` with `name()`, then print the card itself, then `equals` against a second card with the same values. What are the three lines?

:::answer
Meera, then Card[name=Meera, marks=86], then true. name() is the accessor the record writes. toString writes the components. equals compares those components, so a second allocation with the same values matches. == does not match. There is no setter on the card.
:::

2. One card is Meera with 86 and the other is Meera with 70. What does `equals` print? What does `marks()` print on the first card?

:::answer
false, then 86. The names match and the marks do not, so equals is false. marks() reads the first card's component, which is still 86. Records do not share mutable fields. Different marks are a different value. They are not an edit of the first card.
:::

## Interview Q&A

:::qa
What does the compiler write for a record?
---
From the header it writes the canonical constructor. It writes a private final field for each component. It writes an accessor named after the component. It writes equals, hashCode, and toString. Card[name=Meera, marks=86] is that toString. equals is true for two cards with the same name and the same marks. hashCode agrees with equals, so a HashSet keeps one of them. You do not write those methods unless the behaviour must change. This chapter does not change them.
:::

:::qa
Why is there no setName?
---
The components are final. The card is a value. A new name is a new Card. String does not edit the old value either. LocalDate returns a new value. A setter would break the equals story, because a card sitting in a HashSet could change its own hash. When the data must change in place, write a class. Do not add a setter to a record to fake a bean-shaped API.
:::

:::qa
How is a record different from a JavaBean?
---
A bean is usually a mutable class with a no-arg constructor and get and set methods. A record has name() and marks(). It does not have getName or setMarks. The form in this chapter has no no-arg constructor. A framework that injects properties through setters wants a bean. A list of cards you sort, print, and compare wants a record. The printed form and equals come from the header. A bean does not give you those for free.
:::

:::qa
What does equals compare?
---
The components, in order, by value. Two new Card("Meera", 86) objects are equal. A card with 70 marks is not equal to a card with 86, even when the name is Meera. The == operator looks at identity. It is false for two different objects. The object chapter's rule still holds. Use equals for values, and hashCode must agree. The record writes both so they do not drift apart.
:::

:::qa
Can a record extend a class?
---
It cannot extend a class you wrote, because it already extends java.lang.Record. It can implement interfaces. An enum has the same limit with Enum. Extra instance fields are not allowed, so you cannot hide a mutable counter beside the components. Static members are allowed. A compact constructor can validate. The cards in this chapter take the values they are given. The sealed chapter can name a record as a permitted implementation.
:::
