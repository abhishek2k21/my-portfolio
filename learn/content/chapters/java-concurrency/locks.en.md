---
title: Locks
slug: locks
section: java-concurrency
description: "Learn ReentrantLock by tracing order 12 and amount 100, with unlock in finally and the same thread locking twice."
tags: [reentrantlock, unlock, finally]
---

## Introduction

Locks is a rule you should be able to say out loud in a backend interview. A lock is an object that gives shared code to one thread. Reentrant means that same thread can lock again without getting stuck. A picture that helps: if one person closes the door twice, that person must open it twice. Everyone else stays outside until then. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: ReentrantLock, Unlock in finally, tryLock, and Fairness in plain words. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: if you forget unlock, other threads wait on the lock forever, even after an exception. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. ReentrantLock

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: ReentrantLock
subtitle: Like Paytm showing the total for order 12 reaching 100 under a lock
nodes: Lock | Add | Unlock
captions: enter | 60 or 40 | leave
pill: ok | focus
step: 1. Lock | Put order 12 and amount 100 on the node Lock. lock is the permission to enter. unlock is giving that permission back. | focus: 0
step: 2. Add | Move to Add and run the sample. On order 12, 60 and 40 are added inside the lock and the printed total is 100. | focus: 1
step: 3. Unlock | On the last node Unlock, check the boundary. Calling unlock twice after one lock can throw an error because you do not hold it. | focus: 2
:::

Learn the rule by executing it once. ReentrantLock is an explicit lock. You call lock and you call unlock. It does not end automatically the way synchronized does. The execution is small on purpose: order 12, amount 100. Two threads add 60 and 40, and the total for order 12 is 100. After that execution, ReentrantLock is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If an exception arrives after lock and unlock never runs, the lock stays stuck. If you describe only the green case, a reviewer will ask what ReentrantLock does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 lock and unlock

:::steps
title: lock and unlock
subtitle: Like Paytm and lock and unlock
nodes: Lock | Add | Unlock
captions: enter | 60 or 40 | leave
pill: ok | focus
step: 1. Lock | Put order 12 and amount 100 on the node Lock. lock is the permission to enter. unlock is giving that permission back. | focus: 0
step: 2. Add | Move to Add and run the sample. On order 12, 60 and 40 are added inside the lock and the printed total is 100. | focus: 1
step: 3. Unlock | On the last node Unlock, check the boundary. Calling unlock twice after one lock can throw an error because you do not hold it. | focus: 2
:::

lock and unlock means this in plain words. lock is the permission to enter. unlock is giving that permission back. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12, 60 and 40 are added inside the lock and the printed total is 100. If you cannot recompute that by hand, the definition is still foggy.

The boundary for lock and unlock is the case people skip. Calling unlock twice after one lock can throw an error because you do not hold it. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

This program shows lock and unlock with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java LockTwoAdds.java run
public class LockTwoAdds {
    public static void main(String[] args) throws Exception {
        // ReentrantLock guards 60 plus 40 so the print is 100 after both joins.
        java.util.concurrent.locks.ReentrantLock lock = new java.util.concurrent.locks.ReentrantLock();
        int[] total = {0};
        Thread a = new Thread(() -> {
            lock.lock();
            try { total[0] += 60; }
            finally { lock.unlock(); }
        });
        Thread b = new Thread(() -> {
            lock.lock();
            try { total[0] += 40; }
            finally { lock.unlock(); }
        });
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("total " + total[0] + " order 12");
    }
}
```

**Expected output**

```output
total 100 order 12
```

### 1.2 How it differs from synchronized

:::steps
title: How it differs from synchronized
subtitle: Like Paytm and How it differs from synchronized
nodes: Explicit | Try | Fair
captions: unlock | optional | policy
pill: ok | focus
step: 1. Explicit | Put order 12 and amount 100 on the node Explicit. ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices. | focus: 0
step: 2. Try | Move to Try and run the sample. For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy. | focus: 1
step: 3. Fair | On the last node Fair, check the boundary. A fair lock can be slower. Turn it on only when the waiting order is a business rule. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy. Call this part How it differs from synchronized. ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A fair lock can be slower. Turn it on only when the waiting order is a business rule. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave How it differs from synchronized unfinished if you skip that line.

## 2. Unlock in finally

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Unlock in finally
subtitle: Like Paytm showing unlock for order 12 even when an exception fires
nodes: Try | Throw | Finally
captions: work | boom | unlock
pill: ok | focus
step: 1. Try | Put order 12 and amount 100 on the node Try. An exception does not unlock for you. You need finally. | focus: 0
step: 2. Throw | Move to Throw and run the sample. If a throw happens in the middle of amount 100 for order 12, unlock must still run. | focus: 1
step: 3. Finally | On the last node Finally, check the boundary. A new exception inside finally can hide the old one. Keep unlock simple. | focus: 2
:::

Hold the helper story to one order. finally is the block that runs whether or not an exception fires. Write unlock there. Do the arithmetic or the status check out loud. The lock for the sample around order 12 is taken twice, stays held after one unlock, and becomes free on the second unlock. Keep order 12 and amount 100 as the sample beside this case. That concrete line is the whole point of studying Unlock in finally with amount 100.

Before you close the page, say the break without looking. If you write unlock outside try, an exception will skip that line. Then say the success sample again: order 12, amount 100, under the name Unlock in finally. If either sentence is missing, the revision is not done. Keep the name Unlock in finally tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 Even on an exception

:::steps
title: Even on an exception
subtitle: Like Paytm and Even on an exception
nodes: Try | Throw | Finally
captions: work | boom | unlock
pill: ok | focus
step: 1. Try | Put order 12 and amount 100 on the node Try. An exception does not unlock for you. You need finally. | focus: 0
step: 2. Throw | Move to Throw and run the sample. If a throw happens in the middle of amount 100 for order 12, unlock must still run. | focus: 1
step: 3. Finally | On the last node Finally, check the boundary. A new exception inside finally can hide the old one. Keep unlock simple. | focus: 2
:::

Read this as a bug you want to prevent. An exception does not unlock for you. You need finally. The safe walk uses order 12 and amount 100. If a throw happens in the middle of amount 100 for order 12, unlock must still run. That is Even on an exception with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. A new exception inside finally can hide the old one. Keep unlock simple. Keep amount 100 as the good input for Even on an exception, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 Hold count

:::steps
title: Hold count
subtitle: Like Paytm and Hold count
nodes: Twice | One | Free
captions: hold 2 | still held | then free
pill: ok | focus
step: 1. Twice | Put order 12 and amount 100 on the node Twice. The hold count of a reentrant lock says how many times this thread has locked it. | focus: 0
step: 2. One | Move to One and run the sample. After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Free | On the last node Free, check the boundary. Do not treat one unlock as done when the method locked twice. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case. On the right write the name Hold count. The hold count of a reentrant lock says how many times this thread has locked it. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Do not treat one unlock as done when the method locked twice. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Hold count. Keep the name Hold count tied to order 12 and amount 100 so the revision stays concrete.

This program shows Hold count with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java LockHoldCount.java run
public class LockHoldCount {
    public static void main(String[] args) {
        // The same thread can lock twice. One unlock leaves it held. The second frees it.
        java.util.concurrent.locks.ReentrantLock lock = new java.util.concurrent.locks.ReentrantLock();
        lock.lock();
        lock.lock();
        System.out.println("hold " + lock.getHoldCount());
        lock.unlock();
        System.out.println("still " + lock.isLocked());
        lock.unlock();
        System.out.println("free " + lock.isHeldByCurrentThread() + " order 12");
    }
}
```

**Expected output**

```output
hold 2
still true
free false order 12
```

## 3. tryLock

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: tryLock
subtitle: Like Paytm showing order 12 not waiting forever for a lock
nodes: Try | False | Leave
captions: ask | busy | other path
pill: ok | focus
step: 1. Try | Put order 12 and amount 100 on the node Try. tryLock false means someone else holds the lock right now. You do not go to sleep. | focus: 0
step: 2. False | Move to False and run the sample. The screen for order 12 and amount 100 can show busy when the lock is not acquired. | focus: 1
step: 3. Leave | On the last node Leave, check the boundary. If you ignore false and write the shared field anyway, the lock no longer means anything. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. If tryLock returns false for order 12 and amount 100, tell the user busy. Do not wait forever. Call this part tryLock. tryLock tells you immediately or after a timeout whether the lock was acquired. If not, you can choose another path. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. tryLock returns true on the same thread because the lock is reentrant. That is not the false you get from another thread. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave tryLock unfinished if you skip that line.

### 3.1 Do not wait forever

:::steps
title: Do not wait forever
subtitle: Like Paytm and Do not wait forever
nodes: Try | False | Leave
captions: ask | busy | other path
pill: ok | focus
step: 1. Try | Put order 12 and amount 100 on the node Try. tryLock false means someone else holds the lock right now. You do not go to sleep. | focus: 0
step: 2. False | Move to False and run the sample. The screen for order 12 and amount 100 can show busy when the lock is not acquired. | focus: 1
step: 3. Leave | On the last node Leave, check the boundary. If you ignore false and write the shared field anyway, the lock no longer means anything. | focus: 2
:::

A reviewer asks what Do not wait forever changes for a single request. tryLock false means someone else holds the lock right now. You do not go to sleep. You answer with the sample, not with a diagram full of arrows. The screen for order 12 and amount 100 can show busy when the lock is not acquired. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Do not wait forever. Then apply this break: If you ignore false and write the shared field anyway, the lock no longer means anything. Both checks belong in the spoken answer. Keep the name Do not wait forever tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 True on the same thread

:::steps
title: True on the same thread
subtitle: Like Paytm and True on the same thread
nodes: Hold | Try | Count
captions: already in | true | plus one
pill: ok | focus
step: 1. Hold | Put order 12 and amount 100 on the node Hold. If the same thread already owns the lock, tryLock returns true and the hold count grows. | focus: 0
step: 2. Try | Move to Try and run the sample. A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows. | focus: 1
step: 3. Count | On the last node Count, check the boundary. Every true needs one unlock. Forget one and the outside thread cannot enter. | focus: 2
:::

Learn the rule by executing it once. If the same thread already owns the lock, tryLock returns true and the hold count grows. The execution is small on purpose: order 12, amount 100. A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows. After that execution, True on the same thread is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Every true needs one unlock. Forget one and the outside thread cannot enter. If you describe only the green case, a reviewer will ask what True on the same thread does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Fairness in plain words

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ke ek seekhne wale scene mein a system like Paytm could guard a total with a lock and always unlock. Yeh Paytm ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Locks sirf padhai ka example hai.
en: In a public learning example, a system like Paytm could guard a total with a lock and always unlock. This is not a private number and not an internal design from Paytm.
:::

:::steps
title: Fairness in plain words
subtitle: Like Paytm showing the waiting line for order 12
nodes: Arrive | Queue | Enter
captions: first | wait | oldest
pill: ok | focus
step: 1. Arrive | Put order 12 and amount 100 on the node Arrive. Fairness means the one who arrived first gets the lock first, so starvation drops. | focus: 0
step: 2. Queue | Move to Queue and run the sample. If waiters for order 12 line up for the lock around amount 100, fair mode picks the older one. | focus: 1
step: 3. Enter | On the last node Enter, check the boundary. Fairness is not business fairness. It is only the lock line, not payment priority. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. For the short critical section around amount 100 on order 12, unfair is often enough. On the right write the name Fairness in plain words. A fair lock lets the oldest waiter enter first. An unfair lock can let someone cut in. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A fair lock can lower throughput because the line is checked every time. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Fairness in plain words. Keep the name Fairness in plain words tied to order 12 and amount 100 so the revision stays concrete.

### 4.1 Order of the line

:::steps
title: Order of the line
subtitle: Like Paytm and Order of the line
nodes: Arrive | Queue | Enter
captions: first | wait | oldest
pill: ok | focus
step: 1. Arrive | Put order 12 and amount 100 on the node Arrive. Fairness means the one who arrived first gets the lock first, so starvation drops. | focus: 0
step: 2. Queue | Move to Queue and run the sample. If waiters for order 12 line up for the lock around amount 100, fair mode picks the older one. | focus: 1
step: 3. Enter | On the last node Enter, check the boundary. Fairness is not business fairness. It is only the lock line, not payment priority. | focus: 2
:::

Separate the word from the effect. The word is Order of the line. The effect on the sample is next. Fairness means the one who arrived first gets the lock first, so starvation drops. If waiters for order 12 line up for the lock around amount 100, fair mode picks the older one. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Fairness is not business fairness. It is only the lock line, not payment priority. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Order of the line must handle.

### 4.2 When unfair is fine

:::steps
title: When unfair is fine
subtitle: Like Paytm and When unfair is fine
nodes: Short | Fast | Unfair
captions: tiny block | more throughput | default
pill: ok | focus
step: 1. Short | Put order 12 and amount 100 on the node Short. Unfair is the default because a thread already on the CPU can finish quickly and leave. | focus: 0
step: 2. Fast | Move to Fast and run the sample. The add for order 12 and amount 100 is small, so an unfair lock stays reasonable. | focus: 1
step: 3. Unfair | On the last node Unfair, check the boundary. A long critical section plus unfair locking can leave some thread starving. | focus: 2
:::

Hold the helper story to one order. Unfair is the default because a thread already on the CPU can finish quickly and leave. Do the arithmetic or the status check out loud. The add for order 12 and amount 100 is small, so an unfair lock stays reasonable. That concrete line is the whole point of studying When unfair is fine with amount 100.

Before you close the page, say the break without looking. A long critical section plus unfair locking can leave some thread starving. Then say the success sample again: order 12, amount 100, under the name When unfair is fine. If either sentence is missing, the revision is not done. Keep the name When unfair is fine tied to order 12 and amount 100 so the revision stays concrete.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: lock is the permission to enter unlock is giving that permission back. | lock is the permission to enter. unlock is giving that permission back.
line: ReentrantLock can offer tryLock and an interruptible wait synchronized does not offer. | ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices.
line: An exception does not unlock for you You need finally. | An exception does not unlock for you. You need finally.
line: The hold count of a reentrant lock says how many times this. | The hold count of a reentrant lock says how many times this thread has locked it.
line: tryLock false means someone else holds the lock right now You do. | tryLock false means someone else holds the lock right now. You do not go to sleep.
line: If the same thread already owns the lock, tryLock returns true and. | If the same thread already owns the lock, tryLock returns true and the hold count grows.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. ReentrantLock.** lock and unlock means this in plain words. lock is the permission to enter. unlock is giving that permission back. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12, 60 and 40 are added inside the lock and the printed total is 100. If you cannot recompute that by hand, the definition is still foggy.
- **2. Unlock in finally.** Read this as a bug you want to prevent. An exception does not unlock for you. You need finally. The safe walk uses order 12 and amount 100. If a throw happens in the middle of amount 100 for order 12, unlock must still run. That is Even on an exception with the numbers still visible, not a definition floating alone.
- **3. tryLock.** A reviewer asks what Do not wait forever changes for a single request. tryLock false means someone else holds the lock right now. You do not go to sleep. You answer with the sample, not with a diagram full of arrows. The screen for order 12 and amount 100 can show busy when the lock is not acquired. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Fairness in plain words.** Separate the word from the effect. The word is Order of the line. The effect on the sample is next. Fairness means the one who arrived first gets the lock first, so starvation drops. If waiters for order 12 line up for the lock around amount 100, fair mode picks the older one. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain lock and unlock using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: lock is the permission to enter. unlock is giving that permission back. Sample: On order 12, 60 and 40 are added inside the lock and the printed total is 100.

1. Write the inputs: order id 12 and amount 100. The node Lock holds that sample.
2. Apply the rule: lock is the permission to enter. unlock is giving that permission back.
3. Compute the sample result: On order 12, 60 and 40 are added inside the lock and the printed total is 100.
4. After that, write the boundary: Calling unlock twice after one lock can throw an error because you do not hold it.

**Edges:** Boundary: Calling unlock twice after one lock can throw an error because you do not hold it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run How it differs from synchronized. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices. Sample: For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy.

1. Write the inputs: order id 12 and amount 100. The node Explicit holds that sample.
2. Apply the rule: ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices.
3. Compute the sample result: For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy.
4. After that, write the boundary: A fair lock can be slower. Turn it on only when the waiting order is a business rule.

**Edges:** Boundary: A fair lock can be slower. Turn it on only when the waiting order is a business rule. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Even on an exception change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: An exception does not unlock for you. You need finally. Sample: If a throw happens in the middle of amount 100 for order 12, unlock must still run.

1. Write the inputs: order id 12 and amount 100. The node Try holds that sample.
2. Apply the rule: An exception does not unlock for you. You need finally.
3. Compute the sample result: If a throw happens in the middle of amount 100 for order 12, unlock must still run.
4. After that, write the boundary: A new exception inside finally can hide the old one. Keep unlock simple.

**Edges:** Boundary: A new exception inside finally can hide the old one. Keep unlock simple. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Hold count by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: The hold count of a reentrant lock says how many times this thread has locked it. Sample: After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Twice holds that sample.
2. Apply the rule: The hold count of a reentrant lock says how many times this thread has locked it.
3. Compute the sample result: After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Do not treat one unlock as done when the method locked twice.

**Edges:** Boundary: Do not treat one unlock as done when the method locked twice. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Do not wait forever, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: tryLock false means someone else holds the lock right now. You do not go to sleep. Sample: The screen for order 12 and amount 100 can show busy when the lock is not acquired.

1. Write the inputs: order id 12 and amount 100. The node Try holds that sample.
2. Apply the rule: tryLock false means someone else holds the lock right now. You do not go to sleep.
3. Compute the sample result: The screen for order 12 and amount 100 can show busy when the lock is not acquired.
4. After that, write the boundary: If you ignore false and write the shared field anyway, the lock no longer means anything.

**Edges:** Boundary: If you ignore false and write the shared field anyway, the lock no longer means anything. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach True on the same thread to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: If the same thread already owns the lock, tryLock returns true and the hold count grows. Sample: A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows.

1. Write the inputs: order id 12 and amount 100. The node Hold holds that sample.
2. Apply the rule: If the same thread already owns the lock, tryLock returns true and the hold count grows.
3. Compute the sample result: A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows.
4. After that, write the boundary: Every true needs one unlock. Forget one and the outside thread cannot enter.

**Edges:** Boundary: Every true needs one unlock. Forget one and the outside thread cannot enter. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Locks. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Paytm.

## Q&A

:::qa
What is Even on an exception, in one definition a fresher can repeat?
---
An exception does not unlock for you. You need finally. The sample for this answer is order 12 with amount 100. If a throw happens in the middle of amount 100 for order 12, unlock must still run. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A new exception inside finally can hide the old one. Keep unlock simple. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Hold count on order 12 with amount 100?
---
The hold count of a reentrant lock says how many times this thread has locked it. The sample for this answer is order 12 with amount 100. After two locks the hold count is 2, after one unlock it is still held, and after the second it is free, with order 12 in the sample. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not treat one unlock as done when the method locked twice. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Do not wait forever?
---
tryLock false means someone else holds the lock right now. You do not go to sleep. The sample for this answer is order 12 with amount 100. The screen for order 12 and amount 100 can show busy when the lock is not acquired. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you ignore false and write the shared field anyway, the lock no longer means anything. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for True on the same thread?
---
If the same thread already owns the lock, tryLock returns true and the hold count grows. The sample for this answer is order 12 with amount 100. A second tryLock inside the method for order 12 does not stop the math on amount 100. The count grows. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Every true needs one unlock. Forget one and the outside thread cannot enter. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining lock and unlock?
---
lock is the permission to enter. unlock is giving that permission back. The sample for this answer is order 12 with amount 100. On order 12, 60 and 40 are added inside the lock and the printed total is 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Calling unlock twice after one lock can throw an error because you do not hold it. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for How it differs from synchronized, and why those numbers?
---
ReentrantLock can offer tryLock and an interruptible wait. synchronized does not offer those choices. The sample for this answer is order 12 with amount 100. For the small add of amount 100 on order 12, synchronized is enough. Take Lock when you need try or a fairness policy. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A fair lock can be slower. Turn it on only when the waiting order is a business rule. Do not invent a private number or an internal design for Paytm, because you do not have that data. You may say that a system like Paytm could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

