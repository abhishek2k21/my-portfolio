---
title: Stateless services and autoscaling
slug: stateless-and-autoscale
section: system-design
description: A local session can be served by only 1 machine, and the same session in a shared store can be served by any of 3.
tags: [stateless, session, autoscale]
template: concept
code: java
---

## Why it matters

If the session is stuck in one machine's memory, only that machine can serve the user. A new box does not help that user. On a shared store the same session can be opened from any machine in this lesson. `LocalSession` prints 1. `SharedSession` prints 3. You add a machine when a threshold you wrote down is crossed, not because the chart feels hot. 1 and 3 are lesson counts, not a measured result from an autoscaler.

## Definition

Stateless here means the process does not keep the only copy of the session. The cookie holds an id. The store holds the row. Any of the 3 machines in this lesson can read it. Local means the row is inside one process, so the useful count is 1. Autoscale adds or removes machines from a signal. The signal in this lesson is a threshold, a number you can recompute, not a feeling.

Think of a coat check. A local session is the coat still in that attendant's hands. Only that attendant can return it. A shared session is the coat on a numbered hook, and any attendant can read the ticket. With three attendants, any of them can do the job.

## How it works

### Local

The map lives inside the process. The next request on another machine does not see it. Sticky routing hides this until that machine dies, or until you add a box and the user still lands on the old one. The useful machines for that session are 1. That is what `LocalSession` prints.

You bought a new machine, and the session is local, so that user's useful count stays 1. The scale graph can go up. The graph of that login does not. This is why the session's home is decided before you autoscale.

### Shared

The id is in the cookie. The row is in a store every machine can read. This lesson's fleet is 3, so any of the 3 can serve the session. `SharedSession` prints 3. If you set the lesson fleet to 5, the useful count becomes 5. The program's 3 is this page's input, not a law. The store is now on the path of every request. That is the cost. If the store is down, none of the three machines has the row.

### Threshold

You add a machine when a number you wrote down beforehand is crossed. This lesson has two examples of a line, and both are assumptions: pool CPU at 70, or queue depth at 40. You do not add a machine because the page feels slow. A feeling has no input another person can recompute. The new machine helps the user only when the session is shared. If it is local, the useful count stays 1 no matter how many boxes you buy.

Scale-in is safe when the box you remove does not hold the only copy of a session. A local session drops that user. Without a threshold you add and remove on every spike. A written line lets the decision run again.

| | local session | shared session |
| --- | --- | --- |
| What it is | The login lives in one machine's memory | The login lives in a store every machine reads |
| Syntax | Pin the user to that machine | An id in the cookie, the row in the store |
| When to use | One process, and you are not adding machines | Add a machine when a lesson threshold is crossed |
| Performance or memory | Only 1 machine can serve that session | Any of the 3 machines in this lesson |
| Common pitfall | A new box cannot see the session | Scaling on a feeling, not on a CPU or queue-depth line |

70 and 40 are not a company's defaults. They are the lines this lesson wrote down. At 60 you do not add a machine if the line is 70. The session arithmetic is separate: local is 1, shared is 3, until you change those inputs.


## Example

First the stuck session. The useful machines are 1.

```java LocalSession.java run
public class LocalSession {
    public static void main(String[] args) {
        // a session stuck on one machine can be served by only that machine
        int useful = 1;
        System.out.println(useful);
    }
}
```

**Expected output**

```output
1
```

Now the same session in a shared store. This lesson's fleet is 3, so the print is 3.

```java SharedSession.java run
public class SharedSession {
    public static void main(String[] args) {
        // the same session in a shared store can be served by any of three machines
        int useful = 3;
        System.out.println(useful);
    }
}
```

**Expected output**

```output
3
```

The lesson line for queue depth is 40. When depth crosses 40, you add one machine. The session arithmetic does not change: local is still 1, shared is still 3, until you change those inputs. The lesson line for CPU is 70. If the pool is at 60, the line was not crossed. The feeling can be hot. The decision is not made.

Try it yourself. If the shared fleet in a new lesson is 5, how many machines can serve the session?

:::answer
5. The file on this page prints 3 because useful is 3. A new fleet is a new input. On a local session useful stays 1 even if the fleet is 5, because the row is stuck in that one process.
:::


## Common mistakes

- Adding a new box beside a local session and expecting it to serve that user.
- Calling 1 and 3 a measured result from an autoscaler.
- Adding a machine because the chart looks hot, with no written line.
- Treating 70 or 40 as a vendor default. They are the lines of this lesson.
- Forgetting the local session on scale-in, so the user drops.
- Treating the shared store as free. It is on the path of every request.

## Summary

- **Local.** The session is stuck on one machine, so the useful count is 1.
- **Shared.** The same session is in the store, so any of the 3 machines in this lesson can serve it.
- **Threshold.** Add a machine when a written line is crossed, such as CPU 70 or queue depth 40.
- **Feeling.** A hot chart has no input. Another person cannot recompute it.
- **Input.** A fleet of 5 makes shared useful 5. The page's 3 is wrong for that input.

## Practice

1. In a new lesson the shared fleet is 5. How many machines can serve the session?

:::answer
5. The program on this page prints 3 because useful is 3 here. On a local session the answer stays 1. Changing the fleet does not open a row that is stuck.
:::

2. CPU feels hot, the lesson line is 70, and the pool is at 60. Do you add a machine?

:::answer
No. 60 has not crossed 70. A feeling is not the signal. If the session is local, the new machine cannot serve it anyway. The useful count stays 1. The queue-depth line is 40, and it fires only when depth crosses it.
:::

## Interview Q&A

:::qa
Why does a local session block autoscaling?
---
The row is in one process's memory. Another machine cannot read it. In this lesson the useful count is 1, which is what `LocalSession` prints. You add boxes, and that user's count stays 1. Sticky routing hides this until that one machine dies. Without a shared store, a new box does no work for that login.
:::

:::qa
Why does the shared session print 3?
---
The cookie holds an id and the row is in the store. This lesson's fleet is 3 machines, so any of them can serve the session. `SharedSession` prints that 3. It is not a measured company fleet. If you make the fleet 5, useful becomes 5. The cost is that the store must be up on every request.
:::

:::qa
Why is the scale signal not a feeling?
---
Another person cannot recompute a feeling. A threshold is a number you wrote beforehand. In this lesson CPU is 70 and queue depth is 40. Both are assumptions, not vendor defaults. If the pool is at 60, 70 was not crossed, and no machine is added. When the line is crossed a machine is added, and it helps that user only when the session is shared.
:::

:::qa
What does scale-in break when the session is local?
---
You remove the machine that holds the only copy of the session. The user's login leaves with it. With a shared row, the machines that remain can read the same id. In this lesson shared useful is 3 and local useful is 1. Before you remove a box, ask which machine's memory the session is stuck in. If it is stuck, move it to the store first.
:::
