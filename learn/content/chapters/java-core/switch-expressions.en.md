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

A grade from marks, then a meal from a day. Guess the lines.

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

86 divided by 10 is 8. The arm is B. The A arm does not run. The default does not run. Tuesday chooses dal. Monday chooses rice. The enum switch has no default because `MON` and `TUE` are both written. A colon switch with no `break` is a different program. These files do not run it.

Try it yourself. `marks` is 86. What does `marks / 10` choose? What is printed?

:::answer
8, and the print is B. Integer division drops the remainder. case 8 -> "B" is the only arm that runs. There is no fall into default. 90 would be case 9 and would print A. The sample does not use 90.
:::

## Common mistakes

- A missing `break` in a colon switch, so a second arm runs.
- Mixing `:` and `->` in one switch.
- `return` inside an arm when you needed `yield`.
- An `int` switch with no `default`.
- Believing 86 / 10 is 9 because 86 looks close to 90.
- A pattern `case Student student` in this chapter. That waits for sealed types.

## Summary

- **Arrow.** `case 8 -> "B"` is the only arm for 86. The print is B.
- **Stop.** The arrow form stops after one case. The A arm and the default do not run.
- **yield.** A block arm gives its value with `yield`, not with a missing break.
- **Enum.** Monday is rice and Tuesday is dal. Both constants are named.
- **Colon.** The classic form still demands `break`. These programs do not use it.

Next, a text block holds a query on more than one line. The indent shared by every line is removed. A runtime value is still joined from outside.

## Practice

1. `marks` is 86 and the switch is on `marks / 10` with `case 8 -> "B"`. What is printed? Does default run?

:::answer
B. In integer division 86 / 10 is 8, so case 8 runs. The arrow form does not fall into the next case, so default does not run and C is not printed. case 10, 9 is a separate arm for the 90s and for 100. A colon form without break could have fallen onward. This one cannot.
:::

2. `Day.TUE` switches to rice on `MON` and dal on `TUE`, with no default. What is printed? Why is default optional?

:::answer
dal. An enum has a fixed set of constants. MON and TUE cover every value of this Day, so the compiler accepts the switch without default. Adding a constant later makes this switch fail to compile until you write a new arm. That is safer than a default that would hide the new day.
:::

## Interview Q&A

:::qa
Why does the arrow form not need break?
---
Each -> arm is one result. Then the switch is finished. case 8 -> "B" assigns B and does not enter default. The classic colon form can fall into the next case until break. A missing break prints extra lines, or assigns twice. Both forms still exist. New code in this chapter uses arrows. If you keep the colon, keep the break. Do not mix the two styles in one switch.
:::

:::qa
What is yield for?
---
An arm that is one expression is already a value. "B" does not need yield. A block arm has statements. It must say which value comes out. yield "C" is that value. return leaves the method. It does not finish the switch by handing it a value. The sample's default uses yield. It is not selected for 86. The chosen arm is the one-line B. The print is B.
:::

:::qa
When can you skip default?
---
When you have named every value of the selector's type. An enum Day with MON and TUE is covered by those two arms. DaySwitch has no default, and Tuesday prints dal. An int is not a closed set, so GradeSwitch needs default. Add a constant to the enum and a switch that used to be complete stops compiling until you add an arm. That failure is the feature.
:::

:::qa
Why is 86 a B and not an A?
---
The switch is on marks / 10. Integer division of 86 by 10 is 8. case 8 matches B. case 9 and case 10 match A, which would be marks of 90 and above. The remainder is dropped before the switch. case 86 -> "B" would also print B, but it would not group the whole band. The sample groups by tens and prints B for 86.
:::

:::qa
What does this chapter leave for later?
---
A switch that matches a type, such as case Student student -> student.name(), needs a sealed type so the compiler knows the permitted set. That is the sealed chapter. This chapter switches on an int and on an enum constant. The result is a String you print. There are no pattern variables in these programs. The arrow and yield are the tools you carry forward.
:::
