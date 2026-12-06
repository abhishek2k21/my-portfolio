---
title: "Boundary Value Analysis"
slug: boundary-values
section: testing-basics
description: "A boundary is the edge of an allowed range. A small program prints the included and excluded values."
tags: [boundary, bva, off-by-one]
---

## Introduction

A boundary is the edge of an allowed range. It is the last value that still belongs inside the rule and the first value that falls outside. Boundary value analysis checks those edges on purpose, because a comparison sign often goes wrong there. A greater-than where the rule meant greater-than-or-equal rejects the minimum value. The lesson range is 1 to 100. It is a classroom assumption, not a Paytm transfer limit. The included edges are 1 and 100. The excluded neighbours are 0 and 101. Write a middle value such as 50 after the edges already pass.

You will hear two styles. Two-point writes only the minimum and the maximum. Three-point writes minimum minus one, the minimum, minimum plus one, and the same trio at the maximum. The program in this chapter prints the three-point list, because an excluded value is how you prove the sign. The Java is real logic. There is no testing jar and no network call. The output is deterministic, the same lines on every run. You match your run to the expected output. A fresher SDET should be able to write this list on a whiteboard in an interview, with no tool open.

## 1. Six points

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Six points
subtitle: Like Paytm showing the edge of a range
nodes: Min | Just in | Max | Out
captions: edge | next | edge | neighbour
pill: ok | focus
step: 1. Min | The minimum is included when the range is closed. | focus: 0
step: 2. Just in | Minimum plus one is an inside sample. | focus: 1
step: 3. Max | The maximum is included in this lesson too. | focus: 2
step: 4. Out | Minimum minus one and maximum plus one are excluded. | focus: 3
:::

### 1.1 Inside and outside

:::steps
title: Inside and outside
subtitle: Like Paytm and Inside and outside
nodes: Min | Just in | Max | Out
captions: edge | next | edge | neighbour
pill: ok | focus
step: 1. Min | The minimum is included when the range is closed. | focus: 0
step: 2. Just in | Minimum plus one is an inside sample. | focus: 1
step: 3. Max | The maximum is included in this lesson too. | focus: 2
step: 4. Out | Minimum minus one and maximum plus one are excluded. | focus: 3
:::

A closed range includes both ends. The lesson amount allows 1 through 100, so 1 and 100 are included. 0 is excluded because it is one below the minimum. 101 is excluded because it is one above the maximum. 2 and 99 sit inside, and they are not the edge itself. You still write them so the off-by-one is not only at the end. A single check at 50 can pass even when the sign is wrong. The bug appears when a user sends exactly 1 or exactly 100. That is why the boundary list comes before the happy path in the middle.

An open range is different. If the rule says the amount must be less than 100, then 100 is excluded and 99 is included. Read the requirement words: between, up to, less than, at least. Each word maps to a different sign. Keep the lesson closed until the requirement says it is open. A payment app like Paytm has real limits, and you do not guess them here. You call 1 and 100 classroom numbers. Tell the interviewer the same thing so nobody hears a claim about a live limit. Then write the six values and mark each one included or excluded.

### 1.2 A bug in the sign

:::steps
title: A bug in the sign
subtitle: Like Paytm and A bug in the sign
nodes: Want | Code | Miss | Case
captions: rule | sign | min | list
pill: ok | focus
step: 1. Want | The rule says the value runs from min to max. | focus: 0
step: 2. Code | Code sometimes writes only greater-than. | focus: 1
step: 3. Miss | The minimum value gets rejected. | focus: 2
step: 4. Case | The included minimum case catches that bug. | focus: 3
:::

The most common boundary bug is an off-by-one. A developer writes value greater than min when the rule was value greater than or equal to min. The minimum input returns an error and minimum plus one passes. If your cases hold only minimum plus one, the bug escapes. That is why the included minimum is its own case. At the maximum the mirror happens: value less than max throws the maximum out when the rule wanted it inside. The excluded neighbour proves you closed the range on both sides. Picture three messages: too small, ok, and too big. Each boundary value maps to one of those messages.

Put both the value and the expected message in the case title. 'amount 0 shows too small' and 'amount 1 shows ok' are different cases. Keep only the number in the data column so that if the range later becomes 1 to 200 you can recompute the six values. Remember the formula: min minus 1, min, min plus 1, max minus 1, max, max plus 1. A range whose minimum is greater than its maximum is a separate negative case, not this list. If the field is not an integer, write the type case first, then the boundary. The text abc is not a boundary amount. It belongs to an invalid class, which is the next chapter. Stay on the numeric edge here.

## 2. A program that prints the list

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: A program that prints the list
subtitle: Like Paytm showing printing included and excluded
nodes: Below | Min | Max | Above
captions: 0 | 1 | 100 | 101
pill: ok | focus
step: 1. Below | 0 prints as excluded. | focus: 0
step: 2. Min | 1 and 2 print as included. | focus: 1
step: 3. Max | 99 and 100 print as included. | focus: 2
step: 4. Above | 101 prints as excluded. | focus: 3
:::

### 2.1 Amount 1 to 100

:::steps
title: Amount 1 to 100
subtitle: Like Paytm and Amount 1 to 100
nodes: Below | Min | Max | Above
captions: 0 | 1 | 100 | 101
pill: ok | focus
step: 1. Below | 0 prints as excluded. | focus: 0
step: 2. Min | 1 and 2 print as included. | focus: 1
step: 3. Max | 99 and 100 print as included. | focus: 2
step: 4. Above | 101 prints as excluded. | focus: 3
:::

The first program, BoundaryCheck, keeps a method named mark. If the value sits between min and max with both ends included, mark returns included. Otherwise it returns excluded. Main builds six samples: min minus 1, min, min plus 1, max minus 1, max, and max plus 1. A loop prints them in a fixed order. There is no Scanner, no random source, and no socket. The output stays the same on every run. You can compile with javac, run java BoundaryCheck, and match the lines below. This is not a concept model. It is the same comparison you write in the case.

When you read the output, look at the number and the word. 0 excluded is correct. 1 included is correct. If the code someday uses only greater-than, 1 prints as excluded and the expected output fails. That failure is the point of the check. The comment names the lesson range so a reader does not treat it as a live Paytm limit. You may change the range in your own assignment, and then the expected output changes too. The sample on this page stays locked to 1 and 100 so the page can check the lines. Do that experiment in a separate file. Leave this sample able to match.

This program prints included and excluded values for a lesson range. It needs no test library, and it does not open a network connection.

```java BoundaryCheck.java run
public class BoundaryCheck {
    static String mark(int value, int min, int max) {
        if (value >= min && value <= max) {
            return "included";
        }
        return "excluded";
    }

    public static void main(String[] args) {
        // Inclusive lesson range. The neighbours just outside are excluded.
        int min = 1;
        int max = 100;
        int[] samples = {min - 1, min, min + 1, max - 1, max, max + 1};
        for (int value : samples) {
            System.out.println(value + " " + mark(value, min, max));
        }
    }
}
```

**Expected output**

```output
0 excluded
1 included
2 included
99 included
100 included
101 excluded
```

### 2.2 Password length

:::steps
title: Password length
subtitle: Like Paytm and Password length
nodes: Short | Min | Max | Long
captions: 7 | 8 | 16 | 17
pill: ok | focus
step: 1. Short | 7 is excluded. | focus: 0
step: 2. Min | 8 and 9 are included. | focus: 1
step: 3. Max | 15 and 16 are included. | focus: 2
step: 4. Long | 17 is excluded. | focus: 3
:::

The second program puts the same idea on a length. The lesson rule says a password length runs from 8 to 16 with both ends included. 7 is too short and 17 is too long. 9 and 15 show that one step inside the edge is still included. The program does not inspect characters, only the length. A special-character rule is a different case. Keep it out of this boundary list. This is not a real password policy from an app like Paytm. Read 8 and 16 as classroom numbers. The output uses the words included and excluded again so you can compare both programs at a glance.

The two programs stay separate so you do not bind the formula to a single example. Amount and length both need a minimum, a maximum, and the neighbours. If an interviewer changes the range, apply the formula again instead of reciting the old list. If they ask whether two-point is enough, say that three-point shows the excluded neighbour and two-point shows only the ends. Both styles are valid. This page uses three-point because the excluded value should print. Build a small table yourself: value, included or excluded, and the message. Each program line is one row of that table.

The second program checks a lesson password length. Lengths 8 through 16 are included. Lengths 7 and 17 are excluded. This is a classroom rule.

```java PasswordLength.java run
public class PasswordLength {
    static String mark(int length) {
        if (length >= 8 && length <= 16) {
            return "included";
        }
        return "excluded";
    }

    public static void main(String[] args) {
        // Lesson bounds for a password length, printed in a fixed order.
        int[] lengths = {7, 8, 9, 15, 16, 17};
        for (int length : lengths) {
            System.out.println(length + " " + mark(length));
        }
    }
}
```

**Expected output**

```output
7 excluded
8 included
9 included
15 included
16 included
17 excluded
```

## 3. How you write the case

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: How you write the case
subtitle: Like Paytm showing one value one row
nodes: Value | Expect | Message | Split
captions: number | word | text | row
pill: ok | focus
step: 1. Value | Each row holds one number. | focus: 0
step: 2. Expect | Included or excluded sits on that same row. | focus: 1
step: 3. Message | The text the user sees is its own column. | focus: 2
step: 4. Split | Keep 0 and 1 out of one case. | focus: 3
:::

### 3.1 One value, one row

:::steps
title: One value, one row
subtitle: Like Paytm and One value, one row
nodes: Value | Expect | Message | Split
captions: number | word | text | row
pill: ok | focus
step: 1. Value | Each row holds one number. | focus: 0
step: 2. Expect | Included or excluded sits on that same row. | focus: 1
step: 3. Message | The text the user sees is its own column. | focus: 2
step: 4. Split | Keep 0 and 1 out of one case. | focus: 3
:::

A boundary case is weak when one step says try 0, 1, and 100. A fail will not say which number broke. Each number needs its own row and its own expected message. 0 expects too small. 1 expects ok. 100 expects ok. 101 expects too big. In preconditions, write that the demo account is signed in and the field starts empty. The steps only fill the amount and press submit. The expected result is the exact message. If the requirement has no message yet, open an analysis question and skip the assumed pass. That is the same STLC habit from the first chapter.

When two fields both sit on a boundary, the combinations grow. Six values for amount and six for note length would be 36 rows. You do not run every combination. You lock one field at a valid middle value and walk the boundary of the other field, then swap. People sometimes call this a boundary combination. In the lesson, master one field first. Keep password length and amount out of the same case. A form like Paytm can hold many fields. In the classroom you start with one field so the expected result stays in one column. When that field is clear, build the list for the next field.

### 3.2 What is not a boundary

:::steps
title: What is not a boundary
subtitle: Like Paytm and What is not a boundary
nodes: Type | Empty | Middle | Class
captions: abc | blank | 50 | set
pill: ok | focus
step: 1. Type | abc is a type case. | focus: 0
step: 2. Empty | An empty field is a required-field case. | focus: 1
step: 3. Middle | 50 is a happy path, not the edge. | focus: 2
step: 4. Class | Many too-small numbers form one class. | focus: 3
:::

Not every bad input is a boundary. abc is a type mismatch. An empty string is a required-field case. 50 is a valid middle, not an edge. 0 is a boundary because it is the neighbour of the minimum. -1000 is also too small, and it sits in the same class as 0. You run -1000 extra only when the class hides a second rule, such as overflow. Otherwise 0 is enough as the representative, and 0 is also the boundary. The next chapter goes deeper on the equivalence class. For now, a boundary is the edge of a class, not every member of that class.

Write a boundary fail like this: input 1, expected ok, actual too small, the build id, and the rule text '1 to 100 inclusive, lesson'. The developer can see the sign. 'Amount validation failed' is thin. You may attach the program output because it prints the same comparison. If the product uses different words, write the expected result in the product's words, not only in the program's words. The program teaches included and excluded. The product might show too small and ok. Map them. Do not copy one onto the other without looking. That care is part of becoming a careful fresher.

## 4. A whiteboard habit

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: A whiteboard habit
subtitle: Like Paytm showing writing six numbers from the formula
nodes: Read | Ends | Neighbours | Say
captions: rule | min max | plus minus | aloud
pill: ok | focus
step: 1. Read | First decide inclusive or exclusive. | focus: 0
step: 2. Ends | Then write min and max. | focus: 1
step: 3. Neighbours | Then compute the four neighbours. | focus: 2
step: 4. Say | Say the message for each number out loud. | focus: 3
:::

### 4.1 The formula

:::steps
title: The formula
subtitle: Like Paytm and The formula
nodes: Read | Ends | Neighbours | Say
captions: rule | min max | plus minus | aloud
pill: ok | focus
step: 1. Read | First decide inclusive or exclusive. | focus: 0
step: 2. Ends | Then write min and max. | focus: 1
step: 3. Neighbours | Then compute the four neighbours. | focus: 2
step: 4. Say | Say the message for each number out loud. | focus: 3
:::

On an interview whiteboard, write the formula, then the numbers. Ask whether the range is inclusive. If they do not say, state the assumption and continue: you will treat both ends as included unless told otherwise. Then write the six numbers and an expected result for each. Add a middle number when they ask for a happy path. Do not call 50 a boundary. Also say that abc is a separate case. The interviewer then sees that you keep edges and invalid types apart. Paytm's public site shows recharge amounts. The limit numbers on the whiteboard are the lesson, not a Paytm limit.

When time is short, say at least four values: min minus 1 excluded, min included, max included, max plus 1 excluded. Add min plus 1 and max minus 1 when time allows. Four values still beat zero values. A happy path alone is not boundary testing. Keep a small box in your notes with the formula so a new range does not cause a panic. The program is that box running on a machine. You can run the box by hand too. Matching the two outputs on a new range is today's assignment.

### 4.2 A weak list

:::steps
title: A weak list
subtitle: Like Paytm and A weak list
nodes: Only mid | Only ends | Mixed | Fix
captions: 50 | 1 100 | abc | six
pill: ok | focus
step: 1. Only mid | 50 alone is not a boundary list. | focus: 0
step: 2. Only ends | 1 and 100 alone hide the excluded side. | focus: 1
step: 3. Mixed | Keep abc out of the number list. | focus: 2
step: 4. Fix | Write the six lines again from the formula. | focus: 3
:::

You can spot a weak list by a missing excluded value. If your notes hold only 1, 50, and 100, you never checked the outside sign. Add 0 and 101. Another weak list marks 1 as excluded without a requirement that says so. In the closed lesson, 1 is included. A third weak list joins numbers and abc under one expected result. Split them. You can run the program and see 0 print as excluded and 1 print as included. If your handwritten table disagrees, the table is the piece to fix. The program states the lesson rule directly.

After this chapter you will read equivalence classes. There you will see that 0, -1, and -1000 can share one too-small class, while the boundary of that class is the edge at 0. The two ideas work together. Build the class first, then pick the boundary of that class. Today you printed the edges. Tomorrow you will pick representatives. You are taking only lesson numbers from this page. There is no private limit, no real account, and no network call. The process ends when main ends, because the loop is short and fixed.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A boundary is the edge of an allowed range. | A boundary is the edge of the range.
line: I will list the included value and the excluded neighbour. | Write the included value and the excluded neighbour.
line: Zero is excluded and one is included for the lesson range. | In the lesson range, zero is excluded and one is included.
line: A middle value alone can miss an off-by-one bug. | A middle value alone can miss an off-by-one.
line: These numbers are a classroom assumption. | These numbers are a classroom assumption.
line: Each boundary value gets its own row. | Each boundary value has its own row.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Six points.** A closed range includes both ends. The lesson amount allows 1 through 100, so 1 and 100 are included. 0 is excluded because it is one below the minimum. 101 is excluded because it is one above the maximum. 2 and 99 sit inside, and they are not the edge itself. You still write them so the off-by-one is not only at the end. A single check at 50 can pass even when the sign is wrong. The bug appears when a user sends exactly 1 or exactly 100. That is why the boundary list comes before the happy path in the middle.
- **2. A program that prints the list.** The first program, BoundaryCheck, keeps a method named mark. If the value sits between min and max with both ends included, mark returns included. Otherwise it returns excluded. Main builds six samples: min minus 1, min, min plus 1, max minus 1, max, and max plus 1. A loop prints them in a fixed order. There is no Scanner, no random source, and no socket. The output stays the same on every run. You can compile with javac, run java BoundaryCheck, and match the lines below. This is not a concept model. It is the same comparison you write in the case.
- **3. How you write the case.** A boundary case is weak when one step says try 0, 1, and 100. A fail will not say which number broke. Each number needs its own row and its own expected message. 0 expects too small. 1 expects ok. 100 expects ok. 101 expects too big. In preconditions, write that the demo account is signed in and the field starts empty. The steps only fill the amount and press submit. The expected result is the exact message. If the requirement has no message yet, open an analysis question and skip the assumed pass. That is the same STLC habit from the first chapter.
- **4. A whiteboard habit.** On an interview whiteboard, write the formula, then the numbers. Ask whether the range is inclusive. If they do not say, state the assumption and continue: you will treat both ends as included unless told otherwise. Then write the six numbers and an expected result for each. Add a middle number when they ask for a happy path. Do not call 50 a boundary. Also say that abc is a separate case. The interviewer then sees that you keep edges and invalid types apart. Paytm's public site shows recharge amounts. The limit numbers on the whiteboard are the lesson, not a Paytm limit.

## Practice Questions

1. For an inclusive range from 1 to 100, which values are included and which are excluded?

:::answer
**Answer:** 1, 2, 99, and 100 are included. 0 and 101 are excluded. 50 is a middle happy path, not the edge.

1. Mark min and max included when the range is closed.
2. Mark min minus 1 and max plus 1 excluded.
3. Keep min plus 1 and max minus 1 as inside samples.
4. Do not treat 50 as a substitute for the boundary list.

**Edges:** If the rule says less than 100, then 100 becomes excluded.
:::

2. How does an off-by-one bug hide at a boundary?

:::answer
**Answer:** The code writes greater-than when the rule was greater-than-or-equal. The minimum is rejected and minimum plus one still passes.

1. Keep a separate case for the included minimum.
2. Use the excluded neighbour to show the outside sign.
3. A lone 50 can miss this bug.
4. Put both the value and the message in the title.

**Edges:** At the maximum, a less-than sign can throw the maximum out.
:::

3. What is the difference between two-point and three-point analysis?

:::answer
**Answer:** Two-point writes only min and max. Three-point also writes the neighbours, so the excluded value is visible.

1. The program on this page prints the three-point list.
2. Both styles are valid.
3. When time is short, say at least four values.
4. Write the formula, and skip reciting a frozen list.

**Edges:** A happy path alone does not count as boundary testing.
:::

4. For a password length from 8 to 16, what are 7 and 17?

:::answer
**Answer:** 7 and 17 are excluded. 8, 9, 15, and 16 are included. This is a lesson rule, not a live policy.

1. The program looks only at length.
2. A special character is a separate case.
3. The output uses the words included and excluded.
4. Compare the formula with the amount program.

**Edges:** Keep character content out of this list.
:::

5. Why is abc not a boundary for an amount?

:::answer
**Answer:** abc is a type mismatch. A boundary is the edge of a numeric range. Write the type case separately.

1. An empty field is a required-field case.
2. 0 is the neighbour of the minimum, so it is a boundary.
3. -1000 can sit in the same too-small class.
4. Run an extra value when overflow is a second rule.

**Edges:** Do not join abc and 1 under one expected result.
:::

6. How do you test boundaries when two fields are involved?

:::answer
**Answer:** Lock one field at a valid middle value, walk the six values of the other, then swap. You do not need all 36 combinations.

1. Master one field first.
2. Keep amount and length out of one case.
3. Keep the expected result in one column.
4. Then build the list for the second field.

**Edges:** Run every combination only when the requirement states an explicit cross rule.
:::

## Assignment

Choose a new closed range, such as age 18 to 60. Write the six values and mark each included or excluded. Then write a small Java program that prints those lines, in the same style as BoundaryCheck, with your range. Do not use Scanner and do not open a network connection. Separately, write a weak list that holds only the middle value, and add one line naming the bug that list misses.

## Q&A

:::qa
What is boundary value analysis?
---
A boundary is the edge of an allowed range. The analysis checks those edges: the last included value and the first excluded value. On the lesson range 1 to 100, 0 is excluded and 1 is included, and 100 is included and 101 is excluded.

The middle value 50 is a happy path. A wrong sign can still pass the happy path and fail the edge. That is why the edges are written first. This is a classroom range, not a live Paytm limit.
:::

:::qa
Why is the program not marked as a concept model?
---
Because it runs a real comparison. The mark method compares the value with min and max and prints included or excluded. It does not pretend a missing jar is present.

There is no network, no Scanner, and no random source. The output is fixed. You can compile it with javac. A concept-model comment belongs on code that acts like Selenium or JUnit when that tool is not on this machine.
:::

:::qa
How do you handle inclusive and exclusive ranges in an interview?
---
You ask first whether the range is closed or open. Words like between and up to often include the ends. Less than keeps the end outside. If there is no answer, you state an assumption and continue.

Then you apply the formula. On a closed 1 to 100, 1 is included. On an open less than 100, 100 is excluded and 99 can be the last included value. The requirement's word becomes the sign.
:::

:::qa
Why do you avoid writing several boundary values in one step?
---
A fail would not say which number broke. 0, 1, and 100 expect different messages. Separate rows let retest focus on one value.

Keep the number in the data column and the message in its own column. When the range changes, build new rows from the formula. Stop copying a mixed step.
:::

:::qa
Why do you skip running all 36 cases for two fields?
---
The product of six values per field grows quickly, and most rows add no new information. You lock one field at a valid middle value and walk the boundary of the other.

A cross rule belongs in the requirement before you run every combination. Without that rule, the combinations mostly add cost. Clear one field's list first.
:::

:::qa
How do a boundary and an equivalence class relate?
---
An equivalence class is a set of inputs the rule should treat the same way. A boundary is the edge of that set. A too-small class can hold 0, -1, and -1000, with the edge at 0.

You pick one representative from inside the class and you check the edge on its own. The next chapter prints a representative in a program. The two ideas form one suite.
:::

