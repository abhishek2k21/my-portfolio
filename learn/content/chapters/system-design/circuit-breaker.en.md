---
title: Circuit breaker
slug: circuit-breaker
section: system-design
description: Three failures open the breaker, and half-open allows one trial.
tags: [breaker, failure, half-open]
template: concept
code: java
---

## Why it matters

Calling a failing dependency again and again parks the rest of your threads in the same wait. An interviewer asks for the three states, closed, open, and half-open, and asks why you stop the call after the failures. Where you will see this in a real job: a payment client is failing, and search should not sit in that same wait. The lesson assumption is that three failures open the breaker and the program prints 1. While half-open, one trial is allowed, and that program also prints 1. Do not treat these numbers as a measurement from a company.

## Definition

A circuit breaker is a small state machine in front of a call. Closed lets the call through and counts failures. Open means you do not call the dependency, and you fail fast. Half-open sends one trial, so a recovering service does not take a crowd.

Think of the fuse at home. The wire stays closed while the light works. After three trips you open the switch. Then you try one bulb, not the whole house.

A tiny example: three failures print 1. When the half-open flag is 1, the trial count is 1 too.

## How it works

### Closed

In the closed state the call reaches the dependency. Each failure raises a counter. `OpenAfter` starts failures at 0 and the loop adds one, three times. After that, `failures >= 3` is true, so the program prints 1. In this lesson, 1 means the breaker has opened. A 0 would mean it stays closed. You are looking at 3 because that is the input in this file. It is not a production target.

On success, a full breaker sends the count back to 0. This small program does not show the success path. It only shows the decision to open. If you ran the loop twice, 2 >= 3 would be false and the print would be 0. The three has to be complete.

A timeout is a failure too. Otherwise a slow call never returns and the thread stays in the wait. The breaker helps after you have given up on the call and counted it. Without a timeout, the pool can still fill while the state is closed. That pool belongs to a later idea, but keep this with you: open helps once you have stopped waiting.

### Open

Open means you do not send the call. You return a fallback, or a plain error, with no wait on the dependency. Threads do not sit there until a timeout. That is the reason the breaker exists. A tight retry loop during open is the damage you were trying to stop. You can write a failure in the log. You do not make the call.

A timer, which is not in this program, later moves the state to half-open. A short timer sends you back to a recovering host quickly. A long timer shows users the fallback for longer. Both are lesson choices. These files do not run a timer, so the output stays stable.

### Half-open

Half-open allows one trial. `HalfOpenTrial` sets `open` to 1. `open == 1` is true, trials is 1, and the print is 1. If the flag were 0, trials would be 0, which means no trial. The comment says the same thing: one trial is allowed while half open.

If that one trial passes, the state becomes closed and the count returns to 0. If it fails, the state is open again. Send more than one trial and the host that just stood up takes the same crowd that knocked it down. Half-open is one door, not a new flood.

Other callers wait for that one result, or they take the fallback. They do not become trials themselves. That is the difference between half-open and closed. In closed, every call goes. In half-open, the count is 1, on this lesson's terms.


| | closed | open | half-open |
| --- | --- | --- | --- |
| Call | It reaches the dependency | The call stops, fallback or error | Only one trial |
| Failure | The count rises | A new call does not raise it | A failed trial opens again |
| Lesson print | 1 after three, meaning open | Already open, do not call | Flag 1 means trials 1 |
| Thread | It may wait for a reply | No wait, an immediate answer | One caller tries |
| Mistake | Not counting a timeout hides a slow call | A tight retry while open | Many trials at once |

Which state do you pick? You do not pick it. The machine runs. Three failures move closed to open. Then one trial runs half-open. Pass goes closed, fail goes open. Do not memorize 3 and 1 as if a company measured them. Change the threshold and the 1 from `OpenAfter` can become 0. Change the one half-open trial into 5 and the recovering host is under pressure again. These are lesson inputs.

Do not make the fallback lie. An empty cart is fine when payment is down. Showing a confirmed seat is not fine, because the seat was not reserved. The open state must not write a false success.


## Example

First the three failures. Then the one half-open trial. Both programs print 1, for different reasons.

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

In `OpenAfter` the loop runs `i` through 0, 1, and 2. Each pass adds to failures, and the end value is 3. Because 3 >= 3, the print is 1. That 1 is not the name of a state on the page. It is a yes: the threshold was met, and the breaker is open. `HalfOpenTrial` does not count failures. It only says that when the half-open flag is 1, trials is 1. The two 1s look alike, and the meaning is different. The first is the signal to open. The second is the count of the allowed trial.

Read them as one story. First three failures, print 1, now open. Later half-open, print 1, one trial. You do not insert a hundred retries in the middle. The lesson stops there.


## Common mistakes

- Running a tight retry while the state is open, which erases the point of the breaker.
- Calling three failures a measured threshold from a company.
- Sending many trials at once while half-open.
- Not counting a timeout as a failure, so a slow call stays stuck in closed.
- Writing a false success into the open fallback, such as a seat that was confirmed.
- Sharing one breaker across two unrelated dependencies.

## Summary

- **Closed.** The call goes, and after three failures this lesson prints 1 to say open.
- **Open.** You do not call the dependency. The fallback or the error returns at once.
- **Half-open.** One trial is allowed. With the flag at 1 the program prints trials 1.
- **Trial.** Pass returns to closed, and fail returns to open. There is no crowd.
- **Assumption.** 3 and 1 are lesson inputs. They are not a graph a company measured.

## Practice

1. What does `OpenAfter` print after three failures, and what does 1 mean?

:::answer
1. The loop takes failures to 3, and 3 >= 3 is true. 1 means the breaker has opened. This is not an outage count from a company. If the loop stopped at 2, the print would be 0, because 2 >= 3 is false.
:::

2. How many trials are allowed when the half-open flag is 1?

:::answer
1. `HalfOpenTrial` sets trials to 1 when `open == 1`, and it prints 1. A flag of 0 would leave trials at 0. More than one trial brings the same crowd back onto a host that is just recovering.
:::

## Interview Q&A

:::qa
What is the difference between closed, open, and half-open?
---
Closed sends every call to the dependency and raises the failure count. After three failures the program in this lesson prints 1, which means open. In open you do not send the call. You return a fallback or an error at once, so threads do not sit in a wait. Half-open sends one trial. If the trial passes, the state is closed. If it fails, the state is open again. The three states do different work. Remembering the names is not enough.
:::

:::qa
Why do you stop the call in the open state?
---
Because retries against a failing dependency hold your threads. People who are searching, or doing some other job, can get stuck in that same wait when the pool is shared. The open answer returns at once. You do not sit until the dependency times out. A tight retry during open makes the breaker useless. The call goes back only after the one half-open trial shows that the host is answering.
:::

:::qa
Why not more than one trial while half-open?
---
The host just stood up. If a hundred callers arrive together, the same load that knocked it down comes back. In this lesson the flag is 1 and trials is 1, so the program prints 1. Other callers wait for that one result or they take the fallback. They do not become trials themselves. If the one trial fails, the state stays open. If it passes, the state is closed, and normal calls start again.
:::

:::qa
Are three failures a production measurement?
---
No. Three is the lesson input in this file. `OpenAfter` adds in a loop three times and prints 1 because 3 >= 3. If you set the threshold to 5, this same program prints 0 until the loop reaches 5. In an interview, say the machine has the states closed, open, and half-open, and the threshold is an assumption that changes the print when you change it. Do not claim that a company measured three.
:::
