---
title: "Race and synchronized"
slug: race-and-synchronized
section: java-concurrency
description: "Learn a race and synchronized by tracing order 12, where two adds without a lock can stay at 50 and with a lock reach 100."
tags: [race, synchronized, lock]
---

## Introduction

Race and synchronized is a rule you should be able to say out loud in a backend interview. A race means two threads read and write a shared variable in between each other and lose an update. synchronized gives that block to one thread at a time. A picture that helps: two people write 50 on the same slip after both saw 0, so the slip ends at 50 instead of 100. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: A race, synchronized, Two different locks, and synchronized is not join. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: synchronizing on different objects shares no lock, and the race stays as it was. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. A race

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: A race
subtitle: Like PhonePe showing the count for order 12 staying at 50
nodes: Read | Read | Old
captions: thread A | thread B | both saw 0
pill: ok | focus
step: 1. Read | Put order 12 and amount 100 on the node Read. count++ is three steps: read, add, write. Another thread can enter in the middle. | focus: 0
step: 2. Read | Move to Read and run the sample. On order 12 both threads read 0, each add was 50, and the expected total was 100. | focus: 1
step: 3. Old | On the last node Old, check the boundary. This race does not happen on one thread. A race needs at least two writers. | focus: 2
:::

Learn the rule by executing it once. A lost update happens when both threads read the old value and both write from that same old value. The execution is small on purpose: order 12, amount 100. Both read 0, the first writes 50, the second also writes 50, so order 12 shows lost 50 instead of expected 100. After that execution, A race is a thing you did, not a heading you memorised.

The failure mode is part of the feature. The program does not crash. The bug is a wrong total, so it does not show up as an exception. If you describe only the green case, a reviewer will ask what A race does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Both read 0

:::steps
title: Both read 0
subtitle: Like PhonePe and Both read 0
nodes: Read | Read | Old
captions: thread A | thread B | both saw 0
pill: ok | focus
step: 1. Read | Put order 12 and amount 100 on the node Read. count++ is three steps: read, add, write. Another thread can enter in the middle. | focus: 0
step: 2. Read | Move to Read and run the sample. On order 12 both threads read 0, each add was 50, and the expected total was 100. | focus: 1
step: 3. Old | On the last node Old, check the boundary. This race does not happen on one thread. A race needs at least two writers. | focus: 2
:::

Both read 0 means this in plain words. count++ is three steps: read, add, write. Another thread can enter in the middle. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12 both threads read 0, each add was 50, and the expected total was 100. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Both read 0 is the case people skip. This race does not happen on one thread. A race needs at least two writers. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 The second write erases the first

:::steps
title: The second write erases the first
subtitle: Like PhonePe and The second write erases the first
nodes: Write | Write | Lost
captions: 50 | 50 again | one add gone
pill: ok | focus
step: 1. Write | Put order 12 and amount 100 on the node Write. The second write replaces the whole variable. It does not add onto the first write. | focus: 0
step: 2. Write | Move to Write and run the sample. Order 12 prints lost 50 when the expected total was 100. | focus: 1
step: 3. Lost | On the last node Lost, check the boundary. A lucky run can still show 100. One green run does not end the race. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Order 12 prints lost 50 when the expected total was 100. Call this part The second write erases the first. The second write replaces the whole variable. It does not add onto the first write. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A lucky run can still show 100. One green run does not end the race. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The second write erases the first unfinished if you skip that line.

This program shows The second write erases the first with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java LostUpdateSim.java run
public class LostUpdateSim {
    public static void main(String[] args) {
        // One thread walks the lost update: both reads see 0, so the second write keeps 50.
        int count = 0;
        int readA = count;
        int readB = count;
        count = readA + 50;
        count = readB + 50;
        System.out.println("lost " + count + " expected 100 order 12");
    }
}
```

**Expected output**

```output
lost 50 expected 100 order 12
```

## 2. synchronized

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: synchronized
subtitle: Like PhonePe showing the count for order 12 reaching 100 with a lock
nodes: Lock | Inside | Next
captions: held | one writer | then the other
pill: ok | focus
step: 1. Lock | Put order 12 and amount 100 on the node Lock. Only one thread owns that lock at a time. The other waits at the door of the block. | focus: 0
step: 2. Inside | Move to Inside and run the sample. On order 12 the first adds 50, then the second adds 50, and the total is 100. | focus: 1
step: 3. Next | On the last node Next, check the boundary. Long work inside the block, such as a network call, stops the other threads. Keep the block small. | focus: 2
:::

Hold the helper story to one order. A synchronized block acquires one lock object. While that thread is inside, another thread waits on the same lock. Do the arithmetic or the status check out loud. Two threads add 50 and 50, and with the lock the count is 100 for order 12. That concrete line is the whole point of studying synchronized with amount 100.

Before you close the page, say the break without looking. Lines outside the lock do not become safe. Only the code inside the block is limited to one thread. Then say the success sample again: order 12, amount 100, under the name synchronized. If either sentence is missing, the revision is not done.

### 2.1 One thread in the block

:::steps
title: One thread in the block
subtitle: Like PhonePe and One thread in the block
nodes: Lock | Inside | Next
captions: held | one writer | then the other
pill: ok | focus
step: 1. Lock | Put order 12 and amount 100 on the node Lock. Only one thread owns that lock at a time. The other waits at the door of the block. | focus: 0
step: 2. Inside | Move to Inside and run the sample. On order 12 the first adds 50, then the second adds 50, and the total is 100. | focus: 1
step: 3. Next | On the last node Next, check the boundary. Long work inside the block, such as a network call, stops the other threads. Keep the block small. | focus: 2
:::

Read this as a bug you want to prevent. Only one thread owns that lock at a time. The other waits at the door of the block. The safe walk uses order 12 and amount 100. On order 12 the first adds 50, then the second adds 50, and the total is 100. That is One thread in the block with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Long work inside the block, such as a network call, stops the other threads. Keep the block small. Keep amount 100 as the good input for One thread in the block, then show the input that must not follow the same branch. That pair is the answer.

This program shows One thread in the block with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java LockedAdds.java run
public class LockedAdds {
    static int count = 0;
    static final Object lock = new Object();
    public static void main(String[] args) throws Exception {
        // synchronized keeps 50 plus 50 from losing an update.
        Thread a = new Thread(() -> { synchronized (lock) { count += 50; } });
        Thread b = new Thread(() -> { synchronized (lock) { count += 50; } });
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("count " + count + " order 12");
    }
}
```

**Expected output**

```output
count 100 order 12
```

### 2.2 The same lock

:::steps
title: The same lock
subtitle: Like PhonePe and The same lock
nodes: Object | Both | Safe
captions: one lock | use it | adds kept
pill: ok | focus
step: 1. Object | Put order 12 and amount 100 on the node Object. Both threads need the same lock object. A new object every time means a different lock. | focus: 0
step: 2. Both | Move to Both and run the sample. The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object. | focus: 1
step: 3. Safe | On the last node Safe, check the boundary. Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object. On the right write the name The same lock. Both threads need the same lock object. A new object every time means a different lock. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain The same lock.

## 3. Two different locks

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: Two different locks
subtitle: Like PhonePe showing the wrong lock leaving a race on order 12
nodes: Lock A | Lock B | Race
captions: thread one | thread two | both inside
pill: ok | focus
step: 1. Lock A | Put order 12 and amount 100 on the node Lock A. Lock identity belongs to the object, not to the class. Two instances are two locks. | focus: 0
step: 2. Lock B | Move to Lock B and run the sample. Order 12 expected amount 100, but with different locks the total can stay 50. | focus: 1
step: 3. Race | On the last node Race, check the boundary. Creating a new Object inside every method and synchronizing on it does nothing useful. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The counter for order 12 can still end at 50 when each thread synchronizes on its own lock and each add is 50. Keep order 12 and amount 100 as the sample beside this case. Call this part Two different locks. Two different lock objects do not see each other. Both threads can be inside at the same time. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Mixing this and some other object means the field is protected sometimes and not always. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Two different locks unfinished if you skip that line.

### 3.1 A different object

:::steps
title: A different object
subtitle: Like PhonePe and A different object
nodes: Lock A | Lock B | Race
captions: thread one | thread two | both inside
pill: ok | focus
step: 1. Lock A | Put order 12 and amount 100 on the node Lock A. Lock identity belongs to the object, not to the class. Two instances are two locks. | focus: 0
step: 2. Lock B | Move to Lock B and run the sample. Order 12 expected amount 100, but with different locks the total can stay 50. | focus: 1
step: 3. Race | On the last node Race, check the boundary. Creating a new Object inside every method and synchronizing on it does nothing useful. | focus: 2
:::

A reviewer asks what A different object changes for a single request. Lock identity belongs to the object, not to the class. Two instances are two locks. You answer with the sample, not with a diagram full of arrows. Order 12 expected amount 100, but with different locks the total can stay 50. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of A different object. Then apply this break: Creating a new Object inside every method and synchronizing on it does nothing useful. Both checks belong in the spoken answer. Keep the name A different object tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 One lock for the field

:::steps
title: One lock for the field
subtitle: Like PhonePe and One lock for the field
nodes: Field | Lock | Rule
captions: count | same object | every write
pill: ok | focus
step: 1. Field | Put order 12 and amount 100 on the node Field. Every read and write of a shared field should sit inside the same lock. | focus: 0
step: 2. Lock | Move to Lock and run the sample. The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock. | focus: 1
step: 3. Rule | On the last node Rule, check the boundary. Reading outside the lock before print can show a stale value. | focus: 2
:::

Learn the rule by executing it once. Every read and write of a shared field should sit inside the same lock. The execution is small on purpose: order 12, amount 100. The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock. After that execution, One lock for the field is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Reading outside the lock before print can show a stale value. If you describe only the green case, a reviewer will ask what One lock for the field does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. synchronized is not join

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ke ek seekhne wale scene mein a system like PhonePe could protect a shared counter so two adds both survive. Yeh PhonePe ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Race aur synchronized sirf padhai ka example hai.
en: In a public learning example, a system like PhonePe could protect a shared counter so two adds both survive. This is not a private number and not an internal design from PhonePe.
:::

:::steps
title: synchronized is not join
subtitle: Like PhonePe showing order 12 still needing join after the lock
nodes: Unlock | Thread | Still
captions: released | running | maybe
pill: ok | focus
step: 1. Unlock | Put order 12 and amount 100 on the node Unlock. Releasing the lock means another thread may enter the block. It does not mean the worker has returned. | focus: 0
step: 2. Thread | Move to Thread and run the sample. Write the final print of amount 100 for order 12 after join. | focus: 1
step: 3. Still | On the last node Still, check the boundary. A synchronized method does not stop the thread. If you called start, you still need join or a pool shutdown. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Print the total 100 for order 12 after both joins. Taking the lock inside the worker is not enough by itself. On the right write the name synchronized is not join. synchronized makes one section mutually exclusive. It does not wait for the thread to finish. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. As soon as the lock is released the other thread may enter. Main can still print first. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain synchronized is not join.

### 4.1 The lock is not the thread end

:::steps
title: The lock is not the thread end
subtitle: Like PhonePe and The lock is not the thread end
nodes: Unlock | Thread | Still
captions: released | running | maybe
pill: ok | focus
step: 1. Unlock | Put order 12 and amount 100 on the node Unlock. Releasing the lock means another thread may enter the block. It does not mean the worker has returned. | focus: 0
step: 2. Thread | Move to Thread and run the sample. Write the final print of amount 100 for order 12 after join. | focus: 1
step: 3. Still | On the last node Still, check the boundary. A synchronized method does not stop the thread. If you called start, you still need join or a pool shutdown. | focus: 2
:::

Separate the word from the effect. The word is The lock is not the thread end. The effect on the sample is next. Releasing the lock means another thread may enter the block. It does not mean the worker has returned. Write the final print of amount 100 for order 12 after join. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. A synchronized method does not stop the thread. If you called start, you still need join or a pool shutdown. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that The lock is not the thread end must handle.

### 4.2 Business steps outside the block

:::steps
title: Business steps outside the block
subtitle: Like PhonePe and Business steps outside the block
nodes: Inside | Outside | Gap
captions: add safe | email | race again
pill: ok | focus
step: 1. Inside | Put order 12 and amount 100 on the node Inside. A line outside the block can overlap with another thread. | focus: 0
step: 2. Outside | Move to Outside and run the sample. The add for order 12 reaches 100 inside the lock, but a list updated outside the lock can still race. | focus: 1
step: 3. Gap | On the last node Gap, check the boundary. Locking the whole method looks safe and becomes slow. Keep only the shared write inside. | focus: 2
:::

Hold the helper story to one order. A line outside the block can overlap with another thread. Do the arithmetic or the status check out loud. The add for order 12 reaches 100 inside the lock, but a list updated outside the lock can still race. That concrete line is the whole point of studying Business steps outside the block with amount 100.

Before you close the page, say the break without looking. Locking the whole method looks safe and becomes slow. Keep only the shared write inside. Then say the success sample again: order 12, amount 100, under the name Business steps outside the block. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: count++ is three steps: read, add, write Another thread can enter in. | count++ is three steps: read, add, write. Another thread can enter in the middle.
line: The second write replaces the whole variable It does not add onto. | The second write replaces the whole variable. It does not add onto the first write.
line: Only one thread owns that lock at a time The other waits. | Only one thread owns that lock at a time. The other waits at the door of the block.
line: Both threads need the same lock object A new object every time. | Both threads need the same lock object. A new object every time means a different lock.
line: Lock identity belongs to the object, not to the class Two instances. | Lock identity belongs to the object, not to the class. Two instances are two locks.
line: Every read and write of a shared field should sit inside the. | Every read and write of a shared field should sit inside the same lock.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A race.** Both read 0 means this in plain words. count++ is three steps: read, add, write. Another thread can enter in the middle. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12 both threads read 0, each add was 50, and the expected total was 100. If you cannot recompute that by hand, the definition is still foggy.
- **2. synchronized.** Read this as a bug you want to prevent. Only one thread owns that lock at a time. The other waits at the door of the block. The safe walk uses order 12 and amount 100. On order 12 the first adds 50, then the second adds 50, and the total is 100. That is One thread in the block with the numbers still visible, not a definition floating alone.
- **3. Two different locks.** A reviewer asks what A different object changes for a single request. Lock identity belongs to the object, not to the class. Two instances are two locks. You answer with the sample, not with a diagram full of arrows. Order 12 expected amount 100, but with different locks the total can stay 50. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. synchronized is not join.** Separate the word from the effect. The word is The lock is not the thread end. The effect on the sample is next. Releasing the lock means another thread may enter the block. It does not mean the worker has returned. Write the final print of amount 100 for order 12 after join. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Both read 0 using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: count++ is three steps: read, add, write. Another thread can enter in the middle. Sample: On order 12 both threads read 0, each add was 50, and the expected total was 100.

1. Write the inputs: order id 12 and amount 100. The node Read holds that sample.
2. Apply the rule: count++ is three steps: read, add, write. Another thread can enter in the middle.
3. Compute the sample result: On order 12 both threads read 0, each add was 50, and the expected total was 100.
4. After that, write the boundary: This race does not happen on one thread. A race needs at least two writers.

**Edges:** Boundary: This race does not happen on one thread. A race needs at least two writers. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run The second write erases the first. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: The second write replaces the whole variable. It does not add onto the first write. Sample: Order 12 prints lost 50 when the expected total was 100.

1. Write the inputs: order id 12 and amount 100. The node Write holds that sample.
2. Apply the rule: The second write replaces the whole variable. It does not add onto the first write.
3. Compute the sample result: Order 12 prints lost 50 when the expected total was 100.
4. After that, write the boundary: A lucky run can still show 100. One green run does not end the race.

**Edges:** Boundary: A lucky run can still show 100. One green run does not end the race. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does One thread in the block change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Only one thread owns that lock at a time. The other waits at the door of the block. Sample: On order 12 the first adds 50, then the second adds 50, and the total is 100.

1. Write the inputs: order id 12 and amount 100. The node Lock holds that sample.
2. Apply the rule: Only one thread owns that lock at a time. The other waits at the door of the block.
3. Compute the sample result: On order 12 the first adds 50, then the second adds 50, and the total is 100.
4. After that, write the boundary: Long work inside the block, such as a network call, stops the other threads. Keep the block small.

**Edges:** Boundary: Long work inside the block, such as a network call, stops the other threads. Keep the block small. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk The same lock by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: Both threads need the same lock object. A new object every time means a different lock. Sample: The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object.

1. Write the inputs: order id 12 and amount 100. The node Object holds that sample.
2. Apply the rule: Both threads need the same lock object. A new object every time means a different lock.
3. Compute the sample result: The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object.
4. After that, write the boundary: Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object.

**Edges:** Boundary: Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of A different object, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: Lock identity belongs to the object, not to the class. Two instances are two locks. Sample: Order 12 expected amount 100, but with different locks the total can stay 50.

1. Write the inputs: order id 12 and amount 100. The node Lock A holds that sample.
2. Apply the rule: Lock identity belongs to the object, not to the class. Two instances are two locks.
3. Compute the sample result: Order 12 expected amount 100, but with different locks the total can stay 50.
4. After that, write the boundary: Creating a new Object inside every method and synchronizing on it does nothing useful.

**Edges:** Boundary: Creating a new Object inside every method and synchronizing on it does nothing useful. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach One lock for the field to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Every read and write of a shared field should sit inside the same lock. Sample: The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock.

1. Write the inputs: order id 12 and amount 100. The node Field holds that sample.
2. Apply the rule: Every read and write of a shared field should sit inside the same lock.
3. Compute the sample result: The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock.
4. After that, write the boundary: Reading outside the lock before print can show a stale value.

**Edges:** Boundary: Reading outside the lock before print can show a stale value. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Race and synchronized. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for PhonePe.

## Q&A

:::qa
What is One thread in the block, in one definition a fresher can repeat?
---
Only one thread owns that lock at a time. The other waits at the door of the block. The sample for this answer is order 12 with amount 100. On order 12 the first adds 50, then the second adds 50, and the total is 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Long work inside the block, such as a network call, stops the other threads. Keep the block small. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run The same lock on order 12 with amount 100?
---
Both threads need the same lock object. A new object every time means a different lock. The sample for this answer is order 12 with amount 100. The 50 plus 50 for order 12 stay at 100 only when the lock is the one shared object. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Locking on a string literal can be dangerous because that same string may be used elsewhere. Keep a private final object. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of A different object?
---
Lock identity belongs to the object, not to the class. Two instances are two locks. The sample for this answer is order 12 with amount 100. Order 12 expected amount 100, but with different locks the total can stay 50. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Creating a new Object inside every method and synchronizing on it does nothing useful. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for One lock for the field?
---
Every read and write of a shared field should sit inside the same lock. The sample for this answer is order 12 with amount 100. The count 100 for order 12 is trustworthy only when both adds and the final read happen with that lock. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Reading outside the lock before print can show a stale value. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Both read 0?
---
count++ is three steps: read, add, write. Another thread can enter in the middle. The sample for this answer is order 12 with amount 100. On order 12 both threads read 0, each add was 50, and the expected total was 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. This race does not happen on one thread. A race needs at least two writers. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for The second write erases the first, and why those numbers?
---
The second write replaces the whole variable. It does not add onto the first write. The sample for this answer is order 12 with amount 100. Order 12 prints lost 50 when the expected total was 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A lucky run can still show 100. One green run does not end the race. Do not invent a private number or an internal design for PhonePe, because you do not have that data. You may say that a system like PhonePe could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

