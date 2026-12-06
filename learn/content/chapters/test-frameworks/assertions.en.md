---
title: Assertions
slug: assertions
section: test-frameworks
description: "The assertEquals model prints expected and actual. assertThrows is a catch that says pass threw qty."
tags: [assert, equals, throws]
---

## Introduction

An assertion is the line that matches expected and actual. AssertModel says pass total for 100 and 100, and fail total expected 100 actual 90 for 90 and 100. AssertThrow catches the exception on bad and says pass threw qty, and says pass qty 3 for 3. Both are concept models because assertEquals and assertThrows are not here as library methods. A total like Swiggy is 25 times 4, a classroom. There is no jar. Both numbers are in the message. Not a bare fail.

A fresher treats System.out and assert as the same thing. A print always runs. An assert fails when the match misses. Here we turn the print into the message so the same difference shows without a jar. In tests like Swiggy that message would be the first help. You do not see their suite. You read the line. expected 100 actual 90 is direct. A bare fail is not. The throw message is direct too: pass threw qty. If the throw does not arrive, the line is fail expected throw. Both branches are in the code.

## 1. Equals

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Equals
subtitle: Like Swiggy showing 100 and 90
nodes: Pass | Fail | Name | Nums
captions: 100 | 90 | total | both
pill: ok | focus
step: 1. Pass | 100 expected is pass total. | focus: 0
step: 2. Fail | 90 is the fail line. | focus: 1
step: 3. Name | total is the behaviour. | focus: 2
step: 4. Nums | Both numbers are in the fail. | focus: 3
:::

### 1.1 Two calls

:::steps
title: Two calls
subtitle: Like Swiggy and Two calls
nodes: Pass | Fail | Name | Nums
captions: 100 | 90 | total | both
pill: ok | focus
step: 1. Pass | 100 expected is pass total. | focus: 0
step: 2. Fail | 90 is the fail line. | focus: 1
step: 3. Name | total is the behaviour. | focus: 2
step: 4. Nums | Both numbers are in the fail. | focus: 3
:::

The eq method takes actual, expected, and a name. If they match, pass and the name. If not, fail, the name, expected, and actual. A Swiggy total of 100 is the classroom, 25 times 4. 90 is a bad multiply. You do not see only red. You see a gap of 10. The structure chapter kept methods apart. Here the message is the new part. Together they are the assert. The name total exists so two totals can be told apart. Keep the name even when there is one total. A second will arrive tomorrow.

Write expected first and actual second. People read what was required before what arrived. The same order would be sound in a bug report like Swiggy. You claim nothing. You lock the order of the line. If you write actual first, someone will treat it as expected. The sample is expected 100 actual 90. Do not reverse it. A new class gets a new pair and a new output. The old file shows both pass and fail. Keeping both is required. An assert that only shows pass reads as unfinished.

This models assertEquals. 100 passes. 90 fails, with expected and actual.

```java AssertModel.java run
public class AssertModel {
    static String eq(int actual, int expected, String name) {
        if (actual == expected) {
            return "pass " + name;
        }
        return "fail " + name + " expected " + expected + " actual " + actual;
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(eq(100, 100, "total"));
        System.out.println(eq(90, 100, "total"));
    }
}
```

**Expected output**

```output
pass total
fail total expected 100 actual 90
```

### 1.2 A throw

:::steps
title: A throw
subtitle: Like Swiggy and A throw
nodes: Bad | Catch | Good | No
captions: qty | pass | 3 | crash
pill: ok | focus
step: 1. Bad | bad throws. | focus: 0
step: 2. Catch | The catch says pass threw qty. | focus: 1
step: 3. Good | 3 is pass qty 3. | focus: 2
step: 4. No | Without a throw, fail expected throw. | focus: 3
:::

parseQty throws IllegalArgumentException qty on bad. main catches it and says pass. 3 parses and prints pass qty 3. assertThrows wants the same thing: the exception arrives, and the wrong type does not. A negative Swiggy qty should throw. In the classroom the input is the string bad, not a negative number, so the throw shows before parse. Integer.parseInt would throw NumberFormatException on bad. We stop it first so the message is qty. The message matters. An empty catch of Exception would pass everything. We check the type. We do not catch Exception.

If bad does not throw, the first line is fail expected throw. That branch is in the code. The sample does not take it because bad does throw. You can remove the throw in a new class and show that line. In tests like Swiggy a missing exception is a bug, and an extra exception is a bug too. An unexpected throw on 3 is a fail, and the sample does not show it. Check both sides. Expecting only the throw and forgetting the happy path is thin. Running only the happy path and forgetting the throw is thin too. AssertThrow shows both.

A catch models assertThrows. bad prints pass threw qty. 3 prints pass qty 3.

```java AssertThrow.java run
public class AssertThrow {
    static int parseQty(String raw) {
        if (raw.equals("bad")) {
            throw new IllegalArgumentException("qty");
        }
        return Integer.parseInt(raw);
    }

    public static void main(String[] args) {
        // concept-model
        try {
            parseQty("bad");
            System.out.println("fail expected throw");
        } catch (IllegalArgumentException ex) {
            System.out.println("pass threw qty");
        }
        try {
            int n = parseQty("3");
            System.out.println("pass qty " + n);
        } catch (IllegalArgumentException ex) {
            System.out.println("fail unexpected throw");
        }
    }
}
```

**Expected output**

```output
pass threw qty
pass qty 3
```

## 2. The message

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: The message
subtitle: Like Swiggy showing why it failed
nodes: Want | Got | Gap | Fix
captions: 100 | 90 | 10 | sign
pill: ok | focus
step: 1. Want | Expected is 100. | focus: 0
step: 2. Got | Actual is 90. | focus: 1
step: 3. Gap | The gap is 10. | focus: 2
step: 4. Fix | The multiply sign or the number. | focus: 3
:::

### 2.1 The numbers

:::steps
title: The numbers
subtitle: Like Swiggy and The numbers
nodes: Want | Got | Gap | Fix
captions: 100 | 90 | 10 | sign
pill: ok | focus
step: 1. Want | Expected is 100. | focus: 0
step: 2. Got | Actual is 90. | focus: 1
step: 3. Gap | The gap is 10. | focus: 2
step: 4. Fix | The multiply sign or the number. | focus: 3
:::

A gap of 10 points you at the bug. 90 is often a wrong factor, not a mystery. A Swiggy total might have used the wrong qty. You start from the message, not from the whole method. Without a message you read the method. With a message you read one line. That is why assert text is expensive. Keep it short and complete. total expected 100 actual 90 is complete. total failed is short and thin. The structure chapter gave the name. Here the numbers arrive.

On a string compare, show expected and actual in quotes when space matters. The lesson is an int for now, so there is no space. A Swiggy coupon code would be a string. You learn on an int and use the same format on a string. fail expected SAVE10 actual SAVE11. The same order. On a boolean, pass or fail is not enough when there are two booleans. Give a name: pass open, fail open expected true actual false. Without the name two boolean tests look the same. That is why AssertModel takes a name.

### 2.2 A weak assert

:::steps
title: A weak assert
subtitle: Like Swiggy and A weak assert
nodes: Bare | True | Catch | Fix
captions: fail | weak | wide | type
pill: ok | focus
step: 1. Bare | A bare fail is weak. | focus: 0
step: 2. True | assert true can hide the gap. | focus: 1
step: 3. Catch | catch Exception is too wide. | focus: 2
step: 4. Fix | Write the type and the numbers. | focus: 3
:::

assertTrue of actual equals 100 only gives false on a fail. You never see 90. Old tests like Swiggy might have had that pattern. Do not learn it. eq is better. assertTrue is fine when the question really is a boolean, such as cart empty. Use equals for numbers. Use the type for a throw. Three tools, three places. One tool everywhere ruins the message. AssertThrow catches IllegalArgumentException, not Exception. If a RuntimeException also passed, you would hide the wrong bug.

Do not put a secret in the message. Not expected token actual token. A Swiggy session id should not appear in an assert. Classroom 100 and 90 are safe. qty is safe too. If you assert a user's phone, it will be printed in the log. Do not do that. lesson-1 as an id is fine. A real phone is not. This is the reporting rule again. An assert is also a report. It is saved in CI. Keep it clean.

## 3. How many asserts

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: How many asserts
subtitle: Like Swiggy showing one question
nodes: One | Two | Ask | Split
captions: clear | maybe | same | methods
pill: ok | focus
step: 1. One | One question, one assert. | focus: 0
step: 2. Two | Two parts can be one behaviour. | focus: 1
step: 3. Ask | Ask whether it is one question. | focus: 2
step: 4. Split | If not, two methods. | focus: 3
:::

### 3.1 The smell

:::steps
title: The smell
subtitle: Like Swiggy and The smell
nodes: One | Two | Ask | Split
captions: clear | maybe | same | methods
pill: ok | focus
step: 1. One | One question, one assert. | focus: 0
step: 2. Two | Two parts can be one behaviour. | focus: 1
step: 3. Ask | Ask whether it is one question. | focus: 2
step: 4. Split | If not, two methods. | focus: 3
:::

total 100 and a qty throw are not one question. Two methods. On a Swiggy checkout, total and coupon are separate asserts. Put them in one test and the first fail hides the second. JUnit can stop at the first assert. Our model prints both because they are two calls, not two asserts in one method. Know the difference. The data loop in the next chapter will print three cases and will not stop. That is a different design: one rule, many rows. Here there are two rules.

Two parts of one behaviour: total 100 and currency INR. Together they are one price line. Two asserts in one method can be fine. A Swiggy price line is one thing. Still ask. If currency is a separate rule, split. The smell is that the second assert is meaningful even when the first fails. If it is meaningful, it is a separate test. If it is not, it can stay. Here total is meaningful on its own. That is why it stands alone.

### 3.2 Soft asserts

:::steps
title: Soft asserts
subtitle: Like Swiggy and Soft asserts
nodes: Hard | Soft | Lesson | Later
captions: stop | collect | hard | tool
pill: ok | focus
step: 1. Hard | The first fail stops. | focus: 0
step: 2. Soft | Soft collects all. | focus: 1
step: 3. Lesson | The lesson is hard. | focus: 2
step: 4. Later | Soft waits for many fields on one screen. | focus: 3
:::

A hard assert stops at the first fail. A soft assert writes them all and fails at the end. Soft is useful on a Swiggy form with many fields. You learn hard now because the message stays direct. DataFail in the next chapter will print every row with the loop and will not stop. That is not soft. Those are many tests in one loop. Keep the names apart. Soft is inside one test. A loop is many cases. The structure chapter said one method is one test. Here too.

Assignment: a new class that prints a fail line for 80 expected 100, and prints fail expected throw when the ok string does not throw. concept-model. Do not edit AssertModel.java. Do not write a real Swiggy total. 100 is a classroom value. Two or three lines. The message has expected and actual. No bare fail.

## 4. Three cases next

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Three cases next
subtitle: Like Swiggy showing one loop
nodes: One | Two | Three | Mid
captions: 100 | 0 | 10 | fail
pill: ok | focus
step: 1. One | case 1 pass 100. | focus: 0
step: 2. Two | case 2 pass 0. | focus: 1
step: 3. Three | case 3 pass 10. | focus: 2
step: 4. Mid | The second program will fail in the middle. | focus: 3
:::

### 4.1 What you will see

:::steps
title: What you will see
subtitle: Like Swiggy and What you will see
nodes: One | Two | Three | Mid
captions: 100 | 0 | 10 | fail
pill: ok | focus
step: 1. One | case 1 pass 100. | focus: 0
step: 2. Two | case 2 pass 0. | focus: 1
step: 3. Three | case 3 pass 10. | focus: 2
step: 4. Mid | The second program will fail in the middle. | focus: 3
:::

The next chapter's loop will print three cases. 25 times 4, 10 times 0, and 5 times 2. Three rows of totals like Swiggy. One method, many data. The assertion is this same eq, inside the loop. You already understand one assert. Then you will run it three times. A fail in the middle will show, without stopping the loop. That is a data-driven assert. The structure stays. The rows change.

In an interview say for now: you write expected and actual in the fail line, you catch the exact exception type, and you do not use the JUnit jar on this page. Swiggy is the story. 100 and 90 are a classroom. Then the two AssertModel lines and the two AssertThrow lines. That is enough. Do not teach the assertTrue pattern. It hides the gap.

### 4.2 Remember

:::steps
title: Remember
subtitle: Like Swiggy and Remember
nodes: Nums | Type | Name | Clean
captions: both | exact | total | no secret
pill: ok | focus
step: 1. Nums | Write both numbers. | focus: 0
step: 2. Type | Write the exception type. | focus: 1
step: 3. Name | Keep the behaviour name. | focus: 2
step: 4. Clean | No secret in the message. | focus: 3
:::

Remember four lines. Both numbers. The exact type. The behaviour name. No secret. Swiggy is the story. No jar. Those are the assertions. The next chapter will put them in a loop with three cases. You can take one assert to three rows without a new word. The same pass and fail.

If the message gets long, you are saying too much. Shorten it. expected and actual are enough. A tester like Swiggy does not need a novel. They need the number. Your println gives the number. Do not write more than that. The assignment stays that short too. Do not bring a bare fail back.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The fail line has expected and actual. | Expected and actual on the fail line.
line: I catch the exact exception type. | Catch the exact type.
line: A bare fail hides the gap. | A bare fail hides the gap.
line: One question gets one assert. | One question, one assert.
line: I do not put a session id in the message. | No session id in the message.
line: There is no JUnit jar on this page. | No JUnit jar on this page.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Equals.** The eq method takes actual, expected, and a name. If they match, pass and the name. If not, fail, the name, expected, and actual. A Swiggy total of 100 is the classroom, 25 times 4. 90 is a bad multiply. You do not see only red. You see a gap of 10. The structure chapter kept methods apart. Here the message is the new part. Together they are the assert. The name total exists so two totals can be told apart. Keep the name even when there is one total. A second will arrive tomorrow.
- **2. The message.** A gap of 10 points you at the bug. 90 is often a wrong factor, not a mystery. A Swiggy total might have used the wrong qty. You start from the message, not from the whole method. Without a message you read the method. With a message you read one line. That is why assert text is expensive. Keep it short and complete. total expected 100 actual 90 is complete. total failed is short and thin. The structure chapter gave the name. Here the numbers arrive.
- **3. How many asserts.** total 100 and a qty throw are not one question. Two methods. On a Swiggy checkout, total and coupon are separate asserts. Put them in one test and the first fail hides the second. JUnit can stop at the first assert. Our model prints both because they are two calls, not two asserts in one method. Know the difference. The data loop in the next chapter will print three cases and will not stop. That is a different design: one rule, many rows. Here there are two rules.
- **4. Three cases next.** The next chapter's loop will print three cases. 25 times 4, 10 times 0, and 5 times 2. Three rows of totals like Swiggy. One method, many data. The assertion is this same eq, inside the loop. You already understand one assert. Then you will run it three times. A fail in the middle will show, without stopping the loop. That is a data-driven assert. The structure stays. The rows change.

## Practice Questions

1. What does AssertModel print for 90?

:::answer
**Answer:** fail total expected 100 actual 90.

1. 100 is pass total.
2. Both numbers are in the line.
3. Expected comes first.
4. Not a bare fail.

**Edges:** This is not a real Swiggy total.
:::

2. What does AssertThrow do on bad and on 3?

:::answer
**Answer:** pass threw qty and pass qty 3.

1. The type is IllegalArgumentException.
2. It is not catch Exception.
3. If the throw is missing, fail expected throw.
4. The happy path is there too.

**Edges:** Check both sides.
:::

3. Why is assertTrue weak on numbers?

:::answer
**Answer:** A fail only gives false. You never see 90.

1. equals is for numbers.
2. assertTrue is fine for a real boolean question.
3. A throw needs the type.
4. Three tools, three places.

**Edges:** Hiding the gap makes the bug longer.
:::

4. When do you split two asserts in one test?

:::answer
**Answer:** When the second is meaningful even if the first fails.

1. total and coupon are separate.
2. The first fail can hide the second.
3. A loop is many cases, not soft.
4. One question, one assert.

**Edges:** Currency and total can be one line.
:::

5. Why no secret in the message?

:::answer
**Answer:** The assert is saved in CI. Do not write a phone or a session id.

1. 100 and 90 are safe.
2. lesson-1 is fine.
3. A classroom coupon code is fine.
4. No real token.

**Edges:** An assert is also a report.
:::

6. Why do you write expected first?

:::answer
**Answer:** The reader first sees what was required. The reverse order confuses.

1. The sample is expected 100 actual 90.
2. A new class gets a new pair.
3. Only pass reads as unfinished.
4. Keep both lines.

**Edges:** Use the same order on a string.
:::

## Assignment

New class: a fail line for 80 expected 100, and fail expected throw when a string does not throw. Pass when it does throw. concept-model. Do not edit AssertModel.java. No real Swiggy number. The message includes expected and actual.

## Q&A

:::qa
What is assertEquals here?
---
An if that prints pass or fail expected actual. 100 is pass. 90 is fail total expected 100 actual 90.

There is no jar. The Swiggy total is a classroom. You do not write a bare fail.
:::

:::qa
How do you show assertThrows with a catch?
---
Catch the right type. bad is pass threw qty. 3 is pass qty 3. The wrong type or a missing throw is a fail.

catch Exception is too wide. The message qty matters.
:::

:::qa
Why not assertTrue on numbers?
---
On a fail you never see 90, only false. equals shows the gap.

assertTrue is fine for a boolean question. A throw needs the type. Three places, three tools.
:::

:::qa
When are two asserts in one test fine?
---
When they are parts of one behaviour. Split when the second question is meaningful alone. The first fail can hide the second.

A loop is many cases, not a soft assert. Keep the names apart.
:::

:::qa
What do you leave out of the message?
---
A session id, a phone, a real token. 100 and 90 are fine. The assert is saved in CI.

Expected first, actual second. Do not reverse the order.
:::

:::qa
What is the difference between a hard and a soft assert?
---
Hard stops at the first fail. Soft collects all and fails at the end. The lesson is hard.

A loop of many rows is not soft. Those are many cases.
:::

