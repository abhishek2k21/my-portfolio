---
title: Loops
slug: loops
section: java-core
description: A loop repeats a block while a condition stays true. for carries a counter. while checks a condition you update yourself.
tags: [for, while, loops]
template: concept
---

## Why it matters

Three copied print lines become twenty wrong lines the day the wording changes and you fix two copies. A `while` that never updates its counter never returns, so a request thread sits on a CPU until someone kills the process. A report over unpaid invoices is that loop. Interviewers expect the three parts of `for`, why a `while` can run forever, and the difference between `<` and `<=`. The missed last row is a missing invoice, not a style nit.

## Definition

A loop repeats a block of statements while a condition is true. `for` is the loop that carries its own counter: a start, a test, and an update. `while` repeats as long as a condition you control stays true. When the condition is false, the next statement after the loop runs.

Picture bowling an over. You do not invent a new rule for each ball. You bowl, add one to the count, and stop when the count says the over is done. The loop is that habit. The body is one ball.

Tiny example: `for (int over = 1; over <= 3; over++)` runs the body three times, with `over` equal to 1, then 2, then 3.

## How it works

### The three parts of for

`for (int over = 1; over <= 3; over++)` reads as start, test, update. `int over = 1` creates the counter once, not on every pass. The test `over <= 3` is checked before each pass. The body runs only when the test is true. `over++` is the update, and it runs after the body. `over++` means `over = over + 1`. After the third pass, `over` becomes 4, the test fails, and the loop stops. The counter is not printed unless you print it.

Use `for` when you know you are walking a count. The counter can start at 0, which you will want for array indexes in the next chapter. Starting at 1 is right for "over 1" as a human label. Do not mix those stories in one variable without deciding.

### while, and the update you must not forget

`while (cups <= 3)` checks the condition first. If it is false at the start, the body never runs. Inside the body you must change something the condition depends on. `cups = cups + 1` does that. Forget the update and `cups` stays 1 forever. That is an infinite loop. The program prints without end until you stop it. `do-while` runs the body once before the test. Skip it until you truly need "ask at least once."

A `break` leaves the loop early. A `continue` skips the rest of this pass and goes to the update. You do not need either for the overs. They are easy to hide bugs in. Prefer a clear condition.

Where you'll see this in a real job: a report walks every unpaid invoice with a loop. An infinite loop in a request thread pins a CPU until someone kills the process.

### for, while, do-while, and the enhanced for

| | for | while | do-while | enhanced for |
| --- | --- | --- | --- | --- |
| What it is | Count in the header | Test you update yourself | Body once, then the test | Each value, no index |
| Syntax | `for (int i = 0; i < n; i++)` | `while (cups <= 3)` | `do { } while (cups <= 3);` | `for (int mark : marks)` |
| When to use | You know the count | Stop on an event, not a count | The body must run even if the test is already false | You need every element and not its index |
| Performance or memory | Same as a counted while | Easy to forget the update | One extra pass when the test starts false | No index variable; cannot replace a slot by index |
| Common pitfall | `<` versus `<=` drops or adds a row | Infinite loop | A semicolon after `while` is required | You cannot see `i` to write `marks[i]` |

Which one should I pick? A known count is `for`. An event such as "typed quit" is `while`. `do-while` only when the body must happen once before you know. The enhanced for, `for (int mark : marks)`, is the next chapter's array once you do not need the index. It still needs the array to exist. A `do-while` whose test is false at the start still prints once, because the test is at the bottom.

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

`over` starts at 1. The body prints, then `over` becomes 2, then 3. After 3 the update makes 4, `4 <= 3` is false, and there is no "Over 4". The `+` joins the word and the number into one string for that line. Change `<=` to `<` and you lose over 3.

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

`cups` is created before the loop, unlike the `for` counter which is created in the header. The body prints, then adds one. When `cups` is 4 the test fails. Move `cups = cups + 1` above the print and you would skip 1 and might print 4. Order inside the body is part of the meaning.

### Try it yourself

The `while` body prints `cups` and never adds to it. What does the program do?

:::answer
It prints 1 forever, or until you kill it. The condition `cups <= 3` stays true because `cups` stays 1. Every `while` needs a change that can make the condition false. A `for` update in the header is harder to forget. A `while` update is your job.
:::

`cups` starts at 4, and the test asks for `<= 3`. Guess the line. The body runs before the test.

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

A `while` with the same numbers would print nothing. `do-while` prints 4, then sees that 5 is not `<= 3`, and stops. That single extra pass is the whole reason to pick it.

A nested loop finishes the inner row before the outer counter moves. The line has a trailing space because each number is printed, then a space.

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

Type marks until `-1`. The `-1` is the signal to stop. It is not added.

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

`continue` skips 3. `break` leaves before 5 prints.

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

A word such as quit would need `String` comparison, which is a later chapter. `-1` uses only `int` and `while`.

## Common mistakes

- Using `over < 3` when you wanted overs 1, 2, and 3. The last value never enters.
- Forgetting the update in `while` and hanging the terminal.
- Declaring the counter inside the body so it resets every pass. In a `for`, the start runs once.
- Changing the counter in the body and in the `for` update, so it jumps by two and you skip a line.

## Summary

- **Repeat.** A loop runs a block while a condition is true, then continues after the loop.
- **for.** `for` has a start that runs once, a test before each pass, and an update after each pass.
- **while.** `while` tests first. You update a variable yourself or the loop never ends.
- **Bounds.** `<= 3` includes 3. `< 3` does not. Pick the bound that matches the label you want.
- **Body order.** Printing before the update shows the current value. Update first and you skip or overshoot.

Next, several marks share one name and you walk them with the index loop you just learned. That shared name is an array.

## Practice

1. You want lines for overs 1 through 5. You wrote `for (int over = 1; over < 5; over++)`. Which over is missing, and what do you change?

:::answer
Over 5 never runs, because the test fails when `over` is 5. Change `<` to `<=`, or write `over < 6` if you prefer an exclusive end. The update `over++` is already correct.
:::

2. A `while` should print 1, 2, and 3, but it prints 2, 3, and 4. Where did the update move?

:::answer
The update runs before the print, and the start was 1, so the first printed value is 2. After 3 the update makes 4 and the print still happens if the test was true at the top for the pass that began at 3... If the output is 2, 3, 4, the increment is before the print and the condition still allows 4. Put the print first and keep `cups = cups + 1` after it, with `while (cups <= 3)` and `cups` starting at 1.
:::

## Interview Q&A

:::qa
What are the three parts of a for loop?
---
Initialisation, the condition, and the update. `for (int over = 1; over <= 3; over++)` creates `over` once, tests `over <= 3` before each pass, and runs `over++` after the body. The body is not one of the three header parts. It is what those parts control.
:::

:::qa
When do you pick while instead of for?
---
Pick `for` when the repetition is a count you can start, test, and update in the header. Pick `while` when the stop condition is an event you will notice inside the work, such as "the person typed quit," and the counter is not the story. Both can express the same repeats. The header should match the reason you stop.
:::

:::qa
What causes an infinite loop?
---
A condition that never becomes false. In `while`, the usual cause is forgetting to update the variable the test reads. In `for`, you can also update the wrong variable or reset the counter in the body. The program does not finish `main`. You stop it from outside.
:::

:::qa
Does the for update run if the test is false at the start?
---
No. The update runs after a body that ran. If `over` starts at 5 and the test is `over <= 3`, the body never runs and the update never runs. The loop is skipped, which is different from an infinite loop.
:::

:::qa
What is the difference between break and the condition becoming false?
---
A false condition is the planned stop, checked at the header. `break` leaves immediately from inside the body, even if the header would still be true. Use the condition for the normal end. Use `break` only when there is an early reason, and say that reason in a comment so the next reader sees it.
:::
