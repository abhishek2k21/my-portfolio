---
title: Atomics
slug: atomics
section: java-concurrency
description: "Learn AtomicInteger by tracing order 12 and amount 100, where addAndGet is one step and compareAndSet wins only if the value is unchanged."
tags: [atomic, cas, volatile]
---

## Introduction

Atomics is a rule you should be able to say out loud in a backend interview. Atomic means the read and the write happen as one step so another thread cannot slip in between. AtomicInteger is that kind of int. A picture that helps: one press on the counter adds 50. Two people cannot both see 0 and both write 50. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: AtomicInteger, addAndGet, compareAndSet, and volatile is not enough. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: two compareAndSet calls that both expect 100 cannot both win. The second fails. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. AtomicInteger

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: AtomicInteger
subtitle: Like Zerodha showing the count for order 12 staying atomic
nodes: Read | Add | Write
captions: inside | one call | no gap
pill: ok | focus
step: 1. Read | Put order 12 and amount 100 on the node Read. One step means another thread does not see a half finished update. | focus: 0
step: 2. Add | Move to Add and run the sample. On order 12, 50 plus 50 become 100 through atomic adds. | focus: 1
step: 3. Write | On the last node Write, check the boundary. A plain int plus plus is not one step. Replace it with atomic when the field is shared. | focus: 2
:::

Learn the rule by executing it once. AtomicInteger is a class whose updates behave like one hardware step. The execution is small on purpose: order 12, amount 100. Two threads add 50 and 50, and the count for order 12 is 100. After that execution, AtomicInteger is a thing you did, not a heading you memorised.

The failure mode is part of the feature. get and then set are each atomic, but the pair is not. Someone else can write in between. If you describe only the green case, a reviewer will ask what AtomicInteger does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 One step

:::steps
title: One step
subtitle: Like Zerodha and One step
nodes: Read | Add | Write
captions: inside | one call | no gap
pill: ok | focus
step: 1. Read | Put order 12 and amount 100 on the node Read. One step means another thread does not see a half finished update. | focus: 0
step: 2. Add | Move to Add and run the sample. On order 12, 50 plus 50 become 100 through atomic adds. | focus: 1
step: 3. Write | On the last node Write, check the boundary. A plain int plus plus is not one step. Replace it with atomic when the field is shared. | focus: 2
:::

One step means this in plain words. One step means another thread does not see a half finished update. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12, 50 plus 50 become 100 through atomic adds. If you cannot recompute that by hand, the definition is still foggy.

The boundary for One step is the case people skip. A plain int plus plus is not one step. Replace it with atomic when the field is shared. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

This program shows One step with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java AtomicAdds.java run
public class AtomicAdds {
    public static void main(String[] args) throws Exception {
        // addAndGet is one step, so 50 plus 50 stays 100 after both joins.
        java.util.concurrent.atomic.AtomicInteger count = new java.util.concurrent.atomic.AtomicInteger(0);
        Thread a = new Thread(() -> count.addAndGet(50));
        Thread b = new Thread(() -> count.addAndGet(50));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("count " + count.get() + " order 12");
    }
}
```

**Expected output**

```output
count 100 order 12
```

### 1.2 get then set is a gap

:::steps
title: get then set is a gap
subtitle: Like Zerodha and get then set is a gap
nodes: Get | Think | Set
captions: saw 100 | gap | someone else
pill: ok | focus
step: 1. Get | Put order 12 and amount 100 on the node Get. get returns the value. set replaces it. Between them someone else can set. | focus: 0
step: 2. Think | Move to Think and run the sample. Getting amount 100 for order 12 and setting later is a race. addAndGet is not. | focus: 1
step: 3. Set | On the last node Set, check the boundary. This pattern is called check then act. The atomic class gives compareAndSet for it. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Getting amount 100 for order 12 and setting later is a race. addAndGet is not. Call this part get then set is a gap. get returns the value. set replaces it. Between them someone else can set. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. This pattern is called check then act. The atomic class gives compareAndSet for it. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave get then set is a gap unfinished if you skip that line.

## 2. addAndGet

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: addAndGet
subtitle: Like Zerodha showing 50 and 50 on order 12
nodes: Old | Add | New
captions: 0 | 50 | 50
pill: ok | focus
step: 1. Old | Put order 12 and amount 100 on the node Old. The return is the new value, not the old one. The next line can use that new number. | focus: 0
step: 2. Add | Move to Add and run the sample. After two addAndGet calls of 50, the total for order 12 is 100. | focus: 1
step: 3. New | On the last node New, check the boundary. A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race. | focus: 2
:::

Hold the helper story to one order. addAndGet adds a number and returns the new total, in one call. Do the arithmetic or the status check out loud. The first adds 50, the second adds 50, and the count for order 12 is 100. That concrete line is the whole point of studying addAndGet with amount 100.

Before you close the page, say the break without looking. If you ignore the return value and keep using an old local variable, your own math stays old. Then say the success sample again: order 12, amount 100, under the name addAndGet. If either sentence is missing, the revision is not done.

### 2.1 Add and return the new value

:::steps
title: Add and return the new value
subtitle: Like Zerodha and Add and return the new value
nodes: Old | Add | New
captions: 0 | 50 | 50
pill: ok | focus
step: 1. Old | Put order 12 and amount 100 on the node Old. The return is the new value, not the old one. The next line can use that new number. | focus: 0
step: 2. Add | Move to Add and run the sample. After two addAndGet calls of 50, the total for order 12 is 100. | focus: 1
step: 3. New | On the last node New, check the boundary. A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race. | focus: 2
:::

Read this as a bug you want to prevent. The return is the new value, not the old one. The next line can use that new number. The safe walk uses order 12 and amount 100. After two addAndGet calls of 50, the total for order 12 is 100. That is Add and return the new value with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race. Keep amount 100 as the good input for Add and return the new value, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 Join, then print

:::steps
title: Join, then print
subtitle: Like Zerodha and Join, then print
nodes: Start | Join | 100
captions: both | wait | then print
pill: ok | focus
step: 1. Start | Put order 12 and amount 100 on the node Start. An atomic add does not wait for the thread to finish. Join or a future is that wait. | focus: 0
step: 2. Join | Move to Join and run the sample. Print 100 for order 12 only after both threads have been joined. | focus: 1
step: 3. 100 | On the last node 100, check the boundary. Even with atomic updates, skipping join can show anything from 0 up to 100. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Print 100 for order 12 only after both threads have been joined. On the right write the name Join, then print. An atomic add does not wait for the thread to finish. Join or a future is that wait. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Even with atomic updates, skipping join can show anything from 0 up to 100. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Join, then print. Keep the name Join, then print tied to order 12 and amount 100 so the revision stays concrete.

## 3. compareAndSet

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: compareAndSet
subtitle: Like Zerodha showing the first CAS winning for order 12
nodes: Expect | See | Set
captions: 100 | still 100 | 80
pill: ok | focus
step: 1. Expect | Put order 12 and amount 100 on the node Expect. CAS does two things together: compare and set. Nobody can enter in the middle. | focus: 0
step: 2. See | Move to See and run the sample. On order 12 the first call changes amount 100 to 80. | focus: 1
step: 3. Set | On the last node Set, check the boundary. Retrying in a loop on false is common. Without a limit it can burn CPU. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The first CAS turns 100 into 80 and returns true. The second expects 100, returns false, for order 12. Call this part compareAndSet. compareAndSet changes the value only when it is still the value you saw. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Ignoring false and moving on brings the lost update back. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave compareAndSet unfinished if you skip that line. Keep the name compareAndSet tied to order 12 and amount 100 so the revision stays concrete.

### 3.1 Only if the value is still the same

:::steps
title: Only if the value is still the same
subtitle: Like Zerodha and Only if the value is still the same
nodes: Expect | See | Set
captions: 100 | still 100 | 80
pill: ok | focus
step: 1. Expect | Put order 12 and amount 100 on the node Expect. CAS does two things together: compare and set. Nobody can enter in the middle. | focus: 0
step: 2. See | Move to See and run the sample. On order 12 the first call changes amount 100 to 80. | focus: 1
step: 3. Set | On the last node Set, check the boundary. Retrying in a loop on false is common. Without a limit it can burn CPU. | focus: 2
:::

A reviewer asks what Only if the value is still the same changes for a single request. CAS does two things together: compare and set. Nobody can enter in the middle. You answer with the sample, not with a diagram full of arrows. On order 12 the first call changes amount 100 to 80. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Only if the value is still the same. Then apply this break: Retrying in a loop on false is common. Without a limit it can burn CPU. Both checks belong in the spoken answer.

This program shows Only if the value is still the same with the JDK only. It is real JDK code, and it is not a framework simulation. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java CasAmount.java run
public class CasAmount {
    public static void main(String[] args) {
        // The second compareAndSet fails because the value is no longer 100.
        java.util.concurrent.atomic.AtomicInteger amount = new java.util.concurrent.atomic.AtomicInteger(100);
        boolean first = amount.compareAndSet(100, 80);
        boolean second = amount.compareAndSet(100, 70);
        System.out.println("first " + first + " second " + second + " now " + amount.get() + " order 12");
    }
}
```

**Expected output**

```output
first true second false now 80 order 12
```

### 3.2 The second fails

:::steps
title: The second fails
subtitle: Like Zerodha and The second fails
nodes: First | Second | Now
captions: true | false | 80
pill: ok | focus
step: 1. First | Put order 12 and amount 100 on the node First. The second CAS still expects 100, but the value is already 80, so it returns false. | focus: 0
step: 2. Second | Move to Second and run the sample. For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Now | On the last node Now, check the boundary. False does not always mean a bug. Sometimes it means someone else updated first. | focus: 2
:::

Learn the rule by executing it once. The second CAS still expects 100, but the value is already 80, so it returns false. The execution is small on purpose: order 12, amount 100. For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case. After that execution, The second fails is a thing you did, not a heading you memorised.

The failure mode is part of the feature. False does not always mean a bug. Sometimes it means someone else updated first. If you describe only the green case, a reviewer will ask what The second fails does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. volatile is not enough

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could add to a counter in one atomic step. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Atomics sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could add to a counter in one atomic step. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: volatile is not enough
subtitle: Like Zerodha showing the counter for order 12 not saved by volatile
nodes: Write | Volatile | Read
captions: published | visible | new value
pill: ok | focus
step: 1. Write | Put order 12 and amount 100 on the node Write. The promise of volatile is visibility. An old cached copy will not be what you read. | focus: 0
step: 2. Volatile | Move to Volatile and run the sample. If the flag for order 12 becomes true after amount 100, a reader will see true. | focus: 1
step: 3. Read | On the last node Read, check the boundary. Visibility does not mean an atomic increment. Keep the two words apart in an interview. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Both threads can see the latest 100 and still both write 101 from it on the counter for order 12. On the right write the name volatile is not enough. volatile shows the latest write. It does not turn three steps into one step. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. volatile is fine for a flag with one writer and many readers. It is not fine for a counter. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain volatile is not enough.

### 4.1 The latest value

:::steps
title: The latest value
subtitle: Like Zerodha and The latest value
nodes: Write | Volatile | Read
captions: published | visible | new value
pill: ok | focus
step: 1. Write | Put order 12 and amount 100 on the node Write. The promise of volatile is visibility. An old cached copy will not be what you read. | focus: 0
step: 2. Volatile | Move to Volatile and run the sample. If the flag for order 12 becomes true after amount 100, a reader will see true. | focus: 1
step: 3. Read | On the last node Read, check the boundary. Visibility does not mean an atomic increment. Keep the two words apart in an interview. | focus: 2
:::

Separate the word from the effect. The word is The latest value. The effect on the sample is next. The promise of volatile is visibility. An old cached copy will not be what you read. If the flag for order 12 becomes true after amount 100, a reader will see true. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Visibility does not mean an atomic increment. Keep the two words apart in an interview. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that The latest value must handle.

### 4.2 Atomic for a counter

:::steps
title: Atomic for a counter
subtitle: Like Zerodha and Atomic for a counter
nodes: Read | Add | Lost
captions: same 100 | both +1 | one lost
pill: ok | focus
step: 1. Read | Put order 12 and amount 100 on the node Read. A counter needs atomic because two latest reads can still see the same number. | focus: 0
step: 2. Add | Move to Add and run the sample. On order 12 both saw 100 and both wrote 101, so one increment was lost. | focus: 1
step: 3. Lost | On the last node Lost, check the boundary. volatile does not fix int plus plus. AtomicInteger incrementAndGet does. | focus: 2
:::

Hold the helper story to one order. A counter needs atomic because two latest reads can still see the same number. Do the arithmetic or the status check out loud. On order 12 both saw 100 and both wrote 101, so one increment was lost. That concrete line is the whole point of studying Atomic for a counter with amount 100.

Before you close the page, say the break without looking. volatile does not fix int plus plus. AtomicInteger incrementAndGet does. Then say the success sample again: order 12, amount 100, under the name Atomic for a counter. If either sentence is missing, the revision is not done. Keep the name Atomic for a counter tied to order 12 and amount 100 so the revision stays concrete.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: One step means another thread does not see a half finished update. | One step means another thread does not see a half finished update.
line: get returns the value set replaces it Between them someone else can. | get returns the value. set replaces it. Between them someone else can set.
line: The return is the new value, not the old one The next. | The return is the new value, not the old one. The next line can use that new number.
line: An atomic add does not wait for the thread to finish Join. | An atomic add does not wait for the thread to finish. Join or a future is that wait.
line: CAS does two things together: compare and set Nobody can enter in. | CAS does two things together: compare and set. Nobody can enter in the middle.
line: The second CAS still expects 100, but the value is already 80,. | The second CAS still expects 100, but the value is already 80, so it returns false.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. AtomicInteger.** One step means this in plain words. One step means another thread does not see a half finished update. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. On order 12, 50 plus 50 become 100 through atomic adds. If you cannot recompute that by hand, the definition is still foggy.
- **2. addAndGet.** Read this as a bug you want to prevent. The return is the new value, not the old one. The next line can use that new number. The safe walk uses order 12 and amount 100. After two addAndGet calls of 50, the total for order 12 is 100. That is Add and return the new value with the numbers still visible, not a definition floating alone.
- **3. compareAndSet.** A reviewer asks what Only if the value is still the same changes for a single request. CAS does two things together: compare and set. Nobody can enter in the middle. You answer with the sample, not with a diagram full of arrows. On order 12 the first call changes amount 100 to 80. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. volatile is not enough.** Separate the word from the effect. The word is The latest value. The effect on the sample is next. The promise of volatile is visibility. An old cached copy will not be what you read. If the flag for order 12 becomes true after amount 100, a reader will see true. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain One step using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: One step means another thread does not see a half finished update. Sample: On order 12, 50 plus 50 become 100 through atomic adds.

1. Write the inputs: order id 12 and amount 100. The node Read holds that sample.
2. Apply the rule: One step means another thread does not see a half finished update.
3. Compute the sample result: On order 12, 50 plus 50 become 100 through atomic adds.
4. After that, write the boundary: A plain int plus plus is not one step. Replace it with atomic when the field is shared.

**Edges:** Boundary: A plain int plus plus is not one step. Replace it with atomic when the field is shared. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run get then set is a gap. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: get returns the value. set replaces it. Between them someone else can set. Sample: Getting amount 100 for order 12 and setting later is a race. addAndGet is not.

1. Write the inputs: order id 12 and amount 100. The node Get holds that sample.
2. Apply the rule: get returns the value. set replaces it. Between them someone else can set.
3. Compute the sample result: Getting amount 100 for order 12 and setting later is a race. addAndGet is not.
4. After that, write the boundary: This pattern is called check then act. The atomic class gives compareAndSet for it.

**Edges:** Boundary: This pattern is called check then act. The atomic class gives compareAndSet for it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Add and return the new value change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: The return is the new value, not the old one. The next line can use that new number. Sample: After two addAndGet calls of 50, the total for order 12 is 100.

1. Write the inputs: order id 12 and amount 100. The node Old holds that sample.
2. Apply the rule: The return is the new value, not the old one. The next line can use that new number.
3. Compute the sample result: After two addAndGet calls of 50, the total for order 12 is 100.
4. After that, write the boundary: A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race.

**Edges:** Boundary: A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Join, then print by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: An atomic add does not wait for the thread to finish. Join or a future is that wait. Sample: Print 100 for order 12 only after both threads have been joined.

1. Write the inputs: order id 12 and amount 100. The node Start holds that sample.
2. Apply the rule: An atomic add does not wait for the thread to finish. Join or a future is that wait.
3. Compute the sample result: Print 100 for order 12 only after both threads have been joined.
4. After that, write the boundary: Even with atomic updates, skipping join can show anything from 0 up to 100.

**Edges:** Boundary: Even with atomic updates, skipping join can show anything from 0 up to 100. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Only if the value is still the same, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: CAS does two things together: compare and set. Nobody can enter in the middle. Sample: On order 12 the first call changes amount 100 to 80.

1. Write the inputs: order id 12 and amount 100. The node Expect holds that sample.
2. Apply the rule: CAS does two things together: compare and set. Nobody can enter in the middle.
3. Compute the sample result: On order 12 the first call changes amount 100 to 80.
4. After that, write the boundary: Retrying in a loop on false is common. Without a limit it can burn CPU.

**Edges:** Boundary: Retrying in a loop on false is common. Without a limit it can burn CPU. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach The second fails to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: The second CAS still expects 100, but the value is already 80, so it returns false. Sample: For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node First holds that sample.
2. Apply the rule: The second CAS still expects 100, but the value is already 80, so it returns false.
3. Compute the sample result: For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: False does not always mean a bug. Sometimes it means someone else updated first.

**Edges:** Boundary: False does not always mean a bug. Sometimes it means someone else updated first. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Atomics. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Zerodha.

## Q&A

:::qa
What is Add and return the new value, in one definition a fresher can repeat?
---
The return is the new value, not the old one. The next line can use that new number. The sample for this answer is order 12 with amount 100. After two addAndGet calls of 50, the total for order 12 is 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A negative add is also atomic. If you send a minus by mistake, the total drops, and that is not a race. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Join, then print on order 12 with amount 100?
---
An atomic add does not wait for the thread to finish. Join or a future is that wait. The sample for this answer is order 12 with amount 100. Print 100 for order 12 only after both threads have been joined. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Even with atomic updates, skipping join can show anything from 0 up to 100. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Only if the value is still the same?
---
CAS does two things together: compare and set. Nobody can enter in the middle. The sample for this answer is order 12 with amount 100. On order 12 the first call changes amount 100 to 80. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Retrying in a loop on false is common. Without a limit it can burn CPU. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for The second fails?
---
The second CAS still expects 100, but the value is already 80, so it returns false. The sample for this answer is order 12 with amount 100. For order 12 the value stays 80. 70 is not written. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. False does not always mean a bug. Sometimes it means someone else updated first. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining One step?
---
One step means another thread does not see a half finished update. The sample for this answer is order 12 with amount 100. On order 12, 50 plus 50 become 100 through atomic adds. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A plain int plus plus is not one step. Replace it with atomic when the field is shared. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for get then set is a gap, and why those numbers?
---
get returns the value. set replaces it. Between them someone else can set. The sample for this answer is order 12 with amount 100. Getting amount 100 for order 12 and setting later is a race. addAndGet is not. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. This pattern is called check then act. The atomic class gives compareAndSet for it. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

