---
title: "Quality Gates"
slug: quality-gates
section: testing-cicd
description: "A quality gate is a rule that blocks the merge when a chosen check did not pass. A check that did not run is not a pass."
tags: ["quality-gate", "merge", "not-run"]
code: java
template: concept
---

## Why it matters

If a merge happens while tests are fail, the wrong code moves into the next person's branch, and a gate is the rule that stops that merge. Without a gate, a fail in the report stays a line, not a stop. An interviewer asks why not-run is not a pass, and why a skip is not a pass when the check did not run. Where you'll see this in a real job: a gate reads the checks you chose, and the merge stops when one of them is not pass. No server merges anything on this page, and you read the rule in plain Java.

## Definition

A quality gate is a rule that blocks the merge when a chosen check did not pass. A check that did not run is not a pass. The English name for this rule is quality gate. Block means the merge stops. Pass means the chosen check came out right.

Tiny example: when tests are `fail`, the line is `block`. When tests are `not-run`, the line is also `block`. The line is `pass` only when tests are `pass`.

## How it works

### The gate reads one chosen check

The gate does not read every file. It reads the check you chose, tests in this lesson. The word for tests can be `pass`, `fail`, or `not-run`. The gate keeps the three apart. If you want to add another check later, it needs its own rule. This page has only tests, so one rule stays clear. A merge means letting the code move into the next part. The gate stops that move when the word is not pass. No git server is running here. The program only prints a word.

### Fail is a block

When tests are `fail`, the program prints `block`. The reason is the same one the stage had: moving on after a wrong check carries the wrong code forward. The gate is one step past the stage. The stage stops a pipeline. The gate stops a merge. The idea is the same, and the place is different. Jenkins is not running on this page, and there is no merge button. You see `block` from the fixed string `fail`. Do not turn a fail into a warning that still allows the merge. A warning gets missed. A block stops.

### Not-run is not a pass

When tests are `not-run`, the line is still `block`. This is the new part of this chapter. Not-run means the check did not run. The report chapter called that a skip. For the gate, skip and not-run both mean the same thing: no result was produced. Without a result there is no pass. That is why the gate does not treat it as pass. Only the word `pass` produces the line `pass`. The second program prints `block` for not-run first, then `pass` for pass. Both lines are there so you can see that block is the ordinary answer and pass is one specific word. An empty report, a missing job, or a skip are all read like not-run in this lesson. Do not write them as green.

### One fail is enough

The gate does not take an average. If two of three checks are pass and one is fail, the word pass is not earned. In this lesson the program shows one check, tests, so the rule stays clear. The same rule applies to many checks: if any one chosen check is not pass, the merge stops. An empty string is not pass either. `""` is not equal to the word `pass`. Not-run, skip, and empty are all block. A green count in a report can fool the gate if a skip is hiding inside that count. The gate does not read the count. The gate reads the word. Everything other than the word pass is block. That is why the second program prints two cases, one block and one pass, so you can see how narrow pass is. No server joins this word to a merge button. This page is only the rule.

| | Pass | Fail | Not-run |
| --- | --- | --- | --- |
| What it is | The chosen check came out right | The check ran, the result was wrong | The check did not run |
| Syntax | `pass` | `block` | `block` |
| When to use | Let the merge move | Stop the merge | Stop the merge |
| Speed or memory | One check that ran and was right | One check that ran and was wrong | No run |
| Common pitfall | Calling every green count a pass | Turning a fail into a warning | Writing not-run as pass |

Open the gate only on `pass`, because fail and not-run both mean the chosen check did not pass.

These words are lesson rules. No company's pipeline is merging here. No server starts.

## Example

The first program looks at tests that are fail. What will the line be?

```java GateFail.java run
public class GateFail {
    public static void main(String[] args) {
        // a failed test blocks the merge
        String tests = "fail";
        if (tests.equals("fail")) {
            System.out.println("block");
        } else {
            System.out.println("pass");
        }
    }
}
```

**Expected output**

```output
block
```

Tests are `fail`, so the line is `block`. The merge does not happen, in this lesson's rule. This is not a button on a server. It is a fixed string.

The second program looks at both not-run and pass. What will the first line be, and the second?

```java GateCases.java run
public class GateCases {
    public static void main(String[] args) {
        // not-run blocks; only the word pass opens the gate
        String missed = "not-run";
        String clean = "pass";
        if (missed.equals("pass")) {
            System.out.println("pass");
        } else {
            System.out.println("block");
        }
        if (clean.equals("pass")) {
            System.out.println("pass");
        } else {
            System.out.println("block");
        }
    }
}
```

**Expected output**

```output
block
pass
```

The first line is `block` because `not-run` is not pass. The second line is `pass` because the word is exactly `pass`. That is the only word that opens the gate. No network opened.

Try it yourself. If the tests word is `skip`, why does a check like the second program not treat it as pass?

:::answer
`skip` is not the word `pass`, so the line is `block`. Skip and not-run both mean the check did not run. No result was produced, so the gate does not give pass. Only the exact word pass lets the merge move in this lesson.
:::

## Common mistakes

- Letting the merge move when tests are fail.
- Writing not-run as pass. The check did not run.
- Treating a skip as pass for the gate. There is no result.
- Calling a green count the gate's pass when that count includes skips.
- Calling this page's `block` a company's live pipeline. It is a lesson rule.

## Summary

- **Gate.** The merge stops when the chosen check did not pass. In this lesson the check is tests.
- **Fail.** When tests are fail, the line is `block`. A warning does not do this job.
- **Not-run.** When tests are not-run, the line is still `block`. It did not run, so it is not a pass.
- **Only pass.** Only the word `pass` makes the second line `pass`. Everything else is block.
- **No server.** No merge server is running here. The words are fixed strings.

The next piece of work is the SDET project Desk suite. There one UI check and one API check will run in one main, and then a gate will read both words.

## Practice

1. What does the gate do for tests `fail` and for tests `not-run`?

:::answer
The line is `block` for both. Fail means the check ran and was wrong. Not-run means the check did not run. In both cases the chosen check did not pass, so the merge stops. Only the word pass opens the gate. No server merges anything here.
:::

2. Why is a skip not a pass for the gate?

:::answer
Skip means the check did not run, as in the report chapter. No result was produced. The gate gives pass only when the word is pass. Skip is not equal to that word, so the line is block. This is a lesson rule, not a live pipeline.
:::

## Interview Q&A

:::qa
What does a quality gate do?
---
A quality gate blocks the merge when a chosen check did not pass. In this lesson that check is tests. Fail is block, not-run is also block, and only the word pass is pass. No merge server is running on this page. You show the rule with fixed strings.
:::

:::qa
Why is not-run not a pass?
---
Not-run means the check did not run. No result was produced, so you cannot call it right. The report also calls that a skip. For the gate both mean the same thing: not a pass. The program prints block on the first line when the word is not-run. A green count can hide this. The gate does not hide it.
:::

:::qa
What is the difference between the gate and a Jenkins stage?
---
A stage stops a pipeline when the suite fails. A gate stops a merge when a chosen check did not pass. The idea is the same, and the place is different. Jenkins is not running on this page, and no merge is happening. Both rules are lesson text. Do not turn a fail into a warning, because a warning still lets you move on.
:::

:::qa
Why does only pass open the gate?
---
Pass means the chosen check ran and came out right. Fail is a wrong result. Not-run is a missing result. Of the three, only pass can let the merge move, in this lesson. The program shows two lines: block for not-run, pass for pass. No company pipeline is merging here.
:::
