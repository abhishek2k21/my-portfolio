---
title: Enums
slug: enums
section: java-core
description: An enum is a closed list of named objects, and each object can hold a field you set.
tags: [enum, constants]
template: concept
---

## Why it matters

A meal stored as the string `"lunch"` still compiles when someone types `"Lunch"` or `"lnch"`. An `int` code such as 1 or 2 has no name in the log. An enum is a closed list, so only `LUNCH` and `DINNER` compile. Interviewers ask for `valueOf`, `ordinal`, and a field on the constant. Where you'll see this in a real job: the meal on a card is one of the names you listed.

## Definition

An enum is a class whose set of objects is fixed before the program runs. You write the names, Java creates one object for each name, and you cannot add another object with `new`. This type is called an enum. Tiny example: `Day.TUE` prints `TUE`, and `ordinal` is 1 because `MON` is 0.

## How it works

### The names are the objects

`enum Day { MON, TUE }` creates two objects. `Day today = Day.TUE` is one of those objects. `println` prints the name. The enum's `toString` is that name. `ordinal` is the position in the list. Counting starts at 0. `valueOf("MON")` turns the exact name back into the constant. `"mon"` throws `IllegalArgumentException`. That call is not in the program. Do not save `ordinal` as an id. A new constant at the front changes every later ordinal. The number you stored in a file then means a different day. Store the name. Or store a field you set yourself.

`==` is safe on enums. There is only one `TUE`. `equals` also works. Prefer `==` here. For strings and for cards, `equals` was the safer choice. Here the objects are the constants. You do not call `new` twice.

### A field on each name

`enum Meal { LUNCH(40), DINNER(50); ... }` passes a number into a constructor. The constructor is not for `main`. You cannot write `new Meal`. The field `price` is `final`. `Meal.LUNCH.price()` returns 40. This is how the constant carries its own data. You do not need a second array. A second array can fall out of date.

A `switch` on an enum can use the classic form from the conditionals chapter. The arrow form that returns a value belongs in a later chapter. Do not use it yet. In the classic form, `break` still matters. The programs below print the constant and the price. They do not use `switch`. There is no fall-through to get wrong.

Enums can implement an interface. They cannot extend another class. They already extend `Enum`. That parent is why `name` and `ordinal` exist. You do not write `extends Enum` yourself. `name()` returns the same text that `print` shows. Keep that text in the log. Do not use the position as a database key. A new constant later changes what the old key meant.

| | enum | int code | String |
| --- | --- | --- | --- |
| What it is | A fixed set of objects | A number you hope stays in range | Free text |
| Syntax | `Day.TUE` | `int day = 2` | `"tue"` |
| When to use | A closed list | A compact wire format you document | Open text, such as a name |
| Performance or memory | One object per constant | A primitive | A string that can be misspelled |
| Common pitfall | Saving `ordinal` as the id | No name in the log | `"Lunch"` is not `"lunch"` |

Pick an enum for a closed list. A person's name stays a string. An int code is what you convert at a boundary. Do not pass that number around the program.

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

`today` is `Day.TUE`. The first line prints `TUE`. The print is the name, not a number. `toString` is the name. `TUE` is the second constant. `MON` sits at 0. That is why `ordinal` is 1. `valueOf("MON")` wants the exact spelling. The result is `MON`. If you add `SUN` at the front later, `TUE`'s ordinal changes. That is why you do not store the ordinal. Store the name.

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

The constructor runs once for each constant. It runs when the enum class loads. It does not run again when `main` mentions `LUNCH`. `LUNCH` keeps 40. `DINNER` keeps 50. There is no third meal. A method that takes `Meal` cannot be given a string by accident. The compiler stops that. The price sits on the constant. It does not sit in a second list that can fall out of date.

Try it yourself. `Day.valueOf("TUE").ordinal()` is called. What is the number?

:::answer
1. valueOf returns the TUE constant. TUE is the second name, so ordinal is 1. MON is 0. The number is the position, not a price. Do not save it as the day's identity.
:::

## Common mistakes

- Passing the string `"TUE"` where the parameter should be `Day`.
- Storing `ordinal` in a file. Reordering the constants changes the number.
- Calling `valueOf` with the wrong case. The name must match letter for letter.
- Calling the constructor with `new Meal(10)`. Enum constructors are not for `main`.
- Comparing enum names with a hand-built string. Compare the constants with `==`.
- Forgetting the semicolon when the enum has a field. The constants end, then the field.

## Summary

- **Fixed objects.** You list the names. Java makes one object for each name.
- **Print.** `toString` is the name. `TUE` prints `TUE`.
- **ordinal.** The position from 0. Do not use it as a saved id.
- **valueOf.** The exact name comes back as the constant. Wrong text throws.
- **Fields.** `LUNCH(40)` stores a price on that constant.

Next, a class can sit inside another class. The inner class sees the outer fields. An anonymous class is the step just before a lambda.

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
A string accepts any spelling. "Lunch" and "lunch" are different, and both compile. An enum parameter accepts only the constants you listed. A typo is a compile error. println shows the name, so the log is readable. An int code is compact and has no name. Use an enum for a closed list inside the program. Convert a wire code at the boundary when you must.
:::

:::qa
Is == safe on enum constants?
---
Yes. Each name is one object. Java created it. Day.TUE == Day.TUE is true. Two cards with the same id were not ==, because you called new twice. You do not call new for an enum. equals also works. Prefer == for enums. Prefer equals for strings and for your own value types.
:::

:::qa
Why not store ordinal?
---
ordinal is the position in the source. Counting starts at 0. Add a new constant in front of MON and every later ordinal changes. A file that stored 1 meaning TUE can now mean a different day. Store the name. Or store a field you assigned, such as the meal price. valueOf reads the name back. It does not read the ordinal.
:::

:::qa
How does a field on an enum work?
---
The constants can pass arguments to a constructor. LUNCH(40) and DINNER(50) are that form. The constructor assigns a final field. price() returns that field. The constructor runs once per constant when the class loads. It does not run when you mention LUNCH in main. You cannot call new Meal from main to add breakfast. The semicolon after the constant list is required once fields and methods follow.
:::

:::qa
What does an enum extend?
---
It extends Enum. That is why name and ordinal exist. You do not write that extends yourself. An enum cannot extend another class. It can implement interfaces. A later switch chapter will return a value from an enum without fall-through. This chapter prints the constant and the price. The classic switch, if you use it, still needs break.
:::
