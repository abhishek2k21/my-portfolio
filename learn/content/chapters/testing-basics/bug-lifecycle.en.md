---
title: "Bug Life Cycle"
slug: bug-lifecycle
section: testing-basics
description: "A bug moves through new, open, fixed, retest, and closed. Fixed is not closed until someone checks it. Severity and priority are different."
tags: ["bug", "severity", "priority"]
code: java
template: concept
---

## Why it matters

Writing the note does not finish a bug. A change arriving does not finish it either. Closed is real when someone checks that change on the same steps. Severity and priority are not one word. An interviewer asks for the order of the states and the difference between those two. Where you'll see this in a real job: a wrong total can be high severity and still not be today's first fix, because checkout still completes.

## Definition

The bug life cycle is the named states a bug moves through. The English term is bug life cycle. The path is new, open, fixed, retest, closed. New means the note is written. Open means someone is working on it. Fixed means a change has arrived. Retest means someone is checking that change. Closed means the check matched the expected result.

Severity is how bad the bug is. Priority is when you fix it. They are different. Tiny example: a wrong total is high severity, and checkout does not stop today, so the priority is medium.

## How it works

### The names are not feelings

States are named because "done" means something different to each person. At new there is only the note. Work has not started. At open someone owns it. At fixed a code change has arrived. Fixed does not mean the bug is gone. The change can miss the rule. That is why the next state is retest. Retest walks the same steps and the same data on the new build. Closed happens when that retest sees the expected result. Skip the retest and closed is a guess. A guess is not a release record.

If retest fails, do not write closed. The bug goes back to the work. Open a new bug when the symptom is different. If the same wrong total shows up again, the same bug is still alive. Some teams put more names between these five. These five are enough for this lesson, because the difference is this: a change arriving and a check of that change are different states. The model prints the whole path on one line, so nobody says closed immediately after fixed.

### Fixed is not closed

One word for fixed and closed breaks trust. The developer handed over a change, the tester has not run it, and the report says closed. The next release thinks the total is fine. Then the same wrong total returns and nobody knows which build was retested. The expected result of the retest is the one in the bug note. Do not bring a new number from a guess. Keep the data the same too. If the data changed, you may be checking a second rule and skipping the old bug.

The path is straight when each state means something different. New to open means someone is looking at the work. Open to fixed means a change arrived. Fixed to retest means the check started. Retest to closed means the check matched the expected result. If a state is skipped, write which one. Writing closed in silence makes the path a lie.

### Severity and priority

Severity is the impact. A wrong total is high severity because the user sees a false fee. That is bad even when the checkout button still works. Priority is the order. Checkout does not stop today, so this is not the first fix. Medium priority means it should be fixed, and a bug that stops checkout today comes first. Severity does not move when the calendar moves. Priority can. Tomorrow the same wrong total can block a launch, and the priority can become high. Severity stays high, because the fee is still a lie.

The reverse happens too. A small typo is low severity, because the work does not stop. On launch day that typo on a banner can be high priority, because it is what people will see today. The two numbers are separate lines on one form. One number cannot do both jobs. The model prints `high-severity medium-priority` when the wrong total does not stop checkout today. If `blocksCheckout` were true, the priority would be high. Severity stays high either way.

| | Severity | Priority |
| --- | --- | --- |
| What it is | How bad the bug is | When you fix it |
| Syntax | `high-severity` | `medium-priority` |
| When to use | You are writing the impact | You are writing today's order |
| Performance or memory | A fact, it does not follow the calendar | An order, it can move for today's blocker |
| Common pitfall | Calling severity low because checkout still works | Treating high severity as always today's first fix |

Pick severity when you are writing the impact, because it says how bad the bug is. When you fix it today is priority. On a wrong total the two stay apart.

The programs below are lesson models. They are not a test tool. They print the path of states and two ranks. No bug tracker runs here.

## Example

The first model prints five states as one path. Guess the order.

```java StatePath.java run
public class StatePath {
    public static void main(String[] args) {
        // lesson model: a bug is not closed until retest follows fixed
        System.out.println("new -> open -> fixed -> retest -> closed");
    }
}
```

After fixed, does closed come next, or retest? Guess, then read the output.

```output
new -> open -> fixed -> retest -> closed
```

The path starts at `new`, when the note is written. Then `open`, then `fixed`, then `retest`, then `closed`. `retest` sits between `fixed` and `closed`. Drop that middle and closed happens without a check. This line is labels. It does not move a ticket by itself.

The second model prints two ranks for a wrong total. Guess the severity and the priority.

```java SeverityRank.java run
public class SeverityRank {
    public static void main(String[] args) {
        // lesson model: a wrong total is high severity and medium priority when checkout still works
        boolean blocksCheckout = false;
        String severity = "high-severity";
        String priority = blocksCheckout ? "high-priority" : "medium-priority";
        System.out.println(severity + " " + priority);
    }
}
```

Checkout does not stop today. Is the priority high or medium? Guess, then read the output.

```output
high-severity medium-priority
```

Severity is `high-severity` because the total is wrong. Priority is `medium-priority` because `blocksCheckout` is false. Checkout still runs today, so this is not the first fix. Severity does not become low because of that false. The two words share one line so you do not collapse them into one rank.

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
- **Model.** These programs show the path and the ranks. They are not a test tool.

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
