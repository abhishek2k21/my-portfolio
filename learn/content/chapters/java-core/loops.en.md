---
title: Loops
slug: loops
section: java-core
description: A loop repeats a block while a condition stays true. for carries its own counter. while checks a condition you update yourself.
tags: [for, while, loops]
template: concept
---

## Why it matters

Copying and pasting the same print line three times turns into twenty bugs the day the wording changes and you forget to update one copy.

Even worse, a `while` loop that forgets to update its condition never exits—leaving a request thread spinning on the CPU until someone kills the process.

In interviews, you are expected to explain the three parts of `for`, why a `while` loop can run forever, and off-by-one bugs (`<` vs `<=`). Missing the last row in an invoice report isn't a minor style nit—it's a missing invoice.

## Definition

A **loop** repeats a block of code as long as a condition remains `true`. `for` packs its own counter (start, condition, and update) right into the header, while `while` repeats as long as a condition you update inside the body stays `true`.

The moment the condition turns `false`, Java exits the loop and moves to the next statement below it.

Tiny example: `for (int over = 1; over <= 3; over++)` runs the body three times with `over` equal to `1`, `2`, and `3`.

## How it works

### The three parts of for

`for (int over = 1; over <= 3; over++)` has three parts separated by semicolons: **initialization** (`int over = 1`, which runs once at the start), **condition** (`over <= 3`, checked before every pass), and **update** (`over++`, which runs after each pass of the body).

After the third pass, `over` becomes `4`, `4 <= 3` evaluates to `false`, and the loop stops.

Use `for` whenever you know how many times to iterate. You'll start at `0` when walking array indexes in the next chapter, and at `1` for human labels like `"Over 1"`.

### while, and the update you must not forget

`while (cups <= 3)` checks the condition before entering the body—if it is `false` initially, the body never runs at all. Inside the body, you must update whatever the condition depends on (such as `cups = cups + 1;`). Forget that update and `cups` stays `1` forever, creating an **infinite loop**.

`do-while` runs the body once *before* checking the condition at the bottom; only use it when you genuinely need *"run at least once"*.

Inside any loop, `break` exits the loop immediately, while `continue` skips the rest of the current pass and jumps to the next check/update. Keep conditions clean so you rarely need either.

Where you'll see this in a real job: a billing job loops over unpaid invoices, and an accidental infinite loop in a request thread pins the CPU at 100% until the server is restarted.

### for, while, do-while, and the enhanced for

| | for | while | do-while | enhanced for |
| --- | --- | --- | --- | --- |
| What it is | Count in the header | Test you update yourself | Body once, then the test | Each value, no index |
| Syntax | `for (int i = 0; i < n; i++)` | `while (cups <= 3)` | `do { } while (cups <= 3);` | `for (int mark : marks)` |
| When to use | You know the count | Stop on an event, not a count | Must run at least once even if initially false | You need every element without its index |
| Performance or memory | Same as a counted while | Easy to forget the update | One extra pass when test starts false | No index variable; cannot overwrite by index |
| Common pitfall | `<` vs `<=` drops or adds a row | Infinite loop | Missing `;` after `while (...)` | Cannot see `i` to write `marks[i]` |

Which one should I pick? Use `for` for a known count, `while` when stopping depends on an event (like user input), `do-while` only when the body must execute once first, and the enhanced `for` (`for (int mark : marks)`) for arrays/collections when you don't need the index.

## Example

Suppose a scorer needs labels for three overs. Guess the output before reading on: three lines, numbered 1, 2, and 3.

```java Overs.java run
public class Overs {
    public static void main(String[] args) {
        // The counter moves, the body repeats
        for (int over = 1; over <= 3; over++) {
            System.out.println("Over " + over);
        }
    }
}
```

**Expected output**

```output
Over 1
Over 2
Over 3
```

`over` starts at `1`, prints, and increments to `2` and `3`. After `Over 3`, `over++` makes `4`, `4 <= 3` evaluates to `false`, and the loop exits. Changing `<=` to `<` would drop `Over 3`.

Next, a chai counter uses a `while` loop. Guess the output lines.

```java ChaiCount.java run
public class ChaiCount {
    public static void main(String[] args) {
        // while checks the condition before each cup
        int cups = 1;
        while (cups <= 3) {
            System.out.println(cups);
            cups = cups + 1;
        }
    }
}
```

**Expected output**

```output
1
2
3
```

Unlike a `for` loop, `cups` is declared before the `while` loop. Each pass prints `cups` and increments it until `cups` hits `4` and `4 <= 3` is `false`. Moving `cups = cups + 1;` above `println` would skip `1` and print `4` instead—statement order inside the loop body matters.

### Try it yourself

If the `while` body prints `cups` and never updates it, what does the program do?

:::answer
It prints `1` forever (an infinite loop) until you terminate the process, because `cups <= 3` remains `true`. Every `while` loop needs an update inside the body that can eventually make its condition `false`.
:::

In this `do-while` example, `cups` starts at `4` even though the condition checks `<= 3`. Guess what prints.

```java DoWhileDemo.java run
public class DoWhileDemo {
    public static void main(String[] args) {
        // The body runs once before the test
        int cups = 4;
        do {
            System.out.println(cups);
            cups = cups + 1;
        } while (cups <= 3);
    }
}
```

**Expected output**

```output
4
```

A regular `while` loop with `cups = 4` would print nothing, whereas `do-while` executes the body once, prints `4`, sees that `5 <= 3` is `false`, and stops.

In a nested loop, the inner loop finishes an entire row before the outer counter advances to the next row.

```java TimesTable.java run
public class TimesTable {
    public static void main(String[] args) {
        // The inner loop finishes one row before the outer moves on
        for (int row = 1; row <= 2; row++) {
            for (int col = 1; col <= 3; col++) {
                System.out.print(row * col);
                System.out.print(" ");
            }
            System.out.println();
        }
    }
}
```

**Expected output**

```output
1 2 3 
2 4 6 
```

A sentinel loop reads marks until `-1` arrives—`-1` acts as the stop signal and is not added to `sum`.

```java SentinelSum.java run stdin:10|20|-1
import java.util.Scanner;

public class SentinelSum {
    public static void main(String[] args) {
        // -1 is the signal to stop, not a mark to add
        Scanner scanner = new Scanner(System.in);
        int sum = 0;
        int value = scanner.nextInt();
        while (value != -1) {
            sum = sum + value;
            value = scanner.nextInt();
        }
        System.out.println(sum);
    }
}
```

**Expected output**

```output
30
```

Finally, `continue` skips the rest of the current iteration (`3` is skipped), while `break` exits the loop before `5` is printed.

```java BreakDemo.java run
public class BreakDemo {
    public static void main(String[] args) {
        // break leaves the loop; continue skips the rest of this pass
        for (int n = 1; n <= 5; n++) {
            if (n == 3) {
                continue;
            }
            if (n == 5) {
                break;
            }
            System.out.println(n);
        }
    }
}
```

**Expected output**

```output
1
2
4
```

(Using a word like `"quit"` as a sentinel requires `String` comparison, which we cover in the Strings chapter—`-1` keeps this example focused on `int` and `while`.)

## Common mistakes

- Writing `over < 3` when you want overs 1, 2, and 3: `< 3` stops before `3`.
- Forgetting the update inside a `while` loop, creating an infinite loop that freezes the program.
- Resetting a counter inside the loop body instead of initializing it once before or in the `for` header.
- Updating the loop counter inside the `for` body *and* in the `for` header, causing it to jump by two and skip iterations.

## Summary

- **Repeat:** A loop repeats a block while its condition is `true`, then moves to the code below.
- **`for`:** Runs initialization once, checks the condition before each pass, and runs the update after each pass.
- **`while`:** Checks the condition first; you are responsible for updating the variable inside the body so the loop can end.
- **Bounds:** `<= 3` includes `3`, while `< 3` stops at `2`—match the bound to your problem.
- **Body order:** Printing before updating shows the current value; updating first shifts the printed range by one.

Next, you will store multiple marks under a single name—an **array**—and walk through them using the `for` loop you just learned.

## Practice

1. You want lines for overs 1 through 5, and you wrote `for (int over = 1; over < 5; over++)`. Which over is missing, and what do you change?

:::answer
Over 5 is missing because the loop stops as soon as `over` reaches `5`. Change `<` to `<=` (or write `over < 6`) while keeping `over++` as is.
:::

2. A `while` loop should print `1`, `2`, and `3`, but it prints `2`, `3`, and `4`. Why?

:::answer
The update (`cups = cups + 1;`) is placed *before* `println` and the condition allows `3` to enter and increment to `4`. Move `println(cups)` before `cups = cups + 1;` with `cups` starting at `1` and `while (cups <= 3)`.
:::

## Interview Q&A

:::qa
What are the three parts of a for loop?
---
Initialization, condition, and update. In `for (int over = 1; over <= 3; over++)`, `int over = 1` runs once at the start, `over <= 3` is checked before every pass, and `over++` runs after each pass of the body.
:::

:::qa
When do you choose while vs for?
---
Use `for` when you know the iteration count or index range up front; use `while` when stopping depends on an event or sentinel value inside the body (like reading input until `-1`).
:::

:::qa
What causes an infinite loop?
---
A loop condition that never becomes `false`—most commonly forgetting to update the condition variable inside a `while` loop, or accidentally resetting/modifying the wrong counter in a `for` loop.
:::

:::qa
If the condition is already false at the start, does the for update run?
---
No. The update only runs after a pass of the loop body. If `over` starts at `5` with `over <= 3`, the body never executes, the update never runs, and the loop is skipped cleanly.
:::

:::qa
What is the difference between break and the loop condition becoming false?
---
A false condition is the normal planned exit checked at the loop header, whereas `break` exits the loop immediately from inside the body—even if the header condition would still be `true`.
:::
