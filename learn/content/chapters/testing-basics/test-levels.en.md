---
title: "Test Levels"
slug: test-levels
section: testing-basics
description: "A test level is how wide the check is. Unit is one method, integration is two parts, system is the whole product, and acceptance is the user job."
tags: ["unit", "integration", "system", "acceptance"]
code: java
template: concept
---

## Why it matters

A wrong fee can show up in more than one place, and each place needs its own check. A method rule, a contract between two parts, a whole screen, and the job the user was promised are not one question. The wrong width hides the home of the fail. An interviewer asks for the four levels and their size. Where you'll see this in a real job: you run the level that can see the rule first, and the whole screen later.

## Definition

A test level says how wide the check is. The English term is test level. Unit is one method. Integration looks at two parts together. System is the whole product. Acceptance is the user job, the job the user was promised.

Tiny example: the rule inside the fee method is unit width. When that method calls the tax method, the width becomes integration. The checkout screen is system width. The user paying the fee and seeing the promised total is acceptance. Four names are four widths, not four tools.

## How it works

### What width means

Width matters because it tells you where a fail lives. A unit fail means one method returned the wrong number. An integration fail means the contract between two parts broke, even if each method looks fine alone. A system fail means the user saw the wrong thing on the screen. An acceptance fail means the promised job did not show up. If you pack four questions into one case, the expected result goes soft. The fail will not say whether the method broke, the contract broke, the screen broke, or the promise broke.

The small level does not win every time. The check starts where the rule lives. If the fee multiply lives in one method, unit width can see it. If you start on the checkout screen, a slow run ends with the news that the multiply was wrong. The reverse order spends time and writes the wrong layer on the bug. The claim stops where the evidence stops. If you only saw the screen, do not call the method wrong until the method has run.

### Unit and integration

Unit keeps one method alone so the outside world cannot move the result. Give the fee method an amount and take the total. It does not need a network, today's date, or the checkout screen. That is why this check is fast. The size of a class is not the level. A class that reads a database is no longer unit width. The question is how many parts can share the fail. One calculation is unit. Two methods that call each other are integration.

The hero of integration is the contract. In this lesson the fee method calls the tax method. On amount `100` the tax is `10` and the total is `110`. A unit check can test fee alone and hold a fixed `10` in place of tax. That unit check can still pass when the real tax method returns something else. Integration catches that miss, because the call really happens. The second model prints `integration` only when `fee(100)` totals `110`. The browser does not belong here. A third part, such as the payment screen, does not belong in this check. Add that third part and the home of the fail hides again.

### System and acceptance

System is the whole product, seen as the user sees it. In this lesson that is the checkout screen. You are not proving that the tax method returned `10`. You are seeing that the joined screen shows that total. That is why system width is slow. If every new rule lands here, the suite grows and one fail casts doubt on many parts. Keep one goal on one screen. The fee total and the login door are separate checks.

Acceptance is the user job. The rule is that the user sees the total they were promised. A screen that shows `110` can be a system question. The acceptance question is whether `110` is the number that was promised. Acceptance can still be open after the system check passes, because the screen can match itself and miss the promise. The output of acceptance is a yes or a no, not the method's code. Do not guess the layer from that no until a narrower level has run.

| | Unit | Integration | System | Acceptance |
| --- | --- | --- | --- | --- |
| What it is | The width of one method | Two parts together | The whole product | The user's promised job |
| Syntax | `unit:fee-method` | `integration` when fee calls tax | `system:checkout-screen` | Yes or no on the user job |
| When to use | The rule lives in one method | Two parts share a contract | The whole screen must show it | The promise must show on screen |
| Performance or memory | One method, a fast run | Two parts, a middle cost | The whole product, slow | One decision, rarely |
| Common pitfall | Calling a whole class a unit | Adding a browser | Hunting a method bug here | Treating a system pass as the user's yes |

Pick unit when the rule lives in one method, because the fail stays in one place. Pick integration when two parts share a contract. Pick system for the whole screen. Pick acceptance when you need a yes on the user's promise.

The programs below are lesson models. They are not a test tool. They print a width label. No screen runs by itself here.

## Example

The first model gives one method and one screen two different widths. Guess both lines.

```java FeeWidth.java run
public class FeeWidth {
    public static void main(String[] args) {
        // lesson model: unit is one fee method, system is the whole checkout screen
        System.out.println("unit:fee-method");
        System.out.println("system:checkout-screen");
    }
}
```

Is the fee method unit or system? Guess, then read the output.

```output
unit:fee-method
system:checkout-screen
```

The first line is `unit:fee-method`, because the check is as wide as one method. The second line is `system:checkout-screen`, because the checkout screen shows the whole product. They are not one case. If the method total is wrong, the first width runs first. If the screen total is wrong and the method is fine, the second width is the one that can see it.

The second model prints integration when the fee method calls the tax method. Guess the total, then the label.

```java FeeCallsTax.java run
public class FeeCallsTax {
    static int tax(int amount) {
        return amount / 10;
    }

    static int fee(int amount) {
        return amount + tax(amount);
    }

    public static void main(String[] args) {
        // lesson model: integration is the fee method calling the tax method
        int total = fee(100);
        if (total == 110) {
            System.out.println("integration");
        }
    }
}
```

`fee(100)` calls tax. Which word prints?

```output
integration
```

`tax(100)` returns `10`. `fee` adds that to `100`, so the total is `110`. Only then does the model print `integration`. That is a contract between two parts. If the tax method did not return `10`, this line would not print. The unit model never makes this call, so that miss walks past it.

Try it yourself. The checkout screen shows `110`, but the user was promised `100`. Which level catches that promise, and why does unit miss it?

:::answer
Acceptance catches it, because the promised job was `100` and the screen shows `110`. Unit looks at the fee method alone. It does not hold the promise. System can see that the screen shows `110`. Matching the promise is the acceptance question.
:::

## Common mistakes

- Calling every class a unit, even when it calls another part.
- Adding a browser and a login to an integration check.
- Treating a system pass as the acceptance yes.
- Running the whole checkout screen first when the fee rule lives in the method.
- Mixing a unit expected result and a system expected result in one case.

## Summary

- **Width.** A test level says how wide the check is.
- **Unit.** One method, such as the fee method, with the outside world held still.
- **Integration.** Two parts together, such as the fee method calling the tax method.
- **System and acceptance.** System is the whole product. Acceptance is the user's promised job.
- **Model.** These programs print labels. They are not a test tool.

The next chapter is Test Types. The question there is what you are asking, not how wide the check is.

## Practice

1. The fee multiply lives in one method and the total is wrong. Which level do you run first, and why?

:::answer
Run unit first, because the rule lives in one method. The fail stays in that method. Run the checkout screen when unit passes and the user still sees the wrong total. Starting on the screen only delays the news that the multiply was wrong.
:::

2. The fee method is fine alone, but the total breaks only when it calls the tax method. Which width is that?

:::answer
That is integration. The contract between two parts broke. Unit never makes the tax call, so the miss walks past it. System is the whole screen, and this bug does not need a third screen. The call is the width.
:::

## Interview Q&A

:::qa
What is a test level?
---
A test level is how wide the check is. Unit is one method. Integration looks at two parts together. System is the whole product. Acceptance is the user job that was promised. The four names are not four tools. Keep one width in one case so the fail has a home.
:::

:::qa
What is the difference between unit and integration?
---
Unit checks one method alone. Give the fee method an amount and take the total. Integration is when the fee method calls the tax method. A unit check can still pass when a fixed number stands in for tax. Integration catches the broken contract on the real call.
:::

:::qa
Why are system and acceptance different?
---
System looks at the whole checkout screen. Acceptance asks whether the user saw the total they were promised. The screen can match itself and miss the promise. A system pass can therefore leave the acceptance yes as a separate question.
:::

:::qa
What happens when you pick the wrong width?
---
The home of the fail hides. Hunting a method bug on the whole screen makes the run slow and writes the wrong layer. Calling a two-part bug a unit means the call never happened. The claim stops where the evidence stops.
:::
