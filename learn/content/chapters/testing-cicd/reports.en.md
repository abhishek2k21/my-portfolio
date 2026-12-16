---
title: "Reading a Test Report"
slug: reports
section: testing-cicd
description: "A report counts pass, fail, and skip. Fail means the check ran and the result was wrong. Skip means the check did not run. A green count with skips can hide work."
tags: ["report", "fail", "skip"]
code: java
template: concept
---

## Why it matters

If you only look at a green count, two checks can be missing and you still say pass. Fail and skip are different: one ran and was wrong, and the other did not run. An interviewer asks why a skip is not a pass, and why you read the fail line first. Where you'll see this in a real job: a report shows all three counts, and a review opens the fail first, not the green total. The counts on this page are lesson counts, not a company's report, and a green total alone is not enough.

## Definition

A report counts pass, fail, and skip. Fail means the check ran and the result was wrong. Skip means the check did not run. The English names are pass, fail, and skip. A green count with skips can hide work.

Tiny example: pass 2, fail 0, skip 0 is a clean lesson row. On pass 2, fail 1, skip 1 the program also says `read-the-fail`. These are lesson counts, not a measurement.

## How it works

### Fail ran, and it was wrong

Fail is written when the check ran and the actual result was different from the expected one. The check did its work. The result was wrong. That is why fail is the most important line in the report. Hide it and the bug never reaches the report. In this lesson the second row has fail 1. One check ran and was wrong. The program prints `read-the-fail` after that row, so you do not stop on the green pass 2. Pass 2 does not say everything is fine. Pass only counts the checks that ran and were right. Fail is a separate column.

### Skip did not run

Skip happens when the check did not run at all. An assumption was false, or a line ignored the check, and the check stayed quiet. Calling quiet a pass is a false claim. Pass means the result was right. Skip means there is no result, because the check did not run. In this lesson skip 1 sits on that second row. One check is missing. A green count can cover that gap if you only read pass. That is why the three numbers are read together. Do not call a skip a fail. Fail returned a result, and it was wrong. Skip returned no result. Folding both into the one word red makes the report muddy.

### A clean row still says all three

The first lesson row is pass 2, fail 0, skip 0. In these lesson numbers, no work is hidden. Fail is zero and skip is zero. You still read the skip column. If the column is missing, you do not know whether it was zero or the report left it out. That is why a clean row still prints three lines. 2, 0, and 1 are lesson counts. No suite ran here. This is not a week on a company's dashboard. You are learning the shape: pass, fail, skip, and when there is a fail you read the fail first.

### The order you say it in

Read the mixed row in the order the program prints it. First `pass 2`. Stop. Then `fail 1`. That is why the line is `read-the-fail`. Then `skip 1`. If you stop on pass, you drop two facts: one check came out wrong, and one check did not run. The clean row uses the same order, with zeros. Saying zero is different from saying the column was missing. You say fail zero, skip zero. You do not say the report never had a fail column. The lesson counts are small so you remember the shape. 2 and 1 are not a team's total for a week. A large number here would make a reader think of a measurement. That is why the program prints the same small counts the definition uses.

| | Fail | Skip |
| --- | --- | --- |
| What it is | The check ran, the result was wrong | The check did not run |
| Syntax | `fail 1` | `skip 1` |
| When to use | The result differed from expected | The check did not run |
| Speed or memory | One check that ran | No run |
| Common pitfall | Hiding it under pass 2 | Calling a skip a pass |

Read the fail line first, because that is where a check ran and the result was wrong. Skip stays separate, and it does not become a pass. Do not make pass 2 the headline. A headline stops the reader before skip and fail. The program does not print a headline. It prints the lines, and the last line says which one to read.

Pass 2, fail 0, skip 0, fail 1, and skip 1 are lesson counts. Do not call them a company's report.

## Example

The first program prints a clean lesson row. What will the third line be?

```java CleanReport.java run
public class CleanReport {
    public static void main(String[] args) {
        // a lesson report with nothing skipped and nothing failed
        System.out.println("pass 2");
        System.out.println("fail 0");
        System.out.println("skip 0");
    }
}
```

**Expected output**

```output
pass 2
fail 0
skip 0
```

Pass is 2, fail is 0, skip is 0. All three are lesson counts. Skip zero is shown so the column does not stay hidden. No suite ran on this page. This is not a measured company report.

The second program prints a mixed row. What will the last line be?

```java MixedReport.java run
public class MixedReport {
    public static void main(String[] args) {
        // a fail ran and was wrong; a skip did not run
        System.out.println("pass 2");
        System.out.println("fail 1");
        System.out.println("skip 1");
        System.out.println("read-the-fail");
    }
}
```

**Expected output**

```output
pass 2
fail 1
skip 1
read-the-fail
```

Pass 2 is still there. Fail 1 means one check ran and was wrong. Skip 1 means one check did not run. The last line is `read-the-fail`, so you do not stop on pass 2 and call it green. This is a lesson row, not a live dashboard.

Try it yourself. You read only `pass 2` and you drop fail 1 and skip 1. What are you hiding?

:::answer
You are hiding one wrong result and one check that did not run. Pass 2 is only the checks that ran and were right. Fail and skip are separate. The line `read-the-fail` is there for that reason. The counts are a lesson, not a company's report.
:::

## Common mistakes

- Treating pass 2 as the whole report when fail 1 is also there.
- Calling a skip a pass. A skip did not run.
- Putting fail and skip in one red bucket. They mean different things.
- Dropping skip 0 from a clean row. A missing column erases the difference between zero and hidden.
- Calling 2, 1, and 0 a company's weekly report. They are lesson counts.

## Summary

- **Three counts.** A report counts pass, fail, and skip. One does not stand in for another.
- **Fail.** The check ran and the result was wrong. Read this line first.
- **Skip.** The check did not run. A skip is not a pass.
- **Green trap.** On pass 2, fail 1, skip 1 the program says `read-the-fail`.
- **Lesson counts.** 2, 0, and 1 are lesson numbers. No suite ran here.

The next chapter is The Test Pyramid. There the lesson shape for unit, API, and UI is 70, 20, 10, and that shape is not a law.

## Practice

1. What is the difference between fail and skip?

:::answer
Fail means the check ran and the result was wrong. Skip means the check did not run, so there is no result. You do not call a skip a pass. Do not fold the two into one word. In this lesson's mixed row, fail 1 and skip 1 are both present, and the line is read-the-fail.
:::

2. Why does the skip line still print on pass 2, fail 0, skip 0?

:::answer
Showing skip 0 says the column is present and its value is zero. Drop the column and the reader does not know whether it was zero or the report hid the skip. These are lesson counts. No suite ran on this page.
:::

## Interview Q&A

:::qa
What do the three counts in a report say?
---
Pass counts the checks that ran and were right. Fail counts the checks that ran and whose result was wrong. Skip counts the checks that did not run. The three are separate. On this page pass 2, fail 0, skip 0 is one lesson row. This is not a company's report.
:::

:::qa
Why do you not call a skip a pass?
---
Pass means the result was right. Skip means the check did not run, so no result was produced. Calling quiet a pass is a false claim. A green count with skips can hide work. That is why you read the skip column, even when the value is zero.
:::

:::qa
When does read-the-fail show up?
---
When the lesson row is pass 2, fail 1, and skip 1. Pass 2 alone looks green. Fail 1 says one check ran and was wrong. The program prints the last line read-the-fail so you read the fail first. This is not a live dashboard. The counts are a lesson.
:::

:::qa
Why should fail and skip not become one red bucket?
---
Fail returned a result, and it was wrong. Skip returned no result. If you put both in one bucket, you cannot say whether the check ran or stayed missing. The report's job is to show that difference. This lesson's mixed row prints the two numbers apart.
:::
