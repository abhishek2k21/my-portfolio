---
title: Conditionals
slug: conditionals
section: java-core
description: Conditionals branch execution—if/else tests boolean expressions, while switch jumps to discrete case labels.
tags: [if, else, switch]
template: concept
---

## Why it matters

Imagine writing an age-check rule where anyone 18 or older can vote, and you accidentally type `age > 18` instead of `age >= 18`. Someone who is literally 18 gets turned away at the gate. Or picture a classic `switch` block on an order status where you forget one `break`—suddenly a single order fires both the "payment received" and "order cancelled" notifications.

Branching bugs are sneaky because the code compiles cleanly and looks fine at a glance. Once you understand *why* Java enforces strict `boolean` checks and how execution actually flows through `if` and `switch`, those boundary and fall-through bugs become easy to spot before they ever ship.

## Definition

A **conditional** lets your program choose one path of execution over another based on a condition.

In Java, **`if / else if / else`** evaluates `boolean` expressions from top to bottom and runs only the first branch that evaluates to `true`. **`switch`** takes a single discrete value (like an `int`, `String`, or `enum`), jumps straight to the matching `case` label, and keeps running until it hits a `break`.

## How it works

### Why Java refuses anything except `boolean` inside `if (...)`

Wait—if you have ever written C or JavaScript, you might be used to writing `if (1)` or `if (count)` and having non-zero numbers count as "true." Try `if (age)` or `if (age = 18)` in Java and the compiler immediately rejects it.

Why? Because in Java, `if (age = 18)` is almost always a typo for `if (age == 18)`. By forcing the condition inside `if (...)` to strictly evaluate to `boolean`, Java catches accidental assignment bugs at compile time instead of letting them silently corrupt your logic at runtime.

Always wrap your `if` and `else` bodies in `{ }` braces, even for a single line. If someone adds a second indented line later without braces, Java runs that second line unconditionally outside the `if`.

### Ordering `else if` chains from narrowest to broadest

Let's trace what happens step by step in an `else if` chain. Java checks conditions strictly from top to bottom and **stops at the very first `true` match**—it never even looks at the branches below it.

Because of that, you must put narrower, stricter conditions first. If you check `marks >= 40` before `marks >= 75`, a student scoring `90` matches `>= 40` on the very first check and exits the chain. The `>= 75` merit branch becomes dead code.

### Why `switch` falls through without `break`

Under the hood, a classic `switch` behaves like a jump table: Java computes the value once, jumps directly to the matching `case` label, and then executes statements **sequentially downward**. The `case` label is only an entry point, not a wall.

That is why omitting `break` causes **fall-through**—execution simply slides right into the next `case` and runs it too. Unless you intentionally want two cases to share the exact same logic, put `break;` at the end of every case and add a `default` branch at the bottom as a safety net.

| | `if / else if` | `switch` |
| --- | --- | --- |
| What it tests | Any `boolean` expression | One discrete value (`int`, `String`, `enum`) |
| Syntax | `if (age >= 18) { } else if (age >= 13) { }` | `switch (day) { case 2: ... break; }` |
| Best for | Ranges and combined logic (`&&`, `\|\|`) | Exact status codes, day numbers, commands |
| Common pitfall | Broad condition before narrow one | Missing `break` causing fall-through |

In practice, reach for `if / else if` whenever you are testing ranges (`marks >= 75`) or combining conditions with `&&` and `||`. Use `switch` when you are routing one variable against a fixed list of exact labels.

## Example

First, read an age from input and branch with `if / else` (`stdin: 17`).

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

`17 >= 18` evaluates to `false`, so Java skips the `if` block and executes `else`.

Next, route a discrete `day` number with `switch` and `break`.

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

`day` jumps straight to `case 2`, prints `"Tuesday: paneer"`, and hits `break` so `default` does not run.

Finally, see how a nested `if` compares with the ternary operator `? :` for picking a quick value.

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

Here `74 >= 40` is `true`, so Java enters the outer block, checks `74 >= 75` (`false`), and runs the inner `else`.

### Try it yourself

`age` is `18` and the check is `if (age > 18)` with `"Not yet"` in `else`. What prints?

:::answer
`"Not yet"` prints, because `>` excludes `18`. Use `>= 18` to include `18`.
:::

## Common mistakes

- Writing `if (age = 18)` instead of `if (age == 18)`—assignment inside `if` fails to compile because it does not produce a `boolean`.
- Placing a broad condition like `marks >= 40` before a narrower one like `marks >= 75`, which makes the merit branch unreachable.
- Forgetting `break` at the end of a `switch` case and letting execution fall through into the next case.
- Skipping `{ }` braces on single-line `if` blocks, which causes bugs as soon as someone adds a second line.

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
