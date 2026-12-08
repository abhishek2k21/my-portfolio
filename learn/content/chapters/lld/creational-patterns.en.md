---
title: "Factory and builder"
slug: creational-patterns
section: lld
description: "The desk returns a veg thali or an egg thali, and refuses soup. A burger without sauce prints none."
tags: ["factory","builder","creational"]
code: java
---

## Why it matters

new scattered through every caller means a new meal type edits every caller. A factory is the one place that knows the names. A builder is for an object with many optional parts, so you do not pass a long list of nulls into one constructor.

## Definition

MealDesk.make takes a name. veg returns veg thali. egg returns egg thali. anything else, including soup, returns refused plus the name. The caller does not construct the thali. BurgerOrder collects parts and builds once. sauce can be missing. The print uses none instead of throwing. Required parts stay required. Optional parts have a visible default.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

The caller asks for veg, egg, or soup. Soup is not on the desk.

```java MealDesk.java run
interface MealPlate {
    String plate();
}

class VegPlate implements MealPlate {
    public String plate() {
        return "veg thali";
    }
}

class EggPlate implements MealPlate {
    public String plate() {
        return "egg thali";
    }
}

class MealMaker {
    static MealPlate make(String kind) {
        if ("egg".equals(kind)) {
            return new EggPlate();
        }
        if ("veg".equals(kind)) {
            return new VegPlate();
        }
        return null;
    }
}

public class MealDesk {
    public static void main(String[] args) {
        // Factory picks the class. An unknown kind is refused.
        System.out.println(MealMaker.make("veg").plate());
        System.out.println(MealMaker.make("egg").plate());
        MealPlate missing = MealMaker.make("soup");
        System.out.println(missing == null ? "refused soup" : missing.plate());
    }
}
```

**Expected output**

```output
veg thali
egg thali
refused soup
```

The burger is built from bun, patty, and sauce. A missing sauce is the word none, not a crash.

```java BurgerOrder.java run
class BurgerStack {
    String bun = "plain";
    String patty = "missing";
    String sauce = "none";

    String describe() {
        return bun + " " + patty + " " + sauce;
    }
}

class BurgerMaker {
    private final BurgerStack burger = new BurgerStack();

    BurgerMaker bun(String bun) {
        burger.bun = bun;
        return this;
    }

    BurgerMaker patty(String patty) {
        burger.patty = patty;
        return this;
    }

    BurgerMaker sauce(String sauce) {
        burger.sauce = sauce;
        return this;
    }

    BurgerStack build() {
        return burger;
    }
}

public class BurgerOrder {
    public static void main(String[] args) {
        // Builder sets parts one call at a time. A skipped sauce stays none.
        BurgerStack full = new BurgerMaker().bun("sesame").patty("bean").sauce("mint").build();
        BurgerStack bare = new BurgerMaker().bun("sesame").patty("bean").build();
        System.out.println(full.describe());
        System.out.println(bare.describe());
    }
}
```

**Expected output**

```output
sesame bean mint
sesame bean none
```

Ask for veg, then egg, then soup. The lines are veg thali, egg thali, refused soup. Then build a burger with sesame, bean, and mint. The line is sesame bean mint. Build another with sesame and bean and no sauce. The line is sesame bean none. The factory refused an unknown meal. The builder accepted a missing optional part and named it.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

veg maps to veg thali. egg maps to egg thali. soup is not a key, so the line is refused soup. First burger has three parts. Second burger has two parts and the sauce slot prints none. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Letting every screen call new for a meal.
- Using a builder for an object that has one required field and no options.
- Throwing on a missing sauce when the design said the sauce is optional.
- Returning null for soup. The sample says refused soup so the caller can print a reason.

## Summary

- The factory is the only place that maps a name to a meal.
- veg thali, egg thali, and refused soup are the three lines.
- A builder gathers parts, including an optional sauce.
- sesame bean mint is complete. sesame bean none omitted the sauce.
- Unknown meals are refused. Missing optional parts are named, not thrown.

## Practice

1. What does the desk return for soup?

:::answer
refused soup. Soup is not veg and not egg.
:::

2. What is the line when sauce is missing?

:::answer
sesame bean none.
:::

3. Who calls new for the thali?

:::answer
The desk. The caller passes a name.
:::

## Interview Q&A

:::qa
When is a factory enough?
---
When the choice is a name and the product is one object. Veg and egg are that shape. Soup shows the refusal path.
:::

:::qa
When is a builder the better fit?
---
When the object has several slots and some may be absent. The burger has bun, patty, and an optional sauce.
:::

:::qa
Why not a constructor with many nulls?
---
The call site cannot tell which null was the sauce. The builder names the slot that stayed empty.
:::

:::qa
What does the caller of the factory know?
---
The name it asked for and the string it got back. It does not know the class that was constructed.
:::

:::qa
What should you not factory?
---
An object you construct in one place with no choice. new is clearer there. The printed line is the rule on one input.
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
