---
title: "Backlog and Stories"
slug: backlog-and-stories
section: agile
description: "A story names who wants what, and why. Acceptance is a check you can run. A task only says add a column."
tags: ["backlog", "story", "acceptance"]
code: none
template: concept
---

## Why it matters

Writing "add column" does not tell a tester when the page is done. If the shopper's name and the reason are missing, the team can build a handsome column that never answers the question. An interviewer asks for the story shape and the acceptance check. Where you'll see this in a real job: the top story says a shopper wants refund status so they know the money is coming, and acceptance is the line you can run on the order page.

## Definition

A user story is one line: who wants what, and why. The backlog is the ordered list of those stories. Acceptance criteria are checks you can run to say the story is done. The English terms are user story, backlog, and acceptance criteria. A task is a different thing. A task names a change inside the work, such as adding a column. A story names the person and the reason.

Tiny example: a shopper wants refund status so they know the money is coming. The check is that an accepted refund makes the page say "Refund on the way". "Add a status column" is not that story.

## How it works

### Who, what, and why

Who is a person, not the system. A shopper, a support agent, or a cashier. If you cannot name a person, you may be writing a task. What is the thing that person wants to do. Here, what is refund status on the order page. Why is the reason the team can stop. Here, why is that the shopper knows the money is coming. Without the why, the team can build a page that looks polished and still does not answer the question. The why says when to stop. When the shopper can read the state, the story is complete, even if more buttons remain to think about.

### Acceptance is a check

Acceptance is a line a second person can run. "Given a refund the bank has accepted, when the shopper opens the order, then the page says Refund on the way." That is a check. "Make it nice" is not a check, because two people draw two meanings from nice. The check is written so done does not rest on memory. Open the page, read the line, yes or no. If the check fails, the card is not done. Several checks can exist, and each one has to be runnable. The checks of one story stay on one reason. A different reason is a different story.

### A task is not a story

"Add column" is a task. It is a change inside the database or the screen. It does not say who wants it or why. A task can sit under a story. You add the column when the status line comes from that column. If you keep only tasks on the backlog, the team adds the column, calls it done, and the shopper still cannot read the state. So the story comes first, then the small tasks under it. A task is done when the story's check passes, not merely because the column exists.

### A backlog is ordered, not a dump

The backlog is the list the product owner orders. At the top is the story that teaches the most this sprint, or the one the user needs first. The team does not grab an easy card because it looks small, unless the product owner agrees. "Build the shop" is not a story. It is a theme. Cut it until one check can pass this week. Two hundred items with no order are a notebook. The order is what makes a backlog a backlog. Remove an old story that nobody wants now. A long list is hard to remember, and the top becomes hard to find.

| | Task | Story |
| --- | --- | --- |
| What it is | One change inside the work | Who, what, and why |
| Syntax | Add column | A shopper wants status so they know the money is coming |
| When to use | When writing a small step under a story | When deciding what to build and when to stop |
| Speed or memory | One line, and done still has to be hunted | One check you can run again, without resting on memory |
| Common pitfall | Calling it done because the column exists | Calling a theme such as build the shop one story |

Pick the story when you are deciding what to build, because the why tells you when to stop. Keep the task under that story, because a column alone is not the shopper's question.

## Example

Two kinds of lines are below. Guess which line a tester can run, before you read the output. The text below is example output, not a live server.

```text
Add a status column
A shopper wants refund status so they know the money is coming
Check: accepted refund shows Refund on the way
```

The text below is example output, not a live server.

```output
task: add a status column
story: shopper, status, money is coming
check: Refund on the way
```

The task names a column. The story names the person, the action, and the reason. The check is the line that runs on the order page. A tester does not call it done because the column exists. A tester reads that line. If the line is missing, the story is unfinished, even if the column was created.

Try it yourself. Is "make the refund page nice" acceptance, and what would a line you can run say?

:::answer
It is not acceptance, because nice holds two meanings for two people. A line you can run is: on a bank-accepted refund, the page shows "Refund on the way". Anyone can open the order and mark that line pass or fail.
:::

## Common mistakes

- Writing only "add column" in place of a story, with no who and no why.
- Writing "make it nice" as acceptance, which nobody can run as pass or fail.
- Calling "build the shop" a story. It is a theme, not this week's check.
- Leaving the backlog as two hundred items with no order, a notebook.
- Calling a task done when the column exists, even if the story's check fails.

## Summary

- **Story.** One line says who wants what, and why.
- **Acceptance.** It is a check you can run. Nice is not a check.
- **Task.** It is a change inside the work, such as a column. It sits under the story.
- **Backlog.** It is an ordered list. Without an order it is a notebook.
- **Small.** A story is small enough that one check can pass this week.

The next chapter is A Board. A card moves through to do, in progress, in review, and done, and one card is in progress at a time.

## Practice

1. The backlog only says "add column". It does not say why the shopper wants status. How does a tester call it done?

:::answer
A tester cannot, because a column existing is not the same as reading the status. Write the story first: a shopper wants refund status so they know the money is coming. Then write the check: on an accepted refund the page says "Refund on the way". The column is a task under that check.
:::

2. Is "build the shop" a story? How do you cut it?

:::answer
It is not a story. It is a theme, because no single check can pass this week. Cut it. This week's story is refund status. The receipt is a separate story. Each piece has its own who, what, why, and a check that runs.
:::

## Interview Q&A

:::qa
Why does a user story have a who, a what, and a why?
---
Who is a person, not the system, so you can tell a task from a story. What is the thing that person wants, such as refund status. Why is the reason, so the team stops when the question is answered. Without the why, the page can look polished and the shopper can still not know about the money.
:::

:::qa
Why should acceptance criteria be a check?
---
Done should not rest on memory. Two people draw two meanings from nice, so "make it nice" is not a check. Anyone can open the order and mark the "Refund on the way" line pass or fail. If the check fails, the card is not done, even if the column already exists.
:::

:::qa
What is the difference between a task and a story?
---
A task is a change inside the work, such as adding a column. A story says who wants what, and why. A task can sit under a story. Calling done on the task alone leaves the shopper's question unfinished. The story is chosen first, then its small tasks.
:::

:::qa
How is a backlog different from a notebook?
---
A backlog is ordered. At the top is the story to build first. Two hundred items with no order are a notebook, because the team has to hunt for the first item. The product owner keeps the order. A theme, such as the whole shop, is cut until one check can pass this week. Remove a story nobody wants now.
:::
