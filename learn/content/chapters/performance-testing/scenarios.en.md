---
title: "Load Scenarios"
slug: scenarios
section: performance-testing
description: "A scenario is one path run at a chosen count. The path stays the same. The count changes the question. 10, 50, 100, and 20 are lesson numbers."
tags: ["scenario", "load", "soak"]
code: java
template: concept
---

## Why it matters

If you change the path and the count together, the result does not say which change made things slow. Checkout at 10 and search at 100 are two different questions, and if you call them one scenario the report gets mixed. An interviewer asks what a scenario is, and why the question changes when the count changes and the path stays. Where you'll see this in a real job: one scenario file keeps one path and writes the count on a separate line, so a review changes only the size, not the destination. The counts on this page are lesson numbers, not measured traffic from a company.

## Definition

A scenario is one path run at a chosen count. The path stays the same. The count changes the question. The English term is scenario. The path is the request, such as checkout. The count is the scripts that run that same path.

Tiny example: checkout at 10, at 50, and at 100, with the word `lesson` on each line. Soak holds the same path at 20. 10, 50, 100, and 20 are lesson numbers. They are not a measurement.

## How it works

### Why the path stays the same

The path is the identity of the scenario. Checkout means the request from the cart to the order. Search means a different request. If you give both one name, a slow result cannot say which path was waiting. That is why the lesson keeps the path on checkout. The count changes, the path does not. The rule exists because you want to read one question at a time. When two changes happen together, you cannot name a cause. You can only say that something changed. In an interview this line is enough: the path stays, the count changes the question.

### The count changes the question

Checkout with 10 scripts and checkout with 100 scripts are the same path and a different question. A small count checks that the path runs at all. A larger count checks whether that same path stays inside the limit at the expected size. In this lesson the three counts are 10, 50, and 100, and each line carries the word `lesson`. This is not a table from a run. This is not a company's peak. The label is on every line because a reader remembers the number alone. The word lesson stops that memory from becoming a measurement. You do not say the site has 10 users. You say checkout at 10, lesson.

### Soak is the same path at one count

Soak is not a new path. Soak is the same checkout, held at a count of 20. The count does not climb. The question is time, not size. Hours do not run on this page. The program only prints the line `soak checkout 20` so you can see that the path is the same and the count is one number. 20 is a lesson number too. If you move the count from 10 to 100 inside a soak, it is no longer a soak. It became another scenario, one where the size is also changing. Keep the name separate. Do not change the path unless you mean to write a new question.

### The lesson word is on the same line

The word `lesson` is not in a footnote. It is on the same line as the count. A footnote falls off when someone copies. A person pastes one line onto a slide, `checkout 100`, and 100 becomes a measured peak. With lesson on the same line, the label travels with the copy. That is why the three lines and the soak line all carry a label, and the soak line also says soak, so the time question stays visible next to the size question. Do not read 20 as a step between 10 and 100. A soak does not climb. 10, 50, and 100 change the size. 20 holds one count. All four numbers are lesson assumptions. A tool did not produce them.

| | Same path, new count | New path and new count |
| --- | --- | --- |
| What it is | One scenario, a new size | Two changes at once |
| Syntax | `checkout 10 lesson` | `checkout` then `search` |
| When to use | You want the effect of size | A new path is a separate question |
| Speed or memory | One request shape, a new count | Two shapes, hard to compare |
| Common pitfall | Calling 10, 50, 100 a measured peak | Calling both changes one cause |

Pick the same path and a new count when you are reading a question about size, because then only the count changed and the path is as it was.

10, 50, 100, and 20 on this page are lesson assumptions. Do not turn them into a number from a company's sale day. No tool started here.

## Example

The first program prints checkout at three counts. Each line has lesson. What will the third line be?

```java CheckoutCounts.java run
public class CheckoutCounts {
    public static void main(String[] args) {
        // one path at three lesson counts
        System.out.println("checkout 10 lesson");
        System.out.println("checkout 50 lesson");
        System.out.println("checkout 100 lesson");
    }
}
```

**Expected output**

```output
checkout 10 lesson
checkout 50 lesson
checkout 100 lesson
```

The path is `checkout` on all three lines. The count is 10, then 50, then 100. The word `lesson` is on every line. 10, 50, and 100 are lesson numbers, not a measurement. The program does not start a load tool. It only shows that the path stays the same and the count changes the question.

The second program holds the same path for a soak. The count is 20. What will the line be?

```java SoakHold.java run
public class SoakHold {
    public static void main(String[] args) {
        // the same path held at one lesson count
        System.out.println("soak checkout 20");
    }
}
```

**Expected output**

```output
soak checkout 20
```

The line says soak, the path is checkout, and the count is 20. The count is not climbing. 20 is a lesson number. This is not a run of many hours. It is the label that the same path is held at one count.

Try it yourself. Keep checkout at 50 and drop the word lesson. What can a reader get wrong?

:::answer
The line becomes `checkout 50`. The path and the count are still there, but the label lesson is gone. A reader can treat 50 as measured traffic. On this page 50 is a lesson number. Dropping the word lesson makes the number look like a measurement.
:::

## Common mistakes

- Changing the path and the count together, then naming one cause.
- Calling 10, 50, and 100 a company's peak. They are lesson numbers.
- Dropping the word lesson from each line. The number alone looks like a measurement.
- Climbing the count from 10 to 100 inside a soak. That is no longer a soak.
- Calling checkout and search one scenario. Two paths are two questions.

## Summary

- **Scenario.** One path, one chosen count. The path is the identity. The count is the size of the question.
- **Same path.** Checkout at 10, 50, and 100 is the same path. Only the count changed.
- **Lesson label.** Each line says `lesson`. 10, 50, 100, and 20 are not a measured result.
- **Soak.** The same checkout, held at a count of 20. The count does not climb.
- **One change.** Read one change at a time. Do not call two changes one cause.

The next chapter is Reading a Result Table. There you will read samples, errors, and p95 as a lesson row, and you will not treat the average as the tail.

## Practice

1. Why are checkout at 10 and checkout at 100 the same scenario, and why is the question different?

:::answer
The path is checkout in both, so the identity of the scenario is the same. The count went from 10 to 100, so the size of the question changed. 10 and 100 are lesson numbers, not a measurement. The word lesson is on each line so the number does not become live traffic.
:::

2. Why does the count not climb in `soak checkout 20`?

:::answer
Soak holds the same path at one count. The question is time, not a changing size. 20 is a lesson number. If the count moved from 10 to 100, that would become a new scenario. This page does not run for hours. The line is only a label.
:::

## Interview Q&A

:::qa
What is a scenario?
---
A scenario is one path run at a chosen count. The path stays the same, such as checkout. The count changes the question. In this lesson checkout is at 10, 50, and 100, with the word lesson on each line. These numbers are lesson assumptions. They are not measured traffic from a company.
:::

:::qa
Why do you not change the path and the count together?
---
When two changes happen together, the result does not say which change made things slow. You can only say that something changed. If you keep the path, the count is the new question. A new path is a separate scenario, and it needs its own name. Read one question at a time.
:::

:::qa
Why do you not call 10, 50, and 100 a peak?
---
All three are lesson numbers. No tool ran here, and no company's traffic was measured. The word lesson is on every line so the number alone does not look like a measurement. When a team gives a real target, the count changes. Until then you say checkout at this count, lesson.
:::

:::qa
How is a soak scenario different from the load scenario?
---
The three load lines change the count: 10, 50, and 100. Soak keeps one count, 20 in this lesson, and the path is still checkout. The count does not climb because the question is time. This page does not run a long test. The line `soak checkout 20` only prints that label.
:::
