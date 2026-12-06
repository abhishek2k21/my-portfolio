---
title: "Deadlock and livelock"
slug: deadlock-and-livelock
section: java-concurrency
description: "Learn deadlock and livelock by tracing order 12 and amount 100, where opposite lock order makes a circle and a polite loop stops progress."
tags: [deadlock, livelock, lock-order]
---

## Introduction

Deadlock and livelock is a rule you should be able to say out loud in a backend interview. Deadlock means two threads each wait for a lock the other holds, and nobody moves forward. Livelock means both sides keep stepping aside and the work still does not get done. A picture that helps: two people try to leave through one door, each offers to go second, and both stay standing outside. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: The deadlock circle, Lock order, Livelock, and How to stop the bow. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: a real deadlock program does not return. The code on this page checks the order and stops. It does not run the circle. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. The deadlock circle

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: The deadlock circle
subtitle: Like Swiggy showing a circle of two locks around order 12
nodes: Hold | Want | Wait
captions: A | B | forever
pill: ok | focus
step: 1. Hold | Put order 12 and amount 100 on the node Hold. Each thread holds one lock and wants the other. Both are in wait. | focus: 0
step: 2. Want | Move to Want and run the sample. This circle can form before amount 100 for order 12 is written. | focus: 1
step: 3. Wait | On the last node Wait, check the boundary. A circle can also form with three locks. Two is only the smallest example. | focus: 2
:::

Learn the rule by executing it once. A circle forms when one thread holds a lock and asks for the second, while the other thread does the opposite. The execution is small on purpose: order 12, amount 100. Work for order 12 and amount 100 stalls when one side takes A then B and the other side takes B then A. After that execution, The deadlock circle is a thing you did, not a heading you memorised.

The failure mode is part of the feature. In a circle the CPU is not busy. The threads are asleep. Load can look small while the request still hangs. If you describe only the green case, a reviewer will ask what The deadlock circle does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Two locks in opposite order

:::steps
title: Two locks in opposite order
subtitle: Like Swiggy and Two locks in opposite order
nodes: Hold | Want | Wait
captions: A | B | forever
pill: ok | focus
step: 1. Hold | Put order 12 and amount 100 on the node Hold. Each thread holds one lock and wants the other. Both are in wait. | focus: 0
step: 2. Want | Move to Want and run the sample. This circle can form before amount 100 for order 12 is written. | focus: 1
step: 3. Wait | On the last node Wait, check the boundary. A circle can also form with three locks. Two is only the smallest example. | focus: 2
:::

Two locks in opposite order means this in plain words. Each thread holds one lock and wants the other. Both are in wait. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. This circle can form before amount 100 for order 12 is written. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Two locks in opposite order is the case people skip. A circle can also form with three locks. Two is only the smallest example. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Nobody moves forward

:::steps
title: Nobody moves forward
subtitle: Like Swiggy and Nobody moves forward
nodes: A waits | B waits | Stuck
captions: for B | for A | no print
pill: ok | focus
step: 1. A waits | Put order 12 and amount 100 on the node A waits. Until someone releases a lock, the print is never reached. | focus: 0
step: 2. B waits | Move to B waits and run the sample. The println of amount 100 for order 12 never runs inside the circle. | focus: 1
step: 3. Stuck | On the last node Stuck, check the boundary. That is why this page does not run the circle. That program would not return. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The println of amount 100 for order 12 never runs inside the circle. Call this part Nobody moves forward. Until someone releases a lock, the print is never reached. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. That is why this page does not run the circle. That program would not return. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Nobody moves forward unfinished if you skip that line.

## 2. Lock order

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Lock order
subtitle: Like Swiggy showing both sides taking A then B for order 12
nodes: A | B | Same
captions: first | second | both sides
pill: ok | focus
step: 1. A | Put order 12 and amount 100 on the node A. The same order makes a line, not a circle. The second thread waits on A and does not grab B early. | focus: 0
step: 2. B | Move to B and run the sample. Amount 100 for order 12 is written only after both locks are taken in that order. | focus: 1
step: 3. Same | On the last node Same, check the boundary. If one place still takes B first, the circle comes back. | focus: 2
:::

Hold the helper story to one order. One shared order means every thread takes the smaller lock first, then the larger one. Nobody takes the opposite. Do the arithmetic or the status check out loud. When both sides take A then B, order 12 with amount 100 is called safe. That concrete line is the whole point of studying Lock order with amount 100.

Before you close the page, say the break without looking. Writing the order in a comment is not enough. In review, match every new lock to that same order. Then say the success sample again: order 12, amount 100, under the name Lock order. If either sentence is missing, the revision is not done.

### 2.1 A then B

:::steps
title: A then B
subtitle: Like Swiggy and A then B
nodes: A | B | Same
captions: first | second | both sides
pill: ok | focus
step: 1. A | Put order 12 and amount 100 on the node A. The same order makes a line, not a circle. The second thread waits on A and does not grab B early. | focus: 0
step: 2. B | Move to B and run the sample. Amount 100 for order 12 is written only after both locks are taken in that order. | focus: 1
step: 3. Same | On the last node Same, check the boundary. If one place still takes B first, the circle comes back. | focus: 2
:::

Read this as a bug you want to prevent. The same order makes a line, not a circle. The second thread waits on A and does not grab B early. The safe walk uses order 12 and amount 100. Amount 100 for order 12 is written only after both locks are taken in that order. That is A then B with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. If one place still takes B first, the circle comes back. Keep amount 100 as the good input for A then B, then show the input that must not follow the same branch. That pair is the answer. Keep the name A then B tied to order 12 and amount 100 so the revision stays concrete.

### 2.2 A check that says safe

:::steps
title: A check that says safe
subtitle: Like Swiggy and A check that says safe
nodes: Left | Right | Safe
captions: A then B | A then B | yes
pill: ok | focus
step: 1. Left | Put order 12 and amount 100 on the node Left. The check compares both sequences. If they are equal, it says safe. | focus: 0
step: 2. Right | Move to Right and run the sample. The output says safe with order 12 and amount 100 when both sides are A then B. | focus: 1
step: 3. Safe | On the last node Safe, check the boundary. This check does not break a circle that is already running. It stops new code from using the wrong order. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The output says safe with order 12 and amount 100 when both sides are A then B. On the right write the name A check that says safe. The check compares both sequences. If they are equal, it says safe. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. This check does not break a circle that is already running. It stops new code from using the wrong order. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A check that says safe.

This program shows A check that says safe with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java SameLockOrder.java run
public class SameLockOrder {
    public static void main(String[] args) {
        // Both sides take A then B, so this check calls the order safe.
        String first = "A";
        String second = "B";
        String otherFirst = "A";
        String otherSecond = "B";
        boolean safe = first.equals(otherFirst) && second.equals(otherSecond);
        System.out.println(safe ? "safe order 12 amount 100" : "deadlock risk");
    }
}
```

**Expected output**

```output
safe order 12 amount 100
```

## 3. Livelock

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Livelock
subtitle: Like Swiggy showing order 12 stuck in a polite loop
nodes: Want | Yield | Again
captions: both | step back | still want
pill: ok | focus
step: 1. Want | Put order 12 and amount 100 on the node Want. Yield means I dropped the lock so you can take it, and you did the same thing. | focus: 0
step: 2. Yield | Move to Yield and run the sample. The work for order 12 and amount 100 does not start because both sides keep stepping aside. | focus: 1
step: 3. Again | On the last node Again, check the boundary. The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. After two polite passes the simulation for order 12 and amount 100 stops. Call this part Livelock. In livelock the threads do not stop. They keep giving way to each other and make no progress. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A real livelock does not stop. The limit here exists so the program returns. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Livelock unfinished if you skip that line.

### 3.1 Both sides step aside

:::steps
title: Both sides step aside
subtitle: Like Swiggy and Both sides step aside
nodes: Want | Yield | Again
captions: both | step back | still want
pill: ok | focus
step: 1. Want | Put order 12 and amount 100 on the node Want. Yield means I dropped the lock so you can take it, and you did the same thing. | focus: 0
step: 2. Yield | Move to Yield and run the sample. The work for order 12 and amount 100 does not start because both sides keep stepping aside. | focus: 1
step: 3. Again | On the last node Again, check the boundary. The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs. | focus: 2
:::

A reviewer asks what Both sides step aside changes for a single request. Yield means I dropped the lock so you can take it, and you did the same thing. You answer with the sample, not with a diagram full of arrows. The work for order 12 and amount 100 does not start because both sides keep stepping aside. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Both sides step aside. Then apply this break: The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs. Both checks belong in the spoken answer.

### 3.2 No progress

:::steps
title: No progress
subtitle: Like Swiggy and No progress
nodes: Try | Back | Zero
captions: enter | leave | no write
pill: ok | focus
step: 1. Try | Put order 12 and amount 100 on the node Try. Progress means the amount was written. Trying is not progress. | focus: 0
step: 2. Back | Move to Back and run the sample. Amount 100 for order 12 is not written until one side stays and keeps the lock. | focus: 1
step: 3. Zero | On the last node Zero, check the boundary. Retry without a limit turns livelock into a long race. | focus: 2
:::

Learn the rule by executing it once. Progress means the amount was written. Trying is not progress. The execution is small on purpose: order 12, amount 100. Amount 100 for order 12 is not written until one side stays and keeps the lock. After that execution, No progress is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Retry without a limit turns livelock into a long race. If you describe only the green case, a reviewer will ask what No progress does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. How to stop the bow

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could take locks in one order so two workers cannot wait in a circle. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deadlock aur livelock sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could take locks in one order so two workers cannot wait in a circle. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: How to stop the bow
subtitle: Like Swiggy showing order 12 stopping after two bows
nodes: Bow | Bow | Stop
captions: 1 | 2 | done
pill: ok | focus
step: 1. Bow | Put order 12 and amount 100 on the node Bow. The limit exists so the example finishes. In production a real rule should sit beside any limit. | focus: 0
step: 2. Bow | Move to Bow and run the sample. The print for order 12 and amount 100 says bows 2 stopped. | focus: 1
step: 3. Stop | On the last node Stop, check the boundary. If the limit is 0 the loop never runs and you will not see the livelock shape. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. After two bows the loop ends and it prints stopped with order 12 and amount 100. On the right write the name How to stop the bow. The way to stop is a limit, or giving one side the right to go first, so the polite loop breaks. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Random backoff sometimes helps and is not a guarantee. Lock order is closer to a guarantee. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain How to stop the bow.

### 4.1 Two passes then stop

:::steps
title: Two passes then stop
subtitle: Like Swiggy and Two passes then stop
nodes: Bow | Bow | Stop
captions: 1 | 2 | done
pill: ok | focus
step: 1. Bow | Put order 12 and amount 100 on the node Bow. The limit exists so the example finishes. In production a real rule should sit beside any limit. | focus: 0
step: 2. Bow | Move to Bow and run the sample. The print for order 12 and amount 100 says bows 2 stopped. | focus: 1
step: 3. Stop | On the last node Stop, check the boundary. If the limit is 0 the loop never runs and you will not see the livelock shape. | focus: 2
:::

Separate the word from the effect. The word is Two passes then stop. The effect on the sample is next. The limit exists so the example finishes. In production a real rule should sit beside any limit. The print for order 12 and amount 100 says bows 2 stopped. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. If the limit is 0 the loop never runs and you will not see the livelock shape. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Two passes then stop must handle.

This program shows Two passes then stop with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java PoliteStop.java run
public class PoliteStop {
    public static void main(String[] args) {
        // Two polite passes are enough in this model. The loop then stops.
        int bows = 0;
        boolean bothWant = true;
        while (bothWant && bows < 2) {
            bows += 1;
            if (bows == 2) bothWant = false;
        }
        System.out.println("bows " + bows + " stopped order 12 amount 100");
    }
}
```

**Expected output**

```output
bows 2 stopped order 12 amount 100
```

### 4.2 Give one side the first right

:::steps
title: Give one side the first right
subtitle: Like Swiggy and Give one side the first right
nodes: Rule | One | Other
captions: order | keeps lock | waits
pill: ok | focus
step: 1. Rule | Put order 12 and amount 100 on the node Rule. Giving one side the first right is like a lock order. The other waits. They do not both step aside. | focus: 0
step: 2. One | Move to One and run the sample. Amount 100 for order 12 is written when one thread keeps the lock and the other stays in line. | focus: 1
step: 3. Other | On the last node Other, check the boundary. Making both equally polite feels kind and eats the progress. | focus: 2
:::

Hold the helper story to one order. Giving one side the first right is like a lock order. The other waits. They do not both step aside. Do the arithmetic or the status check out loud. Amount 100 for order 12 is written when one thread keeps the lock and the other stays in line. That concrete line is the whole point of studying Give one side the first right with amount 100.

Before you close the page, say the break without looking. Making both equally polite feels kind and eats the progress. Then say the success sample again: order 12, amount 100, under the name Give one side the first right. If either sentence is missing, the revision is not done. Keep the name Give one side the first right tied to order 12 and amount 100 so the revision stays concrete.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Each thread holds one lock and wants the other Both are in. | Each thread holds one lock and wants the other. Both are in wait.
line: Until someone releases a lock, the print is never reached. | Until someone releases a lock, the print is never reached.
line: The same order makes a line, not a circle The second thread. | The same order makes a line, not a circle. The second thread waits on A and does not grab B early.
line: The check compares both sequences If they are equal, it says safe. | The check compares both sequences. If they are equal, it says safe.
line: Yield means I dropped the lock so you can take it, and. | Yield means I dropped the lock so you can take it, and you did the same thing.
line: Progress means the amount was written Trying is not progress. | Progress means the amount was written. Trying is not progress.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The deadlock circle.** Two locks in opposite order means this in plain words. Each thread holds one lock and wants the other. Both are in wait. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. This circle can form before amount 100 for order 12 is written. If you cannot recompute that by hand, the definition is still foggy.
- **2. Lock order.** Read this as a bug you want to prevent. The same order makes a line, not a circle. The second thread waits on A and does not grab B early. The safe walk uses order 12 and amount 100. Amount 100 for order 12 is written only after both locks are taken in that order. That is A then B with the numbers still visible, not a definition floating alone.
- **3. Livelock.** A reviewer asks what Both sides step aside changes for a single request. Yield means I dropped the lock so you can take it, and you did the same thing. You answer with the sample, not with a diagram full of arrows. The work for order 12 and amount 100 does not start because both sides keep stepping aside. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. How to stop the bow.** Separate the word from the effect. The word is Two passes then stop. The effect on the sample is next. The limit exists so the example finishes. In production a real rule should sit beside any limit. The print for order 12 and amount 100 says bows 2 stopped. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Two locks in opposite order using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: Each thread holds one lock and wants the other. Both are in wait. Sample: This circle can form before amount 100 for order 12 is written.

1. Write the inputs: order id 12 and amount 100. The node Hold holds that sample.
2. Apply the rule: Each thread holds one lock and wants the other. Both are in wait.
3. Compute the sample result: This circle can form before amount 100 for order 12 is written.
4. After that, write the boundary: A circle can also form with three locks. Two is only the smallest example.

**Edges:** Boundary: A circle can also form with three locks. Two is only the smallest example. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Nobody moves forward. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Until someone releases a lock, the print is never reached. Sample: The println of amount 100 for order 12 never runs inside the circle.

1. Write the inputs: order id 12 and amount 100. The node A waits holds that sample.
2. Apply the rule: Until someone releases a lock, the print is never reached.
3. Compute the sample result: The println of amount 100 for order 12 never runs inside the circle.
4. After that, write the boundary: That is why this page does not run the circle. That program would not return.

**Edges:** Boundary: That is why this page does not run the circle. That program would not return. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does A then B change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: The same order makes a line, not a circle. The second thread waits on A and does not grab B early. Sample: Amount 100 for order 12 is written only after both locks are taken in that order.

1. Write the inputs: order id 12 and amount 100. The node A holds that sample.
2. Apply the rule: The same order makes a line, not a circle. The second thread waits on A and does not grab B early.
3. Compute the sample result: Amount 100 for order 12 is written only after both locks are taken in that order.
4. After that, write the boundary: If one place still takes B first, the circle comes back.

**Edges:** Boundary: If one place still takes B first, the circle comes back. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk A check that says safe by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: The check compares both sequences. If they are equal, it says safe. Sample: The output says safe with order 12 and amount 100 when both sides are A then B.

1. Write the inputs: order id 12 and amount 100. The node Left holds that sample.
2. Apply the rule: The check compares both sequences. If they are equal, it says safe.
3. Compute the sample result: The output says safe with order 12 and amount 100 when both sides are A then B.
4. After that, write the boundary: This check does not break a circle that is already running. It stops new code from using the wrong order.

**Edges:** Boundary: This check does not break a circle that is already running. It stops new code from using the wrong order. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Both sides step aside, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: Yield means I dropped the lock so you can take it, and you did the same thing. Sample: The work for order 12 and amount 100 does not start because both sides keep stepping aside.

1. Write the inputs: order id 12 and amount 100. The node Want holds that sample.
2. Apply the rule: Yield means I dropped the lock so you can take it, and you did the same thing.
3. Compute the sample result: The work for order 12 and amount 100 does not start because both sides keep stepping aside.
4. After that, write the boundary: The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs.

**Edges:** Boundary: The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach No progress to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Progress means the amount was written. Trying is not progress. Sample: Amount 100 for order 12 is not written until one side stays and keeps the lock.

1. Write the inputs: order id 12 and amount 100. The node Try holds that sample.
2. Apply the rule: Progress means the amount was written. Trying is not progress.
3. Compute the sample result: Amount 100 for order 12 is not written until one side stays and keeps the lock.
4. After that, write the boundary: Retry without a limit turns livelock into a long race.

**Edges:** Boundary: Retry without a limit turns livelock into a long race. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Deadlock and livelock. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Swiggy.

## Q&A

:::qa
What is A then B, in one definition a fresher can repeat?
---
The same order makes a line, not a circle. The second thread waits on A and does not grab B early. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 is written only after both locks are taken in that order. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If one place still takes B first, the circle comes back. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run A check that says safe on order 12 with amount 100?
---
The check compares both sequences. If they are equal, it says safe. The sample for this answer is order 12 with amount 100. The output says safe with order 12 and amount 100 when both sides are A then B. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. This check does not break a circle that is already running. It stops new code from using the wrong order. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Both sides step aside?
---
Yield means I dropped the lock so you can take it, and you did the same thing. The sample for this answer is order 12 with amount 100. The work for order 12 and amount 100 does not start because both sides keep stepping aside. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. The CPU looks busy in livelock. In deadlock the CPU looks asleep. That difference helps in logs. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for No progress?
---
Progress means the amount was written. Trying is not progress. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 is not written until one side stays and keeps the lock. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Retry without a limit turns livelock into a long race. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Two locks in opposite order?
---
Each thread holds one lock and wants the other. Both are in wait. The sample for this answer is order 12 with amount 100. This circle can form before amount 100 for order 12 is written. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A circle can also form with three locks. Two is only the smallest example. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Nobody moves forward, and why those numbers?
---
Until someone releases a lock, the print is never reached. The sample for this answer is order 12 with amount 100. The println of amount 100 for order 12 never runs inside the circle. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. That is why this page does not run the circle. That program would not return. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

