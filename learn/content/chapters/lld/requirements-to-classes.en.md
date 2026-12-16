---
title: "From a requirement to classes"
slug: requirements-to-classes
section: lld
description: "customer and order become classes, place becomes a method, and quickly is skipped. The ticket line is order 12 idli 40."
tags: ["requirements", "classes", "nouns"]
code: java
template: concept
---

## Why it matters

A requirement is one sentence. The design is the nouns and verbs in that sentence, not an empty class named Manager. A word such as `quickly` does not become a class, because it has neither a field nor a method. An interviewer asks for the first cut: which word is a class, which is a method, and which is a skip. Where you'll see this in a real job: a ticket exists when the noun has an id, a name, and a price, and a verb joins them into one line.

## Definition

A noun that owns data becomes a class, and a verb that changes that data becomes a method. The English term for this cut is noun-verb analysis. A word that only says the manner, such as `quickly`, is a skip. No class is built for it.

Tiny example: `customer` is a class, `place` is a method, `quickly` is a skip, and `order` is a class. The ticket that gets built prints `order 12 idli 40`.

## How it works

### The job of the word comes before the class name

`NounPick.kind` takes one word. `customer`, `restaurant`, `dish`, and `order` return `class`. `place`, `add`, and `cancel` return `method`. Everything else is `skip`. `main` runs four words: `customer`, `place`, `quickly`, `order`. The print is four lines: `customer class`, `place method`, `quickly skip`, `order class`.

`quickly` is a skip because it is an adverb. It says how fast the work happened. It stores nothing and changes nothing. A class for it would be an empty box: no field, no method. `restaurant` is a class in the list, and this `main` does not print it. The method is ready. The sample does not put that word in the array.

This first program only gives a label. It does not build an object. A wrong label makes the second program grab the wrong noun. The cut comes first, and `new` comes after. A word that is `skip` does not get a `new` at all.

### The fields are the ones in the sentence

`PlateItem` has `name` and `price`. Both are `final`. In this sample they do not change after the plate is built. `FoodTicket` has an `id` and one `PlateItem`. `line` returns `"order "` plus the id, a space, the name, a space, and the price. `main` does `new PlateItem("idli", 40)`, then `new FoodTicket(12, plate)`. The print is `order 12 idli 40`.

`id` is the identity of the order. `idli` is the name of the dish. `40` is the price. Price is not its own class, because `40` has no method. It is a field of `PlateItem`. If a tax rule arrives later, that is a separate class. In this sentence it is one number. The dish is a class because the name and the price stay together. The order is a class because the id knows that plate through one ticket.

`place` is a method label in the first program. In the second program it is `main` doing `new FoodTicket`. There is no method named `place` in this file. The work is the same: seat an order with a dish and a price. A customer object is not in the second file. The first file called `customer` a class. The second file shows the ticket. In an interview you can make the customer the owner of the ticket. Here the print is only the order line, so the fields show directly.

### A verb is not a new noun

If the next sentence says the kitchen accepts the order, `accept` is one more method. It is not a new noun. `kind` will call it `method` when the word is on the list. `cancel` is already a method. A new noun appears when new data appears, such as a separate payment that has its own id. One more action, with no new data, is one method on the old class.

Two verbs on one class split when their reasons to change differ. `line` only prints. If that same class also took a payment, the format and the money rule would stick in one file. The sample in this chapter is small enough that the ticket only builds a line. There is no payment here.

| | Noun | Verb | Adverb |
| --- | --- | --- | --- |
| What it is | Owner of data, a class | Work that changes data, a method | Manner, a skip |
| Syntax | `class FoodTicket` | `line()` or `place` | no `new` for `quickly` |
| When to use | There is an id, a name, or a price | The sentence asks for an action | The word only says fast or slow |
| Speed or memory | One object and its fields | One call | Nothing allocated |
| Common pitfall | Turning the price into its own class | Treating `quickly` as a method | Building an empty Manager class |

Pick a class when there is a field. Pick a method when there is work. Skip a word that is only manner. Do not build a box for `quickly`.

## Example

Which of the four words falls into class, method, or skip? Guess the four lines before the output.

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

`customer` and `order` are class words on the list. `place` is on the method list. `quickly` is on neither list, so it is `skip`. `kind` does not build an object. It only returns a label.

Now one ticket. Id `12`, dish `idli`, price `40`. What is the line? Guess it before the output.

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

`line` joins `order `, then id `12`, a space, `idli`, a space, and `40`. The name and the price are fields of the plate. The id is a field of the ticket. Price is not its own class. `quickly` is nowhere on this line, because the first program skipped it.

Try it yourself. What do `kind("cancel")` and `kind("restaurant")` return?

:::answer
`cancel` is `method`, because it is in the second `if`. `restaurant` is `class`, because it is in the first `if`. Neither word is in the `main` array, so the sample does not print them. The method already knows them.
:::

## Common mistakes

- Turning `quickly` into a class. It has no field.
- Turning the price `40` into its own class, when it is one number on `PlateItem`.
- Treating `place` as a new noun. It is work, not data.
- Writing only the class name and leaving out the id, the name, and the price. An empty box does not finish the sentence.
- Treating the label from `kind` as the object. The first file prints. The second file does `new`.

## Summary

- **The cut.** `customer` and `order` are classes. `place` is a method. `quickly` is a skip.
- **Skip.** An adverb holds no data and does no work. There is no `new` for it.
- **Ticket.** `FoodTicket` holds id `12` and points at a `PlateItem`.
- **Line.** The print is `order 12 idli 40`. The name and the price belong to the plate.
- **Price field.** `40` has no method of its own, so it does not become a class.

The next chapter is Parking lot, where one spot holds one plate or stays empty.

## Practice

1. What does `kind("fast")` return, and why is there no class for that word?

:::answer
`skip`. `fast` is on neither list. Like `quickly`, it only says the manner. It has no id, name, or price. A class appears when the word owns data. A method appears when the word is work such as `place`, `add`, or `cancel`. `fast` is neither.
:::

2. What does `new FoodTicket(7, new PlateItem("dosa", 50)).line()` print?

:::answer
`order 7 dosa 50`. `line` joins the id, the plate name, and the plate price with spaces. `7` is the ticket id. `dosa` and `50` are fields of the plate. `quickly` does not appear in this string. The price is still a field, not a separate class.
:::

## Interview Q&A

:::qa
Why is quickly not a class?
---
`quickly` is an adverb. It says how fast the work happened. It does not store an id, a name, or a price, and it does not change a field. `kind` returns `skip` for it. A class is built for a word that owns data, such as `customer` and `order`. An empty Manager box does not finish the sentence.
:::

:::qa
place is a method and order is a class. What is the difference?
---
`order` owns data: an id and a plate. `place` is the work that builds the ticket. The first file labels `place` as `method`. The second file does that work with `new FoodTicket(12, plate)`. A verb does not become a new noun. A new noun arrives when new data arrives, not when there is only a new action.
:::

:::qa
Why is 40 not its own class?
---
In this sentence `40` is a number. It has no method. It is the `price` field of `PlateItem`, next to the name `idli`. `line` prints it directly: `order 12 idli 40`. A separate class appears when the price has a rule of its own, such as tax. This chapter does not run that rule. The number stays a field.
:::

:::qa
Why does the first file not build an object?
---
`NounPick` only gives a label: class, method, or skip. `new` on a wrong label builds the wrong box. `quickly` is a skip, so it has no `new`. `DeskOrder` does `new` once the nouns are settled: the plate has a name and a price, and the ticket has an id. The print `order 12 idli 40` is the proof of those fields.
:::
