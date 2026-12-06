---
title: Time/Space Complexity
slug: time-space-complexity
section: dsa
description: What Big O means, one loop versus a nested loop, and extra space versus in-place work.
tags: [big-o, time, space]
---

## Introduction

Abhishek, you have already run loops, and you have already built arrays. The first question in data structures and algorithms is not whether the code runs. The question is how much work the code does when the input grows. A program that feels pleasant on a short list can stall on a hundred thousand numbers.

This chapter asks three questions. How many steps does one loop take, and why does a nested loop become so much larger? How does Big O name those steps, and why do the smaller terms disappear? What is the difference in memory between an extra array and an in-place reverse?

We will not look at the clock. A fast laptop and a slow laptop keep the same shape of steps. We treat `n` as the size of the input and we count. When `n` changes, the way the count changes is the complexity.

There are two programs. The first prints the count of one loop and the count of a nested loop. The second builds a copy, then reverses the same array. Count the numbers by hand first. Then match them with the output. Put the name on afterwards. The work should be visible before the label.

## 1. Counting the work

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: passenger list badi ho to har naam ko har train se milana bahut dheema ho hai.
en: Swiggy slows down when a growing passenger list is checked against every train. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Nested work
subtitle: Like Swiggy checking every train for every passenger
nodes: Train | Passenger | Check
captions: outer | inner | step
pill: warn | n times n
step: 1. One train | The outer loop takes one pass | focus: 0
step: 2. Every passenger | The inner loop runs n times | focus: 1
step: 3. Total work | n times n checks, not a sum | focus: 2
:::

Complexity is not a feeling. It is a count. You may think "this loop is small," but the computer does not see your feeling. It sees how many times the body ran.

A system like IRCTC makes that count easy to picture. One clerk can look at one passenger name. That is a single step. If the clerk then opens every train for that one name, the inner work repeats. Nothing here is a private IRCTC measurement. It is only a picture of one loop against a loop inside it.

### 1.1 One loop

:::steps
title: One loop
subtitle: Like a worked trace of One loop
nodes: n | n = 4 | i | 0, 1, 2, 3
captions: start | check | result | edge
pill: ok | trace
step: 1. n | A loop is straight when each element is visited once. | focus: 0
step: 2. n = 4 | If there are items, the body runs times. | focus: 1
step: 3. i | Double the size of the array, and this work roughly doubles. | focus: 2
step: 4. 0, 1, 2, 3 | That is a straight relationship. | focus: 3
:::

A loop is straight when each element is visited once. If there are `n` items, the body runs `n` times. Double the size of the array, and this work roughly doubles. That is a straight relationship. That is why we call it linear.

Why count, instead of counting seconds? Seconds depend on the machine. Your laptop and another server will give the same loop different times. A step count sets the machine aside. An interviewer asks the same thing. They do not ask for a stopwatch. They ask how the work grows when the input grows.

On `n = 4`, the single counter below increases four times. The values of `i` are `0, 1, 2, 3`. On each value, `single` grows by one. At the end it is `4`. That is a small number, but the rule is large. Set `n` to `1000` and the same loop runs `1000` times. The body is one increment, so the steps sit near `1000` as well.

```text
for (int i = 0; i < n; i++) single++;
```

The condition is `i < n`, not `i <= n`. `i` starts at zero. Four steps means four indexes: from zero through three. This is the same off-by-one that the array chapter will meet. Remember it here too. One extra trip spoils the count, and it can also walk off the end of an array.

We are treating the body as one step. If the body has three simple lines, the exact number can be `3n`. The shape still stays like a line. The next section will drop the constant by name. For now this is enough: one loop grows straight with the input.

Think of one IRCTC coach. A clerk walks the coach once and marks each passenger once. The coach got longer, so the walk got longer by the same amount. That is the single loop. It is not a search of every train.

### 1.2 Nested loops

A nested loop means a loop inside a loop. The outer one steps forward once. The inner one, during that one step, runs all the way around and comes back to zero. The inner one does not remember that it has already finished. It is born again on every outer step.

If `n = 4`, the outer loop runs `4` times. On every outer trip the inner loop also runs `4` times. The total is `4 * 4 = 16`. The program prints that number. This is multiplication, not addition. People sometimes think `4 + 4` and say `8`. That is wrong, because the inner loop resets.

```text
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) nested++;
}
```

`i` and `j` are different variables. Each has its own counter. `j` starts at `0` on every `i` and goes up to `n`. So a table appears. Four rows, and four cells in each row. The cell count is `16`. If `n` is `1000`, the cells are one million. The outer loop alone would only be `1000`. The gap shows up right there.

Why does this get expensive? Because every pair meets. The first element with every other element, then the next, and so on. Many sorts and many simple checks fall into this shape. On a short list, `16` looks like a joke. On job data, the same shape can eat a minute. That is why this count is taught at the start of the course.

Picture a system like IRCTC again. The outer loop is a train. The inner loop is a passenger on the list. For every train, every passenger is checked. Four trains and four passengers are sixteen checks. A thousand trains and a thousand passengers are a million checks. The picture is the nested loop. It is not a claim about how IRCTC actually searches.

Both counts below use the same `n`. The first line is the single loop. The second line is the nested loop. They sit in different variables so that one does not overwrite the other.

```java OpCount.java run
public class OpCount {
    public static void main(String[] args) {
        // n steps once, then n*n steps
        int n = 4;
        int single = 0;
        for (int i = 0; i < n; i++) single++;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(single);
        System.out.println(nested);
    }
}
```

**Expected output**

```output
4
16
```

The value of `n` is `4`. The single loop increments `4` times, so the first line is `4`. The nested loop is `4` times `4`, so the second line is `16`. If you set `n` to `5` and run it yourself, the lines should be `5` and `25`. That is multiplication. Do not turn it into addition.

## 2. Big O names

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek ticket dekhna list ke saath nahi badalta, aur poori passenger list padhna size ke saath badhta hai.
en: Netflix treats one ticket lookup as flat work and a full passenger-list scan as work that grows with the list. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Growth families
subtitle: Like Netflix reading one ticket, a full coach, or every pair
nodes: Ticket | Coach | Pair
captions: O(1) | O(n) | O(n^2)
pill: ok | family name
step: 1. One ticket | The work does not grow with the list | focus: 0
step: 2. Full coach | One scan is straight O(n) | focus: 1
step: 3. Every pair | A nested check is squared O(n^2) | focus: 2
:::

A count can be exact. The name belongs to the family. Big O is that family. We ask: when `n` is very large, which term wins?

### 2.1 O(1) O(n) O(n^2)

:::steps
title: O(1) O(n) O(n^2)
subtitle: Like a worked trace of O(1) O(n) O(n^2)
nodes: O(1) | n | a[0] | O(n)
captions: start | check | result | edge
pill: ok | trace
step: 1. O(1) | does not mean there is only one line. | focus: 0
step: 2. n | It means the work does not grow with n. | focus: 1
step: 3. a[0] | Reading the first slot of an array, a[0], is one slot whether the array holds four numbers or four hundred thousand. | focus: 2
step: 4. O(n) | Creating three variables is also O(1). | focus: 3
:::

`O(1)` does not mean there is only one line. It means the work does not grow with `n`. Reading the first slot of an array, `a[0]`, is one slot whether the array holds four numbers or four hundred thousand. Creating three variables is also `O(1)`. Their count is fixed. A longer input still leaves those three.

`O(n)` is a line that grows with the input. The single loop above is this family. Double `n`, and the steps double. Reading an array once, copying it once, or summing it once all sit in this family when each element does a constant amount of work.

`O(n^2)` is the nested shape, when both loops go up to `n`. Double `n` and the work becomes about four times larger. Go from `4` to `8` and `16` becomes `64`. That is a square. That is why the name contains `n^2`. The program above, showing `16` at `n = 4`, is a small proof of that name.

There are more names, such as `O(log n)`, which will arrive with binary search. Three names are enough for now. Do not mix them. Reading one slot is not a square. Two full loops are not linear. The name comes from the shape of the loop, not from the name of the file.

A system like IRCTC can hold the three names without any private timing sheet. Looking up one known ticket does not get heavier just because the waiting list got longer. That picture is `O(1)`. Walking every passenger in one coach once is `O(n)`. Checking every passenger against every train is `O(n^2)`. The families are the lesson. The company is only the picture.

### 2.2 Drop constants and smaller terms

An exact count is sometimes `3n + 2`. Big O writes that as `O(n)`. The `3` is a constant. It does not grow with `n`. When `n` is a thousand, `3n` is still on the line of a thousand. Another linear program might be just `n`. Both belong to one family. In an interview we say the family, not the exact `3`, unless someone asks for the exact count.

A smaller term drops too. Suppose the work is `n^2 + 5n + 20`. At `n = 4` the square is `16` and `5n` is also `20`. On a small `n`, both are visible. At `n = 1000` the square is one million and `5n` is only `5000`. The square eats the rest. So we keep the term that grows fastest. We drop the rest.

This is not cheating. It is zooming out. We are not saying that `16` and `20` are the same number. We are saying that on a large input the shape is a square. Learn the shape from the small sample. Choose the name from the large `n`. Those are two different jobs.

> Remember: Big O is not an exact step count. It is the name of the growth. One loop is `O(n)`. A full nested loop is `O(n^2)`. Fixed variables are `O(1)`.

Dropping a constant does not mean you should never learn the constant. In production, the gap between `3n` and `n` shows up on a bill. In a data-structures name we hide it so that two ideas can be compared by family. When two algorithms are both `O(n)`, the constant becomes important again. Separate the families first. Talk about the constant after that.

## 3. Space

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: waiting list ki extra copy rakhta hai, ya usi list ke do kone badal hai bina doosri list ke.
en: IRCTC keeps an extra copy of a waiting list, or swap the two ends of that same list without a second copy. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Copy or swap
subtitle: Like IRCTC keeping a list copy or swapping that same list
nodes: List | Copy | Swap
captions: seats | extra | in place
pill: ok | extra space
step: 1. New copy | One more slot for every seat, O(n) | focus: 0
step: 2. Two ends | Left, right, and one temp | focus: 1
step: 3. Same list | Reversed order, no second tray | focus: 2
:::

Time is a count of steps. Space is a count of extra memory. The caller has already given the input array. We often do not call that extra. Extra is what your code asks for on top of the input.

### 3.1 An extra array

:::steps
title: An extra array
subtitle: Like a worked trace of An extra array
nodes: new int[a.length] | O(n) | n | copy.length
captions: start | check | result | edge
pill: ok | trace
step: 1. new int[a.length] | It has as many slots as the original. | focus: 0
step: 2. O(n) | Three numbers mean three new slots. | focus: 1
step: 3. n | A hundred thousand numbers mean a hundred thousand new slots. | focus: 2
step: 4. copy.length | The copy loop is also time. | focus: 3
:::

`new int[a.length]` builds a new array. It has as many slots as the original. Three numbers mean three new slots. A hundred thousand numbers mean a hundred thousand new slots. That is `O(n)` extra space. The copy loop is also `O(n)` time. Time and space both grow with the input.

Why build a copy? Sometimes the old array must stay safe. Another method will read the old order. You keep the new order on a separate tray. The rent for the tray is `n` slots. If you do not need the old order, the tray is waste. The same work can happen inside the old array.

Printing `copy.length` shows that the new tray exists. The value is `3` because `a` held three numbers. `length` is a field, not a method. Do not write `copy.length()`. That will not compile. The same Java rule from the core notes is still the rule here.

The slots of a copy start as `0`. The loop puts `a[i]` into them. Without the loop, the copy would show empty zeros, not the original numbers. `new` gives the size. You fill the values. That difference adds time along with the space. Getting the size does not finish the work.

IRCTC keeps a second copy of a waiting list so the original order stays available for another desk. The second list has one slot per passenger. Longer list, longer copy. That is the extra array. It is not a statement about IRCTC storage.

### 3.2 Reverse in place

:::steps
title: Reverse in place
subtitle: Like a worked trace of Reverse in place
nodes: left | right | t | O(1)
captions: start | check | result | edge
pill: ok | trace
step: 1. left | In place means no new tray. | focus: 0
step: 2. right | The same array, reversed order. | focus: 1
step: 3. t | There are two indexes, left and right. | focus: 2
step: 4. O(1) | There is one temporary t, because a swap has to hold one value for a moment. | focus: 3
:::

In place means no new tray. The same array, reversed order. There are two indexes, `left` and `right`. There is one temporary `t`, because a swap has to hold one value for a moment. Three variables. Even if the array holds a hundred thousand values, these three stay three. The extra space is `O(1)`.

`a` starts as `{1, 2, 3}`. `left` is at index `0`. `right` is at index `2`. In the first swap, `1` and `3` trade places. The array becomes `{3, 2, 1}`. Then `left` moves forward and `right` moves back. Both indexes meet at `1`. `left < right` is now false. The loop stops. The middle `2` stays where it is, because it has no partner.

```text
t = a[left];
a[left] = a[right];
a[right] = t;
```

Why is `t` required? If you write `a[left] = a[right]` directly, the old value on the left is erased. Nothing remains to give back to the right. A three-number swap is a short story. Without `t` you lose one number. The space is `O(1)`, but that one slot is necessary. Two values are not exchanged with zero extra variables, unless some other trick is in play. There is no trick here. There is a plain `t`.

If you keep the loop going instead of stopping at `left < right`, you swap the same pair again. The reverse undoes itself. Stopping is required. On an odd length, the middle element stays alone. On an even length, the two middle elements are swapped, and nobody is left alone. In both cases the condition stays the same.

The first line below is the length of the copy. The second and third lines are the ends after the reverse. The middle `2` is not printed. Do not treat it as missing.

```java SpaceDemo.java run
public class SpaceDemo {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 3};
        int[] copy = new int[a.length];
        for (int i = 0; i < a.length; i++) copy[i] = a[i];
        System.out.println(copy.length);
        int left = 0;
        int right = a.length - 1;
        while (left < right) {
            int t = a[left];
            a[left] = a[right];
            a[right] = t;
            left++;
            right--;
        }
        System.out.println(a[0]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
3
3
1
```

The first `3` is `copy.length`. The copy holds `{1, 2, 3}`, but the program does not print it. It only shows that the extra array was built. Then `a` is reversed. `a[0]` is now `3`. `a[2]` is now `1`. The whole array is `{3, 2, 1}`. The second and third lines of the output are those ends.

## Complexity

This section does not add a new algorithm. It writes, in one place, the bill the loops above already showed. `n` is the length of the input. Extra space means memory you build on top of the input array. Do not count the input a second time.

One loop touches each element once. Four elements take four steps. A thousand takes a thousand. The time is `O(n)`, and the extra space is `O(1)` when you only keep a counter. A nested loop meets every element with every element. Four elements sit near sixteen steps. The time is `O(n^2)`. Write `2n` or `n + 10` as `O(n)`. The constant and the smaller term drop. That is not a mistake. It is the shape for a large `n`.

A new array as long as the input is `O(n)` space. A reverse that swaps two indexes is `O(1)` extra space and still `O(n)` time. On an empty input both loops run zero times. On one element the inner loop is tiny, but the `n^2` shape shows up when `n` is large. Do not time the shape on the tiny sample.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| One loop | `O(n)` | `O(1)` | Each element once. Nothing is built besides a counter. |
| Nested loops | `O(n^2)` | `O(1)` | Every pair once. About sixteen on four, a million on a thousand. |
| Drop constants | `O(n)` | `O(1)` | `2n` and `n + 10` are both `O(n)`. A constant does not change the shape. |
| Extra array | `O(n)` | `O(n)` | The new tray is as long as the input. The copy time is also `O(n)`. |
| Reverse in place | `O(n)` | `O(1)` | Two pointers swap. A second full copy is not built. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Two Sum](https://leetcode.com/problems/two-sum/). A nested loop is `O(n^2)`. A map makes the average `O(n)`. An empty array and one element have no pair.

:::answer
**Answer:** Indexes `0` and `1`, the values `2` and `7`.

At each index, look up `target - a[i]` in a map of values already seen. `2` arrives first, its partner `7` is missing, so store `2` at index `0`. `7` arrives, the partner `2` is present, and the pair is `0` and `1`. The later values `11` and `15` can stay unread. A pair of loops checks every couple. The map finds the earlier number in one walk.

```java Dsa01I1.java run
public class Dsa01I1 {
    public static void main(String[] args) {
        // remember the index of each value already seen
        int[] a = {2, 7, 11, 15};
        int target = 9;
        int first = -1;
        int second = -1;
        java.util.Map<Integer, Integer> seen = new java.util.HashMap<>();
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) {
                first = seen.get(need);
                second = i;
                break;
            }
            seen.put(a[i], i);
        }
        System.out.println(first);
        System.out.println(second);
    }
}
```

**Expected output**

```output
0
1
```

**Time and space:** The average cost is `O(n)` time and `O(n)` space, because the map stores an index per value.

**Edges:** An empty array and a one-element array have no pair, so both indexes can stay `-1`. Duplicate values keep the first index until a later copy asks for that complement.
:::

2. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/). Neighbours after a sort are `O(n log n)`. A set is average `O(n)` time and `O(n)` space.

:::answer
**Answer:** `true`. The value `1` appears twice.

Insert each number into a set. A failed insert means that number was stored earlier. The walk accepts `1`, accepts `2`, accepts `3`, and rejects the second `1`. Sorting and then comparing neighbours also works, at `O(n log n)`. The set is one average walk, and it spends memory on the values.

```java Dsa01I2.java run
public class Dsa01I2 {
    public static void main(String[] args) {
        // a failed add means this value was stored earlier
        int[] a = {1, 2, 3, 1};
        java.util.Set<Integer> seen = new java.util.HashSet<>();
        boolean dup = false;
        for (int x : a) {
            if (!seen.add(x)) dup = true;
        }
        System.out.println(dup);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** The average cost is `O(n)` time and `O(n)` space.

**Edges:** An empty array and one element have no duplicate, so the result is `false`. A fully unique row is also `false`. The row does not need to be sorted.
:::

3. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/). Matching every day with every earlier day is `O(n^2)`. Keeping one minimum is `O(n)`.

:::answer
**Answer:** The best profit is `5`, from buying at `1` and selling at `6`.

Prices are `7, 1, 5, 3, 6, 4`. `low` starts at `7`. `1` is smaller, so `low` becomes `1`. `5 - 1` is `4`. `3` only yields `2`. `6 - 1` is `5`, and that replaces the best. `4 - 1` is `3`. Matching every day with every earlier day is a square. One running minimum is linear, because the sell day is always after the buy day.

```java Dsa01I3.java run
public class Dsa01I3 {
    public static void main(String[] args) {
        // keep the lowest price so far and the best gap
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

**Time and space:** One walk is `O(n)` time and `O(1)` space.

**Edges:** One price keeps a profit of `0`. A falling row also stays at `0`, because a sell cannot come before its buy. Equal prices give a gap of `0`.
:::

4. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/). Every start and end is `O(n^2)`. Kadane is one walk, `O(n)`. All negative keeps the least bad element.

:::answer
**Answer:** `6` on the mixed row, and `-1` when every value is negative.

The mixed row starts both the running piece and the best at `-2`. `1` alone beats `-2 + 1`, so the piece becomes `1`. `-3` pulls the piece to `-2`, and the best stays at `1`. `4` opens a new piece. `-1`, `2`, and `1` stay on that piece: `3`, then `5`, then `6`. `-5` pulls the piece to `1`, and the best does not fall. The final `4` makes the piece `5`, which is still under `6`.

On `{-3, -1, -2}` an empty piece is not allowed. `-1` alone is less bad than `-3`, so the best stays `-1`. Zero is not an answer here.

```java Dsa01I4.java run
public class Dsa01I4 {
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
        // one walk for a mixed row, one walk for an all-negative row
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
    }
}
```

**Expected output**

```output
6
-1
```

**Time and space:** One walk is `O(n)` time and `O(1)` space.

**Edges:** Do not read the first slot of an empty array. One element is itself the best. An all-negative row keeps the least damaging element, and zero is not that answer.
:::

5. [Valid Anagram](https://leetcode.com/problems/valid-anagram/). A sort is `O(n log n)`. Twenty-six counts are `O(n)` time and `O(1)` space when the alphabet is fixed.

:::answer
**Answer:** `true`. `eat` and `tea` hold the same letters.

Use `26` slots. `eat` adds one to `e`, `a`, and `t`. `tea` subtracts one from those same slots. Every slot ends at `0`. The lengths match first, both `3`. Sorting both strings and comparing them also works, at about `O(n log n)`. On a fixed alphabet the count is a straight `O(n)`.

```java Dsa01I5.java run
public class Dsa01I5 {
    public static void main(String[] args) {
        // plus one word, minus the other, on a fixed alphabet
        String a = "eat";
        String b = "tea";
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) count[a.charAt(i) - 'a']++;
        for (int i = 0; i < b.length(); i++) count[b.charAt(i) - 'a']--;
        boolean ok = a.length() == b.length();
        for (int c : count) if (c != 0) ok = false;
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** The count is `O(n)` time and `O(1)` space when the alphabet stays at `26`.

**Edges:** Different lengths return `false` immediately. Two empty strings are `true`. One extra letter leaves a slot non-zero. A capital letter can fall outside this `26`-slot array.
:::

6. [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/). A loop per index is `O(n^2)`. A prefix and a suffix are `O(n)` time. The division path breaks on zero.

:::answer
**Answer:** `24, 12, 8, 6`.

The row is `1, 2, 3, 4`. Fill from the left: index `0` gets `1` because nothing sits to its left, index `1` gets `1`, index `2` gets `2`, index `3` gets `6`. Then multiply from the right: index `3` becomes `6`, index `2` becomes `8`, index `1` becomes `12`, index `0` becomes `24`. Division breaks when a zero appears, and this walk never divides. A fresh loop at every index would be a square.

```java Dsa01I6.java run
public class Dsa01I6 {
    public static void main(String[] args) {
        // left product, then right product, no division
        int[] a = {1, 2, 3, 4};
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
        System.out.println(out[0]);
        System.out.println(out[1]);
        System.out.println(out[2]);
        System.out.println(out[3]);
    }
}
```

**Expected output**

```output
24
12
8
6
```

**Time and space:** Two walks are `O(n)` time, and the output row is `O(n)` space.

**Edges:** One element answers `1`, because the empty product on either side is `1`. A zero makes that index the product of the other numbers and makes the other indexes `0`. An empty input writes an empty output.
:::

7. [Move Zeroes](https://leetcode.com/problems/move-zeroes/). A new array is `O(n)` space. Two pointers in place are `O(n)` time and `O(1)` space.

:::answer
**Answer:** `1, 3, 12, 0, 0`.

A write pointer starts at `0`. Skip the first `0`. Write `1` at index `0`. Skip the next `0`. Write `3`, then `12`. Three non-zeros are packed. Fill the two leftover slots with `0`. The non-zero order stays `1`, then `3`, then `12`. A fresh array can hold the same result, and that array costs another `n` slots. This version reuses the input row.

```java Dsa01I7.java run
public class Dsa01I7 {
    public static void main(String[] args) {
        // pack non-zeros forward, then fill the tail with zeros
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

**Time and space:** The in-place pack is `O(n)` time and `O(1)` extra space.

**Edges:** An empty array writes nothing. A single zero stays a zero. A row with no zeros skips the tail fill. The stable order is the non-zero values only.
:::
## Summary

- **1. Counting the work.** You may think "this loop is small," but the computer does not see your feeling.
- **2. Big O names.** We ask: when `n` is very large, which term wins?
- **3. Space.** The caller has already given the input array.
- Big O is not an exact step count. It is the name of the growth. One loop is `O(n)`. A full nested loop is `O(n^2)`. Fixed variables are `O(1)`.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. On `n = 4`, why does the single loop give `4`, and why does the nested loop not give `8`?

:::answer
**Answer:** The single loop prints `4`. The nested loop prints `16`. `8` is only `4 + 4`.

Set `n` to `4`. The single counter moves with `i` through `0`, `1`, `2`, and `3`. One increment each time. The total is `4`.

The nested counter is a grid. On `i = 0`, `j` runs `0, 1, 2, 3`. On `i = 1`, `j` starts at `0` again and runs four more steps. Same for `i = 2` and `i = 3`. That is `4 * 4 = 16`. Adding `n` to itself counts two outer trips, so it stops at `8` and misses the other two restarts.

```java Dsa01Q1.java run
public class Dsa01Q1 {
    public static void main(String[] args) {
        // one pass over n, then n fresh inner passes
        int n = 4;
        int single = 0;
        for (int i = 0; i < n; i++) single++;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(single);
        System.out.println(nested);
        System.out.println(n + n);
    }
}
```

**Expected output**

```output
4
16
8
```

**Time and space:** The nested count is `O(n^2)` time and `O(1)` space, with only two counters beyond the input.

**Edges:** On `n = 0` both counts stay `0`. On `n = 1` both counts are `1`, so the square shows up only when `n` grows. This question is about bounds, so duplicates do not apply.
:::

2. If you set `n` to `10`, what is the nested count? Write the multiplication reason, not only the number.

:::answer
**Answer:** The nested count is `100`.

`n` is `10`. The outer index takes ten steps, `0` through `9`. Each of those steps starts the inner index back at `0` and lets it run through `9`, which is ten increments. `10 * 10 = 100`. A sum such as `10 + 10` would be `20`, and that sum never happens here because the inner index is born again on every outer step.

```java Dsa01Q2.java run
public class Dsa01Q2 {
    public static void main(String[] args) {
        // 10 outer steps, each one restarts j at 0
        int n = 10;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(nested);
    }
}
```

**Expected output**

```output
100
```

**Time and space:** Building this count is `O(n^2)` time and `O(1)` space.

**Edges:** On `n = 0` the body runs zero times and the count is `0`. On `n = 1` the count is `1`. There is no array to be unsorted here, only a size.
:::

3. Why does `O(1)` not mean "only one line"? Give one example that does not grow with `n`.

:::answer
**Answer:** `O(1)` means the work stays flat as `n` grows. It does not mean the source has a single line. Reading index `0` is the example.

Take a row of length `3` and a row of length `8`. Both start with `8`. Reading `[0]` touches one slot in each row. The longer row has seven further numbers, and this read never visits them. Three fixed local variables are the same family when their count does not follow the input. One source line can still be `O(n)` if a loop behind it runs up to `n`. The name comes from growth with `n`, from the line count.

```java Dsa01Q3.java run
public class Dsa01Q3 {
    public static void main(String[] args) {
        // index 0 is one slot on both lengths
        int[] shortRow = {8, 1, 1};
        int[] longRow = {8, 1, 1, 4, 4, 4, 4, 4};
        System.out.println(shortRow.length);
        System.out.println(shortRow[0]);
        System.out.println(longRow.length);
        System.out.println(longRow[0]);
    }
}
```

**Expected output**

```output
3
8
8
8
```

**Time and space:** Reading one index is `O(1)` time and `O(1)` extra space.

**Edges:** An empty array has no index `0`, so check the length first. One element makes that slot the whole input, and the read count is still `1`.
:::

4. In `n^2 + 5n`, which term wins on a large `n`, and why are both visible on a small `n`?

:::answer
**Answer:** On a large `n`, `n^2` wins. On the small `n = 4`, `5n` is still easy to see, and here it is even bigger than the square.

At `n = 4` the square is `16` and `5 * 4` is `20`. The two numbers sit next to each other, so the linear term is not hidden. At `n = 1000` the square is `1000000` and `5 * 1000` is `5000`. Five thousand is small beside a million, so the family name is the square. `16` and `20` are results of one small run. They are separate numbers. The name is the shape at large `n`.

```java Dsa01Q4.java run
public class Dsa01Q4 {
    public static void main(String[] args) {
        // square versus 5n at a small n and a large n
        int small = 4;
        int large = 1000;
        System.out.println(small * small);
        System.out.println(5 * small);
        System.out.println(large * large);
        System.out.println(5 * large);
    }
}
```

**Expected output**

```output
16
20
1000000
5000
```

**Time and space:** Writing the two terms is `O(1)` time and `O(1)` space; a loop that builds the square would be `O(n^2)` time.

**Edges:** At `n = 0` both terms are `0`. At `n = 1` the square is `1` and `5n` is `5`, so the smaller term looks larger. A large `n` is what picks the name.
:::

5. Why is the space of the extra array `O(n)` when the original array already exists?

:::answer
**Answer:** The extra space is `O(n)` because `copy` is a new row. The original array is the input, and it is already paid for.

`a` already holds `{1, 2, 3}`. `new int[a.length]` asks for three more slots. The loop fills them with `1`, `2`, and `3`. The two printed lengths are both `3`: the length of the input, and the length of the second row built on top of it. Double the input and the copy asks for twice as many slots. Do not bill the original row a second time.

```java Dsa01Q5.java run
public class Dsa01Q5 {
    public static void main(String[] args) {
        // the copy is a second row, same length as the input
        int[] a = {1, 2, 3};
        int[] copy = new int[a.length];
        for (int i = 0; i < a.length; i++) copy[i] = a[i];
        System.out.println(a.length);
        System.out.println(copy.length);
    }
}
```

**Expected output**

```output
3
3
```

**Time and space:** Building the copy is `O(n)` time and `O(n)` extra space.

**Edges:** An empty input makes a copy of length `0`, and the loop body does not run. One element makes a copy of length `1`. Duplicate values stay in the copy, and they do not change the space.
:::

6. If you remove `t` from the reverse, which value is lost? Why do `left` and `right` stop when they meet?

:::answer
**Answer:** Dropping `t` loses `1`. `left` and `right` stop because they meet at index `1`.

On `{1, 2, 3}`, the line `dropped[0] = dropped[2]` replaces the left `1` with `3`. The old `1` is gone. The next line writes `dropped[0]` back into index `2`, and that value is already `3`. Both ends are `3`.

With a temp, the first swap parks `1`, puts `3` on the left, and puts `1` on the right. The row is `{3, 2, 1}`. `left` moves to `1` and `right` moves to `1`. `left < right` is now false, so the middle `2` stays put. Another swap of that same pair would undo the reverse.

```java Dsa01Q6.java run
public class Dsa01Q6 {
    public static void main(String[] args) {
        // without a temp the old left value is gone
        int[] dropped = {1, 2, 3};
        dropped[0] = dropped[2];
        dropped[2] = dropped[0];
        System.out.println(dropped[0]);
        System.out.println(dropped[2]);
        int[] a = {1, 2, 3};
        int left = 0;
        int right = a.length - 1;
        while (left < right) {
            int t = a[left];
            a[left] = a[right];
            a[right] = t;
            left++;
            right--;
        }
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[2]);
        System.out.println(left);
    }
}
```

**Expected output**

```output
3
3
3
2
1
1
```

**Time and space:** An in-place reverse is `O(n)` time and `O(1)` extra space, because the temp is one slot.

**Edges:** An empty array never enters the loop. One element sets `left` and `right` both to `0`, so there is no swap. Two elements swap once, and nothing sits in the middle.
:::

## Assignment

Write `StepCount.java`. Keep an `int n = 5`. Grow one counter with a single loop, from `0` up to `n`, as in this chapter. Grow a second counter with two nested loops, both up to `n`. Print the two counts on separate lines. The first line should be `5`. The second line should be `25`.

After that, build an array `{1, 2, 3, 4}`. Reverse it in place, without a second array. Keep one `t` for the swap. Move `left` and `right` while `left < right`. After the reverse, print the first slot and the last slot. Those lines should be `4` and `1`.

Keep the file name and the public class name the same. Keep the shape of `main` that you used in Java core. Do not build a new array for the reverse. In a comment, write one line: which count is `O(n)` and which is `O(n^2)`. The program should compile and give four lines.

```text
5
25
4
1
```

## Q&A

:::qa
What is the difference between Big O and an exact step count?
---
An exact count says how many times the body ran at this `n`. In `OpCount` those numbers are `4` and `16`. Big O is the family name of that count when `n` is large. The single loop is `O(n)`. The nested one is `O(n^2)`.

We look at the exact count on a small sample so the eye can trust it. We keep the name for a large input. Do not turn the two into one number. `16` is the result of one run. `O(n^2)` is the name of that loop's shape.
:::

:::qa
Why is a nested loop not always O(n^2)?
---
It is `O(n^2)` when both loops go up to the size of the input. If the inner loop always runs three times, no matter what `n` is, that inner loop is a constant. The outer one is `n`. Together the work is still `O(n)`. The three inner lines are constant.

The program in this chapter takes both loops up to `n`. That is why `n * n` appears here. The next time you see nesting, ask first: does the inner loop depend on `n` or not? The name comes from that answer, not from the indent.
:::

:::qa
How do you separate O(1) space from O(n) space with the reverse example?
---
The copy part does `new int[a.length]`. The number of slots matches the input. Double the input and the extra slots double too. That is `O(n)` extra space. The `copy.length` line of `3` is showing that tray.

The reverse keeps `left`, `right`, and `t`. Those three names do not grow with `n`. The array stays the same array, and only the values inside it trade places. That is `O(1)` extra space. Do not add the input array to the extra bill. The caller already provided it.
:::

:::qa
When does dropping a constant become a bad decision?
---
When two algorithms sit in the same family. If both are `O(n)`, the gap between `n` and `10n` will show on a real machine. Bring the constant back then. Big O hid it because we were comparing families.

When one algorithm is `O(n)` and the other is `O(n^2)`, do not let a constant change the decision. `5n` stays smaller than `n^2` on a large `n`. Look at the biggest term first. Talk about the constant only inside that same family.
:::

:::qa
When is it fine to spend more space in order to spend less time?
---
When you are doing the same work again and again and you can keep the result. Prefix sums will do that in the next chapter. Build one extra array, and then each range comes out with one subtraction. Extra `O(n)` space, and the later questions get faster.

It is also fine when you must not damage the old data. The rent of a copy is the price of that safety. If you only need to reverse once and you do not need the old order, do not ask for a copy. In place is cheaper. Choose the tool for the question.
:::

:::qa
Why does an interview ask for an n = 4 trace when Big O talks about large n?
---
Because you cannot write the table for a large `n`. A small `n` shows that you can really run the loop. `4` and `16` can be checked by eye. The person who thinks the nested loop is addition gets caught right there.

Then you say the family in one line. The trace is the trust. Big O is the name. Without both, the answer looks unfinished. Write the steps on a small input first. Then say how that shape will grow with `n`.
:::
