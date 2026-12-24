---
title: Comparable aur Comparator
slug: comparable-comparator
section: java-core
description: Comparable is a type's own order, and a Comparator supplies another order without changing the class.
tags: [comparable, comparator, sort]
template: concept
---

## Why it matters

`Collections.sort` worked on strings because `String` already knows its own order, whereas a custom `Card` class does not. If you try to sort a list of cards, the program will fail until you define what "smaller" means. The `id` is the natural order—meaning the type's own default sort order—while `marks` might be a second order needed for just one screen, without rewriting `Card`. In interviews, you are expected to know that `compareTo` should agree with `equals`, and that a `Comparator` lets you add extra sort rules without touching the original class. Where you'll see this in a real job: sorting a member list by `id` by default, while sorting the same cards by `marks` on a rank page.

## Definition

`Comparable` defines a type's own natural order through its `compareTo` method, which returns a negative number, zero, or a positive number. A `Comparator` is a separate object that compares two values using a different rule, without changing the class itself.

Tiny example: cards `L20` and `L18` sort into `L18` then `L20`.

## How it works

### compareTo

Writing `class Card implements Comparable<Card>` is a promise that `Card` provides `compareTo(Card)`. The angle brackets are covered in the next chapter, but here they simply mean "I compare cards with other cards." Returning `id.compareTo(other.id)` gives a negative number when this card comes first, zero when the order treats them as equal, and a positive number when the other card comes first.

`Collections.sort` calls `compareTo` automatically and sorts the list in place, as shown in the Collections chapter, putting the smallest `id` at index `0`.

`compareTo` should agree with `equals`: whenever `equals` returns `true`, `compareTo` must return `0`. A `TreeSet` relies on `compareTo` returning `0` to detect duplicates, so an `id`-based `compareTo` matches an `id`-based `equals`. Do not sort by `marks` inside `compareTo` if `equals` uses `id`, because two cards with the same marks and different IDs would look like duplicates to a `TreeSet` while a `HashSet` would keep both.

To compare two `int` values safely, use `Integer.compare(a, b)` instead of `a - b`. Subtracting two ints can overflow past the `int` range and flip the sign. Since our IDs are strings, `String.compareTo` handles the natural order safely.

### Comparator

`Comparator<Card>` defines `compare(Card a, Card b)` in its own class rather than inside `Card`. In our example, `ByMarks` reads `marks()` and calls `Integer.compare`, so `cards.sort(new ByMarks())` sorts by marks while `compareTo` stays on `id`. Leaving `Card` untouched is the whole point, because tomorrow another screen can easily bring its own comparator.

`TreeSet` also uses natural order by default unless you pass a comparator to its constructor. This chapter focuses on sorting lists, while the sets chapter sorted strings (which already implement `Comparable`).

| | Comparable | Comparator |
| --- | --- | --- |
| What it is | The type's own order | A separate order |
| Syntax | `implements Comparable<Card>` and `compareTo` | `implements Comparator<Card>` and `compare` |
| When to use | The id, the order you file by | Marks, name, fee, one screen's rule |
| Performance or memory | One method on the class | One small object per rule |
| Common pitfall | Returning 0 when equals is false | Subtracting ints and overflowing |

Which one should you pick? Keep the filing order on the class. Put every other order in a comparator. Do not put a boolean inside `compareTo` to switch rules.

## Example

Here, the natural order is the card `id`. Guess both output lines.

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

Even though `"L20"` was added first, `Collections.sort` calls `compareTo` and moves `"L18"` to index `0` because `"L18"` comes before `"L20"` alphabetically. Marks are ignored in this natural sort, so `90` does not affect the order.

Next, `ByMarks` defines a separate `Comparator` without modifying `Card`. Guess both output lines.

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

`ByMarks` is a separate class from `Card`, and `cards.sort(new ByMarks())` orders `70` before `90` using `Integer.compare` so subtraction can never overflow. `Card` itself does not even implement `Comparable` here, and another screen can easily pass a different comparator without touching `Card`.

Try it yourself: `compareTo` compares by `id`, and the cards are `L20` (marks `70`) and `L18` (marks `90`). Which `id` is at index `0` after `Collections.sort`?

:::answer
`"L18"`. Alphabetical string order puts `"L18"` before `"L20"`, and `compareTo` ignores `marks`. A `ByMarks` comparator would put `70` (`L20`) first, whereas natural sorting by `id` puts `L18` first.
:::

## Common mistakes

- Calling `Collections.sort` on a `Card` list before `Card` implements `Comparable` (or without passing a `Comparator`).
- Returning `0` from `compareTo` when `marks` match even though `equals` compares `id`, which causes a `TreeSet` to drop one of the cards.
- Writing `a.marks - b.marks` inside `compare`, which can overflow on large `int` values—always use `Integer.compare`.
- Cramming multiple screen-specific sort rules into `compareTo` with a boolean flag instead of writing separate `Comparator` classes.
- Forgetting that `sort` mutates the list in place and overwrites its previous order.
- Comparing string IDs with `==` instead of `compareTo` or `equals`.

## Summary

- **Natural order:** `Comparable` and `compareTo` define a class's default filing order, such as by `id`.
- **Return sign:** Negative means this object comes first, `0` means equal in order, and positive means the other object comes first.
- **Consistency with equals:** `compareTo` should return `0` whenever `equals` returns `true`.
- **Alternate orders:** A `Comparator` adds screen-specific sort rules (like sorting by `marks`) without changing `Card`.
- **Safe int comparison:** Use `Integer.compare(a, b)` instead of `a - b` to prevent integer overflow.

Next, the generics chapter explains the angle brackets in `Comparable<Card>` and how the compiler keeps a box of strings separate from a box of ints.

## Practice

1. Cards `L20` (`70`) and `L18` (`90`) implement `compareTo` on `id`. Which card is at index `0` after `Collections.sort`?

:::answer
`L18`. `compareTo` delegates to `String.compareTo` on `id`, and `"L18"` comes before `"L20"`. Marks are not inspected, and because `Collections.sort` modifies the list in place, `"L20"` moves to index `1`.
:::

2. The same two cards are sorted with `ByMarks`. Which mark is at index `0`, and did `Card` change?

:::answer
Index `0` has `70` (the `L20` card). `ByMarks` is a standalone `Comparator` class, so `Card` did not need any new methods, and another screen can pass a different comparator without modifying `Card`.
:::

## Interview Q&A

:::qa
What is the difference between Comparable and Comparator?
---
`Comparable` defines a class's own natural order via `compareTo` inside the class—such as `Card` sorting by `id` when you call `Collections.sort(cards)`. A `Comparator` is a separate object implementing `compare(a, b)` to provide an alternate order—such as `ByMarks` sorting by `marks`—without editing `Card`. Use `Comparable` for the default filing order and `Comparator` for each additional screen rule, rather than toggling rules with flags inside `compareTo`.
:::

:::qa
What do the three return values of compareTo mean?
---
A negative integer means the current object comes before the argument, `0` means the two are equal in sort order, and a positive integer means the argument comes first. `String.compareTo` already returns the proper sign for IDs, and `Integer.compare(a, b)` does the same for `int` values without risking overflow. Both `Collections.sort` and `TreeSet` rely on that sign contract.
:::

:::qa
Why must compareTo agree with equals?
---
If `equals` says two cards represent the same member, `compareTo` must return `0`. Structures like `TreeSet` use `compareTo == 0` to detect duplicates, so if `compareTo` returned `0` on equal `marks` while `equals` checked `id`, a `TreeSet` would drop a distinct card that a `HashSet` would keep. Keeping `compareTo` on `id` and putting `marks` in a `Comparator` avoids that mismatch.
:::

:::qa
Why shouldn't you subtract two ints in compare?
---
Subtracting a large negative `int` from a large positive `int` overflows the 32-bit `int` range and flips the sign, silently producing a wrong sort order with no exception thrown. Using `Integer.compare(a, b)` (as `ByMarks` does) always returns the right sign safely.
:::

:::qa
Does sort return a new list?
---
No. Both `Collections.sort` and `List.sort` modify the passed-in list in place. After `SortById`, index `0` becomes `L18` and the original insertion order is overwritten, so copy the list beforehand if you still need the original order.
:::
