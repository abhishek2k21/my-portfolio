---
title: Arrays
slug: arrays
section: dsa
description: Range sums from prefix totals, a one-step rotate, and Kadane's best consecutive sum.
tags: [arrays, prefix-sum, rotation]
---

## Introduction

You have already built an array. You already know the slot, the index, and `length`. In this course an array does not stay a plain box of storage. Questions are asked on that same line. "What is the sum of this range?" and "shift the whole line one step to the right." Neither question asks for a new array rule. Each one makes the old index fast and safe.

This chapter asks three questions. Why does a prefix sum turn a range into a subtraction after one pass of addition? In a right rotate, why must the last value be saved first, and which direction should the index walk? Where can a fixed size and an off-by-one cut these two programs?

The examples are small so you can count on your fingers. The first array is `2, 1, 3, 4`. The end of the prefix is `10`. The sum from index `1` through `3` is `8`. The second array is `1, 2, 3, 4`. After a right rotate by one it becomes `4, 1, 2, 3`. The program does not print every slot. Match the lines that appear with the full line. A middle number is not gone. It is only not printed.

In a backend these ideas show up in a running total on a bill, and in moving the last item of a queue to the front. Trace four slots cleanly first. A long list follows the same rule.

## 1. Prefix sums

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: cart ki running total pehle se rakhta hai, taaki ek price range ek subtraction se nikal aaye.
en: IRCTC stores a cart's running total so one price range comes out with a subtraction. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Cart prefix
subtitle: Like IRCTC taking a range bill from cart prefix totals
nodes: [2] | [3] | [6] | [10]
captions: start | so far | so far | all
pill: ok | one subtract
step: 1. First item | The prefix is that item's price | focus: 0
step: 2. Add forward | Left total plus this price | focus: 1
step: 3. Range bill | The end minus the slot before the start | focus: 2
step: 4. [10] | In "Cart prefix", [10] is the last stop, after [6]. The note "all" is what you check on this stop: [10] means all at this moment. | focus: 3
:::

Adding a range from scratch every time becomes expensive. A prefix keeps that sum in advance. One slot remembers the total up to here.

Flipkart keeps a running total of a cart so a later question about a slice of prices does not walk the cart again. The sample numbers below are the chapter's own array, not a Flipkart receipt. The idea is the prefix.

### 1.1 Build the prefix

:::steps
title: Build the prefix
subtitle: Like a worked trace of Build the prefix
nodes: pre[i] | a[0] | a[i] | 2, 1, 3, 4
captions: start | check | result | edge
pill: ok | trace
step: 1. pre[i] | pre[i] means the sum from a[0] through a[i], including both ends. | focus: 0
step: 2. a[0] | It is the accumulated total up to that point. | focus: 1
step: 3. a[i] | Like a scoreboard that shows the total after each over, not the runs of that over alone. | focus: 2
step: 4. 2, 1, 3, 4 | The next question comes out of the total. | focus: 3
:::

`pre[i]` means the sum from `a[0]` through `a[i]`, including both ends. It is not only `a[i]`. It is the accumulated total up to that point. Like a scoreboard that shows the total after each over, not the runs of that over alone. The next question comes out of the total. You do not count again from the start.

The array is `2, 1, 3, 4`. `pre[0]` is simply `a[0]`, which is `2`. There is nothing to its left, so there is no older total to add. The loop starts at `i = 1`. `pre[1] = pre[0] + a[1] = 2 + 1 = 3`. `pre[2] = 3 + 3 = 6`. `pre[3] = 6 + 4 = 10`. The final `10` is the sum of the whole array. The program prints this `pre[3]`.

Why does the loop start at `1`? If you write `pre[i - 1]` at `i = 0`, you ask for `pre[-1]`. That slot does not exist. The program crashes. The first slot has to be filled by hand. The remaining slots take the total of their left neighbor and add their own value. It is one formula, except the first place needs an edge.

```text
pre[0] = a[0];
pre[i] = pre[i - 1] + a[i];
```

The new array `pre` is as long as `a`. That extra space is `O(n)`. The time is also one loop, `O(n)`. We pay that rent because later range questions will not run a loop. Build once, subtract many times. This sample has only one question. Keep the habit anyway. An interview often has many questions.

Picture the four prefix cells as a cart line: `[2]`, then `[3]`, then `[6]`, then `[10]`. Each cell is the bill so far, not the price of that item alone. Flipkart stores exactly that row beside the cart. Asking for a slice then becomes arithmetic.

### 1.2 A range sum

The values at indexes `1, 2, 3` are `1, 3, 4`. Their sum is `8`. `pre[3]` contains those three, and it also contains the value `2` at index `0`. `pre[3]` is `10`. `pre[0]` is `2`. `10 - 2 = 8`. The subtraction removed the part that sat before the range.

Remember the rule. The sum from index `L` to index `R` is `pre[R] - pre[L - 1]` when `L` is not zero. `L - 1` is the slot one step before the start of the range. Here `L` is `1` and `R` is `3`, so `pre[3] - pre[0]`. People sometimes write `pre[3] - pre[1]`, because the range looks like it starts at `1`. `pre[1]` itself is `3`, and it already includes `a[1]`. Subtract that and `a[1]` leaves too. What remains is `7`, which is wrong. The index you remove is not the start. It is one step before the start.

If the range starts at index `0`, there is nothing on the left to remove. Then the whole `pre[R]` is the answer. This program did not take that case. It took a range in the middle so the subtraction would show. Both cases are one idea. "Remove the total that sits before the range." When the range starts at zero, the total before it is `0`.

Why is this one step? Without a prefix, `1 + 3 + 4` needs three additions. A longer range needs that many additions. After the prefix, a long range is still one subtraction. The build loop has already been paid. This wins when many ranges are asked on the same array. Understand it even on one range, because this line will return again and again.

```java PrefixSum.java run
public class PrefixSum {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        int sum = pre[3] - pre[0];
        System.out.println(pre[3]);
        System.out.println(sum);
    }
}
```

**Expected output**

```output
10
8
```

The first line is `pre[3]`. `2 + 1 + 3 + 4 = 10`. The second line is `pre[3] - pre[0]`, which is `10 - 2 = 8`. That is the sum of indexes `1` through `3`: `1 + 3 + 4`. The value `2` at index `0` is not in this range. That is why it was subtracted.

## 2. Rotate

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: cart ki aakhri item ko front pe lata hai aur baaki items ko ek kadam right khiska hai.
en: Uber moves the last cart item to the front and shift every other item one step to the right. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Right by one
subtitle: Like Uber moving the last cart item to the front
nodes: 4 | 1 | 2 | 3
captions: front | shifted | shifted | end
pill: ok | in place
step: 1. Save the last | Hold 4 before any overwrite | focus: 0
step: 2. Write from the end | Each slot takes its left neighbor | focus: 1
step: 1. Front | The saved 4 lands at index 0 | focus: 0
step: 3. 2 | In "Right by one", 2 sits between 1 and 3. The note "shifted" is what you check on this stop: 2 means shifted at this moment. | focus: 2
step: 4. 3 | In "Right by one", 3 is the last stop, after 2. The note "end" is what you check on this stop: 3 means end at this moment. | focus: 3
:::

A right rotate by one means every value moves one index forward. The value that sat in the last slot comes to the front. The length of the array does not grow. Only the values turn.

### 2.1 Right by one

:::steps
title: Right by one
subtitle: Like a worked trace of Right by one
nodes: 1, 2, 3, 4 | 4, 1, 2, 3 | 4 | 3
captions: start | check | result | edge
pill: ok | trace
step: 1. 1, 2, 3, 4 | After a right rotate by one we want 4, 1, 2, 3. | focus: 0
step: 2. 4, 1, 2, 3 | The 4 that was at index 3 is at index 0. | focus: 1
step: 3. 4 | The 4 that was at index 3 is at index 0. | focus: 2
step: 4. 3 | The same four are there, only their places changed. | focus: 3
:::

The array is `1, 2, 3, 4`. After a right rotate by one we want `4, 1, 2, 3`. The `4` that was at index `3` is at index `0`. The `1` that was at index `0` is at index `1`. `2` moves one step right. `3` moves one step right. No number is new. No number is deleted. The same four are there, only their places changed.

Save the last value in `last` first. Here `last` is `4`. If you do not save it first, the shift will overwrite that slot. `4` will be erased. Nothing will remain to put at the front later. `last` is one variable. It is not a whole second array. The extra space is `O(1)`. This is the in-place idea from the previous chapter.

Then the loop walks backward. `i` starts at `length - 1`, which is `3`. `a[3] = a[2]` makes the array `1, 2, 3, 3`. At `i = 2`, `a[2] = a[1]`, and the array is `1, 2, 2, 3`. At `i = 1`, `a[1] = a[0]`, and the array is `1, 1, 2, 3`. The loop stops. Now `a[0] = last`, and the array is `4, 1, 2, 3`. That was the request.

The program prints `a[0]`, `a[1]`, and `a[3]`. Those are `4`, `1`, and `3`. The value `2` at index `2` is not printed. The full line is still `4, 1, 2, 3`. Do not read the three output lines as a broken line. Three indexes were chosen.

Flipkart rotates a cart this way when the last item should stand at the front and every other item should slide one step right. The nodes `4 | 1 | 2 | 3` are that result for the sample `1, 2, 3, 4`. They are chapter numbers, not a live cart.

### 2.2 Index movement

Each slot takes its left neighbor into itself. That is what `a[i] = a[i - 1]` means. The value moved one step right. The left slot still holds the old value, until the loop reaches it. That is why the direction is right to left. Write the right slot first. Write the left slot after that.

If you walk the other way, left to right, the first write does the damage. `a[1] = a[0]` erases the original `2`. Index `2` needed that original `2`. It would already be gone. Every later value would fill with the same number. Walking backward is the safety. The slot you overwrite has already been copied to the right. The old value of the last slot sits in `last`. There was no place to its right to keep it. That is why it lives in a separate variable.

The loop stops at `i > 0`. If you run `i = 0`, you write `a[0] = a[-1]`. A negative index crashes. Index `0` is not filled from a neighbor. It is filled from `last`. Those are two separate steps. Do not stuff them into one loop.

```text
last = a[length - 1]
a[i] = a[i - 1]    // i from the end down to 1
a[0] = last
```

Turning more than one step to the right is the older sibling of this idea. The new index is `(old index + k) mod length`. At `k = 1` this program is easy to see. `mod` is there because past the end is the front. In this chapter `k` is only `1`, so you can watch the shift on a line. Write a larger `k` when this one step is clear to the eye.

```java RotateRight.java run
public class RotateRight {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 3, 4};
        int last = a[a.length - 1];
        for (int i = a.length - 1; i > 0; i--) a[i] = a[i - 1];
        a[0] = last;
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
4
1
3
```

The starting line was `1, 2, 3, 4`. After a right rotate by one the line is `4, 1, 2, 3`. `a[0]` is `4`. `a[1]` is `1`. `a[3]` is `3`. The middle `a[2]` is `2`. It was not printed. Three lines are three indexes, not a hidden full value that disappeared.

## 3. Habits

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: fixed cart mein sirf index 0 se length minus one tak likhe, kyunki ek aage wala slot hai hi nahi.
en: Google Maps writes a fixed cart only from index 0 through length minus one, because the next slot does not exist. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Safe slots
subtitle: Like Google Maps keeping cart indexes from 0 through the last slot
nodes: [0] | [1] | [2] | [3]
captions: ok | ok | ok | last
pill: bad | no [4]
step: 4. Length 4 | Valid indexes are 0, 1, 2, and 3 | focus: 3
step: 2. One past the end | Slot 4 does not exist and crashes | focus: 1
step: 3. Range edge | Remove the index one step before the start | focus: 2
step: 1. [0] | In "Safe slots", [0] is the first stop, before [1]. The note "ok" is what you check on this stop: [0] means ok at this moment. | focus: 0
:::

These two programs do not teach new syntax. They catch two old mistakes. The size is fixed. The index slips by one.

### 3.1 Fixed size

:::steps
title: Fixed size
subtitle: Like a worked trace of Fixed size
nodes: new int[a.length] | a[4] | 4 | 0, 1, 2, 3
captions: start | check | result | edge
pill: ok | trace
step: 1. new int[a.length] | builds as many slots as exist right now. | focus: 0
step: 2. a[4] | Four numbers, four slots. | focus: 1
step: 3. 4 | You cannot write a[4] when the length is 4. | focus: 2
step: 4. 0, 1, 2, 3 | A rotate does not open a fifth slot. | focus: 3
:::

`new int[a.length]` builds as many slots as exist right now. Four numbers, four slots. You cannot write `a[4]` when the length is `4`. The valid indexes are `0, 1, 2, 3`. A rotate does not open a fifth slot. It turns the values inside the four slots. A prefix also asks for the same length in a second tray. The longer tray does not grow by itself.

This rule already appeared in Java core. It matters even more here, because an algorithm starts to think "I need one more place." If you need extra room, ask for a new array, with a size. Do not imagine the old array got longer. `length` is final. You cannot assign to it.

If you write the rotation into a new array, that can also be correct. Fill each new place from `(i + 1) mod length`, and put the last item at the front. The space becomes `O(n)`. The rotate in this chapter keeps `O(1)` extra space, because an interview question often asks for that. Both are correct. Their bills differ. Choose the bill before you write.

A system like Flipkart with a fixed cart of four slots has the same edge. Indexes `[0]`, `[1]`, `[2]`, and `[3]` are the whole cart. There is no `[4]`. That is the fixed-size habit, not a claim about Flipkart memory.

### 3.2 Off-by-one

Off-by-one means the range is one slot too far forward or one slot too far back. In an array that is a crash, or a quietly wrong sum. Both programs hold this danger in a different place.

In the prefix, the loop runs from `i = 1` while `i < a.length`. `i <= a.length` will read `a[4]` on the last trip. That slot does not exist. In a range sum, write `pre[L - 1]` only when `L > 0`. Do not subtract `L` itself. The `7` from `pre[3] - pre[1]` above is the arithmetic of that off-by-one. The code keeps running. The answer is wrong. No crash, just a lie. That is more dangerous, because without a test you will believe it.

The rotate has two edges. Start `i` at `length - 1`, not at `length`. `a[length]` is not a slot. Stop the loop at `i > 0`, not at `i >= 0`. At zero there is no left neighbor. And read `last` before the shift. If you read it afterwards, the slot has already changed. Some other number will go to the front instead of `4`.

> Remember: an index starts at `0`. The total before a range is `pre[L - 1]`, not `pre[L]`. In a rotate, save the last value first, and start the shift from the end.

Run these mistakes once on paper. Build the prefix of `2, 1, 3, 4` yourself. Then turn `1, 2, 3, 4` one step right and write all four slots. Also write the number the program does not print. A trace by eye catches the bug faster than the compiler.

## 4. Kadane's algorithm

:::company
name: Zomato
hi: Zomato roz ke trip profit ki line se sabse bada lagatar hissa nikal hai. Kadane wahi running sum rakhta hai. Yeh khule mein dikhta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai.
en: Zomato scans a line of daily trip profit and keep the best consecutive stretch. Kadane keeps that running sum. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Best consecutive profit
subtitle: Like Zomato choosing the best stretch of daily profit
nodes: -2 | 1 | 6 | -1
captions: start | restart | best window | all negative
pill: ok | O(n)
step: 1. Start | The first day is -2, and that is the best so far | focus: 0
step: 1. Restart | 1 is better than joining it to -2 | focus: 0
step: 4. Best window | 4, -1, 2 and 1 add up to 6 | focus: 3
step: 4. All negative | Among -3, -1 and -2 the least bad is -1 | focus: 3
step: 2. 1 | In "Best consecutive profit", 1 sits between -2 and 6. The note "restart" is what you check on this stop: 1 means restart at this moment. | focus: 1
step: 3. 6 | In "Best consecutive profit", 6 sits between 1 and -1. The note "best window" is what you check on this stop: 6 means best window at this moment. | focus: 2
:::

Kadane finds the contiguous stretch of an array whose sum is the largest. Contiguous means no index in the middle may be skipped. The sum of the whole array is a different question. Here you may choose any start and any end, as long as the stretch between them stays whole.

### 4.1 The running sum

:::steps
title: The running sum
subtitle: Like a worked trace of The running sum
nodes: -2, 1, -3, 4, -1, 2, 1, -5,  | cur | best | -2
captions: start | check | result | edge
pill: ok | trace
step: 1. -2, 1, -3, 4, -1, 2, 1, -5, | is the sum of the stretch you are standing in. | focus: 0
step: 2. cur | is the largest sum seen so far. | focus: 1
step: 3. best | Both start at the first element, here -2. | focus: 2
step: 4. -2 | At every later index there is one choice. | focus: 3
:::

The sample is `-2, 1, -3, 4, -1, 2, 1, -5, 4`. Remember two numbers. `cur` is the sum of the stretch you are standing in. `best` is the largest sum seen so far. Both start at the first element, here `-2`.

At every later index there is one choice. Is it better to add this element to the old `cur`, or to start a new stretch at this element alone? The larger of those two becomes the new `cur`. Then update `best` when `cur` is larger.

Walk it with a finger.

`1` arrives. `-2 + 1` is `-1`. Alone, `1` is larger. `cur` becomes `1`. `best` becomes `1`. The old negative stretch is left behind.

`-3` arrives. `1 + -3` is `-2`. Alone, `-3` is smaller. `cur` becomes `-2`. `best` stays at `1`.

`4` arrives. `-2 + 4` is `2`. Alone, `4` is larger. `cur` becomes `4`. `best` becomes `4`. A new stretch starts here.

`-1` arrives. `4 + -1` is `3`. Alone, `-1` is smaller, so the stretch does not break. `cur` is `3`. `best` is still `4`.

`2` arrives. `3 + 2` is `5`. Both `cur` and `best` become `5`.

`1` arrives. `5 + 1` is `6`. Both `cur` and `best` become `6`. That window is `4, -1, 2, 1`.

`-5` arrives. `6 + -5` is `1`. Alone, `-5` is smaller, so `cur` stays `1`. `best` stays at `6`. One negative value does not end the story while the sum is still positive. `best` is already larger, so it does not fall.

`4` arrives. `1 + 4` is `5`. `cur` is `5`. That is smaller than `6`, so `6` remains the answer.

Every index is seen once. A nested loop that tries every start with every end is `O(n^2)`. Kadane is one walk, so the time is `O(n)`. The extra memory is two variables, `cur` and `best`. The space is `O(1)`. The input array is not counted again as extra space.

An empty array is not allowed for this method. Reading `a[0]` would crash. The caller should check the length first. On one element the loop never runs. That element is the best, even when it is negative.

### 4.2 All negative, and a zero

:::steps
title: All negative, and a zero
subtitle: Like a worked trace of All negative, and a zero
nodes: -3, -1, -2 | cur | best | -3
captions: start | check | result | edge
pill: ok | trace
step: 1. -3, -1, -2 | -3 + -1 is -4, which is smaller than -1 alone. | focus: 0
step: 2. cur | best becomes -1, because -1 is larger than -3. | focus: 1
step: 3. best | Alone, -2 is smaller, so cur becomes -2. | focus: 2
step: 4. -3 | The shortcut "if the sum falls below zero, drop the stretch" is incomplete here. | focus: 3
:::

The second sample is `-3, -1, -2`. The first `cur` and `best` are `-3`. `-1` arrives. `-3 + -1` is `-4`, which is smaller than `-1` alone. `cur` becomes `-1`. `best` becomes `-1`, because `-1` is larger than `-3`. `-2` arrives. `-1 + -2` is `-3`. Alone, `-2` is smaller, so `cur` becomes `-2`. `best` stays at `-1`.

The shortcut "if the sum falls below zero, drop the stretch" is incomplete here. When every value is negative, an empty stretch of zero is not on offer. The question asks for at least one element. The least bad element is the answer. In this sample that is `-1`.

The third sample is `{0}`. The loop does not run. The print is `0`. Zero is a valid subarray. It does not beat every positive window, and it does not break the all-negative rule.

```java KadaneDemo.java run
public class KadaneDemo {
    static int maxSum(int[] a) {
        // cur is this stretch, best is the winner so far
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
        System.out.println(maxSum(new int[]{0}));
    }
}
```

**Expected output**

```output
6
-1
0
```

The first line is the classic window. The second line is the all-negative case. The third line is a single zero. Indexes are not printed. If an interviewer also asks for the start and the end, store `i` as the end whenever `best` updates, and set the start to `i` whenever `cur` restarts on the element alone. This file asks only for the sum.

> Keep this: at each index, either add the old sum or start a new stretch here. `best` never falls because a later `cur` got smaller. Do not read `a[0]` on an empty array.

## Complexity

The prefix `pre` is as long as `a`. The sample sums are built in one loop, time `O(n)`, space `O(n)`. After that a range is `pre[right] - pre[left - 1]`. That is one subtraction, `O(1)`, however long the range is. Without a prefix every range runs its own loop. A hundred ranges multiply the `O(n)` by a hundred.

A right rotate with one `last` variable is `O(n)` time and `O(1)` extra space. Writing into a new array is also `O(n)` time, but the space becomes `O(n)`. Fixed size means `a[length] = x` crashes. A new element asks for a new array, and the copy is `O(n)`.

Kadane returns `6` in one walk on `-2, 1, -3, 4, -1, 2, 1, -5, 4`. The time is `O(n)` and the space is `O(1)`. Every start-end pair would be `O(n^2)`. Do not read `a[0]` on an empty array. On an all-negative line the answer is the least bad element, not zero.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Build the prefix | `O(n)` | `O(n)` | One loop, a new array. `pre[0]` starts equal to the first element. |
| One range sum | `O(1)` | `O(1)` | After the build, only one subtraction. A left of `0` has no `left - 1`. |
| Rotate with `last` | `O(n)` | `O(1)` | Each slot shifts once. One variable saves the last value. |
| Rotate into a new array | `O(n)` | `O(n)` | The result can match. The bill adds a whole second tray. |
| Kadane | `O(n)` | `O(1)` | One choice per index. `best` does not fall backward. Empty input crashes. |
| Append on a fixed array | `O(n)` | `O(n)` | The old length does not grow. The copy lands on a new length. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/). Kadane is `O(n)`. Trace the all-negative line and the one-element line separately.

:::answer
**Answer:** `6` on the mixed row, and `-1` when every value is negative.

On `{4, -1, 2, 1}` the piece starts at `4`. Joining `-1` makes `3`, which beats starting over at `-1`, so the piece stays `3` and the best is still `4`. Joining `2` makes `5`. Joining `1` makes `6`. The best is `6`.

On `{-5, -1, -3}` an empty piece is not allowed. `-1` alone is less damaging than `-5`. `-3` is worse than `-1`. The best stays `-1`. Every start and end pair would be a square. Here each index makes one choice: extend the old piece, or open a new piece here.

```java Dsa02I1.java run
public class Dsa02I1 {
    static int maxSum(int[] a) {
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            int joined = cur + a[i];
            cur = a[i] > joined ? a[i] : joined;
            if (cur > best) best = cur;
        }
        return best;
    }
    public static void main(String[] args) {
        // mixed stretch, then a row where every value is negative
        System.out.println(maxSum(new int[]{4, -1, 2, 1}));
        System.out.println(maxSum(new int[]{-5, -1, -3}));
    }
}
```

**Expected output**

```output
6
-1
```

**Time and space:** One walk is `O(n)` time and `O(1)` space.

**Edges:** Do not read `a[0]` on an empty array. One element is the answer even when it is negative. Do not return zero for an all-negative row.
:::

2. [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/). The build is `O(n)` and each query is `O(1)`. Without a prefix each query is `O(n)`.

:::answer
**Answer:** The sum from indexes `1` through `3` is `8`.

A prefix with a leading zero is `0, 2, 3, 6, 10`. For `left = 1` and `right = 3`, `pre[4] - pre[1] = 10 - 2 = 8`, which is `1 + 3 + 4`. The build happens once. Each later query is one subtraction. Without a prefix, every query runs its own loop.

```java Dsa02I2.java run
public class Dsa02I2 {
    public static void main(String[] args) {
        // prefix with a leading zero, then one subtraction
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length + 1];
        for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];
        int left = 1;
        int right = 3;
        System.out.println(pre[right + 1] - pre[left]);
    }
}
```

**Expected output**

```output
8
```

**Time and space:** The build is `O(n)` time and `O(n)` space, and each query is `O(1)` time.

**Edges:** A left of `0` subtracts the leading zero. A right on the last index reads `pre[n]`, the full total. A query on an empty array is invalid.
:::

3. [Rotate Array](https://leetcode.com/problems/rotate-array/). When `k` is large, take `k % n`. An extra array is `O(n)` space. Three reverses are `O(1)` space.

:::answer
**Answer:** With `k = 2` the line is `4, 5, 1, 2, 3`.

Reverse `{1, 2, 3, 4, 5}` fully into `5, 4, 3, 2, 1`. Reverse the first `k` slots into `4, 5, 3, 2, 1`. Reverse the rest into `4, 5, 1, 2, 3`. Three reverses do not ask for a second row. When `k` is larger than the length, take `k % n` first, or the extra full turns do nothing. Writing `(i + k) % n` into a new array is direct, and it costs `n` space.

```java Dsa02I3.java run
public class Dsa02I3 {
    static void reverse(int[] a, int lo, int hi) {
        while (lo < hi) {
            int t = a[lo];
            a[lo] = a[hi];
            a[hi] = t;
            lo++;
            hi--;
        }
    }
    public static void main(String[] args) {
        // three reverses move every value k steps to the right
        int[] a = {1, 2, 3, 4, 5};
        int k = 2 % a.length;
        reverse(a, 0, a.length - 1);
        reverse(a, 0, k - 1);
        reverse(a, k, a.length - 1);
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
4
5
1
2
3
```

**Time and space:** Three reverses are `O(n)` time and `O(1)` extra space.

**Edges:** A multiple of `n` for `k` restores the same order. One element does not move. Do not reverse an empty array.
:::

4. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/). One minimum and one best are `O(n)` time and `O(1)` space. Every pair is `O(n^2)`.

:::answer
**Answer:** The profit is `5`.

Prices are `7, 1, 5, 3, 6, 4`. The lowest price so far falls from `7` to `1`. After that, `5 - 1` is `4` and `6 - 1` is `5`. Selling at `4` only yields `3`. Comparing every day with every earlier day is `O(n^2)`. One minimum and one best are a single walk.

```java Dsa02I4.java run
public class Dsa02I4 {
    public static void main(String[] args) {
        // one lowest price, one best gap after it
        int[] price = {7, 1, 5, 3, 6, 4};
        int low = price[0];
        int best = 0;
        for (int i = 1; i < price.length; i++) {
            if (price[i] < low) low = price[i];
            else if (price[i] - low > best) best = price[i] - low;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
5
```

**Time and space:** The walk is `O(n)` time and `O(1)` space.

**Edges:** One price answers `0`. A falling row also stays at `0`, because a sell cannot come before its buy. Equal prices give a gap of `0`.
:::

5. [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/). Two prefix walks are `O(n)`. Do not cut a zero out with division.

:::answer
**Answer:** `0, 0, 9, 0, 0`.

The row is `-1, 1, 0, -3, 3`. The left products are `1, -1, -1, 0, 0`. Multiplying from the right turns index `2` from `-1` into `9`, because the product on its right is `-9`. The other indexes stay `0` because of the zero. Division cannot cut that zero out, so the two prefix walks are the path. The index that holds zero receives the product of the other numbers.

```java Dsa02I5.java run
public class Dsa02I5 {
    public static void main(String[] args) {
        // left product then right product, including a zero
        int[] a = {-1, 1, 0, -3, 3};
        int[] out = new int[a.length];
        int left = 1;
        for (int i = 0; i < a.length; i++) {
            out[i] = left;
            left *= a[i];
        }
        int right = 1;
        for (int i = a.length - 1; i >= 0; i--) {
            out[i] *= right;
            right *= a[i];
        }
        for (int x : out) System.out.println(x);
    }
}
```

**Expected output**

```output
0
0
9
0
0
```

**Time and space:** Two walks are `O(n)` time, and the output is `O(n)` space.

**Edges:** One element answers `1`. Two zeros make every index `0`. An empty input writes an empty output.
:::

6. [Move Zeroes](https://leetcode.com/problems/move-zeroes/). In place is `O(n)` time and `O(1)` space. Do not break the order of the non-zero values.

:::answer
**Answer:** `1, 3, 12, 0, 0`.

Pack the non-zero values of `{0, 1, 0, 3, 12}` toward the left, in the order they appear. The writes are `1`, then `3`, then `12`. The two leftover slots become `0`. The non-zero order stays intact. A second array can hold the same result and costs `O(n)` space. This version keeps one write pointer.

```java Dsa02I6.java run
public class Dsa02I6 {
    public static void main(String[] args) {
        // stable pack of non-zeros, zeros fill the tail
        int[] a = {0, 1, 0, 3, 12};
        int w = 0;
        for (int x : a) {
            if (x != 0) a[w++] = x;
        }
        while (w < a.length) a[w++] = 0;
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
3
12
0
0
```

**Time and space:** In place this is `O(n)` time and `O(1)` extra space.

**Edges:** An empty input leaves the loop idle. An all-zero row stays as it is. A row with no zeros skips the tail fill.
:::

7. [Plus One](https://leetcode.com/problems/plus-one/). A walk from the end is `O(n)`. `999` asks for a new length.

:::answer
**Answer:** `1, 0, 0`.

Walk `{9, 9}` from the end. Both digits are `9`, both become `0`, and the index falls to `-1`. The old length has nowhere to keep the carry. The new row has length `3`, a leading `1`, and zeros after it. On `{1, 2, 9}` only the last digit would become `0` and the digit before it would become `3`, with the same length.

```java Dsa02I7.java run
public class Dsa02I7 {
    public static void main(String[] args) {
        // 99 grows into a longer row
        int[] a = {9, 9};
        int i = a.length - 1;
        while (i >= 0 && a[i] == 9) {
            a[i] = 0;
            i--;
        }
        if (i < 0) {
            int[] bigger = new int[a.length + 1];
            bigger[0] = 1;
            a = bigger;
        } else {
            a[i]++;
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
0
0
```

**Time and space:** The walk from the end is `O(n)` time. A new length costs `O(n)` space, and the no-carry case is `O(1)` extra space.

**Edges:** A single digit `9` also needs a new length, `1` then `0`. A lone `0` becomes `1`. Leading zero digits are part of the number here, and they stay.
:::

8. [Find Pivot Index](https://leetcode.com/problems/find-pivot-index/). The total once is `O(n)`, then the left sum is `O(n)`. When nothing fits, return `-1`.

:::answer
**Answer:** The pivot index is `3`.

The total is `1 + 7 + 3 + 6 + 5 + 6 = 28`. At index `0` the left is `0` and the right is `27`. At index `1` the left is `1` and the right is `20`. At index `2` the left is `8` and the right is `17`. At index `3` the value is `6`, the left is `11`, and the right is `28 - 11 - 6 = 11`. They match. That is the pivot. Later indexes can stay unread when the first pivot is enough. If nothing matches, return `-1`.

```java Dsa02I8.java run
public class Dsa02I8 {
    public static void main(String[] args) {
        // left sum equals the total minus left minus this slot
        int[] a = {1, 7, 3, 6, 5, 6};
        int total = 0;
        for (int x : a) total += x;
        int left = 0;
        int pivot = -1;
        for (int i = 0; i < a.length; i++) {
            int right = total - left - a[i];
            if (left == right) {
                pivot = i;
                break;
            }
            left += a[i];
        }
        System.out.println(pivot);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** The total plus the left sum are `O(n)` time and `O(1)` extra space.

**Edges:** One element has a left of `0` and a right of `0`, so the pivot is `0`. An empty array returns `-1`. No balance also returns `-1`. Zero values do not break the comparison.
:::
## Summary

- **1. Prefix sums.** Adding a range from scratch every time becomes expensive.
- **2. Rotate.** A right rotate by one means every value moves one index forward.
- **3. Habits.** These two programs do not teach new syntax.
- **4. Kadane's algorithm.** Kadane finds the contiguous stretch of an array whose sum is the largest.
- an index starts at `0`. The total before a range is `pre[L - 1]`, not `pre[L]`. In a rotate, save the last value first, and start the shift from the end.
- at each index, either add the old sum or start a new stretch here. `best` never falls because a later `cur` got smaller. Do not read `a[0]` on an empty array.
## Practice Questions

1. On the array `2, 1, 3, 4`, what is `pre[2]`, and which indexes does that sum cover?

:::answer
**Answer:** `pre[2]` is `6`. That sum covers indexes `0`, `1`, and `2`: `2 + 1 + 3`.

`a` is `{2, 1, 3, 4}`. `pre[0]` is `2` by itself. `pre[1]` is `2 + 1 = 3`. `pre[2]` is `3 + 3 = 6`. The `4` at index `3` is outside this slot. `pre[i]` is always the total from `0` through `i`, and `i` is included.

```java Dsa02Q1.java run
public class Dsa02Q1 {
    public static void main(String[] args) {
        // prefix at index 2 covers slots 0, 1, and 2
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[2]);
        System.out.println(a[0] + a[1] + a[2]);
    }
}
```

**Expected output**

```output
6
6
```

**Time and space:** Building the prefix is `O(n)` time and `O(n)` space.

**Edges:** Do not write `pre[0]` on an empty array. One element makes `pre[0]` equal to that element. Duplicate values are added twice, and they still occupy one slot each.
:::

2. Why is the sum from indexes `1` through `3` equal to `pre[3] - pre[0]`? Why is `pre[3] - pre[1]` wrong?

:::answer
**Answer:** `8` is right. `pre[3] - pre[1]` is `7`, and that is wrong.

The prefix is `2, 3, 6, 10`. Indexes `1` through `3` hold `1, 3, 4`, and a direct add is `8`. `pre[3]` is the whole line, `10`. Remove only the piece before the range, which is index `0` alone, the value `2`. `10 - 2 = 8`.

`pre[1]` is already `3`, and that `3` includes the `1` at index `1`. `10 - 3 = 7` drops that `1` as well, leaving `3 + 4`. The index you subtract is the one before the start, not the start itself.

```java Dsa02Q2.java run
public class Dsa02Q2 {
    public static void main(String[] args) {
        // subtract the slot before the range, not the range start
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[3] - pre[0]);
        System.out.println(pre[3] - pre[1]);
    }
}
```

**Expected output**

```output
8
7
```

**Time and space:** The build is `O(n)` time and `O(n)` space, and one range after that is `O(1)` time and `O(1)` extra space.

**Edges:** When the left index is `0`, nothing sits before it, so the answer is `pre[right]` alone. A one-element range `pre[i] - pre[i - 1]` equals that element.
:::

3. Why should the prefix loop not start at `i = 0`?

:::answer
**Answer:** A loop from `i = 0` asks for `pre[-1]`, and that slot does not exist.

The safe start writes `pre[0] = a[0] = 2`, then lets `i` begin at `1`. `pre[1] = 2 + 1 = 3`, `pre[2] = 3 + 3 = 6`, `pre[3] = 6 + 4 = 10`. The update `pre[i] = pre[i - 1] + a[i]` is valid only when `i - 1` is at least zero. At `i = 0` that neighbour is negative. Fill the first slot by hand and start the loop after it.

```java Dsa02Q3.java run
public class Dsa02Q3 {
    public static void main(String[] args) {
        // seed index 0 by hand, then add from index 1
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[0]);
        System.out.println(pre[1]);
        System.out.println(pre[2]);
        System.out.println(pre[3]);
    }
}
```

**Expected output**

```output
2
3
6
10
```

**Time and space:** The build is `O(n)` time and `O(n)` space.

**Edges:** An empty array makes the seed line read `a[0]`, so check the length first. One element never enters the loop, and `pre[0]` stays equal to that element.
:::

4. What full line does `1, 2, 3, 4` become after a right rotate by one? Why does `2` not appear in the output?

:::answer
**Answer:** The full line is `4, 1, 2, 3`. The `2` sits at index `2`. The chapter print shows indexes `0`, `1`, and `3`, so `2` never appears in those three lines.

`last` is `4` before any write. Shifting from the end puts `3` at index `3`, and the line is `1, 2, 3, 3`. Index `2` then receives `2`, so the line is `1, 2, 2, 3`. Index `1` receives `1`, so the line is `1, 1, 2, 3`. Index `0` receives the saved `4`. The end state is `4, 1, 2, 3`. The middle `2` was not deleted. It was simply not one of the three printed indexes.

```java Dsa02Q4.java run
public class Dsa02Q4 {
    public static void main(String[] args) {
        // save the tail, then shift from the end
        int[] a = {1, 2, 3, 4};
        int last = a[a.length - 1];
        for (int i = a.length - 1; i > 0; i--) a[i] = a[i - 1];
        a[0] = last;
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[2]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
4
1
2
3
```

**Time and space:** A right rotate by one is `O(n)` time and `O(1)` extra space, with `last` as one variable.

**Edges:** One element stores that same number in `last`, and the shift loop does not run. An empty array crashes if you read `last`. Two equal numbers each move one step to the right.
:::

5. If the rotate loop walks left to right, which value is erased first?

:::answer
**Answer:** The first erased value is `2`, the number that sat at index `1`.

Walking left to right, the first write is `a[1] = a[0]`. `a[0]` is `1`, so the original `2` at index `1` is overwritten on that step. The line becomes `1, 1, 3, 4`. Index `2` later needs the original `2`. That number is no longer anywhere. Later shifts keep throwing this wrong `1` forward. Walking from the end copies a slot's old value further right before that slot is overwritten.

```java Dsa02Q5.java run
public class Dsa02Q5 {
    public static void main(String[] args) {
        // the first left-to-right write wipes index 1
        int[] a = {1, 2, 3, 4};
        int erased = a[1];
        a[1] = a[0];
        System.out.println(erased);
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[2]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
2
1
1
3
4
```

**Time and space:** The wrong direction is still `O(n)` time and `O(1)` space, and the result is damaged.

**Edges:** One element has no left neighbour, so the loop should not run. On two elements the first write erases the right-hand number.
:::

6. What is the last valid index of an array whose length is `4`? What does `a[4]` do?

:::answer
**Answer:** The last valid index is `3`. `a[4]` crashes.

Length `4` means four slots: `0, 1, 2, 3`. `4` equals the length, and it is not an index. Java throws `ArrayIndexOutOfBoundsException` on that read. A rotate does not open a fifth slot. A new number needs a new array. Do not try to grow the old length.

```java Dsa02Q6.java run
public class Dsa02Q6 {
    public static void main(String[] args) {
        // length 4 allows indexes 0 through 3 only
        int[] a = {1, 2, 3, 4};
        System.out.println(a.length - 1);
        try {
            int ignored = a[4];
            System.out.println(ignored);
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("crash");
        }
    }
}
```

**Expected output**

```output
3
crash
```

**Time and space:** A bounds check is `O(1)` time and `O(1)` space, and a bad index fails in `O(1)` as well.

**Edges:** Length `0` has no valid index. Length `1` allows only index `0`, and `a[1]` crashes. Duplicates do not change which indexes exist.
:::

## Assignment

Write `RangeAndRotate.java`. Build a prefix from the array `{5, 1, 2, 3}`. Fill the first slot by hand. Fill the rest with a loop. Print the last prefix. It should be `11`, because `5 + 1 + 2 + 3 = 11`.

Then take the sum from indexes `1` through `2`. The values are `1` and `2`, and the sum is `3`. Take it by subtraction from the prefix, not by adding with a new loop. The second line should be `3`. Look carefully: the start index is `1`, so the prefix index you subtract is `0`.

After that, rotate this same array, or a fresh copy `{5, 1, 2, 3}`, one step to the right. Save the last value first. Shift from the end. Print the whole new line on four separate lines: `3`, then `5`, then `1`, then `2`. Keep the file name and the public class the same. Do not hunt for the solution here. Trace it on paper, then write the code.

```text
11
3
3
5
1
2
```

## Q&A

:::qa
When is a prefix sum better than a simple loop?
---
When many ranges are asked on the same array. The build happens once in `O(n)`. Each range after that is one subtraction. Without a prefix, every range runs its own loop. A hundred long ranges can read the whole list a hundred times.

On one short range the win is small. The sample in this chapter asks one question, so the number stays clear. Still keep the prefix habit when the question text says "sum many times." The extra array is the rent for that speed.
:::

:::qa
When is pre[R] - pre[L] correct, and when is it not?
---
In this chapter `pre[i]` is the sum from index `0` through `i`, including `i`. If you want the range from `L` to `R`, the extra piece on the left is from `0` through `L - 1`. Remove it with `pre[L - 1]`. `pre[L]` has already stored `a[L]`. Removing that also removes the first value of the range.

If `L` is `0`, then `L - 1` is not a slot. The answer is simply `pre[R]`. That should be a separate line in the code, or a zero sentinel in front of the prefix. This program chose `L = 1`, so `pre[0]` existed and the subtraction was direct.
:::

:::qa
Why should the right-rotate loop walk from the end?
---
Each step writes the left value into the right slot. The old value of the right slot must already be safe. When you walk from the end, that value has either moved further right, or it sits in `last`. When you walk from the left, the first write erases the original of the next slot. The rest of the shift throws the wrong number forward.

That is also why `last` is read before the loop. There is no slot to the right of the last slot where that value was already copied. One variable handles that edge. Then `a[0]` is filled from `last` after the loop.
:::

:::qa
When is a second array fine for a rotate?
---
When extra space is allowed and you want the code to be direct. In the new array you can write the index `(i + 1) % length`. The old array stays safe. It is easier to read, because you are not afraid of an overwrite.

When an interviewer says `O(1)` extra space, you need the single `last` approach. Both can give the same result. The bill is different. Read the space limit of the question first, then ask for a tray or do not.
:::

:::qa
Why does the output print only some indexes?
---
So that you build the full line yourself, instead of lifting the output with your eyes. The prefix program shows the final total and one range, not the middle `pre[1]` and `pre[2]`. The rotate program shows `a[0]`, `a[1]`, and `a[3]`. `a[2]` stays hidden.

You should know that the hidden slot is also correct. In the prefix, `pre[2]` is `6`. After the rotate, `a[2]` is `2`. If those two numbers are not in your trace, the understanding is still unfinished after the output matches.
:::

:::qa
How do you add "one more element" in a fixed-size array?
---
Not inside the same object. Build a new array, one larger, copy the old values, and put the new value at the end. The old length cannot change. That copy is `O(n)`. That is why everyday code uses `ArrayList`, which hides this copy inside when its capacity runs out.

In an in-place question this path is often refused. The rotate did not add a new element. It turned the old four. "There is little room" and "a new number arrived" are different problems. Do not join them with `a[length] = x`. That is a crash.
:::
