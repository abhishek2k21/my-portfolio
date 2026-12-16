---
title: "Scrum Roles"
slug: scrum-roles
section: agile
description: "The product owner orders the work, the team builds it, and the scrum master clears blockers. The scrum master is not the boss."
tags: ["scrum", "product-owner", "scrum-master"]
code: none
template: concept
---

## Why it matters

Without roles, everyone talks and nobody decides the order. The team waits, because two people call two different things first. Without that split, the cause of a delay stays hidden. An interviewer asks whether the scrum master is the boss, and who orders the backlog. Where you'll see this in a real job: the product owner puts refund status first, the team builds that page, and the scrum master gets a stuck test account opened.

## Definition

Scrum keeps three jobs apart. The product owner orders the work. The team builds the slice. The scrum master clears blockers and protects the way of working. The English names are product owner, team, and scrum master. The scrum master does not hand out tasks and does not rank the backlog. That person is not the boss.

Tiny example: refund status sits at the top of the list. The team says the receipt will not fit this week. The scrum master removes the block on the test account. Three lines, three people, three different decisions.

## How it works

### The product owner keeps the order

The product owner talks to users and keeps one ordered list. The story at the top is the one to build first. If two people rank the list, the team receives two first things. Then there is no real first. So the order lives in one place. The product owner can say no to a late idea. The no exists because this week's slice is already chosen. The new idea joins the list, and it reaches the top only when it matters more than this week's lesson. The order is written. A memory from a meeting is not the order.

### The team decides how to build

The team picks up the top story when it has room. The scrum master does not hand them the card. That is because how to build is their skill. The product owner says the shopper must see the status. The team decides which check the page will run and which part they will write first. If the receipt does not fit the week, the team says so. The product owner then moves the scope. The team does not quietly reorder the backlog, because the order is a product decision. The build decision is theirs.

### The scrum master is not the boss

The scrum master coaches the process. That person sees a blocker. There is no test data, a review is stuck, or the morning meeting ate the work. The scrum master clears the blocker. The scrum master does not rate people. The scrum master does not say which file to write today. If that person assigns tasks, both the order and the build move into one pair of hands. Then nobody can tell which decision failed. A company may still have a manager. That is a different job. The scrum master is not that job. In an interview, do not say the scrum master is the boss of the team.

### Do not mix the three decisions

The order is a product decision. The build is a skill decision. A blocker is a flow decision. If one person makes all three, the reason for this week's delay stays hidden. If the product owner dictates the way to build, the team cannot use its skill. If the team changes the order, the user's first question drops down the list. If the scrum master ranks the backlog, that person becomes the product owner, and the blocker is left behind. The three still talk. Talking does not mean mixing the roles. The product owner hears the lesson at the end of the week and writes the next order. The team says what fit. The scrum master says what kept stopping the flow.

| | Product owner | Team | Scrum master |
| --- | --- | --- | --- |
| What it is | The order of the work | The build of the slice | The fix for a blocker |
| Syntax | One ordered list, one first item | Pull the top story when there is room | Write the blocker and clear it |
| When to use | When deciding what is next | When deciding how to build | When something is stopping today's work |
| Speed or memory | One list to remember, not two first items | One card at a time, not a pile of half-done work | A short list of blockers, not a task list |
| Common pitfall | Assigning tasks to the team | Reordering the backlog without the product owner | Becoming the boss and doing ratings and assignments |

Keep the three roles apart, because the order, the build, and the blocker are three decisions. Do not make the scrum master the boss, because then the blocker is missed and the order lives in two places.

## Example

Three lines are below. Guess which line belongs to which role, before you read the output. The text below is example output, not a live server.

```text
Refund status is first
The receipt does not fit this week
The test account is unblocked
```

The text below is example output, not a live server.

```output
order: product owner
build: team
blocker: scrum master
```

The first line is the order. The product owner said status comes first. The second line is the build decision. The team said the receipt will not fit this week. The third line is the blocker. The scrum master got the test account opened. All three lines are about one page, and they are still three decisions. If one person says all three, the other two questions stay hidden.

Try it yourself. In the standup the scrum master hands every person today's file. Which role is breaking?

:::answer
The scrum master clears blockers. That person does not assign tasks. Who writes the file is the team's decision. When the scrum master assigns work, that person becomes the boss, and the real blocker, such as a stuck test account, never reaches the list.
:::

## Common mistakes

- Treating the scrum master as the boss of the team and asking that person to assign tasks.
- Letting two people rank the backlog, so two things are first at the same time.
- Quietly reordering the backlog without the product owner.
- Letting the product owner dictate which file is written first.
- Hiding a blocker inside a status novel, so the scrum master cannot clear it.

## Summary

- **Product owner.** That person keeps one ordered list and says what is next.
- **Team.** The team builds the slice and decides how the build will go.
- **Scrum master.** That person clears blockers, is not the boss, and does not hand out tasks.
- **Three decisions.** Order, build, and blocker stay apart so the cause of a delay is visible.
- **A manager is separate.** A company may have a manager. That job is not the scrum master.

The next chapter is Scrum Events. Planning, the standup, the review, and the retro each have one job there.

## Practice

1. Two people say their story is first. What should the team do?

:::answer
The team needs one ordered list, not two first stories. The product owner chooses one first item. The other story stays on the list, not at the top. Without one order the team waits, or it builds the wrong piece first.
:::

2. The test account is stuck and the scrum master is writing ratings. What is wrong?

:::answer
The scrum master's job is to clear the blocker. The stuck test account is that blocker. A rating looks like a boss's job, and this role does not do that job. Until the account opens, the check for the status page cannot run.
:::

## Interview Q&A

:::qa
What do the three Scrum roles do?
---
The product owner orders the work, one list and one first item. The team builds the slice and decides how the build will go. The scrum master clears blockers and protects the way of working. That person does not assign tasks. The three decisions stay apart so the cause of a delay does not stay hidden.
:::

:::qa
Why is the scrum master not the boss?
---
If a boss hands out tasks, writes ratings, and also keeps the order, nobody can tell whether the failure was the order, the build, or a blocker. The scrum master only clears the flow. A test account, a stuck review, and a long meeting are the questions. A company may still have a manager. That job is not this role.
:::

:::qa
Who can reorder the backlog?
---
The product owner keeps the order, because it is a product decision what the user needs first. The team can say a story will not fit the week. The team does not quietly flip the list. The scrum master does not rank it either. If that person does, the blocker is left behind and two people start keeping the order.
:::

:::qa
Why can the team say no to a story?
---
If the receipt does not fit this week, the team says so. That is a build decision, not a refusal of the order. The product owner then moves the scope and leaves the status page in this week. The team's no matters because the week's date stays fixed only when the slice fits the week.
:::
