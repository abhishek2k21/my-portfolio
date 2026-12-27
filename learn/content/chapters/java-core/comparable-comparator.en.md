---
title: Comparable and Comparator
slug: comparable-comparator
section: java-core
description: Comparable defines a class's natural sort order, while Comparator supplies alternate sort rules without modifying the class.
tags: [comparable, comparator, sort]
template: concept
---

## Why it matters

When you pass an `ArrayList<String>` or `ArrayList<Integer>` to `Collections.sort`, Java sorts it immediately. Try the same thing with your own `Card` or `Order` class, and the compiler stops you cold—Java has no way of knowing whether you want cards ordered by `id`, by `marks`, or by something else entirely.

Java solves this with two interfaces: `Comparable` lets a class define its one natural default order, while `Comparator` lets you plug in as many alternate sort rules as you need without touching the class itself.

## Definition

- **`Comparable<T>`** lives inside the class itself and defines its single natural order through `int compareTo(T other)`.
- **`Comparator<T>`** lives outside the class—in a separate class or a lambda—and defines an alternate rule through `int compare(T a, T b)`.

Both methods communicate order through the sign of the returned `int`: negative means the first item comes before the second, `0` means they tie in sort order, and positive means the first item comes after the second.

## How it works

### Defining natural order with `Comparable<T>`

When `Card` implements `Comparable<Card>`, `Collections.sort(cards)` and sorted structures like `TreeSet<Card>` know how to order cards automatically by calling `a.compareTo(b)`. Here, `id.compareTo(other.id)` delegates to `String`'s own `compareTo`, which puts `"L18"` before `"L20"`.

Keep `compareTo` consistent with `equals` in both directions: `a.compareTo(b) == 0` <-> `a.equals(b)`. Why does that matter? Because `TreeSet` and `TreeMap` do not call `equals()` to detect duplicates—they check `compareTo == 0`. If `compareTo` returns `0` when `equals()` is `false`, `TreeSet` will silently drop one of them; if `equals()` is `true` while `compareTo != 0`, `TreeSet` will keep duplicates.

### Plugging in alternate rules with `Comparator<T>`

What if one screen needs cards sorted by `id`, and another needs them sorted by `marks`? Don't clutter `compareTo` with boolean flags or static modes. Instead, leave `Card` untouched and write a separate `Comparator<Card>`—or in Java 8+, a concise method reference.

```java
cards.sort(new ByMarks());                  // explicit Comparator
cards.sort(Comparator.comparingInt(Card::marks)); // concise Java 8+ style (lambdas in ch40, method references in ch42)
cards.sort(Comparator.comparingInt(Card::marks).thenComparing(Card::id)); // tie-breaker
cards.sort(Comparator.comparingInt(Card::marks).reversed()); // descending order
```

Use `.thenComparing(...)` to chain tie-breakers (first by `marks`, then by `id`), and `.reversed()` to flip any comparator's order. When comparing `int` fields inside `compare`, always use `Integer.compare(a, b)` rather than `a - b`. Subtracting a large negative `int` from a large positive `int` overflows the 32-bit range and flips the sign, silently sorting your data backwards.

### `Comparable` vs. `Comparator`

| | Comparable | Comparator |
| --- | --- | --- |
| Where it lives | Inside the class (`compareTo`) | External class or lambda (`compare`) |
| Syntax | `implements Comparable<Card>` | `implements Comparator<Card>` |
| When to use | One natural default order (e.g., `id`) | Multiple/screen-specific orders (`marks`, `date`) |
| Common pitfall | `compareTo` disagreeing with `equals` | Using `a - b` and hitting `int` overflow |

Put the single natural order—like sorting `Card` by `id`—inside `Comparable`, and put every alternate or view-specific order in a `Comparator`.

## Example

First, implement `Comparable<Card>` so `Collections.sort` orders cards by `id`.

```java SortById.java run
import java.util.ArrayList;
import java.util.Collections;

public class SortById {
    public static void main(String[] args) {
        // natural order is the id
        ArrayList<Card> cards = new ArrayList<Card>();
        cards.add(new Card("L20", 70));
        cards.add(new Card("L18", 90));
        Collections.sort(cards);
        System.out.println(cards.get(0).id());
        System.out.println(cards.get(1).id());
    }
}

class Card implements Comparable<Card> {
    private final String id;
    private final int marks;

    Card(String id, int marks) {
        this.id = id;
        this.marks = marks;
    }

    String id() {
        return id;
    }

    int marks() {
        return marks;
    }

    @Override
    public int compareTo(Card other) {
        return id.compareTo(other.id);
    }

    @Override
    public boolean equals(Object other) {
        return other instanceof Card && id.equals(((Card) other).id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }
}
```

**Expected output**

```output
L18
L20
```

Notice `Card` also overrides `equals` and `hashCode` on `id` so `compareTo == 0` agrees with `equals == true`—without that, two `"L18"` cards would have `compareTo == 0` while `equals == false`, causing `TreeSet` to drop one.

Next, use a separate `Comparator<Card>` (`ByMarks`) to sort by `marks` without modifying `Card`.

```java SortByMarks.java run
import java.util.ArrayList;
import java.util.Comparator;

public class SortByMarks {
    public static void main(String[] args) {
        // Comparator does not change Card
        ArrayList<Card> cards = new ArrayList<Card>();
        cards.add(new Card("L20", 70));
        cards.add(new Card("L18", 90));
        cards.sort(new ByMarks());
        System.out.println(cards.get(0).marks());
        System.out.println(cards.get(1).marks());
    }
}

class Card {
    private final String id;
    private final int marks;

    Card(String id, int marks) {
        this.id = id;
        this.marks = marks;
    }

    int marks() {
        return marks;
    }
}

class ByMarks implements Comparator<Card> {
    @Override
    public int compare(Card a, Card b) {
        return Integer.compare(a.marks(), b.marks());
    }
}
```

**Expected output**

```output
70
90
```

`Integer.compare(a.marks(), b.marks())` safely places `70` before `90` without risking integer overflow, and `Card` didn't have to implement `Comparable` at all.

### Try it yourself

`compareTo` compares by `id`, and the cards are `L20` (marks `70`) and `L18` (marks `90`). Which `id` is at index `0` after `Collections.sort`?

:::answer
`"L18"`. `String.compareTo` puts `"L18"` before `"L20"`, ignoring `marks`.
:::

## Common mistakes

- Subtracting `a - b` inside `compare` instead of calling `Integer.compare(a, b)`, which overflows on large `int` values and flips the sort order.
- Letting `compareTo` return `0` when `equals` returns `false` (for example, comparing `marks` in `compareTo` while `equals` checks `id`), causing `TreeSet` to drop distinct cards.
- Switching sort rules inside `compareTo` with flags instead of writing a separate `Comparator`.
- Expecting `Collections.sort` or `List.sort` to return a new sorted list when both mutate the existing list in place.

## Summary

- `Comparable<T>` defines a class's natural order via `compareTo(T other)` inside the class itself.
- `Comparator<T>` defines external sort rules via `compare(T a, T b)` without modifying the target class.
- Both return negative (`< 0`), `0` (equal in order), or positive (`> 0`) to tell the sorting algorithm which element goes first.
- Keep `compareTo` consistent with `equals` in both directions (`a.compareTo(b) == 0` <-> `a.equals(b)`) so `TreeSet` and `TreeMap` behave predictably.
- Always compare numbers with `Integer.compare(a, b)` rather than `a - b` to prevent integer overflow bugs.

## Practice

1. Cards `L20` (`70`) and `L18` (`90`) implement `compareTo` on `id`. Which card is at index `0` after `Collections.sort`?

:::answer
`L18`, because `"L18".compareTo("L20")` is negative and `Collections.sort` sorts the list in place.
:::

2. The same two cards are sorted with `ByMarks`. Which mark is at index `0`, and did `Card` change?

:::answer
`70` (`L20`), and `Card` did not change at all because `ByMarks` is an external `Comparator`.
:::

## Interview Q&A

:::qa
What is the difference between Comparable and Comparator?
---
`Comparable` is implemented by the class itself (`compareTo`) to define its single natural order. `Comparator` is an external object (`compare`) that lets you define multiple sort orders without modifying the original class.
:::

:::qa
Why must compareTo agree with equals?
---
Sorted structures like `TreeSet` and `TreeMap` use `compareTo == 0` to check equality/uniqueness. If `compareTo` returns `0` for two objects where `equals` is `false`, `TreeSet` treats them as duplicates and drops one; if `equals` is `true` while `compareTo != 0`, `TreeSet` keeps duplicates. Keep `a.compareTo(b) == 0` <-> `a.equals(b)`.
:::

:::qa
Why should you use Integer.compare(a, b) instead of a - b?
---
Subtracting a large negative `int` from a large positive `int` overflows the 32-bit `int` range and flips the sign, silently corrupting the sort order. `Integer.compare` avoids overflow.
:::

:::qa
Does Collections.sort or List.sort return a new list?
---
No. Both mutate the existing list in place. Copy the list first if you need to preserve the original order.
:::

### Say this in the interview:

- "Implement `Comparable<T>` (`compareTo`) inside the class for its single natural order, and pass separate `Comparator<T>` rules for alternate sort orders."
- "Never write `return a.marks - b.marks` in comparators because extreme negative values can overflow `int`; use `Integer.compare(a.marks, b.marks)` or `Comparator.comparingInt`."
- "Chain tie-breakers cleanly with `.thenComparing(...)` and reverse order with `.reversed()`."
