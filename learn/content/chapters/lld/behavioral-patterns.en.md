---
title: "Strategy and observer"
slug: behavioral-patterns
section: lld
description: "One trip, two fare plans. One drop notifies an inbox and a banner."
tags: ["strategy","observer","behavioral"]
code: java
---

## Why it matters

A fare if-ladder inside the trip changes every time a new vehicle appears. A strategy object is the plan, swapped without editing the trip. An observer is the other shape: one drop, many listeners, and the drop does not know it is talking to a banner.

## Definition

FareStrategy holds a plan. The bike plan prints bike 30. The auto plan prints auto 52. The trip class calls the plan. ShowAlert keeps a list of listeners. publish sends one id. Each listener prints its own label and the same id, so you see inbox Show-12 and banner Show-12. Adding a third listener is a list add, not an edit of publish's body.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

The trip asks a plan. A bike plan returns 30. An auto plan returns 52.

```java FareStrategy.java run
interface FarePlan {
    int cost(int km);
}

class BikePlan implements FarePlan {
    public int cost(int km) {
        return 10 + 5 * km;
    }
}

class AutoPlan implements FarePlan {
    public int cost(int km) {
        return 20 + 8 * km;
    }
}

class TripQuote {
    private FarePlan plan;

    TripQuote(FarePlan plan) {
        this.plan = plan;
    }

    void setPlan(FarePlan plan) {
        this.plan = plan;
    }

    int quote(int km) {
        return plan.cost(km);
    }
}

public class FareStrategy {
    public static void main(String[] args) {
        // Strategy swaps the fare plan for the same 4 km trip.
        TripQuote trip = new TripQuote(new BikePlan());
        System.out.println("bike " + trip.quote(4));
        trip.setPlan(new AutoPlan());
        System.out.println("auto " + trip.quote(4));
    }
}
```

**Expected output**

```output
bike 30
auto 52
```

One show id is published. The inbox and the banner both print Show-12.

```java ShowAlert.java run
interface FanNote {
    void onDrop(String show);
}

class InboxNote implements FanNote {
    public void onDrop(String show) {
        System.out.println("inbox " + show);
    }
}

class BannerNote implements FanNote {
    public void onDrop(String show) {
        System.out.println("banner " + show);
    }
}

class ShowCatalog {
    private final java.util.List<FanNote> fans = new java.util.ArrayList<>();

    void subscribe(FanNote fan) {
        fans.add(fan);
    }

    void drop(String show) {
        for (FanNote fan : fans) {
            fan.onDrop(show);
        }
    }
}

public class ShowAlert {
    public static void main(String[] args) {
        // Observer: one drop notifies every subscriber, in subscribe order.
        ShowCatalog catalog = new ShowCatalog();
        catalog.subscribe(new InboxNote());
        catalog.subscribe(new BannerNote());
        catalog.drop("Show-12");
    }
}
```

**Expected output**

```output
inbox Show-12
banner Show-12
```

Same trip distance, two plans, two lines: bike 30 and auto 52. Then one publish of Show-12. The inbox listener runs, then the banner listener. Both saw the id. Neither listener called the other.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Bike plan: 30. Auto plan: 52. Publish Show-12 to two listeners. First line inbox Show-12. Second line banner Show-12. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Switching on vehicle type inside the trip.
- Having the show call inbox and banner by concrete class.
- Expecting the listeners to run in a magic order you did not add them in.
- Putting the fare numbers in the trip and the plan.

## Summary

- A strategy is a swappable plan. Bike is 30. Auto is 52.
- The trip does not contain the fare numbers.
- An observer list receives one publish.
- inbox Show-12 and banner Show-12 are two listeners, one id.
- A new listener is added to the list. publish stays the same.

## Practice

1. What are the two fare lines?

:::answer
bike 30 and auto 52.
:::

2. What do both listeners print?

:::answer
The same id, Show-12, with their own label in front.
:::

3. Where do you add a third listener?

:::answer
To the list. You do not edit the publish method to name the new class.
:::

## Interview Q&A

:::qa
How is strategy different from a subclass of the trip?
---
You swap the plan without a new trip class for every vehicle. The trip stays one class. The printed line is the rule on one input.
:::

:::qa
What does publish know?
---
That it has a list of listeners. It does not know the words inbox or banner. The printed line is the rule on one input.
:::

:::qa
Why did both lines contain Show-12?
---
One event, two listeners. The id is the event. The label is the listener. The printed line is the rule on one input.
:::

:::qa
What is the order of the lines?
---
The order the listeners were added. It is not a sorted order. The printed line is the rule on one input.
:::

:::qa
When is observer too much?
---
When there is exactly one listener forever. A direct call is clearer. The sample has two, so the list earns its place.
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
