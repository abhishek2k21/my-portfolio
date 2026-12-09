---
title: Comparable aur Comparator
slug: comparable-comparator
section: java-core
description: Comparable is a type's own order, and a Comparator supplies another order without changing the class.
tags: [comparable, comparator, sort]
template: concept
---

## Why it matters

`Collections.sort` worked on strings because `String` knows its own order. `Card` does not. Sort it and the program fails until you say what "smaller" means. The id is the natural order. Natural order means the type's own sort. Marks are a second order for one screen. That screen does not rewrite `Card`. An interviewer wants `compareTo` to agree with `equals`. They want a `Comparator` to leave the class alone. Where you'll see this in a real job: a member list sorts by id, and the same cards sort by marks on the rank page.

## Definition

`Comparable` is a type's own order. `compareTo` returns a negative number, zero, or a positive number. A `Comparator` is a separate object. It compares two values by some other rule, and it does not change the class.

Tiny example: cards `L20` then `L18` sort into `L18` then `L20`.

## How it works

### compareTo

`class Card implements Comparable<Card>` is the promise of `compareTo(Card)`. The angle brackets are the next chapter's topic. Here they mean "I compare cards with cards". Return `id.compareTo(other.id)`. Negative means this card comes first. Zero means the order treats them as equal. Positive means the other card comes first.

`Collections.sort` uses that method. The list is edited in the same place. The Collections chapter showed this. After the sort, index 0 is the smallest id.

`compareTo` must agree with `equals`. When `equals` is true, `compareTo` must return 0. When `compareTo` returns 0, a `TreeSet` treats the values as duplicates. An id order that returns 0 only when the ids match agrees with an `equals` that uses the id. Do not sort by marks inside `compareTo` when `equals` uses the id. Two cards with the same marks and different ids look equal to the tree. A hash set keeps them apart.

`Integer.compare(a, b)` is the safe way to compare two ints. `a - b` can overflow. Overflow means the number leaves the int range and the sign flips. The ids are strings, so `String.compareTo` is enough for the natural order.

### Comparator

`Comparator<Card>` has `compare(Card a, Card b)`. It does not live inside `Card`. `ByMarks` reads `marks()` and uses `Integer.compare`. `cards.sort(new ByMarks())` orders by marks. `compareTo` stays on the id. The class is not edited. That is the point. Tomorrow's screen can bring another comparator.

`TreeSet` uses the natural order unless you pass a comparator to the constructor. This chapter sorts lists. The sets chapter sorted strings, which are `Comparable`.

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
