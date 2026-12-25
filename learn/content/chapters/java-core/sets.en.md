---
title: Sets
slug: sets
section: java-core
description: A Set stores unique values with no duplicates, while HashSet, LinkedHashSet, and TreeSet differ in ordering.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

When deduplicating incoming webhook IDs or tracking active user tokens, a `List` lets duplicates slip in unless you scan it on every insert. A `Set` rejects duplicates automatically in O(1) or O(log n) time.

Where you'll see this in a real job: deduplicating message IDs in a consumer, tracking unique visitor IPs, or maintaining a sorted set of active feature flags.

## Definition

A **`Set<E>`** stores unique elements—two values are treated as duplicates when `equals()` returns `true`.
- `HashSet` stores values in hash buckets (O(1) average, no guaranteed order).
- `LinkedHashSet` preserves first-insertion order.
- `TreeSet` keeps elements sorted (`Comparable` or `Comparator`, O(log n)).

## How it works

### 1. Deduplication & No Index Access

`add(x)` returns `true` if `x` was inserted and `false` if an equal element already exists—without throwing an exception. `Set` has no `get(index)` method; use it to answer "have I seen this?" rather than "what is at row 3?".

### 2. The `equals()` and `hashCode()` Contract

`HashSet` uses `hashCode()` to pick a bucket, then calls `equals()` only on entries inside that bucket. If two objects are `equals` but have different `hashCode()` values, they land in different buckets and `HashSet` stores both as separate entries:

```text
// Broken: equals() without hashCode() -> size becomes 2
// Fixed:  both equals() and hashCode() use `id` -> size stays 1
```

- If `a.equals(b)` is `true`, `a.hashCode() == b.hashCode()` **must** be `true`.
- Never mutate a field used in `hashCode()` after inserting the object into a `Set` (prefer `final` fields).

### 3. Choosing the Right `Set`

| | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| What it is | Hash table | Hash table + linked list | Red-black tree |
| Order | Unpredictable | First-insertion order | Sorted order |
| Null elements | Allows 1 `null` | Allows 1 `null` | Rejects `null` |
| Lookup / Add | O(1) average | O(1) average | O(log n) |
| Common pitfall | Relying on print order | Paying link overhead unused | Adding unsortable custom types |

Which one should you pick? Use `HashSet` by default for fast membership checks, `LinkedHashSet` when arrival order matters, and `TreeSet` when you need sorted elements or range queries.

## Example

First, see how `HashSet` ignores duplicate IDs.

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

Next, `LinkedHashSet` preserves first-insertion order without moving duplicates.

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

By contrast, `TreeSet` sorts elements automatically.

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

Finally, compare `Card` (`equals` without `hashCode`) against `Good` (both overridden on `id`).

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

- `Card` uses `Object`'s default `hashCode()`, placing two `"L18"` instances in separate buckets (`size` `2`). `Good` hashes `id`, collapsing them into `size` `1`.

### Try it yourself

A `LinkedHashSet` adds `"Aman"`, then `"Meera"`, then `"Aman"`. What does it print?

:::answer
`[Aman, Meera]`. `"Aman"` stays first; the duplicate `"Aman"` is ignored and does not move to the end.
:::

## Common mistakes

- **Expecting order from `HashSet`:** `HashSet` iteration order is unpredictable; use `LinkedHashSet` or `TreeSet` when order matters.
- **Overriding `equals` without `hashCode`:** Duplicates land in different buckets and `HashSet` keeps both.
- **Mutating hash fields after insertion:** Changing a field used by `hashCode()` strands the element in the wrong bucket.
- **Adding `null` or unsortable objects to `TreeSet`:** `TreeSet` rejects `null` and requires `Comparable` or a `Comparator`.

## Summary

- `Set<E>` stores unique values; duplicate `add` calls return `false` and leave `size()` unchanged.
- `HashSet` offers O(1) average lookup with no guaranteed iteration order.
- `LinkedHashSet` preserves first-insertion order for unique elements.
- `TreeSet` keeps elements sorted in O(log n) time and rejects `null`.
- Equal objects must return the same `hashCode()`, and hash-key fields should remain immutable.

Next, `Maps` pairs unique keys with updatable values using the same hashing and tree structures.

## Practice

1. A `HashSet` adds `"L18"`, `"L18"`, and `"L19"`. What are `size()` and `contains("L18")`?

:::answer
`size()` is `2` and `contains("L18")` is `true`. The second `"L18"` is ignored as a duplicate.
:::

2. Two `Good` cards with ID `"L18"` are added to a `HashSet` vs. two `Card` instances (which omit `hashCode`). What are the two sizes?

:::answer
`1` for `Good` (both `equals` and `hashCode` match) and `2` for `Card` (default `hashCode` puts them in different buckets).
:::

## Interview Q&A

:::qa
Why must hashCode match equals?
---
`HashSet` uses `hashCode()` to locate the bucket and `equals()` only within that bucket. If two equal objects have different hash codes, they land in separate buckets and `HashSet` treats them as distinct entries.
:::

:::qa
How do HashSet, LinkedHashSet, and TreeSet differ?
---
`HashSet` gives O(1) average lookup with no order guarantee. `LinkedHashSet` adds a doubly-linked list to preserve first-insertion order. `TreeSet` uses a red-black tree to keep elements sorted in O(log n) time and rejects `null`.
:::

:::qa
What does add return when the value is already in the set?
---
It returns `false` and leaves the set unchanged without throwing an exception. You can check that boolean directly to detect first-time arrivals.
:::

:::qa
Can you mutate an object's ID after inserting it into a HashSet?
---
No. Changing a field used in `hashCode()` shifts the object's expected bucket, so `contains()` and `remove()` will check the new bucket and fail to find it. Keep hash fields `final`.
:::