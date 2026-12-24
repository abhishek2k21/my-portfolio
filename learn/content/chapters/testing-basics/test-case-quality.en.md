---
title: "Test Case Quality"
slug: test-case-quality
section: testing-basics
description: "A useful case has a title that names the behaviour, short steps, and an expected result a second person can judge. One case, one behaviour."
tags: ["test-case", "expected", "atomic"]
code: none
template: concept
---

## Why it matters

Another teammate can run your test case reliably only when its title names the behaviour and its expected result has a single, unambiguous meaning. A vague expectation like "works" invites two people to reach two different verdicts, and lumping size and price into one case hides which rule actually broke when the test turns red. Interviewers look for one behaviour per case with a judgeable expected result—on a real team, "Cart line shows size S" means the exact same pass or fail to everyone, whereas "works" never does.

## Definition

A useful test case has three qualities: a title that names the behaviour, short reproducible steps, and an expected result that another person can judge objectively. Each case verifies one behaviour—a second behaviour belongs in a second case.

For example, the title `Cart line shows size S` paired with opening the dress, choosing `S`, adding it to the cart, and expecting `Cart line shows size S` is clear and judgeable. Writing `works` as the expected result makes the case weak because another tester cannot tell whether `S` actually appeared.

## How it works

### The title names the behaviour

A good title describes the expected behaviour, not a UI click or a method name: "Click the size chip" is a step, whereas "Cart line shows size S" still tells you what broke the moment the test fails. Generic titles like "Test size" or "Case 1" leave readers guessing which screen or size failed, while overly long titles turn into duplicates of the steps. Keep each title short and scoped to one behaviour, leaving password rules or other features to their own titles.

Keep the steps concise enough that anyone can follow them without asking you—three steps are plenty: open the dress, choose `S`, and add it to the cart. Ten-step scripts usually bundle multiple behaviours together, and writing "etc." simply signals that the author didn't know the next click either. Put setup assumptions like "demo user exists" in preconditions rather than burying them in the steps.

### The expected result can be judged

An expected result must let a second person answer with a clear yes or no. `Cart line shows size S` is an objective yes-or-no check, whereas `works` is not—one tester might call the home page loading "working," while another checks only the button, and both could mark the test passed even when the cart showed `M`. Simply filling in the expected-result box isn't enough; the words inside have to mean one exact thing.

Always derive the expected result from the requirement rather than your hope—if the rule requires size `S`, write `S` instead of "the correct size." When the screen shows `M`, the test fails cleanly because everyone agrees `M` is not `S`. A screenshot can support the text, but it never replaces writing the expected line explicitly first.

### One case, one behaviour

Every failure should point to a single reason. If size and price share one case, a failure won't tell you whether the size broke or the price broke, so split them into two cases—a slightly longer list is never a problem, whereas a vague list always is.

Because another person will run the case without you standing beside them to point at the screen, the expected result has to live on the page rather than in your head. Also keep every case independent of side effects from earlier cases: each case should start with its own clean item instead of assuming the previous case left `S` in the cart, otherwise reordering the suite will break it. A strong case has a clear title, short steps, and a concrete, judgeable expected result—never a placeholder like `works`.

| | Useful case | Weak case |
| --- | --- | --- |
| What it is | The title names the behaviour, and the expected result can be judged | The expected word is `works` |
| Syntax | `Cart line shows size S` | `works` |
| When to use | A second person can say yes or no | Never, it cannot be judged |
| Performance or memory | One behaviour, short steps | One word, two meanings |
| Common pitfall | Mixing size and price in one case | Treating `works` as a filled expected result |

Pick a useful case when a second person must judge it, because the expected result `Cart line shows size S` means one thing. Do not pick `works`, because two people make two decisions.

## Example

The first table puts a strong test case and a weak test case side by side. Both have the title and steps filled, but the expected result differs.

| Case ID | Title | Steps | Expected Result | Quality |
| :--- | :--- | :--- | :--- | :--- |
| TC-01 | Cart line shows size S | 1. Open the dress<br>2. Choose `S`<br>3. Add it to cart | `Cart line shows size S` | Strong (Judgeable) |
| TC-02 | Cart line shows size S | 1. Open the dress<br>2. Choose `S`<br>3. Add it to cart | `works` | Weak (Vague) |

`TC-01` is strong because the title names the behaviour, the steps are short, and the expected result is `Cart line shows size S`. A second person can look at the cart line and say yes or no. This is one behaviour; the price is not in this case.

`TC-02` is weak because the expected word is `works`. The title and the steps are filled, and the case is still weak. Two people take two meanings from `works`—size `M` can look like works to someone. `Cart line shows size S` ends that argument.

The second table shows how to split two behaviours (`size` and `price`) into separate clean cases instead of mixing them.

| Case ID | Behaviour | Steps | Expected Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| TC-03A | Size only | 1. Open the dress<br>2. Choose `S`<br>3. Add to cart | `Cart line shows size S` | Clean |
| TC-03B | Price only | 1. Open the dress<br>2. Choose `S`<br>3. Add to cart | `Cart line shows price 100` | Clean |

Try it yourself. The expected result is `Cart line shows size S and price 100`. Do you keep one case or split it, and why?

:::answer
Split it. Size and price are two behaviours. Red would not say which one broke. One case says size S. The other says the price. Both keep short steps, and each expected result means one thing.
:::

## Common mistakes

- Using a title such as "test size" or "case 1".
- Writing `works` as the expected result and treating it as filled.
- Mixing size and price in one case.
- Writing "etc" in the steps.
- Running the second case on the cart the first case left behind.

## Summary

- **Title.** A useful title names the behaviour, not a method.
- **Steps.** The steps are short so a second person can walk them.
- **Expected.** `Cart line shows size S` can be judged. `works` cannot.
- **One behaviour.** One case holds one rule. Size and price are separate.
- **Judgeable.** A strong case is one a second person can mark pass or fail without guessing.

The next course is UI Automation. There you repeat the case that became something a second person can judge here.

## Practice

1. The title, the steps, and the expected result are all filled, but the expected result is `works`. Is this case strong or weak, and why?

:::answer
The case is weak. Filled is not enough. `works` means two things to two people. When the expected result is `Cart line shows size S`, those same fields become strong and judgeable.
:::

2. One case asks for both size S and the price. How do you split it?

:::answer
Make two cases. The first expected result is that the cart line shows size S. The second expected result is that the price matches the sheet. One red then has one reason. The steps stay short. Each case brings its own dress.
:::

## Interview Q&A

:::qa
What does a useful test case contain?
---
The title names the behaviour, such as the cart line shows size S. The steps are short, so a second person can walk them without you. The expected result is something they can judge as yes or no. One case holds one behaviour. Works cannot take the place of that expected result.
:::

:::qa
Why is an expected result of works weak?
---
Two people take two meanings from works. One calls the home screen works. Another calls the button works. Size M can look like works to someone. Cart line shows size S means one thing. That is why the model prints weak on works, even when the title and the steps are filled.
:::

:::qa
Why keep one behaviour in one case?
---
One fail should have one reason. If size and price sit together, red does not say which rule broke. Two short cases keep the reason straight. Each case brings its own dress, so the cart left by the first case does not move the second.
:::

:::qa
What is the difference between a title and a step?
---
The title says what broke, such as the cart line shows size S. A step says what to do, such as Choose S. Click the size chip is not a title. Test size and case 1 are empty after a fail. Keep the title short enough that it does not become a copy of the steps.
:::
