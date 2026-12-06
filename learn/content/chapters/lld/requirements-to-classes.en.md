---
title: "From a requirement to classes"
slug: requirements-to-classes
section: lld
description: "A noun becomes a class, a verb becomes a method, and a word such as quickly is skipped. The first ticket is order 12 idli 40."
tags: [requirements, nouns, classes]
---

## Introduction

Low level design starts when one sentence becomes classes. The sentence is: a customer places an order for one dish at a restaurant. The nouns customer, order, dish, and restaurant are class candidates. The verb places is a method candidate. An adverb such as quickly is a skip, because it does not become a class. The NounPick program prints those words as class, method, or skip. The second program, DeskOrder, builds a plate idli at price 40 and ticket 12. This is not a live order schema from Zomato. The price 40 belongs to the lesson.

Keep this order. First cut the sentence into nouns and verbs. Then read the program's list of class and method. Then build one ticket, order 12 idli 40. At the end, name what version one will not include: a payment gateway, a map, a rating. One edge is turning an adjective into a class, such as FastOrder. A second edge is an empty dish whose price is 0 and a ticket that still gets created. Version one expects one dish, one price, and one id.

## 1. Cutting the sentence

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Cutting the sentence
subtitle: Like Zomato showing one line about an order
nodes: Noun | Verb | Skip
captions: customer | place | quickly
pill: ok | focus
step: 1. Noun | Customer, order, dish, and restaurant can be classes. | focus: 0
step: 2. Verb | Place can be a method. | focus: 1
step: 3. Skip | Quickly does not become a class. | focus: 2
:::

Do not paste a whole paragraph on the design board. Keep one sentence that shows the work. A customer places an order for one dish at a restaurant. That line has four nouns and one verb. This is not a copy of a product document from Zomato. You will treat the sentence as the lesson requirement and pull classes from it. If the sentence has two jobs, such as place and cancel, there are two methods, not two systems.

### 1.1 Noun and verb

:::steps
title: Noun and verb
subtitle: Like Zomato and Noun and verb
nodes: Noun | Verb | Skip
captions: customer | place | quickly
pill: ok | focus
step: 1. Noun | Customer, order, dish, and restaurant can be classes. | focus: 0
step: 2. Verb | Place can be a method. | focus: 1
step: 3. Skip | Quickly does not become a class. | focus: 2
:::

Dry run on the sentence: underline customer, order, dish, and restaurant. Circle places. Cross out quickly. An underline goes toward a class. A circle goes toward a method. A cross is a skip. The edge is treating order as both a verb and a noun. In this sentence order is a noun and places is the verb. If you create an Order() method and an Order class, the names collide. Keep the class Order and the method place. In an app like Zomato, order is a noun. The lesson does the same.

A noun does not always become a class. Restaurant is in the sentence, and in version one you can keep it as a name string if it has no method. The dry run still calls it a class candidate, not a final class. The edge is making a class for every noun and ending with fifty files. In an interview, say candidate, then look for a method. If there is no method, it may be a field. A dish has a price, so the dish stays a class. Restaurant has no method in this lesson, so it can drop later.

### 1.2 One job

:::steps
title: One job
subtitle: Like Zomato and One job
nodes: Line | Job | Stop
captions: one sentence | place | no map
pill: ok | focus
step: 1. Line | Keep a single sentence. | focus: 0
step: 2. Job | Place is the first job. | focus: 1
step: 3. Stop | Map and payment are not in this line. | focus: 2
:::

If the requirement has both pay and place, write two sentences. The dry run in this chapter is one sentence about place only. The edge is one long line that contains place, pay, rate, and track. Pull classes from that and everything lands in version one, and you finish nothing. An app like Zomato does all of those. The lesson stops at one ticket. Name the rest on a version-two list. Do not make the classes yet.

Write the actor too. The customer places. The restaurant in this sentence is a location, not an actor, until it accepts. In the dry run the actor is the customer and the method place belongs to that story. The edge is turning the system into the actor: System places the order. Then a class named System appears and does everything. Refuse that. An actor is someone with a goal. The customer wants an idli. The system has no goal. It is the machine.

## 2. The list program

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The list program
subtitle: Like Zomato showing lines that say class, method, or skip
nodes: Customer | Place | Quickly
captions: class | method | skip
pill: ok | focus
step: 1. Customer | customer class prints. | focus: 0
step: 2. Place | place method prints. | focus: 1
step: 3. Quickly | quickly skip prints, then order class. | focus: 2
:::

NounPick prints four words: customer class, place method, quickly skip, order class. This is a small dictionary, not a tool that understands a whole language. It is not NLP from Zomato. You check your rule against the expected lines. A new noun means adding a name to the if. An unknown word stays a skip.

### 2.1 Four lines

:::steps
title: Four lines
subtitle: Like Zomato and Four lines
nodes: Customer | Place | Quickly
captions: class | method | skip
pill: ok | focus
step: 1. Customer | customer class prints. | focus: 0
step: 2. Place | place method prints. | focus: 1
step: 3. Quickly | quickly skip prints, then order class. | focus: 2
:::

The program dry run is a fixed array: customer, place, quickly, order. kind() calls customer and order a class, place a method, and quickly a skip. The output is four lines in that order. The edge is capital Customer. equals is case sensitive, so Customer would become a skip. The lesson inputs are lower case. In an interview, say normalise case before the lookup, or the same noun becomes a skip. Version one does not normalise, so the edge stays visible.

The dictionary is small on purpose. dish and restaurant are classes inside kind(), and they are not in this run's array. Do not treat the four-line dry run as the full list. The edge is calling a word the program never saw a class, with no sentence behind it. Sentence first, then lookup. A menu in an app like Zomato is long. The lesson shows the rule with four words. If you add a word, the expected output changes too. Do not edit the array quietly.

This program calls a noun a class, a verb a method, and quickly a skip.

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

### 2.2 What skip means

:::steps
title: What skip means
subtitle: Like Zomato and What skip means
nodes: Word | Rule | Later
captions: adverb | no class | maybe later
pill: ok | focus
step: 1. Word | Quickly is a quality, not a thing. | focus: 0
step: 2. Rule | So skip prints. | focus: 1
step: 3. Later | Later it might become a field, not a class. | focus: 2
:::

Skip does not mean the word is useless. The dry run does not turn quickly into a class. The edge is speed becoming a number in version two, such as minutes 20. That can be a field on Restaurant or Order, not a separate class named Fast. If you build a Fast class, one order has two objects and no link. Skip first, and if you need it later, make a field. An app like Zomato shows an ETA. The lesson does not keep an ETA yet.

A method candidate can also wait if it is not version one's job. Cancel is not in the sentence. The dry run calls place a method and does not put cancel in the array at all. The edge is turning cancel into a class now. Cancel is a verb. If it arrives later, it will be Order.cancel(), not a Cancel class. In an interview, say verbs become methods on the noun they change. Place changes the order. So the method lives on the order, not on a separate system.

## 3. The first ticket

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The first ticket
subtitle: Like Zomato showing order 12 idli 40
nodes: Plate | Ticket | Line
captions: idli | 12 | one string
pill: ok | focus
step: 1. Plate | The name is idli and the price is 40. | focus: 0
step: 2. Ticket | Id 12 holds that plate. | focus: 1
step: 3. Line | Print order 12 idli 40. | focus: 2
:::

Now pick two classes from the candidates that actually hold data. PlateItem keeps a name and a price. FoodTicket keeps an id and a plate. The dry run is order 12 idli 40. A restaurant string is not in this program, because it has no method. This is not a bill from Zomato. One ticket is the whole system for version one.

### 3.1 Idli at 40

:::steps
title: Idli at 40
subtitle: Like Zomato and Idli at 40
nodes: Plate | Ticket | Line
captions: idli | 12 | one string
pill: ok | focus
step: 1. Plate | The name is idli and the price is 40. | focus: 0
step: 2. Ticket | Id 12 holds that plate. | focus: 1
step: 3. Line | Print order 12 idli 40. | focus: 2
:::

The DeskOrder dry run is one line. A PlateItem idli at 40 is created. FoodTicket 12 keeps that plate in a field, so this is an association, not only a parameter. line() returns order 12 idli 40. The edge is price 0. The program does not reject 0. On paper, idli 0 would still print. Version two can add a gate, such as no ticket when price <= 0. Version one shows that the object graph is small and honest.

Two plates on one ticket are not in this program. The multiplicity right now is 1 ticket to 1 plate. The dry run shows one id and one name. The edge is adding a second idli with no list. The second price overwrites the first and 40 disappears. If the requirement says one dish, 1 is correct. Many dishes later become 1..* and a list appears. An app like Zomato keeps many dishes on one order. The lesson stops at one dish so the graph stays clear.

This program prints order 12 idli 40 from one plate and one ticket.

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

### 3.2 Field or class

:::steps
title: Field or class
subtitle: Like Zomato and Field or class
nodes: Data | Ask | Pick
captions: price | method? | class
pill: ok | focus
step: 1. Data | Price is a number. | focus: 0
step: 2. Ask | Does it have a method of its own? | focus: 1
step: 3. Pick | If not, it is a field on the plate. | focus: 2
:::

Do not make price a class. In the dry run, 40 is a field on PlateItem. It has no methods, only a value. The edge is a Money class with no method, only a wrapped int. That is an extra file. A Money class earns a reason when you must convert currency. Right now there is one unit. In an interview, say the rule: data with behaviour becomes a class, and data alone becomes a field. 40 is data alone. place is behaviour, so it is a method.

The id is a field too, not a class. In the dry run, 12 sits on the ticket. The edge is building an Id class and writing UUID logic now. Version one uses the literal 12 so the output stays stable. A generator can arrive later. An app like Zomato creates real ids. The lesson id 12 is locked. If you use a random id, the expected line will not match. The first ticket in a design should be boring and fixed.

## 4. The version-two list

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The version-two list
subtitle: Like Zomato showing what does not become a class yet
nodes: Now | Later | Why
captions: ticket | payment | one job
pill: ok | focus
step: 1. Now | Right now there is only a plate and a ticket. | focus: 0
step: 2. Later | Payment is a name on the list. | focus: 1
step: 3. Why | Because the sentence did not say pay. | focus: 2
:::

Version one ends at order 12 idli 40. Payment, map, rating, and coupon are names for version two. Do not make their classes yet. This is not a roadmap from Zomato. It is the lesson boundary. Saying the boundary is part of the design. Without a boundary you will write gateway code and the ticket will never print.

### 4.1 Write the name, not the class

:::steps
title: Write the name, not the class
subtitle: Like Zomato and Write the name, not the class
nodes: Now | Later | Why
captions: ticket | payment | one job
pill: ok | focus
step: 1. Now | Right now there is only a plate and a ticket. | focus: 0
step: 2. Later | Payment is a name on the list. | focus: 1
step: 3. Why | Because the sentence did not say pay. | focus: 2
:::

The dry run of the list is four names: payment, map, rating, coupon. There is no constructor. The edge is writing a Payment class anyway because an interview mentioned a gateway. That class has no input from this sentence. It is a guess. An app like Zomato uses a gateway. Write it as version two and keep order 12 idli 40 as the proof of version one. The proof should stay small.

Treating a coupon as a dish is wrong. In the dry run the plate price is 40, and there is no coupon of minus 10. The edge is printing price 30 with no coupon object, then explaining it later. An interviewer will ask for the source. 40 came from the field. 30 came from nowhere. Do not write it. Version two can make a coupon a class or a field when the requirement says so. Right now 40 is the truth.

### 4.2 The next problems

:::steps
title: The next problems
subtitle: Like Zomato and The next problems
nodes: Same | Trace | Grow
captions: one sentence | one output | then more
pill: ok | focus
step: 1. Same | Every problem will start from one sentence. | focus: 0
step: 2. Trace | Then there will be one output line. | focus: 1
step: 3. Grow | The version-two list stays separate. | focus: 2
:::

Parking, booking, a lift, a split, a cache, a board, and a vending machine will open the same way. The dry run here was order 12 idli 40. There you will see one car, one seat, one floor. The edge is carrying a Payment class into the next chapter because the name was on this list. Each chapter has a new sentence. Do not copy the old version-two list. A coupon from the Zomato lesson does not belong in a parking lot.

Close with three lines. Nouns were class candidates, place was a method, and quickly was a skip. The first object graph printed order 12 idli 40. Payment stayed a name. That is the first minute of the interview. After that, add a pattern when two algorithms show up. One place is enough for now. Do not read input from the keyboard. Keep the fixed id 12 so the trace matches.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Nouns are class candidates. The verb place is a method. Quickly is a skip. | Cut the sentence before you code.
line: The lookup prints customer class, place method, quickly skip, and order class. | A small dictionary, not a language tool.
line: The first ticket prints order 12 idli 40. | One plate, one ticket.
line: A price of 40 is a field, not a Money class. | Data alone stays a field.
line: Payment, map, rating, and coupon stay names until version two. | No constructor yet.
line: A second dish needs a list, or the price 40 is overwritten. | Multiplicity is 1 for now.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Cutting the sentence.** Dry run on the sentence: underline customer, order, dish, and restaurant. Circle places. Cross out quickly. An underline goes toward a class. A circle goes toward a method. A cross is a skip. The edge is treating order as both a verb and a noun. In this sentence order is a noun and places is the verb. If you create an Order() method and an Order class, the names collide. Keep the class Order and the method place. In an app like Zomato, order is a noun. The lesson does the same.
- **2. The list program.** The program dry run is a fixed array: customer, place, quickly, order. kind() calls customer and order a class, place a method, and quickly a skip. The output is four lines in that order. The edge is capital Customer. equals is case sensitive, so Customer would become a skip. The lesson inputs are lower case. In an interview, say normalise case before the lookup, or the same noun becomes a skip. Version one does not normalise, so the edge stays visible.
- **3. The first ticket.** The DeskOrder dry run is one line. A PlateItem idli at 40 is created. FoodTicket 12 keeps that plate in a field, so this is an association, not only a parameter. line() returns order 12 idli 40. The edge is price 0. The program does not reject 0. On paper, idli 0 would still print. Version two can add a gate, such as no ticket when price <= 0. Version one shows that the object graph is small and honest.
- **4. The version-two list.** The dry run of the list is four names: payment, map, rating, coupon. There is no constructor. The edge is writing a Payment class anyway because an interview mentioned a gateway. That class has no input from this sentence. It is a guess. An app like Zomato uses a gateway. Write it as version two and keep order 12 idli 40 as the proof of version one. The proof should stay small.

## Practice Questions

1. What are the nouns and the verb in the sentence?

:::answer
**Answer:** The nouns are customer, order, dish, and restaurant. The verb is places. Quickly is a skip.

1. Underline the nouns.
2. Circle places.
3. Cross out quickly.
4. Do not turn Order into a method.

**Edges:** Order is a noun. Keep the method name as place.
:::

2. What are the four lines from NounPick?

:::answer
**Answer:** customer class, place method, quickly skip, order class.

1. Do not change the array order.
2. customer and order are classes.
3. place is a method.
4. quickly is a skip.

**Edges:** A capital Customer becomes a skip.
:::

3. What does the first ticket print?

:::answer
**Answer:** order 12 idli 40. The plate is a field, and the ticket links to it.

1. Build a plate idli at 40.
2. Link ticket 12 to it.
3. Print one line.
4. Keep a price of 0 as a version-two gate.

**Edges:** A second idli with no list overwrites 40.
:::

4. Why is price not a class?

:::answer
**Answer:** 40 is only data. There is no behaviour, so it is a field.

1. Keep 40 on the plate.
2. Do not open a Money class.
3. Stop if there is no convert reason.
4. Leave place as the method.

**Edges:** Wrapping an int alone is an extra file.
:::

5. Which names sit in version two?

:::answer
**Answer:** Payment, map, rating, and coupon. They have no constructor yet.

1. Write the four names.
2. Do not create a class file.
3. Keep ticket 12 as the proof.
4. Do not invent a coupon of 30.

**Edges:** A gateway guess is not in the sentence.
:::

6. Why can the restaurant class drop in version one?

:::answer
**Answer:** It has no method in this lesson. It was a candidate, not a final class.

1. See restaurant in the sentence.
2. Look for a method.
3. If none, keep a string or drop it.
4. Do not drop the dish. It has a price.

**Edges:** A file for every noun produces fifty classes.
:::

## Assignment

Write the sentence: a customer places an order for one dish at a restaurant. List the nouns, the verb, and the skip separately. Then in Java, print the line order 12 idli 40 from a PlateItem idli at 40 and a FoodTicket 12. Do not create a Payment class. Do not read from the keyboard. Keep the public class name the same as the file name. This is not a Zomato schema.

## Q&A

:::qa
How do a noun and a verb become a class?
---
A noun is a candidate. Customer, order, dish, and restaurant are candidates. The verb places is a method. Quickly is an adverb, so it is a skip. A class becomes final when it has data or behaviour.

Restaurant has no method, so it can drop in version one. A dish has the price 40, so it stays a class.
:::

:::qa
What does NounPick prove?
---
It is a small dictionary. The lines are customer class, place method, quickly skip, and order class. It is not a tool that understands language.

A capital Customer becomes a skip because equals is case sensitive. Sentence first, then lookup. This is not NLP from Zomato.
:::

:::qa
What is the first object graph?
---
A PlateItem idli at price 40, and a FoodTicket 12 that keeps the plate in a field. The output is order 12 idli 40. That is an association.

A price of 0 is not rejected yet. A second dish with no list overwrites the first price. The multiplicity is 1 for now.
:::

:::qa
Why not make price a class?
---
40 is only a number. It has no method. The field stays on the plate. A Money class belongs when you must convert currency.

Wrapping an int alone is an extra file. Data with behaviour is a class. place is a method, and 40 is a field.
:::

:::qa
What do you keep on the version-two list?
---
Payment, map, rating, and coupon. Write the names. Do not write a constructor. The sentence did not say pay.

Do not turn the price into 30 with a coupon. 40 came from the field. 30 has no source. A gateway is a guess.
:::

:::qa
How does this rule apply to the next design problems?
---
Each problem will open with one sentence and one trace. Parking gets one car, booking gets one seat. The payment from this chapter is not copied into those chapters.

Add a pattern when two algorithms show up. Nouns and one output come first. Keep id 12 fixed.
:::

