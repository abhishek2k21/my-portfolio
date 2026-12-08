---
title: "Class, object, and three ideas"
slug: oop-recap
section: lld
description: "A private wallet pays 40 and blocks a second pay. A bike and a cab quote different fares through one method."
tags: ["oop","encapsulation","polymorphism"]
code: java
---

## Why it matters

Low-level design starts here, not at a parking lot. If you cannot say what a class owns and what a caller is forbidden to touch, every later pattern is a sticker on a bag of public fields. The wallet hides its balance. The rides share a method name and disagree on the number.

## Definition

A class is the blueprint. An object is one wallet or one ride made from it. Encapsulation means the balance field is private and changes only through pay. The caller sees the printed result, not the field. Inheritance is the bike and the cab extending Ride so each can override fare. Polymorphism is the caller holding a Ride and getting 30 or 88 without asking which subclass it built. The method name is the contract. The body is the subclass.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

The wallet starts at 100. pay(40) leaves 60. A second pay(40) is blocked because 60 is not enough.

```java AccountBox.java run
class WalletBox {
    private int paise;

    WalletBox(int paise) {
        this.paise = paise;
    }

    String spend(int cost) {
        if (cost > paise) {
            return "blocked " + paise;
        }
        paise -= cost;
        return "paid " + paise;
    }
}

public class AccountBox {
    public static void main(String[] args) {
        // Private balance. Callers use spend, not the field.
        WalletBox wallet = new WalletBox(100);
        System.out.println(wallet.spend(40));
        System.out.println(wallet.spend(80));
    }
}
```

**Expected output**

```output
paid 60
blocked 60
```

Ride.fare() is one method. A bike returns 30. A cab returns 88.

```java RideFare.java run
interface RideKind {
    int fare(int km);
}

class BikeRide implements RideKind {
    public int fare(int km) {
        return 10 + 5 * km;
    }
}

class CabRide implements RideKind {
    public int fare(int km) {
        return 40 + 12 * km;
    }
}

public class RideFare {
    public static void main(String[] args) {
        // One RideKind reference, two classes, both quoted for 4 km.
        RideKind bike = new BikeRide();
        RideKind cab = new CabRide();
        System.out.println("bike " + bike.fare(4));
        System.out.println("cab " + cab.fare(4));
    }
}
```

**Expected output**

```output
bike 30
cab 88
```

AccountBox starts at 100. The first pay subtracts 40 and prints paid 60. The second pay sees 60, which is less than 40, so it prints blocked 60 and leaves the field alone. RideFare builds a bike and a cab. Both are asked for fare. The bike answers 30. The cab answers 88. One loop or one variable of type Ride can hold either object. The print changes because the object changed, not because the caller wrote an if.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Balance 100, pay 40, balance 60, print paid 60. Pay 40 again, 60 is too small, print blocked 60. Then a bike fare is 30. A cab fare is 88. The second line of the wallet did not become 20. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Making balance public so any caller can set it to zero.
- Writing if (ride is bike) at every call site instead of overriding fare.
- Treating the class and the object as the same thing. The class is the blueprint. The wallet in main is one object.
- Expecting a blocked pay to still subtract. The field stays 60.

## Summary

- A class is the blueprint. An object is one wallet or one ride.
- The balance is private. pay is the only way it moves.
- The first pay prints paid 60. The second prints blocked 60.
- Bike and cab override fare. The caller asks Ride and gets 30 or 88.
- A blocked pay does not subtract.

## Practice

1. What are the two lines from the wallet?

:::answer
paid 60, then blocked 60. The second pay does not take the balance to 20.
:::

2. What are the two fares?

:::answer
bike 30 and cab 88. Same method name, two objects.
:::

3. Why is the balance private?

:::answer
So a caller cannot assign it. The rule lives in pay.
:::

## Interview Q&A

:::qa
What is the difference between a class and an object?
---
The class describes the wallet. The object is the one wallet whose balance moved from 100 to 60.
:::

:::qa
What does encapsulation protect?
---
The invariant. Here, pay refuses a charge the balance cannot cover, and no other class can poke the field.
:::

:::qa
What is polymorphism in the fare program?
---
The caller uses the Ride type. The bike object returns 30. The cab object returns 88. The caller did not branch.
:::

:::qa
What would a public balance break?
---
Any code could set 60 back to 100 or to a negative number and skip pay. The printed line is the rule on one input.
:::

:::qa
When is inheritance the wrong tool?
---
When the two types do not share a real contract. A fare method that both rides can answer is a real contract. A random shared helper is not.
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
