---
title: Enums
slug: enums
section: java-core
description: An enum defines a fixed set of named constants, where each constant is a singleton instance that can hold fields and methods.
tags: [enum, constants]
template: concept
---

## Why it matters

Storing a status or meal as a `String` lets typos like `"Lunch"` or `"lnch"` compile silently, while `int` codes (`1`, `2`) leave meaningless numbers in logs. An `enum` enforces a closed set of valid constants at compile time.

Where you'll see this in a real job: order statuses (`PENDING`, `PAID`, `SHIPPED`), HTTP/error codes, user roles, or plan tiers with attached pricing/limits.

## Definition

An **`enum`** is a special class representing a fixed, compile-time set of named singleton instances.
- **Type-safe constants:** Only declared constants exist; callers cannot call `new` to create extra ones.
- **Built-in helpers:** `toString()`/`name()` return the constant name; `ordinal()` returns its zero-based position; `valueOf("MON")` parses an exact uppercase name.
- **Fields & methods:** Constants can pass arguments to a `private` constructor to store `final` fields (`LUNCH(40)`).

## How it works

### 1. Comparing, Parsing, and the `ordinal()` Trap

- **Use `==` safely:** Because each constant has only one instance in memory, `today == Day.TUE` is both fast and `null`-safe.
- **Exact `valueOf()`:** `Day.valueOf("MON")` returns `Day.MON`, while `Day.valueOf("mon")` throws `IllegalArgumentException`.
- **Never persist `ordinal()`:** Reordering or inserting a constant shifts every subsequent `ordinal()` and silently corrupts stored database IDs. Persist `name()` or an explicit ID field instead.

### 2. Fields, Constructors, and Inheritance

Enum constructors are implicitly `private` and run once per constant when the enum loads. An `enum` can implement interfaces, but cannot `extends` a class because it implicitly extends `java.lang.Enum`.

### 3. `enum` vs `int` Code vs `String`

| | `enum` | `int` code | `String` |
| --- | --- | --- | --- |
| What it is | Fixed set of singleton objects | Raw number | Open text |
| Type safety | Compile-time checked | Any `int` compiles | Any typo compiles |
| Logs | Readable constant name | Opaque number | Readable, but typo-prone |
| Common pitfall | Persisting `ordinal()` as DB ID | Magic numbers in code | Case/spelling mismatches |

Which one should you pick? Use an `enum` for any closed domain list, and convert external `int`/`String` codes to an `enum` at your API boundary.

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

- `MON` is at position `0` and `TUE` is at `1`; `Day.valueOf("MON")` matches the exact constant name.

Next, each `Meal` constant carries its own `final int price` field via a private constructor.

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

- Keep the semicolon `;` after the constant list whenever fields or methods follow.

### Try it yourself

What does `Day.valueOf("TUE").ordinal()` return?

:::answer
It returns `1`. `Day.valueOf("TUE")` resolves to `Day.TUE`, which is at zero-based index `1` (`MON` is `0`).
:::

## Common mistakes

- **Persisting `ordinal()`:** Inserting or reordering constants shifts `ordinal()` and breaks stored records; store `name()` or an explicit code field.
- **Wrong case in `valueOf()`:** `"mon"` throws `IllegalArgumentException` when the constant is `MON`.
- **Missing `;` before fields:** When an enum declares fields or methods, a semicolon must follow the constant list.
- **Trying `new Meal(10)`:** Enum constructors are private and cannot be invoked externally.

## Summary

- An `enum` defines a closed, type-safe set of singleton constants.
- `==` is safe and preferred for comparing enum constants.
- `valueOf(String)` matches exact constant names and throws `IllegalArgumentException` on mismatches.
- Never store `ordinal()` in a database; store `name()` or a dedicated immutable field.
- Enum constants can hold `final` fields initialized by a private constructor and can implement interfaces.

Next, `Wrapper Classes` explains how Java boxes primitives (`int`) into objects (`Integer`) for collections and generics.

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
`enum` provides compile-time type safety (rejecting typos or out-of-range numbers), readable logs, and the ability to attach fields and behavior directly to each constant.
:::

:::qa
Is `==` safe for comparing `enum` values?
---
Yes. Each enum constant is a single JVM-wide instance, so `==` is both accurate and `null`-safe (unlike calling `.equals()` on a potentially `null` reference).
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
