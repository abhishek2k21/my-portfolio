---
title: Records
slug: records
section: java-core
description: A record keeps its state in the header. The fields are fixed after construction. equals compares the values.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

A class that only carries a name and marks still needs a constructor. It still needs accessors. It still needs `equals`, `hashCode`, and `toString`. It is easy to forget one of them. A record writes them from the header. Interviewers want the canonical constructor. They want the accessor name. They want why a record is not a bean with setters. Where you'll see this in a real job: two cards for Meera with 86 print the same text. They compare equal.

## Definition

A record is a class whose state is the list of components in the header. The fields are fixed after construction. `equals` compares the values. The compiler writes the constructor. It writes an accessor for each component. It writes `hashCode` and `toString`. You do not write setters.

Tiny example: `new Card("Meera", 86)` prints Meera. Then it prints `Card[name=Meera, marks=86]`. `equals` against a second card with the same values is true.

## How it works

### What the header buys

`record Card(String name, int marks) {}` declares two components. `new Card("Meera", 86)` calls the canonical constructor. `name()` returns Meera. The accessor is `name()`. It is not `getName()`. The `toString` form is `Card[name=Meera, marks=86]`. That text is stable. You can print it. `equals` compares the components. A second `new Card("Meera", 86)` is equal. `hashCode` agrees with `equals`. That is the contract from the object chapter. A `HashSet` of cards keeps one of two equal cards. This sample prints `equals` instead of using a set. The line is simply true.

The components are final. There is no `name(String)` setter. When the marks change, build a new `Card`. This is the same idea as `String`. `LocalDate` also returns a new value instead of editing the old one. A record can have extra methods. A compact constructor can check a value. This chapter's programs use the header as it stands. There is no extra check. 86 is stored as it was given.

A record can implement an interface. It cannot extend another class you wrote. It already extends `java.lang.Record`. An enum has the same shape. An enum already extends `Enum`. The sealed chapter can make a record a permitted type. This chapter only builds the card.

### Not a JavaBean

A bean has a no-arg constructor. It has `get` and `set` methods. The fields are often mutable. A record has no setters. It has no no-arg constructor unless you write extra constructors. Those extra constructors must end at the canonical one. A framework that demands setters wants a class. A carrier you put in a list, compare, and print wants a record. Do not add setters to force a bean. You will fight the type.

`equals` uses the components. It does not use identity. Two cards built apart, both Meera and 86, are equal. A card with Meera and 70 is not equal to a card with Meera and 86. The second program prints false. Then `marks()` prints 86. Different marks are different cards, even when the name matches. This is the opposite of comparing with `==`. `==` is false for two different objects even when the values match. Use `equals` for values. The object chapter already drew that line.

A record is still a class. It can be the element type of an `ArrayList`. It can be a `var` local. `var card = new Card("Meera", 86)` infers `Card`. The sample writes `Card` so the type is on the page. Static fields are allowed. Instance fields besides the components are not. The state is the header.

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
