---
title: Switch expressions
slug: switch-expressions
section: java-core
description: An arrow switch returns one value and stops after one case. The classic form can fall into the next case. yield supplies a value from a block.
tags: [switch, yield, enum]
template: concept
---

## Why it matters

In a classic `switch`, execution keeps falling through into the next case until it hits a `break`, so a single missing `break` can print the wrong grade. The arrow form picks one arm, runs it, and stops immediately—and the whole `switch` expression can return a value you assign to a variable. Interviewers commonly ask about `->` versus `:`, when `yield` is needed, and how an `enum` switch can omit `default` by naming every constant. Where you'll see this in a real job: mapping marks `86` to grade `"B"` or `Day.TUE` to `"dal"` without any risk of a second arm running by mistake.

## Definition

A switch expression evaluates to a value. Unlike the classic colon form (`case 8:`) that can fall through to the next case, the arrow form (`case 8 ->`) stops after running one case, and a block arm returns its value with `yield`. The compiler requires the switch to cover every possible value using its arms or a `default` branch.

Tiny example: when `marks` is `86`, `marks / 10` is `8`, so `case 8 -> "B"` returns `"B"`.

## How it works

### One arm, one value

With `int marks = 86`, integer division `marks / 10` produces `8`, and the switch expression assigns a `String` result. `case 10, 9 -> "A"` covers `90` through `100`, `case 8 -> "B"` covers `80` through `89`, and `default` uses `yield "C"` for anything else. For `86`, it picks `"B"` and stops—no `break` is needed because `->` never falls through.

The classic `case 8:` syntax still exists, but if you forget `break` it falls right into the next case. Never mix `:` and `->` inside the same `switch`.

When an arm is a multi-line block `{ ... }` instead of a single expression, use `yield` to return that arm's value. Do not use `return` inside a switch expression arm, because `return` exits the entire enclosing method rather than yielding a value for the `switch`.

A switch expression must be exhaustive. Because an `int` has too many values to list, `GradeSwitch` needs a `default` branch. An `enum`, on the other hand, has a fixed set of constants—if you list every constant (`MON` and `TUE`), `default` is optional, and adding a new enum constant later will trigger a helpful compile error until you update the switch.

### What this chapter does not do yet

Switching on a sealed type with `case Student student` is pattern matching, which is covered in the sealed-classes chapter. Here, we switch only on `int` and `enum` constants, where the value after `->` is the result.

Because a switch expression produces a value, it can sit on the right-hand side of an assignment, as both examples show. You can also combine multiple labels in one arm with a comma, like `case 10, 9 -> "A"`, without falling through from `10` to `9`.

| | arrow switch | classic switch | yield |
| --- | --- | --- | --- |
| What it is | One arm, a value | Colon labels, fall-through | The value from a block arm |
| Syntax | `case 8 -> "B"` | `case 8:` and `break` | `default -> { yield "C"; }` |
| When to use | A grade, a meal | Old code you are reading | An arm that needs statements |
| Performance or memory | One result | Easy to run two arms | Same result, more room in the arm |
| Common pitfall | Mixing colons into an arrow switch | A missing break | return where you meant yield |

Which one should you pick? New code uses `->`. A block arm uses `yield`. An enum names every constant. An `int` keeps `default`. Leave the colon form for code that already has it. Do not remove its `break` before you convert the arm.

Integer division matters. 86 / 10 is 8. It is not 8.6. The case is the digit. It is not the raw marks. 90 would be case 9 and would print A. The sample marks are 86. The line is B.

## Example

Here are two switch expressions: one maps `marks` to a letter grade, and the other maps a `Day` enum to a meal. Guess the output lines.

```java GradeSwitch.java run
public class GradeSwitch {
    public static void main(String[] args) {
        // the arrow form returns one value
        int marks = 86;
        String grade = switch (marks / 10) {
            case 10, 9 -> "A";
            case 8 -> "B";
            default -> {
                yield "C";
            }
        };
        System.out.println(grade);
    }
}
```

**Expected output**

```output
B
```

```java DaySwitch.java run
public class DaySwitch {
    public static void main(String[] args) {
        // every constant is named, so there is no default
        Day day = Day.TUE;
        String meal = switch (day) {
            case MON -> "rice";
            case TUE -> "dal";
        };
        System.out.println(meal);
    }
}

enum Day { MON, TUE }
```

**Expected output**

```output
dal
```

In `GradeSwitch`, `86 / 10` evaluates to `8` using integer division, so `case 8 -> "B"` runs and neither the `"A"` arm nor `default` executes. In `DaySwitch`, `Day.TUE` matches `case TUE -> "dal"`, and no `default` branch is needed because both constants (`MON` and `TUE`) are explicitly listed.

Try it yourself: `marks` is `86`. What does `marks / 10` select, and what is printed?

:::answer
It selects `8` (because integer division drops the remainder) and prints `B`. Only `case 8 -> "B"` runs, with no fall-through into `default`. (`90` would select `case 9` and print `A`.)
:::

## Common mistakes

- Forgetting `break` in a classic colon switch, causing execution to fall through into the next case.
- Mixing `:` and `->` syntax inside the same `switch`.
- Using `return` inside a switch expression block arm when you meant `yield` (`return` exits the enclosing method).
- Writing an `int` switch expression without a `default` branch.
- Assuming `86 / 10` rounds up to `9` instead of truncating to `8` in integer division.
- Trying to write a type pattern like `case Student student` on an unsealed type (pattern switches over sealed types are covered in the next chapter).

## Summary

- **Arrow syntax:** `case 8 -> "B"` matches `86 / 10` and prints `B` without needing `break`.
- **No fall-through:** Each arrow arm evaluates one result and exits the `switch` immediately.
- **Block arms:** Use `yield` inside a `{ ... }` arm to return a value from multi-statement logic.
- **Exhaustive enums:** Listing every enum constant (`MON` and `TUE`) makes `default` unnecessary.
- **Classic colon form:** Still requires explicit `break` statements to avoid fall-through.

Next, text blocks let you write multi-line strings cleanly in source code while automatically stripping shared incidental indentation.

## Practice

1. `marks` is `86` and the switch tests `marks / 10` with `case 8 -> "B"`. What is printed, and does `default` run?

:::answer
`B`. Integer division gives `86 / 10 = 8`, so `case 8 -> "B"` runs and stops immediately—`default` does not run and `C` is not printed. (Unlike a classic colon switch missing `break`, an arrow switch never falls through.)
:::

2. `Day.TUE` switches to `"rice"` on `MON` and `"dal"` on `TUE`, with no `default` branch. What is printed, and why is `default` optional?

:::answer
`dal`. Because `Day` is an `enum` with a fixed set of constants and both `MON` and `TUE` are handled, the compiler verifies that the switch is exhaustive without `default`. Adding a new constant later will trigger a compile error until you add an arm for it.
:::

## Interview Q&A

:::qa
Why does the arrow form not need break?
---
Each `->` arm produces one result and immediately finishes the `switch`, so `case 8 -> "B"` assigns `"B"` without entering `default`. The classic colon form (`case 8:`) falls through into subsequent cases until it hits a `break`, making a missing `break` an easy source of bugs. Always use `->` in new code, and never mix `:` and `->` in the same `switch`.
:::

:::qa
What is yield used for?
---
When a switch expression arm is a single expression like `"B"`, no keyword is needed. When an arm needs multiple statements inside a `{ ... }` block, `yield` specifies the value that arm returns to the `switch` (as in `default -> { yield "C"; }`). Never use `return` there, because `return` exits the entire enclosing method rather than yielding a switch result.
:::

:::qa
When can you omit default in a switch expression?
---
Whenever the switch covers every possible value of the selector type. In `DaySwitch`, `Day` has only `MON` and `TUE`, so naming both satisfies exhaustiveness without `default`—and if you later add `WED`, the compiler flags the switch until you handle it. An `int` cannot be exhaustively listed, so `GradeSwitch` requires `default`.
:::

:::qa
Why does 86 produce grade B instead of A?
---
Because the selector is `marks / 10`. Integer division truncates `86 / 10` to `8`, matching `case 8 -> "B"`. Only `90` and above (`marks / 10` equal to `9` or `10`) match `case 10, 9 -> "A"`.
:::

:::qa
What kind of switch is left for the sealed-classes chapter?
---
Pattern-matching switches on types—such as `case Student student -> student.name()`—which rely on `sealed` interfaces so the compiler knows every permitted subtype. This chapter focuses on constant `int` and `enum` switch expressions using `->` and `yield`.
:::
