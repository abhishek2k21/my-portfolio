---
title: "Boundary Value Analysis"
slug: boundary-values
section: testing-basics
description: "Bugs sit on the edge of a range. A fee from 1 to 100 inclusive passes at 1 and 100, and fails at 0 and 101."
tags: ["boundary", "off-by-one", "inclusive"]
code: none
template: concept
---

## Why it matters

A middle number can easily pass even when the comparison sign in the code is wrong—for instance, a fee of `40` still looks valid when the code mistakenly rejects `100`. The edge of the range is where the comparison sign actually makes the decision, which is why interviewers routinely ask for the exact list `0`, `1`, `100`, and `101`. On a real team, the last legal value of an allowed range and the first illegal value right outside it are treated as separate test cases, never lumped into one happy path.

## Definition

A boundary value is the exact edge of a valid range, where a rule separates what is inside from what is outside. Bugs tend to hide right at this edge because a wrong comparison sign (`<` instead of `<=`, or `>` instead of `>=`) breaks only on the boundary number while a middle value passes under both signs.

For example, suppose a fee from `1` to `100` is allowed with both ends included: `1` and `100` should pass, while `0` and `101` should fail. Any sign that pushes `100` outside is an off-by-one bug, and those four edge numbers are the exact checks we care about here.

## How it works

### The sign decides at the edge

A range rule boils down to a comparison, and "inclusive" means both endpoints count. A fee from `1` to `100` requires both `fee >= 1` and `fee <= 100`. That gives you four key numbers: `1` as the first legal value, `100` as the last legal value, `0` as the first illegal value on the low side, and `101` as the first illegal value on the high side. We test these four because the comparison sign only reveals itself at the edges. A middle value like `40` isn't one of the four because it still passes even if the upper check is mistakenly written as `<`, leaving the bug hidden until someone finally sends `100`.

In everyday speech, saying "1 to 100" doesn't tell you whether `100` is included, so you have to read the requirement wording carefully—look for phrases like *up to*, *less than*, *at least*, or *inclusive*. Since this rule is inclusive, `100` passes; an open-ended range would fail `100` and make `99` the last legal value. Whenever the wording changes, those four test numbers shift with it, so remember the pattern rather than memorizing a fixed list. Also note that we're assuming the fee is an integer—sending `"abc"` isn't a boundary test, because non-numeric input is a type/format question rather than a range edge.

### Four values, four cases

`0` fails because it sits one below `1`, but running `0` alone doesn't prove the lower bound is right—if the code mistakenly uses `fee > 1`, `0` still fails while `1` wrongly fails too, so `1` needs its own case. Similarly, `101` fails because it is one above `100`, yet testing only `101` doesn't prove `100` is accepted, so `100` needs its own case as well. Never bundle all four values into a single test case, because a failure wouldn't tell you which boundary broke; each value should have its own case and expected result (pass or fail).

Inside neighbours like `2` or `99` don't distinguish `<` from `<=` when the endpoints are inclusive, since `99` passes under both `<= 100` and `< 100`. Those middle values belong to Equivalence Partitioning in the next chapter. Here, the edge comes first and the middle comes later, and because the rule is deterministic—no random numbers or current dates—every run produces the exact same pass or fail outcome.

### Off-by-one

The classic boundary bug is an off-by-one error: the requirement says `fee <= 100`, but the code writes `fee < 100`. Under that bug, `99` still passes while `100` fails even though `100` is completely valid, so anyone who only tests `99` will never spot it. The bug doesn't break the whole range—`fee >= 1` still works fine—it simply clips off the last legal value on one edge.

An off-by-one can also swing the other way, such as `fee <= 101` pulling `101` inside when it should be rejected. That is why your expected results must always come from the requirement specification, never from what the code currently outputs. If the code returns fail when the requirement says pass, the bug is in the code—never adjust your expected result to match a buggy output just to make a test suite go green.

| | Inclusive check | Off-by-one |
| --- | --- | --- |
| What it is | Both ends included, `1` and `100` pass | The high sign is `<`, so `100` is out |
| Syntax | `fee >= 1 && fee <= 100` | `fee >= 1 && fee < 100` |
| When to use | The requirement is inclusive | You are showing the wrong sign |
| Performance or memory | Four values, a short run | Two values, only the broken edge |
| Common pitfall | Running only `40` and calling the range done | Seeing `99` pass and skipping `100` |

When the requirement is inclusive, pick the `<= 100` check, because `100` is legal. Show `< 100` when you are explaining the off-by-one, because that is what fails `100`.

## Example

The first test-case table checks `0`, `1`, `100`, and `101` against the inclusive rule (`1` to `100`, both ends included). Guess the expected result for each row.

| Case ID | Input Fee | Rule | Expected Result | Reason |
| :--- | :--- | :--- | :--- | :--- |
| BV-01 | `0` | `1 <= fee <= 100` | Fail | Below `1`, outside the lower bound |
| BV-02 | `1` | `1 <= fee <= 100` | Pass | Lower end is included |
| BV-03 | `100` | `1 <= fee <= 100` | Pass | Upper end is included |
| BV-04 | `101` | `1 <= fee <= 100` | Fail | Above `100`, outside the upper bound |

`0` fails because it is outside `1`. `1` passes because the low end is included. `100` passes because the high end is included. `101` fails because it is outside `100`. The `<=` condition is what keeps `100` inside. The middle value `40` is not in this table, because it is not the edge.

The second test-case table shows what happens at the upper edge if the implementation mistakenly checks `fee < 100`.

| Case ID | Input Fee | Expected (Inclusive) | Actual (`fee < 100`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| BV-05 | `99` | Pass | Pass | Pass |
| BV-06 | `100` | Pass | Fail | Bug (Off-by-one) |

`99` passes because it is less than `100`. `100` fails because `<` throws it out. The requirement is inclusive, so this fail is a bug. A case that only sends `99` never sees it. The two tables differ only in the high sign.

Try it yourself. The real rule is now `fee < 100`, not inclusive. Should `100` pass or fail, and what does `99` do?

:::answer
`100` should fail, because it is no longer legal. `99` still passes, because it is the new last legal value. The expected result comes from the requirement words. Do not write it by watching the code. If the rule becomes inclusive again, `100` passes once more.
:::

## Common mistakes

- Running only `40` and treating the range as checked.
- Hearing "1 to 100" and pushing `100` outside without reading the word.
- Writing `fee < 100` and still expecting `100` to pass.
- Putting `0` and `1` in one case, so a fail does not say which number broke.
- Treating `abc` as a boundary. It is not a number, so it is not an edge question.

## Summary

- **Edge.** A bug sits on the comparison sign, not in the middle of the range.
- **Inclusive.** The fee runs from `1` to `100`, and both ends count.
- **Four values.** `0` and `101` fail. `1` and `100` pass.
- **Off-by-one.** `fee < 100` fails the legal value `100`. `99` still passes.
- **Model.** These programs show pass and fail. They are not a test tool.

The next chapter is Equivalence Partitioning. There the edge is not the point. One representative runs for the whole class.

## Practice

1. The fee is `1` to `100` inclusive. `50` passes. Why is the range not done?

:::answer
`50` can pass under both signs, `<= 100` and `< 100`. The sign is decided at `1` and at `100`. `0` and `101` show that an outside number is rejected. The four values are separate cases.
:::

2. The code is `fee >= 1 && fee < 100`. What prints for `100`, and why is that a bug?

:::answer
It prints `100:fail`. The requirement keeps `100` inside, so this is an off-by-one. `99` still passes, which is why a case that only sends `99` misses the bug. The expected result is not copied from the code.
:::

## Interview Q&A

:::qa
What is a boundary value?
---
A boundary value is the edge of a range, where the rule decides inside from outside. For a fee from `1` to `100` inclusive, `1` and `100` are the inside edges, and `0` and `101` are the outside neighbours. A middle `40` can hide the sign. That is why the edge is its own case.
:::

:::qa
Which four numbers do you run on an inclusive range?
---
`0` fails, `1` passes, `100` passes, and `101` fails. `0` shows the low end is closed before `1`. `101` shows the high end is closed after `100`. Do not put the four in one case. Each number has its own expected result.
:::

:::qa
How does an off-by-one show up?
---
The rule is `fee <= 100` and the code says `fee < 100`. `99` still passes. `100` fails, even though `100` is legal. If you only check `99`, the bug stays hidden. The expected result comes from the requirement, not from the code's output.
:::

:::qa
When is a middle number enough?
---
A middle number is enough when you only want to show that some inside value passes. It is not enough to prove the sign. `40` passes under both `<` and `<=`. The edge case stays separate.
:::
