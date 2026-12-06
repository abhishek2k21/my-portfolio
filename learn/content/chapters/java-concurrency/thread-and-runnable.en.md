---
title: "Thread and Runnable"
slug: thread-and-runnable
section: java-concurrency
description: "Learn Thread and Runnable by tracing order 12 and amount 100, where the task and the worker are different and start returns before join."
tags: [runnable, thread, join]
---

## Introduction

Thread and Runnable is a rule you should be able to say out loud in a backend interview. Runnable is the work written in a run method. Thread is the worker that schedules that work. A picture that helps: the recipe is separate from the cook. Leaving the recipe on the counter is not cooking. You have to start the cook. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Runnable, Thread, join, and start returns immediately. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: calling run directly does not create a new thread. Without start, join has no separate worker to wait for. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Runnable

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.
en: In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Runnable
subtitle: Like Ola showing a task setting the amount for order 12
nodes: Task | Run | Box
captions: runnable | writes | 100
pill: ok | focus
step: 1. Task | Put order 12 and amount 100 on the node Task. The task is the lambda or class that says what to do. It does not schedule itself. | focus: 0
step: 2. Run | Move to Run and run the sample. The task for order 12 stores amount 100 in the box. | focus: 1
step: 3. Box | On the last node Box, check the boundary. You can start the same task on two threads. If one task object is shared, its fields can race. | focus: 2
:::

Learn the rule by executing it once. Runnable is an interface with a run method. That method does not return a value. The execution is small on purpose: order 12, amount 100. The task writes amount 100 into the box for order 12. After that execution, Runnable is a thing you did, not a heading you memorised.

The failure mode is part of the feature. A Runnable does not hand a result back. If you need a result, use a shared box or a Future. If you describe only the green case, a reviewer will ask what Runnable does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 The task

:::steps
title: The task
subtitle: Like Ola and The task
nodes: Task | Run | Box
captions: runnable | writes | 100
pill: ok | focus
step: 1. Task | Put order 12 and amount 100 on the node Task. The task is the lambda or class that says what to do. It does not schedule itself. | focus: 0
step: 2. Run | Move to Run and run the sample. The task for order 12 stores amount 100 in the box. | focus: 1
step: 3. Box | On the last node Box, check the boundary. You can start the same task on two threads. If one task object is shared, its fields can race. | focus: 2
:::

The task means this in plain words. The task is the lambda or class that says what to do. It does not schedule itself. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The task for order 12 stores amount 100 in the box. If you cannot recompute that by hand, the definition is still foggy.

The boundary for The task is the case people skip. You can start the same task on two threads. If one task object is shared, its fields can race. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

This program shows The task with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java RunnableAmount.java run
public class RunnableAmount {
    public static void main(String[] args) throws Exception {
        // Runnable is the task. Thread is the worker. join makes the print stable.
        int[] amount = {0};
        Runnable task = () -> amount[0] = 100;
        Thread worker = new Thread(task);
        worker.start();
        worker.join();
        System.out.println("order 12 amount " + amount[0]);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

### 1.2 No return value

:::steps
title: No return value
subtitle: Like Ola and No return value
nodes: Run | Void | Box
captions: method | no result | side write
pill: ok | focus
step: 1. Run | Put order 12 and amount 100 on the node Run. run is void. You cannot return a result. To publish a number you need a box on the heap. | focus: 0
step: 2. Void | Move to Void and run the sample. Amount 100 for order 12 is written into a box, not into a return value. | focus: 1
step: 3. Box | On the last node Box, check the boundary. Without a box, main will not know what the task did, even after join. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Amount 100 for order 12 is written into a box, not into a return value. Call this part No return value. run is void. You cannot return a result. To publish a number you need a box on the heap. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Without a box, main will not know what the task did, even after join. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave No return value unfinished if you skip that line.

## 2. Thread

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.
en: In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.
:::

:::steps
title: Thread
subtitle: Like Ola showing a worker for order 12 being started
nodes: Thread | Start | Task
captions: worker | schedule | run
pill: ok | focus
step: 1. Thread | Put order 12 and amount 100 on the node Thread. The worker tells the OS to run this task on a separate stack. | focus: 0
step: 2. Start | Move to Start and run the sample. After start, the worker for order 12 writes amount 100. | focus: 1
step: 3. Task | On the last node Task, check the boundary. Constructing a Thread object is not start. Forgetting start after new Thread is a common bug. | focus: 2
:::

Hold the helper story to one order. Thread is the worker. start schedules a new thread. run executes the task on the current thread. Do the arithmetic or the status check out loud. Amount 100 for order 12 is written on the worker only when start is called. That concrete line is the whole point of studying Thread with amount 100.

Before you close the page, say the break without looking. Calling start twice on the same thread is an illegal state. Then say the success sample again: order 12, amount 100, under the name Thread. If either sentence is missing, the revision is not done. Keep the name Thread tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 The worker

:::steps
title: The worker
subtitle: Like Ola and The worker
nodes: Thread | Start | Task
captions: worker | schedule | run
pill: ok | focus
step: 1. Thread | Put order 12 and amount 100 on the node Thread. The worker tells the OS to run this task on a separate stack. | focus: 0
step: 2. Start | Move to Start and run the sample. After start, the worker for order 12 writes amount 100. | focus: 1
step: 3. Task | On the last node Task, check the boundary. Constructing a Thread object is not start. Forgetting start after new Thread is a common bug. | focus: 2
:::

Read this as a bug you want to prevent. The worker tells the OS to run this task on a separate stack. The safe walk uses order 12 and amount 100. After start, the worker for order 12 writes amount 100. That is The worker with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Constructing a Thread object is not start. Forgetting start after new Thread is a common bug. Keep amount 100 as the good input for The worker, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 start, not run

:::steps
title: start, not run
subtitle: Like Ola and start, not run
nodes: start | run | Where
captions: new thread | same thread | different
pill: ok | focus
step: 1. start | Put order 12 and amount 100 on the node start. start asks for a new thread. If you call run yourself, it runs on the current thread. | focus: 0
step: 2. run | Move to run and run the sample. With start, amount 100 for order 12 is written on the worker. With run, that write happens on main. | focus: 1
step: 3. Where | On the last node Where, check the boundary. A test can pass with run and never show the concurrency you will have in production. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. With start, amount 100 for order 12 is written on the worker. With run, that write happens on main. On the right write the name start, not run. start asks for a new thread. If you call run yourself, it runs on the current thread. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A test can pass with run and never show the concurrency you will have in production. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain start, not run.

## 3. join

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.
en: In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.
:::

:::steps
title: join
subtitle: Like Ola showing first then second for order 12
nodes: Start | Join | Print
captions: go | wait | then see
pill: ok | focus
step: 1. Start | Put order 12 and amount 100 on the node Start. join is a wait. It is not a lock. It only waits for that thread to end. | focus: 0
step: 2. Join | Move to Join and run the sample. Print order 12 and amount 100 only after join returns. | focus: 1
step: 3. Print | On the last node Print, check the boundary. A timed join can return while the work is partial. Check whether the thread is still alive. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The first thread writes first, then after join the second writes second, and then order 12 is printed. Keep order 12 and amount 100 as the sample beside this case. Call this part join. join waits until that thread has finished. Printing immediately after start is a race. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Without join the log order can change. Do not promise that output in an exam. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave join unfinished if you skip that line.

### 3.1 Wait until done

:::steps
title: Wait until done
subtitle: Like Ola and Wait until done
nodes: Start | Join | Print
captions: go | wait | then see
pill: ok | focus
step: 1. Start | Put order 12 and amount 100 on the node Start. join is a wait. It is not a lock. It only waits for that thread to end. | focus: 0
step: 2. Join | Move to Join and run the sample. Print order 12 and amount 100 only after join returns. | focus: 1
step: 3. Print | On the last node Print, check the boundary. A timed join can return while the work is partial. Check whether the thread is still alive. | focus: 2
:::

A reviewer asks what Wait until done changes for a single request. join is a wait. It is not a lock. It only waits for that thread to end. You answer with the sample, not with a diagram full of arrows. Print order 12 and amount 100 only after join returns. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Wait until done. Then apply this break: A timed join can return while the work is partial. Check whether the thread is still alive. Both checks belong in the spoken answer. Keep the name Wait until done tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Order of two tasks

:::steps
title: Order of two tasks
subtitle: Like Ola and Order of two tasks
nodes: First | Join | Second
captions: write | wait | then next
pill: ok | focus
step: 1. First | Put order 12 and amount 100 on the node First. If you start the second only after the first join, the order becomes fixed. | focus: 0
step: 2. Join | Move to Join and run the sample. First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Second | On the last node Second, check the boundary. Starting both together and expecting an order is wrong. The scheduler does not promise an order. | focus: 2
:::

Learn the rule by executing it once. If you start the second only after the first join, the order becomes fixed. The execution is small on purpose: order 12, amount 100. First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case. After that execution, Order of two tasks is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Starting both together and expecting an order is wrong. The scheduler does not promise an order. If you describe only the green case, a reviewer will ask what Order of two tasks does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

This program shows Order of two tasks with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java JoinSequence.java run
public class JoinSequence {
    public static void main(String[] args) throws Exception {
        // The second worker starts only after the first join, so the log order is fixed.
        StringBuilder log = new StringBuilder();
        Thread first = new Thread(() -> log.append("first "));
        Thread second = new Thread(() -> log.append("second"));
        first.start();
        first.join();
        second.start();
        second.join();
        System.out.println(log + " order 12");
    }
}
```

**Expected output**

```output
first second order 12
```

## 4. start returns immediately

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ke ek seekhne wale scene mein a system like Ola could run a task on a worker and wait with join. Yeh Ola ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Thread aur Runnable sirf padhai ka example hai.
en: In a public learning example, a system like Ola could run a task on a worker and wait with join. This is not a private number and not an internal design from Ola.
:::

:::steps
title: start returns immediately
subtitle: Like Ola showing order 12 not finished at the moment start returns
nodes: start | Return | Maybe
captions: ask | now | work later
pill: ok | focus
step: 1. start | Put order 12 and amount 100 on the node start. start gives control back to the caller at once. The worker can run in parallel. | focus: 0
step: 2. Return | Move to Return and run the sample. Read amount 100 for order 12 after join, not in the next line after start. | focus: 1
step: 3. Maybe | On the last node Maybe, check the boundary. If the CPU is busy, the worker can run long after start. Do not depend on timing. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Amount 100 for order 12 might be written before start returns or after it. Join is what makes it certain. On the right write the name start returns immediately. start returning does not mean the work is done. It means the work has been scheduled. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Sleep does not make the order certain. Sleep and hope hides a race. It does not remove it. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain start returns immediately.

### 4.1 Scheduled, not finished

:::steps
title: Scheduled, not finished
subtitle: Like Ola and Scheduled, not finished
nodes: start | Return | Maybe
captions: ask | now | work later
pill: ok | focus
step: 1. start | Put order 12 and amount 100 on the node start. start gives control back to the caller at once. The worker can run in parallel. | focus: 0
step: 2. Return | Move to Return and run the sample. Read amount 100 for order 12 after join, not in the next line after start. | focus: 1
step: 3. Maybe | On the last node Maybe, check the boundary. If the CPU is busy, the worker can run long after start. Do not depend on timing. | focus: 2
:::

Separate the word from the effect. The word is Scheduled, not finished. The effect on the sample is next. start gives control back to the caller at once. The worker can run in parallel. Read amount 100 for order 12 after join, not in the next line after start. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. If the CPU is busy, the worker can run long after start. Do not depend on timing. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Scheduled, not finished must handle.

### 4.2 sleep does not order the work

:::steps
title: sleep does not order the work
subtitle: Like Ola and sleep does not order the work
nodes: Hope | Sleep | Race
captions: still there | hides it | not a fix
pill: ok | focus
step: 1. Hope | Put order 12 and amount 100 on the node Hope. sleep pauses the current thread. It does not promise that another thread finishes first. | focus: 0
step: 2. Sleep | Move to Sleep and run the sample. Putting a short sleep before reading amount 100 for order 12 makes a test that sometimes passes and sometimes fails. | focus: 1
step: 3. Race | On the last node Race, check the boundary. In an interview, do not call sleep synchronization. Say join or a lock. | focus: 2
:::

Hold the helper story to one order. sleep pauses the current thread. It does not promise that another thread finishes first. Do the arithmetic or the status check out loud. Putting a short sleep before reading amount 100 for order 12 makes a test that sometimes passes and sometimes fails. That concrete line is the whole point of studying sleep does not order the work with amount 100.

Before you close the page, say the break without looking. In an interview, do not call sleep synchronization. Say join or a lock. Then say the success sample again: order 12, amount 100, under the name sleep does not order the work. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The task is the lambda or class that says what to do. | The task is the lambda or class that says what to do. It does not schedule itself.
line: run is void You cannot return a result To publish a number. | run is void. You cannot return a result. To publish a number you need a box on the heap.
line: The worker tells the OS to run this task on a separate. | The worker tells the OS to run this task on a separate stack.
line: start asks for a new thread If you call run yourself, it. | start asks for a new thread. If you call run yourself, it runs on the current thread.
line: join is a wait It is not a lock It only waits. | join is a wait. It is not a lock. It only waits for that thread to end.
line: If you start the second only after the first join, the order. | If you start the second only after the first join, the order becomes fixed.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Runnable.** The task means this in plain words. The task is the lambda or class that says what to do. It does not schedule itself. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The task for order 12 stores amount 100 in the box. If you cannot recompute that by hand, the definition is still foggy.
- **2. Thread.** Read this as a bug you want to prevent. The worker tells the OS to run this task on a separate stack. The safe walk uses order 12 and amount 100. After start, the worker for order 12 writes amount 100. That is The worker with the numbers still visible, not a definition floating alone.
- **3. join.** A reviewer asks what Wait until done changes for a single request. join is a wait. It is not a lock. It only waits for that thread to end. You answer with the sample, not with a diagram full of arrows. Print order 12 and amount 100 only after join returns. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. start returns immediately.** Separate the word from the effect. The word is Scheduled, not finished. The effect on the sample is next. start gives control back to the caller at once. The worker can run in parallel. Read amount 100 for order 12 after join, not in the next line after start. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain The task using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: The task is the lambda or class that says what to do. It does not schedule itself. Sample: The task for order 12 stores amount 100 in the box.

1. Write the inputs: order id 12 and amount 100. The node Task holds that sample.
2. Apply the rule: The task is the lambda or class that says what to do. It does not schedule itself.
3. Compute the sample result: The task for order 12 stores amount 100 in the box.
4. After that, write the boundary: You can start the same task on two threads. If one task object is shared, its fields can race.

**Edges:** Boundary: You can start the same task on two threads. If one task object is shared, its fields can race. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run No return value. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: run is void. You cannot return a result. To publish a number you need a box on the heap. Sample: Amount 100 for order 12 is written into a box, not into a return value.

1. Write the inputs: order id 12 and amount 100. The node Run holds that sample.
2. Apply the rule: run is void. You cannot return a result. To publish a number you need a box on the heap.
3. Compute the sample result: Amount 100 for order 12 is written into a box, not into a return value.
4. After that, write the boundary: Without a box, main will not know what the task did, even after join.

**Edges:** Boundary: Without a box, main will not know what the task did, even after join. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does The worker change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: The worker tells the OS to run this task on a separate stack. Sample: After start, the worker for order 12 writes amount 100.

1. Write the inputs: order id 12 and amount 100. The node Thread holds that sample.
2. Apply the rule: The worker tells the OS to run this task on a separate stack.
3. Compute the sample result: After start, the worker for order 12 writes amount 100.
4. After that, write the boundary: Constructing a Thread object is not start. Forgetting start after new Thread is a common bug.

**Edges:** Boundary: Constructing a Thread object is not start. Forgetting start after new Thread is a common bug. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk start, not run by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: start asks for a new thread. If you call run yourself, it runs on the current thread. Sample: With start, amount 100 for order 12 is written on the worker. With run, that write happens on main.

1. Write the inputs: order id 12 and amount 100. The node start holds that sample.
2. Apply the rule: start asks for a new thread. If you call run yourself, it runs on the current thread.
3. Compute the sample result: With start, amount 100 for order 12 is written on the worker. With run, that write happens on main.
4. After that, write the boundary: A test can pass with run and never show the concurrency you will have in production.

**Edges:** Boundary: A test can pass with run and never show the concurrency you will have in production. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Wait until done, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: join is a wait. It is not a lock. It only waits for that thread to end. Sample: Print order 12 and amount 100 only after join returns.

1. Write the inputs: order id 12 and amount 100. The node Start holds that sample.
2. Apply the rule: join is a wait. It is not a lock. It only waits for that thread to end.
3. Compute the sample result: Print order 12 and amount 100 only after join returns.
4. After that, write the boundary: A timed join can return while the work is partial. Check whether the thread is still alive.

**Edges:** Boundary: A timed join can return while the work is partial. Check whether the thread is still alive. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Order of two tasks to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: If you start the second only after the first join, the order becomes fixed. Sample: First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node First holds that sample.
2. Apply the rule: If you start the second only after the first join, the order becomes fixed.
3. Compute the sample result: First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Starting both together and expecting an order is wrong. The scheduler does not promise an order.

**Edges:** Boundary: Starting both together and expecting an order is wrong. The scheduler does not promise an order. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Thread and Runnable. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Ola.

## Q&A

:::qa
What is The worker, in one definition a fresher can repeat?
---
The worker tells the OS to run this task on a separate stack. The sample for this answer is order 12 with amount 100. After start, the worker for order 12 writes amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Constructing a Thread object is not start. Forgetting start after new Thread is a common bug. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run start, not run on order 12 with amount 100?
---
start asks for a new thread. If you call run yourself, it runs on the current thread. The sample for this answer is order 12 with amount 100. With start, amount 100 for order 12 is written on the worker. With run, that write happens on main. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A test can pass with run and never show the concurrency you will have in production. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Wait until done?
---
join is a wait. It is not a lock. It only waits for that thread to end. The sample for this answer is order 12 with amount 100. Print order 12 and amount 100 only after join returns. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A timed join can return while the work is partial. Check whether the thread is still alive. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Order of two tasks?
---
If you start the second only after the first join, the order becomes fixed. The sample for this answer is order 12 with amount 100. First is written, then second, and then the line is printed with order 12. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Starting both together and expecting an order is wrong. The scheduler does not promise an order. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining The task?
---
The task is the lambda or class that says what to do. It does not schedule itself. The sample for this answer is order 12 with amount 100. The task for order 12 stores amount 100 in the box. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. You can start the same task on two threads. If one task object is shared, its fields can race. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for No return value, and why those numbers?
---
run is void. You cannot return a result. To publish a number you need a box on the heap. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 is written into a box, not into a return value. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Without a box, main will not know what the task did, even after join. Do not invent a private number or an internal design for Ola, because you do not have that data. You may say that a system like Ola could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

