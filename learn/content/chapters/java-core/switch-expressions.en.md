---
title: Switch expressions
slug: switch-expressions
section: java-core
description: Switch expressions use arrow syntax (->) and yield to return a single value without classic fall-through bugs.
tags: [switch, yield, enum]
template: concept
---

## Why it matters

In a classic colon `switch`, a single missing `break` silently falls through into the next case and corrupts results. Arrow switch expressions (`->`) evaluate one arm, never fall through, and return a value directly—while letting the compiler enforce exhaustiveness on `enum`s.

Where you'll see this in a real job: mapping HTTP status categories, fee tiers, or `enum` state transitions cleanly into a single value.

## Definition

A **switch expression** evaluates to a single value using `case X -> ...` arms.
- **No fall-through:** Each `->` arm runs and exits the `switch` immediately (no `break` needed).
- **`yield`:** Returns a value from a multi-statement `{ ... }` block arm (never use `return` there).
- **Exhaustive:** Must cover every value—either via `default` (for `int`/`String`) or by listing every `enum` constant.

## How it works

### 1. Arrow Syntax, Multiple Labels & `yield`

You can combine labels with commas (`case 10, 9 -> "A"`) and assign the `switch` result directly to a variable. When an arm needs a `{ ... }` block, end it with `yield`:

```text
String grade = switch (marks / 10) {
    case 10, 9 -> "A";
    case 8 -> "B";
    default -> { yield "C"; } // yield returns the switch value, not return
};
```

Never mix `:` and `->` inside the same `switch`, and remember that integer division (`86 / 10`) truncates to `8`.

### 2. Exhaustiveness: `int` vs. `enum`

| | Arrow switch (`->`) | Classic switch (`:`) | `yield` block |
| --- | --- | --- | --- |
| What it is | Single-arm value expression | Statement with fall-through | Multi-line expression arm |
| Syntax | `case 8 -> "B"` | `case 8: ... break;` | `default -> { yield "C"; }` |
| Fall-through | Never | Yes, if `break` is missing | Never |
| Common pitfall | Missing `default` on `int` | Forgetting `break` | Using `return` instead of `yield` |

For `enum` switches, omitting `default` when all constants are listed is a best practice: adding a new enum constant later produces a compile error until every switch handles it.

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

- **Forgetting `break` in classic `:` switches:** Causes accidental fall-through into the next case.
- **Mixing `:` and `->`:** Java rejects mixing colon and arrow labels in the same `switch`.
- **Using `return` instead of `yield`:** `return` exits the enclosing method, not the `switch` expression.
- **Omitting `default` on `int`/`String` switches:** Switch expressions must be exhaustive; only `enum`s (or `sealed` types) can omit `default` when all cases are listed.

## Summary

- Arrow switch expressions (`case 8 -> "B"`) return a value directly and never fall through.
- Comma-separated labels (`case 10, 9 -> "A"`) match multiple constants in one arm.
- Use `yield` to return a value from a multi-statement `{ ... }` block arm.
- Exhaustive `enum` switches can omit `default` so new constants are caught at compile time.
- Integer division (`86 / 10`) truncates to `8`, matching `case 8` rather than `case 9`.

Next, `Text blocks` lets you write clean multi-line JSON, SQL, and HTML literals without `\n` escapes.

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
When every possible value of the selector type is covered—such as listing all constants of an `enum` or all permitted subtypes of a `sealed` type.
:::

:::qa
Why does 86 produce grade B instead of A?
---
`86 / 10` performs integer division, which truncates the remainder to `8` and matches `case 8 -> "B"`.
:::