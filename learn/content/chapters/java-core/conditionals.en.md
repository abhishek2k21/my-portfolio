---
title: Conditionals
slug: conditionals
section: java-core
description: A conditional chooses which lines run. if and else are two paths. switch picks one labelled path.
tags: [if, else, switch]
template: concept
---

## Why it matters

Writing an age check with `>` instead of `>=` turns away someone who is exactly 18, and forgetting `break` inside a `switch` causes it to spill into the next case—like a notification service sending both "paid" and "cancelled" messages to the same customer.

In interviews, you are expected to explain `if` vs `switch`, why Java conditions must be strictly `boolean` (never an `int`), and how `switch` fall-through works. One wrong symbol changes who gets in.

## Definition

A **conditional** chooses which block of code runs based on a `boolean` check. `if` runs its block only when the condition is `true`, and `else` runs when it is `false`.

`switch` jumps directly to the `case` matching a single value, and `break` stops it from falling into the next `case`. Only the chosen path runs.

Tiny example: `if (age >= 18)` picks the voting message, because `>=` evaluates to the `boolean` that `if` expects.

## How it works

### if and else

The condition inside `if (...)` must evaluate to a `boolean`: `age >= 18` is a boolean test, whereas `age = 18` is an assignment and won't compile inside `if`.

Always wrap the block in curly braces `{ }`, even for a single line—omitting braces makes it dangerously easy for a second line added later to silently run outside the `if`.

`else if` chains additional checks when earlier ones are `false`, and a final `else` catches anything left over. Only **one** branch in an `if / else if / else` chain ever runs. Because Java checks them top-to-bottom, **order matters**: putting `age >= 13` before `age >= 18` sends an 18-year-old into the first branch so they never reach the second. Put the narrower condition first.

### switch

`switch (day)` compares `day` against each `case` label and jumps straight to the matching one. Without a `break` at the end of a `case`, execution **falls through** into the next `case` and runs its code too.

In classic `switch` statements, always put `break` at the end of each case unless you intentionally want fall-through (later, we'll cover modern switch expressions that don't fall through). `default` runs when no `case` matches, acting as a clean fallback.

Use classic `switch` for exact `int` or `String` values—never for ranges like *"age between 18 and 60"*, which belong in `if / else if`.

Where you'll see this in a real job: an order-status `switch` missing a `break` sends customers the *"cancelled"* email right after *"order confirmed"*.

### if, else if, and switch

| | if / else if | switch |
| --- | --- | --- |
| What it is | Tests a boolean, then another if the first was false | Jumps to the case that matches one value |
| Syntax | `if (age >= 18) { } else if (age >= 13) { }` | `switch (day) { case 2: ... break; }` |
| When to use | Ranges, and conditions joined with `&&` / `\|\|` | A day code, a status, one of a few exact values |
| Performance or memory | Tests in order; later tests are skipped | Direct jump; clean for discrete labels |
| Common pitfall | Putting a broad test before a narrow one | Forgetting `break`, causing fall-through |

Which one should I pick? Use `if` for ranges or combined conditions (`&&` / `||`), and `switch` when one variable maps to a few exact labels. Remember that classic `switch` is a jump table, not isolated blocks—which is why `break` is required.

## Example

This program reads an age and decides whether the person can vote. Guess the output when the input is `17`.

```java VoteGate.java run stdin:17
import java.util.Scanner;

public class VoteGate {
    public static void main(String[] args) {
        // One test picks exactly one branch
        Scanner scanner = new Scanner(System.in);
        int age = scanner.nextInt();
        if (age >= 18) {
            System.out.println("You can vote");
        } else {
            System.out.println("Not yet");
        }
    }
}
```

**Expected output**

```output
Not yet
```

`nextInt()` stores `17`. Because `17 >= 18` is `false`, Java skips the `if` block and runs the `else` block instead. Even though both print statements live in the file, only the matching branch runs—typing `18` runs the first branch and skips `else`.

Next, a hostel mess board maps a day number to a menu using `switch`. Guess the output when `day` is `2`.

```java MessMenu.java run
public class MessMenu {
    public static void main(String[] args) {
        // switch picks a block by the day number
        int day = 2;
        switch (day) {
            case 1:
                System.out.println("Monday: rajma");
                break;
            case 2:
                System.out.println("Tuesday: paneer");
                break;
            default:
                System.out.println("Check the board");
                break;
        }
    }
}
```

**Expected output**

```output
Tuesday: paneer
```

`day` matches `case 2`, prints `"Tuesday: paneer"`, and hits `break` to exit the `switch`. If you removed the `break` after `case 2`, execution would fall through into `default` and print `"Check the board"` as well. `default` handles any day number that doesn't match an explicit `case`.

### Try it yourself

`age` is `18` and the condition is written as `if (age > 18)`, with `"Not yet"` in the `else` block. What prints?

:::answer
`"Not yet"` prints, because `>` is strict and does not include `18`. Using `>= 18` includes `18` itself—one wrong comparison symbol changes the boundary.
:::

In this nested example, `74` passes the outer check (`>= 40`) and fails the inner check (`>= 75`), so the inner `else` runs. The ternary expression at the bottom checks the same pass condition in a single line.

```java NestedGate.java run
public class NestedGate {
    public static void main(String[] args) {
        // The inner test runs only when the outer one is true
        int marks = 74;
        if (marks >= 40) {
            if (marks >= 75) {
                System.out.println("pass with merit");
            } else {
                System.out.println("pass");
            }
        } else {
            System.out.println("fail");
        }
        String result = marks >= 40 ? "pass" : "fail";
        System.out.println(result);
    }
}
```

**Expected output**

```output
pass
pass
```

The inner `if` runs only when the outer condition is `true`, whereas the ternary operator `? :` is best kept for picking between two simple values in one expression.

## Common mistakes

- Using `=` inside an `if` condition instead of `==` or `>=`: `=` is assignment, not comparison.
- Placing a wide condition before a narrow one in an `if / else if` chain, causing the narrow branch to be unreachable.
- Forgetting `break` inside a classic `switch`, causing execution to fall through into subsequent cases.
- Omitting curly braces `{ }` on `if` blocks and assuming a second indented line still belongs to the `if`.

## Summary

- **Choice:** A conditional executes one matching branch and skips the others based on a `boolean` check or a `switch` value.
- **`if`:** Runs its block when the `boolean` condition in parentheses is `true`.
- **`else` and `else if`:** `else if` tests another condition when earlier ones were `false`, and `else` catches everything remaining.
- **`switch`:** Jumps to the matching `case`, and `break` prevents falling through into the next case.
- **`default`:** Handles any value not listed in a `case` (use `if / else if` for ranges).

Next, you will learn **loops**, which let you repeat a block of code many times instead of running it just once.

## Practice

1. Age 20 should be allowed to vote, but the code says `if (age > 20)`. What do you change, and what happens for age 20 right now?

:::answer
Change `>` to `>=`. Right now, `20 > 20` evaluates to `false`, so age 20 falls into the `else` branch while 21 passes.
:::

2. On day 1, a `switch` prints both Monday and Tuesday. What is missing?

:::answer
A `break;` statement at the end of `case 1`. Without `break`, execution falls straight into `case 2` and runs Tuesday's print statement too.
:::

## Interview Q&A

:::qa
What is the difference between if and switch?
---
`if` evaluates any `boolean` expression—making it right for ranges and combined conditions using `&&` and `||`—whereas `switch` jumps to a `case` matching a single discrete value (like a day code or status).
:::

:::qa
What is fall-through?
---
In a classic `switch`, once a `case` matches, execution continues sequentially into the following cases until it hits a `break` or `return`. That behaviour is called fall-through; it is occasionally intentional, but usually a bug when `break` is forgotten. (Modern switch expressions, covered later, do not fall through.)
:::

:::qa
Can the condition of an if statement be an int?
---
No. Java strictly requires a `boolean` inside `if (...)`, so `if (age)` where `age` is an `int` fails to compile—you must write an explicit comparison like `if (age >= 18)`.
:::

:::qa
Does else if always run after if?
---
No. `else if` is only evaluated when all preceding `if` and `else if` conditions were `false`. As soon as one branch is `true`, the rest of the chain is skipped.
:::

:::qa
Where does default sit in a switch, and is it required?
---
`default` is optional and is conventionally placed at the end of the `switch` (with its own `break`) to handle unexpected values. Without `default`, an unmatched value simply does nothing.
:::
