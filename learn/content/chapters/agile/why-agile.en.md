---
title: "Why Agile"
slug: why-agile
section: agile
description: "Ship a small slice this week, learn from it, then ship the next slice. A year-long drop hides mistakes. Agile is not the absence of a plan."
tags: ["agile", "slice", "release"]
code: none
template: concept
---

## Why it matters

A single release at the end of the year hides a tax bug, unclear words, and a missing button until the last week. A small slice this week shows those same mistakes while a fix is still cheap. Without a written plan the team cannot decide which piece ships this week. An interviewer asks why Agile keeps a release small, and how the plan is written. Where you'll see this in a real job: refund status reaches users this week, and the receipt stays in next week's slice.

## Definition

Agile is a way of building. You ship a small slice this week, learn from users, and build the next slice from that lesson. The English term is Agile. A slice is a piece a user can try this week. The whole shop is not one slice. Refund status is a slice, because a shopper can open the page and see that the money is coming.

Agile does not mean the plan is never written. A plan exists, but it is short, and it can change next week. A long list for the whole year is not locked on day one. Tiny example: this week only the status page. Next week the receipt. Those are two slices, and each one has a written plan.

## How it works

### A year-long drop hides the mistake

The team writes the whole checkout in one list. Design, tax, refund, receipt, and payment sit in one release. The release is in December. During the months in between, a shopper tries nothing. If the tax line is wrong, it stays hidden until December. If the words are unclear, they stay hidden too. When the release opens, a lot of code already stands on that wrong guess. The fix is no longer one line. The fix becomes several screens. The long list is risky because the check arrives late, not because a list is a bad object.

### A one-week slice

This week the team takes only refund status. A shopper opens the order and sees that the money is coming. That page ships. The shopper tries it. If the line is unclear, the team learns it this week. Next week that line changes, or the receipt arrives, whichever the lesson asks for. A week works because it is long enough for a real check and short enough that a wrong guess is still cheap. Two days often leave the status page unfinished. Three months turn the same page into a hidden drop again. Some teams use a two-week box. The idea stays the same: a small slice, a fixed date, then learning.

### The plan stays written

Agile does not tell you to leave the board empty. This week's slice is written down. It names the user, what that user will try, and how done will be checked. The plan is short. It is not a locked list for the year. The next slice locks after this week's lesson has arrived. People call unwritten work Agile, and that name is wrong. The plan has a short life. The plan still exists. Write what you learned. Otherwise next week repeats the same mistake. Five lines can be enough. Zero lines are not enough.

### The date stays, the scope moves

If the receipt does not fit this week, the receipt moves to next week. The status page still ships this week. Stretching the date means making the slice big again. A big slice brings the old problem back. So the scope moves and the date stays. Regulated work still has a review. Agile does not remove the review. The review sits on the small slice, so the reviewer sees a page that runs, not a month of files. The reviewer's question stays the same. Can a user try this, and does the check pass?

| | One big release | A one-week slice |
| --- | --- | --- |
| What it is | The whole shop once, at the end of the year | One user-facing piece this week |
| Syntax | One long list, one release date | This week's slice, next week's slice |
| When to use | When a user's answer will not change the next piece | When a user's answer can change the next piece |
| Speed or memory | A mistake stays hidden for months inside a long list | A short list each week, and the lesson is written that week |
| Common pitfall | Calling the meetings Agile while the release is still yearly | Changing the slice every day, so nothing ships by Friday |

Pick the one-week slice when a user's answer can change the next piece, because a mistake hidden for a year costs more than a mistake caught this week.

## Example

Two plans are below. Guess which plan shows a tax bug this month, before you read the output. The text below is example output, not a live server.

```text
This week: refund status
Show it to shoppers
Write what was unclear
Next week: receipt
```

The text below is example output, not a live server.

```output
week plan: status ships now
year plan: checkout waits until December
```

In the week plan the status page opens this week. If the tax line is wrong, the shopper says so this week. In the year plan that bug can stay hidden until December, because there is nothing to try in between. You move the receipt to next week. You do not throw the year's work away. You only move the piece that did not fit.

Try it yourself. Refund status has shipped. Users say the status line is unclear. What should next week's slice be?

:::answer
Next week's slice is the status words, not the receipt. Fix the line users already tried. The receipt comes after that. Write the lesson into the plan so the next slice does not start in the dark. Next week's date still stays fixed.
:::

## Common mistakes

- Treating Agile as a reason to write nothing down. What you learned still has to be written.
- Putting the whole shop in one release and calling the meetings Agile.
- Changing the slice every day, so users have nothing to try by the end of the week.
- Treating a document as the slice. A slice is something a user can try.
- Dropping the review. A small release still needs a review. Agile does not erase it.

## Summary

- **Small slice.** One piece ships this week. The whole shop does not ship at once.
- **Learning.** Users try the slice, and a mistake is written down before the next slice.
- **A plan remains.** The plan is short and written. Agile is not work with no plan.
- **Date and scope.** The week's date stays. A piece that does not fit moves to next week.
- **A hidden mistake.** A year-long drop can hide a tax bug until the last week. A week shows it early.

The next chapter is Scrum Roles. There the product owner orders the work, the team builds it, and the scrum master clears blockers.

## Practice

1. A team says it is Agile because no plan is written. What is wrong with that line?

:::answer
Agile does not erase the plan. The plan is short and it is written. This week's slice and next week's slice are both written down. Writing nothing is forgetting. What users taught you has to be written too, or next week repeats the same mistake.
:::

2. The full checkout does not fit this week. Which slice do you keep this week, and which slice waits?

:::answer
Keep refund status this week, so a shopper can see that the money is coming. Keep the receipt for next week. The rest of checkout comes after that. Stuffing the whole checkout into one week hides the mistake again, and the date stretches.
:::

## Interview Q&A

:::qa
What is Agile?
---
Agile is a way of working where the team ships a small slice this week, learns from users, and builds the next slice from that lesson. It is not work without a plan. The plan is short, it is written, and the next slice can change. A big drop at the end of the year hides a mistake until the last week.
:::

:::qa
Why is a year-long release risky?
---
A user cannot try the slice until the end of the year. A tax bug, unclear words, and a missing button stay hidden for months. When the release arrives, the fix is expensive because a lot of work already stands on the wrong guess. A one-week slice shows the mistake in that same week.
:::

:::qa
Does Agile mean the team writes no plan?
---
No. Agile means the plan stays short and can change after you learn. This week's slice is written down. What users taught you is written down too. Writing nothing is not Agile. It is forgetting, and the next week starts in the dark.
:::

:::qa
What is a slice, and why is a document not a slice?
---
A slice is a piece a user can try this week. Refund status is a slice. The whole shop is not a slice. A document can be part of the plan, but the slice has not shipped until someone runs the page and looks. Done means a user can try it, not a pile of files.
:::
