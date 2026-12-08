---
title: "Parking lot"
slug: parking-lot
section: lld
description: "Spot A1 takes one plate and refuses the next. The right plate frees the bay."
tags: ["parking","spot","invariant"]
code: java
---

## Why it matters

A parking lot is the smallest design with an invariant you can say in one breath: a spot is empty or it holds one plate. Everything else, floors and gates, hangs off that sentence. If two cars can occupy A1, the rest of the diagram is fiction.

## Definition

ParkSpot stores a code and a plate. park writes the plate only when the field is null. Otherwise it returns full and the code. LeaveBay adds leave. leave clears the plate only when the argument equals the stored plate. A wrong plate returns missing and the car stays. After a real leave, the next park succeeds. The lot, when you grow it, is a map from code to spot. The rule does not move up to the lot. The spot still owns the plate.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

A1 parks KA01AB1234. The next plate on A1 is full.

```java ParkCar.java run
class ParkSpot {
    final String code;
    String car;

    ParkSpot(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full " + code;
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }
}

public class ParkCar {
    public static void main(String[] args) {
        // Park one car in spot A1. A second car on the same spot is refused.
        ParkSpot spot = new ParkSpot("A1");
        System.out.println(spot.park("KA01AB1234"));
        System.out.println(spot.park("KA02CD5678"));
    }
}
```

**Expected output**

```output
parked KA01AB1234 at A1
full A1
```

A wrong plate is missing. The right plate leaves. The next car parks.

```java LeaveSpot.java run
class LeaveBay {
    final String code;
    String car;

    LeaveBay(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "busy";
        }
        car = plate;
        return "parked " + plate;
    }

    String leave(String plate) {
        if (car == null || !car.equals(plate)) {
            return "missing";
        }
        car = null;
        return "left " + plate;
    }
}

public class LeaveSpot {
    public static void main(String[] args) {
        // Leave frees the bay so the next car can park. A wrong plate does not.
        LeaveBay bay = new LeaveBay("B2");
        System.out.println(bay.park("MH12XY1001"));
        System.out.println(bay.leave("MH99ZZ0000"));
        System.out.println(bay.leave("MH12XY1001"));
        System.out.println(bay.park("MH12XY1002"));
    }
}
```

**Expected output**

```output
parked MH12XY1001
missing
left MH12XY1001
parked MH12XY1002
```

First car parks at A1 and the line is parked KA01AB1234 at A1. Second car gets full A1. On the bay, MH12XY1001 parks. A different plate hears missing. The matching plate hears left MH12XY1001. MH12XY1002 then parks. The field was nulled, so the spot could accept again.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

A1 empty, park KA01AB1234, A1 full, second park refused. Bay parks MH12XY1001, wrong leave is missing, right leave clears it, next park is MH12XY1002. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Letting the lot overwrite a spot that already has a plate.
- Freeing a spot when the leaving plate does not match.
- Storing the car only on the lot and leaving the spot unaware.
- Using the spot code as the plate.

## Summary

- A spot holds one plate or none.
- The first park prints parked KA01AB1234 at A1. The second prints full A1.
- A wrong plate prints missing and the car stays.
- The matching plate prints left, and the next car can park.
- The spot owns the rule. The lot is a map of spots.

## Practice

1. What does the second park on A1 print?

:::answer
full A1. The first plate is still there.
:::

2. What does a wrong leave print?

:::answer
missing. The stored plate is unchanged.
:::

3. What has to be true before MH12XY1002 parks?

:::answer
The previous plate left, so the field is null.
:::

## Interview Q&A

:::qa
Where does the one-car rule live?
---
On the spot, in the null check. A lot method that ignores the spot can break it. The printed line is the rule on one input.
:::

:::qa
Why match the plate on leave?
---
Otherwise anyone can clear A1. missing is the refusal. The printed line is the rule on one input.
:::

:::qa
What is the lot once there are many spots?
---
A map from code to spot. Find the spot, then call park or leave on it. The printed line is the rule on one input.
:::

:::qa
What did full A1 not do?
---
It did not replace KA01AB1234. The assignment is skipped. The printed line is the rule on one input.
:::

:::qa
What is the next class after one spot?
---
A floor or a lot that finds a free spot. Do not put that search inside ParkSpot. The printed line is the rule on one input.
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
