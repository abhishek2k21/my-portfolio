---
title: "wait and notify"
slug: wait-notify
section: java-concurrency
description: "Learn wait and notify by tracing order 12 and amount 100, where a flag keeps a signal from getting lost."
tags: [wait, notify, condition]
---

## Introduction

wait and notify is a rule you should be able to say out loud in a backend interview. wait puts a thread to sleep after releasing the lock until someone calls notify. notify wakes a thread sleeping on that lock. A picture that helps: stay at the counter until the slip says ready. Do not trust only the shout. Read the slip. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: The condition, The flag, The while loop, and notify and notifyAll. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: if notify happens before wait and there is no flag, the signal is lost and a later wait can sleep forever. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. The condition

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: The condition
subtitle: Like IRCTC showing the amount for order 12 becoming ready
nodes: Wait | Set | Go
captions: sleep | 100 | print
pill: ok | focus
step: 1. Wait | Put order 12 and amount 100 on the node Wait. You wait because the condition is false right now. You move on when it becomes true. | focus: 0
step: 2. Set | Move to Set and run the sample. Order 12 is printed only after amount 100 is in the box. | focus: 1
step: 3. Go | On the last node Go, check the boundary. Do not leave the condition only in a comment. Make it a variable so both threads read the same fact. | focus: 2
:::

Learn the rule by executing it once. The condition is the fact you are waiting for, such as the amount already being set. The execution is small on purpose: order 12, amount 100. The worker writes amount 100, sets ready to true, and then main prints order 12. After that execution, The condition is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Calling wait outside synchronized throws IllegalMonitorStateException. If you describe only the green case, a reviewer will ask what The condition does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise. Keep the name The condition tied to order 12 and amount 100 so the revision stays concrete.

### 1.1 Until the amount is set

:::steps
title: Until the amount is set
subtitle: Like IRCTC and Until the amount is set
nodes: Wait | Set | Go
captions: sleep | 100 | print
pill: ok | focus
step: 1. Wait | Put order 12 and amount 100 on the node Wait. You wait because the condition is false right now. You move on when it becomes true. | focus: 0
step: 2. Set | Move to Set and run the sample. Order 12 is printed only after amount 100 is in the box. | focus: 1
step: 3. Go | On the last node Go, check the boundary. Do not leave the condition only in a comment. Make it a variable so both threads read the same fact. | focus: 2
:::

Until the amount is set means this in plain words. You wait because the condition is false right now. You move on when it becomes true. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 is printed only after amount 100 is in the box. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Until the amount is set is the case people skip. Do not leave the condition only in a comment. Make it a variable so both threads read the same fact. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

This program shows Until the amount is set with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java WaitForAmount.java run
public class WaitForAmount {
    public static void main(String[] args) throws Exception {
        // The flag closes the missed-signal gap, so main never waits forever.
        final Object lock = new Object();
        final int[] amount = {0};
        final boolean[] ready = {false};
        Thread worker = new Thread(() -> {
            synchronized (lock) {
                amount[0] = 100;
                ready[0] = true;
                lock.notifyAll();
            }
        });
        worker.start();
        synchronized (lock) {
            while (!ready[0]) {
                lock.wait();
            }
        }
        worker.join();
        System.out.println("order 12 amount " + amount[0]);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

### 1.2 Inside the lock

:::steps
title: Inside the lock
subtitle: Like IRCTC and Inside the lock
nodes: Sync | Wait | Release
captions: hold lock | sleep | others enter
pill: ok | focus
step: 1. Sync | Put order 12 and amount 100 on the node Sync. wait releases the lock, or the notifier can never enter and both sides stop forever. | focus: 0
step: 2. Wait | Move to Wait and run the sample. The worker for order 12 can write amount 100 only if main releases the lock by waiting. | focus: 1
step: 3. Release | On the last node Release, check the boundary. notify does not release the lock immediately. It releases the lock at the end of the synchronized block. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The worker for order 12 can write amount 100 only if main releases the lock by waiting. Call this part Inside the lock. wait releases the lock, or the notifier can never enter and both sides stop forever. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. notify does not release the lock immediately. It releases the lock at the end of the synchronized block. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Inside the lock unfinished if you skip that line.

## 2. The flag

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: The flag
subtitle: Like IRCTC showing the signal for order 12 arriving first
nodes: Set | Notify | Flag
captions: true | shout | still true
pill: ok | focus
step: 1. Set | Put order 12 and amount 100 on the node Set. The flag lives on the heap. A thread that arrives after notify can still read the flag. | focus: 0
step: 2. Notify | Move to Notify and run the sample. The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Flag | On the last node Flag, check the boundary. Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock. | focus: 2
:::

Hold the helper story to one order. A flag remembers the condition. If the shout happened while nobody was listening, the flag is still true. Do the arithmetic or the status check out loud. The sender sets ready first and is joined, then main sees the signal already arrived for order 12. Keep order 12 and amount 100 as the sample beside this case. That concrete line is the whole point of studying The flag with amount 100.

Before you close the page, say the break without looking. Trusting only notify with no flag lets a late waiter sleep forever. Then say the success sample again: order 12, amount 100, under the name The flag. If either sentence is missing, the revision is not done. Keep the name The flag tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 Remember the signal

:::steps
title: Remember the signal
subtitle: Like IRCTC and Remember the signal
nodes: Set | Notify | Flag
captions: true | shout | still true
pill: ok | focus
step: 1. Set | Put order 12 and amount 100 on the node Set. The flag lives on the heap. A thread that arrives after notify can still read the flag. | focus: 0
step: 2. Notify | Move to Notify and run the sample. The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Flag | On the last node Flag, check the boundary. Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock. | focus: 2
:::

Read this as a bug you want to prevent. The flag lives on the heap. A thread that arrives after notify can still read the flag. The safe walk uses order 12 and amount 100. The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case. That is Remember the signal with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock. Keep amount 100 as the good input for Remember the signal, then show the input that must not follow the same branch. That pair is the answer.

This program shows Remember the signal with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java FlagBeforeWait.java run
public class FlagBeforeWait {
    public static void main(String[] args) throws Exception {
        // join the sender first. The flag is already true, so main does not call wait.
        final Object lock = new Object();
        final boolean[] sent = {false};
        Thread sender = new Thread(() -> {
            synchronized (lock) {
                sent[0] = true;
                lock.notifyAll();
            }
        });
        sender.start();
        sender.join();
        synchronized (lock) {
            if (!sent[0]) lock.wait(1);
        }
        System.out.println(sent[0] ? "order 12 got signal" : "missed");
    }
}
```

**Expected output**

```output
order 12 got signal
```

### 2.2 A missed signal

:::steps
title: A missed signal
subtitle: Like IRCTC and A missed signal
nodes: Notify | Nobody | Lost
captions: too early | not waiting | gone
pill: ok | focus
step: 1. Notify | Put order 12 and amount 100 on the node Notify. A missed signal happens when notify runs while nobody is in wait, and there is no flag. | focus: 0
step: 2. Nobody | Move to Nobody and run the sample. If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep. | focus: 1
step: 3. Lost | On the last node Lost, check the boundary. Hiding this bug with a timeout only makes the test slow. The flag is the real fix. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep. On the right write the name A missed signal. A missed signal happens when notify runs while nobody is in wait, and there is no flag. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Hiding this bug with a timeout only makes the test slow. The flag is the real fix. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A missed signal.

## 3. The while loop

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: The while loop
subtitle: Like IRCTC showing waiting again until order 12 is ready
nodes: Wake | Check | Maybe wait
captions: up | still false | sleep again
pill: ok | focus
step: 1. Wake | Put order 12 and amount 100 on the node Wake. The loop exists because waking up is not a guarantee that the condition is true. | focus: 0
step: 2. Check | Move to Check and run the sample. If you wake without amount 100 for order 12, wait again. | focus: 1
step: 3. Maybe wait | On the last node Maybe wait, check the boundary. Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. While ready is false, main for order 12 keeps waiting. The loop ends after amount 100 arrives. Call this part The while loop. After wait, check the condition again. A spurious wakeup or the wrong notify can wake you too early. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Using if and waiting once is wrong, because the condition can be false again after you wake. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The while loop unfinished if you skip that line.

### 3.1 Check after waking

:::steps
title: Check after waking
subtitle: Like IRCTC and Check after waking
nodes: Wake | Check | Maybe wait
captions: up | still false | sleep again
pill: ok | focus
step: 1. Wake | Put order 12 and amount 100 on the node Wake. The loop exists because waking up is not a guarantee that the condition is true. | focus: 0
step: 2. Check | Move to Check and run the sample. If you wake without amount 100 for order 12, wait again. | focus: 1
step: 3. Maybe wait | On the last node Maybe wait, check the boundary. Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait. | focus: 2
:::

A reviewer asks what Check after waking changes for a single request. The loop exists because waking up is not a guarantee that the condition is true. You answer with the sample, not with a diagram full of arrows. If you wake without amount 100 for order 12, wait again. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Check after waking. Then apply this break: Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait. Both checks belong in the spoken answer.

### 3.2 if is not enough

:::steps
title: if is not enough
subtitle: Like IRCTC and if is not enough
nodes: if | Wake | Wrong
captions: once | early | continue
pill: ok | focus
step: 1. if | Put order 12 and amount 100 on the node if. if checks once. If the condition is false the next time, you move forward by mistake. | focus: 0
step: 2. Wake | Move to Wake and run the sample. Moving on before amount 100 for order 12 prints the wrong total. | focus: 1
step: 3. Wrong | On the last node Wrong, check the boundary. while true with no condition never has to stop. The condition must be the flag. | focus: 2
:::

Learn the rule by executing it once. if checks once. If the condition is false the next time, you move forward by mistake. The execution is small on purpose: order 12, amount 100. Moving on before amount 100 for order 12 prints the wrong total. After that execution, if is not enough is a thing you did, not a heading you memorised.

The failure mode is part of the feature. while true with no condition never has to stop. The condition must be the flag. If you describe only the green case, a reviewer will ask what if is not enough does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. notify and notifyAll

:::company
name: IRCTC
url: https://www.irctc.co.in/
hi: IRCTC ke ek seekhne wale scene mein a system like IRCTC could wait for a flag without sleeping forever. Yeh IRCTC ka private number nahi hai, kyunki andar ka design humein pata nahi, aur wait aur notify sirf padhai ka example hai.
en: In a public learning example, a system like IRCTC could wait for a flag without sleeping forever. This is not a private number and not an internal design from IRCTC.
:::

:::steps
title: notify and notifyAll
subtitle: Like IRCTC showing several waiters for order 12
nodes: One | Notify | Awake
captions: single | enough | that one
pill: ok | focus
step: 1. One | Put order 12 and amount 100 on the node One. When you know only one thread is waiting, notify can be enough. | focus: 0
step: 2. Notify | Move to Notify and run the sample. If only main is waiting for amount 100 on order 12, one notify wakes it. | focus: 1
step: 3. Awake | On the last node Awake, check the boundary. If you add a second waiter later and keep notify, the bug arrives quietly. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. When amount 100 for order 12 is ready, notifyAll gives every reader a chance to check the condition. On the right write the name notify and notifyAll. notify wakes one waiter, and which one is not guaranteed. notifyAll wakes every waiter. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If notify wakes the wrong waiter and that waiter does not wait again, the right waiter stays asleep. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain notify and notifyAll.

### 4.1 One waiter

:::steps
title: One waiter
subtitle: Like IRCTC and One waiter
nodes: One | Notify | Awake
captions: single | enough | that one
pill: ok | focus
step: 1. One | Put order 12 and amount 100 on the node One. When you know only one thread is waiting, notify can be enough. | focus: 0
step: 2. Notify | Move to Notify and run the sample. If only main is waiting for amount 100 on order 12, one notify wakes it. | focus: 1
step: 3. Awake | On the last node Awake, check the boundary. If you add a second waiter later and keep notify, the bug arrives quietly. | focus: 2
:::

Separate the word from the effect. The word is One waiter. The effect on the sample is next. When you know only one thread is waiting, notify can be enough. If only main is waiting for amount 100 on order 12, one notify wakes it. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. If you add a second waiter later and keep notify, the bug arrives quietly. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that One waiter must handle.

### 4.2 Many waiters

:::steps
title: Many waiters
subtitle: Like IRCTC and Many waiters
nodes: All | Wake | Recheck
captions: notifyAll | everyone | while loop
pill: ok | focus
step: 1. All | Put order 12 and amount 100 on the node All. notifyAll wakes everyone. Each waiter looks at its own condition again inside the while loop. | focus: 0
step: 2. Wake | Move to Wake and run the sample. On amount 100 for order 12 several readers wake, and only the one whose condition passes moves on. | focus: 1
step: 3. Recheck | On the last node Recheck, check the boundary. notifyAll looks expensive and is cheaper than the bug of waking the wrong waiter. | focus: 2
:::

Hold the helper story to one order. notifyAll wakes everyone. Each waiter looks at its own condition again inside the while loop. Do the arithmetic or the status check out loud. On amount 100 for order 12 several readers wake, and only the one whose condition passes moves on. That concrete line is the whole point of studying Many waiters with amount 100.

Before you close the page, say the break without looking. notifyAll looks expensive and is cheaper than the bug of waking the wrong waiter. Then say the success sample again: order 12, amount 100, under the name Many waiters. If either sentence is missing, the revision is not done. Keep the name Many waiters tied to order 12 and amount 100 so the revision stays concrete.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: You wait because the condition is false right now You move on. | You wait because the condition is false right now. You move on when it becomes true.
line: wait releases the lock, or the notifier can never enter and both. | wait releases the lock, or the notifier can never enter and both sides stop forever.
line: The flag lives on the heap A thread that arrives after notify. | The flag lives on the heap. A thread that arrives after notify can still read the flag.
line: A missed signal happens when notify runs while nobody is in wait,. | A missed signal happens when notify runs while nobody is in wait, and there is no flag.
line: The loop exists because waking up is not a guarantee that the. | The loop exists because waking up is not a guarantee that the condition is true.
line: if checks once If the condition is false the next time, you. | if checks once. If the condition is false the next time, you move forward by mistake.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The condition.** Until the amount is set means this in plain words. You wait because the condition is false right now. You move on when it becomes true. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 is printed only after amount 100 is in the box. If you cannot recompute that by hand, the definition is still foggy.
- **2. The flag.** Read this as a bug you want to prevent. The flag lives on the heap. A thread that arrives after notify can still read the flag. The safe walk uses order 12 and amount 100. The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case. That is Remember the signal with the numbers still visible, not a definition floating alone.
- **3. The while loop.** A reviewer asks what Check after waking changes for a single request. The loop exists because waking up is not a guarantee that the condition is true. You answer with the sample, not with a diagram full of arrows. If you wake without amount 100 for order 12, wait again. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. notify and notifyAll.** Separate the word from the effect. The word is One waiter. The effect on the sample is next. When you know only one thread is waiting, notify can be enough. If only main is waiting for amount 100 on order 12, one notify wakes it. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Until the amount is set using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: You wait because the condition is false right now. You move on when it becomes true. Sample: Order 12 is printed only after amount 100 is in the box.

1. Write the inputs: order id 12 and amount 100. The node Wait holds that sample.
2. Apply the rule: You wait because the condition is false right now. You move on when it becomes true.
3. Compute the sample result: Order 12 is printed only after amount 100 is in the box.
4. After that, write the boundary: Do not leave the condition only in a comment. Make it a variable so both threads read the same fact.

**Edges:** Boundary: Do not leave the condition only in a comment. Make it a variable so both threads read the same fact. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Inside the lock. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: wait releases the lock, or the notifier can never enter and both sides stop forever. Sample: The worker for order 12 can write amount 100 only if main releases the lock by waiting.

1. Write the inputs: order id 12 and amount 100. The node Sync holds that sample.
2. Apply the rule: wait releases the lock, or the notifier can never enter and both sides stop forever.
3. Compute the sample result: The worker for order 12 can write amount 100 only if main releases the lock by waiting.
4. After that, write the boundary: notify does not release the lock immediately. It releases the lock at the end of the synchronized block.

**Edges:** Boundary: notify does not release the lock immediately. It releases the lock at the end of the synchronized block. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Remember the signal change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: The flag lives on the heap. A thread that arrives after notify can still read the flag. Sample: The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Set holds that sample.
2. Apply the rule: The flag lives on the heap. A thread that arrives after notify can still read the flag.
3. Compute the sample result: The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock.

**Edges:** Boundary: Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk A missed signal by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: A missed signal happens when notify runs while nobody is in wait, and there is no flag. Sample: If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep.

1. Write the inputs: order id 12 and amount 100. The node Notify holds that sample.
2. Apply the rule: A missed signal happens when notify runs while nobody is in wait, and there is no flag.
3. Compute the sample result: If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep.
4. After that, write the boundary: Hiding this bug with a timeout only makes the test slow. The flag is the real fix.

**Edges:** Boundary: Hiding this bug with a timeout only makes the test slow. The flag is the real fix. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Check after waking, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The loop exists because waking up is not a guarantee that the condition is true. Sample: If you wake without amount 100 for order 12, wait again.

1. Write the inputs: order id 12 and amount 100. The node Wake holds that sample.
2. Apply the rule: The loop exists because waking up is not a guarantee that the condition is true.
3. Compute the sample result: If you wake without amount 100 for order 12, wait again.
4. After that, write the boundary: Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait.

**Edges:** Boundary: Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach if is not enough to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: if checks once. If the condition is false the next time, you move forward by mistake. Sample: Moving on before amount 100 for order 12 prints the wrong total.

1. Write the inputs: order id 12 and amount 100. The node if holds that sample.
2. Apply the rule: if checks once. If the condition is false the next time, you move forward by mistake.
3. Compute the sample result: Moving on before amount 100 for order 12 prints the wrong total.
4. After that, write the boundary: while true with no condition never has to stop. The condition must be the flag.

**Edges:** Boundary: while true with no condition never has to stop. The condition must be the flag. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on wait and notify. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for IRCTC.

## Q&A

:::qa
What is Remember the signal, in one definition a fresher can repeat?
---
The flag lives on the heap. A thread that arrives after notify can still read the flag. The sample for this answer is order 12 with amount 100. The sender for order 12 sets the signal true, so the later side does not call wait at all. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Reading and writing the flag outside the lock can bring a visibility bug. Keep both inside the lock. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run A missed signal on order 12 with amount 100?
---
A missed signal happens when notify runs while nobody is in wait, and there is no flag. The sample for this answer is order 12 with amount 100. If amount 100 for order 12 is already set and you still enter wait without reading a flag, you can sleep. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Hiding this bug with a timeout only makes the test slow. The flag is the real fix. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Check after waking?
---
The loop exists because waking up is not a guarantee that the condition is true. The sample for this answer is order 12 with amount 100. If you wake without amount 100 for order 12, wait again. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Forgetting wait inside the loop burns CPU while ready is false. That is a spin, not a wait. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for if is not enough?
---
if checks once. If the condition is false the next time, you move forward by mistake. The sample for this answer is order 12 with amount 100. Moving on before amount 100 for order 12 prints the wrong total. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. while true with no condition never has to stop. The condition must be the flag. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Until the amount is set?
---
You wait because the condition is false right now. You move on when it becomes true. The sample for this answer is order 12 with amount 100. Order 12 is printed only after amount 100 is in the box. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not leave the condition only in a comment. Make it a variable so both threads read the same fact. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Inside the lock, and why those numbers?
---
wait releases the lock, or the notifier can never enter and both sides stop forever. The sample for this answer is order 12 with amount 100. The worker for order 12 can write amount 100 only if main releases the lock by waiting. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. notify does not release the lock immediately. It releases the lock at the end of the synchronized block. Do not invent a private number or an internal design for IRCTC, because you do not have that data. You may say that a system like IRCTC could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

