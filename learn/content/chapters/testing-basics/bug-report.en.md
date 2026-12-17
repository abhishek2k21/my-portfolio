---
title: "Bug Report"
slug: bug-report
section: testing-basics
description: "A bug report is a note another person can reproduce. It fills every field from the title through the screenshot. \"It is broken\" is not a report."
tags: ["bug-report", "severity", "priority"]
code: none
template: concept
---

## Why it matters

"It is broken" does not let the next person run the same cart. They do not know the fee page was open in Chrome 131, the size should have been S, and the screen showed M. A note can be reproduced when the title, the environment, the steps, the expected result, and the actual result are filled. Where you'll see this in a real job, a wrong size stays stuck until someone else walks the same steps and sees M. An interviewer asks why severity high and priority medium can share one note.

## Definition

A bug report is a note another person can reproduce without you. The English term is bug report. It has a title, an environment, preconditions, steps, an expected result, an actual result, a severity, a priority, and logs with a screenshot.

The title names the behaviour. The environment is the browser and the page. The steps are the path. The expected result is the rule. The actual result is what showed. Severity is the impact, which means how large the damage is. Priority is the order of the fix, which means when to pick it up. A small example is the classroom cart. The expected size is S. The actual size is M. The browser is Chrome 131. The page is the fee page.

## How it works

### Another person has to run the same cart

A report is written because you will not be there tomorrow. The next person reads the title and knows which behaviour broke. The environment gives them the same browser and the same page, so they do not try Firefox and say it does not happen for them. Preconditions are the state that must be true before the steps, such as the cart exists and the saved size is S. The steps take them to the fee page. The expected result tells them the rule, so they do not invent one. The actual result tells them the letter on the screen.

"It is broken" gives none of those fields. No title, no steps, no expected result, no actual result. Two people can picture two bugs. One pictures the size. The other pictures the price. That is why it is not a report. M is true. An empty string is not. "wrong" is weak too, because each reader hears a different wrong.

### Severity is high, and priority is medium

Severity asks how large the damage is. The fee page shows the size, and the fee depends on the size. The screen shows M when the rule is S. The wrong size shows the wrong fee. The impact is high, because the page about money shows the wrong label. Here the fee page itself is wrong, so write high.

Priority asks where the fix sits in the order. The page still opens in Chrome 131. The class does not stop, because the teacher can read the saved size S from the rule and continue. A crash that stops every student comes first. The fix for this cart comes after that crash, so the priority is medium. High severity and medium priority can share one note, because they are different questions. Severity states the damage. Priority states the queue.

A workaround does not shrink the severity. Reading S from the rule does not repair the page. It only keeps the class moving, so the order is medium and the damage is high. Write the reason in one line on the report: the fee is tied to the wrong size, and the page still opens.

### Each heading does its own job

The title names the behaviour, not a method. "Classroom cart on the fee page shows size M" still makes sense after the fail. "Bug 1" does not. Write the browser version in the environment. Write the fee page too, because the cart can be right on the home page and wrong on the fee page.

Preconditions are not steps. They are the starting state. The cart exists, the saved size is S, and the fee page opens without a login. Keep the steps short. Three lines are enough: open the fee page, open the cart, read the size. A long story usually means two bugs in one note. A hypothesis, such as "the size map is reversed", does not belong in the steps. A hypothesis is a separate line. The steps are what another person can run without your guess.

The expected result comes from the rule, not from the screen. Here the rule is size S. The actual result is what you saw, not what you wanted. Write M, not "wrong". Do not leave Logs and Screenshot empty. The console had no error line, and that is a fact too. The screenshot shows M on the fee page. A screenshot does not replace the expected result. Write S and M first, then attach the picture. The note still works without the picture when the letters are written.

| | Severity | Priority |
| --- | --- | --- |
| What it is | How large the damage is | Where the fix sits in the order |
| Syntax | high, because the fee shows the wrong size | medium, because the page still opens |
| When to use | When you ask how bad the bug is | When you ask when to pick it up |
| Speed or memory | One label, not the queue | A place in the queue, not the damage |
| Common pitfall | Lowering it because a workaround exists | Copying it from the severity |

Pick both fields. Keep severity high, because the fee page shows the wrong size. Keep priority medium, because the class still runs and a crash comes first.

## Example

You can copy the note below into a ticket. Every heading is filled. Expected is S. Actual is M.

```text
Title: Classroom cart on the fee page shows size M

Environment: Chrome 131, fee page

Preconditions: The classroom cart exists. The saved size is S. The fee page opens in Chrome 131.

Steps to Reproduce:
1. Open the fee page in Chrome 131.
2. Open the classroom cart.
3. Read the size shown on the cart.

Expected: Size S.

Actual: Size M.

Severity: high

Priority: medium

Logs and Screenshot: Screenshot of the fee page with the cart size M. The browser console has no error line. The screenshot does not replace the words S and M.
```

The title names the behaviour, so size M is in it. The environment keeps both the browser and the page, so the next person opens the fee page in Chrome 131. Preconditions keep the saved size S, which is a fact from before the steps. Three steps lead to the cart. Expected is the rule S. Actual is the screen M. Severity is high, because the fee depends on the size and the label is wrong. Priority is medium, because the page still opens and a crash that stops the class is fixed first. The logs say the console was empty, and the screenshot shows M, not a replacement for the words.

Try it yourself. The actual result says "wrong", and the severity was changed to medium so it matches the priority. Where is the note weak?

:::answer
"wrong" means something different to each reader. M is one fact, so the actual result should be M. Severity medium is wrong, because a wrong size on the fee page is a high impact. Priority can stay medium, because order is a different question. Do not turn both into one number.
:::

## Common mistakes

- Treating "It is broken" as a report.
- Writing "wrong" as the actual result, and "the right size" as the expected result.
- Turning severity and priority into one number.
- Mixing a hypothesis into the steps.
- Using a screenshot in place of expected S and actual M.

## Summary

- **Note.** A bug report is what another person can run on the fee page in Chrome 131.
- **Cart.** The expected size is S and the actual size is M. The title names that behaviour.
- **Severity.** It is high, because the fee is tied to the wrong size and the label on the page is wrong.
- **Priority.** It is medium, because the page still opens and a crash fix comes first.
- **Different questions.** Severity is the damage and priority is the order. A workaround does not make the severity low.

The next chapter is Test Plan. One page there says what will be checked, what will not, and when to stop.

## Practice

1. The classroom cart showed size M and the rule was S. What do you write for expected and actual, and why not "wrong"?

:::answer
Expected is Size S. Actual is Size M. "wrong" means something different to each reader. M is the letter that was on the screen. The title and the steps lead to that letter. The environment writes Chrome 131 and the fee page, so the next person opens the same place.
:::

2. Severity is high and priority is medium. How can both be right together?

:::answer
Severity asks about the damage. The fee page shows the wrong size, so the impact is high. Priority asks about the order. The page still opens and a crash that stops the class comes first, so the priority is medium. A workaround lets someone read S from the rule, and it does not repair the page. One number does not cover both questions.
:::

## Interview Q&A

:::qa
Which fields does a bug report have?
---
A title, an environment, preconditions, steps to reproduce, an expected result, an actual result, a severity, a priority, and logs with a screenshot. The title names the behaviour. The environment is Chrome 131 and the fee page. The expected size is S. The actual size is M. "It is broken" gives none of these, so it is not a report. Another person can run the same cart from these fields.
:::

:::qa
Why are severity high and priority medium different?
---
Severity states the damage. The fee depends on the size, and the screen shows M when the rule is S, so the impact is high. Priority states the order of the fix. The page still opens in Chrome 131, and a crash that stops the class comes first, so the priority is medium. A workaround does not shrink the severity. It only keeps the queue at medium. One box for both teaches the reader that impact and order are one number.
:::

:::qa
Why does a hypothesis stay out of the steps?
---
The steps are what another person can run without your guess. "The size map is reversed" is a guess. Keep it on a separate line. Mix it into the steps and the reader treats the rule and the guess as one thing. Open the fee page, open the cart, and read the size first. Expected S and actual M come after that. The guess does not take the place of those letters.
:::

:::qa
Why does a screenshot not replace the expected result?
---
A screenshot can show M on the fee page, but the next person guesses the letter from pixels. Expected S and actual M stay written as words, so the note still works without the picture. The Logs and Screenshot heading also says the console had no error line. An empty heading pretends the logs were forgotten. The picture comes after the letters, not in their place.
:::
