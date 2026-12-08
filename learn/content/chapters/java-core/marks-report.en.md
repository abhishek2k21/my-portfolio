---
title: Project Marks Report
slug: marks-report
section: java-core
description: Read five subject marks, then print the total, the average, the highest, the lowest, a grade, and pass or fail for each subject.
tags: [project, arrays, loops, input]
template: concept
---

## Why it matters

Until now each program did one trick. A report card does all of them in one file: it reads numbers, stores them, walks them, and chooses words from the numbers. If you cannot put those pieces in one `main`, you do not yet have a program, only a pile of examples. Interviewers often ask for exactly this shape on a whiteboard: read N values, print a summary, and do not reach for a list you have not been taught. This chapter is that program, built from chapters 5 through 10 and nothing later.

## Definition

A small project is one complete program that uses several ideas you already know, in an order a reader can follow. The marks report reads five integers into an array, then prints a total, an average, the highest mark, the lowest mark, one grade for the average, and pass or fail for each subject.

Think of the attendance sheet at the end of term. The clerk does not invent a new form for each subject. They fill one row, then read the row back as a summary. The array is that row. The loops are the clerk's pencil moving along it.

Tiny example: five marks `78 64 91 55 83` produce a total of 371 and an average of 74.2.

## How it works

Build it in steps. Do not write the whole file in one breath.

First, read five integers. `Scanner` and `nextInt` are already yours. The array length is 5, chosen before the loop, because an array does not grow. The loop index runs from 0 while it is less than `marks.length`.

Second, walk the array once for the summary numbers. Start `total` at 0. Start `highest` and `lowest` at `marks[0]`, not at 0. A lowest that starts at 0 is wrong when every mark is above 0, and a highest that starts at 0 is wrong when every mark is negative. You have not been asked for negative marks here, but the start value is still the first slot. That is the habit.

Third, the average. `total / marks.length` with two `int` values drops the fraction. You want 74.2, not 74. Cast the total: `(double) total / marks.length`. The cast happens before the division because a cast binds tightly, and one `double` in the division makes the result a `double`. That cast was the variables chapter. Use it here on purpose.

Fourth, the grade is an `if` / `else if` chain on the average. 90 and above is A. 75 and above is B. 60 and above is C. 40 and above is D. Anything lower is F. 74.2 is not yet 75, so the grade is C. Order matters. A wide test first would swallow the higher grades.

Fifth, a second loop prints pass or fail for each subject. The pass mark is 40, the same constant idea as `final`, written here as a plain comparison so the line stays obvious. Each subject is its own line. The grade of the average is not the same question as pass on one subject.

### Grade bands

| | A | B | C | D | F |
| --- | --- | --- | --- | --- | --- |
| What it is | The top band | Strong | Comfortable pass | Bare pass | Below the line |
| Syntax | `average >= 90` | `average >= 75` | `average >= 60` | `average >= 40` | the final `else` |
| When to use | After the higher tests have failed | Same | Same | Same | When nothing above matched |
| Performance or memory | One comparison | One comparison | One comparison | One comparison | No extra test |
| Common pitfall | Putting it after a lower test | Using `>` and losing 75.0 | Calling 74.2 a B | Treating D as a fail | Forgetting the else |

Which one should I pick? You do not pick a band in the source. You write the tests from high to low and let the average fall into one of them. For 74.2 the C test is the first one that is true.

Where a later tool would shorten this, leave it alone. No list class, no stream, no string method. The next chapters will name those. This file should still make sense if you have only read up to arrays.

Integer division drops the fraction. The cast keeps it. This is the step before the full report.

```java AverageCast.java run
public class AverageCast {
    public static void main(String[] args) {
        // Cast the total before dividing, or the fraction is already gone
        int total = 371;
        int count = 5;
        System.out.println(total / count);
        System.out.println((double) total / count);
    }
}
```

**Expected output**

```output
74
74.2
```

## Example

Guess the lines for `78 64 91 55 83` before you scroll. Total, average, highest, lowest, grade, then five pass or fail lines.

```java MarksReport.java run stdin:78|64|91|55|83
import java.util.Scanner;

public class MarksReport {
    public static void main(String[] args) {
        // Five subject marks, then total, average, extremes, grade, and each pass
        Scanner scanner = new Scanner(System.in);
        int[] marks = new int[5];
        for (int i = 0; i < marks.length; i++) {
            marks[i] = scanner.nextInt();
        }
        int total = 0;
        int highest = marks[0];
        int lowest = marks[0];
        for (int i = 0; i < marks.length; i++) {
            total = total + marks[i];
            if (marks[i] > highest) {
                highest = marks[i];
            }
            if (marks[i] < lowest) {
                lowest = marks[i];
            }
        }
        double average = (double) total / marks.length;
        System.out.println(total);
        System.out.println(average);
        System.out.println(highest);
        System.out.println(lowest);
        if (average >= 90) {
            System.out.println("A");
        } else if (average >= 75) {
            System.out.println("B");
        } else if (average >= 60) {
            System.out.println("C");
        } else if (average >= 40) {
            System.out.println("D");
        } else {
            System.out.println("F");
        }
        for (int i = 0; i < marks.length; i++) {
            if (marks[i] >= 40) {
                System.out.println("pass");
            } else {
                System.out.println("fail");
            }
        }
    }
}
```

**Expected output**

```output
371
74.2
91
55
C
pass
pass
pass
pass
pass
```

Line by line. The array has five slots. The first loop fills them from the keyboard. The second loop adds every mark and tracks the extremes, including index 0, which is why the `for` that updates extremes can also start at 0. The average casts `total` so 371 divided by 5 keeps the `.2`. The grade chain stops at C. The last loop never prints fail, because 55 is still at least 40.

### Try it yourself

Change the pass line so a mark of 39 prints fail, and say what the average cast would show if you deleted `(double)`.

:::answer
A mark below 40 already prints fail with the code above. 39 would print fail. Without the cast, `total / marks.length` is integer division, so 371 / 5 prints 74, not 74.2. The grade would still be C, and you would have lost the fraction on purpose.
:::

## Common mistakes

- Starting `highest` at 0. If you later allow a mark of 0 only, fine, but the first slot is the honest start.
- Dividing two ints and expecting 74.2. The cast has to touch the total before the division.
- Testing `average >= 60` before `average >= 90`. A score of 95 would print C.
- Reading six numbers into a length-5 array. The sixth `nextInt` is never stored, or a longer loop throws at run time.

## Summary

- **One file.** The report uses input, an array, loops, a cast, and `if` / `else if` together.
- **Read.** Five `nextInt` calls fill `marks` from index 0.
- **Summary walk.** Total starts at 0. Highest and lowest start at `marks[0]`.
- **Average.** `(double) total / marks.length` keeps the fraction. Two ints do not.
- **Two questions.** The grade is about the average. Pass or fail is about each subject.

The next chapters, still marked Coming soon, name text, methods, and objects. A later project will ask you to wrap this report in a class. You do not need that yet.

## Practice

1. The marks are `10 20 30 40 50`. What are the total, the average with the cast, and the grade?

:::answer
The total is 150. The average is 30.0. 30 is below 40, so the grade is F. The first three subjects print fail and the last two print pass. Do the addition before you trust the grade.
:::

2. Add a sixth subject without changing the array length in your head. What has to change in the program, and what must you not do?

:::answer
Change `new int[5]` to `new int[6]` and type six numbers. The loops already use `marks.length`, so they follow the new length. Do not write a sixth `marks[5] = ...` on a length-5 array. That index does not exist. A growing list is a later chapter. This fix is a new length.
:::

## Interview Q&A

:::qa
Why cast the total before dividing?
---
Both `total` and `marks.length` are `int`. `int` division drops the fraction, so 371 / 5 is 74. `(double) total` makes the left side a `double`, and the division keeps 74.2. Casting the result after the division is too late. The fraction is already gone.
:::

:::qa
Why do highest and lowest start at marks[0]?
---
The first real mark is a legal extreme. Starting at 0 makes the lowest stay 0 when every mark is larger, which is a lie. The loop can then begin at index 1, or it can include index 0 and simply compare a value with itself once. Either way, do not invent a number that is not in the array.
:::

:::qa
What is the difference between the grade and the per-subject line?
---
The grade looks at the average and prints one letter. The last loop looks at each slot and prints pass or fail. A student can have grade C and still have every subject at or above 40, as in the sample. One low subject can fail on its own line while the average still clears D. They are two walks, two questions.
:::

:::qa
Why is the length written as 5 instead of read from the user?
---
The problem says five subjects. A fixed length matches a fixed row. Reading a count first is legal, and the arrays chapter did that. Here the count is part of the spec, so the array is created with 5. The loops still use `length`, so a later edit of that one number updates every walk.
:::

:::qa
Which earlier chapters does this file depend on?
---
Variables for the slots and the cast. Operators for `+` and the comparisons. Input for `Scanner`. Conditionals for the grade and the pass test. Loops for the walks. Arrays for the row and the index. Nothing from a later chapter. If a line needs a tool you have not met, it does not belong in this file.
:::
