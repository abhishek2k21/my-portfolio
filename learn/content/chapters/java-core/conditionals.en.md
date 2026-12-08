---
title: Conditionals
slug: conditionals
section: java-core
description: A conditional chooses which lines run. if and else are two paths. switch picks one labelled path.
tags: [if, else, switch]
template: concept
---

## Why it matters

The fest gate has a rule you already wrote in words: under 18 does not vote, 18 and above does. A program that prints the age and then always says "You can vote" is lying. The age is in a variable. You need a way to run one block and skip the other. That choice is a conditional. Without it, every student, every order, and every fee follows the same lines, which is not how the desk works.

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
