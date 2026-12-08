---
title: "Split a bill"
slug: splitwise
section: lld
description: "300 split by 3 is 100 each. 100 split by 3 is 33 with remainder 1."
tags: ["split","bill","remainder"]
code: java
---

## Why it matters

A split that drops the remainder silently creates money or loses it. 100 divided by 3 is not 33 for everyone with nothing left over. The class has to say the share and the remainder, and the group has to say who paid.

## Definition

GroupBill.settle returns share 100 when 300 divides by 3. The main method then names the story: A paid 300, B owes A 100, C owes A 100. A already paid, so A does not owe A. ShareMath returns the integer share and the remainder. 300 and 3 is share 100 remainder 0. 100 and 3 is share 33 remainder 1. The remainder is the rupee you have not assigned. Leaving it off the print hides an unbalanced book.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

A paid 300. Three people share it. B and C each owe A 100.

```java SplitBill.java run
class GroupBill {
    String settle(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        if (total % people != 0) {
            return "uneven " + total;
        }
        return "share " + (total / people);
    }
}

public class SplitBill {
    public static void main(String[] args) {
        // A paid 300. Three people share it equally, so B and C each owe A 100.
        GroupBill bill = new GroupBill();
        System.out.println(bill.settle(300, 3));
        System.out.println("A paid 300");
        System.out.println("B owes A 100");
        System.out.println("C owes A 100");
    }
}
```

**Expected output**

```output
share 100
A paid 300
B owes A 100
C owes A 100
```

300 divides evenly. 100 divided by 3 leaves a remainder of 1.

```java ShareMath.java run
public class ShareMath {
    static String split(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        int share = total / people;
        int remainder = total % people;
        return "share " + share + " remainder " + remainder;
    }

    public static void main(String[] args) {
        // 300 divides by 3. 100 does not, so the remainder is the edge.
        System.out.println(split(300, 3));
        System.out.println(split(100, 3));
    }
}
```

**Expected output**

```output
share 100 remainder 0
share 33 remainder 1
```

300 / 3 is 100. Print share 100, then the three sentences about A, B, and C. Then 300 % 3 is 0, so remainder 0. 100 / 3 is 33 and 100 % 3 is 1. Someone must take that extra rupee, or the shares do not add back to 100. This file reports the remainder. It does not pick a person.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Even: share 100, A paid 300, B owes 100, C owes 100. Math: remainder 0 on 300, remainder 1 on 100. 33 plus 33 plus 33 is 99, not 100. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Using floating division and calling 33.33 a settled rupee.
- Dropping the remainder and still saying the bill is fully split.
- Charging A again after A paid the whole bill.
- Picking who gets the extra rupee without saying you picked.

## Summary

- 300 divided by 3 is a share of 100. The remainder is 0.
- A paid 300. B and C each owe A 100.
- 100 divided by 3 is share 33 remainder 1.
- 33 three times is 99. The missing rupee is the remainder.
- The math reports the remainder. It does not assign it.

## Practice

1. What does settle(300, 3) print?

:::answer
share 100.
:::

2. Who owes A?

:::answer
B and C, 100 each. A paid the 300.
:::

3. What is 100 split by 3?

:::answer
share 33 remainder 1.
:::

## Interview Q&A

:::qa
Why integer division?
---
A rupee in this lesson is a whole number. 33.33 cannot be handed over as a coin in the model.
:::

:::qa
What is the remainder for?
---
The part of the bill not yet given to anyone. Hide it and the shares sum to the wrong total.
:::

:::qa
Why does A not owe A?
---
A paid the merchant. The others repay A. A's own share was already in the 300. The printed line is the rule on one input.
:::

:::qa
What does the file refuse to do?
---
Choose which friend absorbs the extra rupee. That is a product rule you must state, not a silent modulo.
:::

:::qa
What is a later class?
---
A ledger of who paid whom. The share method stays the arithmetic. The ledger is the record.
:::

## Problems

Read these next. They are the Java tutorial and API pages for classes, interfaces, and maps.

1. [Java concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
2. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
3. [Subclasses](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
4. [Polymorphism](https://docs.oracle.com/javase/tutorial/java/javaOO/polymorphism.html)
5. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
6. [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)
7. [Map](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
8. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
