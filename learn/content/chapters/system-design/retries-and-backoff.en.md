---
title: Retries and backoff
slug: retries-and-backoff
section: system-design
description: The waits 1, 2, 4, and 8 add to 15, and a budget of 7 stops after three tries.
tags: [retry, backoff, timeout]
template: concept
code: java
---

## Why it matters

An immediate retry sends the same crowd back at once, and the failing server takes a second wave. Backoff makes each wait longer. The waits in this lesson are 1, 2, 4, and 8. Their sum is 15. A budget of 7 takes the waits 1, 2, and 4. That is 3 tries and 7 used, and the next wait does not start. The programs print those counts. They do not print a clock.

## Definition

Exponential backoff doubles the wait. `BackoffSum` adds four waits and prints 15. `TimeoutStop` keeps a budget of 7 and adds a wait only while used plus the next wait stays within the budget. It prints 3, then 7. The units are lesson counts, not a timestamp. There is no clock in the output.

Think of knocking on a door. An immediate retry knocks again in the same breath. Backoff waits a little longer each time. A budget is the promise that you walk away before the next wait gets too long. The program's output has no watch in it. It has a count of waits.

## How it works

### The sum

`BackoffSum` starts wait at 1 and sum at 0. Four times, the loop adds wait into sum, then doubles wait. The first time sum becomes 1 and wait becomes 2. The second time sum becomes 3 and wait becomes 4. The third time sum becomes 7 and wait becomes 8. The fourth time sum becomes 15. The print is 15. That is 1 plus 2 plus 4 plus 8. Change the first wait and the sum changes. Do not remember 15 apart from these inputs.

These are four pauses if you take every wait. An immediate retry would use a wait of 0, and the sum would be 0 too, but the knocks would land on the server together. Backoff separates failure from failure. 15 is the sum of that separation, in this lesson's units.

### The budget

`TimeoutStop` starts with budget 7, wait 1, used 0, and tries 0. 0 plus 1 is within the budget, so used becomes 1, wait becomes 2, and tries becomes 1. 1 plus 2 is within it, so used becomes 3, wait becomes 4, and tries becomes 2. 3 plus 4 is within it, so used becomes 7, wait becomes 8, and tries becomes 3. 7 plus 8 is outside the budget, so the loop stops. The print is 3, then 7.

The next wait of 8 never starts. 7 is fully used because 1 plus 2 plus 4 equals 7. That fit belongs to this budget. It is not a clock reading. If the budget were 6, the third wait of 4 would not fit, because 3 plus 4 is 7, which is greater than 6. Tries would stay 2, and used would be 3. The page's 3 and 7 belong only to budget 7.

### The output is not a clock

There is no timestamp, no slept, and no wall time. If you want to call a unit a second, that name is yours. The program does not print the name. It prints tries and used, and the other file prints the sum. In an interview, do not call 15 "a quarter past three." 15 is the sum of wait units.

A timeout on one try is a different cap. It stops a single attempt. The budget here stops the sum of the waits between tries. Both are limits. The program models the second one.

A retry can repeat work. If the consumer is idempotent, the second effect does not happen. The at-least-once warning in the delivery chapter is the same warning. Backoff does not erase a duplicate. It only moves attempts away from the failure.

| | full backoff | stop on a budget |
| --- | --- | --- |
| What it is | Every doubled wait is taken | The next wait stops when it would pass the budget |
| Syntax | Add 1, then 2, then 4, then 8 | Loop while used plus the next wait is within 7 |
| When to use | You want the full sum of the pauses | The caller must give up and return |
| Performance or memory | The sum of the four waits is 15 | 3 tries use 7, and the next wait does not start |
| Common pitfall | An immediate retry, so the waits never spread the load | Reading 7 as a clock time. The program prints counts |

Jitter is a small difference that can vary per caller, so people who failed together do not come back together. The programs in this lesson do not print jitter. They print the base waits. 15 and 7 are the arithmetic of those base numbers.


## Example

First the sum of four waits. 1 plus 2 plus 4 plus 8.

```java BackoffSum.java run
public class BackoffSum {
    public static void main(String[] args) {
        // waits of 1, 2, 4, and 8
        int wait = 1;
        int sum = 0;
        for (int i = 0; i < 4; i++) {
            sum += wait;
            wait = wait * 2;
        }
        System.out.println(sum);
    }
}
```

**Expected output**

```output
15
```

Now a budget of 7. Tries grow while the next wait still fits. The print is tries, then used.

```java TimeoutStop.java run
public class TimeoutStop {
    public static void main(String[] args) {
        // stop when the next wait would pass a budget of 7
        int budget = 7;
        int wait = 1;
        int used = 0;
        int tries = 0;
        while (used + wait <= budget) {
            used += wait;
            wait = wait * 2;
            tries++;
        }
        System.out.println(tries);
        System.out.println(used);
    }
}
```

**Expected output**

```output
3
7
```

3 is the tries that used waits 1, 2, and 4. 7 is their sum. The next wait of 8 did not start because 7 plus 8 is outside a budget of 7. The output is two lines. There is no time of day.

Try it yourself. If the budget is 6, what are tries and used?

:::answer
Tries 2, used 3. Wait 1 fits, and used is 1. Wait 2 fits, and used is 3. Wait 4 does not fit because 3 plus 4 is 7, which is greater than 6. The page's 3 and 7 belong to budget 7.
:::


## Common mistakes

- Retrying immediately and dropping a second wave on the server.
- Calling 15 a time of day. It is 1 plus 2 plus 4 plus 8.
- Calling 7 a clock reading. The program prints tries and used.
- Starting the next wait of 8 after the budget is already full.
- Leaving a retry without an idempotent consumer, so the work happens twice.
- Still saying 3 and 7 when the budget is 6. That sum does not fit this budget.

## Summary

- **Sum.** The waits 1, 2, 4, and 8 add to 15. That is what the program prints.
- **Budget.** Within 7, the waits 1, 2, and 4 fit. Tries are 3, and used is 7.
- **Stop.** The next wait of 8 does not start, because 7 plus 8 is outside the budget.
- **No clock.** The output is counts. There is no timestamp, no slept, and no time of day.
- **Input.** At budget 6, tries are 2 and used is 3. The page's 3 and 7 are wrong for that input.

## Practice

1. If the budget is 6, what are tries and used?

:::answer
Tries are 2 and used is 3. The first wait of 1 makes used 1. The second wait of 2 makes used 3. The third wait of 4 does not fit, because 3 plus 4 is 7 and 7 is greater than a budget of 6. The 3 and 7 on this page belong to budget 7.
:::

2. What is 1 plus 2 plus 4 plus 8?

:::answer
15. That is the sum the first program prints. It is not a time of day. It is the sum of four lesson waits. Change the first wait and 15 becomes wrong.
:::

## Interview Q&A

:::qa
How does the backoff sum become 15?
---
The wait starts at 1 and doubles after each pause. The four waits are 1, 2, 4, and 8. Their sum is 15, which is what `BackoffSum` prints. These are lesson units. The program does not print a clock. If you change the first wait, the sum changes, so do not remember 15 on its own. An immediate retry does not pay this sum. It knocks on the server all at once.
:::

:::qa
Why does the program print 3 and 7 for a budget of 7?
---
The loop adds a wait while used plus the next wait is less than or equal to 7. 1 fits, then 2, then 4. Used becomes 7 and tries becomes 3. The next wait is 8, and 7 plus 8 is outside the budget, so it does not start. The first line is tries. The second line is used. There is no timestamp. If the budget were 6, the third wait would not fit.
:::

:::qa
Why is there no clock in the output?
---
The program prints tries, used, and the sum. It does not name seconds and it does not write a time of day. 15 is the sum of wait units. 7 is the used units that fit inside the budget. You may call a unit a second yourself, and that would be your extra name. Do not treat it as the print. In an interview, do not point 15 at a watch.
:::

:::qa
Why can a retry still do the work twice after backoff?
---
Spacing the knocks does not make the work happen once. The second try can reach the server after the first try actually landed. The consumer needs a key so the second effect does not happen. That is the at-least-once point from the delivery chapter. Backoff moves attempts away from the failure. It does not erase a duplicate. Jitter separates a crowd, and these programs do not print it.
:::
