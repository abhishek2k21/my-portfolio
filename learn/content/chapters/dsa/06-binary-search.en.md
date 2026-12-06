---
title: Binary Search
slug: binary-search
section: dsa
description: Search a sorted array, and the first index that is not smaller than the target.
tags: [binary-search, lower-bound]
---

## Introduction

Finding a number in a sorted array can also be done by touching every slot. That is `O(n)`. Binary search asks the middle and throws away half. The same question remains on the part that is left. That is why a long list takes very few checks.

This chapter asks three questions. Why is throwing away half true only on a sorted array, and how do `lo`, `mid`, and `hi` shrink the window? When the exact value is found, why do we return the index, and why `-1` when it is missing? Why is a lower bound different from an exact match, and why does its `hi` start at the length?

There are two programs. The array is `1, 3, 5, 7, 9`. The target `7` is at index `3`. The target `4` is not there, so `-1`. The second array is `1, 2, 2, 4`. The first index whose value is not smaller than `2` is `1`. The first index whose value is not smaller than `3` is `3`, which is `4`. Do not treat both as an exact search. The second one looks for the "first fit."

It is the same idea as opening a dictionary in the middle. If the middle word comes before your word, keep the later part. If it comes after, keep the earlier part. This will not run on a random list. Sort first, then this search. Or the list is already sorted.

Flipkart does this on a sorted list of prices: find an exact price, or find the first price that is not smaller than a budget. The arrays below are the chapter samples, not a live catalogue.

## 1. Half the array

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: sorted price list ke beech wale price se poochhe aur aadha hissa hata de.
en: Google Maps checks the middle price of a sorted list and drop the half that cannot hold the target. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Drop half
subtitle: Like Google Maps dropping half of a sorted price list from the middle
nodes: Low | Mid | High
captions: lo | check | hi
pill: ok | log n
step: 1. Middle | mid = lo + (hi - lo) / 2 | focus: 0
step: 2. Target is larger | Drop the left half, lo = mid + 1 | focus: 1
step: 3. Target is smaller | Drop the right half, hi = mid - 1 | focus: 2
:::

Each step cuts the window about in half. The window is the indexes where the answer can still live. The indexes outside cannot, because the order has already forbidden them.

### 1.1 Sorted only

:::steps
title: Sorted only
subtitle: Like a worked trace of Sorted only
nodes: 1, 3, 5, 7, 9 | 5 | 7 | 7, 1, 9, 3, 5
captions: start | check | result | edge
pill: ok | trace
step: 1. 1, 3, 5, 7, 9 | Sorted means increasing order from left to right. | focus: 0
step: 2. 5 | In a sorted line, a larger number cannot sit to the left of the middle. | focus: 1
step: 3. 7 | The left part can legally be thrown away. | focus: 2
step: 4. 7, 1, 9, 3, 5 | That right is what makes binary search fast. | focus: 3
:::

Sorted means increasing order from left to right. `1, 3, 5, 7, 9` is sorted. The middle is `5`. The target is `7`. `7` is larger than `5`. In a sorted line, a larger number cannot sit to the left of the middle. The left part can legally be thrown away. That right is what makes binary search fast.

If the array were `7, 1, 9, 3, 5`, the middle would be `9`. The target `3` is smaller than `9`. In an unsorted line the smaller number also sits on the right. Throw away the left and `1` is gone. Throw away the right and `3` is gone. Neither throw is safe. The search can return `-1` when the value is present in the array. This bug does not look slow. On a short list the eye catches it. On a long list you will believe a wrong "not found."

So the first step is to ask: is there a promise of order? If the problem writes "sorted," go ahead. If it does not, sort first, and add the cost of the sort separately. Or scan linearly. Putting binary search in the wrong place is a fast wrong answer. Being fast makes that lie worse, because you trust it.

Duplicates are allowed in the lower-bound program. `2` appears twice. It is still sorted, because the left `2` is not larger than the right one. Non-decreasing order is enough. A strict "each next one is larger" is not required. An exact search on duplicates can return any matching index. A lower bound always returns the first one. That gap is in the third section.

The nodes `Low | Mid | High` are the window. Flipkart keeps a sorted price list and drop the half that cannot hold the target price. The drop is legal only because the list is sorted. This is not Flipkart's search code.

### 1.2 lo mid hi

`lo` is the left index of the window. In an exact search, `hi` is the right index of the window, the last possible slot. `mid` is the middle. We take it as `lo + (hi - lo) / 2`. On a short list, `(lo + hi) / 2` gives the same `mid`. On large indexes, `lo + hi` can leave the limit of `int` and become negative. Then `mid` is nonsense. Take the difference first, then halve it. Make this form the habit.

Integer division cuts off the fraction. At `lo = 0`, `hi = 4`, `mid = 2`. You do not get `2.5`. An index must be a whole number. The slot that did not land on this `mid` is still alive in some half. The next step will see it, if it remains in the window. Nothing is lost forever. That is the job of a later trip.

```text
mid = lo + (hi - lo) / 2
```

Each branch makes the window smaller. Do not leave `mid` inside the window exactly as it was, when it is not the answer. Otherwise the next time the same `mid` arrives and the loop does not stop. That is an infinite loop, a quiet bug rather than a crash. On every failure, move `lo` up or `hi` down, past `mid`. Stop when the window is finished, or when the value is found.

How many steps? `n`, then about `n/2`, then `n/4`, until one remains. That is `log n`. Even on a million sorted ids the checks are around twenty, not a million. On five numbers the gap is hidden. Do not measure the shape from the small trace. Measure the correct index from the trace. Measure the cost from the shape.

## 2. Find the value

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: exact price ka index lautaye, aur woh price list mein na ho to -1 de.
en: Zomato returns the index of an exact price, and -1 when that price is not in the list. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Exact price
subtitle: Like Zomato finding the index of an exact price in a sorted list
nodes: 1 | 3 | 5 | 7 | 9
captions: drop | drop | mid | hit | keep
pill: ok | index or -1
step: 3. Mid is 5 | Target 7 is larger, so lo moves forward | focus: 2
step: 4. Mid is 7 | They match, so return index 3 | focus: 3
step: 3. Missing 4 | The window ends, so return -1 | focus: 2
step: 1. 1 | In "Exact price", 1 is the first stop, before 3. The note "drop" is what you check on this stop: 1 means drop at this moment. | focus: 0
step: 2. 3 | In "Exact price", 3 sits between 1 and 5. The note "drop" is what you check on this stop: 3 means drop at this moment. | focus: 1
step: 5. 9 | In "Exact price", 9 is the last stop, after 7. The note "keep" is what you check on this stop: 9 means keep at this moment. | focus: 4
:::

The job of an exact search is: at which index is this value? If it is nowhere, give a number that cannot be an index.

### 2.1 Equal

:::steps
title: Equal
subtitle: Like a worked trace of Equal
nodes: a[mid] == target | mid | 3 | 7
captions: start | check | result | edge
pill: ok | trace
step: 1. a[mid] == target | The caller sent the value. | focus: 0
step: 2. mid | If you return 7, the caller can treat it as an index. | focus: 1
step: 3. 3 | is also past the length of this array. | focus: 2
step: 4. 7 | That is not the address of the search. | focus: 3
:::

As soon as `a[mid] == target`, return `mid`. Do not return the value. The caller sent the value. They want the place. Index `3` holds `7`. If you return `7`, the caller can treat it as an index. `7` is also past the length of this array. That is not the address of the search. It is the thing that was hunted. The return of the method is an index.

The trace of `7` is short. `lo = 0`, `hi = 4`, `mid = 2`, value `5`. `5 < 7`, so the left side is dead. `lo = mid + 1`, which is `3`. Now `lo = 3`, `hi = 4`, `mid = 3`, value `7`. Equal. Return `3`. We did not set `lo = mid` when we saw `5`. `5` was not the answer. If you keep it in the window, that same slot comes again.

`mid + 1` and `mid - 1` leave `mid` behind for that reason. That slot has been checked. It was not the target. The remaining window is only on one side of it. Because the array is sorted, the target cannot be on the other side. That throw is the whole algorithm. The rest of the loop only keeps the window in variables.

The nodes `1 | 3 | 5 | 7 | 9` are the sorted price row. Flipkart walks that row from the middle and return the index of an exact price. On this sample, `7` is a hit at index `3`.

### 2.2 Missing

The target `4` is not in this array. `3` is there and `5` is there. `4` is missing between them. Trace: `mid = 2`, value `5`. `5 > 4`, so `hi = 1`. Then `mid = 0`, value `1`. `1 < 4`, so `lo = 1`. Then `mid = 1`, value `3`. `3 < 4`, so `lo = 2`. Now `lo = 2` and `hi = 1`. `lo <= hi` is false. The loop stops. Return `-1`.

`-1` is used because no real index is `-1`. The caller can write `if (index == -1)`. Returning `0` is dangerous. Index `0` holds `1`, a real element. "Not found" and "the first slot" must be different. The signal should be a number that is not a slot.

Do not return the nearest value. `3` is near four, but `3` is not four. The promise of this method is an exact match. "The first value that is not smaller than the target" is the promise of the second program. Do not mix the two into one return. In an interview, ask first: do you want exact, or the first fit?

```java BinarySearchDemo.java run
public class BinarySearchDemo {
    static int search(int[] a, int target) {
        int lo = 0, hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 3, 5, 7, 9};
        System.out.println(search(a, 7));
        System.out.println(search(a, 4));
    }
}
```

**Expected output**

```output
3
-1
```

The first line is the index of target `7`. In the array `1, 3, 5, 7, 9`, `7` is the fourth slot, and counting starts at index `0`, so `3`. The second line is target `4`. It is not present, so `-1`.

## 3. Lower bound

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: hli price dhundhe jo maangi hui price se chhoti na ho, chahe exact price list mein ho ya na ho.
en: Swiggy finds the first price that is not smaller than a target, even when that exact price is missing. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: First fitting price
subtitle: Like Swiggy finding the first price that is not smaller than the target
nodes: 1 | 2 | 2 | 4
captions: too small | first fit | later | next fit
pill: ok | lower bound
step: 1. Smaller price | lo = mid + 1, this one is not a fit | focus: 0
step: 2. Equal or larger | hi = mid, do not throw this slot away | focus: 1
step: 4. Target 3 | The first fit is index 3, and the value is 4 | focus: 3
step: 3. 2 | In "First fitting price", 2 sits between 1 and 2. The note "later" is what you check on this stop: 2 means later at this moment. | focus: 2
:::

A lower bound does not ask for any index of the exact value. It asks for the first index whose value is not smaller than the target. Not smaller means `>=`. Equal is fine. Larger is also fine, if equal is nowhere.

### 3.1 First fit

:::steps
title: First fit
subtitle: Like a worked trace of First fit
nodes: 1, 2, 2, 4 | 2 | 0 | 1
captions: start | check | result | edge
pill: ok | trace
step: 1. 1, 2, 2, 4 | Index 2 is also 2, but it is not the first. | focus: 0
step: 2. 2 | When there are duplicates, choose the first one. | focus: 1
step: 3. 0 | An exact search could also stop on the middle 2, depending on mid. | focus: 2
step: 4. 1 | A lower bound has only one correct index. | focus: 3
:::

The array is `1, 2, 2, 4`. The target is `2`. The value at index `0` is `1`. That is smaller than `2`. The value at index `1` is `2`. That is not smaller. That is the first fit. Index `2` is also `2`, but it is not the first. When there are duplicates, choose the first one. An exact search could also stop on the middle `2`, depending on `mid`. A lower bound has only one correct index.

The target is `3`. `1` is smaller. Both `2` values are smaller. `4` is not smaller. The first fit is index `3`. The array does not contain `3` at all. Even so, the answer is not `-1`. A lower bound does not say the value is present. It says that from here onward the values are not smaller than the target. If `3` sat here, it would sit before `4`. That place is what is returned.

This is also the index of "insert here." If you put a new value at this place in a sorted line, the order will not break. In this chapter we do not insert. We only say the index. The idea is the same.

If `a[mid] < target`, then `mid` is too small. The fit is after it. `lo = mid + 1`. If `a[mid] >= target`, then `mid` itself can be the fit. Throwing it away is forbidden. Keep `hi = mid`, not `hi = mid - 1`. `mid - 1` will push the correct place out of the window. Then you will walk to the other duplicate, or to the next value. The promise of the first fit will break.

The nodes `1 | 2 | 2 | 4` are that sorted row, duplicates included. Flipkart uses it as a price filter: the first price that is not smaller than the target. For target `2` the first fit is the first `2`. For target `3` the first fit is `4`, because `3` itself is missing.

### 3.2 hi starts at length

:::steps
title: hi starts at length
subtitle: Like a worked trace of hi starts at length
nodes: hi | length - 1 | -1 | a.length
captions: start | check | result | edge
pill: ok | trace
step: 1. hi | In the exact search, hi was length - 1, because the answer is either some index inside or -1. | focus: 0
step: 2. length - 1 | In a lower bound the answer can also be the index after the array. | focus: 1
step: 3. -1 | If the target is larger than the largest value, the first fit is "after the end." That index is a.length. | focus: 2
step: 4. a.length | An insert there would be a new end. | focus: 3
:::

In the exact search, `hi` was `length - 1`, because the answer is either some index inside or `-1`. In a lower bound the answer can also be the index after the array. If the target is larger than the largest value, the first fit is "after the end." That index is `a.length`. There is no slot there. An insert there would be a new end. So `hi` starts at `a.length`, not at `a.length - 1`.

The window is half-open. `lo` is included. `hi` is not included. When `lo == hi`, the loop stops. The condition is `lo < hi`, not `lo <= hi`. `<=` together with this `hi` can read `a[length]`. That slot does not exist. It will crash. A strict `<` matches this half-open window.

`hi = mid` still makes the window smaller. While `lo < hi`, the safer `mid` always comes out smaller than `hi`. `mid` sticks toward the left, because the fraction is cut off. So `hi = mid` is sure to shrink by one step. An infinite loop does not form. This is different from the `mid - 1` version. There you remove the candidate. Here you make the candidate the new `hi`, so it is not yet outside the window, but on the next trip it arrives on the left side.

A short trace of target `2`: `lo = 0`, `hi = 4`, `mid = 2`, value `2`. This is not smaller, so `hi = 2`. Then `mid = 1`, value `2`, `hi = 1`. Then `mid = 0`, value `1`, `1 < 2`, `lo = 1`. Now `lo` and `hi` are both `1`. Return `1`.

Target `3`: `mid = 2`, value `2`, `2 < 3`, `lo = 3`. Then `mid = 3`, value `4`, `4` is not smaller, `hi = 3`. `lo` and `hi` meet. Return `3`. That is the slot of `4`.

```java LowerBound.java run
public class LowerBound {
    static int lower(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 2, 4};
        System.out.println(lower(a, 2));
        System.out.println(lower(a, 3));
    }
}
```

**Expected output**

```output
1
3
```

The first line is the first fit of target `2`. The first `2` is at index `1`. The second line is the first fit of target `3`. At index `3` the value is `4`. `3` itself is not in the array. The answer is still a valid index.

> Remember: binary search tells the truth only on a sorted array. An exact miss is `-1`. In a lower bound, `hi` starts at the length, because the fit can also sit after the end.

Do not turn both programs into one template. The start of `hi` is different. The loop condition is different. On an equal match, one returns, and the other pulls `hi` to `mid`. The gap looks small. One `mid - 1` erases the whole first fit.

## Complexity

A straight scan touches every slot. On `n` slots the time is `O(n)` and the space is `O(1)`. Binary search is correct only on a sorted array. Each step asks the middle and throws away half. The sizes are `n, n/2, n/4` until one remains. The steps are `log2(n)`. The time is `O(log n)`, and the extra space is `O(1)` because only `lo`, `mid`, and `hi` exist.

Searching for a missing value in `1, 3, 5, 7, 9` still takes a handful of mids, not five reads. Lower bound is the same `O(log n)`. It returns the first index that is not smaller than the target. When the target is missing it still names a seat. On an unsorted array this code throws away the wrong half. The honest bill there is an `O(n)` scan again.

`mid = (lo + hi) / 2` is fine on small indexes. A very large `lo + hi` can overflow an `int`. The safer form is `lo + (hi - lo) / 2`. The arithmetic matches on small numbers. On an empty array `hi` starts behind `lo`, and the loop never runs.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Linear scan | `O(n)` | `O(1)` | Every slot. It does not use the fact that the array is sorted. |
| Exact binary search | `O(log n)` | `O(1)` | Throw away half. On unsorted input this is wrong. |
| Lower bound | `O(log n)` | `O(1)` | The first seat that is not smaller than the target. It still stops when the target is missing. |
| Safer mid | `O(log n)` | `O(1)` | `lo + (hi - lo) / 2` avoids overflow. The number of steps does not change. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Binary Search](https://leetcode.com/problems/binary-search/). The array must be sorted. Return `-1` when it is missing. A bad update of `lo` or `hi` can stick the loop.

:::answer
**Answer:** Target `7` is index `3`. Missing `4` returns `-1`.

The sorted row is `1, 3, 5, 7, 9`. The first mid is `5`, `7` is larger, and `lo` becomes `3`. The next mid finds `7`. For `4` the window moves left of `5`, then both `1` and `3` are too small, and `lo` passes `hi`. If `lo` or `hi` is not moved past `mid`, the same mid returns and the loop can stick.

```java Dsa06I1.java run
public class Dsa06I1 {
    static int search(int[] a, int target) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // hit, then a missing value
        int[] a = {1, 3, 5, 7, 9};
        System.out.println(search(a, 7));
        System.out.println(search(a, 4));
    }
}
```

**Expected output**

```output
3
-1
```

**Time and space:** The search is `O(log n)` time and `O(1)` space.

**Edges:** An empty array returns `-1`. One element returns `0` on a hit and `-1` on a miss. On unsorted input this discard can be wrong.
:::

2. [Search Insert Position](https://leetcode.com/problems/search-insert-position/). Lower bound is `O(log n)`. The answer can be from `0` through `length`.

:::answer
**Answer:** The insert index for target `2` is `1`.

On `1, 3, 5, 6` the first value that is not smaller than `2` is `3` at index `1`. Sitting `2` there would keep the order. The answer can run from `0` through `length`. An exact search returns `-1` on a miss. Here a miss is still a place.

```java Dsa06I2.java run
public class Dsa06I2 {
    static int lower(int[] a, int target) {
        int lo = 0;
        int hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // 2 would sit between 1 and 3
        int[] a = {1, 3, 5, 6};
        System.out.println(lower(a, 2));
    }
}
```

**Expected output**

```output
1
```

**Time and space:** Lower bound is `O(log n)` time and `O(1)` space.

**Edges:** A target in front of every value returns `0`. A target past every value returns `length`, here `4`. Duplicates keep the first fit. An empty array returns `0`.
:::

3. [First Bad Version](https://leetcode.com/problems/first-bad-version/). The first true is `O(log n)`. When one call is expensive, do not run a linear scan.

:::answer
**Answer:** The first bad version is `4`.

Versions run from `1` through `5`, and bad starts at `4`. Mid `3` is still good, so `lo = 4`. Mid `4` is bad, so `hi = 4`. They meet. A linear scan would spend one expensive call on every version. Here the calls stay near a log. The first true is like a lower bound: do not throw the candidate away.

```java Dsa06I3.java run
public class Dsa06I3 {
    public static void main(String[] args) {
        // versions 1..5, the first bad one is 4
        int lo = 1;
        int hi = 5;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (mid >= 4) hi = mid;
            else lo = mid + 1;
        }
        System.out.println(lo);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** The calls are `O(log n)` time and `O(1)` space.

**Edges:** If the first version is already bad, the answer is `1`. If only the last is bad, the answer is `n`. One version is that version. A reversed good/bad order makes this half-drop wrong.
:::

4. [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/). One half is sorted. With duplicates the worst case can become `O(n)`.

:::answer
**Answer:** The minimum is `1`.

The row is `3, 4, 5, 1, 2`. Mid `5` is larger than the end `2`, so the smaller run is on the right and `lo = 3`. The next mid `1` is not larger than the end, so `hi = 3`. `a[3]` is `1`. One half stays sorted. With duplicates, the case `a[mid] == a[hi]` cannot drop a half safely, and the worst case can become `O(n)`.

```java Dsa06I4.java run
public class Dsa06I4 {
    public static void main(String[] args) {
        // the right side of mid holds the smaller run
        int[] a = {3, 4, 5, 1, 2};
        int lo = 0;
        int hi = a.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] > a[hi]) lo = mid + 1;
            else hi = mid;
        }
        System.out.println(a[lo]);
    }
}
```

**Expected output**

```output
1
```

**Time and space:** Without duplicates this is `O(log n)` time and `O(1)` space.

**Edges:** An already sorted row has its minimum in the first slot. One element is itself. A full rotation, such as `2, 1`, is still caught by this compare.
:::

5. [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/). First decide which half is sorted. The time is `O(log n)` without duplicates.

:::answer
**Answer:** Target `0` is at index `4`.

The row is `4, 5, 6, 7, 0, 1, 2`. The first mid is `7`. The left side `4..7` is sorted, `0` is not in that range, and `lo` becomes `4`. The next mid is `1`. The left side `0, 1` is sorted and `0` is inside it, so `hi` moves back. The next mid finds `0`. First decide which half is sorted, then decide whether the target sits in that half.

```java Dsa06I5.java run
public class Dsa06I5 {
    public static void main(String[] args) {
        // decide which half is sorted, then keep or drop it
        int[] a = {4, 5, 6, 7, 0, 1, 2};
        int target = 0;
        int lo = 0;
        int hi = a.length - 1;
        int ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) {
                ans = mid;
                break;
            }
            if (a[lo] <= a[mid]) {
                if (a[lo] <= target && target < a[mid]) hi = mid - 1;
                else lo = mid + 1;
            } else if (a[mid] < target && target <= a[hi]) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** Without duplicates this is `O(log n)` time and `O(1)` space.

**Edges:** A missing target returns `-1`. One element returns `0` on a match. Duplicates blur the half decision and can push the worst case to `O(n)`.
:::

6. [Sqrt(x)](https://leetcode.com/problems/sqrtx/). Binary search on the answer is `O(log x)`. `mid * mid` overflows, so compare with division.

:::answer
**Answer:** The floor of `sqrt(8)` is `2`.

`lo = 0` and `hi = 8`. Mid `4` fails `4 <= 8/4`, so `hi = 3`. Mid `1` fits, and the answer is `1`. Mid `2` fits, and the answer is `2`. Mid `3` is larger than `8/3`, so stop. `mid * mid` overflows `int` on a large mid. Compare with division: `mid <= x / mid`.

```java Dsa06I6.java run
public class Dsa06I6 {
    public static void main(String[] args) {
        // compare by division so mid * mid never overflows
        int x = 8;
        int lo = 0;
        int hi = x;
        int ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (mid == 0 || mid <= x / mid) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        System.out.println(ans);
    }
}
```

**Expected output**

```output
2
```

**Time and space:** The search is `O(log x)` time and `O(1)` space.

**Edges:** `x = 0` and `x = 1` are their own floors. `x = 2` has floor `1`. A negative is outside this method.
:::

7. [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/). Binary search on the speed. Each check is `O(n)`, so the total is `O(n log m)`.

:::answer
**Answer:** The speed is `4`.

Piles are `3, 6, 7, 11` and the hours are `8`. Speed `4` costs `1 + 2 + 2 + 3 = 8`, which fits. Speed `3` costs `1 + 2 + 3 + 4 = 10`, which is too many. Binary search runs on the speed, and each check reads every pile. The total is `O(n log m)`, where `m` is the largest pile.

```java Dsa06I7.java run
public class Dsa06I7 {
    public static void main(String[] args) {
        // search the speed, count hours at the middle speed
        int[] piles = {3, 6, 7, 11};
        int h = 8;
        int lo = 1;
        int hi = 11;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int hours = 0;
            for (int p : piles) hours += (p + mid - 1) / mid;
            if (hours <= h) hi = mid;
            else lo = mid + 1;
        }
        System.out.println(lo);
    }
}
```

**Expected output**

```output
4
```

**Time and space:** The total is `O(n log m)` time and `O(1)` extra space.

**Edges:** One pile makes the speed `ceil(pile / h)`. When `h` equals the number of piles, the speed is the largest pile. Empty piles are not a normal input here.
:::
## Summary

- **1. Half the array.** The window is the indexes where the answer can still live.
- **2. Find the value.** The job of an exact search is: at which index is this value?
- **3. Lower bound.** A lower bound does not ask for any index of the exact value.
- binary search tells the truth only on a sorted array. An exact miss is `-1`. In a lower bound, `hi` starts at the length, because the fit can also sit after the end.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. If the array is unsorted, why can throwing away the left from the middle be wrong? Think of one small counterexample.

:::answer
**Answer:** Yes, it can be wrong. Counterexample: in `7, 1, 9, 3, 5` the middle is `9`, and target `1` sits on its left.

Index `2` holds `9`. Throw away the left and indexes `0` and `1` go with it, including the `1`. On a sorted line you drop the left only when the target is larger than the middle and a larger value cannot sit on the left. This row has no order promise, so `1` is still alive on the left. Dropping it can report a false miss.

```java Dsa06Q1.java run
public class Dsa06Q1 {
    public static void main(String[] args) {
        // middle is 9, and 1 sits on its left
        int[] a = {7, 1, 9, 3, 5};
        int mid = a.length / 2;
        System.out.println(a[mid]);
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
9
1
```

**Time and space:** Reading this counterexample is `O(1)` time and `O(1)` space. An unsorted scan is `O(n)` time.

**Edges:** An empty array has no middle. One element leaves nothing to throw away. Duplicates can remain on a sorted line, and they do not repair an unsorted one.
:::

2. Why is `lo + (hi - lo) / 2` kept different from `(lo + hi) / 2`, when they are the same on a short list?

:::answer
**Answer:** On a short list both forms give `2`. On large indexes `lo + hi` becomes `-794967296`, while the safe form stays `1750000000`.

With `lo = 0` and `hi = 4` the sum is small, and half of it is `2`. `lo = 1500000000` and `hi = 2000000000` make a direct sum that leaves the `int` range and turns negative. A negative mid is the wrong slot. Subtract first, halve that gap, then add `lo`. A short list hides the gap, so keep the safe form as the habit for large indexes.

```java Dsa06Q2.java run
public class Dsa06Q2 {
    public static void main(String[] args) {
        // short indexes agree; large indexes overflow the sum
        int slo = 0;
        int shi = 4;
        System.out.println((slo + shi) / 2);
        System.out.println(slo + (shi - slo) / 2);
        int lo = 1500000000;
        int hi = 2000000000;
        System.out.println(lo + hi);
        System.out.println(lo + (hi - lo) / 2);
    }
}
```

**Expected output**

```output
2
2
-794967296
1750000000
```

**Time and space:** Picking the middle is `O(1)` time and `O(1)` space.

**Edges:** When `lo == hi` both forms return that same index. One element makes mid `0`. Overflow shows up when the indexes are past about half of `int`.
:::

3. On target `7`, why does the first `mid` see `5`, and why is `lo` equal to `3` after that?

:::answer
**Answer:** The first `mid` is index `2`, value `5`. `5 < 7`, so `lo` becomes `mid + 1`, which is `3`.

The row is `1, 3, 5, 7, 9`. `lo = 0` and `hi = 4`. `mid = 0 + (4 - 0) / 2 = 2`. Slot `5` is smaller than target `7`, so the left side is finished. `5` itself is not the answer, so do not leave it in the window. The next window is `lo = 3`, `hi = 4`, the next mid is `3`, and the value is `7`.

```java Dsa06Q3.java run
public class Dsa06Q3 {
    public static void main(String[] args) {
        // first mid is index 2, value 5, so lo jumps to 3
        int[] a = {1, 3, 5, 7, 9};
        int lo = 0;
        int hi = 4;
        int mid = lo + (hi - lo) / 2;
        System.out.println(a[mid]);
        System.out.println(mid);
        lo = mid + 1;
        System.out.println(lo);
    }
}
```

**Expected output**

```output
5
2
3
```

**Time and space:** Each step is `O(1)`. The full search is `O(log n)` time and `O(1)` space.

**Edges:** A target in the first slot does not move `lo`. One element makes mid `0`. A missing value pushes `lo` past `hi` and returns `-1`.
:::

4. Why is `-1` the answer for the missing `4`? Why does returning the nearest `3` break the promise?

:::answer
**Answer:** `-1`, because `4` is not in the array. The nearby `3` is not the value `4`.

Walk: mid `5`, `5 > 4`, so `hi = 1`. Mid `1`, `1 < 4`, so `lo = 1`. Mid `3`, `3 < 4`, so `lo = 2`. Now `lo = 2` and `hi = 1`, the window is empty, return `-1`. Index `1` holds `3`. Returning it would tell the caller the target was found. The promise is an exact match. A nearby value is a different question.

```java Dsa06Q4.java run
public class Dsa06Q4 {
    static int search(int[] a, int target) {
        int lo = 0;
        int hi = a.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) return mid;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        return -1;
    }
    public static void main(String[] args) {
        // 4 is absent, and the nearby 3 is a different value
        int[] a = {1, 3, 5, 7, 9};
        System.out.println(search(a, 4));
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
-1
3
```

**Time and space:** The search is `O(log n)` time and `O(1)` space.

**Edges:** An empty array returns `-1` at once. One element returns `0` on a hit and `-1` on a miss. Duplicates may return any matching index, and a miss is always `-1`.
:::

5. In `1, 2, 2, 4`, why is the lower bound of target `2` not index `2`?

:::answer
**Answer:** The lower bound is index `1`, not index `2`. Both slots hold `2`, and the first one is index `1`.

The row is `1, 2, 2, 4`. The target is `2`. Index `0` holds `1`, which is smaller. Index `1` holds `2`, which is not smaller. That is the first fit. Index `2` is also `2`, and it is a later duplicate. An exact search could stop on the middle `2`. A lower bound has one correct index: the first `>=`.

```java Dsa06Q5.java run
public class Dsa06Q5 {
    static int lower(int[] a, int target) {
        int lo = 0;
        int hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // first slot that is not below 2
        int[] a = {1, 2, 2, 4};
        System.out.println(lower(a, 2));
        System.out.println(a[1]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
1
2
2
```

**Time and space:** Lower bound is `O(log n)` time and `O(1)` space.

**Edges:** A target smaller than every value returns index `0`. A target larger than every value returns `length`. With no duplicate, the exact index and the lower bound can match.
:::

6. Why does the lower bound's `hi` start at `length`? What can `lo <= hi` break in this version?

:::answer
**Answer:** `hi` starts at `length` because the answer can be `4`, the index after the array. `lo <= hi` reads that index and crashes.

`a.length` is `4`. Slot `4` does not exist, and the read crashes. Target `5` is larger than every value, so the first fit is "after the end" and the return is `4`. `hi` starts at `4` so that answer stays inside the window. The condition is `lo < hi`. If both `lo` and `hi` are `4` under `lo <= hi`, `mid` becomes `4` and the code reads `a[4]`. The strict `<` blocks that read.

```java Dsa06Q6.java run
public class Dsa06Q6 {
    static int lower(int[] a, int target) {
        int lo = 0;
        int hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    public static void main(String[] args) {
        // hi begins at length, and that index is not a slot
        int[] a = {1, 2, 2, 4};
        System.out.println(a.length);
        try {
            int ignored = a[a.length];
            System.out.println(ignored);
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("crash");
        }
        System.out.println(lower(a, 5));
    }
}
```

**Expected output**

```output
4
crash
4
```

**Time and space:** Lower bound is `O(log n)` time and `O(1)` space.

**Edges:** An empty array has lower bound `0`, which is also its length. One element smaller than the target returns `1`. Duplicates still keep the first fit.
:::

## Assignment

Write `BoundPractice.java`. On the sorted array `{2, 4, 6, 8, 10}`, write an exact search, with `lo` and `hi`, and with the safer `mid`. Print `search(a, 6)`. The index should be `2`. Print `search(a, 5)`. `5` is not there, so the line should be `-1`.

Then write a lower bound. Start `hi` at `a.length`. The loop is `lo < hi`. If the value at `mid` is smaller than the target, `lo = mid + 1`, otherwise `hi = mid`. Print `lower(a, 5)`. The first value that is not smaller than `5` is `6`, at index `2`. Print `lower(a, 11)`. Every value is smaller, so the fit is after the end. The line should be `5`, which is the length.

Keep the file name and the public class the same. Do not mix the two methods into one. `-1` belongs only to the exact search. A lower bound can also give the length. Write both traces on paper, then the code.

```text
2
-1
2
5
```

## Q&A

:::qa
When is binary search faster than a linear scan, and when is it not?
---
On a sorted array, and on a large `n`, it is faster, because each check removes half. On a million items the checks are around twenty. A linear scan looks at every slot. That is the win.

On a short list the gap disappears, and if the list is not already sorted the bill of the sort is separate. If you search once and the list is a mess, sorting and then searching can cost more than a linear scan. If you search many times, one sort and then many binary searches often wins. Ask this first: is it sorted, and how many queries are there?
:::

:::qa
Why does leaving mid inside the window create an infinite loop?
---
The next `mid` comes from the same `lo` and `hi`. If neither pointer changed, `mid` stays the same. The condition is the same again. The loop never makes `lo <= hi` false. The program sticks.

That is why, on a failure, the exact search uses `lo = mid + 1` or `hi = mid - 1`. `mid` has been checked. In the lower bound, `hi = mid` is safe when `mid` is smaller than the old `hi`. The window still shrinks. The rule is: after every trip, the possible range must be smaller.
:::

:::qa
What is the difference between returning an index and returning a value?
---
An index says where the value is. The value is what you searched for. `7` is at index `3`. The method gives `3`. Giving `7` hands the caller their own thing back, and that number can also look like a broken index.

On a miss there is no value. The index signal is `-1`. On a lower bound we also give an index, not a value. When searching for `3` we do not return the value `4`. We return its place `3`, which is an index. The names meet. The meanings differ. Say the return out loud as you go.
:::

:::qa
When does a lower bound give a better answer than an exact search on duplicates?
---
When you need the start of a run. In `2, 2`, the first `2` is at index `1` on this array `1, 2, 2, 4`. An exact search can also give index `2`, depending on `mid`. Both indexes hold the value `2`. The question "where did it appear first" accepts only one index.

If you only need to ask "is it present somewhere," an exact search is enough. A lower bound is the extra when you need a boundary: the first `>=`, or an insert position. Look at the verb of the question. Find is different. First position is different.
:::

:::qa
Why should the place hi = a.length not be read?
---
That index is outside the array. `a[a.length]` crashes. `hi` is an edge there, not a slot. The loop is `lo < hi` so that `mid` does not reach that edge while the window is emptying. When `lo == hi == length`, you return. You do not read.

In the exact search, `hi` was always an inside index while the window was alive. There `a[hi]` was legal. Do not carry that assumption to the lower bound. The start changed, so the right to read changed too. Do not join the two pieces of code with one copy and paste.
:::

:::qa
If the target is smaller than the smallest value, what does the lower bound give?
---
No value is smaller than the target, because the target is ahead of everything. The first fit is index `0`. The loop never moves `lo` forward, and it pulls `hi` down to `0`. The return is `0`.

This is not `-1`. The place exists: the start of the line. The case after the end is the opposite, when the target is the largest. Then the return is the length. Run both edges on paper once. The middle trace of `2` and `3` does not cover these edges.
:::
