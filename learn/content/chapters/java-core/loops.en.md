---
title: Loops
slug: loops
section: java-core
description: Loops repeat a block while a condition holds—for manages a counter, while checks an event condition, and break/continue control flow.
tags: [for, while, loops]
template: concept
---

## Why it matters

Nobody wants to copy-paste the same 5 lines of code fifty times—and if the logic changes later, you would have to hunt down all fifty copies. Loops solve that, though they come with two classic headaches: forgetting to update a `while` condition so a background worker spins at 100% CPU forever, or writing `<` instead of `<=` and silently skipping the last invoice in a batch.

Once you can trace each pass of a loop in your head, you can process collections, write retry logic, and catch off-by-one bugs before you even hit run.

## Definition

A **loop** repeats a block of code as long as a condition stays `true`, and exits the moment that condition becomes `false`.

Java gives you a few flavors for different jobs: **`for`** puts initialization, condition, and update in one header (great when you know the count), **`while`** checks a condition before each pass, and **`do-while`** runs the body once before checking the condition.

## How it works

### Let's trace a `for` loop step by step

Look at `for (int i = 1; i <= 3; i++)`. Beginners often think all three parts run together on every pass, so let's trace the exact order:

1. **Initialization** (`int i = 1`) runs **only once** at the very start.
2. **Condition** (`i <= 3`) is checked *before* entering the body. If it is `false` on the first check, the body never runs at all.
3. **Body** executes.
4. **Update** (`i++`) runs *after* the body finishes, and then Java jumps back to step 2.

Why does `while` exist if `for` already does all this? Because sometimes you don't have a neat counter—you are waiting for a user to type `-1`, or reading lines until a file ends. In a `while` loop, you are responsible for updating whatever the condition checks inside the body; forget that update and you get an **infinite loop**.

Inside any loop, `break` exits the innermost enclosing loop immediately, while `continue` skips the remaining lines of the current pass and jumps straight to the next iteration. When you place one loop inside another—a **nested loop**—the inner loop runs from start to finish on *every single pass* of the outer loop, so `R` outer rows times `C` inner columns executes the inner body `R * C` times.

### Four loop styles at a glance

| | `for` | `while` | `do-while` | Enhanced `for` |
| --- | --- | --- | --- | --- |
| Best for | Known iteration count or index | Stopping on an event/sentinel | Must run at least once | Every item, no index needed |
| Syntax | `for (int i = 0; i < n; i++)` | `while (cups <= 3)` | `do { } while (cups <= 3);` | `for (int mark : marks)` |
| Common pitfall | `<` vs `<=` off-by-one | Infinite loop if update missed | Missing `;` after `while (...)` | Cannot modify array by index `i` |

Notice how `do-while` ends with a semicolon `;` after `while (...)`—that is a small syntax detail people often trip over.

## Example

First, use `for` for a fixed count (`1` through `3`).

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

Notice that changing `<=` to `<` would stop at `2` and drop `Over 3`.

Next, read sentinel input with `while` until `-1` arrives (`stdin: 10`, `20`, `-1`).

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

`-1` acts as a stop signal—it ends the loop without getting added to `sum`.

Finally, see `continue` (skips `3`) and `break` (exits at `5`).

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

`continue` skips `System.out.println(n)` when `n` is `3`, and `break` exits the loop completely before `5` ever prints.

Next, use a nested `for` loop to print a compact `2 x 3` seat grid (`2` rows, `3` seats per row).

```java SeatGrid.java run
public class SeatGrid {
    public static void main(String[] args) {
        // Outer loop picks the row; inner loop finishes all 3 seats
        for (int row = 1; row <= 2; row++) {
            for (int seat = 1; seat <= 3; seat++) {
                if (seat > 1) {
                    System.out.print(" ");
                }
                System.out.print("R" + row + "S" + seat);
            }
            System.out.println();
        }
    }
}
```

**Expected output**

```output
R1S1 R1S2 R1S3
R2S1 R2S2 R2S3
```

For `row = 1`, the inner loop runs `seat = 1, 2, 3`, then `println()` moves to a new line and the inner loop runs all three seats again for `row = 2` (`2 * 3 = 6` inner prints).

### Try it yourself

Starting with `cups = 1`, if a `while (cups <= 3)` loop prints `cups` and never updates `cups`, what happens?

:::answer
It runs forever (an infinite loop) printing `1` until you kill the process, because `cups <= 3` never becomes `false`.
:::

## Common mistakes

- Off-by-one errors with `<` vs `<=`—writing `over < 3` when you need `1, 2, 3` silently drops `3`.
- Forgetting to update the loop variable inside a `while` body, which creates an infinite loop and pins CPU at 100%.
- Updating a `for` loop counter inside the body *as well as* in the `for` header, causing elements to be skipped.
- Declaring `int sum = 0;` inside the loop instead of before it, which resets your total back to `0` on every pass.

## Summary

- A loop repeats a block while its condition is `true` and exits when it turns `false`.
- `for` runs initialization once, checks the condition before each pass, and runs the update after each pass.
- `while` requires you to update the condition inside the body so the loop can terminate.
- `do-while` runs the body once before checking the condition; enhanced `for` iterates items without an index.
- `break` exits the loop immediately; `continue` skips to the next iteration.

## Practice

1. You want overs `1` through `5`, and wrote `for (int over = 1; over < 5; over++)`. Which over is missing, and how do you fix it?

:::answer
Over `5` is missing because the loop stops when `over` reaches `5`. Change `< 5` to `<= 5` (or `< 6`).
:::

## Interview Q&A

:::qa
What are the three parts of a for loop?
---
Initialization (runs once), condition (checked before every pass), and update (runs after every pass).
:::

:::qa
When do you use while vs for?
---
Use `for` when you know the count or index range; use `while` when stopping depends on a runtime event or sentinel value.
:::

:::qa
What is the difference between break and continue?
---
`break` exits the loop immediately, whereas `continue` skips the rest of the current iteration and jumps to the next condition/update check.
:::

:::qa
Does the for update run if the condition is false initially?
---
No. The condition is checked before the first pass; if it is `false`, neither the body nor the update executes.
:::

### Say this in the interview:

- "Use a `for` loop when the iteration count or index bounds are clear, and a `while` loop when stopping depends on a changing condition."
- "`break` exits the innermost enclosing loop immediately, whereas `continue` skips the rest of the current iteration and advances to the next."
- "Nested loops multiply their work—an outer loop of `N` steps around an inner loop of `M` steps runs the inner body `N * M` times."
