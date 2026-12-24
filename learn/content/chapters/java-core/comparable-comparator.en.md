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

The natural order is the id. Guess both lines.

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

`L20` was added first. The sort asks `compareTo`. `L18` is smaller, so it moves to index 0. The marks are ignored. 90 does not jump ahead of 70, because this order is the id.

Marks are a comparator. Guess both lines.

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

`ByMarks` is not `Card`. The list puts 70 before 90. `Integer.compare` avoids overflow from subtraction. This file has no `compareTo` on the class. Another screen can write another comparator. The card stays a card.

Try it yourself. `compareTo` uses the id. The cards are `L20` with marks 70 and `L18` with marks 90. Which id is at index 0 after `Collections.sort`?

:::answer
L18. String order puts L18 before L20. The higher marks are not visible to compareTo. A ByMarks comparator would put 70 first, which is the L20 card. The natural sort does not do that.
:::

## Common mistakes

- Sorting a `Card` list before `compareTo`. It does not compile, or a raw sort fails at run time.
- Returning 0 from `compareTo` on the same marks when `equals` uses the id. A `TreeSet` will drop one card.
- Using `a.marks - b.marks`. Large ints overflow. Use `Integer.compare`.
- Putting every screen's order into `compareTo` with a flag.
- Forgetting that `sort` edits the list. The old order is gone.
- Using `==` on the ids inside `compareTo`.

## Summary

- **Natural order.** `Comparable` and `compareTo` are the filing rule, often the id.
- **The sign.** Negative means this one first. Zero means equal. Positive means the other one first.
- **Agree with equals.** Equality from `compareTo` should match `equals`.
- **Other orders.** A `Comparator` sorts by marks without changing `Card`.
- **Integer.compare.** Use this for ints. Do not subtract.

Next, the angle brackets of `Comparable<Card>` have their own chapter. A box of strings is not a box of ints, and the compiler can say so.

## Practice

1. Cards `L20` / 70 and `L18` / 90 use `compareTo` on the id. What is at index 0 after `Collections.sort`?

:::answer
L18. compareTo asks the strings, and L18 comes before L20. The marks are not read. The list is edited in place, so the card that was added first does not stay at index 0.
:::

2. The same two cards are sorted with `ByMarks`. Which mark is at index 0, and did `Card` change?

:::answer
Index 0 has 70, the L20 card. ByMarks is a separate class. There is no new method on Card. Integer.compare orders the ints. A later screen can pass another comparator and the card class stays as it was.
:::

## Interview Q&A

:::qa
What is the difference between Comparable and Comparator?
---
Comparable is the type's own order. Card implements Comparable and compareTo returns the id order. Collections.sort uses that method when you do not pass another rule. A Comparator is a separate object. ByMarks.compare reads the marks and does not edit Card. Comparable for the filing order. Comparator for each extra screen. A flag inside compareTo is a weak design.
:::

:::qa
What do the three return values of compareTo mean?
---
A negative number means this object comes first. Zero means the order treats them as equal. A positive number means the other object comes first. id.compareTo(other.id) already gives that sign for strings. For ints, Integer.compare does the same without a subtraction that can overflow. Collections.sort and TreeSet both trust the sign.
:::

:::qa
Why must compareTo agree with equals?
---
If equals says two cards are one member, compareTo must return 0. A TreeSet uses the order to decide duplicates. A compareTo that returns 0 on equal marks, when equals uses the id, drops a card that a hash set would keep. This chapter's natural order is the id, the same field equals used in the Object chapter. Marks stay on a comparator so they do not lie to the tree.
:::

:::qa
Why not subtract two ints in compare?
---
A large positive minus a large negative does not fit in an int. The sign flips and the sort is wrong, with no exception. Integer.compare(a, b) returns the right sign. ByMarks uses it. String ids do not need it, because String.compareTo is already there.
:::

:::qa
Does sort return a new list?
---
No. Collections.sort and List.sort edit the list you pass. After SortById, index 0 is L18 and the old first card has moved. Keep a second list when you still need arrival order. The Collections chapter showed this same in-place rule for strings. In place means the same list changes. Cards follow that rule once compareTo is present.
:::
