---
title: "Estimation and Bugs"
slug: estimation-and-bugs
section: agile
description: "Points compare size with work you have done before. Severity says how bad a bug is. Priority says when you fix it."
tags: ["points", "severity", "priority"]
code: none
template: concept
---

## Why it matters

Hours feel exact and then slip. A point only says whether this story is bigger than the last one or about the same. One bug can stop every shopper, and another can show the wrong money once a year. An interviewer asks how severity differs from priority. Where you'll see this in a real job: the refund page says failed after the bank has sent the money, the harm is high, and the priority can stay medium if today's other bug is stopping every shopper.

## Definition

A story point is a number that compares this story with work you have already built. It is not hours. A bug is a break in something that should have worked. Severity says how bad the break is. Priority says when you will fix it. The English terms are story point, bug, severity, and priority. One bug can be high severity and medium priority at the same time.

Tiny example: a status page has been built before, so you call refund status a 3. The page says failed after the money has gone, so the harm is high. The bug that hits every shopper is fixed first, so this bug's priority can stay medium.

## How it works

### A point compares with work you have done

A point is not a promise of hours. A point says: we have done this kind of thing before, and this one is smaller, the same, or bigger. The status page was a 3 last time. Refund status is about that size, because it is the same kind of page, so it is a 3. If it also needs a new bank call you have never built, the size is larger, maybe an 8. The number is a comparison. A team learns its own scale. One team's 3 is not another team's 3. Do not compare points across teams. The reason is that the number is tied to their past work, not to a universal hour.

### The last sprint is evidence

Planning looks at the sum of the points. If the last sprint finished about 10 points, do not pull 30 this time. The last sprint is evidence. A wish is not evidence. This is why you stay away from hours. Hours look exact, then they slip, and the plan lies. A point only says "bigger than the last status page". If a story is an 8 and the sprint has room for a 3, cut the story. A point is not an excuse to squeeze a story into the week. A point shows that it will not fit.

### Severity is harm

A bug is something that should have worked and did not. The page says refund failed after the bank has sent the money. That is a break. Severity asks how much harm there is. High means the user's money looks wrong, or the user cannot finish the job. Low means a label is wrong and the path still works. Severity is the name of the harm, not the calendar. Do not hide it. Rare or daily, the harm stays written on its own. The team can set severity from the harm, because the team runs the break and sees it.

### Priority is time

Priority asks when the fix will happen. A high severity bug can have medium priority when that path is rare and a different bug is stopping every shopper today. The every-shopper bug is fixed first. The rare one stays written as high severity, so the harm is not forgotten. Keep only priority and the harm of the rare bug disappears. Keep only severity and today's release stops while you grab the rare crash first. The product owner sets priority, because this is what users need this week. The team states the severity. The two talk. Neither quietly overwrites the other's word.

| | Severity | Priority |
| --- | --- | --- |
| What it is | How bad the break is | When you fix it |
| Syntax | High when money or the whole path breaks | Medium when it is rare and another bug stops everyone today |
| When to use | When writing the harm, apart from the calendar | When writing this week's order |
| Speed or memory | The harm stays remembered, even if the line is rare | This week's list stays short |
| Common pitfall | Making a rare crash today's first job automatically | Keeping only priority and forgetting high harm |

Keep both, because harm and time are different questions. High severity and medium priority can both be true.

## Example

One bug is below. Guess which word is the harm and which word is the time, before you read the output. The text below is example output, not a live server.

```text
Page says refund failed after the bank sent the money
Hits one shopper a year
Every shopper is blocked by a different bug today
```

The text below is example output, not a live server.

```output
severity: high
priority: medium
points for a familiar status page: 3
```

The harm is high because the money looks wrong. The priority is medium because every shopper is stuck on a different bug today, and this path happens once a year. The point is 3 because a status page has been built before. The point does not say how bad the bug is. The point says size. Severity and priority are different columns.

Try it yourself. A label is wrong, the path still works, and every shopper sees that label today. What are the severity and the priority?

:::answer
Severity is low, because the path works and the money is not cut. Priority can be high, because every shopper sees that label today. The harm is small and the time is soon. Do not merge the two words into one number.
:::

## Common mistakes

- Treating a point as hours. A point is a comparison with work you have done.
- Treating two teams' points as one scale. Each team's 3 is its own.
- Collapsing severity and priority into one word.
- Treating high severity as always today's first job, even when the path is rare.
- Pulling 30 points this time after the last sprint finished about 10.

## Summary

- **Point.** The number compares size with past work. A story like the status page is a 3.
- **Not hours.** Hours feel exact and then slip. A point makes no such promise.
- **Severity.** How much harm. Wrong money on the page is high.
- **Priority.** When the fix happens. A rare high-harm bug can stay medium.
- **Both.** Harm and time are different questions. One word does not erase the other.

This course ends here. The testing path continues with Test Frameworks.

## Practice

1. The last status page was a 3. Refund status is the same kind of page, and it also needs a new bank call you have never built. What number do you consider?

:::answer
The page alone would be a 3, because you have built one. The new bank call makes the size larger, so bigger than 3, maybe an 8. This is not a promise of hours. If the sprint has no room, cut the story. Do not copy another team's 8.
:::

2. A bug is high severity and medium priority. How can both be true?

:::answer
Severity says the money looks wrong, so the harm is high. Priority says when the fix happens. If this path is once a year and every shopper is stuck today on a different bug, that other bug comes first. The rare bug stays written as high severity so the harm is not forgotten.
:::

## Interview Q&A

:::qa
How is a story point different from hours?
---
A point compares this story with work the team has already done. A status page was a 3, so a new page of that kind is a 3. A new bank call makes it bigger. Hours feel exact and then slip. A point does not promise hours. One team's 3 is not another team's 3.
:::

:::qa
How do last sprint's points help the next sprint?
---
If about 10 points finished last time, that is evidence. Pulling 30 this time is a wish, not evidence. A story that does not fit the sprint gets cut. A point is not an excuse to squeeze work into the week. It shows whether the story will fit.
:::

:::qa
What is the difference between severity and priority?
---
Severity asks how bad the break is. Wrong money, or a path that stops, is high. A wrong label with a path that still works is low. Priority asks when you will fix it. High severity and medium priority are both true when the path is rare and a different bug is stopping every shopper today.
:::

:::qa
Why is high severity not always fixed first?
---
The bug that stops the most people today comes first. A rare crash stays written as high harm, and its priority can be medium. Severity alone stops today's release. Priority alone forgets the rare harm. The team states the harm. The product owner states this week's time.
:::
