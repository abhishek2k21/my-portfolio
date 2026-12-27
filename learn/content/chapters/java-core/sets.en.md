---
title: Sets
slug: sets
section: java-core
description: A Set stores unique values with no duplicates, while HashSet, LinkedHashSet, and TreeSet differ in ordering.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

Suppose you are collecting incoming webhook IDs or tracking active user tokens, and you drop them into an `ArrayList`. Every time a new ID arrives, checking whether you have already seen it requires scanning the entire list—O(n) per insert, which grinds to a halt as the list grows. A `Set` rejects duplicates automatically in O(1) or O(log n) time.

Yet one bug catches almost every Java learner off guard: you override `equals()` on your own class, put two equal objects into a `HashSet`, and `size()` still comes back `2` instead of `1`. Once you trace how `HashSet` jumps to a bucket using `hashCode()` before it ever calls `equals()`, that bug makes complete sense.

## Definition

A **`Set<E>`** is a collection that stores unique elements with no index-based access (`get(index)` does not exist). `HashSet` and `LinkedHashSet` treat two objects as duplicates when `equals()` returns `true` (with matching `hashCode()`), whereas `TreeSet` decides duplicates using `compareTo` / `Comparator.compare(...) == 0`. `HashSet` stores entries in hash buckets for O(1) average lookup with no order guarantee, `LinkedHashSet` layers a doubly-linked list on top to preserve first-insertion order, and `TreeSet` keeps elements sorted in a red-black tree in O(log n) time.

## How it works

### Deduplication without index access

When you call `set.add(x)`, it returns `true` if `x` was genuinely new and `false` if an equal element was already present—no exception is thrown. Because a `Set` has no row numbers (`get(0)` does not exist), use it to answer "have I seen this?" rather than "what is at position 3?".

### Tracing `hashCode()` and `equals()` inside `HashSet`

Think of a `HashSet` as an array of numbered buckets. When you call `add(obj)` or `contains(obj)`:
1. First, `HashSet` calls `obj.hashCode()` to compute which bucket number to jump to.
2. Then, it calls `equals()` **only** against the entries sitting inside that specific bucket.

Now look at what happens if you override `equals()` on `Card` without overriding `hashCode()`:

```java
// Broken: equals() without hashCode() -> two "L18" objects usually get different Object hashCodes -> different buckets -> usually size 2 (unless identity hashes collide)
// Fixed:  both equals() and hashCode() use `id` -> same bucket, then equals() matches -> size is 1
```

That is why Java's contract states: if `a.equals(b)` is `true`, then `a.hashCode() == b.hashCode()` **must** be `true`. Also, never mutate a field used in `hashCode()` after inserting the object into a `Set`—changing that field changes its hash code, so `contains()` will look in the new bucket and miss the object sitting in the old bucket. Make hash-key fields `final`.

### `HashSet` vs `LinkedHashSet` vs `TreeSet`

| | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| What it is | Hash table | Hash table + linked list | Red-black tree |
| Order | Unpredictable | First-insertion order | Sorted order |
| Null elements | Allows 1 `null` | Allows 1 `null` | Rejects `null` in natural order (`null`-allowing `Comparator` accepts 1 `null`) |
| Lookup / Add | O(1) average | O(1) average | O(log n) |
| Common pitfall | Relying on print order | Paying link overhead unused | Adding unsortable custom types |

Use `HashSet` by default for fast membership checks, `LinkedHashSet` when you need to preserve arrival order, and `TreeSet` when elements must stay sorted or you need range queries (note that `TreeSet` requires `Comparable` or a `Comparator`—covered in chapter 35; it rejects `null` under natural ordering, though a `null`-allowing `Comparator` like `Comparator.nullsFirst(...)` accepts one `null`).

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

Notice one subtle interview trap: **`TreeSet` decides duplicates using `compareTo` / `Comparator.compare(...) == 0`, NOT `equals()`**. With `BigDecimal`, `1.0` and `1.00` have `equals() == false` (different scales), yet `compareTo() == 0`—so `HashSet` keeps both while `TreeSet` treats them as duplicates:

```java BigDecimalTreeSet.java run
import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;
import java.util.TreeSet;

public class BigDecimalTreeSet {
    public static void main(String[] args) {
        // BigDecimal: equals checks scale, compareTo checks numeric value
        BigDecimal a = new BigDecimal("1.0");
        BigDecimal b = new BigDecimal("1.00");
        System.out.println("equals=" + a.equals(b) + " compareTo=" + a.compareTo(b));
        Set<BigDecimal> hash = new HashSet<>(Set.of(a, b));
        Set<BigDecimal> tree = new TreeSet<>(Set.of(a, b));
        System.out.println("hash=" + hash.size() + " tree=" + tree.size());
    }
}
```

**Expected output**

```output
equals=false compareTo=0
hash=2 tree=1
```

Finally, compare `Card` (`equals` without `hashCode`) against `Good` (both overridden on `id`).

```java CardSet.java run
import java.util.HashSet;

public class CardSet {
    public static void main(String[] args) {
        // equals without hashCode usually yields size 2 (unless identity hashes collide -> 1)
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

**Expected output** (typical run; an identity hash collision on `Card` could theoretically print `1`)

```output
2
1
```

- `Card` uses `Object`'s identity-based default `hashCode()`, which usually places two `"L18"` instances in separate buckets (`size` `2`), though identity hash codes can theoretically collide. `Good` hashes `id`, deterministically collapsing them into `size` `1`.

### Try it yourself

A `LinkedHashSet` adds `"Aman"`, then `"Meera"`, then `"Aman"`. What does it print?

:::answer
`[Aman, Meera]`. `"Aman"` stays first; the duplicate `"Aman"` is ignored and does not move to the end.
:::

## Common mistakes

- Expecting `HashSet` to print or iterate in insertion order; use `LinkedHashSet` or `TreeSet` whenever order matters.
- Overriding `equals()` on a custom class without overriding `hashCode()`, causing equal objects to land in different buckets and duplicate inside `HashSet`.
- Mutating a field used in `hashCode()` after inserting the object into a `HashSet`, which strands the entry in the wrong bucket so `contains()` and `remove()` can no longer find it.
- Inserting `null` or objects without `Comparable` / `Comparator` (chapter 35) into a naturally ordered `TreeSet`, which throws `NullPointerException` or `ClassCastException` (one `null` is only allowed if a `null`-allowing `Comparator` is passed).
- Assuming `TreeSet` deduplicates by `equals()`; it uses `compareTo` / `Comparator.compare(...) == 0` (e.g., `BigDecimal("1.0")` vs `"1.00"`).

## Summary

- `Set<E>` stores unique values; duplicate `add` calls return `false` and leave `size()` unchanged.
- `HashSet` offers O(1) average lookup with no guaranteed iteration order, while `LinkedHashSet` preserves first-insertion order; both deduplicate via `hashCode()` + `equals()`.
- `TreeSet` keeps elements sorted in O(log n) time and decides duplicates via `compare == 0`.
- `TreeSet` rejects `null` under natural ordering, though a `null`-allowing `Comparator` accepts one `null`.
- Equal objects must return the same `hashCode()`, and hash-key fields should remain immutable.

## Practice

1. A `HashSet` adds `"L18"`, `"L18"`, and `"L19"`. What are `size()` and `contains("L18")`?

:::answer
`size()` is `2` and `contains("L18")` is `true`. The second `"L18"` is ignored as a duplicate.
:::

2. Two `Good` cards with ID `"L18"` are added to a `HashSet` vs. two `Card` instances (which omit `hashCode`). What are the two sizes?

:::answer
`1` for `Good` (both `equals` and `hashCode` match) and usually `2` for `Card` (`Object`'s identity-based `hashCode()` typically puts them in different buckets, though identity hashes can collide).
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
`HashSet` gives O(1) average lookup with no order guarantee and deduplicates using `hashCode()` + `equals()`. `LinkedHashSet` adds a doubly-linked list to preserve first-insertion order. `TreeSet` uses a red-black tree to keep elements sorted in O(log n) time, decides duplicates via `compareTo` / `compare == 0`, and rejects `null` under natural ordering (a `null`-allowing `Comparator` accepts one `null`).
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

### Say this in the interview:

- "`HashSet` deduplicates in average `O(1)` time using `hashCode()` to locate a bucket and `equals()` to confirm equality."
- "`LinkedHashSet` preserves insertion order, whereas `TreeSet` keeps elements sorted in `O(log n)` and decides duplicates using `compareTo / compare == 0` rather than `equals()`."
- "Never mutate fields involved in `equals`/`hashCode` after inserting an object into a `HashSet`, or lookups will search the wrong bucket."
