---
title: Enums
slug: enums
section: java-core
description: An enum is a closed list of named objects, and each object can hold a field you set.
tags: [enum, constants]
template: concept
---

## Why it matters

If you store a meal as the string `"lunch"`, the program still compiles when someone accidentally types `"Lunch"` or `"lnch"`. Using an `int` code like `1` or `2` is no better because logs only show raw numbers with no readable name. An enum gives you a closed list so that only `LUNCH` and `DINNER` compile. Interviewers commonly ask about `valueOf`, `ordinal`, and attaching fields to enum constants. Where you'll see this in a real job: the meal stored on a card is restricted to one of the exact names you defined.

## Definition

An enum is a class whose full set of objects is fixed before the program runs. You declare the constant names, Java creates exactly one object for each name, and no one can add another object with `new`. This type is called an enum.

Tiny example: `Day.TUE` prints `TUE`, and its `ordinal` is `1` because `MON` sits at `0`.

## How it works

### The names are the objects

Declaring `enum Day { MON, TUE }` creates two fixed objects. When you write `Day today = Day.TUE`, `today` points to that single constant, and `println` prints its name because the enum's `toString` returns the constant name. `ordinal()` returns the zero-based position in the declaration list, and `valueOf("MON")` converts an exact matching string back into the constant—whereas `"mon"` throws `IllegalArgumentException` (that failing call is not run here). Never save `ordinal` as a database ID, because inserting a new constant at the front shifts every later ordinal and silently changes the meaning of old stored numbers. Always store the name, or a dedicated field that you control.

Using `==` is completely safe on enums because only one `TUE` object exists in memory. While `equals` also works, prefer `==` for enums—unlike strings or custom cards where you call `new` multiple times and need `equals`.

### A field on each name

Writing `enum Meal { LUNCH(40), DINNER(50); ... }` passes a price into a private constructor. That constructor is only for the enum constants themselves; `main` cannot call `new Meal`. The `price` field is `final`, so `Meal.LUNCH.price()` reliably returns `40`, letting each constant carry its own data without a separate parallel array that could fall out of sync.

You can `switch` on an enum using the classic `switch` statement from the conditionals chapter, where `break` still matters to prevent fall-through. The arrow form of `switch` that returns a value belongs to a later chapter, so do not use it yet. Our examples below simply print the constant and its price without a `switch`.

Enums can implement interfaces, but they cannot extend another class because they already extend `java.lang.Enum` implicitly. That parent class is where `name()` and `ordinal()` come from, though you never write `extends Enum` yourself. Because `name()` returns the exact text printed to logs, store that name or your own ID field rather than the ordinal position.

| | enum | int code | String |
| --- | --- | --- | --- |
| What it is | A fixed set of objects | A number you hope stays in range | Free text |
| Syntax | `Day.TUE` | `int day = 2` | `"tue"` |
| When to use | A closed list | A compact wire format you document | Open text, such as a name |
| Performance or memory | One object per constant | A primitive | A string that can be misspelled |
| Common pitfall | Saving `ordinal` as the id | No name in the log | `"Lunch"` is not `"lunch"` |

Pick an enum whenever you have a closed list of options. Keep a person's name as a `String`, and if you receive an `int` code from an external system, convert it to an enum at the boundary instead of passing raw numbers around your program.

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
