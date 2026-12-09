---
title: Stateless services and autoscaling
slug: stateless-and-autoscale
section: system-design
description: A local session is served by only 1 machine. A session in a shared store can be served by any of the 3 machines in this lesson.
tags: [stateless, session, autoscale]
template: concept
code: java
---

## Why it matters

If a login is stuck in one machine's memory, only that machine can serve that user. A new box does not help that user. The same login on a shared store can be opened from any machine in this lesson. An interviewer asks whether any machine can take the next request, and which written number adds a machine. Where you'll see this in a real job: the login row lives in a store, not in a machine's private memory. `LocalSession` prints 1. `SharedSession` prints 3. 1 and 3 are lesson counts, not a measured result from an autoscaler.

## Definition

Stateless means the machine keeps no user data in its own memory, so any machine can take the next request. The id is in the cookie. The row is in the store. Any of the 3 machines in this lesson can read it. Local means the row is inside one process, so the useful count is 1.

Autoscale adds or removes a machine from a signal. The signal is a number you wrote down, not a feeling. A tiny example: the local print is 1. The shared print is 3. A fleet of 5 makes the shared useful count 5, and the local count stays 1.

## How it works

### Local

The map stays inside the process. The next request on another machine does not see it. Sticky routing hides this until that machine dies, or until you add a new box and the user still goes to the old one. Sticky routing means pinning that user to that machine. For that session the useful machines are 1. A session here is that user's login row. `LocalSession` prints this 1.

You buy a new machine, and the session is local, so that user's useful count stays 1. The scale graph can go up. That login's graph does not. That is why the place of the session is decided before you add machines.

### Shared

The id is in the cookie. The row is in a store every machine can read. The machine keeps no user data in its own memory. This lesson's fleet is 3, so any of the 3 can serve the session. `SharedSession` prints 3. If you make the lesson fleet 5, the useful count becomes 5. The program's 3 is this page's input, not a law. The store is now on the path of every request. That is the cost. If the store is down, none of the three machines has the row.

### Threshold

You add a machine when the number you wrote down is crossed. This lesson has two examples, and both are assumptions: pool CPU 70, or queue depth 40. A queue is a buffer that holds work until a worker takes it. Depth is the length of that buffer. You do not add a machine because the page feels slow. A feeling has no input a second person can compute again. A new machine helps the user only when the session is shared. If it is local, the useful count stays 1, however many boxes you buy.

Scale-in is safe when the box you remove does not hold the only copy of a session. A local session drops that user. Without a threshold you add and remove on every spike. A written line lets the decision run again.

| | local session | shared session |
| --- | --- | --- |
| What it is | The login lives in one machine's memory | The login lives in a store every machine reads |
| Syntax | Pin the user to that machine | An id in the cookie, the row in the store |
| When to use | One process, and you are not adding machines | Add a machine when a lesson threshold is crossed |
| Performance or memory | Only 1 machine can serve that session | Any of the 3 machines in this lesson |
| Common pitfall | A new box cannot see the session | Scaling on a feeling, not on a CPU or queue-depth line |

70 and 40 are not a company's defaults. They are the lines this lesson wrote down. At 60 you do not add a machine if the line is 70. The session arithmetic is separate: local is 1, shared is 3, until you change those inputs. Which one should you pick? The shared store when you are adding machines. Local when there is one process and you are not adding boxes.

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

The lesson line for queue depth is 40. When depth crosses 40 you add one machine. The session arithmetic does not change: local is still 1, shared is still 3, until you change those inputs. The lesson line for CPU is 70. If the pool is at 60, the line was not crossed. The feeling can be hot. The decision is not made. Do not read 60 as 70.

Try it yourself. If the shared fleet in a new lesson is 5, how many machines can serve the session?

:::answer
5. The file on this page prints 3 because useful is 3. A new fleet is a new input. On a local session useful stays 1, even if the fleet is 5, because the row is stuck in that one process.
:::

## Common mistakes

- Adding a new box beside a local session and expecting it to serve that user.
- Calling 1 and 3 a measured result from an autoscaler.
- Adding a machine because the chart looks hot, with no written line.
- Treating 70 or 40 as a vendor default. They are this lesson's lines.
- Forgetting a local session on scale-in, so the user drops.
- Treating the shared store as free. It is on the path of every request.

## Summary

- **Stateless.** The machine keeps no user data in its own memory, so any machine can take the next request.
- **Local.** The session is stuck on one machine, so the useful count is 1.
- **Shared.** The same session is in the store, so any of the 3 machines in this lesson can serve it.
- **Threshold.** Add a machine when a written line is crossed, such as CPU 70 or queue depth 40.
- **Input.** A fleet of 5 makes shared useful 5. The page's 3 is wrong for that input. Local stays 1.

## Practice

1. In a new lesson the shared fleet is 5. How many machines can serve the session?

:::answer
5. The program on this page prints 3 because useful is 3 here. The answer on a local session stays 1. Changing the fleet does not open a stuck row, because the machine is keeping the user's data in its own memory.
:::

2. CPU feels hot, the lesson line is 70, and the pool is at 60. Do you add a machine?

:::answer
No. 60 did not cross 70. A feeling is not a signal. If the session is local, a new machine cannot serve it at all. The useful count stays 1. The queue-depth line is 40, and it runs only when depth crosses it.
:::

## Interview Q&A

:::qa
Why does a local session block autoscale?
---
The row is in one process's memory. Another machine cannot read it. That is the opposite of stateless: the machine keeps the user's data, so any machine cannot take the next request. In this lesson the useful count is 1, which `LocalSession` prints. You add a box, and that user's count stays 1. Sticky routing hides this until that one machine dies. Without a shared store a new box does no work for that login.
:::

:::qa
Why does a shared session print 3?
---
The cookie keeps the id and the row is in the store. The machine keeps no user data in its own memory, so any machine can take the next request. This lesson's fleet is 3 machines, so `SharedSession` prints 3. This is not a measured company fleet. If you make the fleet 5, useful becomes 5. The cost is that the store must be up on every request.
:::

:::qa
Why is a feeling not the signal to scale?
---
A second person cannot compute a feeling again. A threshold is a number you wrote down first. In this lesson CPU is 70 and queue depth is 40. A queue is a buffer that holds work until a worker takes it. Both lines are assumptions, not vendor defaults. If the pool is at 60, 70 was not crossed, and no machine is added. When the line is crossed a machine is added, and it helps that user only when the session is shared.
:::

:::qa
What does scale-in break on a local session?
---
You remove the machine that holds the only copy of the session. The user's login leaves with it. If the row is shared, the machines that remain can read the same id, because the machine keeps no user data in its own memory. In this lesson shared useful is 3 and local useful is 1. Before you remove a box, ask which machine's memory the session is stuck in. If it is stuck, move it to the store first.
:::
