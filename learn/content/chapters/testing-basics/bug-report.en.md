---
title: "Bug Report"
slug: bug-report
section: testing-basics
description: "A bug report is a note another person can reproduce. It needs a title, steps, expected, actual, and severity. \"It is broken\" is not a report."
tags: ["bug-report", "steps", "actual"]
code: java
template: concept
---

## Why it matters

"It is broken" does not let the next person run the same cart. They do not know the size should have been S and the screen showed M. A note can be reproduced when the title, the steps, the expected, and the actual are filled. An interviewer asks for a fail on a blank actual. Where you'll see this in a real job: a wrong size, like this classroom cart, stays stuck until someone else walks the same steps and sees M.

## Definition

A bug report is a note another person can reproduce without you. The English term is bug report. It needs a title, steps, an expected result, an actual result, and a severity. The title names the behaviour. The steps are the path. The expected result is the rule. The actual result is what happened. The severity is how bad that is.

Tiny example: a classroom cart. The expected size is `S`. The actual size is `M`. This is not a company bug. "It is broken" has no actual result in the note, so it is not a report.

## How it works

### Another person has to run it

A report is written because you will not be there tomorrow. The next person reads the title and knows which behaviour broke. The steps take them to the same cart, not over your shoulder. The expected result tells them the rule, so they do not invent one. The actual result tells them what showed up. After those four, severity says the impact. That was a separate idea in the previous chapter. Here it is a field on the note, not the name of a state. The life cycle moves the note. The report is the note the first state stands on. Without the note, new is empty.

"It is broken" gives none of those fields. No title, no steps, no expected result, no actual result. Two people can picture two bugs. One pictures the size. The other pictures the price. That is why it is not a report. The model prints `pass` when the title, the steps, the expected result, and the actual result are filled. Severity should be filled too, because without the impact the reader does not know the weight. On a blank actual the model prints `fail`. Filled neighbours do not take the place of the actual result.

### The classroom cart

The sample is a classroom cart, not a real shop order. Title: classroom cart shows size M. Steps: open the classroom cart. Expected: `S`. Actual: `M`. Severity: medium, because the size is wrong and checkout does not stop in this lesson. Those five lines are enough. Do not write an essay. A hypothesis, such as "the size map may be reversed", does not belong in the steps. A hypothesis is a separate line. The steps are what another person can run without guessing. Keep a screenshot when the text is not enough. A screenshot does not replace the expected result. Write `S` and `M` first.

A blank actual stops the reproduce. The reader can learn from the title that some size broke, and still has no letter from the screen. Without `M` the note stays unfinished. The reader knows you wanted a size and does not know what the screen showed. `M` is the fact that makes the bug a bug. Do not write "wrong" when you know `M`. Wrong means something different to each reader. `M` means one thing. The expected result is `S` too, not "the right size". Right stays empty until `S` is written.

### What each field is for

The title names the behaviour, not a method. "Cart shows size M" still makes sense after the fail. "Bug 1" does not. Keep the steps short. A long story usually means two bugs in one note. The expected result comes from the rule, not from the code's output. The actual result is what you saw, not what you wanted. Severity is its own line. Do not write it in the place of priority. Priority is when you fix it, and that was the previous idea. Severity on the report is enough for this chapter. One box for both teaches the reader that impact and order are one number.

Do not clear the actual result to make the report look fine. If the actual result is `M`, leave `M`, even though the expected result is `S`. The difference is the bug. If you set the actual result equal to the expected result, the note becomes a lie and the model can still print pass, because the field is not empty. Filled also has to be true. `M` is true. An empty string is not.

| | Full report | "It is broken" |
| --- | --- | --- |
| What it is | A note another person can run | A complaint with no fact |
| Syntax | title, steps, expected `S`, actual `M` | no fields |
| When to use | The size on screen is wrong | Never, it is not a report |
| Performance or memory | Five short lines | One line, and nobody can reproduce it |
| Common pitfall | Writing "wrong" as the actual result | Treating it as a ticket |

Pick the full report when another person must be able to run it, because both `S` and `M` are written. Do not pick "It is broken", because it has no actual result.

The programs below are lesson models. They are not a test tool. They call a filled note pass and a blank actual fail. No cart opens by itself here.

## Example

The first model fills the classroom cart note. Is it pass or fail? Guess.

```java FullReport.java run
public class FullReport {
    public static void main(String[] args) {
        // lesson model: a classroom cart report with title, steps, expected, and actual filled
        String title = "Classroom cart shows size M";
        String steps = "Open the classroom cart";
        String expected = "S";
        String actual = "M";
        String severity = "medium";
        boolean filled = !title.isEmpty() && !steps.isEmpty()
                && !expected.isEmpty() && !actual.isEmpty() && !severity.isEmpty();
        System.out.println(filled ? "pass" : "fail");
    }
}
```

The actual result `M` is filled. Will it pass or fail? Guess, then read the output.

```output
pass
```

It prints `pass` because the title, the steps, the expected `S`, the actual `M`, and the severity medium are all filled. This is not a company bug. It is a classroom cart. `S` and `M` differ, and the note still passes, because a report passes when another person can run it. That is not a pass for the product.

The second model keeps the same note and leaves the actual result blank. Guess the line.

```java BlankActual.java run
public class BlankActual {
    public static void main(String[] args) {
        // lesson model: the same cart report fails when actual is blank
        String title = "Classroom cart shows size M";
        String steps = "Open the classroom cart";
        String expected = "S";
        String actual = "";
        String severity = "medium";
        boolean filled = !title.isEmpty() && !steps.isEmpty()
                && !expected.isEmpty() && !actual.isEmpty() && !severity.isEmpty();
        System.out.println(filled ? "pass" : "fail");
    }
}
```

The actual result is blank. Will it pass or fail? Guess, then read the output.

```output
fail
```

It prints `fail` because `actual` is an empty string. The title, the steps, the expected result, and the severity are filled, and the note still fails. Without `M` the next person does not know what the screen showed. "It is broken" fails in the same way. It never has an actual result.

Try it yourself. The actual result says "wrong" instead of `M`. The field is not empty. Why is the report still weak?

:::answer
"wrong" is a filled field, so the empty-string check would pass. The next person still does not know the size. Write `M`. Write expected `S`. Wrong and right mean something different to each reader.
:::

## Common mistakes

- Treating "It is broken" as a report.
- Leaving the actual result blank when the screen showed `M`.
- Writing "wrong" as the actual result, and "the right size" as the expected result.
- Mixing a hypothesis into the steps.
- Writing severity and priority in one box.

## Summary

- **Note.** A bug report is what another person can reproduce.
- **Five fields.** Title, steps, expected, actual, and severity.
- **Cart.** On the classroom cart the expected size is `S` and the actual size is `M`. This is not a company bug.
- **Blank actual.** A blank actual fails the note, even when the other fields are filled.
- **Model.** These programs show pass and fail. They are not a test tool.

The next chapter is Test Plan. There one page says what will be checked, what will not, and when to stop.

## Practice

1. The classroom cart showed size `M` and the rule was `S`. Which two lines does the report need, and why not "wrong"?

:::answer
Expected `S` and actual `M`. "wrong" means something different to each reader. `M` is one fact. The title and the steps lead to that fact. Severity says the impact on its own line.
:::

2. The title, the steps, the expected result, and the severity are filled. The actual result is blank. What does the model print, and why?

:::answer
The model prints `fail`. With a blank actual the next person does not know the fact on the screen. The other fields do not fill that place. "It is broken" is not a report for the same reason.
:::

## Interview Q&A

:::qa
Which fields does a bug report have?
---
A title, steps, an expected result, an actual result, and a severity. The title names the behaviour. The steps take another person to the same cart. The expected result is the rule, such as size S. The actual result is what showed, such as size M. Severity is the impact. "It is broken" gives none of these.
:::

:::qa
Why does a blank actual fail the note?
---
The next person does not know what the screen showed. Expected S alone does not reproduce the bug. M is the fact that shows the bug. Filling the title and the steps does not fill the actual result. That is why the model prints fail.
:::

:::qa
Why is this sample not a company bug?
---
It is a classroom cart. The expected size is S and the actual size is M. There is no shop order, no private count, and no internal design in the note. The sample stays small so the fields are visible. The truth is in the fields, not in a brand.
:::

:::qa
Why does a hypothesis stay out of the steps?
---
The steps are what another person can run without your guess. "The size map is reversed" is a guess. Keep it on a separate line. Mix it into the steps and the reader treats the rule and the guess as one thing. Write S and M first, then the guess.
:::
