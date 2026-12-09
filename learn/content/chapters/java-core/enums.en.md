---
title: Enums
slug: enums
section: java-core
description: An enum is a fixed set of named constants. Each constant is one object. You can hang a field, such as a price, on each name.
tags: [enum, constants]
template: concept
---

## Why it matters

A meal type stored as the string `"lunch"` breaks when someone types `"Lunch"` or `"lnch"`. A set of `int` codes, 1 and 2, has no names in the log. An enum is the closed list: `LUNCH` and `DINNER`, and nothing else compiles. Interviewers want `valueOf`, `ordinal`, and a field on the constant. Where you'll see this in a real job: a meal on a card that can only be one of the names you listed.

## Definition

An enum is a class with a fixed set of instances. You write the names. The language creates the objects. You cannot `new` another one.

Think of the mess board. Lunch and dinner are painted on. A student cannot invent breakfast by passing a string. They point at one of the two names.

Tiny example: `Day.TUE` prints `TUE`, and `ordinal` is 1 because `MON` is 0.

## How it works

### The names are the objects

`enum Day { MON, TUE }` creates two objects. `Day today = Day.TUE` is one of them. `println` prints the name, because the enum's `toString` is the name. `ordinal` is the position, starting at 0. `valueOf("MON")` turns the exact name back into the constant. `"mon"` throws `IllegalArgumentException`. That call is not run. Do not use `ordinal` as a saved id. Inserting a constant at the front changes every later ordinal. Store the name, or a field you set yourself.

`==` is safe on enums. There is only one `TUE`. `equals` also works. Prefer `==` here, which is the opposite of the advice for strings and cards. The objects are the constants.

### A field on each name

`enum Meal { LUNCH(40), DINNER(50); ... }` passes a value to a constructor. The constructor is private in spirit: you cannot call it from `main`. The field `price` is `final`. `Meal.LUNCH.price()` returns 40. This is how a code carries data without a parallel array that can drift.

A `switch` on an enum can use the classic form from the conditionals chapter. The arrow form that returns a value is a later chapter. Do not use it yet. If you do switch, `break` still matters in the classic form. The programs below print the constant and the price without a switch, so there is no fall-through to get wrong.

Enums can implement an interface. They cannot extend a class, because they already extend `Enum`. That parent is why `name` and `ordinal` exist. You do not write `extends Enum` yourself.

| | enum | int code | String |
| --- | --- | --- | --- |
| What it is | A fixed set of objects | A number you hope stays in range | Free text |
| Syntax | `Day.TUE` | `int day = 2` | `"tue"` |
| When to use | A closed list | A compact wire format you document | Open text, such as a name |
| Performance or memory | One object per constant | A primitive | A string that can be misspelled |
| Common pitfall | Saving `ordinal` as the id | No name in the log | `"Lunch"` is not `"lunch"` |

Which one should you pick? A closed list is an enum. A person's name stays a string. An int code is what you convert at a boundary, not what you pass around the program.

## Example

The name and the position. Guess three lines.

```java DayNote.java run
public class DayNote {
    public static void main(String[] args) {
        // the name is the constant; ordinal is the position
        Day today = Day.TUE;
        System.out.println(today);
        System.out.println(today.ordinal());
        System.out.println(Day.valueOf("MON"));
    }
}

enum Day {
    MON, TUE
}
```

**Expected output**

```output
TUE
1
MON
```

`TUE` is the second constant, so `ordinal` is 1. `valueOf` wants the exact name. The print of the constant is the name, not a number. If you add `SUN` at the front later, `TUE`'s ordinal changes. That is why you do not store it.

Each meal has a price. Guess both lines.

```java MessFee.java run
public class MessFee {
    public static void main(String[] args) {
        // the enum carries the number
        System.out.println(Meal.LUNCH.price());
        System.out.println(Meal.DINNER.price());
    }
}

enum Meal {
    LUNCH(40),
    DINNER(50);

    private final int price;

    Meal(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}
```

**Expected output**

```output
40
50
```

The constructor runs once for each constant, when the enum class loads. `LUNCH` keeps 40. `DINNER` keeps 50. There is no third meal. A method that takes `Meal` cannot be given a string by accident. The price sits on the constant, not in a second list that can fall out of date.

Try it yourself. `Day.valueOf("TUE").ordinal()` is called. What is the number?

:::answer
1. valueOf returns the TUE constant, and TUE is the second name, so ordinal is 1. MON is 0. The number is the position, not a price. Do not save it as the day's identity.
:::

## Common mistakes

- A string `"TUE"` where the parameter should be `Day`.
- Storing `ordinal` in a file. Reordering the constants changes the number.
- `valueOf` with the wrong case. The name must match.
- A public constructor you try to call with `new Meal(10)`. Enum constructors are not for `main`.
- Comparing enum names with a hand-rolled string. Compare the constants with `==`.
- Forgetting the semicolon when the enum has a field. The constants end, then the field.

## Summary

- **Fixed objects.** You list the names. The language makes one object each.
- **Print.** `toString` is the name. `TUE` prints `TUE`.
- **ordinal.** The position from 0. Do not use it as a saved id.
- **valueOf.** The exact name back to the constant. Wrong text throws.
- **Fields.** `LUNCH(40)` stores a price on that constant.

Next, a class can sit inside another class. The inner one sees the outer fields. An anonymous class is the step just before a lambda.

## Practice

1. `Day` is `MON`, then `TUE`. What do `Day.TUE` and `Day.TUE.ordinal()` print?

:::answer
TUE and 1. The print is the constant's name. ordinal is the position, and MON occupies 0. valueOf("TUE") is the same constant. valueOf("tue") throws and is not run.
:::

2. `Meal.LUNCH` was declared `LUNCH(40)`. What does `price()` return, and can `main` call `new Meal(10)`?

:::answer
price returns 40. The constructor stored 40 on that constant when the enum loaded. main cannot invent a meal with new. The set of meals is the list you wrote. Dinner stays 50.
:::

## Interview Q&A

:::qa
Why use an enum instead of a string?
---
A string accepts any spelling. "Lunch" and "lunch" are different and both compile. An enum parameter accepts only the constants you listed, and a typo is a compile error. println shows the name, so the log is readable. An int code is compact and nameless. Use an enum for a closed list inside the program. Convert a wire code at the boundary if you must.
:::

:::qa
Is == safe on enum constants?
---
Yes. Each name is one object, created by the language. Day.TUE == Day.TUE is true. Two cards with the same id were not ==, because you called new twice. You do not call new for an enum. equals also works. Prefer == for enums. Prefer equals for strings and for your own value types.
:::

:::qa
Why not store ordinal?
---
ordinal is the position in the source, starting at 0. Insert MON's neighbour at the front and every later ordinal changes. A file that stored 1 meaning TUE now means a different day. Store the name, or a field you assigned, such as the meal price. valueOf reads the name back. It does not read the ordinal.
:::

:::qa
How does a field on an enum work?
---
The constants can pass arguments to a constructor: LUNCH(40), DINNER(50). The constructor assigns a final field. price() returns that field. The constructor runs once per constant when the class loads, not when you mention LUNCH in main. You cannot call new Meal from main to add breakfast. The semicolon after the constant list is required once fields and methods follow.
:::

:::qa
What does an enum extend?
---
It extends Enum, which is why name and ordinal exist. You do not write that extends yourself. An enum cannot extend another class. It can implement interfaces. A later switch chapter will return a value from an enum without fall-through. This chapter prints the constant and the price. The classic switch, if you use it, still needs break.
:::
