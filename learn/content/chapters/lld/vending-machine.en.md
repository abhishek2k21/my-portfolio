---
title: "Vending machine"
slug: vending-machine
section: lld
description: "Price 20, insert 50, refund 30. Cancel returns the coins, and a second cancel returns 0."
tags: ["vending","refund","state"]
code: java
---

## Why it matters

A vending machine is a small state machine you can hold in one field: how many coins are in the box. Vend and cancel are the only ways that field returns to zero, and they do different jobs. If both paths can forget to clear the coins, the next customer buys with the previous customer's money.

## Definition

CoinMachine stores a price and a coin total. insert adds and reports the total. vend refuses when the total is below the price and leaves the coins in the box. When the total is enough, vend computes refund as coins minus price, sets coins to 0, and returns the refund. CancelTill has no price. cancel returns whatever is in the box and sets it to 0. A second cancel returns 0 because the field is already empty. The two classes are two states of the same idea: give the coins back, either after a sale or instead of a sale.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

Cola costs 20. Insert 50. The machine vends and refunds 30.

```java VendRefund.java run
class CoinMachine {
    private final int price;
    private int coins;

    CoinMachine(int price) {
        this.price = price;
    }

    String insert(int amount) {
        coins += amount;
        return "inserted " + coins;
    }

    String vend() {
        if (coins < price) {
            return "need " + (price - coins);
        }
        int refund = coins - price;
        coins = 0;
        return "item refund " + refund;
    }
}

public class VendRefund {
    public static void main(String[] args) {
        // Cola costs 20. Insert 50. The machine gives the item and refunds 30.
        CoinMachine machine = new CoinMachine(20);
        System.out.println(machine.insert(50));
        System.out.println(machine.vend());
    }
}
```

**Expected output**

```output
inserted 50
item refund 30
```

Insert 15 and cancel. The refund is 15. Cancel again and the refund is 0.

```java CancelRefund.java run
class CancelTill {
    private int coins;

    String insert(int amount) {
        coins += amount;
        return "coin " + coins;
    }

    String cancel() {
        int back = coins;
        coins = 0;
        return "refund " + back;
    }
}

public class CancelRefund {
    public static void main(String[] args) {
        // The item is out, so cancel returns the full 15. A second cancel returns 0.
        CancelTill till = new CancelTill();
        System.out.println(till.insert(15));
        System.out.println(till.cancel());
        System.out.println(till.cancel());
    }
}
```

**Expected output**

```output
coin 15
refund 15
refund 0
```

Insert 50 into a machine priced at 20. The line is inserted 50. vend sees 50 is at least 20, refunds 30, and the box is 0. If you vend again you would hear need 20, because nothing remains. The cancel file inserts 15, refunds 15, and the next cancel refunds 0. The coins were taken out on the first cancel.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

50 inserted. 50 minus 20 is 30. Box cleared. Cancel: 15 in, 15 out, 0 on the next cancel. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Vending without clearing the coin field.
- Refunding the price instead of coins minus price.
- Cancel returning the coins and leaving them in the box.
- Treating a short insert as a vend. The file would print need, not item.

## Summary

- The coin field is the state. Vend and cancel are the exits.
- Price 20 and insert 50 print inserted 50, then item refund 30.
- The refund is 50 minus 20, and the box returns to 0.
- Cancel of 15 prints refund 15. The next cancel prints refund 0.
- A short insert does not vend. The coins stay until cancel or a later coin.

## Practice

1. What is the refund when the price is 20 and the insert is 50?

:::answer
30. The line is item refund 30.
:::

2. What does the second cancel print?

:::answer
refund 0. The first cancel already emptied the box.
:::

3. What happens if you vend with fewer coins than the price?

:::answer
The method returns need and the difference. It does not clear the box. This file shows the enough-coins path.
:::

## Interview Q&A

:::qa
What does a private balance protect?
---
The pay rule. The wallet goes from 100 to 60 and then blocks. A public field could skip pay.
:::

:::qa
What do the bike and the cab share?
---
The fare method. The bike returns 30. The cab returns 88. The caller holds a Ride. The printed line is the rule on one input.
:::

:::qa
Which class checks an amount, and which prints a line?
---
AmountGate checks. ReceiptLine prints. Zero is reject. One hundred becomes ok order-12 100.
:::

:::qa
What does the checkout desk depend on?
---
PayPort. Main passes a card lane or a wallet lane. The desk prints card 100 or wallet 100 without naming the vendor inside charge.
:::

:::qa
What are the three parts of the Cart box?
---
The name Cart, the field itemCount, and the method addItem. Asha's link then holds two ids, 12 and 13.
:::

:::qa
What does the meal desk do with soup?
---
It refuses it. veg is veg thali. egg is egg thali. soup is refused soup. The printed line is the rule on one input.
:::

:::qa
What is 250 paise, and what is 99?
---
2 rupees, and 0 rupees. Integer division by 100 drops the remainder. The wrap then turns shirt 800 into shirt+wrap 840.
:::

:::qa
What do the two fare plans print?
---
bike 30 and auto 52. One publish of Show-12 reaches an inbox and a banner. The printed line is the rule on one input.
:::

:::qa
Which words survive the sentence cut?
---
customer, order, and dish are classes. place is a method. quickly is skipped. The ticket is order 12, idli, 40.
:::

:::qa
What is the parking invariant?
---
One plate or none. A1 parks KA01AB1234 and refuses the next car. A wrong leave is missing. The right leave frees the bay.
:::

:::qa
How is a missing seat different from a taken seat?
---
B9 is no seat. A1 booked for Neha is taken on the second try. A2 stays free. The printed line is the rule on one input.
:::

:::qa
What does press 9 do?
---
It prints reject 9 and does not move the floor. Press 3 goes from 0 to 3. Direction is up, down, or stay.
:::

:::qa
What is left over when 100 is split by 3?
---
share 33 remainder 1. 300 split by 3 is share 100 with remainder 0. A paid, so B and C owe A.
:::

:::qa
Why does put 3 evict 2?
---
get 1 made key 1 recent. Capacity is 2, so the older key is 2. A miss such as get 9 does not insert.
:::

:::qa
Where does square 14 send the token?
---
To 7. Square 3 sends it to 11. A roll from 18 by 5 stays at 18 because 23 is past 20. The printed line is the rule on one input.
:::

:::qa
What must vend and cancel both do to the coin field?
---
Set it to 0 after they return the money. Price 20 and insert 50 refund 30. Cancel of 15 refunds 15, and the next cancel refunds 0.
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
