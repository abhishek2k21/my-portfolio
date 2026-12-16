---
title: "Reading a Result Table"
slug: reading-results
section: performance-testing
description: "A result row has samples, errors, and a percentile. p95 means 95 percent of the lesson samples were at or under that time. An average can hide the tail."
tags: ["p95", "average", "errors"]
code: java
template: concept
---

## Why it matters

An average folds many calls into one number, so five slow calls can hide under ninety-five fast calls and the average still looks fine. Without a percentile you call the tail a pass. An interviewer asks what p95 means, and when an average misleads you. Where you'll see this in a real job: a result table keeps samples, errors, and p95 in separate columns, so one column does not cover another. The rows on this page are lesson rows, and they are not a measured result from a company.

## Definition

A result row has samples, errors, and a percentile. p95 means 95 percent of the lesson samples were at or under that time. The average is the middle math of those samples, and it can hide a slow tail. The English term for this number is percentile, and the percentile in this lesson is p95.

Tiny example: samples 100, errors 0, p95 200. That is a lesson row. On the other row the average is 50 and p95 is 800, so the program says `look-at-tail`. 50, 200, and 800 are lesson numbers, not a measurement.

## How it works

### Samples and errors come first

Samples are the calls the row is counting. Without a sample count, p95 does not say how many calls built that number. p95 on 10 samples is one story. p95 on 100 is another. In this lesson the samples are 100. Errors are the calls that failed. Zero errors means this row has no fail. Zero errors does not turn a slow tail into a pass. Time is a separate column. Errors are a separate column. Do not fold both into the one word fine. The 100 and the 0 on this page are lesson numbers. No tool ran here. You are reading the shape of a row, not a dashboard.

### p95 is the tail's number

p95 means 95 percent of the lesson samples were at or under that time. In this lesson that time is 200. It does not mean every user waited 200. Five percent of the samples can be over 200. A percentile is useful because it does not let one very slow call become the whole story, and it also does not hide the tail the way an average can. Do not call p95 the typical user. Typical is the average's job, and the average can mislead here. 200 is a lesson number. It is not a company's SLA. You say in this lesson p95 is 200.

### An average can hide the tail

On the second lesson row the average is 50 and p95 is 800. The average is small because most samples were fast. p95 is large because the tail is very slow. If you read only 50, you miss the tail. That is why the program prints `look-at-tail`. The rule is not that every large p95 is a production incident. The rule is that a small average and a large p95 together mean you look at the tail first. 50 and 800 are lesson numbers, not a measured result. You read them as a class row. On a real run you would compare your own table. That run is not on this page.

### Do not hide errors behind time

You still read p95 when errors are not zero, but you do not treat zero errors as a prize for speed. If a row has 4 errors and a small p95, the calls are failing fast. A fast fail is not a healthy tail. That is why the first program prints the errors line after the samples and before p95. The order says: how many calls, then how many were wrong, then the tail. The average is not in that order, because an average replaces the tail. The second file brings the average in only so you can see how far it can sit from p95. 50 and 800 are lesson numbers. You do not call them a company's week on a graph. You say that in this lesson row the average is small and the tail is large, so the word is look-at-tail.

| | Average | p95 |
| --- | --- | --- |
| What it is | The middle math of the samples | 95 percent of samples at or under this time |
| Syntax | `average 50` | `p95 200` |
| When to use | You want a middle estimate | You want to see the slow tail |
| Speed or memory | It can pull slow calls downward | It keeps the tail on the row |
| Common pitfall | Treating 50 as the whole story | Calling 200 every user's wait |

Pick p95 for a question about the tail, because an average can hide slow calls under the fast samples.

Samples 100, errors 0, p95 200, average 50, and p95 800 are all lesson rows. Do not turn them into a number from a company's report.

## Example

The first program prints one lesson row. What will the third line be?

```java LessonRow.java run
public class LessonRow {
    public static void main(String[] args) {
        // one lesson row: samples, errors, and p95
        System.out.println("samples 100");
        System.out.println("errors 0");
        System.out.println("p95 200");
    }
}
```

**Expected output**

```output
samples 100
errors 0
p95 200
```

The first line is 100 samples. The second is 0 errors. The third is p95 200. 100, 0, and 200 are lesson numbers, not a measurement. p95 means 95 percent of these lesson samples were at 200 or under. The line does not say every user waited 200.

The second program looks at an average of 50 and a p95 of 800. What will the word be?

```java TailCheck.java run
public class TailCheck {
    public static void main(String[] args) {
        // a small average beside a large p95 means look at the tail
        int average = 50;
        int p95 = 800;
        if (average == 50 && p95 == 800) {
            System.out.println("look-at-tail");
        } else {
            System.out.println("average-ok");
        }
    }
}
```

**Expected output**

```output
look-at-tail
```

The average is 50 and p95 is 800, both lesson numbers. The small average is hiding the tail, so the line is `look-at-tail`. `average-ok` happens when this pair is not the row. This is not a slow night at a company. It is the reading rule.

Try it yourself. The average is 50 and p95 is also 50. Which word does the program print, and why do you not call it a tail?

:::answer
The condition asks for an average of 50 and a p95 of 800 together. p95 is 50, so the word is `average-ok`. The tail is not showing as separate, because p95 is the same as the average. These are still lesson numbers, not a measured result.
:::

## Common mistakes

- Treating an average of 50 as the whole story when p95 is 800.
- Calling p95 200 every user's wait. 95 percent were at that time or under.
- Calling zero errors a pass on speed. Time is a separate column.
- Reading p95 without the samples. Without a count the number is incomplete.
- Calling 100, 200, 50, and 800 a measured result from a company.

## Summary

- **The row.** Samples, errors, and a percentile are separate columns. One does not cover another.
- **p95.** 95 percent of the lesson samples were at that time or under. It is not every user's wait.
- **Lesson row.** Samples 100, errors 0, and p95 200 are lesson numbers, not a measurement.
- **The tail.** When the average is 50 and p95 is 800, the program says `look-at-tail`.
- **Average.** It is the middle math. Slow calls can hide under the fast samples.

The next chapter is Finding the Slow Part. There you will read the signal first, such as p95 up, then name the part, and you will not guess a server.

## Practice

1. What does p95 200 mean, and what does it not mean?

:::answer
It means 95 percent of the lesson samples were at 200 or under. It does not mean every user waited 200. 200 is a lesson number, not a measured SLA from a company. Five percent of the samples can be over 200.
:::

2. What does the program print when the average is 50 and p95 is 800, and why?

:::answer
The program prints `look-at-tail`. The average is small because most samples were fast. p95 is large because the tail is slow. If you read only 50, you miss the tail. 50 and 800 are lesson numbers, not a measured result.
:::

## Interview Q&A

:::qa
What does p95 mean?
---
p95 means 95 percent of the lesson samples were at that time or under. In this lesson that time is 200. It does not mean every user waited 200. Five percent of the samples can be over that time. 200 is a lesson number, not a measured result from a company.
:::

:::qa
How can an average hide a slow tail?
---
An average folds fast samples and slow samples into one number. When most calls are fast, the average stays small, even if some calls are very slow. In this lesson the average is 50 and p95 is 800, so the program says look-at-tail. If you read only the average, the tail does not show in the report.
:::

:::qa
Does zero errors mean the speed is fine?
---
No. Errors are one column and time is another. Zero errors means this lesson row has no fail. p95 can still be large. Do not fold both into the one word fine. Samples 100 and errors 0 are lesson numbers, not a table from a live run.
:::

:::qa
Why do you write the sample count next to p95?
---
Without a sample count, p95 does not say how many calls built that number. 10 samples and 100 samples are different stories. In this lesson the samples are 100. That is a lesson number. You read a row when samples, errors, and p95 are all written. One column alone leaves the question incomplete.
:::
