---
title: "Test Types"
slug: test-types
section: testing-basics
description: "A test type is the question you ask. Functional asks if the rule holds, smoke if the build is alive, sanity if one fix holds, and regression if old rules still hold."
tags: ["functional", "smoke", "sanity", "regression"]
code: none
template: concept
---

## Why it matters

Where test levels describe how much of the product a check covers, test types describe the exact question you are asking. Checking whether the login page opens, whether one bug fix holds, and whether an old fee rule still works are three completely different questions—mixing them into one case means a failure won't tell you whether the build is dead or an existing rule broke. Interviewers ask you to separate smoke, sanity, and regression, because on a real team the suite name tells everyone whether you're checking build health, a single fix, or existing behaviour.

## Definition

A test type defines the specific question a check asks, independent of its scope. **Functional** testing asks whether a written rule holds, **smoke** testing asks whether the build is alive enough to test, **sanity** testing asks whether one targeted fix works, and **regression** testing asks whether existing rules still hold after a change.

For example, confirming the login page loads is smoke, verifying an unchanged fee rule still returns `110` is regression, and re-running a broken fee case right after its bug fix is sanity.

## How it works

### The question, not the width

Test type is separate from test level because two checks at the exact same scope can ask completely different questions. Both might run at system scope, yet one asks whether the login page loads (`smoke`) while the other asks whether the old fee rule still matches (`regression`). Giving them one shared suite name hides how long they take and what they prove: smoke is tiny and stops immediately on failure, whereas regression runs the full list of existing rules.

**Functional** testing sits underneath all three as the baseline question: does the documented rule hold? Checking that a fee must sit between `1` and `100` is functional, and it can happen at unit scope inside a method or at system scope on checkout—keep speed, colour, or load checks out of it so every failure has a clear meaning.

### Smoke, sanity, regression

**Smoke** testing asks whether a new build is healthy enough to test at all—here, simply confirming the login page loads (`smoke:login-opens`). You don't test every fee rule during smoke; if the login door won't open, deeper tests behind it can't run anyway. A smoke failure doesn't mean every rule is broken, just that the main entry point is blocked and deeper testing should stop until it's fixed.

**Sanity** testing runs when a targeted bug fix arrives and waiting for the full regression suite would take too long (`sanity:one-fix`). You re-run the exact broken case with the same data—never swap in random new inputs that might exercise a different rule—and remember that a green sanity check only proves that one fix holds on this build, never that the whole product is safe. Always run sanity after smoke, because if login is down you can't verify the fix.

**Regression** testing guards existing behaviour after a code change (`regression:old-fee-rule`). You aren't verifying a brand-new feature; you're making sure old rules like the fee calculation still produce their expected totals. Never change a regression test's expected result just to turn a red failure green—only update it if an approved requirement change explicitly asks for a new result.

| | Smoke | Sanity | Regression |
| --- | --- | --- | --- |
| What it is | Whether the build is alive | Whether one fix holds | Whether old rules still hold |
| Syntax | `smoke:login-opens` | `sanity:one-fix` | `regression:old-fee-rule` |
| When to use | On a new build, before deeper cases | Right after one small fix | When a change can touch old behaviour |
| Performance or memory | A small set, stops quickly | One case, deep, short | The old list, can run long |
| Common pitfall | Treating it as the full functional suite | Calling green a safe product | Changing expected only to clear a red |

Pick smoke when the question is whether the build is alive. Pick sanity when the question is one fix. Pick regression when the question is an old rule. Do not mix the three in one case, because the fail means something different.

## Example

The first table separates smoke and regression: the first asks whether the login page opened, and the second asks whether the old fee rule still holds.

| Case ID | Test Type | Question Asked | Check | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| TT-01 | `Smoke` | Is the build alive? | Open the login page URL | Login form loads without error |
| TT-02 | `Regression` | Does the old fee rule still hold? | Run the old discount rule with fee `100` | Old total matches the existing rule |

The first row is `Smoke`, because the question is whether the login page opened. The second row is `Regression`, because the question is whether the old fee rule still holds. They are not one case. If login were shut, smoke would fail, and the old fee rule would stay a separate question.

The second table shows a `Sanity` case that checks only one bug fix.

| Case ID | Test Type | Target | Check | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| TT-03 | `Sanity` | One fee bug fix | Re-run the exact broken fee case | Fixed total displays correctly |

`TT-03` is sanity because the question is one bug fix, not the whole old list. This case does not claim the other rules are safe; it only verifies this one fix.

Try it yourself. The login page does not open, and a fee fix has also arrived. Do you run smoke or sanity first, and why?

:::answer
Run smoke first. You cannot judge the fix while the login page is shut. Sanity comes after that, on that one fix only. Regression for the old fee rule is a separate case. Mixing the three into one run hides what the fail means.
:::

## Common mistakes

- Treating smoke and sanity as one word, when one asks if the build is alive and the other asks about one fix.
- Turning a green smoke into a claim that every fee rule is fine.
- Calling a green sanity a safe whole product.
- Changing a regression expected result only because the case is red.
- Putting a functional rule and a time or load check in the same case.

## Summary

- **Question.** A test type is what you ask, not how wide the check is.
- **Functional.** Whether the rule holds is the base question.
- **Smoke.** Whether the build is alive, such as a login page that opens.
- **Sanity and regression.** Sanity is one fix. Regression is the old rules.
- **Non-functional.** Speed, load, and security are separate questions; do not mix them into functional rule checks.

The next chapter is Boundary Value Analysis. There you will look at `0`, `1`, `100`, and `101` on the edge of a range.

## Practice

1. The login page opens, but you did not run the old fee rule. What does a smoke pass prove, and what does it not prove?

:::answer
Smoke proves the build's door is open. It does not prove the old fee rule. The old rule is a regression question. Do not treat the two as one pass. Keep the suite names apart so both the time and the question stay visible.
:::

2. One fee bug is fixed. There is no time for the whole old list. Which type do you run, and when does the expected result change?

:::answer
Run sanity, on the case that broke. The expected result changes when a change note writes a new result. Do not change it only to clear a red. A green sanity talks about this fix, not the whole product.
:::

## Interview Q&A

:::qa
What is the difference between a test type and a test level?
---
A level is the width: unit, integration, system, or acceptance. A type is the question: functional, smoke, sanity, or regression. Two types can sit at one width, such as system smoke and system regression. The two words do different jobs on one case. Do not give them one name.
:::

:::qa
What does smoke prove?
---
Smoke proves the build is alive. In this lesson the login page opens. It is not the suite of every fee rule. If login does not open, stop the later cases. The fail means the door is shut, not that every rule broke.
:::

:::qa
Why are sanity and regression different?
---
Sanity reruns one fix when waiting for the whole list is too long. Regression asks whether the old rules still hold after the change. A green sanity does not call the whole product safe. A regression expected result changes when a change note writes a new result, not merely to get green.
:::

:::qa
Why do you keep time out of a functional case?
---
Functional asks whether the rule holds. Time and load are a different question. If both sit in one case, a red result does not say whether the rule broke or the run was late. A fee range rule is functional. Keep it in its own case.
:::
