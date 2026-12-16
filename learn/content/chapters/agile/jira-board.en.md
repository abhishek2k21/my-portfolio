---
title: "A Board"
slug: jira-board
section: agile
description: "A card moves through to do, in progress, in review, and done. One card is in progress at a time. Jira is a product, not the idea."
tags: ["board", "jira", "wip"]
code: none
template: concept
---

## Why it matters

A hidden list does not show whether a card is stuck in review or was never started. Three cards in progress for one person means no card finishes. An interviewer asks for the column names and for the rule of one card at a time. Where you'll see this in a real job: the refund card stays in review until a second person reads it, and a new card is not pulled while that one card is still in progress.

## Definition

A board is columns that show where each card is. The usual columns are To do, In progress, In review, and Done. Jira is one product that draws this board. The English term for the idea is a task board. The product name is Jira. The same idea works with paper on a wall. The board stays a board without Jira.

Tiny example: refund status moves from To do into In progress. Only one card sits there. After review, when the check passes, it is Done. A second card starts when the first one has left In progress.

## How it works

### Four columns

To do holds the cards that have not started. The card at the top is the next pull, because the backlog is ordered. In progress means someone is building it. In review means the slice is ready for another person to read or try. It is not done. Done means the acceptance check passed. Done does not mean the code was pushed. Done means a user could try it. The review column is separate so "waiting for a reader" stays visible. If review is hidden, the card looks in progress for days, and nobody knows the work stopped because of the reader.

### One card in progress

One person keeps one card in progress at a time. Two half-done cards hide which one is stuck. The reason is focus. When attention switches cards, the first card's detail drops. So the limit is one. When the column is full, you do not pull a new card. You finish the first, or you help with review. The rule exists because work that was started, beyond work that was finished, slows the board. Three cards at once make all three late. One card lets one slice reach users this week.

### Jira is a product, not the idea

Jira keeps the same columns in software. A login, a filter, and a report are extras. The extras are not the idea. A physical board of paper and tape teaches the same flow. Pick Jira when the team is not in one room, because paper does not travel home. Pick paper when everyone can see the wall. The columns stay the same on both. It is wrong to think that opening Jira makes the team Agile. A private list can keep running outside Jira. Work that is not on the board is work nobody sees, even if the tool costs money.

### The card tells the truth

Moving a card is a fact. If the card says Done and the check fails, move it back. The board lies when people move cards to look busy. In review becomes Done only after a second person has run the check. Writing Done because you pushed your own file hides the review. The order of To do is the product owner's order. Nobody picks a middle card just because it looks easy. Each morning the board should show the same truth it showed last evening, or the standup cannot find the blocker.

| | Physical board | Jira |
| --- | --- | --- |
| What it is | Columns and paper cards on a wall | The same columns inside one product |
| Syntax | Tape, cards, four columns | A login, the same four columns, a filter |
| When to use | When everyone can see one wall | When the team is not in one room |
| Speed or memory | Visible at once in the room, does not travel home | Visible from home, behind a login |
| Common pitfall | A card falls, or nobody takes a photo | A private list keeps running and the board looks unfinished |

Pick the board everyone can see. Take Jira when the team does not share one wall, because a hidden list is not a board. Keep the columns the same on both.

## Example

One board is below. Guess whether a second card should start, before you read the output. The text below is example output, not a live server.

```text
To do: receipt
In progress: refund status
In review: empty
Done: empty
```

The text below is example output, not a live server.

```output
in progress: 1 card
pull receipt: no
next move: finish status or ask for review
```

Refund status is already in progress. The receipt stays in To do. A second card is not pulled now. Finish the status first, or move it to In review when it is ready for a check. Done is when the "Refund on the way" line passes. Paper or Jira, the rule is the same. A photo of the wall is not a second board, because it goes stale the moment a card moves. When the team is apart, that stale photo is why the same columns live in Jira.

Try it yourself. The card is in Done and the tester says the line is missing. Where should the card go?

:::answer
The card leaves Done and comes back to In progress or In review. Done means the check passed. A push is not done. The board tells the truth when the failed line is visible again, not stuck in Done to look busy.
:::

## Common mistakes

- Keeping three cards in progress for one person, so no slice finishes.
- Removing the review column, so waiting hides inside in progress.
- Calling a code push Done, before the check has passed.
- Treating Jira as the idea. Jira is a product. The board is the columns.
- Keeping a private list and showing only the cards that look good.

## Summary

- **Columns.** To do, In progress, In review, and Done say where a card is.
- **One card.** One person keeps one card in progress at a time.
- **Done.** The acceptance check passed. A push alone is not done.
- **Jira.** It is one board product. The idea also works on a wall.
- **Truth.** A failed check moves the card back. Done is not a way to look busy.

The next chapter is Estimation and Bugs. Points compare size with work you have done before, and severity and priority are different questions.

## Practice

1. Refund status is already in your In progress column. The receipt also looks easy. Do you pull it?

:::answer
You do not pull the receipt now. One card stays in progress at a time. Finish the status first, or hand it to review. Two half-done cards hide which one is stuck, and no slice reaches users this week.
:::

2. A team opens Jira and says it is now Agile. What can still be missing?

:::answer
The truth of the columns. A private list can still run outside, review can stay hidden, and a push can be called Done. Jira is a product. The idea works when one card is in progress, Done means the check passed, and everyone looks at the same board.
:::

## Interview Q&A

:::qa
What do the four board columns say?
---
To do holds cards that have not started, ordered from the top. In progress means someone is building, one card for one person. In review means the slice is ready to be read, and it is not done. Done means the acceptance check passed. A push alone is not Done. Review is separate so waiting does not hide.
:::

:::qa
Why one card at a time?
---
Two half-done cards hide which one is stuck. Switching cards drops the first card's detail. When the column is full, there is no new pull. The first card is finished, or someone helps with review. One card lets one slice reach users this week. Three cards make all three late.
:::

:::qa
What is the difference between Jira and a board?
---
A board is the idea: columns that show where a card is. Jira is a product that keeps those columns in software, with a login and a filter. A paper wall is the same idea when everyone shares one room. Jira is for a team that is apart. Opening the product is not Agile. A private list can still make the board lie.
:::

:::qa
Why does a card move back from Done?
---
Done means the check passed. If a tester says the status line is missing, the card is not Done. Move it to In progress or In review. The board lies when people move cards to look busy. The morning should show the same truth the check stated yesterday.
:::
