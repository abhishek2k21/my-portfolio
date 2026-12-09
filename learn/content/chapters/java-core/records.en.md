---
title: Records
slug: records
section: java-core
description: A record is a small immutable carrier. The compiler writes the constructor, the accessors, equals, hashCode, and toString. It is not a JavaBean.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

A class that only carries a name and a mark still needs a constructor, accessors, `equals`, `hashCode`, and `toString`, and one of those is easy to forget. A record writes them from the header. Interviewers want the canonical constructor, the accessor names, and why a record is not a bean with setters. Where you'll see this in a real job: two cards for Meera with 86 both print the same text and compare equal.

## Definition

A record is a class whose state is the list of components in the header. The components are private and final. The compiler writes a constructor, an accessor for each component, and `equals`, `hashCode`, and `toString`. You do not write setters. Two records with the same component values are equal.

Think of a printed library card that cannot be altered with a pen. The name and the marks are part of the card. A second card with the same printing matches. You do not get a blank `setName` line on the back.

Tiny example: `new Card("Meera", 86)` prints `Meera`, then `Card[name=Meera, marks=86]`, and `equals` against another card with the same values is true.

## How it works

### What the header buys

`record Card(String name, int marks) {}` declares two components. `new Card("Meera", 86)` calls the canonical constructor. `name()` returns Meera. The accessor is `name()`, not `getName()`. `toString` is the form `Card[name=Meera, marks=86]`. That text is stable. You can print it. `equals` compares the components. A second `new Card("Meera", 86)` is equal. `hashCode` agrees with `equals`, which is the contract from the object chapter. A `HashSet` of cards would keep one of two equal cards. This sample prints `equals` instead of using a set, so the line is simply true.

The components are final. There is no `name(String)` setter. If the mark changes, you construct a new `Card`. That is the same immutability idea as `String` and `LocalDate`. A record can have extra methods. It can have a compact constructor that checks a value. This chapter's programs use the header as it stands, with no extra check, so a mark of 86 is stored as 86.

A record can implement an interface. It cannot extend another class, because it already extends `java.lang.Record`. That is the same shape as an enum, which already extends `Enum`. The sealed chapter can use a record as a permitted type. This chapter only builds the card.

### Not a JavaBean

A bean has a no-arg constructor and `get`/`set` methods, and the fields are often mutable. A record has neither setters nor a no-arg constructor unless you write extra constructors that still end in the canonical one. Frameworks that demand setters want a class. A carrier you put in a list, compare, and print wants a record. Do not add setters to "make it a bean." You would be fighting the type.

`equals` uses the components, not identity. Two separately constructed cards with Meera and 86 are equal. A card with Meera and 70 is not equal to a card with Meera and 86. The second program prints false, then 86 from `marks()`. Different marks are different cards even when the name matches. That is the opposite of comparing with `==`, which would be false for two different objects even when the values match. Use `equals` for the values. The object chapter already drew that line.

A record is still a class. It can be the element type of an `ArrayList`. It can be a `var` local: `var card = new Card("Meera", 86)` infers `Card`. The sample writes `Card` so the type is on the page. Static fields are allowed. Instance fields besides the components are not. The state is the header.

| | record | class you write | JavaBean |
| --- | --- | --- | --- |
| What it is | A carrier from a header | A type you fill in | A mutable property bag |
| Syntax | `record Card(String name, int marks)` | fields, constructor, equals | get and set, often a no-arg constructor |
| When to use | Name and marks you compare and print | Behaviour, mutable fields | A framework that demands setters |
| Performance or memory | Final components, one object | Whatever you allocate | Often more mutable state |
| Common pitfall | Looking for getName or a setter | Forgetting hashCode | Using it when the data should not change |

Which one should you pick? Data you construct and do not edit is a record. Behaviour and hidden mutable fields stay a class. A setter-shaped API stays a bean, and you do not pretend a record is one.

The printed form uses the component names from the header. Rename `marks` and the `toString` changes. Tests that lock the string must move with the header. `equals` moves with it too.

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

`name()` is the accessor. The printed card lists both components in header order. `equals` is true when both components match and false when the marks differ. `marks()` on the first card is still 86. There is no setter that could have changed `a` while comparing.

Try it yourself. Two `new Card("Meera", 86)`. What does `equals` return, and what does `toString` look like?

:::answer
true. toString is Card[name=Meera, marks=86]. The values match, so equals matches, even though the two objects are different allocations. == would be false. A card with marks 70 is not equal. The accessor is name(), not getName().
:::

## Common mistakes

- Calling `getName()` on a record. The accessor is `name()`.
- Expecting a setter. Build a new record.
- Using `==` for two cards with the same values.
- Forgetting that different marks make `equals` false.
- Adding a mutable instance field. The header is the state.
- Treating the record as a bean because a framework asked for `setMarks`.

## Summary

- **Header.** `record Card(String name, int marks)` is the whole state.
- **Accessor.** `name()` prints Meera. There is no `getName`.
- **Text.** `toString` is `Card[name=Meera, marks=86]`.
- **Equals.** The same values are true. Marks 86 and 70 are false.
- **Immutable.** Components are final. A new mark is a new card.

Next, a switch can be an expression that yields one grade, with no fall-through on the arrow form.

## Practice

1. `new Card("Meera", 86)` printed with `name()` and with the card itself, then `equals` against another card with the same values. What are the three lines?

:::answer
Meera, then Card[name=Meera, marks=86], then true. name() is the accessor the record writes. toString lists the components. equals compares those components, so a second allocation with the same values matches. == would not. There is no setter on the card.
:::

2. One card is Meera with 86 and the other is Meera with 70. What does `equals` print, and what does `marks()` on the first card print?

:::answer
false, then 86. The names match and the marks do not, so equals is false. marks() reads the first card's component, which is still 86. Records do not share mutable fields. A different mark is a different value, not an edit of the first card.
:::

## Interview Q&A

:::qa
What does the compiler write for a record?
---
From the header it writes a canonical constructor, a private final field per component, an accessor named after the component, and equals, hashCode, and toString. Card[name=Meera, marks=86] is that toString. equals is true for two cards with the same name and the same marks. hashCode agrees with equals, so a HashSet would keep one of them. You do not write those methods unless you are replacing a behaviour, and this chapter does not replace them.
:::

:::qa
Why is there no setName?
---
The components are final. The card is a value. A new name is a new Card. That matches String and LocalDate, which also return new values instead of editing the old one. A setter would break the equals story, because a card sitting in a HashSet could change its hash. If the data must change in place, write a class. Do not add a setter to a record to satisfy a bean-shaped API.
:::

:::qa
How is a record different from a JavaBean?
---
A bean is usually a mutable class with a no-arg constructor and get and set methods. A record has name() and marks(), not getName and setMarks, and it has no no-arg constructor in the form this chapter uses. Frameworks that inject properties through setters want the bean. A list of cards you sort, print, and compare wants the record. The printed form and equals come from the header, which a bean does not give you for free.
:::

:::qa
What does equals compare?
---
The components, in order, by value. Two new Card("Meera", 86) objects are equal. A card with marks 70 is not equal to a card with marks 86, even though the name is Meera. Identity, the == operator, is false for two different objects either way. The object chapter's rule still holds: use equals for the values, and hashCode must agree. The record writes both so they cannot drift apart.
:::

:::qa
Can a record extend a class?
---
It cannot extend a class you wrote, because it already extends java.lang.Record. It can implement interfaces. An enum has the same limitation with Enum. Extra instance fields are not allowed, so you cannot hide a mutable counter beside the components. Static members are allowed. A compact constructor can validate, and this chapter's cards accept the values they are given. The sealed chapter can name a record as a permitted implementation.
:::
