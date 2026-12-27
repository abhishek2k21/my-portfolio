---
title: Project Marks Report
slug: marks-report
section: java-core
description: Read five marks, then print the total, average, highest, lowest, grade, and pass or fail for each subject.
tags: [project, arrays, loops, input]
template: concept
---

## Why it matters

Up until now, every program we wrote did just one small job—read a number, run a loop, or print an array. Real programs never work in isolation like that. A report card has to take input, store it, walk through it to compute a summary, make decisions from those numbers, and format the final output—all in one clean flow.

Interviewers love asking for this exact shape on a whiteboard: "Read N values, compute stats, and print a summary." And notice we are deliberately sticking to arrays, loops, conditionals, and casting here—nothing from later chapters—so you build the muscle of combining fundamentals before reaching for shortcuts.

## Definition

This project is a complete, end-to-end console program that reads five integer marks into an `int[]` array and prints a full report: the total, the decimal average, the highest mark, the lowest mark, an overall letter grade based on the average, and a `pass` or `fail` verdict for each individual subject.

For example, given the five marks `78 64 91 55 83`, the program computes a total of `371`, an average of `74.2`, a highest mark of `91`, a lowest mark of `55`, a grade of `C`, and prints `pass` five times.

## How it works

### Breaking the problem into clear passes

Never try to write a multi-step program in one breath. Think of it as four small passes over the data:

1. **Read the input:** Create `new int[5]` up front because an array's size is fixed at creation, then fill indexes `0` through `4` using `Scanner.nextInt()`.
2. **Walk once for total, highest, and lowest:** Start `total` at `0`, and start both `highest` and `lowest` at `marks[0]`. Why `marks[0]` instead of `0`? Imagine every mark is `55` or higher—if you started `lowest` at `0`, no mark would ever be smaller than `0`, so `lowest` would lie and stay `0`! Starting at `marks[0]` guarantees your extremes always come from actual data in the array.
3. **Cast before dividing for the average:** Both `total` and `marks.length` are `int`. In Java, `371 / 5` performs integer division and silently throws away the `.2`, leaving `74`. Writing `(double) total / marks.length` converts `total` to a `double` *before* the division runs, so Java keeps `74.2`.
4. **Grade the average, then check each subject:** The overall grade is an `if` / `else if` ladder checking from highest to lowest (`90`, `75`, `60`, `40`, `else`). Afterward, a second loop checks `marks[i] >= 40` for each subject independently.

### How the grade ladder filters scores

| | A | B | C | D | F |
| --- | --- | --- | --- | --- | --- |
| Meaning | Top band | Strong | Comfortable pass | Bare pass | Below passing |
| Condition | `average >= 90` | `average >= 75` | `average >= 60` | `average >= 40` | final `else` |
| Order rule | Must come first | After A | After B | After C | Always last |
| Common pitfall | Putting it after a lower test | Using `>` and missing `75.0` | Expecting `74.2` to be B | Treating D as fail | Forgetting the final `else` |

Notice why the order matters: if you tested `average >= 60` at the top, a score of `95` would match `>= 60` first and print `C` instead of `A`. Testing from `90` down ensures `74.2` fails `90` and `75`, then stops cleanly at `60` (`C`).

Before running the full report, verify the integer-division trap on its own:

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

Trace what `MarksReport` prints for the input `78 64 91 55 83` before looking at the output.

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

Let's walk through what happened in memory. The first `for` loop fills slots `0` through `4` of `marks` from `Scanner`. The second loop visits each slot once: `total` accumulates `78 + 64 + 91 + 55 + 83 = 371`, `highest` climbs to `91`, and `lowest` drops to `55`. Next, `(double) total / marks.length` produces `74.2`, which lands in the `average >= 60` branch (`C`). Finally, the third loop checks each subject against `40`—since even the lowest mark (`55`) is at least `40`, all five subjects print `pass`.

### Try it yourself

What would a mark of `39` print in the last loop, and what would `average` print if you deleted `(double)`?

:::answer
A mark of `39` is less than `40`, so it already prints `fail`. If you delete `(double)`, `total / marks.length` becomes integer division: `371 / 5` prints `74` instead of `74.2`, though the grade would still happen to be `C`.
:::

## Common mistakes

- Initializing `lowest` (or `highest`) to `0` instead of `marks[0]`, which breaks whenever all marks are positive (for `lowest`) or negative (for `highest`).
- Dividing `total / marks.length` without casting `total` to `double` first, or casting *after* the division like `(double) (total / marks.length)`, which is too late because the decimal is already lost.
- Writing the grade `if` / `else if` checks from lowest to highest (`>= 40` first), which causes high scores like `95` to stop at `D` instead of reaching `A`.
- Using `i <= marks.length` in a loop, which tries to access `marks[5]` and crashes with `ArrayIndexOutOfBoundsException`.

## Summary

- Combining `Scanner`, an `int[]` array, loops, type casting, and `if` / `else if` chains lets you build a complete report in a single `main` method.
- Always initialize `highest` and `lowest` to `marks[0]` so your extremes reflect real array elements rather than an arbitrary `0`.
- Cast `total` with `(double) total / marks.length` before dividing so Java preserves the fractional part of the average.
- Order `if` / `else if` grade thresholds from highest (`90`) down to lowest (`40`) so higher grades are never swallowed by wider conditions.
- Keep the overall grade (based on `average`) and per-subject `pass` / `fail` checks (based on each `marks[i]`) as two separate questions.

## Practice

1. Given the marks `10 20 30 40 50`, trace the total, the cast average, the grade, and the five pass/fail lines.

:::answer
The total is `150`, and `(double) 150 / 5` gives `30.0`. Since `30.0 < 40`, the grade is `F`. In the per-subject loop, `10`, `20`, and `30` print `fail`, while `40` and `50` print `pass`.
:::

2. Suppose you want to add a sixth subject. What must change in the code, and what trap should you avoid?

:::answer
Change `new int[5]` to `new int[6]` and provide six input numbers. Because all three loops use `marks.length`, they automatically adapt to `6`. Never try to write `marks[5] = ...` on a length-5 array—that slot does not exist and will throw `ArrayIndexOutOfBoundsException`.
:::

## Interview Q&A

:::qa
Why must you cast total to double before dividing?
---
Both `total` and `marks.length` are `int`, so `total / marks.length` performs integer division and truncates `371 / 5` to `74`. Casting `(double) total` promotes the numerator first, forcing floating-point division to yield `74.2`. Casting after division is too late because the fraction is already discarded.
:::

:::qa
Why do highest and lowest start at marks[0] instead of 0?
---
`marks[0]` is a guaranteed real value from the dataset. If you start `lowest` at `0` and all marks are between `55` and `91`, `lowest` wrongly stays `0` because no mark is less than `0`. Starting at `marks[0]` avoids inventing numbers outside the array.
:::

:::qa
What is the difference between the overall grade and the per-subject pass/fail check?
---
The grade evaluates one summary number (`average`) using a multi-branch `if` / `else if` chain. The per-subject loop evaluates each individual element `marks[i] >= 40`. A student can pass every subject and still get a `C` average, or fail one subject while keeping a passing average.
:::

:::qa
Why is the array size hardcoded to 5 instead of read from the user?
---
The specification asks for five subjects, so a fixed `new int[5]` fits cleanly. Because every loop uses `marks.length` instead of the magic number `5`, changing the size later requires editing only that single declaration.
:::

:::qa
Which foundational concepts does this project tie together?
---
It combines variables and casting (`(double) total`), `Scanner` input, `int[]` array allocation and indexing, `for` loops for accumulation and filtering, and `if` / `else if` branching—everything covered in Chapters 5 through 10.
:::

### Say this in the interview:

- "Initialize `highest` and `lowest` from `marks[0]` rather than `0` so all-positive or all-negative inputs never skew the result."
- "Cast before dividing—`(double) total / marks.length`—so Java performs floating-point division instead of truncating the fraction."
- "Keep summary aggregation in one clean pass and formatting in well-ordered grade checks from highest band to lowest."
