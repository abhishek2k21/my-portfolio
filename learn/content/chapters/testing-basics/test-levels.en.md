---
title: "Test Levels"
slug: test-levels
section: testing-basics
description: "A test level is how wide the check is. Unit is one method, integration is two parts, system is the whole product, and acceptance is the user job."
tags: ["unit", "integration", "system", "acceptance"]
code: none
template: concept
---

## Why it matters

A wrong fee can surface in more than one place, and each layer requires a different kind of check. A single method's formula, the contract between two modules, the full checkout screen, and whether the user got what they were promised are four distinct questions—using the wrong scope hides where the failure actually lives. Interviewers ask for all four levels and their scope, because on a real team you run the narrowest level that can catch the rule first and save whole-screen checks for later.

## Definition

A test level defines how wide the check is: **Unit** tests one method in isolation, **Integration** tests two or more parts working together, **System** tests the whole integrated product, and **Acceptance** verifies the business job promised to the user.

For example, checking the fee formula inside `fee()` is unit scope; checking `fee()` calling `tax()` is integration scope; checking the checkout screen is system scope; and confirming the user sees the exact total they were promised is acceptance. These four names describe four scopes, not four different tools.

## How it works

### What width means

Scope matters because it tells you immediately where a failure lives. A unit failure means one method returned the wrong number; an integration failure means the contract between two parts broke even when each method looks fine alone; a system failure means the assembled screen showed the wrong output; and an acceptance failure means the promised user goal wasn't met. Packing all four questions into one test case makes failures ambiguous, because a red result won't tell you whether the method, the contract, the screen, or the promise broke.

Start at the narrowest level where the rule actually lives rather than always jumping straight to the UI. If a fee multiplier is wrong inside one method, a unit test catches it in milliseconds, whereas starting on the checkout screen takes much longer only to discover the same math bug. Just remember that your claim stops where your evidence stops: if you only observed the screen failing, don't blame a specific method until you've checked that method directly.

### Unit and integration

A unit test isolates one method so external dependencies can't skew the result. You pass an amount into `fee()` and check the returned total without needing a network, a clock, or a checkout screen, which is why unit checks run so fast. Scope isn't measured by class size—a class that queries a real database is no longer unit scope; what matters is how many moving parts can cause a failure.

Integration focuses on the contract between parts. Here `fee()` calls `tax()`, so on `100` the tax is `10` and the total is `110`. A unit test for `fee()` might stub `tax()` to return `10` and pass even when the real `tax()` method is broken. An integration check runs the real call between `fee(100)` and `tax()`, catching contract mismatches without bringing in a browser or a third layer like payments that would obscure where the bug sits.

### System and acceptance

System testing looks at the whole product as a user experiences it—here, the checkout screen. At this level you aren't proving `tax()` returned `10`; you're verifying that the wired-up UI and backend display the right total end to end. Because system tests exercise the whole stack, they are slower, so keep each test focused on one goal (separate checkout totals from login checks) rather than cramming every rule into slow UI tests.

Acceptance testing asks whether the product delivers the promised user outcome. Seeing `110` on the checkout screen might pass a system check, yet fail acceptance if the user was promised `100`. That is why acceptance can still fail even after system tests go green, and why an acceptance "no" shouldn't be guessed down to a code layer until narrower checks run.

| | Unit | Integration | System | Acceptance |
| --- | --- | --- | --- | --- |
| What it is | The width of one method | Two parts together | The whole product | The user's promised job |
| Syntax | `unit:fee-method` | `integration` when fee calls tax | `system:checkout-screen` | Yes or no on the user job |
| When to use | The rule lives in one method | Two parts share a contract | The whole screen must show it | The promise must show on screen |
| Performance or memory | One method, a fast run | Two parts, a middle cost | The whole product, slow | One decision, rarely |
| Common pitfall | Calling a whole class a unit | Adding a browser | Hunting a method bug here | Treating a system pass as the user's yes |

Pick unit when the rule lives in one method, because the fail stays in one place. Pick integration when two parts share a contract. Pick system for the whole screen. Pick acceptance when you need a yes on the user's promise.

## Example

The first table gives one method and one screen two different widths so the difference between unit and system is clear.

| Case ID | Level | Scope / Width | Target | Expected Result |
| :--- | :--- | :--- | :--- | :--- |
| TL-U1 | `Unit` | One single method | `fee` calculation logic | Base fee rule matches for input `100` |
| TL-S1 | `System` | Whole product flow | Checkout screen UI + backend | Final total displays correctly on screen |

The first row is `Unit`, because the check is as wide as one method. The second row is `System`, because the checkout screen shows the whole product. They are not one case. If the method total is wrong, the first width runs first. If the screen total is wrong and the method is fine, the second width is the one that can see it.

The second table shows the `Integration` level, where the fee calculation calls the tax rule to produce `100 + 10 = 110`.

| Case ID | Level | Parts Connected | Input | Expected Contract Result |
| :--- | :--- | :--- | :--- | :--- |
| TL-I1 | `Integration` | `fee` logic + `tax` logic (`10%`) | `amount = 100` | `tax = 10`, total `110` passes |

`tax(100)` returns `10`. `fee` adds that to `100`, so the total is `110`. That is a contract between two parts. If the tax rule did not return `10`, this integration case would fail. The unit check never makes this call, so that miss walks past it.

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
- **Level choice.** Run the narrowest width (`Unit`) first, then connected parts (`Integration`), then the whole screen (`System`).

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
