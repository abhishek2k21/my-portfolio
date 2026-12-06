---
title: "Process and thread"
slug: process-vs-thread
section: java-concurrency
description: "Learn process and thread by tracing order 12 and amount 100, where threads share a heap and a process does not."
tags: [process, thread, heap]
---

## Introduction

Process and thread is a rule you should be able to say out loud in a backend interview. A process is a running program with its own memory. A thread is a smaller worker inside that process that shares the heap. A picture that helps: one shop is a process. Two cashiers see the same cash box, but each cashier keeps a private notebook. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: A process, A thread, What they share, and Why the main thread matters. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: without join, main can print before amount 100 is written, or the process can exit before the worker finishes. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. A process

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.
en: In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.
:::

:::steps
title: A process
subtitle: Like Uber showing order 12 kept inside one process memory
nodes: Program | Memory | Fence
captions: one process | private | not shared
pill: ok | focus
step: 1. Program | Put order 12 and amount 100 on the node Program. Own memory means another process cannot grab your object through a pointer. | focus: 0
step: 2. Memory | Move to Memory and run the sample. Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly. | focus: 1
step: 3. Fence | On the last node Fence, check the boundary. A wrong picture is that two Java processes share one static variable. They do not. | focus: 2
:::

Learn the rule by executing it once. A process means the operating system gave a program its own memory. Another process cannot read that memory directly. The execution is small on purpose: order 12, amount 100. Order 12 with amount 100 lives on this process heap, not on the neighbour process heap. After that execution, A process is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If one process crashes, the other process keeps running with its own amount 100. If you describe only the green case, a reviewer will ask what A process does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Its own memory

:::steps
title: Its own memory
subtitle: Like Uber and Its own memory
nodes: Program | Memory | Fence
captions: one process | private | not shared
pill: ok | focus
step: 1. Program | Put order 12 and amount 100 on the node Program. Own memory means another process cannot grab your object through a pointer. | focus: 0
step: 2. Memory | Move to Memory and run the sample. Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly. | focus: 1
step: 3. Fence | On the last node Fence, check the boundary. A wrong picture is that two Java processes share one static variable. They do not. | focus: 2
:::

Its own memory means this in plain words. Own memory means another process cannot grab your object through a pointer. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Its own memory is the case people skip. A wrong picture is that two Java processes share one static variable. They do not. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 A crash stays inside

:::steps
title: A crash stays inside
subtitle: Like Uber and A crash stays inside
nodes: Bug | Process | Other
captions: dies | one jvm | still up
pill: ok | focus
step: 1. Bug | Put order 12 and amount 100 on the node Bug. A crash takes down the process where the bug ran. The other process is in a different address space. | focus: 0
step: 2. Process | Move to Process and run the sample. If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work. | focus: 1
step: 3. Other | On the last node Other, check the boundary. That is why putting everything in one process turns one crash into the whole shop going down. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work. Call this part A crash stays inside. A crash takes down the process where the bug ran. The other process is in a different address space. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. That is why putting everything in one process turns one crash into the whole shop going down. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A crash stays inside unfinished if you skip that line.

## 2. A thread

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.
en: In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.
:::

:::steps
title: A thread
subtitle: Like Uber showing two workers sharing order 12
nodes: Heap | Thread | Read
captions: one array | worker | 100
pill: ok | focus
step: 1. Heap | Put order 12 and amount 100 on the node Heap. Sharing the heap means the object is visible to both threads. There is no automatic copy. | focus: 0
step: 2. Thread | Move to Thread and run the sample. The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100. | focus: 1
step: 3. Read | On the last node Read, check the boundary. Shared does not mean safe. If both write, a race can appear. Here the worker only reads. | focus: 2
:::

Hold the helper story to one order. A thread is cheaper than a process because no new address space is created, but a thread is not free. Do the arithmetic or the status check out loud. Two threads see amount 100 for order 12 in the same heap slot. That concrete line is the whole point of studying A thread with amount 100.

Before you close the page, say the break without looking. Too many threads cost both memory and scheduling. A new thread per request gets expensive. Then say the success sample again: order 12, amount 100, under the name A thread. If either sentence is missing, the revision is not done.

### 2.1 Sharing the heap

:::steps
title: Sharing the heap
subtitle: Like Uber and Sharing the heap
nodes: Heap | Thread | Read
captions: one array | worker | 100
pill: ok | focus
step: 1. Heap | Put order 12 and amount 100 on the node Heap. Sharing the heap means the object is visible to both threads. There is no automatic copy. | focus: 0
step: 2. Thread | Move to Thread and run the sample. The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100. | focus: 1
step: 3. Read | On the last node Read, check the boundary. Shared does not mean safe. If both write, a race can appear. Here the worker only reads. | focus: 2
:::

Read this as a bug you want to prevent. Sharing the heap means the object is visible to both threads. There is no automatic copy. The safe walk uses order 12 and amount 100. The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100. That is Sharing the heap with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Shared does not mean safe. If both write, a race can appear. Here the worker only reads. Keep amount 100 as the good input for Sharing the heap, then show the input that must not follow the same branch. That pair is the answer.

This program shows Sharing the heap with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java SharedHeapRead.java run
public class SharedHeapRead {
    public static void main(String[] args) throws Exception {
        // Two threads in one process share this heap slot. The worker only reads.
        final int[] box = {100};
        Thread worker = new Thread(() -> {
            if (box[0] != 100) box[0] = 100;
        });
        worker.start();
        worker.join();
        System.out.println("shared " + box[0] + " order 12");
    }
}
```

**Expected output**

```output
shared 100 order 12
```

### 2.2 Cheaper, not free

:::steps
title: Cheaper, not free
subtitle: Like Uber and Cheaper, not free
nodes: Process | Thread | Cost
captions: new memory | shared heap | still a stack
pill: ok | focus
step: 1. Process | Put order 12 and amount 100 on the node Process. A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping. | focus: 0
step: 2. Thread | Move to Thread and run the sample. Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough. | focus: 1
step: 3. Cost | On the last node Cost, check the boundary. Treating a thread as free and creating unlimited ones slows the server down. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough. On the right write the name Cheaper, not free. A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Treating a thread as free and creating unlimited ones slows the server down. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Cheaper, not free. Keep the name Cheaper, not free tied to order 12 and amount 100 so the revision stays concrete.

## 3. What they share

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.
en: In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.
:::

:::steps
title: What they share
subtitle: Like Uber showing order 12 on the heap, not on the stack
nodes: Object | Heap | Both
captions: order | shared | see 100
pill: ok | focus
step: 1. Object | Put order 12 and amount 100 on the node Object. An object on the heap can be reached by any thread that has a reference. | focus: 0
step: 2. Heap | Move to Heap and run the sample. Amount 100 for order 12 sits in a heap array, so both the worker and main can see it. | focus: 1
step: 3. Both | On the last node Both, check the boundary. Passing a reference between threads is sharing. Constructing a new object is not sharing. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The object for order 12 is on the heap so both threads can see amount 100. A local int inside a method stays on the stack. Call this part What they share. Threads share the heap. Each thread has its own stack, where local variables live. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Another thread does not see a local variable unless you put it into an object on the heap. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave What they share unfinished if you skip that line.

### 3.1 Heap yes

:::steps
title: Heap yes
subtitle: Like Uber and Heap yes
nodes: Object | Heap | Both
captions: order | shared | see 100
pill: ok | focus
step: 1. Object | Put order 12 and amount 100 on the node Object. An object on the heap can be reached by any thread that has a reference. | focus: 0
step: 2. Heap | Move to Heap and run the sample. Amount 100 for order 12 sits in a heap array, so both the worker and main can see it. | focus: 1
step: 3. Both | On the last node Both, check the boundary. Passing a reference between threads is sharing. Constructing a new object is not sharing. | focus: 2
:::

A reviewer asks what Heap yes changes for a single request. An object on the heap can be reached by any thread that has a reference. You answer with the sample, not with a diagram full of arrows. Amount 100 for order 12 sits in a heap array, so both the worker and main can see it. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Heap yes. Then apply this break: Passing a reference between threads is sharing. Constructing a new object is not sharing. Both checks belong in the spoken answer. Keep the name Heap yes tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Stack no

:::steps
title: Stack no
subtitle: Like Uber and Stack no
nodes: Local | Stack | Private
captions: int in method | one thread | hidden
pill: ok | focus
step: 1. Local | Put order 12 and amount 100 on the node Local. The stack is private. Another thread cannot read the local variable of your method. | focus: 0
step: 2. Stack | Move to Stack and run the sample. If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns. | focus: 1
step: 3. Private | On the last node Private, check the boundary. If you put that local into an array on the heap, it becomes shared and the door to a race opens. | focus: 2
:::

Learn the rule by executing it once. The stack is private. Another thread cannot read the local variable of your method. The execution is small on purpose: order 12, amount 100. If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns. After that execution, Stack no is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If you put that local into an array on the heap, it becomes shared and the door to a race opens. If you describe only the green case, a reviewer will ask what Stack no does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Why the main thread matters

:::company
name: Uber
url: https://www.uber.com/
hi: Uber ke ek seekhne wale scene mein a system like Uber could share one heap across workers inside a single process. Yeh Uber ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Process aur thread sirf padhai ka example hai.
en: In a public learning example, a system like Uber could share one heap across workers inside a single process. This is not a private number and not an internal design from Uber.
:::

:::steps
title: Why the main thread matters
subtitle: Like Uber showing the worker for order 12 being joined
nodes: Main | Worker | Both
captions: starter | extra | same process
pill: ok | focus
step: 1. Main | Put order 12 and amount 100 on the node Main. Main is the thread the JVM creates for your main method. You can create another one yourself. | focus: 0
step: 2. Worker | Move to Worker and run the sample. For order 12 and amount 100, the worker finishing before main prints is guaranteed only when you wait. | focus: 1
step: 3. Both | On the last node Both, check the boundary. It is wrong to think everything stops when main ends, if other user threads are still alive. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The worker writes a label, and main prints with amount 100 only after join. Keep order 12 and amount 100 as the sample beside this case. On the right write the name Why the main thread matters. Main is a thread too. If it returns while a non-daemon worker is still alive, the process does not stop. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A daemon thread does not keep the process alive. A user thread does. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Why the main thread matters.

### 4.1 Main is a thread

:::steps
title: Main is a thread
subtitle: Like Uber and Main is a thread
nodes: Main | Worker | Both
captions: starter | extra | same process
pill: ok | focus
step: 1. Main | Put order 12 and amount 100 on the node Main. Main is the thread the JVM creates for your main method. You can create another one yourself. | focus: 0
step: 2. Worker | Move to Worker and run the sample. For order 12 and amount 100, the worker finishing before main prints is guaranteed only when you wait. | focus: 1
step: 3. Both | On the last node Both, check the boundary. It is wrong to think everything stops when main ends, if other user threads are still alive. | focus: 2
:::

Separate the word from the effect. The word is Main is a thread. The effect on the sample is next. Main is the thread the JVM creates for your main method. You can create another one yourself. For order 12 and amount 100, the worker finishing before main prints is guaranteed only when you wait. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. It is wrong to think everything stops when main ends, if other user threads are still alive. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Main is a thread must handle.

### 4.2 Join

:::steps
title: Join
subtitle: Like Uber and Join
nodes: Start | Work | Join
captions: returns now | writes label | then print
pill: ok | focus
step: 1. Start | Put order 12 and amount 100 on the node Start. Join means wait until this thread finishes. Start means schedule the work, not wait for it. | focus: 0
step: 2. Work | Move to Work and run the sample. The worker writes the label, and after join main prints that label with amount 100 and order 12. | focus: 1
step: 3. Join | On the last node Join, check the boundary. Forgetting join can print none, because the worker has not written the label yet. | focus: 2
:::

Hold the helper story to one order. Join means wait until this thread finishes. Start means schedule the work, not wait for it. Do the arithmetic or the status check out loud. The worker writes the label, and after join main prints that label with amount 100 and order 12. That concrete line is the whole point of studying Join with amount 100.

Before you close the page, say the break without looking. Forgetting join can print none, because the worker has not written the label yet. Then say the success sample again: order 12, amount 100, under the name Join. If either sentence is missing, the revision is not done. Keep the name Join tied to order 12 and amount 100 so the revision stays concrete.

This program shows Join with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java WorkerLabel.java run
public class WorkerLabel {
    public static void main(String[] args) throws Exception {
        // The worker writes a fixed label, and main joins before printing.
        String[] label = {"none"};
        Thread worker = new Thread(() -> label[0] = "worker");
        worker.start();
        worker.join();
        System.out.println(label[0] + " amount 100 order 12");
    }
}
```

**Expected output**

```output
worker amount 100 order 12
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Own memory means another process cannot grab your object through a pointer. | Own memory means another process cannot grab your object through a pointer.
line: A crash takes down the process where the bug ran The other. | A crash takes down the process where the bug ran. The other process is in a different address space.
line: Sharing the heap means the object is visible to both threads There. | Sharing the heap means the object is visible to both threads. There is no automatic copy.
line: A thread is cheaper because the OS does not create a new. | A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping.
line: An object on the heap can be reached by any thread that. | An object on the heap can be reached by any thread that has a reference.
line: The stack is private Another thread cannot read the local variable of. | The stack is private. Another thread cannot read the local variable of your method.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A process.** Its own memory means this in plain words. Own memory means another process cannot grab your object through a pointer. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly. If you cannot recompute that by hand, the definition is still foggy.
- **2. A thread.** Read this as a bug you want to prevent. Sharing the heap means the object is visible to both threads. There is no automatic copy. The safe walk uses order 12 and amount 100. The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100. That is Sharing the heap with the numbers still visible, not a definition floating alone.
- **3. What they share.** A reviewer asks what Heap yes changes for a single request. An object on the heap can be reached by any thread that has a reference. You answer with the sample, not with a diagram full of arrows. Amount 100 for order 12 sits in a heap array, so both the worker and main can see it. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Why the main thread matters.** Separate the word from the effect. The word is Main is a thread. The effect on the sample is next. Main is the thread the JVM creates for your main method. You can create another one yourself. For order 12 and amount 100, the worker finishing before main prints is guaranteed only when you wait. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Its own memory using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: Own memory means another process cannot grab your object through a pointer. Sample: Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly.

1. Write the inputs: order id 12 and amount 100. The node Program holds that sample.
2. Apply the rule: Own memory means another process cannot grab your object through a pointer.
3. Compute the sample result: Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly.
4. After that, write the boundary: A wrong picture is that two Java processes share one static variable. They do not.

**Edges:** Boundary: A wrong picture is that two Java processes share one static variable. They do not. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run A crash stays inside. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: A crash takes down the process where the bug ran. The other process is in a different address space. Sample: If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work.

1. Write the inputs: order id 12 and amount 100. The node Bug holds that sample.
2. Apply the rule: A crash takes down the process where the bug ran. The other process is in a different address space.
3. Compute the sample result: If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work.
4. After that, write the boundary: That is why putting everything in one process turns one crash into the whole shop going down.

**Edges:** Boundary: That is why putting everything in one process turns one crash into the whole shop going down. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Sharing the heap change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Sharing the heap means the object is visible to both threads. There is no automatic copy. Sample: The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100.

1. Write the inputs: order id 12 and amount 100. The node Heap holds that sample.
2. Apply the rule: Sharing the heap means the object is visible to both threads. There is no automatic copy.
3. Compute the sample result: The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100.
4. After that, write the boundary: Shared does not mean safe. If both write, a race can appear. Here the worker only reads.

**Edges:** Boundary: Shared does not mean safe. If both write, a race can appear. Here the worker only reads. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Cheaper, not free by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping. Sample: Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough.

1. Write the inputs: order id 12 and amount 100. The node Process holds that sample.
2. Apply the rule: A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping.
3. Compute the sample result: Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough.
4. After that, write the boundary: Treating a thread as free and creating unlimited ones slows the server down.

**Edges:** Boundary: Treating a thread as free and creating unlimited ones slows the server down. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Heap yes, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: An object on the heap can be reached by any thread that has a reference. Sample: Amount 100 for order 12 sits in a heap array, so both the worker and main can see it.

1. Write the inputs: order id 12 and amount 100. The node Object holds that sample.
2. Apply the rule: An object on the heap can be reached by any thread that has a reference.
3. Compute the sample result: Amount 100 for order 12 sits in a heap array, so both the worker and main can see it.
4. After that, write the boundary: Passing a reference between threads is sharing. Constructing a new object is not sharing.

**Edges:** Boundary: Passing a reference between threads is sharing. Constructing a new object is not sharing. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Stack no to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: The stack is private. Another thread cannot read the local variable of your method. Sample: If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns.

1. Write the inputs: order id 12 and amount 100. The node Local holds that sample.
2. Apply the rule: The stack is private. Another thread cannot read the local variable of your method.
3. Compute the sample result: If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns.
4. After that, write the boundary: If you put that local into an array on the heap, it becomes shared and the door to a race opens.

**Edges:** Boundary: If you put that local into an array on the heap, it becomes shared and the door to a race opens. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Process and thread. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Uber.

## Q&A

:::qa
What is Sharing the heap, in one definition a fresher can repeat?
---
Sharing the heap means the object is visible to both threads. There is no automatic copy. The sample for this answer is order 12 with amount 100. The box for order 12 holds amount 100, the worker reads it, and after join main prints that same 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Shared does not mean safe. If both write, a race can appear. Here the worker only reads. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Cheaper, not free on order 12 with amount 100?
---
A thread is cheaper because the OS does not create a new process. Each thread still has a stack and bookkeeping. The sample for this answer is order 12 with amount 100. Creating a thousand threads to read amount 100 for order 12 does not help. One worker is enough. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Treating a thread as free and creating unlimited ones slows the server down. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Heap yes?
---
An object on the heap can be reached by any thread that has a reference. The sample for this answer is order 12 with amount 100. Amount 100 for order 12 sits in a heap array, so both the worker and main can see it. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Passing a reference between threads is sharing. Constructing a new object is not sharing. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Stack no?
---
The stack is private. Another thread cannot read the local variable of your method. The sample for this answer is order 12 with amount 100. If amount 100 is a local inside the method for order 12, only that thread sees it until the method returns. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you put that local into an array on the heap, it becomes shared and the door to a race opens. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Its own memory?
---
Own memory means another process cannot grab your object through a pointer. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 stays inside this process. Another process must send a message. It cannot read the field directly. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A wrong picture is that two Java processes share one static variable. They do not. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for A crash stays inside, and why those numbers?
---
A crash takes down the process where the bug ran. The other process is in a different address space. The sample for this answer is order 12 with amount 100. If the process that holds order 12 and amount 100 dies, a second payment process can keep doing its own work. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. That is why putting everything in one process turns one crash into the whole shop going down. Do not invent a private number or an internal design for Uber, because you do not have that data. You may say that a system like Uber could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

