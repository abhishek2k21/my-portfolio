---
title: "Equivalence Partitioning"
slug: equivalence-partition
section: testing-basics
description: "An equivalence class is a set of inputs the rule treats the same. Pick one representative from the class, not every value."
tags: ["equivalence", "partition", "representative"]
code: none
template: concept
---

## Why it matters

Writing a separate test case for every number in a range wastes time without asking a new question—if a rule sends both `40` and `41` down the exact same branch, the second run just repeats the first check. An equivalence class groups those identical inputs together so you only need one representative, which is what interviewers expect instead of an exhaustive list. On a real team, you pick one valid value and one value for each invalid side so every new test case actually exercises a different behaviour.

## Definition

An equivalence class is a group of inputs that a rule treats the exact same way, and partitioning divides all possible inputs into non-overlapping classes. Instead of testing every member of a class, you pick one representative because every other member follows the same code path.

For example, for an allowed fee from `1` to `100`, that whole range is the valid class (represented by `40`), `0` and below form one invalid class (represented by `-5`), and anything above `100` forms a second invalid class. While Boundary Value Analysis focuses on the edges, Equivalence Partitioning focuses on the class itself.

## How it works

### One treatment, one class

A class exists because a single rule sends all its members down the same execution path. Every integer satisfying `fee >= 1 && fee <= 100` hits the same pass branch, so `40`, `41`, and `70` aren't different questions—running one is enough, and running a second just repeats the same branch. Save your test cases for places where the treatment actually changes: pass and fail are different treatments, so valid and invalid belong in separate classes.

A partition breaks if the same number can land in two classes at once. Here `100` belongs strictly in the valid class because the range is inclusive, `101` belongs in the above class, and `0` belongs in the below class because the range starts at `1`, leaving no gaps or overlaps. Order matters in your validation checks too: checking the out-of-range bounds before the valid branch prevents an off-by-one sign from accidentally dropping an edge into the wrong bucket.

### A representative, not the whole list

A representative is any single member of a class, and it doesn't have to sit on the edge. The previous chapter tested `0`, `1`, `100`, and `101` as boundaries; this chapter looks at the sets behind those edges. Within the valid class `1` to `100`, `40` sits comfortably in the middle and speaks for the entire interior so you never have to run `2` through `99`. Similarly, `-5` represents the below-zero invalid class alongside `0`—where `0` was the edge, `-5` is the class representative.

Notice there are two separate invalid classes because the failure reasons differ: `-5` is too small, whereas `150` is too large. Even if a simple validator prints `fail` for both, lumping them into one "bad" bucket makes failures vague because you can't tell which side broke. Keeping them split now also prepares your suite for specific error messages like "too small" and "too large" without needing to redesign your partitions later.

### When one class splits

Whenever a second rule hides inside an existing class, that class has to split. Suppose fees from `1` to `100` are valid, but any fee above `80` requires an extra confirmation step. Now `1` to `79` and `80` to `100` are treated differently by the system, so they become two separate valid classes with two separate representatives. Always base these splits on actual requirements rather than guesses—if the requirement never mentions an extra confirmation, one valid class is enough.

Boundary values and equivalence classes are not two names for the same thing, and both belong in a solid test suite. A boundary value proves the comparison sign at the edge (`1` and `100`), while a class representative (`40`) covers the middle of the set in a single run. Testing only edges can miss a rule hidden in the middle, and testing only `40` can miss an off-by-one bug at the edge.

| | Boundary value | Equivalence class |
| --- | --- | --- |
| What it is | The edge of a range, where the sign decides | A set of inputs the rule treats the same |
| Syntax | `0`, `1`, `100`, `101` | Representatives `40`, `-5`, `150` |
| When to use | You must prove the comparison sign | You cover one branch with one value |
| Performance or memory | Four edge values | One value per class, not the whole list |
| Common pitfall | Treating the middle as the edge | Putting two reasons in one invalid bucket |

Pick a boundary value when the question is the sign, because the decision sits on the edge. Pick an equivalence class when the treatment is the same, and run one representative from it.

## Example

The first test-case table takes `40` from the valid class (`1` to `100`) and `-5` from the invalid class at or below `0`. Guess both results.

| Case ID | Partition / Class | Representative Input | Expected Result | Reason |
| :--- | :--- | :--- | :--- | :--- |
| EP-01 | Valid (`1` to `100`) | `40` | Pass | Member of the valid class from `1` to `100` |
| EP-02 | Invalid below (`<= 0`) | `-5` | Fail | Member of the invalid class at `0` and below |

`40` passes because it sits in the valid class from `1` to `100`. `-5` fails because it sits in the class at `0` and below. The table does not run `41` or `-4`, because those members belong to the same buckets. `0` is also in the below class, but the representative is `-5`.

The second test-case table takes `150` from the invalid class above `100`.

| Case ID | Partition / Class | Representative Input | Expected Result | Reason |
| :--- | :--- | :--- | :--- | :--- |
| EP-03 | Invalid above (`> 100`) | `150` | Fail | Member of the separate invalid class above `100` |

`150` fails because it is above `100`. The word `Fail` is the same word used for `-5`, but the class is not the same. `-5` is small and `150` is large. Call them one bucket and there is no place left for a later error message that differs. That is why the below class and the above class get separate cases.

Try it yourself. A fee above `80` needs an extra confirm, and the numbers still run from `1` to `100`. Can `40` and `90` stay in one class?

:::answer
They cannot. `40` passes directly. `90` asks for the extra confirm. The treatment differs, so there are two valid classes. There are two representatives too. If the requirement never mentions that confirm, `40` can speak for the whole class from `1` to `100`.
:::

## Common mistakes

- Turning every number in the valid class into its own case.
- Dropping `0` and `150` into one invalid bucket.
- Writing `100` in both the valid class and the above class.
- Assuming a representative must be the edge. `40` can speak for the class from the middle.
- Running only `40` and treating the signs at `1` and `100` as proved.

## Summary

- **Class.** An equivalence class is a set the rule treats the same.
- **One value.** A representative is one member. The whole list does not run.
- **Valid.** From the class `1` to `100`, `40` passes.
- **Two invalid.** `-5` fails below. `150` fails above. They are different classes.
- **The edge is separate.** A boundary value is the edge. This chapter is the class.

The next chapter is Decision Tables. There two yes-or-no facts pick an action, so a case does not stay hidden.

## Practice

1. Fees from `1` to `100` are valid. `40` passes. Why is `41` not a separate case?

:::answer
`41` is in the same valid class. The rule passes both, so a second run asks no new question. One representative is enough. Open a new case when the treatment changes, such as a fail above `100`.
:::

2. Both `-5` and `150` fail. Why are they not one class?

:::answer
Both are outside, but the reason differs. `-5` is below the range. `150` is above the range. One bucket does not say which side broke. A separate class leaves room if a later message differs.
:::

## Interview Q&A

:::qa
What is an equivalence class?
---
An equivalence class is a set of inputs the rule treats the same. You pick one representative, not every member. Fees from `1` to `100` are one valid class, and `40` is its representative. `40` and `41` are not different questions, because both take the same pass branch.
:::

:::qa
What is the difference between a boundary value and an equivalence class?
---
A boundary value is the edge of the range, where the sign decides, such as `1` and `100`. An equivalence class is the set the rule treats the same. `40` is one member of that set, not the edge. The edge catches the sign. The representative catches the rest of the set in one run.
:::

:::qa
Why keep two invalid classes when both fail?
---
The word fail can be the same while the reason differs. `-5` is too small. `150` is too big. One bucket does not say which side broke. Keep separate classes so a later different message does not need a new split.
:::

:::qa
When does one class become two?
---
When the rule stops treating the members the same. If a fee above `80` needs an extra confirm, `40` and `90` are different classes. If the requirement never writes that confirm, one valid class is enough. The split comes from written behaviour, not from a guess.
:::
