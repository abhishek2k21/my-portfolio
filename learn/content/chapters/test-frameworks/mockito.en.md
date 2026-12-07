---
title: "Mockito as a Counter"
slug: mockito
section: test-frameworks
description: "The verify model is a counter. One send passes. save without send is fail send called 0. No mail is sent."
tags: [mockito, mock, verify]
---

## Introduction

Mockito builds a fake object and verify checks how many times a method was called. Here the fake is a counter. MockNotify calls send once and prints pass send called 1. MockMiss calls save, does not call send, and prints fail send called 0. Both are concept models. org.mockito is not here. No mail goes to Netflix. The classroom text is order saved. You do not open a network. You increment a number. The number is the verify.

A fresher tests by sending a real email. That is slow and it depends on the outside world. A fake stays inside. An app like Netflix would send a notification. You claim no provider of theirs. You keep a counter. If send is 0, the feature is broken, even when the UI passes. Verify catches that. An assert that only sees the return value can miss send. You want both: the return and the call count.

## 1. The counter

### 1.1 One call

MockNotify starts sends at 0. send makes it 1. If it equals 1, pass. A Netflix notification should go once, not twice and not zero. The classroom has no twice test. You ask for an exact count. times(1) is that. The text order saved is not in the result, because the question is the count, not the text. The text can be a separate assert. Do not merge them. One question: how many times. The sample is once.

The static counter in this file is for one test. Two test methods that share this counter will let the second see the first's 1. In a suite like Netflix that is flaky. Reset to 0 before each test, or keep the counter inside the test. The sample has one main, so it is safe. When you add a second test, write the reset. In parallel a static is worse. Mockito gives a new mock per test. Your static does not. Note the difference.

A counter models Mockito verify. One send prints pass send called 1.

```java MockNotify.java run
public class MockNotify {
    static int sends = 0;

    static void send(String text) {
        sends = sends + 1;
    }

    public static void main(String[] args) {
        // concept-model
        send("order saved");
        if (sends == 1) {
            System.out.println("pass send called 1");
        } else {
            System.out.println("fail send called " + sends);
        }
    }
}
```

**Expected output**

```output
pass send called 1
```

### 1.2 A miss

save inside MockMiss does not call send. The comment says no send on this path. The counter is 0. The line is fail send called 0. If mail does not go after a Netflix save, the user does not know. The UI can show success. Verify will show fail. You keep both asserts. A UI pass alone can be a lie. A counter without the save is also thin. The sample calls save and then looks at the count. That is the order. Action first, then verify.

Do not treat 0 as pass. Sometimes people say no error appeared. No error is not the same as send happened. A silent fail like Netflix is exactly that. Your fail line catches it. You could write expected 1 actual 0. The sample is short: fail send called 0. There is a number. Not a bare fail. The assertions format is here too. The count is also an actual value.

After save, send did not happen. The counter is 0. The line is fail send called 0.

```java MockMiss.java run
public class MockMiss {
    static int sends = 0;

    static void save() {
        // no send on this path
    }

    public static void main(String[] args) {
        // concept-model
        save();
        if (sends == 1) {
            System.out.println("pass send called 1");
        } else {
            System.out.println("fail send called " + sends);
        }
    }
}
```

**Expected output**

```output
fail send called 0
```

## 2. What a mock is

### 2.1 Not the real one

A mock stands in for a real collaborator. A real notifier would be SMTP. That is a network, and this course forbids it. The counter is local. There is no Netflix provider URL here. You write send yourself and it only increments a number. That is the stub. Verify is a separate step, the if. Mockito does both: stub and verify. You see them apart. The stub counted send. Verify asked for 1. In the miss, the stub is save, which does not count. Verify still asks for 1. The fail is correct.

A spy wraps a real object. There is no spy here. You keep a full fake. Half-real tests like Netflix are hard. A full fake is right in the classroom. If you call the real method, mail might go out. Do not do that. The comment no send on this path is the reminder. In the assignment, do not build a real client either. The counter is enough.

### 2.2 How many times

times(1) and times(2) differ. Two sends are a double mail. A Netflix user will dislike two mails. The sample has no 2. In a new class you can call send twice and show fail expected 1 actual 2. Zero is different, never. Two is different, too many. One fail word hides both. Write the number. MockMiss shows 0. MockNotify shows 1. The third would be 2. Three counts, three meanings.

The argument is verified too. order saved versus order failed. The sample does not check the text. The count is enough in this chapter. A Netflix template id is a separate assert. Do not merge it until that is the chapter. Count once. Then the text. In a new class you can equals the text. Do not turn the old programs into a text assert. Their output is locked on the count.

## 3. What you do not do

### 3.1 Closed

Do not open a network even in the name of Mockito. There is no Netflix API call here. The counter is local. Do not wait for mail with sleep. That is flaky. You see the number at once. It is deterministic. If you write two test methods, set sends = 0 first. Otherwise the second fail will be wrong. The sample is one main. In the assignment, if there are two checks, show the reset. The old file is one check. Do not change it.

Do not mock a real object that is your own code and is cheap. Do not mock total. Run it directly. Mock when the collaborator is outside: mail, payment, or a clock. A Netflix total is inside. Mail is outside. You mock mail, not the total. The sample has no total. Only send. The right collaborator is chosen. The wrong mock makes the test useless. It only passes your fake.

### 3.2 Close of the track

The framework track closes. You saw a JUnit method, an assert message, three data rows, a fixed parallel join, a TestNG group, and now a mock counter. Netflix mail did not go out. Nobody's jar ran. You can show all of this with an if, an array, and an int. The next track is performance, code none, because JMeter and k6 will not start here. The numbers there will be lesson assumptions. Here the numbers are exact: 1 and 0.

Assignment: a new class that calls send twice and prints fail expected 1 actual 2, and a separate check that prints fail send called 0 when the counter is 0. Write the concept-model comment. Do not edit MockNotify.java. Do not send mail and do not write a Netflix URL. Two lines are enough. If both checks share one static counter, show sends = 0 between them, or the second check will pick up the first number.

## 4. What you say

### 4.1 One minute

One minute: you verify that send was called once. A miss prints fail send called 0. You do not send real mail. Netflix is the story. The jar is not here, so a counter is the mock. Then show both lines. That is enough. Do not write an SMTP host. Write the count.

If they ask what twice means, say it is a different bug, expected 1 actual 2, and it will show in a new class. Zero means never. Two means too many. Both are fails, but the reason differs. A Netflix user dislikes two mails and also dislikes zero mail. You ask for the exact times, not any number. That is verify, and the sample shows only 0 and 1 for now.

### 4.2 Remember

Remember four lines. Ask for the exact count, not any number. Reset when two tests share one counter. Mock only the outside collaborator, such as mail, and not your own total. 0 and 2 are different bugs. Netflix is only the story. Mail did not go. That is the mockito chapter. The framework track ends here, without any jar.

You can now say: a test method, an assert message, three rows, a fixed parallel join, a group, and a verify count. All of it without a jar, with only an if and an array. In the next track the JMeter and k6 numbers will be lesson assumptions, and the code kind will stay none because those tools will not start here. Here 0 and 1 are exact and the same on every run. The two worlds differ. You know the difference and you can say them apart in an interview.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I verify that send was called once. | Verify send was called once.
line: Zero calls is a fail, not a quiet pass. | Zero calls is a fail.
line: I do not send real mail. | No real mail.
line: I reset the counter before the next test. | Reset the counter before the next test.
line: I mock the outside collaborator, not my own total. | Mock the outside one, not the total.
line: There is no Mockito jar on this page. | No Mockito jar on this page.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The counter.** MockNotify starts sends at 0. send makes it 1. If it equals 1, pass. A Netflix notification should go once, not twice and not zero. The classroom has no twice test. You ask for an exact count. times(1) is that. The text order saved is not in the result, because the question is the count, not the text. The text can be a separate assert. Do not merge them. One question: how many times. The sample is once.
- **2. What a mock is.** A mock stands in for a real collaborator. A real notifier would be SMTP. That is a network, and this course forbids it. The counter is local. There is no Netflix provider URL here. You write send yourself and it only increments a number. That is the stub. Verify is a separate step, the if. Mockito does both: stub and verify. You see them apart. The stub counted send. Verify asked for 1. In the miss, the stub is save, which does not count. Verify still asks for 1. The fail is correct.
- **3. What you do not do.** Do not open a network even in the name of Mockito. There is no Netflix API call here. The counter is local. Do not wait for mail with sleep. That is flaky. You see the number at once. It is deterministic. If you write two test methods, set sends = 0 first. Otherwise the second fail will be wrong. The sample is one main. In the assignment, if there are two checks, show the reset. The old file is one check. Do not change it.
- **4. What you say.** One minute: you verify that send was called once. A miss prints fail send called 0. You do not send real mail. Netflix is the story. The jar is not here, so a counter is the mock. Then show both lines. That is enough. Do not write an SMTP host. Write the count.
- **5. Edge.** There is no Netflix provider URL.

## Practice Questions

1. What does MockNotify print?

:::answer
**Answer:** pass send called 1.

1. send happens once.
2. The text is not in the result.
3. Mail does not go.
4. It is a concept model.

**Edges:** There is no Netflix provider URL.
:::

2. What does MockMiss print?

:::answer
**Answer:** fail send called 0. save does not call send.

1. 0 is not a pass.
2. A UI pass can be a lie.
3. Action first, then verify.
4. The number is in the message.

**Edges:** This is the silent fail.
:::

3. Why is a static counter bad across two tests?

:::answer
**Answer:** The second will see the first's 1. Reset to 0. Mockito gives a new mock.

1. The sample is one main, so it is safe.
2. It is worse in parallel.
3. Show the reset in the assignment.
4. Do not change the old file.

**Edges:** Each test gets its own counter.
:::

4. Why do you not mock total?

:::answer
**Answer:** It is your own cheap code. Run it directly. Mock the outside one, such as mail.

1. The wrong mock only passes your fake.
2. The sample has only send.
3. Payment and a clock are outside too.
4. Do not open a network.

**Edges:** SMTP is out here.
:::

5. Why is times 2 different from times 0?

:::answer
**Answer:** Zero is never. Two is too many. Both are fails. Write the number.

1. The sample has no 2.
2. Show it in a new class.
3. Two mails are also bad.
4. One word hides both.

**Edges:** Ask for the exact count.
:::

6. Why is the text not verified in this chapter?

:::answer
**Answer:** The question is the count. The text is a separate assert. The output is locked on the count.

1. order saved is not in the result.
2. You can equals the text in a new class.
3. Do not change the old program.
4. One question, one assert.

**Edges:** A template id is separate.
:::

## Assignment

New class: call send twice and print fail expected 1 actual 2. A separate check fails when the counter is 0. If one counter is shared, show a reset between them. concept-model. Do not send mail. Do not edit MockNotify.java. No Netflix URL. Two lines.

## Q&A

:::qa
What is Mockito verify here?
---
A counter. One send is pass send called 1. save without send is fail send called 0.

Mail does not go. There is no jar. There is no claim of a Netflix provider. It is a concept model.
:::

:::qa
How can a UI pass sit next to a verify fail?
---
The screen can show success when mail did not go. A counter of 0 catches that.

The return value alone is not enough. The call count is a separate assert.
:::

:::qa
Why do you reset a static counter?
---
The second test will see the first's 1. Set 0 before each test. Mockito gives a new mock. A static does not.

This is more flaky in parallel. The sample is one main, so it is fine.
:::

:::qa
Why not mock total?
---
It is your own cheap code. Run it directly. Mock mail, payment, or a clock.

The wrong mock only passes the fake. The sample chose the right collaborator, send.
:::

:::qa
Why are times 0 and times 2 both fails?
---
The expected count is 1. Zero is never. Two is a double mail. Write the number.

The sample shows 0 and 1. 2 belongs in a new class. One word will hide both.
:::

:::qa
Why do you not open a network in the name of a mock?
---
A mock stays inside. SMTP is outside and forbidden. Waiting with sleep is flaky.

The counter is immediately deterministic. There is no Netflix URL here.
:::

