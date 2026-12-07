---
title: "Adapter and decorator"
slug: structural-patterns
section: lld
description: "250 paise become 2 rupees and 99 become 0. A wrap adds 40 to a shirt of 800."
tags: ["adapter","decorator","structural"]
code: java
---

## Why it matters

You already have a till that counts paise. The new code wants rupees. Rewriting the till is the brute path. An adapter stands between them and converts. A decorator is different: the shirt stays a shirt, and the wrap adds a price without editing the shirt class.

## Definition

RupeeAdapter.price divides paise by 100. Integer division drops the remainder, so 250 becomes 2 and 99 becomes 0. The new caller never sees paise. GiftWrap holds an item and adds 40 in this lesson. The shirt alone prints shirt 800. The wrapped shirt prints shirt+wrap 840. The wrap does not subclass Shirt. It wraps an item that can report a price.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

The old till speaks paise. The new till wants rupees. 250 becomes 2. 99 becomes 0.

```java RupeeAdapter.java run
class LegacyTill {
    int collectRupees(int rupees) {
        return rupees;
    }
}

interface PaisePay {
    String pay(int paise);
}

class TillAdapter implements PaisePay {
    private final LegacyTill till;

    TillAdapter(LegacyTill till) {
        this.till = till;
    }

    public String pay(int paise) {
        int rupees = paise / 100;
        return "rupees " + till.collectRupees(rupees);
    }
}

public class RupeeAdapter {
    public static void main(String[] args) {
        // Adapter turns paise into rupees. 99 paise becomes 0 rupees.
        PaisePay pay = new TillAdapter(new LegacyTill());
        System.out.println(pay.pay(250));
        System.out.println(pay.pay(99));
    }
}
```

**Expected output**

```output
rupees 2
rupees 0
```

The shirt is 800. The wrap adds 40. The print is shirt 800, then shirt+wrap 840.

```java GiftWrap.java run
interface PricedItem {
    int price();

    String label();
}

class PlainShirt implements PricedItem {
    public int price() {
        return 800;
    }

    public String label() {
        return "shirt";
    }
}

class WrapFee implements PricedItem {
    private final PricedItem inner;

    WrapFee(PricedItem inner) {
        this.inner = inner;
    }

    public int price() {
        return inner.price() + 40;
    }

    public String label() {
        return inner.label() + "+wrap";
    }
}

public class GiftWrap {
    public static void main(String[] args) {
        // Decorator adds 40 and keeps the shirt label. The shirt class stays as it was.
        PricedItem plain = new PlainShirt();
        PricedItem gift = new WrapFee(plain);
        System.out.println(plain.label() + " " + plain.price());
        System.out.println(gift.label() + " " + gift.price());
    }
}
```

**Expected output**

```output
shirt 800
shirt+wrap 840
```

250 divided by 100 is 2. 99 divided by 100 is 0. Those are the adapter lines. The shirt reports 800. The decorator asks the shirt for 800 and adds 40, so 840, and the label gains +wrap. You can wrap again in a later design. This file wraps once.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Adapter: 250 to 2, 99 to 0. Decorator: 800, then 800 plus 40 equals 840. The shirt object is still the thing inside the wrap. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Editing the old till so it speaks rupees and breaking every old caller.
- Subclassing Shirt to add a wrap. A second wrap would need another subclass.
- Rounding 99 paise up to 1 rupee when the code uses integer division.
- Losing the inner price and replacing it. The wrap adds. It does not forget 800.

## Summary

- An adapter converts paise to rupees. 250 becomes 2. 99 becomes 0.
- Integer division drops the remainder. 99 paise is not 1 rupee here.
- A decorator wraps the shirt and adds 40.
- shirt 800 stays the inner price. shirt+wrap 840 is the outside price.
- The wrap is not a subclass of shirt.

## Practice

1. What is 250 paise in this adapter?

:::answer
2 rupees. 250 divided by 100, remainder dropped.
:::

2. What is 99 paise?

:::answer
0 rupees. 99 is less than 100, so integer division is 0.
:::

3. What is 800 plus the wrap?

:::answer
840. The label is shirt+wrap.
:::

## Interview Q&A

:::qa
What problem does the adapter solve?
---
An old interface in paise and a new caller that wants rupees. The adapter is the only class that divides by 100.
:::

:::qa
Why is 99 zero?
---
The method uses integer division. There is no rounding step in this file. The printed line is the rule on one input.
:::

:::qa
How is a decorator different from a subclass?
---
The wrap holds a shirt. You can wrap a wrapped shirt without a new class for each combination.
:::

:::qa
What does the wrap add?
---
40 in this lesson, and the suffix +wrap on the label. The inner shirt still reports 800. The printed line is the rule on one input.
:::

:::qa
When is an adapter the wrong tool?
---
When you own both sides and can change the till. Do not add a class to avoid a change you are allowed to make.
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
