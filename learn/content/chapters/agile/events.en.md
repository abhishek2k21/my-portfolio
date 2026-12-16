---
title: "Scrum Events"
slug: events
section: agile
description: "Planning sets the sprint. The standup is the blocker, not a status novel. The review shows the slice. The retro changes one habit."
tags: ["scrum", "standup", "retro"]
code: none
template: concept
---

## Why it matters

Four meetings feel the same when none of them has a written job. Planning turns into status, the standup turns into a novel, and the retro turns into a list of complaints. An interviewer asks what to say in the standup and how many changes a retro should pick. Where you'll see this in a real job: planning makes refund status the sprint goal, the standup names a stuck test account, the review shows the page, and the retro writes one habit for the next sprint.

## Definition

A Scrum event is a short meeting with one job. There are four events: sprint planning, the daily standup, the sprint review, and the sprint retrospective. The English names are planning, standup, review, and retro. A sprint is the time box in which the chosen slice ships, often one or two weeks. An event does not mean a long meeting. It means the question is one question, and the time is closed.

Tiny example: planning says this sprint is refund status. The standup says the test account is stuck. The review shows the page to a shopper. The retro says next sprint the standup will not run past ten minutes.

## How it works

### Planning sets the sprint

Planning happens at the start of the sprint. The product owner brings the ordered list. The team takes stories from the top until this sprint is full. What comes out is one sprint goal and the chosen stories. The goal is one line, such as a shopper can see the state of a refund. The whole year's list is not locked here. The reason is that the sprint's time is closed. An open meeting keeps growing, so planning's time is closed too. If the receipt does not fit, it does not enter this sprint. The date does not stretch. The goal is written, so nobody forgets midweek that the status page is the piece this time.

### The standup is the blocker, not a novel

The standup happens on each working day, and it is short. Each person names a blocker. It is not a story of yesterday's hours. If there is no blocker, the meeting stays short. The reason is that the team needs an unblocked person today, not a report for a boss. A status novel does harm because a stuck account hides inside ten minutes of story. The scrum master writes that blocker and clears it. Tasks are not assigned in the standup. That decision belongs to the roles, and the same rule shows up here. A long technical argument between two people happens after the standup, so the rest of the team does not lose its ten minutes.

### The review shows the slice

The review happens at the end of the sprint. The team shows a page that runs, to the people who will use it. A shopper opens the status page. Slides do not prove the page runs. Feedback that arrives is written down. It is input for the next order. Do not show work that did not get built. Do not call an unfinished receipt done. The reason is that the review's question is what the user could try, not how hard the team worked. A story of effort can belong in another conversation. In the review, the slice is the thing that actually ran.

### The retro changes one habit

The retro happens after the review, with the team. The question is which one way of working will change next sprint. One habit, because five changes usually mean none of them stick. Writing twenty complaints is a diary. Choosing one change is the work. For example, if the standup crosses ten minutes, the rest of the talk waits. That one line is remembered in the next planning. A retro is not a rating of people. A retro is one fix to the process. The next planning uses that one habit, otherwise the retro ends as writing only.

| | Planning | Standup | Review | Retro |
| --- | --- | --- | --- | --- |
| What it is | The set of the sprint | Today's blocker | A slice that runs | One habit changed |
| Syntax | A sprint goal and the chosen stories | The name of a blocker, not yesterday's hours | A running page in front of users | One change for the next sprint |
| When to use | At the start of the sprint | On each working day | At the end of the sprint, with users | After the review, with the team |
| Speed or memory | One meeting, one goal to remember | A short meeting, not a long report | One slice, not a slide deck | One habit, not twenty complaints |
| Common pitfall | Locking the year's list | Reading a status novel | Showing slides, not the page | Writing twenty changes and doing none |

Keep all four events in this order, because each one answers a different question. Planning sets the sprint, the standup names the blocker, the review shows the slice, and the retro changes one habit.

## Example

Four lines are below. Guess which line is the standup, before you read the output. The text below is example output, not a live server.

```text
Goal: shopper can see refund status
Test account is stuck
Shopper opens the page
Next sprint: standup stays under ten minutes
```

The text below is example output, not a live server.

```output
planning: goal
standup: test account
review: shopper opens the page
retro: ten minutes
```

The first line is the planning goal. The second is the standup blocker. The third is the review, because a shopper is opening the page. The fourth is the retro's one habit. If you push all four into one meeting, the blocker, the slice, and the habit all hide. Separate events exist so each question has its own time.

Try it yourself. In the retro the team writes twenty complaints and chooses no change. What breaks next sprint?

:::answer
No habit will change, because none of the twenty was chosen. Next sprint's planning will have nothing to remember. A retro works when one change is written and then used in the next sprint.
:::

## Common mistakes

- Locking the whole year's list in planning, with no goal for this sprint.
- Turning the standup into a novel of yesterday's hours, with no blocker named.
- Showing slides in the review and never showing a page that runs.
- Writing twenty changes in the retro and choosing none.
- Folding all four events into one long status meeting.

## Summary

- **Planning.** The sprint goal and the chosen stories are set here.
- **Standup.** A blocker gets a name here. Yesterday's hours do not.
- **Review.** Users try a slice that runs. Slides are not the slice.
- **Retro.** The team changes one habit. Twenty complaints are not one change.
- **Order.** Planning, standup, review, then retro. The next plan uses that one habit.

The next chapter is Backlog and Stories. A story says who wants what and why, and acceptance is a check you can run.

## Practice

1. In the standup each person spends five minutes listing yesterday's files. Nobody names a blocker. What is wrong?

:::answer
The standup's question is the blocker, not yesterday's hours. Stuck work hides inside that novel. Each person names a blocker, and if there is none, that person stops. A long technical argument happens after the meeting.
:::

2. A retro writes twenty points. Which point is enough for the next sprint?

:::answer
One habit is enough, such as keeping the standup inside ten minutes. The other points can stay on a list, but the promise for the next sprint is one promise. Five promises at once do not stick. Planning remembers that one line.
:::

## Interview Q&A

:::qa
What are the four Scrum events?
---
Planning sets the sprint goal and the chosen stories. The standup names a blocker on each working day, and it is not a status novel. The review shows users a slice that runs. The retro chooses one habit that will change next sprint. The four stay apart because each one has a different question.
:::

:::qa
Why should the standup not become a status meeting?
---
A status novel counts yesterday's hours and hides today's blocker. The team needs an unblocked person, not a report. If there is no blocker, the meeting stays short. A long argument happens after the standup, so the rest of the people do not lose their time. Assigning tasks is not this meeting's job either.
:::

:::qa
What is the difference between the review and the retro?
---
The review shows the slice to the people who will use it, and the feedback goes into the next order. The retro changes one habit inside the team. Slides do not do the review's job. A running page does. Twenty complaints do not do the retro's job. One chosen change does. Both sit at the end of the sprint, and the questions differ.
:::

:::qa
Why does planning not lock the whole year's list?
---
The sprint's time is closed, so only the stories that fit this time come in. The next slice locks after this sprint's lesson has arrived. If you close the year's list here, Agile becomes a big drop again. The goal is one line, so the piece is not forgotten in the middle of the week.
:::
