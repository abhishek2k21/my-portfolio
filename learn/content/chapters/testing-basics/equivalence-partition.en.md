---
title: "Equivalence Partitioning"
slug: equivalence-partition
section: testing-basics
description: "An equivalence class is a set of inputs the rule treats the same. Pick one representative from the class, not every value."
tags: ["equivalence", "partition", "representative"]
code: java
template: concept
---

## Why it matters

A separate case for every number in a range spends time and asks no new question. If the rule sends `40` and `41` down one branch, the second run repeats the first fact. The class is that set. An interviewer asks for a representative, not the whole list. Where you'll see this in a real job: you write one valid value and one value for each invalid side, so a new case catches a new behaviour.

## Definition

An equivalence class is a set of inputs that the rule treats the same. The English term is equivalence class. A partition keeps the inputs in groups that do not overlap. You do not run every member of the class. You pick one representative, because the other members take that same branch.

Tiny example: fees from `1` to `100` are the valid class. The representative `40` passes. `0` and below are an invalid class. The representative `-5` fails. Above `100` is a second invalid class. Boundary values were the edges. This chapter is the class.

## How it works

### One treatment, one class

A class exists because one comparison chooses one path. Every integer inside `fee >= 1 && fee <= 100` takes the same pass branch. `40`, `41`, and `70` are not different questions. One of them is enough. A second run walks that branch again. Spend cases where the treatment changes. When the treatment changes, the class changes. Pass and fail are different treatments, so valid and invalid are different classes.

A partition breaks when one number appears in two classes. `100` is valid, not in the above class, because the range is inclusive. `101` is in the above class. `0` is in the below class, because the range starts at `1`. No number is left hanging between groups. Order matters too. Write the outside checks first and the valid check last. The reverse order can drop an edge into two buckets when the sign is wrong.

### A representative, not the whole list

A representative is one member of the class. It does not have to be the edge. The previous chapter looked at `0`, `1`, `100`, and `101` as edges. This chapter looks at the set behind those edges. The valid class is `1` to `100`. `40` sits in the middle, not on the edge. It speaks for the whole inside set. You do not run the list from `2` through `99`. `-5` is a member of the below class. `0` is in that same class, because the rule fails both. `0` was the edge. `-5` is the representative of the class. One pick, not the whole list below.

There are two invalid classes because the reason differs. `-5` is too small. `150` is too big. This small model prints `fail` for both, because both are outside the range. They are still not one class. One "bad" bucket makes the fail vague. You cannot say whether the small side broke or the large side. A later message can say "too small" and "too big". Keep the split now and that new message does not ask for a new partition. Same word `fail`, different class.

### When one class splits

A second rule hiding inside a class has to split it. Suppose `1` to `100` is valid, but a fee above `80` needs an extra confirm. Then `1` to `79` and `80` to `100` are different classes, because the system does not treat them the same. The representatives differ too. The split comes from the requirement, not from a guess. If the extra confirm is not written, one valid class is enough. Add rows when the behaviour changes. That is the heart of a class.

A boundary and a class are not two names for one thing. A boundary is the number where the sign decides, such as `1` and `100`. A class is the set the rule treats the same, such as the inside of `1` to `100`, with `40` as one member. Both checks can stay. The edge catches the sign. The representative catches the rest of the set in one run. Leave only the edge and a second rule in the middle can go unseen. Leave only `40` and an off-by-one can hide. This chapter's model shows the class, not the edge.

| | Boundary value | Equivalence class |
| --- | --- | --- |
| What it is | The edge of a range, where the sign decides | A set of inputs the rule treats the same |
| Syntax | `0`, `1`, `100`, `101` | Representatives `40`, `-5`, `150` |
| When to use | You must prove the comparison sign | You cover one branch with one value |
| Performance or memory | Four edge values | One value per class, not the whole list |
| Common pitfall | Treating the middle as the edge | Putting two reasons in one invalid bucket |

Pick a boundary value when the question is the sign, because the decision sits on the edge. Pick an equivalence class when the treatment is the same, and run one representative from it.

The programs below are lesson models. They are not a test tool. They print pass or fail for one representative. The whole class is not looped here.

## Example

The first model takes `40` from the valid class and `-5` from the class at or below `0`. Guess both lines.

```java ValidClass.java run
public class ValidClass {
    static String mark(int fee) {
        if (fee >= 1 && fee <= 100) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // lesson model: one value from the valid class, one from the class at 0 and below
        System.out.println("valid:40:" + mark(40));
        System.out.println("invalid:-5:" + mark(-5));
    }
}
```

Does `40` pass, or does `-5`? Guess, then read the output.

```output
valid:40:pass
invalid:-5:fail
```

`40` passes because it sits in the valid class from `1` to `100`. `-5` fails because it sits in the class at `0` and below. The model does not run `41` or `-4`. Those members take this same branch. `0` is also in the below class, but the representative is `-5`.

The second model takes `150` from the invalid class above `100`. Guess the line.

```java AboveClass.java run
public class AboveClass {
    static String mark(int fee) {
        if (fee >= 1 && fee <= 100) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // lesson model: a second invalid class, above 100, uses representative 150
        System.out.println("invalid:150:" + mark(150));
    }
}
```

Does `150` pass or fail? Guess, then read the output.

```output
invalid:150:fail
```

`150` fails because it is above `100`. The word `fail` is the same word used for `-5`. The class is not the same. `-5` is small and `150` is large. Call them one bucket and there is no place left for a later message that differs. This model shows only the above class. The below class is in the first program.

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
