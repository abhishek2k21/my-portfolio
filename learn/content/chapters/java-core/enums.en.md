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

Printing the constant name, its position, and looking up a constant by exact name. Predict the three lines.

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

`today` holds `Day.TUE`, so printing it calls `toString()` and prints `TUE` (its name, not a number). Because `MON` is at position `0` and `TUE` is second, `today.ordinal()` returns `1`. `Day.valueOf("MON")` looks up the constant by its exact uppercase spelling and returns `MON`. If you later insert `SUN` at the start of `Day`, `TUE`'s ordinal shifts from `1` to `2`—which is why you should store the name rather than the ordinal.

In the next example, each `Meal` constant carries its own `price` field. Predict both output lines.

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

When Java loads `Meal`, the private constructor runs once for each constant—storing `40` on `LUNCH` and `50` on `DINNER`. Any method taking a `Meal` parameter rejects raw strings at compile time, and keeping `price` directly on each constant prevents it from drifting out of sync with a separate lookup array.

Try it yourself. What does `Day.valueOf("TUE").ordinal()` return?

:::answer
It returns `1`. `Day.valueOf("TUE")` resolves to the `TUE` constant, and since `MON` is at index `0`, `TUE` has ordinal `1`. Remember that `ordinal()` is only its declaration position, not a stable ID.
:::

## Common mistakes

- Passing a string like `"TUE"` where a `Day` enum parameter is expected.
- Persisting `ordinal()` to a file or database—reordering or inserting constants silently changes those numbers.
- Calling `valueOf()` with the wrong letter case (such as `"mon"` instead of `"MON"`), which throws `IllegalArgumentException`.
- Trying to call `new Meal(10)` from `main`; enum constructors are private and only run when the enum loads.
- Comparing an enum constant with a string instead of comparing constants directly with `==`.
- Forgetting the semicolon (`;`) after the constant list when the enum also declares fields or methods.

## Summary

- **Fixed set of objects:** You list the constant names, and Java creates exactly one instance for each.
- **Readable printing:** `toString()` returns the constant's name, so `Day.TUE` prints `TUE`.
- **`ordinal()` is zero-based position:** Avoid saving `ordinal()` as an ID because reordering constants shifts it.
- **`valueOf()` matches exact names:** It converts an exact string back to its enum constant, throwing if the spelling or case differs.
- **Attach data with fields:** Constants like `LUNCH(40)` can pass values to a private constructor and store them in `final` fields.

Next, you will look at Wrapper Classes—how Java turns primitive types like `int` into objects such as `Integer` when collections or generics require a reference type.

## Practice

1. `Day` declares `MON, TUE`. What do `Day.TUE` and `Day.TUE.ordinal()` print?

:::answer
They print `TUE` and `1`. Printing `Day.TUE` outputs its constant name, and `ordinal()` returns `1` because `MON` is at position `0`. Calling `Day.valueOf("TUE")` returns the same `TUE` constant, whereas `Day.valueOf("tue")` throws `IllegalArgumentException`.
:::

2. `Meal.LUNCH` is declared as `LUNCH(40)`. What does `Meal.LUNCH.price()` return, and can `main` call `new Meal(10)`?

:::answer
`Meal.LUNCH.price()` returns `40`, which was stored in its `final` field when the `Meal` enum loaded. `main` cannot call `new Meal(10)` because enum constructors are private and the set of constants is fixed at compile time.
:::

## Interview Q&A

:::qa
Why use an `enum` instead of a `String` or `int` code?
---
A `String` accepts any typo like `"Lunch"` or `"lnch"` and compiles without warning, while an `int` code leaves unreadable numbers in logs. An `enum` restricts values at compile time to the exact constants you declared, prints readable names, and pairs naturally with fields and methods. If an external system sends an `int` code, convert it to an `enum` at the boundary.
:::

:::qa
Is `==` safe when comparing `enum` constants?
---
Yes. Java creates only one instance per enum constant, so `today == Day.TUE` checks reference identity reliably and is null-safe (even if `today` is `null`). Prefer `==` for enums, and reserve `equals()` for strings and custom value objects.
:::

:::qa
Why shouldn't you store `ordinal()` in a database or file?
---
`ordinal()` is just the zero-based position in the enum declaration. Inserting a new constant at the beginning or reordering constants shifts every subsequent ordinal, silently corrupting the meaning of previously saved numbers. Store `name()` or an explicit ID field instead.
:::

:::qa
How do fields and constructors work on an `enum`?
---
Each constant can pass arguments to a private constructor—such as `LUNCH(40)` and `DINNER(50)`—which assigns a `final` field on that constant when the enum class loads. When fields or methods follow the constants, a semicolon (`;`) is required after the constant list.
:::

:::qa
Can an `enum` extend another class or implement interfaces?
---
An `enum` implicitly extends `java.lang.Enum` (which provides `name()` and `ordinal()`), so it cannot extend any other class. However, an `enum` can implement one or more interfaces.
:::
