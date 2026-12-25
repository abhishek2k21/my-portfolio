---
title: Comparable and Comparator
slug: comparable-comparator
section: java-core
description: Comparable defines a class's natural sort order, while Comparator supplies alternate sort rules without modifying the class.
tags: [comparable, comparator, sort]
template: concept
---

## Why it matters

`Collections.sort` works out of the box on `String` and `Integer`, but fails on a custom `Card` or `Order` class until you define how two instances compare. `Comparable` gives a type its single **natural order**, while `Comparator` lets different APIs or screens sort the same objects by different fields.

Where you'll see this in a real job: sorting `Order` entities by `id` by default (`Comparable`), while sorting them by `amount` or `createdAt` in specific endpoints (`Comparator`).

## Definition

- **`Comparable<T>`** defines a class's natural order via `int compareTo(T other)` inside the class itself.
- **`Comparator<T>`** defines an external ordering rule via `int compare(T a, T b)` in a separate class or lambda, leaving the target class untouched.
- Both return **negative** (`a < b`), **`0`** (`a == b`), or **positive** (`a > b`).

## How it works

### 1. Implementing `Comparable<T>`

Implementing `Comparable<Card>` lets `Collections.sort(cards)` and `TreeSet<Card>` sort cards automatically. Keep `compareTo` consistent with `equals`: if `a.equals(b)` is `true`, `a.compareTo(b)` should return `0`.

Otherwise, sorted sets like `TreeSet` (which use `compareTo == 0` to detect duplicates) will disagree with `HashSet` (which uses `equals` and `hashCode`).

### 2. External Rules with `Comparator<T>`

When another endpoint needs a different sort order—like sorting by `marks` instead of `id`—create a `Comparator<Card>` rather than adding boolean flags inside `compareTo`:

```text
cards.sort(new ByMarks());                  // explicit Comparator
cards.sort(Comparator.comparingInt(Card::marks)); // concise Java 8+ style
```

Always compare integers with `Integer.compare(a, b)` instead of `a - b`—subtracting large positive and negative `int` values overflows and flips the sign.

### 3. Choosing Between Them

| | Comparable | Comparator |
| --- | --- | --- |
| Where it lives | Inside the class (`compareTo`) | External class or lambda (`compare`) |
| Syntax | `implements Comparable<Card>` | `implements Comparator<Card>` |
| When to use | One natural default order (e.g., `id`) | Multiple/screen-specific orders (`marks`, `date`) |
| Common pitfall | `compareTo` disagreeing with `equals` | Using `a - b` and hitting `int` overflow |

Which one should you pick? Put the single natural filing order in `Comparable`, and put every other sort order in a `Comparator`.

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

    public int compareTo(Card other) {
        return id.compareTo(other.id);
    }
}
```

**Expected output**

```output
L18
L20
```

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

- `Integer.compare(a.marks(), b.marks())` safely orders `70` before `90` without risking integer overflow.

### Try it yourself

`compareTo` compares by `id`, and the cards are `L20` (marks `70`) and `L18` (marks `90`). Which `id` is at index `0` after `Collections.sort`?

:::answer
`"L18"`. `String.compareTo` puts `"L18"` before `"L20"`, ignoring `marks`.
:::

## Common mistakes

- **Subtracting `a - b` in `compare`:** Overflows on large `int` values and flips sort order. Use `Integer.compare(a, b)`.
- **Mismatching `compareTo` and `equals`:** If `compareTo` returns `0` for equal `marks` while `equals` checks `id`, `TreeSet` will drop distinct cards.
- **Toggling rules inside `compareTo`:** Keep `compareTo` as one fixed natural order; use `Comparator` for alternate rules.
- **Expecting `sort` to return a new list:** `Collections.sort` and `List.sort` mutate the list in place.

## Summary

- `Comparable<T>` defines a type's natural order via `compareTo(T other)`.
- `Comparator<T>` defines alternate sort orders via `compare(T a, T b)` without modifying the target class.
- Return negative (`< 0`), `0` (equal), or positive (`> 0`) to indicate relative order.
- Keep `compareTo(b) == 0` consistent with `equals(b) == true` so sorted collections behave predictably.
- Use `Integer.compare(a, b)` instead of `a - b` to avoid integer overflow.

Next, `Lambdas` lets you write single-method `Comparator`s and callbacks without boilerplate classes.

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
Sorted structures like `TreeSet` and `TreeMap` use `compareTo == 0` to check equality/uniqueness. If `compareTo` returns `0` for two objects where `equals` is `false`, `TreeSet` treats them as duplicates and drops one.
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