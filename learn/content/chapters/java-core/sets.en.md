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

First, see how `HashSet` handles a duplicate ID. Guess both output lines, but do not guess a print order for the set itself.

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

The first `"L18"` is added, while the second equals the first and leaves `size` unchanged. `"L19"` is new, so `size()` is `2` and `contains("L18")` is `true`. Because `HashSet` does not guarantee iteration order, this program prints the count and membership check rather than the set itself.

Next, `LinkedHashSet` preserves first-arrival order. Guess the output line.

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

`"Meera"` stays first, `"Rahul"` is second, and the duplicate `"Meera"` is ignored without moving her to the end. That gives you a unique list in the exact order people arrived.

By contrast, `TreeSet` keeps elements sorted. Guess the output line.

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

Even though the names were added as Rahul, Aman, Meera, they print alphabetically as `[Aman, Meera, Rahul]` because `String` already defines a natural ordering. Putting a custom type with no comparison rule into a `TreeSet` would throw an exception at runtime; we stick to strings here and cover custom sorting in the `Comparable` chapter.

Finally, see what happens when `equals` is overridden without `hashCode` (`Card`) versus when both are overridden together (`Good`). Guess both sizes.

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

In `equals`, `instanceof` verifies the other object's type before casting so an unrelated object never causes a `ClassCastException`. `Card` compares `id` in `equals` but leaves `hashCode` at `Object`'s default, so the two `"L18"` cards land in different buckets and `broken.size()` is `2`. `Good` derives both `equals` and `hashCode` from `id`, so the second add lands in the same bucket, matches the first card, and `fixed.size()` stays `1`. Always include the exact same fields in both methods.

Try it yourself: a `LinkedHashSet` adds `"Aman"`, then `"Meera"`, then `"Aman"`. What does it print?

:::answer
`[Aman, Meera]`. `"Aman"` stays in the first position; the second `"Aman"` equals the first, so `add` ignores it and does not move it to the end. `LinkedHashSet` preserves first-insertion order for every unique element.
:::

## Common mistakes

- Printing a `HashSet` and expecting a fixed order—`HashSet` makes no order guarantee.
- Overriding `equals` on an ID without overriding `hashCode`, which lets duplicates slip into different buckets.
- Mutating a field used in `hashCode` after inserting the object into a set, which strands the object in the wrong bucket.
- Using a `Set` when you need positional lookup like `get(2)`—sets have no index-based `get`.
- Adding a custom class without a comparison rule to a `TreeSet` (use `String` or implement `Comparable` first).
- Expecting `add` on a duplicate to throw an exception—it simply returns `false` and leaves the set unchanged.

## Summary

- **Uniqueness:** Adding an equal value returns `false` and leaves `size` unchanged; `contains` checks equality with `equals`.
- **HashSet:** Fast lookups with no guaranteed iteration order.
- **LinkedHashSet:** Unique elements preserved in first-arrival order.
- **TreeSet:** Unique elements kept in sorted order (`String` sorts alphabetically out of the box).
- **The hash contract:** Equal objects must share the same `hashCode`, as shown by `CardSet` printing `2` for `Card` and `1` for `Good`.

Next, a `Map` maps keys to values, where keys follow the same `equals` and `hashCode` contract while values can be updated freely.

## Practice

1. A `HashSet` adds `"L18"`, then `"L18"`, then `"L19"`. What are `size()` and `contains("L18")`?

:::answer
`size()` is `2` and `contains("L18")` is `true`. The second `"L18"` equals the first and is ignored, while `"L19"` is new. You shouldn't assert a print order on a `HashSet` because it does not guarantee which ID appears first.
:::

2. Two `Good` cards with ID `"L18"` are added to a `HashSet`, where `Good.hashCode` returns `id.hashCode()`. What is `size()`? What is `size()` for `Card`, which overrides `equals` without `hashCode`?

:::answer
The `Good` set has `size()` `1` because both cards produce the same hash code and `equals` returns `true`, so the second is treated as a duplicate. The `Card` set has `size()` `2` because `Object`'s default `hashCode` differs per instance, placing them in separate buckets so `equals` may never even be called between them.
:::

## Interview Q&A

:::qa
Why must hashCode match equals?
---
`HashSet` uses `hashCode()` to pick a bucket and then calls `equals()` only on elements in that bucket. If two objects are `equals` but return different hash codes, they can land in separate buckets and both stay in the set—which is why `Card` gives `size` `2` while `Good` (hashing `id` in both) gives `1`. The contract requires that if `equals` is `true`, `hashCode` must match; the reverse is not required, because two unequal objects can collide in the same bucket and `equals` separates them.
:::

:::qa
How do HashSet, LinkedHashSet, and TreeSet differ?
---
All three store each unique value once, but they differ in ordering. `HashSet` offers fast expected constant-time operations with no fixed order (so assert `size` and `contains` rather than print order). `LinkedHashSet` iterates in first-insertion order without moving duplicates on re-add. `TreeSet` iterates in sorted order (alphabetical for `String`, or via a comparison rule for custom types) at `O(log n)` cost.
:::

:::qa
What does add return when the value is already in the set?
---
It returns `false` and leaves `size` unchanged without throwing an exception. In `IdSet`, adding `"L18"` a second time is a no-op, and `size` reaches `2` only when `"L19"` is added. Code that needs to react to a first-time swipe can check that boolean return value directly instead of calling `contains` beforehand.
:::

:::qa
Why is a set not a list?
---
A list is positional—it allows duplicates and supports `get(index)`—whereas a set has no `get(index)` and keeps at most one copy of any equal value. Use a list when you need row 3, and use a set when you need to track whether an ID has already been seen without manually checking `contains` before every `add`.
:::

:::qa
Can you change the ID after a card is already in a HashSet?
---
No. The set placed the card in a bucket based on its `hashCode` at insertion time. If the ID changes afterward, the card's `hashCode` changes too, so `contains` looks in the new bucket and can fail to find the card. Marking `id` as `final` in `Card` and `Good` prevents that bug by keeping hash-participating fields immutable.
:::
