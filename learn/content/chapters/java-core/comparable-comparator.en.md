---
title: Comparable and Comparator
slug: comparable-comparator
section: java-core
description: Comparable is the card's own order, usually the id. Comparator is a second order, such as marks, and it does not edit the class.
tags: [comparable, comparator, sort]
template: concept
---

## Why it matters

`Collections.sort` on strings worked because `String` already knows its order. A `Card` does not. Sort it and the program fails until you say what "smaller" means. The id is the natural order. Marks are a second order for one screen, and that screen should not rewrite `Card`. Interviewers want `compareTo` consistent with `equals`, and a `Comparator` that leaves the class alone. Where you'll see this in a real job: a member list sorted by id, and the same cards sorted by marks on a rank page.

## Definition

`Comparable` is the type's own order. `compareTo` returns a negative number, zero, or a positive number. `Comparator` is a separate object that compares two values by some other rule.

Think of the roll. The id printed on the card is the order the office files them. Marks are the order a teacher wants this afternoon. The card does not change. The teacher brings a different rule.

Tiny example: cards `L20` then `L18` sort to `L18` then `L20`.

## How it works

### compareTo

`class Card implements Comparable<Card>` promises `compareTo(Card)`. The angle brackets are the generics you will meet in the next chapter as a topic of their own. Here they mean "I compare cards to cards". Return `id.compareTo(other.id)`. A negative result means this card comes first. Zero means the order treats them as tied. Positive means the other card comes first.

`Collections.sort` uses that method. The list is edited in place, which the Collections chapter already showed. After the sort, index 0 is the smallest id.

`compareTo` should agree with `equals`. If `equals` is true, `compareTo` should return 0. If `compareTo` returns 0, a `TreeSet` treats the values as duplicates. An id order that returns 0 only when the ids match agrees with an `equals` that uses the id. Do not sort by marks inside `compareTo` if `equals` uses the id. Two cards with the same marks and different ids would look tied to a tree and distinct to a hash set.

`Integer.compare(a, b)` is the safe way to compare two ints. `a - b` can overflow. Ids are strings, so `String.compareTo` is enough for the natural order.

### Comparator

A `Comparator<Card>` has `compare(Card a, Card b)`. It is not inside `Card`. `ByMarks` reads `marks()` and uses `Integer.compare`. `cards.sort(new ByMarks())` orders by marks and leaves `compareTo` as the id. The class is not edited. That is the point. Tomorrow's screen can bring another comparator.

`TreeSet` uses the natural order unless you pass a comparator to the constructor. This chapter sorts lists. The set chapter already sorted strings, which are `Comparable`.

| | Comparable | Comparator |
| --- | --- | --- |
| What it is | The type's own order | A separate order |
| Syntax | `implements Comparable<Card>` and `compareTo` | `implements Comparator<Card>` and `compare` |
| When to use | The id, the order you file by | Marks, name, fee, one screen's rule |
| Performance or memory | One method on the class | One small object per rule |
| Common pitfall | Returning 0 when equals is false | Subtracting ints and overflowing |

Which one should you pick? Put the filing order on the class. Put every other order in a comparator. Do not add a boolean to `compareTo` to switch rules.

## Example

Natural order is the id. Guess both lines.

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

`L20` was added first. Sort asks `compareTo`. `L18` is smaller, so it moves to index 0. Marks are ignored. 90 does not jump ahead of 70, because this order is the id.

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

`ByMarks` is not `Card`. The list sorts 70 before 90. `Integer.compare` avoids a subtraction overflow. The class still has no `compareTo` in this file. A second screen can write another comparator. The card stays the card.

Try it yourself. `compareTo` uses the id. Cards are `L20` with 70 and `L18` with 90. Which id is index 0 after `Collections.sort`?

:::answer
L18. String order puts L18 before L20. The higher marks do not matter to compareTo. A ByMarks comparator would put 70 first, which is the L20 card. Natural sort does not do that.
:::

## Common mistakes

- Sorting a `Card` list before `compareTo` exists. It does not compile, or a raw sort fails at run time.
- Returning 0 from `compareTo` for the same marks when `equals` uses the id. A `TreeSet` would drop one card.
- Using `a.marks - b.marks`. Large ints overflow. Use `Integer.compare`.
- Putting every screen's order inside `compareTo` with a flag.
- Forgetting that `sort` edits the list. The old order is gone.
- Comparing ids with `==` inside `compareTo`.

## Summary

- **Natural order.** `Comparable` and `compareTo` are the filing rule, usually the id.
- **The sign.** Negative means this one is first. Zero means tied. Positive means the other is first.
- **Agree with equals.** A tie in `compareTo` should be the same as `equals`.
- **Other orders.** A `Comparator` sorts by marks without editing `Card`.
- **Integer.compare.** Use it for ints. Do not subtract.

Next, the angle brackets on `Comparable<Card>` get their own chapter. A box of strings is not a box of ints, and the compiler can say so.

## Practice

1. Cards `L20` / 70 and `L18` / 90 use `compareTo` on the id. What is index 0 after `Collections.sort`?

:::answer
L18. compareTo asks the strings, and L18 comes before L20. Marks are not read. The list is edited in place, so the card that was added first is no longer at index 0.
:::

2. The same two cards are sorted with `ByMarks`. What mark is at index 0, and did `Card` change?

:::answer
70 is at index 0, the L20 card. ByMarks is a separate class. Card has no new method. Integer.compare orders the ints. A later screen can pass a different comparator and the card class stays as it was.
:::

## Interview Q&A

:::qa
What is the difference between Comparable and Comparator?
---
Comparable is the type's own order. Card implements Comparable and compareTo returns the id order. Collections.sort uses that method when you pass no other rule. Comparator is a separate object. ByMarks.compare reads marks and does not edit Card. Use Comparable for the order you file by. Use Comparator for every extra screen. A flag inside compareTo is the worse design.
:::

:::qa
What do the three return values of compareTo mean?
---
A negative number means this object comes first. Zero means the order treats them as tied. A positive number means the other object comes first. id.compareTo(other.id) already returns that sign for strings. For ints, Integer.compare does the same without a subtraction that can overflow. Collections.sort and TreeSet both trust the sign.
:::

:::qa
Why should compareTo agree with equals?
---
If equals says two cards are the same member, compareTo should return 0. A TreeSet uses the order to decide duplicates. A compareTo that returns 0 for equal marks, while equals uses the id, will drop a card the hash set would keep. The natural order in this chapter is the id, the same field equals used in the Object chapter. Marks stay on a comparator so they do not lie to the tree.
:::

:::qa
Why not subtract two ints in compare?
---
A large positive minus a large negative does not fit in an int. The sign flips and the sort is wrong, with no exception. Integer.compare(a, b) returns the right sign. Marks in ByMarks use it. String ids do not need it, because String.compareTo already exists.
:::

:::qa
Does sort return a new list?
---
No. Collections.sort and List.sort edit the list you pass. After SortById, index 0 is L18 and the old first card has moved. If you still need arrival order, keep another list. The Collections chapter showed the same in-place rule for strings. Cards follow it once compareTo exists.
:::
