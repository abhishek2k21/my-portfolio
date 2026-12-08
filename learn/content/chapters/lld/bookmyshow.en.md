---
title: "Book one seat"
slug: bookmyshow
section: lld
description: "A1 is booked for Neha. The second try is taken. A2 stays free. B9 does not exist."
tags: ["booking","seat","hall"]
code: java
---

## Why it matters

A booking system is a parking spot with a person's name. The invariant is the same shape: a seat is free or it holds one booking. The extra rule is that a code which was never a seat is not a taken seat. It is absent.

## Definition

MovieSeat stores a code and a boolean. The first book sets the flag and names the user. The second book sees the flag and returns taken. SmallHall stores a map of codes to holders. A1 and A2 start free. book checks the key, then the value. B9 is no seat. A2 stays free when A1 is taken by Neha. The hall owns the map. The seat, in the first file, owns the flag. Do not keep both a boolean and a name that can disagree.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

Neha books A1. Ravi's try on A1 is taken.

```java BookSeat.java run
class MovieSeat {
    final String code;
    boolean booked;

    MovieSeat(String code) {
        this.code = code;
    }

    String book(String user) {
        if (booked) {
            return code + " taken";
        }
        booked = true;
        return code + " booked for " + user;
    }
}

public class BookSeat {
    public static void main(String[] args) {
        // Book seat A1 for Neha. A second book on A1 is refused.
        MovieSeat seat = new MovieSeat("A1");
        System.out.println(seat.book("Neha"));
        System.out.println(seat.book("Ravi"));
    }
}
```

**Expected output**

```output
A1 booked for Neha
A1 taken
```

The hall has A1 and A2. B9 is not a seat.

```java OneSeat.java run
class SmallHall {
    private final java.util.Map<String, String> seats = new java.util.LinkedHashMap<>();

    SmallHall() {
        seats.put("A1", "free");
        seats.put("A2", "free");
    }

    String book(String code, String user) {
        if (!seats.containsKey(code)) {
            return "no seat " + code;
        }
        if (!"free".equals(seats.get(code))) {
            return code + " taken";
        }
        seats.put(code, user);
        return code + " " + user;
    }

    String row() {
        return "A1=" + seats.get("A1") + " A2=" + seats.get("A2");
    }
}

public class OneSeat {
    public static void main(String[] args) {
        // One seat is booked. The neighbour stays free. An unknown code is refused.
        SmallHall hall = new SmallHall();
        System.out.println(hall.book("A1", "Neha"));
        System.out.println(hall.row());
        System.out.println(hall.book("B9", "Ravi"));
    }
}
```

**Expected output**

```output
A1 Neha
A1=Neha A2=free
no seat B9
```

Neha gets A1 booked for Neha. Ravi gets A1 taken. In the hall, A1 Neha, then the row A1=Neha A2=free, then no seat B9. The neighbour did not flip. The unknown code did not create a seat.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Flag false, book Neha, flag true, second book taken. Map A1 and A2 free. Book A1 for Neha. Row shows A2 still free. Book B9, key missing, no seat. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Creating B9 because someone asked for it.
- Marking A2 booked because A1 was booked.
- Returning taken for a seat that does not exist.
- Keeping a booked flag that says true while the name is still free.

## Summary

- A seat is free or booked for one person.
- Neha books A1. Ravi hears A1 taken.
- The hall row is A1=Neha A2=free.
- B9 prints no seat. It is not created.
- Check the key before you check whether it is free.

## Practice

1. What is Ravi's line?

:::answer
A1 taken.
:::

2. What does the row print after Neha books A1?

:::answer
A1=Neha A2=free.
:::

3. What is B9?

:::answer
no seat B9. The map never had that key.
:::

## Interview Q&A

:::qa
Why is taken different from no seat?
---
Taken means the seat exists and is held. no seat means the code is not in this hall. A client retries taken. A client stops on no seat.
:::

:::qa
Who owns the map?
---
The hall. A seat object in the first file owns one flag. Do not split one booking across both without a single writer.
:::

:::qa
What stays free?
---
A2. Booking is per code. The printed line is the rule on one input. The printed line is the rule on one input.
:::

:::qa
What would a race need?
---
Two threads in book. This file is one thread, so the flag is enough to show the rule. A real hall would use one update that only succeeds when the seat is free.
:::

:::qa
What is out of scope?
---
Payments and many screens. The invariant is one seat. The printed line is the rule on one input.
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
