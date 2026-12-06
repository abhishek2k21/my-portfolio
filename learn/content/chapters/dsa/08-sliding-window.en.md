---
title: Sliding Window
slug: sliding-window
section: dsa
description: Fixed window maximum sum, and the longest substring without a repeated letter.
tags: [sliding-window, substring]
---

## Introduction

There is a long line, and you have to look at a small piece of it. The piece is contiguous. You cannot pick one number from the middle and skip the one beside it. That piece is called a window. When the window sits on an array, it is a subarray. When the window sits on a string, it is a substring. Both have edges: one start, one end. The question is how to move the edges without adding the whole line again from the start every time.

This chapter asks three questions. On a fixed-size window, how is the first sum built, and how does the next sum slide out of the old sum? When no letter may repeat, how does the start jump forward? How are a fixed window and a grow-shrink window different from each other, and what do you keep in memory?

The array is `2, 1, 5, 1, 3` and the window size is `3`. The sums of three contiguous numbers are `8`, `7`, and `9`. The largest is `9`, which is `5 + 1 + 3`. In the string `abca`, the longest substring with no letter twice has length `3`. `abc` is `3` and `bca` is `3`. In the string `bbbb` every window stops at a single letter, so the length is `1`. The programs print these numbers. Shift the window by hand first, then match it with the output.

I think of the window as a bus window. Sometimes the width is fixed, such as always three seats. Sometimes the window opens from a seat until a rule breaks, such as the same letter showing twice. In both, you do not count the whole bus again every second. You look only at the seat that entered the window, and the seat that left the window.

## 1. Fixed size

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: pichhle teen orders ka sum rakhe, naya order jode aur sabse purana order hata de.
en: IRCTC keeps the sum of the last three orders by adding the newest order and removing the oldest. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Sum of the last three orders
subtitle: Like IRCTC adding the last three orders
nodes: Sum 8 | Sum 7 | Sum 9
captions: 2+1+5 | drop 2 add 1 | drop 1 add 3
pill: ok | best 9
step: 1. First window | Indexes 0, 1, and 2 sum to 8, and that sum is the starting best | focus: 0
step: 2. Slide | 2 leaves and 1 enters, so the sum is 7 and best stays 8 | focus: 1
step: 3. Winner | 1 leaves and 3 enters, and 5+1+3 makes 9 the new best | focus: 2
:::

The width of a fixed window is known in advance. In this program the width is `k`, and the value of `k` is `3`. Three numbers are inside. When a new number arrives from the right, an old number leaves from the left. The width stays `3`.

### 1.1 First window

:::steps
title: First window
subtitle: Like a worked trace of First window
nodes: 0 | 1 | 2 | 5
captions: start | check | result | edge
pill: ok | trace
step: 1. 0 | The first window is at indexes 0, 1, and 2. | focus: 0
step: 2. 1 | That sum is built once by adding directly. | focus: 1
step: 3. 2 | sum starts at zero, then the loop runs from i = 0 while i < k. | focus: 2
step: 4. 5 | First 2 is added, and the sum is 2. | focus: 3
:::

The first window is at indexes `0`, `1`, and `2`. The values are `2`, `1`, and `5`. Their sum is `8`. That sum is built once by adding directly. `sum` starts at zero, then the loop runs from `i = 0` while `i < k`. First `2` is added, and the sum is `2`. Then `1` is added, and the sum is `3`. Then `5` is added, and the sum is `8`. This loop does not touch more than three slots, because `k` itself is three.

`best` starts from the sum of this first window. It does not start from zero. Zero is not a window of this array. If later windows are smaller, the first window should remain the winner. If you keep `best = 0` and every window is negative, zero would win falsely, because no window was zero. The numbers in this array are positive, so that lie does not show up here. Keep the habit correct anyway: the sum of the first full window is the starting best.

After this loop you have two numbers. `sum` is the window right now. `best` is the largest window so far. Right now both are `8`, because no other window has been seen. The length of the array is `5`. The width is `3`. That means two more windows remain. If you had to add them in full as separate work, you would write `1 + 5 + 1` and then `5 + 1 + 3`. The middle numbers would be added twice. The slide removes that double work.

If `k` were larger than the length of the array, the first loop would ask `a[i]` for a place that does not exist, and the program would crash. In this file `k` is `3` and the length is `5`, so the first window fits inside. `k` is also assumed to be at least `1`. Those checks are not written inside the method. The sample does not break them.

### 1.2 Slide

The second loop runs from `i = k`, which means from `i = 3`, through to the end of the array. At each step one number enters the window and one number leaves the window. The line is `sum += a[i] - a[i - k]`. `a[i]` is the new number. `a[i - k]` is the number that is now outside the left boundary of the window.

When `i` is `3`, the new number is `a[3]`, which is `1`. The number that leaves is `a[3 - 3]`, which is `a[0]`, which is `2`. The old sum was `8`. The new sum is `8 + 1 - 2`, which is `7`. This window is indexes `1`, `2`, `3`: `1 + 5 + 1`. The middle `1` and `5` were already in the old sum. They are not added again. Only `2` left and the new `1` arrived.

`7` is not larger than `best`. `best` stays at `8`. `best` changes only when the new sum is strictly larger. On an equal sum the old `best` stays. This program does not need an index, only the largest sum, so an equal sum does not change the print.

When `i` is `4`, the new number is `a[4]`, which is `3`. The number that leaves is `a[4 - 3]`, which is `a[1]`, which is `1`. The sum becomes `7 + 3 - 1`, which is `9`. This window is indexes `2`, `3`, `4`: `5 + 1 + 3`. `9` is larger than `8`, so `best` becomes `9`. The loop ends. `println` writes only `best`, not the three separate sums.

The mistake here is to treat `i - k` as `i - k + 1`. `i - k + 1` is the start of the new window, and it is still inside. Do not remove it from the sum. The index to remove is one step before that, `i - k`. In this sample, at `i = 4` the start index is `2` and the index that leaves is `1`. `a[1]` leaves. `a[2]` stays in the window.

```java WindowSum.java run
public class WindowSum {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
9
```

There is one line, because the question asks for the largest sum, not a list of windows. On the array `2, 1, 5, 1, 3` and window `3` the three sums are `8`, `7`, and `9`. `9` wins. That is the last window `5, 1, 3`. The first window `8` was the start of best. The middle window `7` could not beat it.

## 2. A moving start

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek order note ki window tab tak badhaye jab tak koi letter do baar na aaye.
en: Uber grows an order-note window until a letter appears twice, then jump the start past the older copy. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Window until a letter repeats
subtitle: Like a Uber order note with no repeated letter
nodes: a | b | c | a
captions: start 0 | length 2 | length 3 | start jumps
pill: ok | length 3
step: 1. Window grows | Through abc no letter appears twice, the length is 3, and best is 3 | focus: 0
step: 4. Start jumps | The second a was at index 0, so start moves to 1 and bca still has length 3 | focus: 3
step: 2. b | In "Window until a letter repeats", b sits between a and c. The note "length 2" is what you check on this stop: b means length 2 at this moment. | focus: 1
step: 3. c | In "Window until a letter repeats", c sits between b and a. The note "length 3" is what you check on this stop: c means length 3 at this moment. | focus: 2
:::

Nobody hands the next window a width `k`. The rule is this: no letter may appear twice inside the substring. The end grows by one at every step. The start stays where it is while the rule holds, and it jumps forward when some letter shows up a second time inside the window.

### 2.1 No repeat

:::steps
title: No repeat
subtitle: Like a worked trace of No repeat
nodes: longest | abca | 3 | abc
captions: start | check | result | edge
pill: ok | trace
step: 1. longest | The method returns a length, not the substring itself. | focus: 0
step: 2. abca | You can say abc or you can say bca. | focus: 1
step: 3. 3 | The program does not print letters, only that length. | focus: 2
step: 4. abc | Two characters cannot stay in one window, so the longest safe window is one character. | focus: 3
:::

The `longest` method returns a length, not the substring itself. The answer for `abca` is `3`. You can say `abc` or you can say `bca`. Both have length `3`. The program does not print letters, only that length. The answer for `bbbb` is `1`. Two `b` characters cannot stay in one window, so the longest safe window is one character.

The end index is `i`. It grows one by one from `0` to the end of the string. The start begins at `0`. The window is the characters from `start` through `i`, both ends included. The length is `i - start + 1`. The `+ 1` is there because both ends are counted. From index `1` through `3` there are three characters. `3 - 1` gives only `2`, and `3 - 1 + 1` gives three. Forget that `+ 1` and the answer comes out one short.

`best` starts at zero. On an empty string the loop does not run and `0` is the correct length. Neither string in this file is empty. As soon as the first letter arrives, the length becomes at least `1`. `best` changes only when the current length is larger than the old `best`. The window can get smaller later. `best` does not get smaller with it. The goal is the longest length, not the length right now.

A repeat means the same letter is already present inside the window. An old copy outside the window does not matter. In `abca` the second `a` is a problem when the first `a` is still on the start, or to the right of the start. If the first `a` has already moved out before the start, it is not part of this window. The new `a` does not form a repeat with it. The next subsection holds that test.

### 2.2 Last index of a letter

The method keeps an `int` array, size `26`, named `last`. `Arrays.fill` puts `-1` in every slot. `-1` means this letter has not been seen yet. Filling with zero would be wrong, because index `0` is a real place. `a` can sit there. "Not seen" and "seen at index zero" have to be different. `-1` is a place before the string.

The slot of a letter is `s.charAt(i) - 'a'`. `a` is slot `0`, `b` is slot `1`, and `c` is slot `2`. That arithmetic is correct only for small letters from `a` to `z`. `abca` and `bbbb` are inside that range. A capital `A`, a space, or a digit would ask this array for a bad slot, or crash on a negative index. The samples in this chapter do not do that. If any character were allowed, an array of `26` would be too small, and a map could make that letter the key. Here the letters are known, so the small array is enough.

Inside the loop, read the old index first, then write the new index. Reverse that order and the old place is erased, and the start will not know where the letter was before. The test is `last[c] >= start`. If the old index is equal to the start or to the right of it, that copy is still inside the window. Move the start to `last[c] + 1`, which is immediately after the old copy. If the old index is smaller than the start, that copy is already outside. Do not move the start. After both cases, `last[c] = i` writes the new place.

The walk of `abca` is this. At `i = 0`, the letter is `a`, and the old index is `-1`. `-1` is smaller than the start `0`, so the start stays `0`. The last index of `a` is now `0`. The length is `1`, and `best` is `1`. At `i = 1`, the letter is `b`, the old index is `-1`, the start is `0`, the length is `2`, and `best` is `2`. At `i = 2`, the letter is `c`, and in the same way the length is `3` and `best` is `3`. The window is `abc`. At `i = 3`, the letter is `a`. The old index of `a` is `0`, and `0 >= start 0` is true. The start becomes `0 + 1`, which is `1`. Then the last index of `a` becomes `3`. The length is `3 - 1 + 1`, which is `3`. `best` is already `3`, and it stays. The new window is indexes `1` through `3`, letters `bca`. The old `a` at index `0` is outside.

In `bbbb` every step is a repeat. At `i = 0` the last index of `b` is `-1`, the start is `0`, the length is `1`, `best` is `1`, and the last index is `0`. At `i = 1` the old index `0` equals the start, so the start becomes `1` and the length is `1`. At `i = 2` the start is `2`. At `i = 3` the start is `3`. Every time the window is only the current `b`. `best` never rises above `1`. Two `b` characters never sit in one window, because the start jumps to the index after the old copy.

```java UniqueWindow.java run
import java.util.Arrays;
public class UniqueWindow {
    static int longest(String s) {
        int[] last = new int[26];
        Arrays.fill(last, -1);
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        return best;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(longest("abca"));
        System.out.println(longest("bbbb"));
    }
}
```

**Expected output**

```output
3
1
```

The first line is `abca`. The length of the longest unique window is `3`. The second line is `bbbb`. There the length is `1`. The program does not print the substring. `abc` and `bca` are both `3`, so the number alone is enough. `best` does not come down with a shorter window, so in the middle of `bbbb` the length stays `1` and that is what gets printed.

## 3. Name the difference

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: bhi fixed teen orders ka sum rakhe aur kabhi repeat tak badhti window ka start.
en: Google Maps stores a fixed sum of three orders, or a moving start when the window grows until a repeat. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Fixed width or a moving start
subtitle: Like a Google Maps window that is fixed or still growing
nodes: k = 3 | start | best
captions: width stays | jumps forward | longest kept
pill: ok | one pass
step: 1. Fixed slide | The new order is added and the old a[i - k] leaves the sum | focus: 0
step: 2. Start jump | On a repeat, start moves to the index just after the older copy | focus: 1
step: 3. best | In "Fixed width or a moving start", best is the last stop, after start. The note "longest kept" is what you check on this stop: best means longest kept at this moment. | focus: 2
:::

Both programs walk one line. In both, the right edge moves forward. The difference is the width, and the thing you keep in the extra variables.

### 3.1 Fixed versus grow-shrink

:::steps
title: Fixed versus grow-shrink
subtitle: Like a worked trace of Fixed versus grow-shrink
nodes: k | WindowSum | 3 | i - k + 1
captions: start | check | result | edge
pill: ok | trace
step: 1. k | In a fixed window, is still after every step. | focus: 0
step: 2. WindowSum | A new number arrived, an old number left, and the width did not change. | focus: 1
step: 3. 3 | You do not even keep the start in a separate variable. | focus: 2
step: 4. i - k + 1 | The start comes out as when you need it. | focus: 3
:::

In a fixed window, `k` is still `k` after every step. In `WindowSum`, `k` is `3`. A new number arrived, an old number left, and the width did not change. You do not even keep the start in a separate variable. The start comes out as `i - k + 1` when you need it. In this sample the start is `0` first, then `1`, then `2`. Each time it is exactly one step.

A grow-shrink window has no fixed `k`. The end is `i`, and `i` only moves forward. The start does not move while the window is safe, so the window gets larger. In `abca` the start stayed at `0` and `i` reached `2`, and the length went from `1` to `3`. When a repeat arrived, the start jumped forward. The length of that jump can be `1`, and it can be more. In `bbbb` the start jumps one step every time and the length sticks at `1`. On the last step of `abca` the start went from `0` to `1` and `i` went from `2` to `3`, so the length stayed `3`. It did not grow, and it did not shrink.

In both, the end does not move backward. That is what keeps them apart from looking at every index again from the start. A fixed window looks at exactly one leaving value and one entering value at each step. A grow-shrink window places the start directly on the index where the window is safe again. The indexes in between are not pushed forward one by one from the start, because the `last` array already says where the old copy of the letter was.

If you keep adding a fixed window from the start the way a grow-shrink window might, the answer can come out the same and the work is larger. Add `2, 1, 5`, then add `1, 5, 1` from the start. The middle part is added twice. The slide removes that repetition. On a short list both ways give `9`. Keep the slide habit, so that on a long list each number is added once and subtracted once.

### 3.2 What you store

:::steps
title: What you store
subtitle: Like a worked trace of What you store
nodes: WindowSum | int | sum | best
captions: start | check | result | edge
pill: ok | trace
step: 1. WindowSum | does not keep a copy of the whole window. | focus: 0
step: 2. int | It keeps two int values: the current sum, and the best so far. | focus: 1
step: 3. sum | The meaning of the window comes out of the indexes. | focus: 2
step: 4. best | is known, is known, so which three numbers are inside does not need a separate list. | focus: 3
:::

`WindowSum` does not keep a copy of the whole window. It keeps two `int` values: the current `sum`, and the `best` so far. The meaning of the window comes out of the indexes. `i` is known, `k` is known, so which three numbers are inside does not need a separate list. The sum updates by add and subtract. For a max-sum question that store is enough.

`UniqueWindow` does not keep a sum. It keeps `start`, it keeps `best`, and it keeps the last index of every letter. A new `String` for the substring is not built at every step. The range from `start` through `i` is the window. `26` slots are enough because the sample is `a` through `z`. Each slot holds an index, not a count. If you kept a count, on a repeat you would walk the start forward one step at a time and decrease the count, until that letter remained once in the window. The last index turns that walk into one assignment: the start moves to the index after the old copy.

Store the thing that can be updated. A sum can be updated, so a fixed window does not ask for a list of numbers. "The largest letter" does not come out of add and subtract, because if the large letter leaves, the next large letter has already been thrown away if you kept only one max. That question belongs to the later deque chapter. Here the question about unique letters comes out of an index, so the last index is what gets stored. The name sliding window fits both. The store inside changes with the question.

> Remember this: the width of a fixed window does not change. A new number arrives and the old `a[i - k]` leaves. The start of a window that rejects a repeated letter jumps forward, the end does not move backward, and the answer is a length, not a full copy of the substring.

## Complexity

On the fixed window `2, 1, 5, 1, 3` of size `3`, the first three add to `8`. The next window subtracts the old left from the sum and adds the new right. Each slide is `O(1)`. There are `n - k + 1` windows, so the total time is `O(n)`. Adding each window from scratch would be `O(nk)`. The extra space is `O(1)`, the sum and the best.

The longest unique stretch of `abca` is `3`. Twenty-six slots for the last index are `O(1)` space on a fixed alphabet. Each character moves forward once and `start` only moves forward, so the time is `O(n)`. If you keep a count, `start` may step one by one, and the total is still `O(n)` because `start` never moves more than `n`. An empty string has a best of `0`. When `k` is zero or `k > n`, the fixed-window loop is empty, and the answer should stay `0` instead of crashing.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Fixed window sum | `O(n)` | `O(1)` | The first window is `O(k)`, and each later slide is `O(1)`. |
| Recompute every window | `O(nk)` | `O(1)` | A correct answer with wasted work. The slide removes that work. |
| Longest unique substring | `O(n)` | `O(1)` | Twenty-six last indexes. Start only moves forward. An open alphabet makes the space `O(k)`. |
| Window maximum, naive | `O(nk)` | `O(1)` | Each window max is separate. A deque makes this `O(n)`, in the queue chapter. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/). The fixed-window sum is `O(n)`. Divide the sum by `k` for the average. If `k` is larger than the length, the input is invalid.

:::answer
**Answer:** The average is `12.75`.

On `1, 12, -5, -6, 50, 3` with `k = 4`, the windows are `1+12-5-6 = 2`, `12-5-6+50 = 51`, and `-5-6+50+3 = 42`. The best sum is `51`. The average is `51 / 4 = 12.75`. Adding every window from scratch is `O(nk)`. The slide is `O(n)`. If `k` is larger than the length, the input is invalid.

```java Dsa08I1.java run
public class Dsa08I1 {
    public static void main(String[] args) {
        // keep the best sum, then divide by k
        int[] a = {1, 12, -5, -6, 50, 3};
        int k = 4;
        int sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        System.out.println(best / 4.0);
    }
}
```

**Expected output**

```output
12.75
```

**Time and space:** The window is `O(n)` time and `O(1)` extra space.

**Edges:** `k = 1` makes the average the largest element. One window is itself the average. An empty array or `k > n` cannot build a window.
:::

2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/). The last index is `O(n)`. An empty string is `0`. A fully unique string is `n`.

:::answer
**Answer:** The length is `3`.

On `abcabcbb`, `abc` reaches length `3`. The second `a` moves the start past the old `a`, and the window stays as long as `bca`. Later repeats never push the length above `3`. The last index is `O(n)`. An empty string is `0`. A fully unique string is `n`.

```java Dsa08I2.java run
public class Dsa08I2 {
    public static void main(String[] args) {
        // last index, start only moves forward
        String s = "abcabcbb";
        int[] last = new int[128];
        java.util.Arrays.fill(last, -1);
        int start = 0;
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i);
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** The walk is `O(n)` time and `O(1)` space on a fixed character range.

**Edges:** An empty string is `0`. One character is `1`. All identical characters are `1`. Spaces or a wider character set can overflow `128` slots, so use a map.
:::

3. [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/). Grow and shrink are `O(n)`. If it cannot be built, return `0`. The values are assumed positive.

:::answer
**Answer:** The shortest length is `2`. `4 + 3` meets target `7`.

`2, 3, 1, 2` sums to `8` with length `4`. Shrinking reaches `4 + 3`, length `2`, and the sum is still `7`. No shorter window builds `7`. Grow and shrink both move only forward, so the total is `O(n)`. If it cannot be built, return `0`. The values are assumed positive. A negative breaks the shrink rule.

```java Dsa08I3.java run
public class Dsa08I3 {
    public static void main(String[] args) {
        // grow until the sum fits, then shrink from the left
        int[] a = {2, 3, 1, 2, 4, 3};
        int target = 7;
        int sum = 0;
        int start = 0;
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < a.length; i++) {
            sum += a[i];
            while (sum >= target) {
                int len = i - start + 1;
                if (len < best) best = len;
                sum -= a[start];
                start++;
            }
        }
        System.out.println(best == Integer.MAX_VALUE ? 0 : best);
    }
}
```

**Expected output**

```output
2
```

**Time and space:** Grow and shrink are `O(n)` time and `O(1)` space.

**Edges:** An empty array returns `0`. One element returns `1` when it is at least the target, otherwise `0`. A target of `0` on a positive array needs a separate decision. This target is positive.
:::

4. [Permutation in String](https://leetcode.com/problems/permutation-in-string/). Fixed-window counts are `O(n)`. If the text is shorter than the pattern, return false.

:::answer
**Answer:** `true`.

The pattern is `ab`. Inside `eidbaooo` the window `ba` has counts `a:1, b:1`, which match the pattern. A fixed window adds one letter and drops one old letter on each step. If the text is shorter than the pattern, return false. The counts are `O(n)`.

```java Dsa08I4.java run
public class Dsa08I4 {
    public static void main(String[] args) {
        // fixed window of counts, compare with the pattern
        String s1 = "ab";
        String s2 = "eidbaooo";
        int[] need = new int[26];
        int[] win = new int[26];
        for (int i = 0; i < s1.length(); i++) need[s1.charAt(i) - 'a']++;
        boolean ok = false;
        for (int i = 0; i < s2.length(); i++) {
            win[s2.charAt(i) - 'a']++;
            if (i >= s1.length()) win[s2.charAt(i - s1.length()) - 'a']--;
            if (i >= s1.length() - 1 && java.util.Arrays.equals(need, win)) ok = true;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** The fixed counts are `O(n)` time and `O(1)` space on `26`.

**Edges:** An empty pattern can be treated as `true`. A shorter text is `false`. A repeated letter in the pattern must match a count above `1`.
:::

5. [Fruit Into Baskets](https://leetcode.com/problems/fruit-into-baskets/). A window of two types is `O(n)`. When a third type arrives, start moves forward.

:::answer
**Answer:** The length is `3`.

`1, 2, 1` has only two types, so the whole line is one window. A third type would move the start forward until the types are back to two. A map stores the count of each type. The window is `O(n)` because the start only moves forward.

```java Dsa08I5.java run
public class Dsa08I5 {
    public static void main(String[] args) {
        // at most two types, start moves when a third arrives
        int[] a = {1, 2, 1};
        java.util.Map<Integer, Integer> count = new java.util.HashMap<>();
        int start = 0;
        int best = 0;
        for (int i = 0; i < a.length; i++) {
            count.put(a[i], count.getOrDefault(a[i], 0) + 1);
            while (count.size() > 2) {
                int left = a[start];
                count.put(left, count.get(left) - 1);
                if (count.get(left) == 0) count.remove(left);
                start++;
            }
            int len = i - start + 1;
            if (len > best) best = len;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
3
```

**Time and space:** The walk is `O(n)` time, and the map is `O(1)` space while the types stay at two. Distinct types in the worst row are `O(n)` space.

**Edges:** An empty array is `0`. One fruit is `1`. A single type keeps the full length. A third type can push an older type out.
:::

6. [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/). The window is `O(n)`. `k` replacements. The max frequency sits inside the window.

:::answer
**Answer:** The length is `4`.

On `ABAB` with `k = 2`, the most frequent letter in the whole string appears twice. `4 - 2 = 2`, which equals `k`, so the whole string can be one window. The max frequency is the one inside the window, not a separate count of the whole string. The window is `O(n)`.

```java Dsa08I6.java run
public class Dsa08I6 {
    public static void main(String[] args) {
        // window length minus the most frequent char must fit in k
        String s = "ABAB";
        int k = 2;
        int[] count = new int[26];
        int start = 0;
        int best = 0;
        int maxFreq = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'A';
            count[c]++;
            if (count[c] > maxFreq) maxFreq = count[c];
            while (i - start + 1 - maxFreq > k) {
                count[s.charAt(start) - 'A']--;
                start++;
                maxFreq = 0;
                for (int f : count) if (f > maxFreq) maxFreq = f;
            }
            int len = i - start + 1;
            if (len > best) best = len;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** The walk is `O(n)` time with a `26`-slot refresh, and the space is `O(1)`.

**Edges:** `k = 0` keeps the longest run of one letter. An empty string is `0`. If `k` is at least the length, the whole string fits. One character is `1`.
:::

7. [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/). The naive form is `O(nk)`. A deque of indexes is `O(n)`. When `k` is 1 the array itself is the answer.

:::answer
**Answer:** `3, 3, 5, 5, 6, 7`.

Computing each window max from scratch is `O(nk)`. A deque stores indexes, large candidates toward the front, and the front is the current max. Drop an index that has fallen out of the window. Drop smaller indexes at the back when a new number arrives. When `k` is `1`, the array itself is the answer.

```java Dsa08I7.java run
public class Dsa08I7 {
    public static void main(String[] args) {
        // deque stores indexes, front is the max of this window
        int[] a = {1, 3, -1, -3, 5, 3, 6, 7};
        int k = 3;
        java.util.ArrayDeque<Integer> dq = new java.util.ArrayDeque<>();
        for (int i = 0; i < a.length; i++) {
            while (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
            while (!dq.isEmpty() && a[dq.peekLast()] <= a[i]) dq.pollLast();
            dq.addLast(i);
            if (i >= k - 1) System.out.println(a[dq.peekFirst()]);
        }
    }
}
```

**Expected output**

```output
3
3
5
5
6
7
```

**Time and space:** The deque walk is `O(n)` time and `O(k)` space.

**Edges:** An empty array has no window. `k = 1` prints every element. `k` equal to the length prints one max. Negative numbers do not break the compare.
:::
## Summary

- **1. Fixed size.** The width of a fixed window is known in advance.
- **2. A moving start.** Nobody hands the next window a width `k`.
- **3. Name the difference.** The difference is the width, and the thing you keep in the extra variables.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. On the array `2, 1, 5, 1, 3` and `k = 3`, what is the sum of each of the three windows, and why does `best` become `8` first?

:::answer
**Answer:** The three sums are `8`, `7`, and `9`. `best` becomes `8` first because the first window is the seed.

Indexes `0..2`: `2 + 1 + 5 = 8`. Slide: `8 + 1 - 2 = 7`, the window `1, 5, 1`. Slide: `7 + 3 - 1 = 9`, the window `5, 1, 3`. Seed `best` from `8`, not from zero. `7` does not beat it. `9` wins later. The first stored best is `8` because no other window has been seen yet.

```java Dsa08Q1.java run
public class Dsa08Q1 {
    public static void main(String[] args) {
        // first window seeds best, later windows are 7 then 9
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = a[0] + a[1] + a[2];
        System.out.println(sum);
        sum += a[3] - a[0];
        System.out.println(sum);
        sum += a[4] - a[1];
        System.out.println(sum);
    }
}
```

**Expected output**

```output
8
7
9
```

**Time and space:** The slides are `O(n)` time and `O(1)` space.

**Edges:** If `k` is larger than the length, the first window cannot be built. `k = 1` makes every element its own window. Do not treat an empty array as sum `0` when no window exists. Seed from the first window on negative numbers too.
:::

2. At `i = 4`, why is `a[1]` subtracted from the sum? Why does `a[2]` stay inside the window at that moment?

:::answer
**Answer:** `a[1]` is subtracted because `i - k = 1`, and that slot is now outside the window. `a[2]` stays inside because the new start is `i - k + 1 = 2`.

`i = 4` and `k = 3`. The end index is `4`, so `3` comes in. The leaving index is `1`, value `1`. The start index is `2`, value `5`, and it is still live. Subtract `i - k + 1` and `5` leaves the sum, which breaks the `9`.

```java Dsa08Q2.java run
public class Dsa08Q2 {
    public static void main(String[] args) {
        // i-k leaves, i-k+1 is the new start and stays
        int[] a = {2, 1, 5, 1, 3};
        int i = 4;
        int k = 3;
        System.out.println(i - k);
        System.out.println(i - k + 1);
        System.out.println(a[1]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
1
2
1
5
```

**Time and space:** One slide is `O(1)` time and `O(1)` space.

**Edges:** On the first window `i - k` can be negative, so the slide starts at `i = k`. With `k = 1` the leaving index is `i - 1` and the start is `i` itself. An empty array has no such index.
:::

3. Why is it unnecessary to start `best` at zero in this program, and why can that start be a lie on negative windows?

:::answer
**Answer:** This positive program does not need a zero start. The first window's sum is the best. On negative windows a zero start is a lie.

On `{-3, -1, -2}` with `k = 2`, the first window is `-4`. The second is `-3`. The real best is `-3`. `0` is larger than that, and `0` is not the sum of any window. `best = 0` means no negative window can win. The positive sample hides that lie, so keep the habit of seeding from the first full window.

```java Dsa08Q3.java run
public class Dsa08Q3 {
    public static void main(String[] args) {
        // real best is -3, and 0 would beat every real window
        int[] a = {-3, -1, -2};
        int k = 2;
        int sum = a[0] + a[1];
        int best = sum;
        sum += a[2] - a[0];
        if (sum > best) best = sum;
        System.out.println(best);
        System.out.println(0 > best);
    }
}
```

**Expected output**

```output
-3
true
```

**Time and space:** A fixed window is `O(n)` time and `O(1)` space.

**Edges:** An empty array has no window, so decide `0` or invalid separately. One element with `k = 1` is itself the best, even when it is negative. If `k` is larger than the length, the seed line can crash.
:::

4. In `abca`, when the second `a` arrives, why does the start move from `0` to `1`, and why does the length stay `3`?

:::answer
**Answer:** The second `a` moves the start from `0` to `1`. The length stays `3`, and the best stays `3`.

On `abca`, indexes `0, 1, 2` are `a b c`, the start is `0`, and the length is `3`. At `i = 3` the old index of `a` is `0`, and `0 >= start`. The start becomes `0 + 1 = 1`. The new window is indexes `1..3`, letters `bca`, length `3 - 1 + 1 = 3`. The best was already `3` and does not grow. The old `a` is outside, so two copies of `a` are not in one window.

```java Dsa08Q4.java run
public class Dsa08Q4 {
    public static void main(String[] args) {
        // second a pushes start to 1, length stays 3
        String s = "abca";
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);
        int start = 0;
        int best = 0;
        int seenStart = 0;
        int seenLen = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
            if (i == 3) {
                seenStart = start;
                seenLen = len;
            }
        }
        System.out.println(seenStart);
        System.out.println(seenLen);
        System.out.println(best);
    }
}
```

**Expected output**

```output
1
3
3
```

**Time and space:** The last-index walk is `O(n)` time and `O(1)` space on `26` slots.

**Edges:** An empty string has best `0`. One letter has length `1`. A fully unique string has length `n`. Two identical letters in a row keep the length at `1`.
:::

5. Why is the `last` array filled with `-1`? What meaning of index `0` breaks if you fill it with zero?

:::answer
**Answer:** `-1` means the letter has not been seen. Filling with zero makes index `0` look like "already seen".

`last[0]` begins at `-1`. `0 >= start` is `true` when start is `0`. That means every letter has a fake old index of `0`, even when the first character is arriving now. The start would jump past that letter and the first window would break. `-1` is a place before the string. `0` is a real slot. The two have to stay different.

```java Dsa08Q5.java run
public class Dsa08Q5 {
    public static void main(String[] args) {
        // -1 means unseen, 0 would look like index 0
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);
        System.out.println(last[0]);
        int filledWithZero = 0;
        int start = 0;
        System.out.println(filledWithZero >= start);
    }
}
```

**Expected output**

```output
-1
true
```

**Time and space:** The fill is `O(1)` time on a fixed `26`, and the space is `O(1)`.

**Edges:** An empty string never enters the loop, so `-1` stays unused. The first character can sit at index `0`, so the unseen marker cannot be `0`. An alphabet beyond `26` makes this array too small.
:::

6. Why is `best` not `2` on `bbbb`, even though the string holds `b` four times?

:::answer
**Answer:** `best` is `1`, not `2`. The string holds `b` four times, and one window cannot hold two of them.

At `i = 0` the length is `1`, the best is `1`, and the last index is `0`. At `i = 1` the old index equals the start, so the start becomes `1` and the length is `1` again. At `i = 2` the start becomes `2`. At `i = 3` the start becomes `3`. Every window is only the current `b`. Four `b`s are the length of the whole string, not the length of a unique window.

```java Dsa08Q6.java run
public class Dsa08Q6 {
    public static void main(String[] args) {
        // each new b jumps start, so the window length stays 1
        String s = "bbbb";
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);
        int start = 0;
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        System.out.println(best);
        System.out.println(s.length());
    }
}
```

**Expected output**

```output
1
4
```

**Time and space:** The walk is `O(n)` time and `O(1)` space.

**Edges:** An empty string is `0`. One `b` has length `1`. A mixed line such as `abab` can reach `2`. Here the four repeats hold the length at `1`.
:::

7. A fixed window stores a sum. Why does the unique window store a last index, and not the whole substring?

:::answer
**Answer:** A fixed window stores a sum because adding the new number and subtracting the old one updates one number. A unique window stores a last index because the question is whether the letter is already inside. A full copy of the substring does not change the answer.

The sum best is `9`, from `5 + 1 + 3`. The unique best is `3`, the length on `abca`. Storing the letters themselves would copy a string on every slide, about `O(k)`. The index and the start already give the length `i - start + 1`.

```java Dsa08Q7.java run
public class Dsa08Q7 {
    public static void main(String[] args) {
        // one number for the sum, one length for the unique window
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = a[0] + a[1] + a[2];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        String s = "abca";
        int[] last = new int[26];
        java.util.Arrays.fill(last, -1);
        int start = 0;
        int longest = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > longest) longest = len;
        }
        System.out.println(best);
        System.out.println(longest);
    }
}
```

**Expected output**

```output
9
3
```

**Time and space:** Both walks are `O(n)` time. The sum is `O(1)` extra space. The last index is `O(1)` space on a fixed alphabet.

**Edges:** An empty input builds no sum window and the unique length is `0`. One element is that same single value for both. Duplicates are added into the sum, and they jump the start of a unique window.
:::

## Assignment

Write `WindowPractice.java`. Match the public class name to the file. The first part is a fixed window. Keep the array `4, 2, 6, 1` and keep `k` at `2`. The first window is `4 + 2`, sum `6`. The next window is `2 + 6`, sum `8`. The last window is `6 + 1`, sum `7`. `main` should print the largest sum, which is `8`. Do not add the old window from the start. Add the new number and subtract the number that left. `best` should start from the sum of the first window.

The second part is the length of a unique substring. The method should return `3` on `abcabc`, because no unique window longer than `abc` is formed. As soon as the second `a` arrives, the start moves past the old `a`, and the window stays as long as `bca`, `cab`, or `abc`. The length never goes above `3`. On `aaaa` the method should return `1`. Fill `last` with `-1`, and assume only small letters from `a` to `z`. `main` should print `8` first, then `3`, then `1`. There should be three lines. Do not print the substring itself.

## Q&A

:::qa
Why is the old sum not added again in a fixed window?
---
The next window differs from the old window in only two places. One new number arrives from the right. One old number leaves from the left. The middle numbers are in both windows. Adding them again is the same work done twice. `sum += a[i] - a[i - k]` updates those two places.

The sum of `2, 1, 5` is `8`. The next window is `1, 5, 1`. `2` leaves and the new `1` arrives, and the sum becomes `7`. The middle `1` and `5` are already present in the old sum. The third full window `5, 1, 3` also becomes `9` from one update.
:::

:::qa
Which number is a[i - k], exactly?
---
`i` is the end of the new window. The width of the window is `k`, so the start of the new window is `i - k + 1`. The number sitting one step before that start is now outside. Its index is `i - k`. It is removed from the sum.

At `i = 4` and `k = 3` the start index is `2`. The index that leaves is `1`. The value of `a[1]` is `1`, and it is subtracted. The value of `a[2]` is `5`, and it is still inside. Do not subtract it. If you remove `i - k + 1`, a living number leaves the sum and `9` breaks.
:::

:::qa
Why does the start of a unique window never move backward?
---
The end `i` only grows, and the start only moves forward or stays. There is no need to go backward, because a letter that was left behind before the start is no longer part of this window. Bringing it back inside can return the same repeat you already removed.

In `abca` the first `a` moves outside the start when the second `a` arrives. The start is at `1`. If you take it back to `0`, the window holds two `a` characters. The rule breaks. The start never shrinks. That is the one-line walk.
:::

:::qa
What does last[c] >= start mean?
---
`last[c]` is the previous place of that letter. If it is equal to the start or larger than the start, the previous copy is still inside the window. The new letter is a repeat. Move the start to `last[c] + 1`, immediately after the old copy. Then update `last[c]` with the current index.

`-1` means the letter has not been seen before. `-1 >= start` stays false, so the start does not move. Do not make zero mean "not seen." Index `0` is a real place. Read the old index first, then write the new one. If you write first, the old place is erased.
:::

:::qa
Why is the store different in a fixed window and a grow-shrink window?
---
The question of a fixed window is a sum. A sum is one number. A new value arrived, an old value left, and that same number updates. There is no need to keep a list of the whole window. `k` is known and `i` is known, so the place of the window comes out as well.

The question of a unique window is whether any letter is inside twice. For that you need the last place of every letter, and you need the start of the window. A sum is not the answer here. An array of `26` is enough for small letters. If any character can arrive, that same memory is kept in a map. The store follows the question.
:::

:::qa
The answer for abca is 3, so why does the program not print abc?
---
The method returns an `int`. The question is about length, not about a list of letters. `abc` has length `3` and `bca` has length `3`. Both are correct. Choosing one and building a string is an extra decision, and this file does not contain it. `best` keeps the largest length.

The same rule holds for `bbbb`. There are four `b` characters, but two `b` characters cannot stay in one window, so the length is `1`. The program writes `1` on the second line, not `bbbb`. When you read the output, treat the number as a length. Do not go looking for a substring.
:::
