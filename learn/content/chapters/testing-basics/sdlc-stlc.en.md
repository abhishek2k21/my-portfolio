---
title: "SDLC and STLC"
slug: sdlc-stlc
section: testing-basics
description: "SDLC is how the product is built. STLC is how that build is checked. Entry starts the check. Exit stops it."
tags: ["sdlc", "stlc", "entry", "exit"]
code: none
template: concept
---

## Why it matters

A product reaches users reliably only when the build order is clear, and testing is disciplined only when you know exactly when it may start and when it may stop. Writing code alone is not the SDLC, and opening one screen is not the STLC. Interviewers ask for the phases, entry criteria, and exit criteria as distinct concepts—because on a real team, every release decision rests on clear evidence that testing started on a ready build and met its exit gate.

## Definition

The **SDLC** (Software Development Life Cycle) is the end-to-end process that builds and ships the product, from gathering requirements to release and maintenance. The **STLC** (Software Testing Life Cycle) is the parallel process that plans, designs, and executes checks on that build. The two cycles work together rather than competing: one builds the software, while the other verifies it.

Within the STLC, **entry criteria** define when testing may start (for example, `entry:build-ready`), and **exit criteria** define when testing may stop (for example, `exit:no-open-blocker`).

## How it works

### The order of the build

A product moves through a sequence of phases because each phase hands the next one a clear artifact: requirements define what the user needs, design defines the screens and data shape, code turns that design into software, testing checks that software, release ships it to users, and maintenance handles ongoing changes. Treating "just coding" as the whole SDLC erases design and release, causing test cases to be invented from unwritten assumptions and pushing checks too late—when a flawed requirement could have been caught on day one.

The short sequence `code -> test -> release` highlights the handoff where beginners most often get the order backward: code comes first because testing needs a build, test sits in the middle because shipping without verification is just guessing, and release comes last after requirements and design are already settled.

### The check has its own cycle

The STLC is not a miniature copy of development; it is the full lifecycle of verification. Analysis breaks requirements into testable statements that can clearly pass or fail, planning defines what is in and out of scope for the round, design writes the steps, data, and expected results, and environment setup prepares the build and demo accounts. Execution then records actual results, and closure summarizes what passed, what failed, and what was left uncovered so the next release doesn't lose those notes.

Even though "Test" appears as a single phase in an SDLC diagram, the STLC actually spans much wider because test analysis begins the day requirements are written—it never waits for coding to finish. Lumping both cycles under one name misleads teams into starting testing only after code is done, whereas keeping them distinct clarifies both how the product is built and how each build is verified.

### Entry and exit

Entry criteria give the clear yes or no that allows testing to begin—represented here as `entry:build-ready`. If the build isn't ready yet, the product hasn't failed; testing simply hasn't started. Logging a red failure on a half-delivered drop sends the wrong signal because no rule was broken—the build just never reached you. Keep entry binary: "yes" means start the run, and "no" means stop and name the exact gap, such as a missing build ID or a broken demo login.

Exit criteria give the clear yes or no that allows a test round to stop—represented here as `exit:no-open-blocker`. Meeting exit criteria is not a promise of zero bugs; it means all agreed checks within scope have run and no blocker bug remains open right now. If a blocker is still open, exit is not met, and stakeholders must decide whether to hold the release based on facts rather than guesswork.

Together, entry is permission to start and exit is permission to stop. Without both gates (`build-ready` at the start and `no-open-blocker` at the end), a green dashboard can look ready to ship even when critical rules were never checked.

| | SDLC | STLC |
| --- | --- | --- |
| What it is | The path that builds the product | The path that checks that build |
| Syntax | `code` then `test` then `release` | `entry:build-ready` and `exit:no-open-blocker` |
| When to use | The question is how the product is built | The question is when the check starts and when it stops |
| Performance or memory | The whole product life, many phases | The check cycle, beside that same build |
| Common pitfall | Treating code as the whole cycle | Calling a red result a product fail when entry was never met |

Pick the SDLC when the question is about building, and pick the STLC when the question is about the check, because the two jobs are different.

## Example

The first table shows three phases in the order a build moves forward.

| Step | Phase | Cycle | Purpose |
| :--- | :--- | :--- | :--- |
| 1 | `Code` | SDLC | Build the feature or fix |
| 2 | `Test` | SDLC / STLC | Check that build against the rules |
| 3 | `Release` | SDLC | Ship the verified build to users |

The first step is `Code`, because a check needs a build. The second is `Test`. The third is `Release`. The requirement is not in this short table, because it already comes before the code. These three words are not the whole SDLC; they are the stretch where a fresher reverses the order.

The second table shows the STLC entry and exit gates.

| Gate | Condition | Status Required | Action if Not Met |
| :--- | :--- | :--- | :--- |
| `Entry` | Build is ready and test data is available | `build-ready` | Do not start testing; wait for the build |
| `Exit` | No critical or blocker bug remains open | `no-open-blocker` | Hold release sign-off; retest after the fix |

The first row says the check may start when the build is ready. The second row says the check may stop when no blocker is open. The two gates stay separate so you do not swap the start and end rules.

Try it yourself. The build is not ready, and a blocker is still open. What should the entry line be, and is exit met?

:::answer
Entry is not `build-ready`, so the check does not start. Exit is not met either, because a blocker is open. Call the product a fail only after the check has run and a rule broke. Here the check never started. The two lines are separate facts.
:::

## Common mistakes

- Calling the SDLC "just coding", and dropping design and release from the order.
- Treating the STLC as a small phase after the code, when analysis can start on the requirement day.
- Writing a product fail when entry was never met.
- Treating exit as a promise that the product has no bugs left.
- Folding entry and exit into one line, so the start and the end look the same.

## Summary

- **Two cycles.** The SDLC builds the product, and the STLC checks that build.
- **Order.** The build order is `code`, then `test`, then `release`.
- **Entry.** The check starts when the build is ready.
- **Exit.** The check stops when no blocker is still open.
- **Gate discipline.** Do not log a fail if entry is not met; wait until the check can actually run.

The next chapter is Test Levels. There you will see how wide the check is.

## Practice

1. How would you explain the difference between the SDLC and the STLC to a fresher?

:::answer
The SDLC is the path that builds the product, from the requirement to the release. The STLC is the path that checks that build, from analysis to closure. Test is one phase inside the SDLC, not the whole STLC. Entry and exit are the start and the end of the check, not build phases.
:::

2. The build is not ready. Do you write a fail, or do you stop, and why?

:::answer
You stop. Entry is not `build-ready`, so the check never starts. You write a fail when the product broke a rule. Here the check never reached the product. The exit question comes later, after a run, when you are talking about a blocker.
:::

## Interview Q&A

:::qa
When should testing start?
---
Testing starts in analysis, on the day the requirement is being written. That same day you look for lines that can pass or fail. Waiting for the code to be complete squeezes the STLC into a small phase. Execution comes later, once entry is met.
:::

:::qa
What is the difference between entry and exit?
---
Entry is the yes that allows the check to start. In this lesson that yes is `build-ready`. Exit is the yes that allows the round to stop. In this lesson that yes is `no-open-blocker`. Exit does not say the product has no bugs. It says no blocker in this scope is still open.
:::

:::qa
In what order do you name the SDLC phases?
---
The requirement and the design come before the code. Then comes code, then test, then release, and after that maintenance. The example table shows code, test, and release, because those are the three people reverse. The full cycle is longer than those three words.
:::

:::qa
Who makes the release decision when exit is missed?
---
You write the fact that a blocker is still open, so exit was not met. Other people then say yes or no to the release, after that fact. You do not put your opinion in the place of the fact. The report names the scope, the checks, and the blocker.
:::
