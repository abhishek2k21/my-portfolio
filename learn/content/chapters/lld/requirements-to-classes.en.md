---
title: "From a requirement to classes"
slug: requirements-to-classes
section: lld
description: "Customer, order, and dish are nouns. Place is a verb. The first ticket is idli at 40."
tags: ["requirements","classes","nouns"]
code: java
---

## Why it matters

A requirement is a sentence. A design is the nouns you promote to classes and the verbs you promote to methods. Adverbs such as quickly are not classes. If you skip this cut, you invent a Manager class and the sentence is still unbuilt.

## Definition

NounPick walks the words. customer, order, and dish become classes. place becomes a method. quickly is skipped. DeskOrder then builds that cut: a customer places an order whose dish is idli and whose price is 40. The printed ticket is the proof the nouns became fields. A class with no fields and no methods is a noun you have not finished.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

The sentence is scanned for nouns and verbs. Quickly is skipped. Place stays a method.

```java NounPick.java run
public class NounPick {
    static String kind(String word) {
        if (word.equals("customer") || word.equals("restaurant") || word.equals("dish") || word.equals("order")) {
            return "class";
        }
        if (word.equals("place") || word.equals("add") || word.equals("cancel")) {
            return "method";
        }
        return "skip";
    }

    public static void main(String[] args) {
        // Nouns become class candidates. Verbs become method candidates. Adverbs are skipped.
        String[] words = {"customer", "place", "quickly", "order"};
        for (String word : words) {
            System.out.println(word + " " + kind(word));
        }
    }
}
```

**Expected output**

```output
customer class
place method
quickly skip
order class
```

The desk places one order. The line is order 12, dish idli, price 40.

```java DeskOrder.java run
class PlateItem {
    final String name;
    final int price;

    PlateItem(String name, int price) {
        this.name = name;
        this.price = price;
    }
}

class FoodTicket {
    final int id;
    final PlateItem plate;

    FoodTicket(int id, PlateItem plate) {
        this.id = id;
        this.plate = plate;
    }

    String line() {
        return "order " + id + " " + plate.name + " " + plate.price;
    }
}

public class DeskOrder {
    public static void main(String[] args) {
        // One plate and one ticket. The price is a lesson number.
        PlateItem plate = new PlateItem("idli", 40);
        FoodTicket ticket = new FoodTicket(12, plate);
        System.out.println(ticket.line());
    }
}
```

**Expected output**

```output
order 12 idli 40
```

Read customer class, place method, quickly skip, order class. That is the first program. The second program places order 12 for idli at 40. The id is the order's identity. The dish and the price are fields, not a second class stuffed into the print by accident. If the sentence later says the kitchen accepts the order, accept is another method. It is not a new noun.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Keep the nouns customer, order, and dish. Keep the verb place as a method. Drop the adverb quickly because it is not data. The ticket from that cut is order 12 for the dish idli at price 40. The id is the identity of that one order. The dish name and the price are fields on it. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Making a class called Quickly.
- Making one class called System that places, cooks, and prints.
- Losing the price because it was a number, not a fancy noun.
- Starting with a database table before the sentence has nouns.

## Summary

- Nouns become classes. Verbs become methods. Adverbs are skipped.
- customer, order, and dish stay. quickly goes.
- place is a method, not a class.
- The first ticket is order 12, idli, 40.
- A class needs fields or methods. A bare name is not a design.

## Practice

1. Which word is skipped?

:::answer
quickly. It is not a noun and not a verb you can put on a class.
:::

2. What is the first ticket?

:::answer
order 12, dish idli, price 40.
:::

3. What is place?

:::answer
A method. The noun is order. The verb is place.
:::

## Interview Q&A

:::qa
How do you cut a sentence?
---
Underline nouns and verbs. Drop adverbs and adjectives unless they are real data, like a price.
:::

:::qa
Why is dish a class or a field?
---
In this lesson the ticket stores the dish name and the price on the order. If dishes later have their own menu rules, dish earns its own class. Say which version you are in.
:::

:::qa
What did NounPick print for quickly?
---
skip. That word does not become a type. The printed line is the rule on one input. The printed line is the rule on one input.
:::

:::qa
What is the id for?
---
Identity. Order 12 is one order. A second place would be another id. The printed line is the rule on one input.
:::

:::qa
What is the next class after this cut?
---
Only a noun the sentence still needs. Do not add a Manager because the list looks short. The printed line is the rule on one input.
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
