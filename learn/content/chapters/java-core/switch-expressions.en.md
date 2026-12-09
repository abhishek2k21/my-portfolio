---
title: Switch expressions
slug: switch-expressions
section: java-core
description: An arrow switch returns one value and does not fall through. yield supplies a value from a block. An enum switch can name every constant.
tags: [switch, yield, enum]
template: concept
---

## Why it matters

A classic `switch` falls through until `break`, and a missing `break` prints the wrong grade. The arrow form picks one arm and stops. The whole switch can be a value you assign. Interviewers want `->` versus `:`, `yield`, and an enum switch that lists every constant. Where you'll see this in a real job: marks 86 become the grade B, and Tuesday's meal is dal, with no second arm running by accident.

## Definition

A switch expression produces a value. Each arm uses `->` and does not fall through. A single expression is the value of the arm. A block uses `yield` to supply the value. The switch must cover every possibility the compiler can see, with arms or with `default`.

Think of a stamp that hits one box on a form. The classic switch is a finger that keeps moving down the page until someone says stop. The arrow form hits one box and lifts. You get one grade, not a trail of grades.

Tiny example: `marks` is 86, `marks / 10` is 8, and `case 8 -> "B"` prints B.

## How it works

### One arm, one value

`int marks = 86` and `marks / 10` is 8, using integer division. The switch assigns a `String`:

`case 10, 9 -> "A"` covers 100 and the 90s. `case 8 -> "B"` covers 80 through 89. `default` is everything else, and its block `yield`s `"C"`. 86 selects B. The print is B. No arm below B runs. There is no `break`, because `->` does not fall through.

The classic form with `case 8:` and a missing `break` would keep going into the next case. That form still exists. If you write colons, you still need `break` or you will print more than you meant. This chapter's programs use arrows only. Do not mix `:` and `->` in one switch.

`yield` is how a block gives the value back. A one-line arm does not need it: `"B"` is already the value. A block that computes a grade needs `yield`, or the switch has no value to assign. `return` inside the arm would leave the method, which is a different control flow. The sample's default yields C and is not selected.

The switch expression must be exhaustive for the type. An `int` has too many values to list, so `default` is required. An enum has a fixed set. If you list every constant, `default` is optional. Add a constant later and the switch that listed the old set stops compiling, which is the point. The enums chapter's `Day` with `MON` and `TUE` can switch to a meal: Monday rice, Tuesday dal. The print for `Day.TUE` is dal. No default, because both constants are named.

### What this chapter does not do yet

A switch on a sealed type that names `case Student student` is pattern matching. That form is the sealed chapter, because it needs the permitted types. This chapter switches on an `int` and on an enum constant. The variable after `->` is the result, not a pattern variable.

A switch expression is an expression. It can be the right-hand side of an assignment, as both samples do. A switch statement that only prints is still legal and still should use arrows if you want no fall-through. The samples assign, then print once, so the output is one line each.

Multiple labels share an arm with a comma: `case 10, 9 -> "A"`. That is one arm, not two. It does not fall from 10 into 9. They are the same result.

| | arrow switch | classic switch | yield |
| --- | --- | --- | --- |
| What it is | One arm, a value | Colon labels, fall-through | The value from a block arm |
| Syntax | `case 8 -> "B"` | `case 8:` and `break` | `default -> { yield "C"; }` |
| When to use | A grade, a meal | Old code you are reading | An arm that needs statements |
| Performance or memory | One result | Easy to run two arms | Same result, more room in the arm |
| Common pitfall | Mixing colons into an arrow switch | A missing break | return where you meant yield |

Which one should you pick? New code uses `->`. A block arm uses `yield`. An enum lists every constant. An `int` keeps `default`. Leave the colon form for code that already has it, and do not delete its `break` until you convert the arm.

Integer division matters. 86 / 10 is 8, not 8.6. The case is the digit, not the raw marks. 90 would be case 9 and would print A. The sample's marks are 86, so the line is B.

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

86 divided by 10 is 8, so the arm is B. The A arm and the default do not run. Tuesday selects dal. Monday would select rice. The enum switch has no default because `MON` and `TUE` are both listed. A colon switch with no `break` is a different program and is not what these files run.

Try it yourself. `marks` is 86. What does `marks / 10` select, and what is printed?

:::answer
8, and the print is B. Integer division drops the remainder. case 8 -> "B" is the only arm that runs. There is no fall-through into default. 90 would be case 9 and would print A. The sample does not use 90.
:::

## Common mistakes

- A missing `break` in a colon switch, and a second arm running.
- Mixing `:` and `->` in one switch.
- `return` inside an arm when you needed `yield`.
- An `int` switch with no `default`.
- Assuming 86 / 10 is 9 because 86 feels close to 90.
- A pattern `case Student student` in this chapter. That waits for sealed types.

## Summary

- **Arrow.** `case 8 -> "B"` is the only arm for 86. The print is B.
- **No fall-through.** The A arm and the default do not run.
- **yield.** A block arm returns its value with `yield`, not with a missing break.
- **Enum.** Monday is rice and Tuesday is dal. Both constants are named.
- **Colon.** The old form still needs `break`. These programs do not use it.

Next, a text block holds a query on more than one line, and the incidental indent is removed.

## Practice

1. `marks` is 86 and the switch is on `marks / 10` with `case 8 -> "B"`. What is printed, and does default run?

:::answer
B. 86 / 10 is 8 in integer division, so case 8 runs. The arrow form does not fall through, so default does not run and C is not printed. case 10, 9 is a different arm for the 90s and for 100. A colon form without break could have continued. This one cannot.
:::

2. `Day.TUE` switches to rice for `MON` and dal for `TUE`, with no default. What is printed, and why is default optional?

:::answer
dal. An enum has a fixed set of constants. Naming MON and TUE covers every value of this Day, so the compiler accepts the switch without default. Adding a new constant later makes this switch fail to compile until you name the new arm. That is safer than a default that hides the new day.
:::

## Interview Q&A

:::qa
Why does the arrow form not need break?
---
Each -> arm is one result and then the switch is finished. case 8 -> "B" assigns B and does not enter default. The colon form falls through until break, so a missing break prints extra lines or assigns twice. Both forms still exist. New code in this chapter uses arrows. If you keep colons, keep the break. Do not mix the two styles in one switch.
:::

:::qa
What is yield for?
---
A single expression arm is the value by itself, so "B" needs no yield. A block arm has statements and must say which value comes out. yield "C" is that value. return would exit the method instead of finishing the switch. The sample's default uses yield and is not selected for 86. The selected arm is the one-line B, and the print is B.
:::

:::qa
When can you omit default?
---
When the selector's type has a set of values you listed completely. An enum Day with MON and TUE is covered by those two arms, so DaySwitch has no default and Tuesday prints dal. An int is not a closed set, so GradeSwitch needs default. If you add a constant to the enum, the switch that used to be complete stops compiling until you add an arm. That failure is the feature.
:::

:::qa
Why is 86 a B and not an A?
---
The switch is on marks / 10, and integer division of 86 by 10 is 8. case 8 maps to B. case 9 and case 10 map to A, which would be marks from 90 up. The remainder is discarded before the switch. Writing case 86 -> "B" would also print B, and it would not group a whole band. The sample groups by tens and prints B for 86.
:::

:::qa
What does this chapter leave for later?
---
A switch that matches a type, such as case Student student -> student.name(), needs a sealed type so the compiler knows the permitted set. That is the sealed chapter. This chapter switches on an int and on an enum constant. The result is a String you print. Pattern variables are not in these programs. Arrow and yield are the tools you take forward.
:::
