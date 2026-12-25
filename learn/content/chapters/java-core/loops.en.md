---
title: Loops
slug: loops
section: java-core
description: Loops repeat a block while a condition holds—for manages a counter, while checks an event condition, and break/continue control flow.
tags: [for, while, loops]
template: concept
---

## Why it matters

Copy-pasting the same logic creates maintenance drift, while a `while` loop that forgets to update its condition spins forever—pinning a backend thread at 100% CPU. Similarly, an off-by-one `<` vs `<=` silently drops the last invoice in a batch.

Where you'll see this in a real job: iterating over records, polling/retry loops, and avoiding off-by-one or infinite-loop bugs.

## Definition

A **loop** repeats a block of code while a condition remains `true`, exiting as soon as the condition becomes `false`.
- **`for`** packs initialization, condition, and update into one header—ideal for known counts.
- **`while`** checks a condition before each pass; **`do-while`** runs the body once before checking.

## How it works

### 1. The Three Parts of `for` & `while` Updates

In `for (int i = 1; i <= 3; i++)`:
1. **Initialization** (`int i = 1`) runs once at the start.
2. **Condition** (`i <= 3`) is checked before every pass.
3. **Update** (`i++`) runs after each pass of the body.

In `while`, you must update the condition variable inside the body—forgetting it causes an **infinite loop**. Use `break` to exit a loop immediately, and `continue` to skip the rest of the current pass.

### 2. Choosing the Right Loop

| | `for` | `while` | `do-while` | Enhanced `for` |
| --- | --- | --- | --- | --- |
| Best for | Known iteration count or index | Stopping on an event/sentinel | Must run at least once | Every item, no index needed |
| Syntax | `for (int i = 0; i < n; i++)` | `while (cups <= 3)` | `do { } while (cups <= 3);` | `for (int mark : marks)` |
| Common pitfall | `<` vs `<=` off-by-one | Infinite loop if update missed | Missing `;` after `while (...)` | Cannot modify array by index `i` |

## Example

First, use `for` for a fixed count (`1` through `3`) and `while` with an explicit update.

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

- Changing `<=` to `<` would drop `Over 3`.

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

- `-1` stops the loop without being added to `sum`.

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

- `3` is skipped by `continue`, and `break` exits before `5` prints.

### Try it yourself

If a `while (cups <= 3)` loop prints `cups` and never updates `cups`, what happens?

:::answer
It runs forever (an infinite loop) printing `1` until you kill the process, because `cups <= 3` never becomes `false`.
:::

## Common mistakes

- **Off-by-one (`<` vs `<=`):** Writing `over < 3` when you want `1, 2, 3` drops `3`.
- **Missing update in `while`:** Creates an infinite loop that pins CPU at 100%.
- **Double-updating a `for` counter:** Modifying `i` both inside the body and in the `for` header skips elements.
- **Resetting accumulators inside the loop:** Declare `int sum = 0;` *before* the loop, not inside it.

## Summary

- A loop repeats a block while its condition is `true` and exits when it turns `false`.
- `for` runs initialization once, checks the condition before each pass, and runs the update after each pass.
- `while` requires you to update the condition inside the body so the loop can terminate.
- `do-while` runs the body once before checking the condition; enhanced `for` iterates items without an index.
- `break` exits the loop immediately; `continue` skips to the next iteration.

Next, you will store multiple values under one name in **arrays** and process them with `for` loops.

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
