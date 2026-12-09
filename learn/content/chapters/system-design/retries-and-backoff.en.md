---
title: Retries and backoff
slug: retries-and-backoff
section: system-design
description: The waits 1, 2, 4, and 8 add to 15. A budget of 7 stops after three tries.
tags: [retry, backoff, timeout]
template: concept
code: java
---

## Why it matters

A crowd that comes back at the same instant after a failure hits a falling program with a second wave. A longer wait before each next try moves that wave away from the failure. An interviewer wants the sum, and the budget where the next wait does not even start. Where you'll see this in a real job: the caller has to give up and return, or a slow program holds the threads. The waits in this lesson are 1, 2, 4, and 8. Their sum is 15. A budget of 7 takes the waits 1, 2, and 4. The programs print these counts. They do not print a clock.

## Definition

A retry means try again after a failure. Backoff means wait longer between tries. Exponential backoff doubles the wait. `BackoffSum` adds four waits and prints 15. `TimeoutStop` keeps a budget of 7 and adds a wait only when used plus the next wait is inside the budget. It prints 3 first, then 7.

The units are lesson counts, not a timestamp. There is no clock in the output. A tiny example: 1 plus 2 plus 4 plus 8 equals 15. Inside a budget of 7, the waits 1, 2, and 4 fit. The next wait, 8, does not start.

## How it works

### The sum

`BackoffSum` starts the wait at 1 and the sum at 0. Four times, the loop adds the wait into the sum, then doubles the wait. The first time the sum is 1 and the wait is 2. The second time the sum is 3 and the wait is 4. The third time the sum is 7 and the wait is 8. The fourth time the sum is 15. The print is 15. That is 1 plus 2 plus 4 plus 8. Change the first wait and the sum changes. Do not remember 15 apart from these inputs.

These are four pauses if you take every wait. An immediate retry has a wait of 0, and the sum is 0 too, but the knocks land together on the program that answers. Backoff moves one failure away from the next. 15 is the sum of that distance, in this lesson's units.

### The budget

`TimeoutStop` starts with budget 7, wait 1, used 0, and tries 0. 0 plus 1 is inside the budget, used becomes 1, wait becomes 2, and tries is 1. 1 plus 2 is inside, used is 3, wait is 4, and tries is 2. 3 plus 4 is inside, used is 7, wait is 8, and tries is 3. 7 plus 8 is outside the budget, so the loop stops. The print is 3 first, then 7.

The next wait, 8, never starts. Used is the full 7 because 1 plus 2 plus 4 equals 7. That fit belongs to this budget. It is not a reading on a clock. If the budget were 6, the third wait of 4 would not fit, because 3 plus 4 is 7, which is greater than 6. Tries would stay 2, and used would stay 3. The page's 3 and 7 belong only to budget 7.

### The output is not a clock

There is no timestamp, no slept, and no wall time. If you want to call the unit a second, that name is yours. The program does not print that name. It prints tries and used, and the other file prints the sum. In an interview do not call 15 "3:15". 15 is the sum of wait units.

A timeout on one try is a separate cap. It stops one attempt. The budget here stops the sum of the waits between tries. Both are limits. The program models the second one.

A retry can repeat work. At least once means the message may arrive twice, so the handler must be safe if it runs twice. Backoff does not erase a duplicate. It only moves attempts away from the failure.

| | full backoff | stop on a budget |
| --- | --- | --- |
| What it is | Every doubled wait is taken | The next wait stops when it would pass the budget |
| Syntax | Add 1, then 2, then 4, then 8 | Loop while used plus the next wait is within 7 |
| When to use | You want the full sum of the pauses | The caller must give up and return |
| Performance or memory | The sum of the four waits is 15 | 3 tries use 7, and the next wait does not start |
| Common pitfall | An immediate retry, so the waits never spread the load | Reading 7 as a clock time. The program prints counts |

Which one should you pick? The full sum when you want to show 15. The budget when the caller must return. Jitter is a small difference that can vary per caller, so people who failed together do not come back together. The programs in this lesson do not print jitter. They print the base waits. 15 and 7 are the arithmetic of those base numbers.

## Example

First the sum of the four waits. 1 plus 2 plus 4 plus 8.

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

3 is the tries that used waits of 1, 2, and 4. 7 is their sum. The next wait of 8 did not run because 7 plus 8 is outside a budget of 7. The output is two lines. There is no time of day. Backoff moved the attempts apart. It did not erase a duplicate.

Try it yourself. If the budget is 6, what are tries and used?

:::answer
Tries 2, used 3. Wait 1 fits, and used is 1. Wait 2 fits, and used is 3. Wait 4 does not fit because 3 plus 4 is 7, which is greater than 6. The page's 3 and 7 belong to budget 7.
:::

## Common mistakes

- Retrying at once and sending a second wave at the program that answers.
- Calling 15 a time of day. It is 1 plus 2 plus 4 plus 8.
- Calling 7 a clock reading. The program prints tries and used.
- Starting the next wait of 8 after the budget is already full.
- Leaving a retry in a state where the second run makes a new effect.
- Saying 3 and 7 for a budget of 6. That sum does not fit this budget.

## Summary

- **Retry.** Try again after a failure. An immediate retry sends the crowd back together.
- **Backoff.** Wait longer between tries. 1, 2, 4, and 8 add to 15.
- **Budget.** Inside 7, the waits 1, 2, and 4 fit. Tries are 3, and used is 7.
- **Stop.** The next wait of 8 does not start, because 7 plus 8 is outside the budget. The output is not a clock.
- **Input.** On a budget of 6, tries are 2 and used is 3. The page's 3 and 7 are wrong for that input.

## Practice

1. If the budget is 6, what are tries and used?

:::answer
Tries 2 and used 3. The first wait of 1 makes used 1. The second wait of 2 makes used 3. The third wait of 4 does not fit, because 3 plus 4 is 7 and 7 is greater than a budget of 6. The 3 and 7 on this page belong to budget 7.
:::

2. What is 1 plus 2 plus 4 plus 8?

:::answer
15. That is the sum the first program prints. It is not a time of day. It is the sum of four lesson waits. Change the first wait and 15 is wrong.
:::

## Interview Q&A

:::qa
How does the backoff sum become 15?
---
A retry means try again after a failure. Backoff means wait longer between tries. The wait starts at 1 and doubles after each pause. The four waits are 1, 2, 4, and 8. Their sum is 15, which `BackoffSum` prints. These are lesson units. The program does not print a clock. If you change the first wait, the sum changes, so do not remember 15 on its own. An immediate retry does not give this sum. It knocks all at once.
:::

:::qa
Why does the program print 3 and 7 on a budget of 7?
---
The loop adds a wait when used plus the next wait is less than or equal to 7. 1 fits, then 2, then 4. Used becomes 7 and tries is 3. The next wait is 8, and 7 plus 8 is outside the budget, so it does not start. The first line is tries. The second is used. There is no timestamp. If the budget were 6, the third wait would not fit, and tries would be 2 with used 3.
:::

:::qa
Why is there no clock in the output?
---
The program prints tries, used, and the sum. It does not name seconds and it does not write a time of day. 15 is the sum of wait units. 7 is the used amount of those units that fit inside the budget. You can call the unit a second yourself, and that would be your extra name. Do not treat it as the print. In an interview do not point at 15 on a clock.
:::

:::qa
Why can a retry still do the work twice after backoff?
---
A long wait does not make the work happen once. The second try can arrive after the first try actually finished. At least once means the message may arrive twice, so the handler must be safe if it runs twice. Backoff moves attempts away from the failure. It does not erase a duplicate. Jitter separates the crowd, and these programs do not print it. 15 and 7 are the arithmetic of the base waits.
:::
