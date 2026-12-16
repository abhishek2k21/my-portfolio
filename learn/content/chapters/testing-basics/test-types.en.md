---
title: "Test Types"
slug: test-types
section: testing-basics
description: "A test type is the question you ask. Functional asks if the rule holds, smoke if the build is alive, sanity if one fix holds, and regression if old rules still hold."
tags: ["functional", "smoke", "sanity", "regression"]
code: java
template: concept
---

## Why it matters

Width says how much of the product the check covers. A type says which question you are asking. An open login page, one fix that holds, and an old fee rule that still holds are three questions. Mix the three into one case and a fail will not say whether the build is dead or an old rule broke. An interviewer asks you to define smoke, sanity, and regression apart. Where you'll see this in a real job: the suite name tells people whether you are checking that the build is alive, one fix, or the old rules.

## Definition

A test type is the question you ask, not how wide the check is. The English term is test type. Functional asks whether the rule holds. Smoke asks whether the build is alive. Sanity asks whether one fix holds. Regression asks whether the old rules still hold.

Tiny example: a login page that opens is smoke. An old fee rule that still returns `110` is regression. The same broken case after one bug fix is sanity. Width was the previous chapter. Here the question changes.

## How it works

### The question, not the width

Type is a separate word because two checks at the same width can ask different questions. Both can be system width. One asks whether the login page opened. The other asks whether the old fee rule is still the same. The first is smoke. The second is regression. Give them one suite name and people will not know the time. Smoke is small and stops early. Regression is the list of old rules and can run long. The name tells you which question today is.

Functional is the base question under those three. It asks whether a written rule holds. A fee that must sit from `1` to `100` is a functional question. Do not mix speed, colour, or load into that case. One case keeps one question so a red result has a straight meaning. Functional can sit at any width. The fee method's rule can be functional at unit width. The same rule on checkout can be functional at system width. The width changed. The kind of question did not. This chapter's table does not make functional a third column. The table is the three types a fresher stirs together.

### Smoke, sanity, regression

Smoke asks whether the build is fit to test. In this lesson the login page opens. That is enough. You do not run every fee rule here. If login does not open, going further is wasted, because the deeper cases sit behind that door. A smoke fail does not mean every rule in the product broke. It means the main door is shut. Stop the later cases and name the step that did not open. `smoke:login-opens` is that small question.

Sanity runs when one fix has arrived and waiting for the whole old list is too long. You rerun the case that broke. One fix, one question. A green sanity does not claim the whole product is safe. The claim is only that this fix holds on this build. Do not bring in a new random value. A new value can touch a second rule and skip the case that was fixed. Put sanity after smoke. If login is shut, you cannot judge the fix.

Regression asks whether what used to hold still holds after the change. The old fee rule is that question in this lesson. You are not proving a new feature. You are guarding the old result. The expected result changes when a change note writes a new result. It does not change only because the case went red and you want green. If there is no note, leave the fail as a fail. Put both build names in the report, so it is clear this used to pass.

| | Smoke | Sanity | Regression |
| --- | --- | --- | --- |
| What it is | Whether the build is alive | Whether one fix holds | Whether old rules still hold |
| Syntax | `smoke:login-opens` | `sanity:one-fix` | `regression:old-fee-rule` |
| When to use | On a new build, before deeper cases | Right after one small fix | When a change can touch old behaviour |
| Performance or memory | A small set, stops quickly | One case, deep, short | The old list, can run long |
| Common pitfall | Treating it as the full functional suite | Calling green a safe product | Changing expected only to clear a red |

Pick smoke when the question is whether the build is alive. Pick sanity when the question is one fix. Pick regression when the question is an old rule. Do not mix the three in one case, because the fail means something different.

The programs below are lesson models. They are not a test tool. They print the question's label. No login page opens by itself here.

## Example

The first model prints two questions: the login page opened, and the old fee rule still holds. Guess both labels.

```java SmokeRegress.java run
public class SmokeRegress {
    public static void main(String[] args) {
        // lesson model: smoke asks if login opens, regression asks if the old fee rule holds
        boolean loginOpens = true;
        boolean oldFeeHolds = true;
        if (loginOpens) {
            System.out.println("smoke:login-opens");
        }
        if (oldFeeHolds) {
            System.out.println("regression:old-fee-rule");
        }
    }
}
```

Is the first line smoke or regression? Guess, then read the output.

```output
smoke:login-opens
regression:old-fee-rule
```

The first line is `smoke:login-opens`, because the question is whether the login page opened. The second line is `regression:old-fee-rule`, because the question is whether the old fee rule still holds. Both flags are true, so both lines appear. They are not one case. If login were shut, the first line would not appear, and the old fee rule would stay a separate question.

The second model prints the question for one fix. Guess the label.

```java SanityFix.java run
public class SanityFix {
    public static void main(String[] args) {
        // lesson model: sanity asks if one bug fix holds
        boolean oneFixHolds = true;
        if (oneFixHolds) {
            System.out.println("sanity:one-fix");
        }
    }
}
```

One fix holds. Which type prints?

```output
sanity:one-fix
```

The line is `sanity:one-fix` because the question is one bug fix, not the whole old list. If `oneFixHolds` were false, this line would not print. The model does not say the other rules are safe. It only names this one fix.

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
- **Model.** These programs print labels. They are not a test tool.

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
