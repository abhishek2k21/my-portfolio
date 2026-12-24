---
title: "Bug Life Cycle"
slug: bug-lifecycle
section: testing-basics
description: "A bug moves through new, open, fixed, retest, and closed. Fixed is not closed until someone checks it. Severity and priority are different."
tags: ["bug", "severity", "priority"]
code: none
template: concept
---

## Why it matters

Simply writing a bug note does not finish the bug, and a developer pushing a fix does not close it either. A bug is only truly closed when someone verifies that fix by running the exact same steps on the new build. Just as important, severity and priority are not the same thing—interviewers routinely ask for both the exact order of bug states and the difference between those two terms. On a real team, a wrong fee total can carry high severity and still not be today's top fix if checkout continues to complete.

## Definition

The bug life cycle is the set of named states a bug moves through from discovery to verification: **new**, **open**, **fixed**, **retest**, and **closed**. *New* means the note has been logged, *open* means someone is actively working on it, *fixed* means a code change has arrived, *retest* means a tester is verifying that change, and *closed* means the retest matched the expected result.

Severity measures how bad the bug's impact is, while priority determines when the team should fix it. For example, a wrong fee total has high severity because it affects money, yet if checkout still runs today without blocking users, its priority can remain medium.

## How it works

### The names are not feelings

States have explicit names because "done" means something completely different to a developer than it does to a tester. At `new`, only the bug note exists and work hasn't started yet; at `open`, someone owns the investigation. At `fixed`, a code change has arrived, which does not automatically mean the bug is gone—the change can still miss an edge case or misunderstand the rule. That is why the next state is `retest`, where a tester runs the same steps with the same data on the new build. `closed` only happens when that retest confirms the expected result; skipping `retest` turns `closed` into a guess rather than a release record.

If the retest fails, never mark the bug `closed`—send it right back to `open` so work continues. Only file a new bug if the symptom itself is completely different; if the same wrong total still appears, the original bug is still alive. Some teams add extra states between these five, but these five capture the essential boundary: a code change arriving and verifying that change are two separate states, so nobody marks a bug `closed` the moment it is `fixed`.

### Fixed is not closed

Treating `fixed` and `closed` as the same thing quickly breaks team trust. Imagine a developer hands over a change, the tester hasn't run it yet, and the ticket already says `closed`. The next release assumes the fee total is accurate, only for the same wrong total to reappear in production with nobody knowing which build was actually checked. During a retest, always use the expected result from the original bug note rather than guessing a new number, and keep the input data identical—changing the data might accidentally test a different rule and let the original bug slip past.

The workflow stays honest when every state carries a clear meaning: `new` to `open` means someone picked up the work, `open` to `fixed` means a change arrived, `fixed` to `retest` means verification started, and `retest` to `closed` means the check matched the expected result. If a state ever gets skipped, document why—marking a bug `closed` silently makes the audit trail a lie.

### Severity and priority

Severity describes the impact of the bug. A wrong fee total is high severity because the user sees an incorrect price, and that remains serious even when the checkout button still works. Priority describes the scheduling order: since checkout is not blocked today, this is not the first fix in the queue. Medium priority means the team should fix it soon, while a bug that stops checkout today jumps ahead of it. Severity doesn't shift with the calendar, whereas priority can—if that same wrong total blocks a launch tomorrow, its priority rises to high while its severity stays high.

The reverse happens just as often: a small typo is low severity because nothing breaks, yet on launch day that typo on a main banner becomes high priority because every visitor will see it immediately. They are two separate fields on the ticket because one label cannot do both jobs. A wrong total that doesn't block checkout is `high-severity medium-priority`; if `blocksCheckout` were true, priority would become high while severity stays high either way.

| | Severity | Priority |
| --- | --- | --- |
| What it is | How bad the bug is | When you fix it |
| Syntax | `high-severity` | `medium-priority` |
| When to use | You are writing the impact | You are writing today's order |
| Performance or memory | A fact, it does not follow the calendar | An order, it can move for today's blocker |
| Common pitfall | Calling severity low because checkout still works | Treating high severity as always today's first fix |

Pick severity when you are writing the impact, because it says how bad the bug is. When you fix it today is priority. On a wrong total the two stay apart.

## Example

The first table shows five states as one path. After fixed, does closed come next, or retest? Read the transitions below.

| Step | State | Owner | Transition / Meaning |
| :--- | :--- | :--- | :--- |
| 1 | `new` | Tester | The bug note is written and enters the queue |
| 2 | `open` | Developer | The team confirms the bug and starts fixing it |
| 3 | `fixed` | Developer | The code change is ready for verification |
| 4 | `retest` | Tester | The tester runs the old steps again on the new build |
| 5 | `closed` | Tester | The bug closes only after the retest passes |

The path starts at `new`, when the note is written. Then `open`, then `fixed`, then `retest`, then `closed`. `retest` sits between `fixed` and `closed`. Drop that middle step and closed happens without a check.

The second table separates severity and priority for a wrong-total bug.

| Bug ID | Symptom | Checkout Blocked? | Severity | Priority | Reason |
| :--- | :--- | :--- | :--- | :--- | :--- |
| BUG-101 | Wrong fee total shown | No | High | Medium | Total is wrong (high impact), but checkout still runs today |
| BUG-102 | Wrong fee total and pay button dead | Yes | High | High | Impact is high and checkout is blocked today |

In the first row, severity is `High` because the total is wrong. Priority is `Medium` because checkout still runs today, so this is not the first fix. Severity does not become low because of that. The two columns stay separate so you do not collapse them into one rank.

Try it yourself. The same wrong total stops checkout today. What stays as the severity, and what is the priority?

:::answer
Severity stays high, because the fee is still a lie. Priority becomes high, because checkout stopped today. Severity does not follow the calendar. Priority is the order, so a blocker moves it forward.
:::

## Common mistakes

- Calling fixed closed, with no retest.
- Bringing new data to the retest and skipping the old total.
- Calling a wrong total low severity only because checkout still runs.
- Treating high severity as always today's first fix.
- Writing closed even when retest failed.

## Summary

- **States.** A bug moves through new, open, fixed, retest, and closed.
- **Retest.** Fixed is not closed until someone checks the change.
- **Severity.** It says how bad the bug is. A wrong total is high.
- **Priority.** It says when the fix comes. If checkout still runs today, priority can be medium.
- **Retest loop.** If the retest fails, the bug does not close; it goes back to `open`.

The next chapter is Bug Report. There the note is something another person can run again.

## Practice

1. The developer handed over a change and you have not run it. Is the state fixed or closed?

:::answer
The state is fixed. Closed happens when retest sees the expected result on the same steps. A change arriving and a check of that change are different. Drop the retest in the middle and closed becomes a guess.
:::

2. A wrong total does not stop checkout today. What do you write for severity and priority?

:::answer
Severity is high, because the fee is a lie. Priority is medium, because checkout still runs today and a blocker comes first. They are not one number. If this total blocks tomorrow, priority can change and severity does not.
:::

## Interview Q&A

:::qa
In what order does a bug move through states?
---
The path is new, open, fixed, retest, closed. New is the note. Open means someone is on the work. Fixed means a change arrived. Retest checks that change. Closed happens when the check matches the expected result. Do not say closed immediately after fixed.
:::

:::qa
Why are fixed and closed different?
---
Fixed means a change arrived. Closed means retest saw the expected result. The change can miss the rule, so the check in the middle is required. If retest fails, do not write closed. If the same symptom shows up again, the same bug is still alive.
:::

:::qa
What is the difference between severity and priority?
---
Severity says how bad the bug is. Priority says when you fix it. A wrong total is high severity because the fee is a lie. If checkout still runs today, priority can be medium. Severity does not follow the calendar. Priority can move for today's blocker.
:::

:::qa
Why do you keep the retest data unchanged?
---
The expected result is the one in the bug note. New data can touch a second rule and skip the old total. Same steps, same data, new build. If the data changed, you are running a different case, not the retest.
:::
