---
title: "Why Performance Tests Exist"
slug: why-performance-tests
section: performance-testing
description: "A performance test asks how the system behaves under a chosen load. The 100 users and the 1 percent on this page are lesson numbers, not a measurement."
tags: ["performance", "load", "stress"]
code: java
template: concept
---

## Why it matters

One correct click only says that one user got a page. It does not say how many errors appear when many scripts send a request together. A performance test is that question, and without it you give the name speed to a single page. An interviewer asks for load, stress, soak, and spike as separate questions, and also asks whether a number is a lesson or a measured result. Where you'll see this in a real job: a checkout plan writes the expected count first, then the error-rate limit for that count, and keeps calling the limit a lesson assumption until the team gives a real target.

## Definition

A performance test asks how the system behaves under a chosen load. Load is the expected count. Stress goes past that count. Soak holds the same count for a long time. Spike jumps the count. The English term for this test is performance test.

Tiny example: the lesson question for load is the line `100 users, error rate under 1 percent`. Here 100 and 1 percent are lesson numbers. They are not a measured result from a company. You read them as a class assumption. You do not read them as a dashboard.

## How it works

### The question comes before the tool

A performance test starts when the question is already written. The question has two parts: how many users, and which limit. Users here are not people. Users are scripts that send a request. A tool calls them a virtual user. So 100 users means 100 scripts. No tool starts on this page. You only learn the shape of the question. A graph is useful when you already know what pass means. Without a limit, the word fast becomes a feeling, and a feeling changes for every reader.

### Load is the expected count

Load means you hold the expected count steady. The expected count is the number you chose in the question. In this lesson that number is 100. You do not turn 100 into 500 in the middle of the run, because then the question changed. The error-rate limit in this lesson is under 1 percent. 100 and 1 percent are lesson numbers, not a measurement. They did not come from a company's traffic. You say them as a class assumption. When a team gives a real target, you change the number. Until then the label stays lesson. Load is the daily test because each day you want the same check: at the expected count, is the error rate inside the limit? A fast page that returns errors is not a load pass. If the time looks fine and the requests fail, the question was incomplete. That is why the count and the error rate sit on one line.

### Stress goes past the limit

Stress goes past the expected count. The reason is that you want to see the first thing that breaks. The break can be an error, a timeout, or a very slow response. Stress is not the daily test. The daily question is load, small and repeatable. You run stress when you are looking for the limit. Adding more users after errors climb makes that question muddy. You stop first and see which signal broke. That run does not happen on this page. You only keep the name separate so the report does not answer the wrong question.

### Soak is time, and a spike is a jump

Soak holds the same path for a long time. The count does not have to change. The time does. The reason is that some bugs do not show in the first minute. A connection that never returns to the pool slowly uses up the seats. Memory can climb slowly. This page does not run for hours. You only keep the name of the question, so the first minute does not become the whole story. A spike is different. A spike jumps the count. Stress walks past the limit. A spike is a jump. A system that survives a slow climb can fail a jump, because the pool is empty at that instant. Quiet samples pull an average down, so an average can hide the jump. Do not rename a spike to load or to stress. The four names stay apart because the four questions are different. One report cannot answer all four.

| | Load | Stress | Soak | Spike |
| --- | --- | --- | --- | --- |
| What it is | The question at the expected count | The question past that count | The question over a long time | The question at a sudden jump |
| Syntax | `100 users` | `past the count` | `hold the count` | `jump the count` |
| When to use | The daily plan | You are looking for the limit | You are looking for a slow bug | The question is a sudden crowd |
| Speed or memory | The count stays steady | The work keeps growing | The time is long | The count changes in one moment |
| Common pitfall | Making stress the daily test | Adding users after errors climb | Treating the first minute as the whole story | Hiding the jump inside an average |

Pick load for the daily plan, because that is the expected count, and the error-rate limit is written with it.

Every number on this page is a lesson assumption. 100 users and an error rate under 1 percent are not a measured result from a company. Without the label lesson, a reader treats 100 as live traffic.

## Example

The first program prints four names, one question on each line. Before the output, guess: what is the first name?

```java LoadKinds.java run
public class LoadKinds {
    public static void main(String[] args) {
        // four names, one performance question each
        System.out.println("load");
        System.out.println("stress");
        System.out.println("soak");
        System.out.println("spike");
    }
}
```

**Expected output**

```output
load
stress
soak
spike
```

The first line is `load`, the question at the expected count. The second is `stress`, past that count. The third is `soak`, a long time. The fourth is `spike`, a sudden jump. The program does not start a tool. It only keeps the four names apart so you do not fold them into one word.

The second program prints the lesson question for load. 100 and 1 percent are lesson numbers, not a measurement. What will the whole line be?

```java LoadQuestion.java run
public class LoadQuestion {
    public static void main(String[] args) {
        // lesson question for load, not a measured result
        System.out.println("100 users, error rate under 1 percent");
    }
}
```

**Expected output**

```output
100 users, error rate under 1 percent
```

The line has the count and the error-rate limit. Both are lesson numbers. This is not a table from a run, and it is not a company's traffic. If you write only `100 users`, the limit disappears and fast becomes a feeling again.

Try it yourself. The load count is 40 and the error-rate limit stays at 1 percent. What is the line, and what kind of number is 40?

:::answer
The line is `40 users, error rate under 1 percent`. Both 40 and 1 percent are lesson numbers. This is not a measured result from a run. The question stays the same: at the expected count, is the error rate inside the limit?
:::

## Common mistakes

- Treating one correct click as performance. One click is only the functional question.
- Making stress the daily test. The daily question is load.
- Judging a soak from the first minute. The soak question is a long time.
- Hiding a spike inside an average. The jump sinks under the quiet samples.
- Calling 100 users a company's traffic. That number is a lesson, not a measurement.

## Summary

- **The performance question.** This test asks how the system behaves under a chosen load, not whether one click was correct.
- **Load.** The expected count stays steady, and the error-rate limit is written on the same line.
- **Stress.** The count goes past the limit so the first break can show, and this is not the daily test.
- **Soak and spike.** Soak is a long time. A spike is a sudden jump. Both names stay separate from load.
- **Lesson numbers.** 100 users and 1 percent are lesson assumptions. They are not a measured result from a company.

The next chapter is JMeter Plan Shape. There you will separate the thread group, the sampler, and the listener, without opening the GUI.

## Practice

1. What is the difference between load and stress, and what kind of number is 100 users?

:::answer
Load holds the expected count steady. Stress goes past that count so the first break can show. 100 users is a lesson number on this page. It is not measured traffic from a company. The lesson limit for the error rate is under 1 percent, and that is not a measurement either.
:::

2. Why should you not call soak and spike by the name load?

:::answer
The soak question is about time. The count can stay the same while the run stays long, so a slow bug can show. The spike question is about a sudden jump. Stress walks past the limit, and a spike jumps. If you call all three load, the report answers the wrong question.
:::

## Interview Q&A

:::qa
How is a performance test different from a functional test?
---
A functional test asks whether one user's answer is correct. A performance test asks how the system behaves under a chosen load. Load is the expected count. In this lesson that count is 100 users and the error-rate limit is under 1 percent. Both are lesson numbers, not a measured result from a company.
:::

:::qa
How do you say load, stress, soak, and spike in one line each?
---
Load holds the expected count steady. Stress goes past that count. Soak holds the same count for a long time. Spike jumps the count. The four names are four questions. Do not call one of them the report of another, because a changed question is a changed answer.
:::

:::qa
Why can you not call 100 users and 1 percent a result?
---
Both are lesson numbers on this page. No tool ran here, and no company's traffic was measured. You say that in this lesson the load question is 100 users and an error rate under 1 percent. When a team gives a real target, the number changes. Until then the label stays lesson.
:::

:::qa
Why does the load question include an error rate?
---
A count alone does not say what pass means. A page can fail quickly and the time will look small. The error rate compares fails with requests. In this lesson the limit is under 1 percent, and that is a lesson number. Without a limit, fast stays a feeling, and a feeling changes for every reader.
:::
