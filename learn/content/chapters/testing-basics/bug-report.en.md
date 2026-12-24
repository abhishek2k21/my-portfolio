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

Saying "It is broken" does not give the next person enough information to reproduce the same cart—they have no idea that the fee page was open in Chrome 131, that the saved size should have been `S`, and that the screen actually showed `M`. A bug note becomes reproducible only when the title, environment, steps, expected result, and actual result are all filled in. On a real team, a wrong size stays stuck in triage until another engineer can follow the exact steps and see `M` for themselves, and interviewers often ask why high severity and medium priority can belong on the very same ticket.

## Definition

A bug report is a structured note that lets another person reproduce a failure without needing you beside them. It includes a title, environment, preconditions, steps to reproduce, expected result, actual result, severity, priority, and logs with a screenshot.

Each field has one job: the title names the broken behaviour, the environment records the browser and page, preconditions set the starting state, steps give the exact path, expected states the rule, and actual records what appeared. Severity measures the damage, while priority sets the fix order—for instance, in a classroom cart on the fee page in Chrome 131, expecting size `S` and seeing `M` is high severity yet medium priority.

## How it works

### Another person has to run the same cart

You write a bug report for someone who will look at it tomorrow when you are not around. The title immediately tells them which behaviour broke, and the environment gives them the exact browser and page so they don't test in Firefox and close it as "cannot reproduce." Preconditions capture what must already be true before the first click—such as the cart existing with saved size `S`—while the steps guide them to the fee page. Finally, the expected result states the rule so they don't have to guess it, and the actual result records the exact letter shown on screen.

A vague message like "It is broken" provides none of those fields—no title, no steps, no expected or actual result—so two readers can easily picture two completely different bugs, one thinking of size and the other of price. Recording `M` is a concrete fact, whereas an empty string or a vague word like "wrong" leaves every reader guessing what actually appeared.

### Severity is high, and priority is medium

Severity asks how large the damage is. Because the fee page displays the size and the fee calculation depends on that size, showing `M` when the rule requires `S` means a money-facing page is displaying the wrong label, so the severity is high.

Priority asks where the fix sits in the queue. The page still loads in Chrome 131 and the class doesn't grind to a halt, because the teacher can read the saved size `S` from the rule and continue. A crash that blocks every student comes first, so this cart fix sits right behind it at medium priority. High severity and medium priority can easily share one ticket because they answer different questions: severity states the damage, while priority states the queue.

Having a workaround does not lower the severity—reading `S` manually from the rule doesn't repair the broken page, it only keeps the class moving. Write that reasoning in one crisp line on the ticket: the fee is tied to the wrong size, and the page still opens.

### Each heading does its own job

The title should name the behaviour rather than an internal method name: "Classroom cart on the fee page shows size M" still makes sense weeks later, whereas "Bug 1" tells nobody anything. Include the browser version in the environment along with the specific page, because the cart might behave fine on the home page and break only on the fee page.

Preconditions are the starting state, not steps—the cart exists, saved size is `S`, and the fee page opens without a login. Keep the steps themselves short and factual, around three lines: open the fee page, open the cart, and read the size. A long, winding story usually means you've mixed two bugs into one ticket, and any guess about the cause (such as "the size map is reversed") belongs in a separate hypothesis note, never inside the reproduction steps.

The expected result comes from the requirement rule (`S`), and the actual result is what you literally observed (`M`, not "wrong"). Never leave Logs and Screenshot blank either—even noting that the browser console had no error lines is a useful fact. Attach a screenshot showing `M` on the fee page, but remember that a screenshot supports the text rather than replacing it; writing `S` and `M` explicitly ensures the report works even before anyone opens the image.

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
