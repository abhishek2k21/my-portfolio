---
title: "Boundary Value Analysis"
slug: boundary-values
section: testing-basics
description: "Bugs sit on the edge of a range. A fee from 1 to 100 inclusive passes at 1 and 100, and fails at 0 and 101."
tags: ["boundary", "off-by-one", "inclusive"]
code: java
template: concept
---

## Why it matters

A middle number can pass while the comparison sign is wrong. A fee of `40` is still inside when the code throws `100` out. The edge is where the sign makes the decision. An interviewer asks for the list `0`, `1`, `100`, and `101`. Where you'll see this in a real job: the last legal value of an allowed range and the first illegal value are separate cases, not one happy path.

## Definition

A boundary value is the edge of a range, where the rule decides inside from outside. The English term is boundary value. A bug sits here because the comparison sign can be wrong on this number. A middle number can pass under both signs. The edge cannot.

Tiny example: a fee from `1` to `100` is allowed, both ends included. `1` and `100` pass. `0` and `101` fail. A sign that pushes `100` outside is an off-by-one. Those four numbers are the check in this chapter.

## How it works

### The sign decides at the edge

A range rule is a comparison. Inclusive means both ends count. A fee from `1` to `100` needs both `fee >= 1` and `fee <= 100`. `1` is the first legal value. `100` is the last legal value. `0` is the first illegal value on the low side. `101` is the first illegal value on the high side. You run these four because the sign shows up here. `40` is not one of the four. `40` still passes when the high sign is `<`, because `40` is less than `100`. The wrong sign stays hidden until you send `100`.

The spoken phrase "1 to 100" does not say whether `100` is inside. Read the requirement words: up to, less than, at least, inclusive. This lesson says inclusive, so `100` passes. An open range would fail `100` and make `99` the last legal value. Change the requirement word and the four numbers change. Remember the shape, not a memorised list. The fee is an integer. `abc` is not a boundary, because it is not a number. That is a different question.

### Four values, four cases

`0` fails because it is one below `1`. If the code says `fee > 1`, `0` still fails and `1` fails too. Running only `0` does not prove the low sign. `1` is its own case. `101` fails because it is one above `100`. Only `101` does not prove that `100` is inside. `100` is its own case. Do not put the four values in one case. A fail would not say which number broke. Each value has its own expected result: pass or fail.

An inside neighbour, such as `2` or `99`, does not decide the sign when the ends are inclusive. `99` passes under `<= 100` and under `< 100`. This chapter leaves those values off the list. Their group is the next chapter. The point here is that the edge is the first question and the middle comes later. The program is deterministic. There is no random number and no today's date. Every run prints the same lines.

### Off-by-one

The straight boundary bug is an off-by-one. The rule is `fee <= 100` and the code says `fee < 100`. `99` still passes. `100` fails, even though `100` is a legal fee. If you only checked `99`, the bug never appears. The second model uses `fee < 100` and prints fail on `100`. `99` still passes in that model, so you can see the bug does not kill the whole range. It cuts the last legal value. The low end stays `fee >= 1`. Both ends do not have to break together. One sign breaks one edge.

An off-by-one can point the other way. `fee <= 101` pulls `101` inside. The first model keeps `101` as fail so that reversed sign can be caught too. The expected result comes from the requirement, not from the code. If the code says fail and the requirement says pass, the bug is in the code. Do not copy the code's output into the expected result just to go green.

| | Inclusive check | Off-by-one |
| --- | --- | --- |
| What it is | Both ends included, `1` and `100` pass | The high sign is `<`, so `100` is out |
| Syntax | `fee >= 1 && fee <= 100` | `fee >= 1 && fee < 100` |
| When to use | The requirement is inclusive | You are showing the wrong sign |
| Performance or memory | Four values, a short run | Two values, only the broken edge |
| Common pitfall | Running only `40` and calling the range done | Seeing `99` pass and skipping `100` |

When the requirement is inclusive, pick the `<= 100` check, because `100` is legal. Show `< 100` when you are explaining the off-by-one, because that is what fails `100`.

The programs below are lesson models. They are not a test tool. They print pass and fail so the edge is visible. No fee is charged here.

## Example

The first model marks `0`, `1`, `100`, and `101` with the inclusive rule. Guess the four lines.

```java InclusiveFee.java run
public class InclusiveFee {
    public static void main(String[] args) {
        // lesson model: a fee allows 1 to 100 inclusive, so 0 and 101 fail
        int[] fees = {0, 1, 100, 101};
        for (int fee : fees) {
            String mark = (fee >= 1 && fee <= 100) ? "pass" : "fail";
            System.out.println(fee + ":" + mark);
        }
    }
}
```

Does `100` pass or fail? Guess, then read the output.

```output
0:fail
1:pass
100:pass
101:fail
```

`0` fails because it is outside `1`. `1` passes because the low end is included. `100` passes because the high end is included. `101` fails because it is outside `100`. The `<=` sign is what keeps `100` inside. The middle value `40` is not in this print, because it is not the edge.

The second model checks the same range with `fee < 100`. Guess the line for `100`.

```java OffByFee.java run
public class OffByFee {
    public static void main(String[] args) {
        // lesson model: fee < 100 drops the included edge, so 100 fails
        int[] fees = {99, 100};
        for (int fee : fees) {
            String mark = (fee >= 1 && fee < 100) ? "pass" : "fail";
            System.out.println(fee + ":" + mark);
        }
    }
}
```

Does `99` pass, or does `100`? Guess, then read the output.

```output
99:pass
100:fail
```

`99` passes because it is less than `100`. `100` fails because `<` throws it out. The requirement is inclusive, so this fail is a bug. A case that only sends `99` never sees it. The two programs differ only in the high sign.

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
