---
title: Conditionals
slug: conditionals
section: java-core
description: Conditionals branch execution—if/else tests boolean expressions, while switch jumps to discrete case labels.
tags: [if, else, switch]
template: concept
---

## Why it matters

Writing `age > 18` instead of `age >= 18` rejects someone who is exactly 18, and missing a `break` in a classic `switch` causes fall-through—like a notification service sending both "paid" and "cancelled" emails for one order.

Where you'll see this in a real job: request validation, role/status routing, and avoiding silent boundary (`>` vs `>=`) or fall-through bugs.

## Definition

A **conditional** selects which block of code executes:
- **`if / else if / else`** evaluates `boolean` expressions top-to-bottom and runs the first matching branch.
- **`switch`** jumps directly to a matching `case` label for one discrete value, stopping at `break`.

## How it works

### 1. `if / else if / else` (Boolean Conditions & Order)

Java strictly requires a `boolean` inside `if (...)`—writing `if (age = 18)` or `if (age)` fails to compile. Always wrap blocks in `{ }` so added lines don't silently escape the condition.

Because `else if` checks run top-to-bottom and stop at the first match, **put narrower conditions first**: checking `age >= 13` before `age >= 18` makes the `>= 18` branch unreachable.

### 2. `switch` & Fall-Through

In a classic `switch`, omitting `break` causes execution to **fall through** into the next `case` and run it too. Always end each case with `break` (unless fall-through is intentional) and include `default` as a fallback.

### 3. `if / else if` vs `switch`

| | `if / else if` | `switch` |
| --- | --- | --- |
| What it tests | Any `boolean` expression | One discrete value (`int`, `String`, `enum`) |
| Syntax | `if (age >= 18) { } else if (age >= 13) { }` | `switch (day) { case 2: ... break; }` |
| Best for | Ranges and combined logic (`&&`, `\|\|`) | Exact status codes, day numbers, commands |
| Common pitfall | Broad condition before narrow one | Missing `break` causing fall-through |

Which one should you pick? Use `if` for ranges or `&&`/`||` combinations; use `switch` when matching one variable against exact labels.

## Example

First, read an age and branch with `if / else` (`stdin: 17`).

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

- `17 >= 18` is `false`, so Java skips the `if` block and runs `else`.

Next, route a discrete `day` code with `switch` and `break`.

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

- `day` matches `case 2`, prints, and hits `break` so `default` doesn't run.

Finally, compare nested `if` with the ternary operator `? :` for simple value selection.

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

- `74 >= 40` is `true`, `74 >= 75` is `false`, so the inner `else` runs.

### Try it yourself

`age` is `18` and the check is `if (age > 18)` with `"Not yet"` in `else`. What prints?

:::answer
`"Not yet"` prints, because `>` excludes `18`. Use `>= 18` to include `18`.
:::

## Common mistakes

- **Using `=` instead of `==` inside `if`:** `=` assigns a value and fails to compile as a boolean test.
- **Broad condition before narrow one:** Putting `marks >= 40` before `marks >= 75` makes merit unreachable.
- **Forgetting `break` in `switch`:** Execution falls through into subsequent cases.
- **Omitting `{ }` braces:** A second indented line added later runs unconditionally outside the `if`.

## Summary

- Conditionals execute only the matching branch and skip all others.
- `if (...)` strictly requires a `boolean` expression—never an `int` or assignment.
- In `if / else if` chains, order narrower conditions before broader ones.
- Classic `switch` matches exact values and requires `break` at each `case` to prevent fall-through.
- `default` handles any value not matched by an explicit `case`.

Next, you will repeat blocks of code automatically using **loops** (`for` and `while`).

## Practice

1. On `day = 1`, a `switch` prints both Monday and Tuesday. What is missing?

:::answer
A `break;` statement at the end of `case 1`. Without `break`, execution falls through into `case 2`.
:::

## Interview Q&A

:::qa
When should you use if vs switch?
---
Use `if / else if` for ranges and compound boolean conditions (`&&`, `||`). Use `switch` when branching on one variable against discrete exact values (like status codes or enums).
:::

:::qa
What is switch fall-through?
---
In a classic `switch`, once a `case` matches, execution continues into the following cases until it hits `break` or `return`. Missing `break` is a common source of duplicate-action bugs.
:::

:::qa
Can an if condition in Java be an int?
---
No. Java strictly requires a `boolean` expression in `if (...)`; `if (count)` fails to compile unless written as `if (count > 0)`.
:::

:::qa
Is default required in a switch?
---
No, `default` is optional, though recommended at the end to handle unexpected values cleanly.
:::
