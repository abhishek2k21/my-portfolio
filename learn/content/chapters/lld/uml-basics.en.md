---
title: "Class boxes and multiplicity"
slug: uml-basics
section: lld
description: "A Cart box names the class, one field, and one method. Asha's link holds two ticket ids, 12 and 13."
tags: ["uml", "association", "multiplicity"]
code: java
template: concept
---

## Why it matters

A class diagram is the lines you can point at on a board. The top of the box is the class name, the middle is the field, the bottom is the method, and the line between two boxes is not decoration. That line says one object knows another, and the number on an end says how many. An interviewer asks about multiplicity because the wrong number makes a second `add` a lie. Where you'll see this in a real job: a design review holds the field and the link count, not only the name on the box.

## Definition

A class box is three lines: the class name, its field, and its method. The English term for this drawing is a class diagram. An association is the field that points at another object. The number on an end, the multiplicity, says how many objects that link may hold.

Tiny example: the box prints `Cart`, field `itemCount`, method `addItem`. The second program links Asha to tickets `12` and `13`. The print is `Asha orders 2 ids 12,13`.

## How it works

### Read the box from top to bottom

`ClassCard` has a method `box` that prints three lines. The first line is `class` and the name. The second is `field` and the field name. The third is `method` and the method name. The sample is `Cart`, `itemCount`, `addItem`. That is one class box in text. The top is the noun, the class. The middle is the data the object remembers. The bottom is the verb that can change the data.

A box with only a name is not a design. Saying `Cart` does not say what the object stores or which call changes it. `itemCount` says the count is a number. `addItem` says which method increases that count. If the method is missing, you cannot say who changes the count. If the field is missing, the method has nothing to write. In an interview, read the box in that order: name, field, method. If one of the three is gone, the box is still unfinished.

### An association is another object, not a number

In `OrderLink`, a `Shopper` has a `name` and a `List<ShopTicket>`. A `ShopTicket` has an `id`. The list is the association. It is not an `int count`. `add` puts a ticket on the list. `summary` joins the name, the size, and each id. Asha gets two `add` calls, id `12` and id `13`. The size is `2`. The ids are `12,13`, with a comma between them and no comma before the first id. The print is `Asha orders 2 ids 12,13`.

If you stored only `int orderCount`, the print could not produce the ids. The count could be `2` while the real tickets were `12` and `99`, or the count could be `1` while the list held two. Two fields that keep one fact can drift apart. The link is the list of objects. The size comes from the list. The id comes from the ticket. No separate counter is assigned.

`StringBuilder` is only here to join the line. It is not part of the diagram. The loop writes a comma when `i > 0`, so there is no comma before the first id. The order is the insertion order, because `ArrayList` keeps the order of `add`.

### Match the end number to the code

The customer end `1` means this list belongs to one shopper. In the program `name` is one string, and the list sits on that same object. The other end is the orders. The list starts empty, then `add` grows it. An empty list is `0`. After two adds it is `2`. The number that allows zero and also allows many is written `0..*` or `*`. `1..*` means at least one. This program does not reject an empty list, so the lower bound is `0`. After the sample the size is `2`, which sits inside `0..*`.

A `1` on the order end would be a lie. The second `add` breaks exactly-one. `1..*` allows two, and it does not allow zero. The sample shows two ids, and that does not mean the diagram should say "exactly 2". Two is the result of this run, not the bound of the rule. The bound is what `add` can do: start at zero, then as many adds as you make.

If the rule is that a shopper is invalid until at least one ticket exists, the diagram says `1..*` and the code needs a refusal on the empty list. This file does not make that refusal. Do not draw the diagram stricter than the code, and do not leave the code looser than the diagram. The number you write is the number `add` follows.

| | Number field | Association |
| --- | --- | --- |
| What it is | A count stored in an `int` | A list that holds other objects |
| Syntax | `int itemCount` | `List<ShopTicket> tickets` |
| When to use | You only need how many | You must print each id |
| Speed or memory | One integer | One object per ticket |
| Common pitfall | The count and the real tickets drift apart | Writing `1` on an end while the list grows |

Pick an association when you need the ids, because an `int` cannot hold id `12` and id `13`. Pick a number field when the question is only the count and no id is required.

## Example

What will the Cart box say in three lines? Guess the name, the field, and the method before the output.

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

The first line is the class name `Cart`. The second line is the field `itemCount`. The third line is the method `addItem`. The three lines together are one box. Only `class Cart` would leave both the data and the verb unknown.

Asha adds two tickets, `12` and `13`. What will the size and the ids look like? Guess the line before the output.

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

`name` is `Asha`. After two `add` calls, `size` is `2`. The loop writes `12`, then a comma, then `13`. There is no comma before the first id, because `i > 0` is false the first time. This list is the association. An `int` does not give these ids.

Try it yourself. Asha has only one `add`, id `12`. What does `summary` return?

:::answer
`Asha orders 1 ids 12`. The size is `1`. The loop runs once, `i` is `0`, so no comma is written. `1..*` allows this print. A diagram that says exactly `2` would call this run wrong, because the code also accepts one ticket.
:::

## Common mistakes

- Writing only the class name and calling that a finished box.
- Storing an `int` count instead of tickets, then being unable to print the ids.
- Writing `1` on the order end when a second `add` grows the list.
- Reading `1..*` as "however many the sample has, so two". `1..*` allows one, and it does not allow zero.
- Calling an empty list `1..*` when this code has no refusal for zero tickets.

## Summary

- **Class box.** Name on top, field in the middle, method at the bottom. The sample is `Cart`, `itemCount`, `addItem`.
- **Association.** A `Shopper` holds a list of tickets. The count is not a separate `int`.
- **Two ids.** Asha adds `12` and `13`. The print is `Asha orders 2 ids 12,13`.
- **Ends.** The customer side is `1`. The order side is `0..*`, because the list starts empty.
- **Two is not the rule.** Two is the size of this run. The diagram does not say "exactly 2".

The next chapter is Factory and builder, where an object is chosen by name and an optional part is set by its own call.

## Practice

1. The diagram says `1` on the order end, and the code calls `shopper.add` a second time. Which one is lying?

:::answer
The diagram is lying if the code holds two tickets. `1` means exactly one object. The second `add` makes the size `2`, which prints `Asha orders 2 ids 12,13`. The end should be `0..*`, because the list starts at zero and grows. Stopping the code after one add would be right only when the rule really is exactly one.
:::

2. The field `itemCount` is `2`, and there is no link to the ids `12` and `13`. Why can the ids not be printed?

:::answer
An `int` stores only a number. It has no ticket object, so `12` and `13` have nowhere to live. An association list holds those objects, and `summary` reads the id with `tickets.get(i).id`. The count should come from the list `size`, not from a separate field, or the two can disagree.
:::

## Interview Q&A

:::qa
Why does a class box have three lines?
---
The top is the class name, such as `Cart`. The middle is the field the object remembers, such as `itemCount`. The bottom is the method that can change the field, such as `addItem`. A name alone does not say what the data is or which call changes it. Without the three lines the box is a label, not a design.
:::

:::qa
What is the difference between an association and an integer count?
---
An association is a list of other objects. A `Shopper` holds `ShopTicket` objects, and each ticket has an `id`. An integer is only one number. It cannot keep `12` and `13` apart. `summary` takes both the size and the ids from the list. A separate count field can disagree with the list, so this program does not assign a counter.
:::

:::qa
What is the difference between 1..* and 0..*, and which one fits this program?
---
`1..*` means at least one, and more than one is allowed. `0..*` also allows zero. A `Shopper` list is created empty, and the size is `0` before the first `add`. The code does not reject that state. The order end is therefore `0..*`. After the sample the size is `2`, which is inside that range. `1` would be wrong, because the second add breaks exactly-one.
:::

:::qa
Where does Asha's line put the comma?
---
`summary` appends the name, then ` orders `, then the size, then ` ids `. The loop writes each id. A comma is written when the index is greater than `0`. There is no comma before the first id `12`, and there is one comma between `12` and `13`. The print is `Asha orders 2 ids 12,13`. `ArrayList` keeps the order of `add`.
:::
