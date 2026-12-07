---
title: "SOLID"
slug: solid
section: lld
description: "The amount check is not the receipt. Checkout depends on PayPort, and the lane is passed in."
tags: ["solid","interface","single-responsibility"]
code: java
---

## Why it matters

A checkout class that validates, prints, and also knows every payment vendor will change every week for a different reason. SOLID is five ways to stop that. You do not need a poster. You need to see one split and one interface in a program that prints.

## Definition

S is one reason to change. AmountGate decides reject or ok. ReceiptLine formats a line. They do not share a class. O means you add a new lane by a new class, not by editing a switch inside the desk. L means a subclass must not surprise the caller of the parent method. I means a small interface. PayPort has pay, not a kitchen of unused methods. D means the desk depends on PayPort, and main passes CardLane or WalletLane. The desk does not say new CardLane.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

Amount 0 is reject. Amount 100 is ok, and the receipt line is a different class.

```java ReceiptSplit.java run
class AmountGate {
    String check(int amount) {
        if (amount <= 0) {
            return "reject";
        }
        return "ok";
    }
}

class ReceiptLine {
    String line(String name, int amount) {
        return name + " " + amount;
    }
}

public class ReceiptSplit {
    public static void main(String[] args) {
        // One class checks the amount. Another class prints the receipt line.
        AmountGate gate = new AmountGate();
        ReceiptLine receipt = new ReceiptLine();
        System.out.println(gate.check(0));
        System.out.println(gate.check(100) + " " + receipt.line("order-12", 100));
    }
}
```

**Expected output**

```output
reject
ok order-12 100
```

The desk calls PayPort. A card lane and a wallet lane both answer charge(100).

```java CheckoutPort.java run
interface PayPort {
    String pay(int amount);
}

class CardLane implements PayPort {
    public String pay(int amount) {
        return "card " + amount;
    }
}

class WalletLane implements PayPort {
    public String pay(int amount) {
        return "wallet " + amount;
    }
}

class CheckoutDesk {
    private final PayPort port;

    CheckoutDesk(PayPort port) {
        this.port = port;
    }

    String charge(int amount) {
        return port.pay(amount);
    }
}

public class CheckoutPort {
    public static void main(String[] args) {
        // The desk depends on PayPort. The concrete lane is passed in.
        System.out.println(new CheckoutDesk(new CardLane()).charge(100));
        System.out.println(new CheckoutDesk(new WalletLane()).charge(100));
    }
}
```

**Expected output**

```output
card 100
wallet 100
```

check(0) prints reject. check(100) prints ok, then the receipt class prints the name and the amount, so the full line is ok order-12 100. The second file builds two desks. One is given a card lane and prints card 100. One is given a wallet lane and prints wallet 100. CheckoutDesk.charge only calls port.pay. Swap the object in main and the desk source stays still.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Zero is reject. One hundred passes the gate and the receipt adds the label, so you see ok order-12 100. Then card 100. Then wallet 100. The desk class is the same object shape both times. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Putting the receipt text inside the amount check.
- Teaching the desk the words card and wallet. Those words belong on the lanes.
- A giant interface with methods only one lane uses.
- A subclass that throws on a method the parent promised to answer.

## Summary

- AmountGate checks. ReceiptLine formats. Two reasons, two classes.
- Zero prints reject. One hundred prints ok order-12 100.
- CheckoutDesk depends on PayPort. Main passes the lane.
- Card prints card 100. Wallet prints wallet 100. The desk did not change.
- A new lane is a new class, not a new branch inside the desk.

## Practice

1. What does check(0) print?

:::answer
reject. The receipt class is not asked.
:::

2. What do the two desks print?

:::answer
card 100 and wallet 100.
:::

3. Who constructs the lane?

:::answer
main. The desk only stores the PayPort it was given.
:::

## Interview Q&A

:::qa
What is the single responsibility in the first file?
---
The gate decides. The receipt formats. A change to the words on the receipt does not edit the gate.
:::

:::qa
What is dependency inversion here?
---
The desk names the interface. The concrete card or wallet is injected. High-level checkout does not depend on a vendor class.
:::

:::qa
What would break Liskov?
---
A lane whose pay throws for a normal amount, while PayPort promised a string. Callers of the desk would have to know the lane.
:::

:::qa
Why is PayPort one method?
---
The desk only needs pay. Extra methods force every lane to pretend it can do work it does not do.
:::

:::qa
How do you add a voucher lane?
---
A new class that implements pay. Main passes it. CheckoutDesk stays as it is. The printed line is the rule on one input.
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
