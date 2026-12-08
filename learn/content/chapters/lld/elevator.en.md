---
title: "One lift"
slug: elevator
section: lld
description: "Press 3 moves from 0 to 3. Press 9 is rejected. Direction is up, down, or stay."
tags: ["elevator","shaft","direction"]
code: java
---

## Why it matters

An elevator interview grows into a scheduler too fast. One shaft has a floor, a legal range, and a direction. If press can set the floor to 9 when the building ends at 5, the later scheduler is scheduling a lie.

## Definition

ShaftLift.floor starts at 0. press rejects a target below 0 or above 5 and does not move. A legal target stores the old floor, assigns the new one, and prints from and to. CallLift adds a word: up when the target is higher, down when it is lower, stay when it is equal. The range check still happens first. Direction is derived, not stored as a second field that can disagree with the floors.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

The shaft serves 0 through 5. Floor 3 is accepted. Floor 9 is not.

```java PressFloor.java run
class ShaftLift {
    int floor;

    String press(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        int from = floor;
        floor = target;
        return "from " + from + " to " + floor;
    }
}

public class PressFloor {
    public static void main(String[] args) {
        // Press floor 3 from the ground. Floor 9 is outside this shaft.
        ShaftLift lift = new ShaftLift();
        System.out.println(lift.press(3));
        System.out.println(lift.press(9));
    }
}
```

**Expected output**

```output
from 0 to 3
reject 9
```

Up from 0 to 4, down from 4 to 1, stay when the call is the current floor.

```java LiftCall.java run
class CallLift {
    int floor;

    String call(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        String dir = target > floor ? "up" : target < floor ? "down" : "stay";
        int from = floor;
        floor = target;
        return dir + " " + from + " " + floor;
    }
}

public class LiftCall {
    public static void main(String[] args) {
        // Up to 4, then down to 1. The same floor is a stay.
        CallLift lift = new CallLift();
        System.out.println(lift.call(4));
        System.out.println(lift.call(1));
        System.out.println(lift.call(1));
    }
}
```

**Expected output**

```output
up 0 4
down 4 1
stay 1 1
```

press(3) prints from 0 to 3. press(9) prints reject 9 and the floor stays 3, because the assignment is inside the legal branch. call(4) is up 0 4. call(1) is down 4 1. call(1) again is stay 1 1.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Start 0. Accept 3. Reject 9. Then direction: 0 to 4 is up, 4 to 1 is down, 1 to 1 is stay. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Moving to 9 and then noticing the building is shorter.
- Storing direction as a field that you forget to update.
- Treating stay as an error.
- Designing two lifts before one shaft can reject 9.

## Summary

- One shaft, floors 0 through 5, start at 0.
- press(3) prints from 0 to 3. press(9) prints reject 9.
- A rejected press does not change the floor.
- Direction is up, down, or stay from the two floors.
- stay 1 1 is a legal call, not a failure.

## Practice

1. What does press(9) print, and where is the lift?

:::answer
reject 9. The floor is still wherever the last legal press left it. In the file, that is 3.
:::

2. What are the three direction lines?

:::answer
up 0 4, down 4 1, and stay 1 1.
:::

3. Why is stay not reject?

:::answer
The target is inside 0 through 5. It happens to be the current floor.
:::

## Interview Q&A

:::qa
What is the invariant?
---
floor is always between 0 and 5 inclusive. press is the only writer, and it writes only after the check.
:::

:::qa
How is direction computed?
---
Compare the target with the current floor before you assign. Higher is up, lower is down, equal is stay.
:::

:::qa
What does reject not do?
---
It does not assign floor. The return happens before the write. The printed line is the rule on one input.
:::

:::qa
When do you add a second lift?
---
After one shaft can reject, move, and name a direction. A scheduler of two shafts is a new class that calls this one.
:::

:::qa
What is not in this file?
---
Doors, weight, and a queue of calls. Those are later methods on the same floor field. The printed line is the rule on one input.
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
