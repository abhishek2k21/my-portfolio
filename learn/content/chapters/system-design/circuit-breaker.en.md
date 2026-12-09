---
title: Circuit breaker
slug: circuit-breaker
section: system-design
description: Three failures open the breaker, and half-open allows only one trial.
tags: [breaker, failure, half-open]
template: concept
code: java
---

## Why it matters

Calling a slow program again and again puts the other threads into the same wait. After too many failures, stop calling for a while instead of piling on. An interviewer wants the three states, and asks why the call stops after failure. Where you'll see this in a real job: if the payment call fails, search should not get stuck in that same wait. This lesson assumes that three failures make the program print 1. Half-open allows one trial, and that also prints 1. Do not read these numbers as a measured graph from a company.

## Definition

A circuit breaker means that after too many failures, you stop calling for a while instead of piling on. It is a small state machine in front of the call. In closed, the call goes through and failures are counted. In open, you do not call the dependency, and you fail at once. The dependency is the other program you call. In half-open, only one trial goes through, so a crowd does not land on a program that is just getting up.

A tiny example: three failures, print 1. If the half-open flag is 1, the trials are 1 too. A loop of 2 would print 0, because 2 is less than 3.

## How it works

### Closed

In closed, the call reaches the dependency. Each failure raises the counter. `OpenAfter` starts failures at 0 and the loop raises it three times. After three, `failures >= 3` is true, so the program prints 1. In this lesson 1 means the breaker opened. 0 would mean stay closed. You are looking at a threshold of 3 because that is this file's input. It is not a production SLO.

On success a real breaker sets the count back to 0. This small program does not show the success path. It only shows the decision to open. If you run the loop 2 times, 2 >= 3 is false, and the print is 0. Three has to be complete.

A timeout is a failure too, or a slow call never returns and the thread stays in the wait. The breaker helps when the call stops and the failure is counted. Without a timeout the pool can fill even in closed. Remember this: open helps after you have already given up on the call.

### Open

Open means do not send the call now. You give a fallback, or a plain error, with no wait on the dependency. Threads do not sit there until the timeout. That is the reason for the breaker. A tight retry loop during open is the same damage you wanted to stop. A retry means try again after a failure. You can write the failure in a log. You do not make the call.

A timer, which is not in this program, later moves the state to half-open. A short timer sends you back to a host that is getting up. A long timer shows users the fallback for longer. Both are lesson choices. No timer runs in these files, so the output stays stable.

### Half-open

Half-open allows one trial. `HalfOpenTrial` keeps `open` at 1. `open == 1` is true, trials is 1, and the print is 1. If the flag were 0, trials would be 0, which means no trial. The comment says the same thing: one trial while half open.

If that one trial passes, the state becomes closed and the count is 0. If it fails, the state opens again. If you send more than one trial, the host that just got up receives the same crowd that knocked it down. That is why half-open is one door, not a new flood.

The other callers wait for that one trial's result, or they take the fallback. They do not become trials themselves. That is the difference between half-open and closed. In closed every call goes. In half-open the count is 1, in this lesson.

| | closed | open | half-open |
| --- | --- | --- | --- |
| Call | It reaches the dependency | The call stops, fallback or error | Only one trial |
| Failure | The count rises | A new call does not raise it | A failed trial opens again |
| Lesson print | 1 after three, meaning open | Already open, do not call | Flag 1 means trials 1 |
| Thread | It may wait for a reply | No wait, an immediate answer | One caller tries |
| Mistake | Not counting a timeout hides a slow call | A tight retry while open | Many trials at once |

Which state do you pick? You do not pick it. The machine runs. Three failures move closed to open. Then one trial runs half-open. Pass goes closed, fail goes open. Do not memorize 3 and 1 as if a company measured them. Change the threshold and the 1 from `OpenAfter` can become 0. Change the one half-open trial into 5 and the recovering host is under pressure again. These are lesson inputs.

Do not make the fallback a lie. An empty cart is fine when payment is down. Confirming a seat is not fine, because the seat was not granted. The open state must not write a fake success.

## Example

First three failures. Then one trial while half-open. Both programs print 1, for different reasons.

```java OpenAfter.java run
public class OpenAfter {
    public static void main(String[] args) {
        // three failures open the breaker
        int failures = 0;
        for (int i = 0; i < 3; i++) failures++;
        System.out.println(failures >= 3 ? 1 : 0);
    }
}
```

**Expected output**

```output
1
```

```java HalfOpenTrial.java run
public class HalfOpenTrial {
    public static void main(String[] args) {
        // one trial is allowed while half open
        int open = 1;
        int trials = open == 1 ? 1 : 0;
        System.out.println(trials);
    }
}
```

**Expected output**

```output
1
```

In `OpenAfter` the loop runs `i` through 0, 1, and 2. Failures rises each time, and the end is 3. 3 >= 3 is true, so the print is 1. That 1 does not print the name of a state. It is a yes: the threshold is complete, and the breaker is open. `HalfOpenTrial` does not count failures. It only says that a half-open flag of 1 means trials is 1. The two 1s look the same, and the meaning is different. The first is the signal that it opened. The second is the count of allowed trials.

Read them together. First three failures, print 1, now open. Later half-open, print 1, one trial. You do not add a hundred retries in the middle. The lesson is only that much.

## Common mistakes

- Running a tight retry in the open state, which erases the point of the breaker.
- Calling three failures a measured threshold from a company.
- Sending many trials at once while half-open.
- Not counting a timeout as a failure, so a slow call stays stuck in closed.
- Writing a fake success in the open fallback, such as a seat that was granted.
- Sharing one breaker across two different dependencies.

## Summary

- **Breaker.** After too many failures, stop calling for a while instead of piling on.
- **Closed.** The call goes through, and after three failures this lesson prints 1 and calls that open.
- **Open.** You do not call the dependency. The fallback or the error comes at once.
- **Half-open.** One trial is allowed. With flag 1 the program prints trials 1.
- **Assumption.** 3 and 1 are lesson inputs. They are not a measured graph from a company. Two failures print 0.

## Practice

1. What does `OpenAfter` print on three failures, and what does 1 mean?

:::answer
1. The loop takes failures to 3, and 3 >= 3 is true. 1 means the breaker opened. This is not a company's outage count. A loop of 2 would print 0, because 2 >= 3 is false.
:::

2. If the half-open flag is 1, how many trials are allowed?

:::answer
1. `HalfOpenTrial` sets trials to 1 when `open == 1` and prints 1. If the flag were 0, trials would be 0. More than one trial brings the same crowd back onto a host that is recovering.
:::

## Interview Q&A

:::qa
What is the difference between closed, open, and half-open?
---
A circuit breaker stops calling for a while after too many failures, instead of piling on. In closed every call reaches the dependency and the failure count rises. After three failures the program in this lesson prints 1, which means open. In open you do not send the call, and you return a fallback or an error at once, so threads do not get stuck in the wait. In half-open only one trial goes. Pass goes closed, fail goes open again. The three states do different work. Remembering the names is not the work.
:::

:::qa
Why do you stop the call in the open state?
---
Because a retry against a failing program holds the threads. A retry means try again after a failure. Users who are searching, or doing some other work, can get stuck in that wait if the pool is shared. The open answer is immediate. You do not sit through the dependency's timeout. A tight retry during open makes the breaker useless. The call goes back when one half-open trial shows that the host is answering.
:::

:::qa
Why not more than one trial while half-open?
---
The host just got up. If a hundred callers go at once, the same load comes back that knocked it down before. In this lesson the flag is 1 and trials is 1, and the program prints 1. The other callers wait for that one result or take the fallback. They do not become trials themselves. If the one trial fails, the state stays open. If it passes, the state is closed, and normal calls start again.
:::

:::qa
Are three failures a production measurement?
---
No. This is the lesson input in this file. `OpenAfter` raises the loop three times and prints 1 because 3 >= 3. If you set the threshold to 5, this same program prints 0 until the loop is 5. A loop of two prints 0, because 2 >= 3 is false. In an interview say this: the state machine is closed, open, and half-open, and the threshold is an assumption that changes the print when it changes. Do not claim that a company measured three.
:::
