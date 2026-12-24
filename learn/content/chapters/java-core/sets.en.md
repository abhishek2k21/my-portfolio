---
title: Sets
slug: sets
section: java-core
description: A set keeps each value once, and HashSet, LinkedHashSet, and TreeSet each keep a different order.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

A list can hold Meera twice if she borrows twice, whereas a set of member IDs must not: calling `add` with the same ID a second time changes nothing and leaves `size` unchanged. The classic trap is a card whose `equals` says "same ID" while its `hashCode` still says "different object." Because `hashCode` is the number a hash set uses to pick a slot, the set ends up holding two cards that represent the same member. Interviewers expect you to explain that contract, along with which set preserves insertion order, which keeps sorted order, and which gives no guaranteed order. Where you'll see this in a real job: tracking IDs already seen at a gate so a second swipe never counts as a second person.

## Definition

A set is a collection that stores each unique value at most once, treating two values as equal when `equals` returns `true`. `HashSet` picks storage slots using `hashCode`, `LinkedHashSet` also remembers first-arrival order, and `TreeSet` keeps values in sorted order.

Tiny example: add `L18`, add `L18` again, then add `L19`—`size` is `2`, and `contains("L18")` is `true`.

## How it works

### Once, by equals

Calling `add` returns `true` when the value was not yet in the set and `false` when an equal value is already present, so the second `L18` leaves `size` unchanged. `contains` checks equality with `equals`, not `==`, which means two separate `new String("L18")` instances count as one entry because `String.equals` compares characters.

A set has no `get(index)` method because it is not a list. Whenever you need "row 3," use a list; whenever you need "have I already seen this ID," use a set.

### The hash contract

`HashSet` places each value into a bucket (an array slot where values with matching hashes land) chosen by `hashCode()`, and it only calls `equals` on values inside that same bucket. If two cards are `equals` but have different `hashCode()` values, they can land in separate buckets and the set never realizes they are duplicates. Below, `Card` overrides `equals` on `id` without overriding `hashCode`, so two `new Card("L18")` objects produce `size` `2`; `Good` overrides both methods using `id.hashCode()`, so the second add finds the first card and `size` stays `1`.

The hash contract runs in one direction: if `equals` is `true`, `hashCode` must match; if `hashCode` matches, `equals` may still be `false` (called a hash collision, where two distinct values land in the same bucket and `equals` tells them apart). Never include a field in `equals` that `hashCode` ignores, and never mutate a field used in `hashCode` after putting the object into a set—which is why `id` here is `final`.

### Three orders

`HashSet` makes no promise about print order, so never print a `HashSet` expecting a fixed sequence; check `size` and `contains` instead. `LinkedHashSet` iterates in first-insertion order, and adding Meera a second time does not move her to the end. `TreeSet` iterates in sorted order—alphabetical order for `String`, which already knows how to compare itself—whereas a custom card in a `TreeSet` requires a comparison rule (covered in the `Comparable` chapter). Note also that `TreeSet` rejects `null` elements, while `HashSet` allows one `null`, though our examples avoid `null`.

| | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| What it is | Uniqueness by hash | Uniqueness, plus arrival order | Uniqueness, plus sort |
| Syntax | `new HashSet<String>()` | `new LinkedHashSet<String>()` | `new TreeSet<String>()` |
| When to use | Seen-ids, when order does not matter | A unique roll in the order people came | A unique list you will read A to Z |
| Performance or memory | Expected constant add and contains | A bit more, for the links | Log of the size, for the tree |
| Common pitfall | Printing it and expecting an order | Using it when you never read the order | A type that cannot be sorted |

Which one should you pick? Use `HashSet` when you only ask `contains`, `LinkedHashSet` when you need a unique roll in arrival order, and `TreeSet` when the unique values must stay sorted. All three reject duplicates.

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

The first `L18` is new. The second equals the first. So `add` does not grow `size`. `L19` is new. `size` is 2. `contains` is true. The set can print the two ids in any order. This program does not print the set.

Arrival order is the fixed rule of `LinkedHashSet`. Guess the line.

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

Meera stays first. Rahul is second. The second Meera is ignored. She does not move to the end. This is the unique roll, in the order people arrived.

Sort is the fixed rule of `TreeSet`. Guess the line.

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

The add order was Rahul, Aman, Meera. The print is A, then M, then R. `String` already compares. You did not write a sort. A card type with no comparison throws when you put it in this set. That call is not run. Keep strings here, or wait for the comparable chapter.

`equals` without `hashCode` keeps two cards. Both methods keep one card. Guess both sizes.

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

`instanceof` asks whether the other object is of that class. So `equals` does not cast a stranger. `Card` says the ids match. It leaves `hashCode` on the object's identity. The two cards fall into different buckets. `size` is 2. `Good` uses the id in both methods. The second add finds the first card. `size` is 1. The fix is the pair. The same fields go in `equals`, and the same fields go in `hashCode`.

Try it yourself. A `LinkedHashSet` adds Aman, then Meera, then Aman. What does it print?

:::answer
[Aman, Meera]. Aman stays in the first place. The second Aman equals the first, so the add does not happen and he does not move to the end. LinkedHashSet keeps the first-insertion order of the values it kept.
:::

## Common mistakes

- Printing a `HashSet` and asserting an order. It does not fix an order.
- Writing `equals` on the id and leaving `hashCode` out. The set can keep duplicates.
- Changing the id after the card is in the set. The bucket is then wrong.
- Using a set when you need index 2. A set has no `get(index)`.
- Putting a card with no comparison into a `TreeSet`. Use strings here, or the later comparison.
- Expecting `add` of a duplicate to throw. It returns false. The set stays.

## Summary

- **Once.** `add` of an equal value does not grow `size`. `contains` uses `equals`.
- **HashSet.** It is fast, and the print order is not fixed.
- **LinkedHashSet.** Unique values, in the order of first arrival.
- **TreeSet.** Unique values, in sort order. Strings already sort.
- **The pair.** If `equals` is true, `hashCode` must match. `CardSet` shows size 2, then size 1.

Next, a map goes from a name to marks. The key's `equals` and `hashCode` follow the same rule. The value may change. The key should not.

## Practice

1. A `HashSet` adds `L18`, then `L18`, then `L19`. What are `size` and `contains("L18")`?

:::answer
size is 2. contains is true. The second L18 equals the first, so the set does not grow. L19 is a new value. The program does not print the set, because HashSet does not say which id appears first.
:::

2. Two `Good` cards with id `L18` are added to a `HashSet`, and `hashCode` returns `id.hashCode()`. What is `size`? What is `size` for `Card`, which writes `equals` and does not write `hashCode`?

:::answer
The Good set has size 1. The hashes match and equals is true, so the second add is a duplicate. The Card set has size 2. The default hashCode differs for each object, so the set may never compare them with equals. The fix is to hash the same id that equals uses.
:::

## Interview Q&A

:::qa
Why must hashCode match equals?
---
HashSet picks the bucket from hashCode. It then calls equals inside that bucket. If two objects are equals and their hash codes differ, they can stay in different buckets. Both stay in the set. Card shows size 2. Good returns id.hashCode() and uses equals on that same id, so size is 1. The rule is this: equals true means the same hashCode. The other direction is not required. A matching hash with equals false is a collision. The set then checks equals.
:::

:::qa
How do HashSet, LinkedHashSet, and TreeSet differ?
---
All three keep one copy of an equal value. HashSet does not fix a print order, so print size and contains, not the set, when the order would lie. LinkedHashSet walks in the order of first insertion. A duplicate does not move to the end. TreeSet walks in sort order. Strings sort by their letters, with no extra code. A custom type needs a comparison before it can go in a TreeSet. That is a later chapter. HashSet for contains, LinkedHashSet for an arrival roll, TreeSet for A to Z.
:::

:::qa
What does add return when the value is already there?
---
false, and size stays the same. Nothing is thrown. IdSet adds L18 twice. size is 2 only because L19 was added too. Code that needs to know whether the swipe was new can use that false. A list stores the second L18. A set refuses it. contains is the later question. The boolean from add is the question at that moment.
:::

:::qa
Why is a set not a list?
---
A list has indexes, and two equal elements are allowed. A set has no get(index). Each equals value has one copy. A roll that shows row 3 is a list. A gate that tells you L18 already arrived is a set. contains on a list works, it is slow in the direct way, and a missed check can add the id twice. A set makes the second add a no-op. A no-op means the call ran, and the set stayed the same.
:::

:::qa
Can you change the id after the card is in the set?
---
Do not. The set placed the card in the bucket from the old hashCode. If the id changes, the hash changes. contains looks in the new bucket and can miss the card. The id fields on Card and Good are final so the value does not change after construction. A field that is part of equals or hashCode stays fixed while the object sits in the set.
:::
