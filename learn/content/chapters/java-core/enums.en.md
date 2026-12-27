---
title: Enums
slug: enums
section: java-core
description: An enum defines a fixed set of named constants, where each constant is a singleton instance that can hold fields and methods.
tags: [enum, constants]
template: concept
---

## Why it matters

If you store a day or a meal type in a `String`, a typo like `"Lunch"` or `"lnch"` compiles without a single warning and only fails later when a check misses it. Switching to `int` codes (`1`, `2`) avoids typos, but leaves magic numbers in your logs and still lets someone pass `99`.

An `enum` solves both problems by locking the valid values down at compile time—and in Java, each constant is a real object that can carry its own data and methods.

## Definition

An **`enum`** is a special Java class that defines a fixed, compile-time set of named singleton instances.

Because every constant is created once when the enum class is initialized, callers cannot use `new` to invent extra values at runtime. Each constant automatically gets `name()` and `toString()` for its declared name, `ordinal()` for its zero-based position, and `valueOf("MON")` to look up a constant by exact name. Constants can also pass arguments to a `private` constructor to hold `final` fields like `LUNCH(40)`.

## How it works

### Why `==` is safe and why `ordinal()` is a trap

When `enum Day { MON, TUE }` is initialized (during class initialization, not mere class loading), the JVM creates exactly one `Day.MON` object and one `Day.TUE` object for that classloader (one instance per classloader; a normal app has just one). Unlike a hand-rolled singleton class, Java's `enum` also protects against duplicate instances via reflection (`Constructor.newInstance` throws `IllegalArgumentException`) and serialization (deserializing resolves to the existing constant). That singleton guarantee gives you two practical wins:

- **Compare with `==`:** `today == Day.TUE` is fast, readable, and `null`-safe—if `today` is `null`, `today == Day.TUE` evaluates to `false`, whereas `today.equals(Day.TUE)` crashes with `NullPointerException`.
- **Exact `valueOf()`:** `Day.valueOf("MON")` returns `Day.MON`, while `Day.valueOf("mon")` throws `IllegalArgumentException` because matching is case-sensitive.

Now for the trap that catches almost everyone once: **`ordinal()`**. `MON.ordinal()` returns `0` and `TUE.ordinal()` returns `1`, purely based on declaration order. If you save `ordinal()` into a database and six months later someone adds `SUN` before `MON`, every stored number shifts by one and silently corrupts old records. Always persist `name()` or an explicit immutable ID field instead.

### Attaching fields, private constructors, and inheritance rules

An `enum` is not just a list of labels—`LUNCH(40)` calls `Meal(int price)` once for `LUNCH` when `Meal` is initialized. Enum constructors are implicitly `private` (you cannot call `new Meal(10)` from outside), and whenever fields or methods follow the constants, you must end the constant list with a semicolon `;`.

One inheritance rule to keep in mind: every `enum` implicitly extends `java.lang.Enum`, and Java only allows single class inheritance, so an `enum` cannot `extends` another class. It can, however, implement one or more interfaces.

### Iterating with `values()` and branching with `switch`

Every enum automatically gets a static **`values()`** method that returns an array of all its constants in exact declaration order (`for (Status s : Status.values())`). Because `values()` allocates a fresh array copy on each call so callers cannot mutate the enum's internal array, iterate it directly in loops rather than mutating the returned array.

Enums also pair naturally with **`switch`**. Because the compiler knows the closed list of constants, an enum `switch` expression (`case OPEN -> ...`; covered in detail in ch53, for now just remember the name) checks **exhaustiveness** at compile time: if you cover every constant without a `default` branch and someone adds a new constant months later, `javac` immediately flags every `switch` that needs updating.

| | `enum` | `int` code | `String` |
| --- | --- | --- | --- |
| What it is | Fixed set of singleton objects | Raw number | Open text |
| Type safety | Compile-time checked | Any `int` compiles | Any typo compiles |
| Logs | Readable constant name | Opaque number | Readable, but typo-prone |
| Common pitfall | Persisting `ordinal()` as DB ID | Magic numbers in code | Case or spelling mismatches |

Use an `enum` for any closed set of domain values, and convert incoming `int` or `String` inputs into an `enum` right at your API boundary.

## Example

First, `DayNote` prints an enum constant's name, its `ordinal()`, and a `valueOf()` lookup.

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

`MON` sits at position `0` and `TUE` sits at `1`, while `Day.valueOf("MON")` matches the exact constant name.

Next, each `Meal` constant carries its own `final int price` field initialized through a private constructor.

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

Notice the semicolon `;` right after `DINNER(50)`—without it, the compiler rejects the `private final int price` field below.

Finally, loop over every constant with `values()` and map each one using an exhaustive `switch` expression.

```java TicketFlow.java run
public class TicketFlow {
    public static void main(String[] args) {
        // values() iterates in declaration order; switch branches on each constant
        for (Status status : Status.values()) {
            String action = switch (status) {
                case OPEN -> "Assign engineer";
                case IN_PROGRESS -> "Work underway";
                case CLOSED -> "Archive ticket";
            };
            System.out.println(status + ": " + action);
        }
    }
}

enum Status {
    OPEN, IN_PROGRESS, CLOSED
}
```

**Expected output**

```output
OPEN: Assign engineer
IN_PROGRESS: Work underway
CLOSED: Archive ticket
```

`Status.values()` visits `OPEN`, `IN_PROGRESS`, and `CLOSED` in declaration order, and the `switch` expression handles every constant without needing a `default` branch.

### Try it yourself

What does `Day.valueOf("TUE").ordinal()` return?

:::answer
It returns `1`. `Day.valueOf("TUE")` resolves to `Day.TUE`, which is at zero-based index `1` (`MON` is `0`).
:::

## Common mistakes

- Saving `ordinal()` in a database or file—reordering or inserting constants shifts later ordinals and silently corrupts stored data.
- Passing lowercase or mistyped text to `valueOf("mon")`, which throws `IllegalArgumentException` at runtime.
- Forgetting the `;` after the constant list when the enum declares fields or methods.
- Trying to call `new Meal(10)` from outside the enum, which fails because enum constructors are private.
- Adding a catch-all `default` branch to an enum `switch` expression when every constant should be handled explicitly, which stops the compiler from warning you when a new constant is added later.

## Summary

- An `enum` defines a closed, type-safe set of singleton constants that cannot be extended at runtime.
- Comparing enum constants with `==` is fast, accurate, and `null`-safe.
- `values()` returns all constants in declaration order, and enum `switch` expressions let the compiler verify that every constant is handled.
- `valueOf(String)` matches exact constant names, while persisting `ordinal()` is unsafe—store `name()` or a dedicated immutable field instead.
- Enum constants can store `final` fields via a private constructor and can implement interfaces, though they cannot extend another class.

## Practice

1. `Day` declares `MON, TUE`. What do `Day.TUE` and `Day.TUE.ordinal()` print?

:::answer
`TUE` and `1`. `toString()` prints the constant name, and `ordinal()` returns its zero-based position (`MON` is `0`).
:::

2. `Meal.LUNCH` is declared as `LUNCH(40)`. What does `Meal.LUNCH.price()` return, and can `main` call `new Meal(10)`?

:::answer
`40`. `main` cannot call `new Meal(10)` because enum constructors are private.
:::

## Interview Q&A

:::qa
Why use an `enum` instead of `String` or `int` constants?
---
`enum` gives you compile-time type safety (rejecting typos and out-of-range numbers), readable logs, and the ability to attach fields and methods directly to each constant.
:::

:::qa
Is `==` safe for comparing `enum` values?
---
Yes. Each enum constant is a single instance per classloader (a normal app has one), and Java's reflection and serialization mechanisms preserve that singleton guarantee, so `==` compares the exact singleton reference and is `null`-safe (unlike calling `.equals()` on a potentially `null` variable).
:::

:::qa
Why should you never store `enum.ordinal()` in a database?
---
`ordinal()` is just the zero-based declaration order. Adding or reordering constants shifts later ordinals and silently corrupts existing persisted data. Store `name()` or an explicit ID field instead.
:::

:::qa
Can an `enum` extend a class or implement an interface?
---
An `enum` implicitly extends `java.lang.Enum`, so it cannot extend another class. However, it can implement one or more interfaces.
:::

:::qa
What does `values()` do on an `enum`, and why pair enums with `switch` expressions?
---
`EnumType.values()` is a compiler-generated static method returning a fresh array of all constants in declaration order. Pairing an enum with a `switch` expression gives you compile-time exhaustiveness checking without a `default` branch, so adding a new constant immediately highlights every `switch` that must handle it.
:::

### Say this in the interview:

- "A Java `enum` is a full class with a fixed set of `public static final` singleton instances that can hold `final` fields, methods, and private constructors."
- "Because each enum constant exists once per classloader, comparing enum values with `==` is null-safe and type-checked at compile time."
- "`EnumType.values()` returns all constants in declaration order, and an exhaustive `switch` expression over an enum requires no `default` branch."
