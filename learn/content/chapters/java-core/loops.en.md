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

The scorer wants three over labels. Guess the output. Three lines, numbers 1, 2, and 3.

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

`over` starts at 1. The body prints, then `over` becomes 2, then 3. After 3 the update makes 4. `4 <= 3` is false. There is no "Over 4". The `+` joins the word and the number into one string for that line. Change `<=` to `<` and you lose over 3.

The chai counter uses `while`. Guess the lines.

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

`cups` is created before the loop. A `for` counter is created in the header. This one is not. The body prints, then adds one. When `cups` is 4 the test fails. Move `cups = cups + 1` above the print and you skip 1, and 4 can print. The order inside the body is part of the meaning.

### Try it yourself

The `while` body prints `cups` and never changes it. What does the program do?

:::answer
It prints 1 forever, or until you stop it. The condition `cups <= 3` stays true because `cups` stays at 1. Every `while` needs a change that can make the condition false. The `for` update is hard to forget because it sits in the header. The `while` update is your job.
:::

`cups` starts at 4, and the test wants `<= 3`. Guess the line. The body runs before the test.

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

A `while` with the same numbers prints nothing. `do-while` prints 4, then sees that 5 is not `<= 3`, and stops. That one extra pass is the reason to choose it.

A nested loop finishes the inner row, then the outer counter moves. There is a space at the end of the line because a space is printed after each number.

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

Keep typing marks until `-1` arrives. `-1` is the signal to stop. It is not added into the sum.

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

`continue` skips 3. `break` leaves before 5 is printed.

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

A word such as quit needs a `String` comparison, which is a later chapter. `-1` uses only `int` and `while`.

## Common mistakes

- Wanting overs 1, 2, and 3 and writing `over < 3`. The last value is not included.
- Forgetting the update in a `while` and freezing the terminal.
- Declaring the counter inside the body so it resets on every pass. In a `for`, the start runs once.
- Changing the counter in the body and also in the `for` update, so it jumps by two and skips a line.

## Summary

- **Repeat.** A loop runs the block while the condition is true, then moves on after the loop.
- **for.** The `for` start runs once, the test runs before each pass, and the update runs after each pass.
- **while.** `while` tests first. You update the variable yourself, or the loop never ends.
- **Bounds.** `<= 3` includes three. `< 3` does not. Pick the bound that matches your label.
- **Body order.** A print before the update shows the current value. Update first and you skip a value or step past it.

Next, many marks share one name and you walk them with the index loop you just learned. That shared name is an array.

## Practice

1. You want lines for overs 1 through 5. You wrote `for (int over = 1; over < 5; over++)`. Which over is missing, and what do you change?

:::answer
Over 5 never runs, because the test fails as soon as `over` is 5. Change `<` to `<=`, or write `over < 6` if you want an exclusive end. The update `over++` is already right.
:::

2. A `while` should print 1, 2, and 3, but it prints 2, 3, and 4. Where did the update slide?

:::answer
The update runs before the print, and the start was 1, so the first printed value is 2. On the pass that starts at 3, the update makes 4 and the print still happens because the test was true at the start of the pass. If the output is 2, 3, 4, the increment is before the print and the condition allows 4. Print first, then `cups = cups + 1`, with `while (cups <= 3)` and `cups` starting at 1.
:::

## Interview Q&A

:::qa
What are the three parts of a for loop?
---
Initialisation, condition, and update. `for (int over = 1; over <= 3; over++)` creates `over` once, tests `over <= 3` before each pass, and runs `over++` after the body. The body is not one of the three header parts. It is the thing those parts control.
:::

:::qa
When do you choose while, and when for?
---
Choose `for` when the repeat is a count you can start, test, and update in the header. Choose `while` when the stop is an event that shows up inside the work, such as "the person typed quit," and a counter is not the story. Both can write the same repeats. The header should match the reason you stop.
:::

:::qa
What makes an infinite loop?
---
A condition that never becomes false. In a `while`, the usual cause is forgetting to update the variable the test reads. In a `for`, you can update the wrong variable or reset the counter in the body. The program does not finish `main`. You stop it from outside.
:::

:::qa
If the test is already false at the start, does the for update run?
---
No. The update runs after a body that ran. If `over` starts at 5 and the test is `over <= 3`, the body does not run and the update does not run. The loop is skipped, which is different from an infinite loop.
:::

:::qa
What is the difference between break and the condition becoming false?
---
A false condition is the planned stop, checked at the header. `break` leaves immediately from inside the body, even if the header would still be true. Use the condition for a normal end. Use `break` when there is a reason to stop early, and write that reason in a comment so the next reader can see it.
:::
