---
title: "SDLC and STLC"
slug: sdlc-stlc
section: testing-basics
description: "SDLC is how the product is built. STLC is how that build is checked. Entry starts the check. Exit stops it."
tags: ["sdlc", "stlc", "entry", "exit"]
code: java
template: concept
---

## Why it matters

A product reaches users when the build order is clear. A check is real when you know it may start and it may stop. Writing code alone is not the SDLC. Opening one screen alone is not the STLC. An interviewer asks for the phases, the entry, and the exit as separate facts. Where you'll see this in a real job: a release decision that rests on a line saying the check has started and may now stop.

## Definition

The SDLC is the path that builds the product. The STLC is the path that checks that build. The English names are Software Development Life Cycle and Software Testing Life Cycle. The two paths do not fight each other. The build path runs from the requirement to the release. The check path asks questions about that same build.

Entry means the check may start. Exit means the check may stop. Tiny example: the build is ready, so the entry is `build-ready`. No blocker is still open, so the exit is `no-open-blocker`. Those two lines are the start of the check and the end of the check.

## How it works

### The order of the build

The product moves in a line because each phase hands the next phase one clear thing. The requirement says what the user asked for. The design says the shape of the screen and the data. The code turns that shape into a program. The test checks that program. The release gives users that build. Maintenance handles later changes. If you call the code the whole SDLC, the design and the release disappear. Cases then grow from a need nobody wrote down. A wrong order starts the check late. A wrong requirement could have been caught on the first day.

The lesson model does not print the whole cycle. It prints code, then test, then release. Code is first because a check needs a build. Test sits in the middle because a release without a check is only a guess. Release is last. The requirement and the design already happened before this print.

### The check has its own cycle

The STLC is not a copy of development. It is the cycle of checks. Analysis breaks the requirement into statements that can pass or fail. Planning writes what is in this round and what is out. Design writes the steps, the data, and the expected result. The environment prepares the build and the demo account. Execution writes the actual result. Closure writes what passed, what failed, and where this round never looked. Without closure, the next release forgets the old notes.

Test is one phase inside the SDLC. The STLC is larger than that one phase, because analysis can start on the day the requirement is written. It does not wait for the code to be complete. One name for both cycles teaches the team that testing starts only after the code. The build question is how the product will be made. The check question is which check will run on this build, and when it may stop.

### Entry and exit

Entry is the yes that allows the check to start. The model prints `entry:build-ready`. If the build is not ready, the product has not failed. The check has not started. A red result on a half-built drop is the wrong signal, because the product broke no rule and the build never reached you. Entry is one yes-or-no line, not a long story. Yes means start the run. No means stop and name the gap, such as a missing build id or a demo user who cannot log in.

Exit is the yes that allows the round to stop. The model prints `exit:no-open-blocker`. No open bug is blocking this release. Exit is not a promise of zero bugs. It says the checks the team agreed to, inside this scope, are done, and the blocker is not open now. If a blocker is still open, exit is not met. Other people then make the release decision. You write the fact, not your opinion.

Entry is permission to go forward. Exit is permission to stop. If both are missing, a green screen can look like a release even when one rule was never checked. `build-ready` is the start. `no-open-blocker` is the end.

| | SDLC | STLC |
| --- | --- | --- |
| What it is | The path that builds the product | The path that checks that build |
| Syntax | `code` then `test` then `release` | `entry:build-ready` and `exit:no-open-blocker` |
| When to use | The question is how the product is built | The question is when the check starts and when it stops |
| Performance or memory | The whole product life, many phases | The check cycle, beside that same build |
| Common pitfall | Treating code as the whole cycle | Calling a red result a product fail when entry was never met |

Pick the SDLC when the question is about building, and pick the STLC when the question is about the check, because the two jobs are different.

The programs below are lesson models. They are not a test tool. They print labels so the order and the two yes-or-no lines show up on the screen. No product is checked by itself here.

## Example

The first model prints three phases in the order a build moves forward. Guess the three lines.

```java PhaseOrder.java run
public class PhaseOrder {
    public static void main(String[] args) {
        // lesson model of build order: code, then test, then release
        System.out.println("code");
        System.out.println("test");
        System.out.println("release");
    }
}
```

Is the first line code or release? Guess, then read the output.

```output
code
test
release
```

The first line is `code`, because a check needs a build. The second line is `test`. The third line is `release`. The reverse order is not here. The requirement is not in this print, but it already comes before the code. These three words are not the whole SDLC. They are the stretch where a fresher reverses the order.

The second model prints entry and exit. Guess both lines.

```java EntryExit.java run
public class EntryExit {
    public static void main(String[] args) {
        // lesson model: the check starts when the build is ready and stops when no blocker is open
        System.out.println("entry:build-ready");
        System.out.println("exit:no-open-blocker");
    }
}
```

Is the first line entry or exit? Guess, then read the output.

```output
entry:build-ready
exit:no-open-blocker
```

The first line says the check may start, because the build is ready. The second line says the check may stop, because no blocker is open. The two labels sit together so you do not swap the words. This program does not deploy a build. It only prints the two words you write at the start of a round and at the end of a round.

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
- **Order.** The lesson model prints code, then test, then release.
- **Entry.** The check starts when the build is ready.
- **Exit.** The check stops when no blocker is still open.
- **Model.** These programs show labels. They are not a test tool.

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
The requirement and the design come before the code. Then comes code, then test, then release, and after that maintenance. The lesson model prints code, test, and release, because those are the three people reverse. The full cycle is longer than those three words.
:::

:::qa
Who makes the release decision when exit is missed?
---
You write the fact that a blocker is still open, so exit was not met. Other people then say yes or no to the release, after that fact. You do not put your opinion in the place of the fact. The report names the scope, the checks, and the blocker.
:::
