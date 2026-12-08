---
title: Conditionals
slug: conditionals
section: java-core
description: A conditional chooses which lines run. if and else are two paths. switch picks one labelled path.
tags: [if, else, switch]
template: concept
---

## Why it matters

An age check written with `>` instead of `>=` turns away someone who is exactly 18, and a `switch` without `break` prints the next status as well. An order-status message in a service does that when fall-through is left in: paid customers also see the cancelled text. Interviewers expect `if` versus `switch`, a condition that is a `boolean` rather than an `int`, and a precise account of fall-through. One symbol changes who gets in.

## Definition

A conditional chooses which statements run, based on a boolean value. `if` runs its block only when the condition is true. `else` runs when that condition is false. `switch` jumps to the case that matches a value, and `break` stops it falling into the next case.

Picture two doors at the gate. The age is the key. One door is "You can vote." The other is "Not yet." You walk through one door. You do not walk through both, and you do not invent a third door in the middle.

Tiny example: `if (age >= 18)` chooses the vote message. The comparison `>=` produces the boolean the `if` needs.

## How it works

### if and else

The condition must be a `boolean`. `age >= 18` is a boolean. `age = 18` is an assignment, not a test, and it is the wrong tool here. Say the test out loud before you write the block, so the door and the room do not get mixed. A reader should see the question first and the work second. Braces mark the block. Use them even for one line so a later line does not silently join the wrong path.

`else if` adds another test when the first was false. Only one of the blocks runs. An `else` at the end catches everything that remained. Order matters. A test for `age >= 13` before `age >= 18` would send an 18-year-old into the first block and never reach the second. Put the narrower test where you mean it, and do not assume the computer reorders your kindness.

### switch

`switch (day)` compares `day` to each `case`. On a match it starts running there. Without `break`, execution falls through into the next case and prints extra lines. That fall-through is real and usually a bug in a menu. Put `break` at the end of each case until the later chapter on switch expressions, which does not fall through. `default` runs when no case matched. It is the "check the board" line, not a decoration.

`switch` on an `int` or a `String` is enough here. Do not use `switch` for ranges such as "age from 18 to 60." That is `if`. Where you'll see this in a real job: an order status code picks a message, and a missing `break` sends "paid" customers the "cancelled" text as well.

### if, else if, and switch

| | if / else if | switch |
| --- | --- | --- |
| What it is | Tests a boolean, then another if the first was false | Jumps to the case that matches one value |
| Syntax | `if (age >= 18) { } else if (age >= 13) { }` | `switch (day) { case 2: ... break; }` |
| When to use | Ranges, and conditions joined with and / or | A day code, a status, one of a few exact values |
| Performance or memory | Tests in order; later tests are skipped | A jump; cheap for a handful of cases |
| Common pitfall | A wide test first, so the narrow one never runs | No `break`, so the next case also runs |

Which one should I pick? Use `if` when the question is a range or a combination. Use `switch` when one value picks a label. Classic `switch` is a jump, not a closed block, which is why fall-through exists. The arrow form, a later chapter, does not fall through.

## Example

The gate reads an age. Guess the output when the typed age is 17.

```java VoteGate.java run stdin:17
import java.util.Scanner;

public class VoteGate {
    public static void main(String[] args) {
        // One test picks exactly one branch
        Scanner scanner = new Scanner(System.in);
        int age = scanner.nextInt();
        if (age >= 18) {
            System.out.println("You can vote");
        } else {
            System.out.println("Not yet");
        }
    }
}
```

**Expected output**

```output
Not yet
```

`nextInt` stores 17. `17 >= 18` is false, so the `if` block is skipped and the `else` block runs. Having both messages in the file does not mean both run. Only the block whose test is true this time runs. Read the number, then the comparison, then the chosen line. Type 18 and the first message appears instead. Both messages are in the file. Only one runs. That is the point.

The mess board uses a day number. Guess the line when `day` is 2.

```java MessMenu.java run
public class MessMenu {
    public static void main(String[] args) {
        // switch picks a block by the day number
        int day = 2;
        switch (day) {
            case 1:
                System.out.println("Monday: rajma");
                break;
            case 2:
                System.out.println("Tuesday: paneer");
                break;
            default:
                System.out.println("Check the board");
                break;
        }
    }
}
```

**Expected output**

```output
Tuesday: paneer
```

`day` matches `case 2`, the paneer line prints, and `break` leaves the switch. Monday's case is still in the file, and this run never reaches it. Monday does not print. Remove the `break` after paneer and the program would also print "Check the board," because fall-through keeps going. The `default` is not a second helping. It is the path for day 3, 9, or anything else you did not name.

### Try it yourself

`age` is 18 and the first test is `if (age > 18)`. What prints if the else says "Not yet"?

:::answer
"Not yet". `>` does not include 18. The legal voting age in this example is `>= 18`. One symbol changes the door. Read the operator before you blame `else`.
:::

74 is at least 40, and not yet 75, so the inner `else` runs. The ternary asks the same pass question in one expression.

```java NestedGate.java run
public class NestedGate {
    public static void main(String[] args) {
        // The inner test runs only when the outer one is true
        int marks = 74;
        if (marks >= 40) {
            if (marks >= 75) {
                System.out.println("pass with merit");
            } else {
                System.out.println("pass");
            }
        } else {
            System.out.println("fail");
        }
        String result = marks >= 40 ? "pass" : "fail";
        System.out.println(result);
    }
}
```

**Expected output**

```output
pass
pass
```

The outer test is the gate. The inner test only runs for someone already inside. The ternary is the short form from the operators chapter, for one value, not for a nest of blocks.

## Common mistakes

- Using `=` inside the condition. You wanted `==` or a comparison such as `>=`.
- Testing a wide range before a narrow one and never reaching the narrow block.
- Forgetting `break` in a `switch` and printing every case after the match.
- Leaving off braces and believing the next line is still inside the `if`. It is not.

## Summary

- **Choice.** A conditional runs one block and skips the others, based on a boolean or a matched case.
- **if.** The parenthesised test must be true for the following block to run.
- **else.** `else` runs when the `if` test was false. `else if` tries another test.
- **switch.** `switch` starts at the matching `case`. `break` stops fall-through.
- **default.** `default` covers the values you did not list. Ranges still belong in `if`.

Next, a block can run many times instead of once. That repeat is a loop. The choice you learned here can sit inside it later.

## Practice

1. Age 20 should vote. The code says `if (age > 20)`. What do you change, and what does 20 do today?

:::answer
Change `>` to `>=` if 20 is old enough. Today 20 fails the test and takes the other branch. 21 would pass. The rest of the program can be fine while the boundary is wrong.
:::

2. `switch` on day 1 prints Monday and also Tuesday. What is missing?

:::answer
The `break` after Monday's print. Without it, execution falls into the Tuesday case and prints that too. Add `break` before `case 2`. `default` is not the cause if day really was 1.
:::

## Interview Q&A

:::qa
What is the difference between if and switch?
---
`if` tests a boolean, so it can express ranges and combined conditions with `&&` and `||`. `switch` matches one value against labelled cases. Use `switch` for a day code or a status. Use `if` for "age at least 18" or "fee paid and photo matched."
:::

:::qa
What is fall-through?
---
In the classic `switch`, after a matching case the JVM keeps going into the next case unless you `break` or `return`. That is fall-through. It can be deliberate and it is usually a bug in a menu. The newer switch expression, a later chapter, does not fall through the same way.
:::

:::qa
Can the condition of an if be an int?
---
No. It must be a `boolean`. `if (age)` does not compile when `age` is an `int`. Write `if (age >= 18)`. Some other languages treat 0 as false. Java does not.
:::

:::qa
Does else if always run after if?
---
No. `else if` runs only when the earlier tests were false and its own test is true. If the first `if` ran, the rest of the chain is skipped. Order the tests so the first true one is the path you want.
:::

:::qa
Where should default sit, and must you have it?
---
`default` is optional. Put it where a reader expects the "none of the above" path, usually last, and `break` it like the others. Without `default`, a value with no case does nothing. For a menu, nothing is often worse than "check the board."
:::
