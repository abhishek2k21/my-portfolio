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

The gate reads an age. Guess the output when the typed age is 17.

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

`nextInt` stores 17. `17 >= 18` is false, so the `if` block is skipped and `else` runs. Both messages sitting in the file does not mean both run. Only the block whose test is true this time runs. Type 18 and the first message appears. Both messages are in the file. One runs. That is the point.

The mess board uses a day number. Guess the line when `day` is 2.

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

`day` matches `case 2`. The paneer line prints. `break` leaves the switch. Monday's case stays in the file, but this run never reaches it. Monday is not printed. Remove the `break` after paneer and the program also prints "Check the board", because fall-through keeps going. `default` is not a second plate. It is the path for day 3, 9, or any number you did not name.

### Try it yourself

`age` is 18 and the first test is `if (age > 18)`. If the else says "Not yet", what prints?

:::answer
"Not yet". `>` does not include 18. In this example the voting age is `>= 18`. One symbol changes the path. Read the operator before you blame `else`.
:::

74 is at least 40, and it is not yet 75, so the inner `else` runs. The ternary asks the same pass question in one expression.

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

The outer test runs first. The inner test runs only for a value that is already inside. The ternary is the short form from the operators chapter, for one value, not for nesting blocks.

## Common mistakes

- Using `=` inside the condition. You wanted a comparison such as `==` or `>=`.
- Testing a wide range first, so the narrow block is never reached.
- Forgetting `break` in a `switch` and printing every case after the match.
- Dropping the braces and assuming the next line is still inside the `if`. It is not.

## Summary

- **Choice.** A conditional runs one block and skips the rest, based on a boolean or a matched case.
- **if.** If the test in parentheses is true, the next block runs.
- **else.** `else` runs when the `if` test was false. `else if` tries one more test.
- **switch.** `switch` starts at the matching `case`. `break` stops fall-through.
- **default.** `default` catches values you did not list. Ranges are still `if`.

Next, a block can run many times instead of once. That repeat is a loop. The choice from this chapter can sit inside it later.

## Practice

1. Age 20 should be allowed to vote. The code says `if (age > 20)`. What do you change, and what does 20 do today?

:::answer
If 20 is enough, change `>` to `>=`. Today 20 fails the test and takes the other branch. 21 would pass. The rest of the program can be fine when the boundary is wrong.
:::

2. On day 1 the `switch` prints Monday and also Tuesday. What is missing?

:::answer
`break` after Monday's print. Without it, execution falls into Tuesday's case and prints that too. Put `break` before `case 2`. If the day really was 1, `default` is not the cause.
:::

## Interview Q&A

:::qa
What is the difference between if and switch?
---
`if` tests a boolean, so it can write ranges and conditions with `&&` and `||`. `switch` matches one value to labelled cases. Use `switch` for a day code or a status. Use `if` for "age at least 18" or "fee paid and photo matches."
:::

:::qa
What is fall-through?
---
In a classic `switch`, after a match the JVM keeps going into the next case until you `break` or `return`. That is fall-through. It can be deliberate, and in a menu it is usually a bug. The newer switch expression, a later chapter, does not fall through.
:::

:::qa
Can the condition of an if be an int?
---
No. It must be a `boolean`. When `age` is an `int`, `if (age)` does not compile. Write `if (age >= 18)`. Some languages treat 0 as false. Java does not.
:::

:::qa
Does else if always run after if?
---
No. `else if` runs when the earlier tests were false and its own test is true. If the first `if` ran, the rest of the chain is skipped. Order the tests so the first true one is the path you want.
:::

:::qa
Where does default sit, and is it required?
---
`default` is optional. Put it where a reader expects "none of these," often at the end, and `break` like the others. Without `default`, a value with no case does nothing. In a menu, doing nothing is often worse than "check the board."
:::
