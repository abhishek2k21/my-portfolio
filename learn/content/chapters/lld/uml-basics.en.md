---
title: "Class box and multiplicity"
slug: uml-basics
section: lld
description: "A Cart box names a field and a method. Asha's order link holds two ids."
tags: ["uml","association","multiplicity"]
code: java
---

## Why it matters

A class diagram is a sentence you can point at. The top of the box is the noun. The middle is the data. The bottom is the verb. An arrow between boxes is not decoration. It says one object knows another, and the numbers at the ends say how many.

## Definition

ClassCard prints class Cart, field itemCount, method addItem. That is one box: name, field, method. An association is a field that points at another object, not a number. OrderLink keeps a list of ids for one customer. Multiplicity 1 on the customer side means this link belongs to one Asha. Multiplicity 1..* on the order side means she can hold many ids. The program stores two, so the print is Asha orders 2 ids 12,13. Zero orders would still be one customer. The 1..* allows many. It does not require two.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

The card prints the class name, one field, and one method. That is the box, in text.

```java ClassCard.java run
public class ClassCard {
    static void box(String name, String field, String method) {
        System.out.println("class " + name);
        System.out.println("field " + field);
        System.out.println("method " + method);
    }

    public static void main(String[] args) {
        // A class box in words: name, one field, one method.
        box("Cart", "itemCount", "addItem");
    }
}
```

**Expected output**

```output
class Cart
field itemCount
method addItem
```

Asha is one customer. The link stores two order ids, 12 and 13.

```java OrderLink.java run
class ShopTicket {
    final int id;

    ShopTicket(int id) {
        this.id = id;
    }
}

class Shopper {
    final String name;
    private final java.util.List<ShopTicket> tickets = new java.util.ArrayList<>();

    Shopper(String name) {
        this.name = name;
    }

    void add(ShopTicket ticket) {
        tickets.add(ticket);
    }

    String summary() {
        StringBuilder text = new StringBuilder();
        text.append(name).append(" orders ").append(tickets.size()).append(" ids ");
        for (int i = 0; i < tickets.size(); i++) {
            if (i > 0) {
                text.append(",");
            }
            text.append(tickets.get(i).id);
        }
        return text.toString();
    }
}

public class OrderLink {
    public static void main(String[] args) {
        // Association: one shopper links to many tickets. Multiplicity 1 to many.
        Shopper shopper = new Shopper("Asha");
        shopper.add(new ShopTicket(12));
        shopper.add(new ShopTicket(13));
        System.out.println(shopper.summary());
    }
}
```

**Expected output**

```output
Asha orders 2 ids 12,13
```

Read the box top to bottom before you draw an arrow. Cart is the class. itemCount is what it remembers. addItem is what it can do. Then the link: one customer name, a list that grows by add. Two adds produce size 2 and the ids 12 and 13. If the diagram said 1 on the order end, the second add would be a lie. The code allows many, so the diagram must say 1..*.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Line one is the class name Cart. Line two is the field itemCount. Line three is the method addItem. Then Asha adds 12 and 13. The count is 2. The print names both ids. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Drawing a box with only a name and calling it a design.
- Using a number field when you mean a link to another object.
- Writing * when the rule is exactly one, or 1 when the list can grow.
- Forgetting that 1..* allows one as well as many.

## Summary

- A class box is a name, the fields, and the methods.
- The sample box is Cart, itemCount, addItem.
- An association is a reference, not a copied integer.
- Asha holds two order ids. The print is Asha orders 2 ids 12,13.
- Multiplicity 1 to 1..* matches one customer and many orders.

## Practice

1. What three lines does the class card print?

:::answer
class Cart, field itemCount, and method addItem.
:::

2. How many orders does Asha have?

:::answer
2. The ids are 12 and 13.
:::

3. What does 1..* allow that a plain 1 does not?

:::answer
More than one order on the same customer. A plain 1 would make the second id illegal.
:::

## Interview Q&A

:::qa
What are the three parts of a class box?
---
The name, the fields, and the methods. Cart, itemCount, addItem is the whole sample. The printed line is the rule on one input.
:::

:::qa
What is an association?
---
A field whose type is another class, or a collection of that class. Asha's list of order ids is the association in the second program.
:::

:::qa
What is multiplicity?
---
How many objects sit at that end of the link. 1 is one customer. 1..* is one or more orders.
:::

:::qa
Why print the ids?
---
So the link is visible. A diagram that says 1..* and a list that stays empty do not prove the same fact.
:::

:::qa
What does the diagram not show?
---
The algorithm inside addItem. The box names the method. The code is the deep dive. The printed line is the rule on one input.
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
