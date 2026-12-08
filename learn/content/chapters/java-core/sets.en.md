---
title: Sets
slug: sets
section: java-core
description: A set keeps each value once. HashSet does not promise order. LinkedHashSet keeps arrival. TreeSet keeps sort. equals and hashCode travel together.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

A roll can list Meera twice if she borrows twice. A set of member ids must not. `add` of the same id again changes nothing, and `size` stays honest. The trap is a card type whose `equals` says "same id" while `hashCode` still says "different object". The set then holds two cards that claim to be one member. Interviewers want that contract, and which set keeps insertion order, which keeps sort, and which promises neither. Where you'll see this in a real job: the ids already seen on a gate, where a second swipe must not count as a second person.

## Definition

A set is a collection that keeps each value once, by `equals`. `HashSet` uses the hash. `LinkedHashSet` also remembers arrival. `TreeSet` keeps the values sorted.

Think of the gate's stamp book. The clerk does not write L18 on a second line. Hash is a fast drawer. Arrival is the order people walked in. Sort is alphabetical, which the clerk can do without being told the order of arrival.

Tiny example: add `L18`, add `L18` again, add `L19`. `size` is 2, and `contains("L18")` is true.

## How it works

### Once, by equals

`add` returns true when the value was not already there, and false when it was. `size` does not grow on the second `L18`. `contains` asks `equals`, not `==`. Two `new String("L18")` values are one set entry because `String.equals` compares letters. That is the string chapter, now used as the set's rule.

A set does not have `get(index)`. It is not a list. If you need row 3, you wanted a list. If you need "have I seen this id", you wanted a set.

### The hash contract

`HashSet` places a value in a bucket from `hashCode`. It only calls `equals` on values that land in that bucket. If two cards are `equals` and their `hashCode` differs, they can sit in different buckets and the set never notices they are the same. `Card` below defines `equals` on the id and forgets `hashCode`. Two `new Card("L18")` make `size` 2. `Good` defines both, and `hashCode` returns `id.hashCode()`, so the second add finds the first and `size` is 1.

The rule is one direction. If `equals` is true, `hashCode` must match. If `hashCode` matches, `equals` may still be false. That is a collision, and the set then checks `equals`. Do not use a field in `equals` that `hashCode` ignores. Do not change a field that `hashCode` uses after the object is in the set. The id here is `final`.

### Three orders

`HashSet` iteration order is not a promise. Do not print it and expect a fixed line. Ask `size` and `contains`. `LinkedHashSet` iterates in the order of first insertion. A second add of Meera does not move her. `TreeSet` iterates in sort order. For strings that is dictionary order, because `String` already knows how to compare. A custom card in a `TreeSet` needs that comparison. The comparable chapter is later. This chapter's tree holds strings, which already sort. A null element is rejected by `TreeSet`. `HashSet` allows one null. These programs do not add null.

| | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| What it is | Uniqueness by hash | Uniqueness, plus arrival order | Uniqueness, plus sort |
| Syntax | `new HashSet<String>()` | `new LinkedHashSet<String>()` | `new TreeSet<String>()` |
| When to use | Seen-ids, when order does not matter | A unique roll in the order people came | A unique list you will read A to Z |
| Performance or memory | Expected constant add and contains | A bit more, for the links | Log of the size, for the tree |
| Common pitfall | Printing it and expecting an order | Using it when you never read the order | A type that cannot be sorted |

Which one should you pick? `HashSet` when you only ask `contains`. `LinkedHashSet` when the unique roll must print in arrival order. `TreeSet` when it must print sorted. All three refuse a second equal value.

## Example

The same id twice. Guess both lines. Do not guess an order.

```java IdSet.java run
import java.util.HashSet;

public class IdSet {
    public static void main(String[] args) {
        // the second L18 does not grow the set
        HashSet<String> ids = new HashSet<String>();
        ids.add("L18");
        ids.add("L18");
        ids.add("L19");
        System.out.println(ids.size());
        System.out.println(ids.contains("L18"));
    }
}
```

**Expected output**

```output
2
true
```

The first `L18` is new. The second is `equals` to the first, so `add` does not grow `size`. `L19` is new. `size` is 2. `contains` is true. The set might print the two ids in either order. This program does not print the set.

Arrival order is a promise on `LinkedHashSet`. Guess the line.

```java Arrival.java run
import java.util.LinkedHashSet;

public class Arrival {
    public static void main(String[] args) {
        // first insertion wins; the duplicate does not move
        LinkedHashSet<String> line = new LinkedHashSet<String>();
        line.add("Meera");
        line.add("Rahul");
        line.add("Meera");
        System.out.println(line);
    }
}
```

**Expected output**

```output
[Meera, Rahul]
```

Meera stays first. Rahul is second. The second Meera is ignored, not moved to the end. That is the unique roll in the order people arrived.

Sort is a promise on `TreeSet`. Guess the line.

```java SortedNames.java run
import java.util.TreeSet;

public class SortedNames {
    public static void main(String[] args) {
        // strings sort by their letters
        TreeSet<String> names = new TreeSet<String>();
        names.add("Rahul");
        names.add("Aman");
        names.add("Meera");
        System.out.println(names);
    }
}
```

**Expected output**

```output
[Aman, Meera, Rahul]
```

The add order was Rahul, Aman, Meera. The print is A, then M, then R. `String` already compares. You did not write a sort. A card type dropped into this set without a comparison throws. That call is not run. Use strings here, or wait for the comparable chapter.

`equals` without `hashCode` keeps two cards. Both methods keep one. Guess both sizes.

```java CardSet.java run
import java.util.HashSet;

public class CardSet {
    public static void main(String[] args) {
        // equals without hashCode does not collapse the set
        HashSet<Card> broken = new HashSet<Card>();
        broken.add(new Card("L18"));
        broken.add(new Card("L18"));
        System.out.println(broken.size());
        HashSet<Good> fixed = new HashSet<Good>();
        fixed.add(new Good("L18"));
        fixed.add(new Good("L18"));
        System.out.println(fixed.size());
    }
}

class Card {
    private final String id;

    Card(String id) {
        this.id = id;
    }

    public boolean equals(Object other) {
        return other instanceof Card && id.equals(((Card) other).id);
    }
}

class Good {
    private final String id;

    Good(String id) {
        this.id = id;
    }

    public boolean equals(Object other) {
        return other instanceof Good && id.equals(((Good) other).id);
    }

    public int hashCode() {
        return id.hashCode();
    }
}
```

**Expected output**

```output
2
1
```

`instanceof` asks whether the other object is that class, so `equals` does not cast a stranger. `Card` says the ids match and leaves `hashCode` as the object's identity, so the two cards miss each other and `size` is 2. `Good` uses the id for both, so the second add finds the first and `size` is 1. The fix is the pair: same fields in `equals` and in `hashCode`.

Try it yourself. A `LinkedHashSet` adds Aman, then Meera, then Aman. What does it print?

:::answer
[Aman, Meera]. Aman stays in the first position. The second Aman is equal to the first, so it is not added and does not move to the end. LinkedHashSet keeps first-insertion order among the values it kept.
:::

## Common mistakes

- Printing a `HashSet` and asserting an order. It does not promise one.
- Defining `equals` on the id and leaving `hashCode` alone. The set can hold duplicates.
- Changing the id after the card is in the set. The bucket is then wrong.
- Using a set when you needed index 2. A set has no `get(index)`.
- Putting a card with no comparison into a `TreeSet`. Use strings here, or a later comparison.
- Expecting `add` of a duplicate to throw. It returns false and the set stays.

## Summary

- **Once.** `add` of an equal value does not grow `size`. `contains` uses `equals`.
- **HashSet.** Fast, and the iteration order is not a promise.
- **LinkedHashSet.** Unique, in the order of first arrival.
- **TreeSet.** Unique, in sort order. Strings already sort.
- **The pair.** If `equals` is true, `hashCode` must match. `CardSet` shows the size going from 2 to 1.

Next, a map goes from a name to a mark. The key's `equals` and `hashCode` are the same contract. The value can change. The key should not.

## Practice

1. A `HashSet` adds `L18`, then `L18`, then `L19`. What are `size` and `contains("L18")`?

:::answer
size is 2. contains is true. The second L18 is equal to the first, so the set does not grow. L19 is a new value. The program does not print the set, because HashSet does not promise which id appears first.
:::

2. Two `Good` cards with id `L18` are added to a `HashSet`, and `hashCode` returns `id.hashCode()`. What is `size`? What is `size` for `Card`, which defines `equals` and not `hashCode`?

:::answer
Good's set has size 1. The hashes match and equals is true, so the second add is a duplicate. Card's set has size 2. The default hashCode differs per object, so the set may never compare them with equals. The fix is to hash the same id that equals uses.
:::

## Interview Q&A

:::qa
Why must hashCode agree with equals?
---
HashSet picks a bucket from hashCode and only then calls equals inside that bucket. If two objects are equals and their hash codes differ, they can live in different buckets and both stay in the set. Card shows size 2. Good returns id.hashCode() and equals on the same id, so size is 1. The rule is: equals true implies the same hashCode. The reverse is not required. A matching hash with equals false is a collision, and the set then checks equals.
:::

:::qa
How do HashSet, LinkedHashSet, and TreeSet differ?
---
All three keep one copy of an equal value. HashSet does not promise iteration order, so print size and contains, not the set, when the order would be a lie. LinkedHashSet iterates in first-insertion order. A duplicate does not move to the end. TreeSet iterates in sort order. Strings sort by their letters without extra code. A custom type in a TreeSet needs a comparison, which is a later chapter. Pick HashSet for contains, LinkedHashSet for an arrival roll, TreeSet for A to Z.
:::

:::qa
What does add return when the value is already there?
---
false, and size stays the same. It does not throw. IdSet adds L18 twice and size is 2 only because L19 was also added. Callers who need to know whether this swipe was new can use that false. A list would have stored the second L18. A set refuses it. contains is the question after the fact. add's boolean is the question at the moment.
:::

:::qa
Why is a set not a list?
---
A list has indexes and allows two equal elements. A set has no get(index) and keeps one of each equals value. A roll that must show row 3 is a list. A gate that must know whether L18 already entered is a set. Using a list and checking contains works and gets slower in the obvious way, and it still allows a bug that add's the id twice if the check is skipped. The set makes the second add a no-op.
:::

:::qa
Can you change the id after the card is in the set?
---
Do not. The set stored the card in a bucket from the old hashCode. If the id changes, the hash changes, and contains may look in the new bucket and miss the card. The id fields in Card and Good are final so the value cannot change after construction. If a field is part of equals or hashCode, it stays fixed while the object sits in the set.
:::
