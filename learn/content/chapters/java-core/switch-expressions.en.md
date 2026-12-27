---
title: Switch expressions
slug: switch-expressions
section: java-core
description: Switch expressions use arrow syntax (->) and yield to return a single value without classic fall-through bugs.
tags: [switch, yield, enum]
template: concept
---

## Why it matters

In a classic colon `switch`, forgetting a single `break` doesn't cause a compile error—instead, execution silently falls straight into the next `case` and overwrites your variable. On top of that, you had to declare a mutable temporary variable *before* the `switch` and assign it inside every branch. Java 14's switch expressions fix both problems: arrow arms (`->`) run one branch and exit immediately, and the `switch` itself evaluates to a value you can assign directly.

## Definition

A **switch expression** evaluates a selector and returns a single value using `case X -> ...` arms.

Unlike the old colon `switch` statement, each `->` arm executes only its own right-hand side and exits immediately—there is **no fall-through** and no `break` needed. If a branch needs multiple statements inside `{ ... }`, you hand back the branch's result with `yield` (whereas `return` inside a switch expression block is legal when you want to exit the enclosing method early). Because a switch expression must produce a value in every scenario, the compiler enforces **exhaustiveness**: every possible input must be handled—with `default` (for `int` or `String`), by listing every constant of an `enum`, or by covering all cases of a `boolean`, `sealed` hierarchy, or total pattern.

## How it works

### Arrow arms, `yield`, and how `javac` checks completeness

Let's trace how the compiler handles an arrow switch. First, you can group multiple matching labels on one line with commas (`case 10, 9 -> "A";`). Next, the entire `switch` sits on the right-hand side of `=`, ending with a semicolon `;` after the closing brace.

```java
String grade = switch (marks / 10) {
    case 10, 9 -> "A";
    case 8 -> "B";
    default -> { yield "C"; } // yield returns the switch value, not return
};
```

Wait—why does Java have `yield` instead of reusing `return`? Because `return` is legal inside a switch block arm, but it exits the *enclosing method* altogether, whereas `yield` only hands a value back from the `switch` block so the method keeps running. In Java 21+, you can also write `case null ->` (or `case null, default ->`) to handle a `null` selector inside the `switch` instead of throwing a `NullPointerException`. Also watch out for two rules: never mix `:` and `->` inside the same `switch`, and remember that `86 / 10` is integer division, so `javac` emits an `idiv` instruction that truncates `8.6` to `8` and jumps to `case 8`.

### Classic `switch` vs. arrow `switch` vs. `yield`

| | Arrow switch (`->`) | Classic switch (`:`) | `yield` block |
| --- | --- | --- | --- |
| What it is | Single-arm value expression | Statement with fall-through | Multi-line expression arm |
| Syntax | `case 8 -> "B"` | `case 8: ... break;` | `default -> { yield "C"; }` |
| Fall-through | Never | Yes, if `break` is missing | Never |
| Common pitfall | Missing `default` on `int` | Forgetting `break` | Using `return` when you meant `yield` |

Here's a huge win with `enum`s: when you list every constant in an `enum` switch, deliberately **leave out `default`**. Why? Because if a teammate adds a new constant like `WED` to `enum Day` six months from now, `javac` will immediately fail the build at every exhaustive `switch (day)` that omits `default` until you explicitly decide what `WED` should return.

## Example

First, map `marks` to a letter grade using an arrow switch expression and `yield`.

```java GradeSwitch.java run
public class GradeSwitch {
    public static void main(String[] args) {
        // the arrow form returns one value
        int marks = 86;
        String grade = switch (marks / 10) {
            case 10, 9 -> "A";
            case 8 -> "B";
            default -> {
                yield "C";
            }
        };
        System.out.println(grade);
    }
}
```

**Expected output**

```output
B
```

Next, switch exhaustively over all constants of `enum Day` without a `default` branch.

```java DaySwitch.java run
public class DaySwitch {
    public static void main(String[] args) {
        // every constant is named, so there is no default
        Day day = Day.TUE;
        String meal = switch (day) {
            case MON -> "rice";
            case TUE -> "dal";
        };
        System.out.println(meal);
    }
}

enum Day { MON, TUE }
```

**Expected output**

```output
dal
```

### Try it yourself

`marks` is `86`. What does `marks / 10` select, and what is printed?

:::answer
It selects `8` (integer division truncates `86 / 10` to `8`) and prints `B`, without falling through to `default`.
:::

## Common mistakes

- Forgetting `break` in a classic `:` switch, which silently falls through into the next case and corrupts the result.
- Mixing `:` and `->` labels inside the same `switch`, which the compiler rejects immediately.
- Confusing `return` with `yield` inside a `{ ... }` switch arm—`return` is legal in a switch block arm, but it exits the enclosing method instead of producing a value for the `switch` expression.
- Leaving out `default` when switching over `int` or `String` as an expression; `default` can be omitted only when every possible value of the selector is covered (such as all `enum` constants, both `boolean` values, all `sealed` subtypes, or a total pattern).

## Summary

- Arrow switch expressions (`case 8 -> "B"`) return a value directly and never fall through.
- Comma-separated labels (`case 10, 9 -> "A"`) match multiple constants in one arm.
- Use `yield` to return a value from a multi-statement `{ ... }` block arm.
- Exhaustive `enum` switches can omit `default` so new constants are caught at compile time.
- Integer division (`86 / 10`) truncates to `8`, matching `case 8` rather than `case 9`.

## Practice

1. `marks` is `86` and the switch tests `marks / 10` with `case 8 -> "B"`. What is printed, and does `default` run?

:::answer
`B`. `default` does not run because arrow arms never fall through.
:::

2. `Day.TUE` switches to `"rice"` on `MON` and `"dal"` on `TUE`, with no `default` branch. What is printed, and why is `default` optional?

:::answer
`dal`. Every `Day` constant is listed, so the compiler verifies exhaustiveness without `default`.
:::

## Interview Q&A

:::qa
Why does the arrow form not need break?
---
Each `->` arm executes only its own expression or block and immediately exits the `switch`, eliminating classic fall-through bugs.
:::

:::qa
What is yield used for?
---
`yield` returns a value from a multi-statement `{ ... }` block inside a switch expression arm. Unlike `return`, which exits the enclosing method, `yield` produces the result of the `switch`.
:::

:::qa
When can you omit default in a switch expression?
---
When every possible value of the selector type is covered—such as listing all constants of an `enum`, both `boolean` values, a total pattern, or all permitted subtypes of a `sealed` type (sealed types are covered in detail in ch55—just recognize the name for now).
:::

:::qa
Why does 86 produce grade B instead of A?
---
`86 / 10` performs integer division, which truncates the remainder to `8` and matches `case 8 -> "B"`.
:::

### Say this in the interview:

- "A `switch` expression produces a value, uses `case X ->` arrows without fall-through, and must be exhaustive across all inputs."
- "Inside a multi-line `{ ... }` arrow block, `yield` produces the switch expression's value, whereas `return` exits the enclosing method altogether."
- "Java 21 switch supports `case null ->` directly instead of throwing `NullPointerException` before entering the switch."
