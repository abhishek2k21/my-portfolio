---
title: Sorting
slug: sorting
section: dsa
description: Bubble sort, merge sort, quick sort, and Arrays.sort.
tags: [sorting, bubble, merge]
---

## Introduction

Sorting means putting numbers into one order. Here the order is increasing. Small on the left, large on the right. You know loops and arrays. You also know the base case of recursion. A sort puts all three to work on one job.

This chapter asks three questions. Why does bubble sort leave a sorted tail after swapping neighbors? Why does merge sort cut the list in half, and how does it join two sorted parts? When should you write `Arrays.sort`, and when should you write your own sort?

There are three programs. Bubble turns `4, 1, 3, 2` into `1, 2, 3, 4`, and prints indexes `0`, `1`, and `3`. Those lines are `1`, `2`, and `4`. Merge sorts `5, 1, 4, 2` and prints the first `1` and the last `5`. `Arrays.sort` on `9, 2, 7` prints the first `2` and the last `9`. The middle numbers are not gone. They are not printed. Write the full line on paper and run it.

On a short list all three sorts will feel equally fast. The gap shows on a large `n`. Bubble is nested loops. Merge cuts the list in half again and again. The library is that fast path when you do not need to learn, you need the work finished.

Myntra sorts a row of product prices. Neighbor swaps are bubble sort. Splitting the price list and joining sorted halves is merge sort. A library call is what everyday code would use. The numbers in the programs are the chapter samples, not a live catalogue.

## 1. Bubble sort

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: padosi prices ko swap karke badi price ko row ke end tak pahuncha hai.
en: IRCTC swaps neighbouring prices until the larger price sits at the end of the row. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Neighbour prices
subtitle: Like IRCTC swapping neighbouring prices to build a sorted tail
nodes: 4 | 1 | 3 | 2
captions: price | price | price | price
pill: warn | n squared
step: 1. Two neighbours | Swap when the left price is larger | focus: 0
step: 2. One pass | The largest price arrives at the end | focus: 1
step: 3. Leave the tail | The next pass does not touch the sorted end | focus: 2
step: 4. 2 | In "Neighbour prices", 2 is the last stop, after 3. The note "price" is what you check on this stop: 2 means price at this moment. | focus: 3
:::

The rule of bubble is small. Look at two neighbors. If the left one is larger, swap them. This `if` does not worry about the rest of the list. The loops run this rule again and again.

### 1.1 Swap neighbours

:::steps
title: Swap neighbours
subtitle: Like a worked trace of Swap neighbours
nodes: 4, 1, 3, 2 | j | j = 0 | 4 > 1
captions: start | check | result | edge
pill: ok | trace
step: 1. 4, 1, 3, 2 | In the first pass, walks the pairs whose slots have not yet fallen into the tail. | focus: 0
step: 2. j | The largest number, 4, has reached the last slot. | focus: 1
step: 3. j = 0 | It moved forward one neighbor at a time. | focus: 2
step: 4. 4 > 1 | It did not take one long jump. | focus: 3
:::

The array is `4, 1, 3, 2`. In the first pass, `j` walks the pairs whose slots have not yet fallen into the tail. At `j = 0`, `4 > 1`. Swap. The array is `1, 4, 3, 2`. At `j = 1`, `4 > 3`. Swap. The array is `1, 3, 4, 2`. At `j = 2`, `4 > 2`. Swap. The array is `1, 3, 2, 4`. The largest number, `4`, has reached the last slot. It moved forward one neighbor at a time. It did not take one long jump.

A swap needs `t`. If you replace `a[j]` directly with `a[j + 1]`, the value on the left is erased. `t` holds it for a moment. This is the same three-line swap that the reverse used. Here the pair is neighbors, not the two ends.

```text
t = a[j]
a[j] = a[j + 1]
a[j + 1] = t
```

Why only neighbors? Because the rule is local. This inner `if` does not need to find the smallest item in the whole list. A pair that is out of order fixes itself. After many passes every pair is fine, so the whole list is fine. This is slow. It is also clear. The first time you see a sort, clear wins.

If the left one is smaller or equal, there is no swap. After the first pass, `1` and `3` meet and stay where they are. We do not touch equal numbers. They are the same. Their order does not change the answer, on integers.

The nodes `4 | 1 | 3 | 2` are that price row before the passes. Myntra bubbles a row of product prices the same way: compare neighbors, and walk the larger price to the end. The prices here are the sample, not a shop listing.

### 1.2 The sorted tail

After the first pass the last slot is correct. `4` is there. The second pass does not need to play with that slot. The inner loop runs while `j < a.length - 1 - i`. The `length - 1` is there because we read both `j` and `j + 1`. If `j` reached the last index, `j + 1` would be outside the array. The `- i` is there because `i` passes have already finished and that many large numbers are already sitting in the tail.

At `i = 1` the array is `1, 3, 2, 4`. `j` only goes to `0` and `1`. At `j = 0`, `1 > 3` is false. At `j = 1`, `3 > 2` is true. Swap. The array is `1, 2, 3, 4`. Now the last two slots `3, 4` are the sorted tail. At `i = 2`, `j` is only `0`. `1 > 2` is false. At `i = 3` the inner limit is zero. `j` also starts at zero, so `j < 0` is false. The inner loop does not run at all. The list is already `1, 2, 3, 4`.

The tail becomes sorted because each pass places the next largest number in the last slot of the unsorted part. That slot is the new start of the tail. Earlier passes have already kept their large numbers further right. The order keeps building.

A sort can also finish without `- i`. You would compare the tail again. The answer would stay correct. The work would be more. The bound is an optimization, and it is also a way to show that the tail is finished. This small saving does not turn `O(n^2)` into `O(n)`. Both loops still grow with the input. This is the square from the complexity chapter. On four numbers the work is as small as `16`. On a thousand numbers this bubble feels slow.

```java BubbleSort.java run
public class BubbleSort {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {4, 1, 3, 2};
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                }
            }
        }
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
1
2
4
```

The start was `4, 1, 3, 2`. The end is `1, 2, 3, 4`. The program prints `a[0]`, `a[1]`, and `a[3]`. Those are `1`, `2`, and `4`. The value at index `2` is `3`. That line is not in the output. Write it in your own trace.

## 2. Merge sort

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: price list ko aadha kare, dono hisse sort kare, phir unhe ek sorted row mein jod de.
en: Uber splits a price list in half, sort both parts, and join them into one sorted row. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Split then merge
subtitle: Like Uber splitting a price list in half and joining a sorted row
nodes: 1,5 | 2,4 | 1,2,4,5
captions: left | right | merged
pill: ok | n log n
step: 1. Split in half | Two smaller ranges from the middle | focus: 0
step: 2. Smaller head | The cheaper price of the two sorted parts | focus: 1
step: 3. tmp back | Write the merged line into the real array | focus: 2
:::

Merge sort does not keep pulling neighbors. It breaks the list until one element remains. One element is already sorted. Then it joins two sorted parts.

### 2.1 Split

:::steps
title: Split
subtitle: Like a worked trace of Split
nodes: sort | l | r | l >= r
captions: start | check | result | edge
pill: ok | trace
step: 1. sort | The sort method takes a range, from l to r. | focus: 0
step: 2. l | One index, or an empty range, is not worth breaking. | focus: 1
step: 3. r | The stop from the recursion chapter is right here. | focus: 2
step: 4. l >= r | Without this line you would keep halving and the stack would fall. | focus: 3
:::

The `sort` method takes a range, from `l` to `r`. If `l >= r`, stop. One index, or an empty range, is not worth breaking. That is the base case. The stop from the recursion chapter is right here. Without this line you would keep halving and the stack would fall.

Otherwise `m = (l + r) / 2`. The left is from `l` to `m`. The right is from `m + 1` to `r`. Sort the left first. Then the right. Then merge. That is the order. Without sorted halves, the promise of merge breaks. Merge runs on the belief that both parts are increasing inside.

In this sample the array is `5, 1, 4, 2`. The indexes are `0` through `3`. The middle index `(0 + 3) / 2` is `1`. The left indexes are `0` and `1`, values `5, 1`. The right indexes are `2` and `3`, values `4, 2`. The left then splits into two single slots, and comes back as `1, 5`. The right comes back as `2, 4`. Then the merge of those two makes the full list `1, 2, 4, 5`.

`(l + r) / 2` is written directly in this file. The indexes are small, and the sum fits in an `int`. On very large indexes `l + r` can overflow. The binary-search chapter will show a safer way to take the middle: `l + (r - l) / 2`. The sample here is small, so this line is enough. Bring that safer habit to a large index. A wrong middle spoils the range.

The depth here is not `n`. Each call cuts the range about in half. The pile of frames is near `log n`. `fact` reduced by only one on each call, so the depth was `n`. The recursion stack of merge is smaller than that. This is still recursion. The size of the shrink is different.

Myntra splits a price list this way. The nodes `1,5 | 2,4 | 1,2,4,5` are the two sorted halves and the joined row for this sample. They are not a catalogue dump.

### 2.2 Merge two halves

There are two pointers. `i` walks the left part. `j` walks the right part. `tmp[k]` takes the smaller of those two heads. On a tie the code takes the left one, because the condition is `a[i] <= a[j]`. Then the pointer whose number was taken moves forward.

When one part finishes, the remainder of the other part is copied straight across. That part is already sorted. It does not need to be compared again. Just lift it in order. Then write that range of `tmp` back into `a`. The caller looks at `a`, not at `tmp`. The scratch pad must end up in the real array.

`5` and `1` have already become `1, 5`. `4` and `2` have already become `2, 4`. Now the full merge: `1` from `1` and `2`. Then `2` from `5` and `2`. Then `4` from `5` and `4`. `5` remains on the left. The result is `1, 2, 4, 5`. The program prints `a[0]` and `a[3]`. `1` and `5`. The middle `2` and `4` are correct. They are not printed.

```text
while both halves have items, take the smaller head
copy what is left in the other half
write tmp back into a
```

Why is `tmp` required? Both parts live inside `a`. If you write the smaller number directly into `a`, you can erase a value the other part still needs. Writing the merged line on a separate tray is clear. Then one loop copies it back. The extra space is `O(n)`, because `tmp` keeps one slot per element. An in-place merge is hard. This chapter does not have it. Learn the clear way first.

The shape of the time is different from bubble, and its name is `O(n log n)`. `n log n` is a product of two parts. The first part is `n`: on each level, about every element is copied once. The second part is `log n`: how many times you can cut the list in half until one element remains. `log2(4)` is `2`. `log2(8)` is `3`. `log2(1024)` is `10`.

Count the sample `5, 1, 4, 2` with a finger. On the bottom level there are four single elements, about `4` copies. Above that, two pairs merge into `1, 5` and `2, 4`, about `4` copies again. On the top, one merge writes the whole line `1, 2, 4, 5`, another `4` copies. That is three passes of work near `n`, and the useful split has `2` levels because `n = 4`. On a large `n` the levels stay `log2(n)` and each level stays `n`. The product is `n * log2(n)`. At `n = 1024` that is about `1024 * 10`. Bubble there is near `1024 * 1024`. The gap is large. On four elements `16` and `8` sit close together, so do not trust the clock.

This shape is the same for the best case, the average case, and the worst case. Merge always cuts in half, whether the data is sorted or reversed. The worst case of quick sort is different. The extra space of merge is `O(n)` because of `tmp`, and the recursion stack is `O(log n)` because the depth comes from the halving.

```java MergeSortDemo.java run
public class MergeSortDemo {
    static void merge(int[] a, int l, int m, int r, int[] tmp) {
        int i = l, j = m + 1, k = l;
        while (i <= m && j <= r) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else tmp[k++] = a[j++];
        }
        while (i <= m) tmp[k++] = a[i++];
        while (j <= r) tmp[k++] = a[j++];
        for (int t = l; t <= r; t++) a[t] = tmp[t];
    }
    static void sort(int[] a, int l, int r, int[] tmp) {
        if (l >= r) return;
        int m = (l + r) / 2;
        sort(a, l, m, tmp);
        sort(a, m + 1, r, tmp);
        merge(a, l, m, r, tmp);
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {5, 1, 4, 2};
        sort(a, 0, a.length - 1, new int[a.length]);
        System.out.println(a[0]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
1
5
```

After `5, 1, 4, 2` is sorted, it is `1, 2, 4, 5`. The first line is the first slot. The second line is the last slot. `a[1]` is `2`. `a[2]` is `4`. Neither is in the output.

## 3. The library

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: roz ki price row ke liye library sort call kare, aur bubble ko seekhne ke sample tak rakhe.
en: Google Maps calls a library sort for an everyday price row and keep bubble sort for a learning sample. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Library sort
subtitle: Like Google Maps straightening a price row with Arrays.sort
nodes: 9 | 2 | 7
captions: raw | raw | raw
pill: ok | one call
step: 1. Import | It does not compile without java.util.Arrays | focus: 0
step: 2. One call | Arrays.sort changes that same array | focus: 1
step: 1. Order | First 2, middle 7, last 9 | focus: 0
step: 3. 7 | In "Library sort", 7 is the last stop, after 2. The note "raw" is what you check on this stop: 7 means raw at this moment. | focus: 2
:::

Your own sort is for understanding. Everyday code calls the library. Java has `Arrays.sort`.

### 3.1 Arrays.sort

:::steps
title: Arrays.sort
subtitle: Like a worked trace of Arrays.sort
nodes: Arrays | java.util | System | String
captions: start | check | result | edge
pill: ok | trace
step: 1. Arrays | System and String come from java.lang, so you do not write their import. | focus: 0
step: 2. java.util | That line is the first line of the file. | focus: 1
step: 3. System | Remove it and the class will not compile. | focus: 2
step: 4. String | There is no blank line in this file. | focus: 3
:::

`Arrays` lives in the package `java.util`. `System` and `String` come from `java.lang`, so you do not write their import. `Arrays` needs `import java.util.Arrays;`. That line is the first line of the file. Remove it and the class will not compile. There is no blank line in this file. The class comes immediately after the import. Do not insert a blank line while "cleaning" unless you are formatting on purpose. The program here is as the file has it.

`Arrays.sort(a)` changes that same array. It does not return a new array. After `{9, 2, 7}` the order is `2, 7, 9`. `a[0]` is `2`. `a[2]` is `9`. The middle `7` is not printed. The print comes right after the method call. If you print before the sort, the old order shows.

Which algorithm is inside is a detail of the JDK version. On an `int` array this is a fast library sort. On an object array Java uses a different path. Remembering the name is not the target of this chapter. The target is this: one call, the whole array, increasing order. You do not write nested loops. You do not build `tmp`. The library handles that.

The nodes `9 | 2 | 7` are the raw row before that call. Myntra hands an everyday price row to a library sort and get `2, 7, 9` back in the same array. That is the call, not a claim about Myntra's Java stack.

```java BuiltInSort.java run
import java.util.Arrays;
public class BuiltInSort {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {9, 2, 7};
        Arrays.sort(a);
        System.out.println(a[0]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
2
9
```

After `9, 2, 7` is sorted, it is `2, 7, 9`. The first line is the smallest. The second line is the largest. The value at index `1` is `7`. Keep it in the trace.

### 3.2 When to write your own

If service code wants to sort an `int` array, write `Arrays.sort`. Do not stick bubble in there. You have already seen that bubble is `O(n^2)`. The library is better than that shape, and it is more tested on edge cases than your hand. In an interview too, until someone says "do not use the library," `Arrays.sort` is the adult answer.

Write your own sort when you are learning, or when the interviewer asks for a bubble or merge trace. Then the library would hide the work. Also write your own sort when the data is not an array of `int`. A linked structure, or an order you cannot hand straight to `sort`. A comparator will come later. For now this is enough: a plain `int` array, production, the library.

Do not call bubble "wrong." Call it "the sort for learning." Call merge "the fast sort for understanding." Call `Arrays.sort` "the sort for the job." The three have different aims. Do not pile all three onto one question in one file.

> Remember: bubble swaps neighbors and leaves the tail. Merge joins two sorted parts, so it needs `tmp`. On a working `int` array, write `Arrays.sort`.

Close the trace of four numbers only when the hidden middle slots are also correct. The short output lines should not show you half a sort.

## 4. Quick sort

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: delivery time ki list ko ek pivot ke around chhote aur bade hisson mein baant hai.
en: Zomato splits a list of delivery times around one pivot into a smaller side and a larger side. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Pivot then two sides
subtitle: Like Zomato splitting delivery times around one pivot
nodes: 5,1,4,2,8 | Pivot 8 | 1,2,4,5,8
captions: mixed | last element | sorted
pill: ok | average n log n
step: 1. Mixed row | 5, 1, 4, 2, 8 is not in order yet | focus: 0
step: 2. Pivot | The last element 8 moves to its final place | focus: 1
step: 3. Sorted | First is 1, middle is 4, last is 8 | focus: 2
:::

Quick sort moves one element to its final place and splits the rest into two parts. Values that are smaller than or equal to the pivot go to the left. Values that are larger stay on the right. The same work then runs on both parts. Bubble keeps looking at neighbours. Quick sort settles one pivot on each round.

### 4.1 Partition

:::steps
title: Partition
subtitle: Like a worked trace of Partition
nodes: 5, 1, 4, 2, 8 | 8 | i | j
captions: start | check | result | edge
pill: ok | trace
step: 1. 5, 1, 4, 2, 8 | The pivot in this file is the last element of the range. | focus: 0
step: 2. 8 | The pivot of the first call is 8. | focus: 1
step: 3. i | also walks from the left, up to the slot before the pivot. | focus: 2
step: 4. j | When is smaller than or equal to the pivot, swap it with the slot at and move forward. | focus: 3
:::

The pivot in this file is the last element of the range. The sample is `5, 1, 4, 2, 8`. The pivot of the first call is `8`. `i` walks from the left. `j` also walks from the left, up to the slot before the pivot. When `a[j]` is smaller than or equal to the pivot, swap it with the slot at `i` and move `i` forward. At the end, swap the pivot into `i`. Everything on the left of the pivot is now smaller or equal, and everything on the right is larger. `8` was already the largest, so it settles at the end. Then the left part `5, 1, 4, 2` is sorted.

The program does not print the whole sorted array. It prints `a[0]`, `a[2]`, and `a[4]`. The sorted line is `1, 2, 4, 5, 8`, so the three lines are `1`, `4`, and `8`. Keep the hidden `2` and `5` in the trace. If those are wrong, the sort is incomplete even when the printed slots look right.

Equal values go to the left, because the condition is `<=`. The old order of two equal keys can flip. Do not call this sort stable. Stable means equal keys keep their old order. Say that difference in an interview. `Arrays.sort` on objects has a separate promise. This hand-written quick sort does not make that promise.

### 4.2 Average and the worst case

:::steps
title: Average and the worst case
subtitle: Like a worked trace of Average and the worst case
nodes: n | log n | O(n log n) | 1, 2, 3, 4
captions: start | check | result | edge
pill: ok | trace
step: 1. n | The average case is when the pivot cuts the list near the middle. | focus: 0
step: 2. log n | Each level does about comparisons, because every element meets a pivot once. | focus: 1
step: 3. O(n log n) | The levels are near log n, because the part keeps getting cut in half. | focus: 2
step: 4. 1, 2, 3, 4 | That is the number the sorting card is asking for from quick sort. | focus: 3
:::

The average case is when the pivot cuts the list near the middle. Each level does about `n` comparisons, because every element meets a pivot once. The levels are near `log n`, because the part keeps getting cut in half. The time is `O(n log n)`. That is the number the sorting card is asking for from quick sort. The promise is not for every input. It is the promise of a good pivot.

The worst case is when the pivot is always the smallest or the largest value left. On the already sorted `1, 2, 3, 4`, the last element `4` is the pivot. The other three numbers are smaller, so three elements go left and the right side is empty. The next call on `1, 2, 3` does the same thing. The comparisons are `3 + 2 + 1`, which is `6`. The formula is `n * (n - 1) / 2`. That is `O(n^2)`, the same shape as bubble. On the mixed `3, 1, 4, 2` the program counts `4` comparisons. On a short list the gap is small. On a thousand sorted numbers, last-pivot quick sort feels as slow as bubble.

The extra space is the recursion stack. With a good pivot the depth is `O(log n)`. In the worst case the depth is `O(n)`, because each call removes only one element. There is no `tmp` array. By that account quick sort asks for less extra memory than merge sort, until the stack hits the worst case. A random pivot, or shuffling the array first, makes the worst case rare on everyday input. This file does not shuffle, so you can see the worst-case count yourself.

```java QuickSortDemo.java run
public class QuickSortDemo {
    static int compares;
    static void sort(int[] a, int l, int r) {
        if (l >= r) return;
        int pivot = a[r];
        int i = l;
        for (int j = l; j < r; j++) {
            compares++;
            if (a[j] <= pivot) {
                int t = a[i];
                a[i] = a[j];
                a[j] = t;
                i++;
            }
        }
        int t = a[i];
        a[i] = a[r];
        a[r] = t;
        sort(a, l, i - 1);
        sort(a, i + 1, r);
    }
    static int run(int[] src) {
        compares = 0;
        int[] a = src.clone();
        sort(a, 0, a.length - 1);
        return compares;
    }
    public static void main(String[] args) {
        // last element is the pivot; count compares on two shapes
        int[] mixed = {5, 1, 4, 2, 8};
        sort(mixed, 0, mixed.length - 1);
        System.out.println(mixed[0] + " " + mixed[2] + " " + mixed[4]);
        System.out.println(run(new int[]{1, 2, 3, 4}));
        System.out.println(run(new int[]{3, 1, 4, 2}));
    }
}
```

**Expected output**

```output
1 4 8
6
4
```

The first line is three slots of the sorted sample. The second line is `6` comparisons on sorted input, the worst shape. The third line is `4` comparisons on mixed input. `run` works on a copy, so the first array's count does not leak into the third line. `compares` is static. `run` sets it to zero before each call. Without that zero, the second count would sit on top of the first.

> Keep this: the average is `O(n log n)` when the pivot cuts in half. The worst is `O(n^2)` when the pivot settles at the edge every time, as with sorted input and a last pivot. The space is the stack depth, average `O(log n)`, worst `O(n)`.

## Complexity

Bubble moves the largest number to the end on each pass. There are two loops, time `O(n^2)`, space `O(1)`. On an already sorted input this code still does the full `n^2` comparisons, because an early stop is not in this file. An early stop can make the best case `O(n)`. The worst case is still `O(n^2)`.

Merge sort always cuts in half. On `5, 1, 4, 2` the first level copies four elements and the second level copies four again. `log2(4)` is `2`. Each level does `n` work and there are `log n` levels, so the time is `O(n log n)`. That holds for the best, the average, and the worst, because the split does not depend on the data. The `tmp` space is `O(n)` and the stack is `O(log n)`.

Quick sort is average `O(n log n)` when the pivot cuts in half. The worst is `O(n^2)` when the pivot stays at the edge, as with sorted `1, 2, 3, 4` and a last pivot, `6` comparisons. The stack is average `O(log n)` and worst `O(n)`. `Arrays.sort` is the library. Write that for an everyday `int` array.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Bubble sort | `O(n^2)` | `O(1)` | Two loops. The tail gets smaller but the shape stays `n^2`. |
| Merge sort | `O(n log n)` | `O(n)` | Each level copies `n`, across `log n` levels. The best case is the same. |
| Quick sort average | `O(n log n)` | `O(log n)` | A good pivot cuts in half. The space is the stack, not a `tmp`. |
| Quick sort worst | `O(n^2)` | `O(n)` | A last pivot and sorted input. Each call removes only one element. |
| Arrays.sort on ints | `library` | `library` | Do not paste in your bubble. A sort of objects has a separate stable promise. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Sort Colors](https://leetcode.com/problems/sort-colors/). Three pointers are `O(n)` time and `O(1)` space. Only `0, 1, 2`.

:::answer
**Answer:** `0, 0, 1, 1, 2, 2`.

`lo` keeps the next slot for a `0`, `hi` keeps the next slot for a `2`, and `mid` walks the middle. A `2` swaps with `hi`, and `mid` stays because the new value is still unread. A `0` swaps with `lo` and both move forward. A `1` only moves `mid`. One walk, three pointers. The promise is only `0, 1, 2`.

```java Dsa05I1.java run
public class Dsa05I1 {
    public static void main(String[] args) {
        // lo holds the next 0, hi holds the next 2, mid walks
        int[] a = {2, 0, 2, 1, 1, 0};
        int lo = 0;
        int mid = 0;
        int hi = a.length - 1;
        while (mid <= hi) {
            if (a[mid] == 0) {
                int t = a[lo];
                a[lo] = a[mid];
                a[mid] = t;
                lo++;
                mid++;
            } else if (a[mid] == 1) {
                mid++;
            } else {
                int t = a[hi];
                a[hi] = a[mid];
                a[mid] = t;
                hi--;
            }
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
0
0
1
1
2
2
```

**Time and space:** One walk is `O(n)` time and `O(1)` space.

**Edges:** An empty array never enters the loop. One value stays itself. A `1` already between the `0`s and `2`s only moves `mid` forward.
:::

2. [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/). A merge from the back is `O(m + n)` time and `O(1)` extra. Writing from the front erases a value.

:::answer
**Answer:** `1, 2, 2, 3, 5, 6`.

`nums1` has empty slots at the back. `i` sits on `3`, `j` sits on `6`, and the write index is `5`. Write `6`, then `5`, then `3`, then the left `2` on a tie, then the other `2`, then `1`. Writing from the front would overwrite a live value in `nums1` with a zero. Writing from the back keeps the extra space at `O(1)`.

```java Dsa05I2.java run
public class Dsa05I2 {
    public static void main(String[] args) {
        // fill from the back so a live value is not overwritten
        int[] a = {1, 2, 3, 0, 0, 0};
        int[] b = {2, 5, 6};
        int i = 2;
        int j = 2;
        int k = 5;
        while (j >= 0) {
            if (i >= 0 && a[i] > b[j]) a[k--] = a[i--];
            else a[k--] = b[j--];
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
2
2
3
5
6
```

**Time and space:** The merge is `O(m + n)` time and `O(1)` extra space.

**Edges:** An empty side is copied straight through. Two empty sides write nothing. Equal values take the left one first.
:::

3. [Kth Largest Element](https://leetcode.com/problems/kth-largest-element-in-an-array/). A full sort is `O(n log n)`. Quick-select is average `O(n)` and worst `O(n^2)`.

:::answer
**Answer:** The second largest is `5`.

After the sort the row is `1, 2, 3, 4, 5, 6`. `n - k` is `4`, and that slot is `5`. A full sort is `O(n log n)`. Quick-select is average `O(n)` and worst `O(n^2)` when the pivot keeps landing on an end. On a short sample the sort is direct. On a large `n`, think about select when the full order is not required.

```java Dsa05I3.java run
public class Dsa05I3 {
    public static void main(String[] args) {
        // full sort, then the slot n-k
        int[] a = {3, 2, 1, 5, 6, 4};
        int k = 2;
        java.util.Arrays.sort(a);
        System.out.println(a[a.length - k]);
    }
}
```

**Expected output**

```output
5
```

**Time and space:** This demo is `O(n log n)` time with the library sort and `O(1)` extra space. Quick-select is average `O(n)` time.

**Edges:** `k = 1` is the largest element. `k = n` is the smallest. One element is the answer. Duplicates are not extra ranks unless the question asks for distinct values.
:::

4. [Largest Number](https://leetcode.com/problems/largest-number/). Sort with a custom order. Many copies of `0` should print as one `0`.

:::answer
**Answer:** `"210"`.

Sorting `10` and `2` as numbers would put `2` then `10`, or the other way into `"102"`. Compare the joins: `"210"` is larger than `"102"`, so `2` comes first. Many zeros should print as one `"0"`, not `"00"`, or the leading zeros change the number.

```java Dsa05I4.java run
public class Dsa05I4 {
    public static void main(String[] args) {
        // compare the two joins, not the numbers alone
        String[] parts = {"10", "2"};
        java.util.Arrays.sort(parts, (p, q) -> (q + p).compareTo(p + q));
        StringBuilder out = new StringBuilder();
        for (String p : parts) out.append(p);
        System.out.println(out);
    }
}
```

**Expected output**

```output
210
```

**Time and space:** The sort is `O(n log n)` comparisons, and each comparison costs the string lengths. Space follows the sort.

**Edges:** One number is its own string. An all-zero input prints a single `0`. Do not leave `[0, 0]` as `00`.
:::

5. [Meeting Rooms](https://leetcode.com/problems/meeting-rooms/). A sort by start time is `O(n log n)`, then one walk. Overlap is against the previous end.

:::answer
**Answer:** `false`. Two meetings overlap.

After a sort by start, `[0, 30]` is still first. The next meeting starts at `5`, and `5 < 30`, so the previous end is still open. One overlap is enough. The sort is `O(n log n)`, then one walk. Overlap is tested against the previous end, not against some far meeting.

```java Dsa05I5.java run
public class Dsa05I5 {
    public static void main(String[] args) {
        // after sorting by start, compare each start with the previous end
        int[][] rooms = {{0, 30}, {5, 10}, {15, 20}};
        java.util.Arrays.sort(rooms, (p, q) -> Integer.compare(p[0], q[0]));
        boolean ok = true;
        for (int i = 1; i < rooms.length; i++) {
            if (rooms[i][0] < rooms[i - 1][1]) ok = false;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
false
```

**Time and space:** The sort is `O(n log n)` time, the walk is `O(n)` time, and extra space is `O(1)` or `O(n)` depending on the sort.

**Edges:** One meeting is always `true`. An empty list is `true`. Touching ends, where `end == next start`, are not an overlap under this rule. Unsorted input needs the sort first.
:::

6. [Sort List](https://leetcode.com/problems/sort-list/). Merge sort on a linked list is `O(n log n)`. There is no random index.

:::answer
**Answer:** `1, 2, 3, 4`.

The list is `4 → 2 → 1 → 3`. There is no random index, so split with a slow pointer and a fast pointer. Left is `4 → 2` and right is `1 → 3`. Sort both and merge by taking the smaller head. The end is `1 → 2 → 3 → 4`. An array merge cannot be written here by jumping to an index.

```java Dsa05I6.java run
public class Dsa05I6 {
    static class Node {
        int v;
        Node next;
        Node(int v, Node next) {
            this.v = v;
            this.next = next;
        }
    }
    static Node merge(Node a, Node b) {
        Node dummy = new Node(0, null);
        Node t = dummy;
        while (a != null && b != null) {
            if (a.v <= b.v) {
                t.next = a;
                a = a.next;
            } else {
                t.next = b;
                b = b.next;
            }
            t = t.next;
        }
        t.next = a != null ? a : b;
        return dummy.next;
    }
    static Node sort(Node head) {
        if (head == null || head.next == null) return head;
        Node slow = head;
        Node fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        Node right = slow.next;
        slow.next = null;
        return merge(sort(head), sort(right));
    }
    public static void main(String[] args) {
        // split by walking, there is no random index
        Node head = sort(new Node(4, new Node(2, new Node(1, new Node(3, null)))));
        while (head != null) {
            System.out.println(head.v);
            head = head.next;
        }
    }
}
```

**Expected output**

```output
1
2
3
4
```

**Time and space:** Merge sort is `O(n log n)` time and `O(log n)` stack space. Relinking nodes can stay at `O(1)` extra space besides the stack.

**Edges:** An empty list and one node are the base. Two nodes become one each after a split. Duplicates stay with the left side under `<=`.
:::

7. [Relative Sort Array](https://leetcode.com/problems/relative-sort-array/). A count sort when the range is small. Otherwise the library sort.

:::answer
**Answer:** `3, 2, 2, 1`.

`arr2` asks for `3` and then `2`. The counts are one `1`, two `2`s, and one `3`. Emit `3`, then both `2`s. The leftover `1` was not in the order list, so it goes at the end from small to large. A small range makes a count array direct. A wide range should use the library sort and a custom rank.

```java Dsa05I7.java run
public class Dsa05I7 {
    public static void main(String[] args) {
        // count the small range, then emit in the given order
        int[] a = {2, 1, 2, 3};
        int[] order = {3, 2};
        int[] count = new int[4];
        for (int x : a) count[x]++;
        java.util.List<Integer> out = new java.util.ArrayList<>();
        for (int x : order) {
            while (count[x] > 0) {
                out.add(x);
                count[x]--;
            }
        }
        for (int v = 0; v < count.length; v++) {
            while (count[v] > 0) {
                out.add(v);
                count[v]--;
            }
        }
        for (int x : out) System.out.println(x);
    }
}
```

**Expected output**

```output
3
2
2
1
```

**Time and space:** The count is `O(n + k)` time and `O(k)` space, where `k` is the value range.

**Edges:** An empty `arr1` writes an empty output. Values missing from `arr2` go to a sorted tail. Duplicates are emitted once per count.
:::
## Summary

- **1. Bubble sort.** This `if` does not worry about the rest of the list.
- **2. Merge sort.** Merge sort does not keep pulling neighbors.
- **3. The library.**
- **4. Quick sort.** Quick sort moves one element to its final place and splits the rest into two parts.
- bubble swaps neighbors and leaves the tail. Merge joins two sorted parts, so it needs `tmp`. On a working `int` array, write `Arrays.sort`.
- the average is `O(n log n)` when the pivot cuts in half. The worst is `O(n^2)` when the pivot settles at the edge every time, as with sorted input and a last pivot. The space is the stack depth, average `O(log n)`, worst `O(n)`.
## Practice Questions

1. What is the array after the first pass of `4, 1, 3, 2`? Why does `4` reach the last slot?

:::answer
**Answer:** After the first pass the line is `1, 3, 2, 4`. `4` reaches the last slot by neighbour swaps.

At `j = 0`, `4 > 1`, swap, and the line is `1, 4, 3, 2`. At `j = 1`, `4 > 3`, swap, and the line is `1, 3, 4, 2`. At `j = 2`, `4 > 2`, swap, and the line is `1, 3, 2, 4`. `4` does not jump the whole row. It trades with the neighbour on its right, and after three trades it sits at the end.

```java Dsa05Q1.java run
public class Dsa05Q1 {
    public static void main(String[] args) {
        // one neighbour pass pushes 4 to the end
        int[] a = {4, 1, 3, 2};
        for (int j = 0; j < a.length - 1; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
3
2
4
```

**Time and space:** One pass is `O(n)` time and `O(1)` space. A full bubble sort is `O(n^2)` time.

**Edges:** An already sorted line does no swap on the first pass. One element has no inner pair. Duplicates do not trade under `>`.
:::

2. Why does the inner loop go to `a.length - 1 - i`? If you remove `- i`, does the sort become wrong, or only slow?

:::answer
**Answer:** Removing `- i` does not make the sort wrong. It only makes it slower. The bounded run does `6` checks and the unbounded run does `12`. Both end at `1 ... 4`.

`length - 1` exists because the body reads `j` and `j + 1`. If `j` reached the last index, `j + 1` would be outside. `- i` exists because after `i` passes that many large values already sit in the tail. Comparing them again leaves `>` false, so the order stays, and the check count grows. `6` versus `12` is that growth. The shape is still a square.

```java Dsa05Q2.java run
public class Dsa05Q2 {
    static int checks(int[] a, boolean skipTail) {
        int seen = 0;
        for (int i = 0; i < a.length; i++) {
            int limit = skipTail ? a.length - 1 - i : a.length - 1;
            for (int j = 0; j < limit; j++) {
                seen++;
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                }
            }
        }
        return seen;
    }
    public static void main(String[] args) {
        // both finish sorted; the tail bound only cuts checks
        int[] withBound = {4, 1, 3, 2};
        int[] noBound = {4, 1, 3, 2};
        System.out.println(checks(withBound, true));
        System.out.println(checks(noBound, false));
        System.out.println(withBound[0]);
        System.out.println(withBound[3]);
        System.out.println(noBound[0]);
        System.out.println(noBound[3]);
    }
}
```

**Expected output**

```output
6
12
1
4
1
4
```

**Time and space:** Both versions are `O(n^2)` time and `O(1)` space.

**Edges:** One element gives both limits `0`, so there is no check. A sorted input still pays the checks and does no swaps. Duplicates do not ask for a swap.
:::

3. Why does merge return when `l >= r`? What is left to sort in one element?

:::answer
**Answer:** Merge returns when `l >= r` because one index, or an empty range, is not worth a split. One element has nothing left to sort.

`l = 2, r = 2` is a single slot. It is already in order. Keep halving and the range does not shrink, so the stack falls over. `l = 0, r = 3` is four slots. Split at the middle index `1`, left `0..1` and right `2..3`. That return is the stop that holds recursion at one element.

```java Dsa05Q3.java run
public class Dsa05Q3 {
    static String decide(int l, int r) {
        if (l >= r) return "stop";
        return "split";
    }
    public static void main(String[] args) {
        // one index has nothing left to split
        System.out.println(decide(2, 2));
        System.out.println(decide(0, 3));
    }
}
```

**Expected output**

```output
stop
split
```

**Time and space:** The base check is `O(1)` time and `O(1)` space. A full merge sort is `O(n log n)` time and `O(n)` extra space.

**Edges:** An empty range `l > r` stops here too. One element is treated as sorted. Two elements become two base calls after one split.
:::

4. What full line do you get if you merge `1, 5` and `2, 4`? Why is `a[1]` missing from the output?

:::answer
**Answer:** The full line is `1, 2, 4, 5`. `a[1]` is `2`. The chapter print shows only the first and last slots, so `2` is missing from those two lines.

Heads: `1` beats `2`. Then `2` beats `5`. Then `4` beats `5`. `5` is left in the left half. The line is `1, 2, 4, 5`. The value at index `1` is `2`, and it is inside the line. The lesson prints `a[0]` and `a[3]`, which are `1` and `5`. The middle stays hidden. It is not deleted.

```java Dsa05Q4.java run
public class Dsa05Q4 {
    public static void main(String[] args) {
        // smaller head each time: 1, then 2, then 4, then 5
        int[] left = {1, 5};
        int[] right = {2, 4};
        int[] tmp = new int[4];
        int i = 0;
        int j = 0;
        int k = 0;
        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) tmp[k++] = left[i++];
            else tmp[k++] = right[j++];
        }
        while (i < left.length) tmp[k++] = left[i++];
        while (j < right.length) tmp[k++] = right[j++];
        for (int x : tmp) System.out.println(x);
    }
}
```

**Expected output**

```output
1
2
4
5
```

**Time and space:** Joining two sorted halves is `O(n)` time and `O(n)` extra space because of `tmp`.

**Edges:** An empty half is copied straight through. Equal heads take the left one first, which keeps duplicate order stable. One element is just that element.
:::

5. Why is it dangerous to drop `tmp` and write straight into `a`?

:::answer
**Answer:** `2` is erased, and the left half still needs it.

The row is `2, 4 | 1, 3`. The first smaller head is `1` from the right. Write it straight into index `0` and the `2` that sat there disappears. The left half still had to emit `2` later. Index `1` still holds `4`, and `2` is nowhere. `tmp` writes the merged line on a separate tray, then copies the whole range back into `a`. Writing straight into `a` can erase a value the other half still has to read.

```java Dsa05Q5.java run
public class Dsa05Q5 {
    public static void main(String[] args) {
        // writing the right head into index 0 erases 2
        int[] a = {2, 4, 1, 3};
        int stillNeeded = a[0];
        int incoming = a[2];
        a[0] = incoming;
        System.out.println(stillNeeded);
        System.out.println(a[0]);
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
2
1
4
```

**Time and space:** A safe merge is `O(n)` time and `O(n)` extra space.

**Edges:** One element never writes a merge. If both halves have one value and the right one is smaller, the first write can erase the left number.
:::

6. Why do you not write bubble in everyday backend code, and why is the `import` required for `Arrays`?

:::answer
**Answer:** Everyday backend code skips bubble sort because it is `O(n^2)`. The `import` is required because `Arrays` lives in `java.util`.

`{9, 2, 7}` becomes `2, 7, 9` after the library sort. `System` and `String` come from `java.lang`, so they need no import. Writing `Arrays.sort` needs `import java.util.Arrays;` at the top, or the file does not compile. This demo spells `java.util.Arrays`, so there is no separate import line. On a thousand numbers, neighbour swaps stall. The library sort for ints does that job much faster.

```java Dsa05Q6.java run
public class Dsa05Q6 {
    public static void main(String[] args) {
        // library sort, name qualified so this file has no import line
        int[] a = {9, 2, 7};
        java.util.Arrays.sort(a);
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
2
7
9
```

**Time and space:** The library sort for ints is `O(n log n)` time. Its extra space stays inside the library, unlike the visible `O(1)` swap of bubble sort.

**Edges:** An empty array is a no-op. One element stays itself. Duplicates remain in order. An already sorted input is safe.
:::

## Assignment

Write `SortPractice.java`. Run bubble sort on the array `{3, 1, 2}`, with a neighbor swap, and with the inner bound that protects the tail. Print the three slots on three lines. The order should be `1`, then `2`, then `3`.

After that, build a separate array `{8, 8, 1}`. Run `Arrays.sort` on it. Print the first slot and the last slot. The lines should be `1` and `8`. The two `8` values may keep their order relative to each other. You do not need to separate them. Do not forget the import.

Keep the file name and the public class the same. Do not write merge in this assignment. Bubble once by hand, the library once by a call. Write the gap between them in one comment line: which one is for learning, and which one is for the job.

```text
1
2
3
1
8
```

## Q&A

:::qa
Why is bubble sort called O(n^2) when the tail gets smaller on every pass?
---
The saving from the tail drops the constant and the smaller terms. The comparisons are still about `n + (n - 1) + ... + 1`. The large term of that sum is `n^2`. The complexity chapter said the same thing: the term that grows fastest becomes the name.

On four elements this looks small. On a thousand elements the comparisons reach around a hundred thousand. Leaving the tail is part of understanding. It does not turn the square into a line. That is why bubble is not the first choice on large data.
:::

:::qa
How does merge sort connect to the recursion chapter?
---
`sort` calls itself on two smaller ranges. The base case is `l >= r`, where there is nothing left to break. Each call trusts that the smaller range will come back sorted. Then it merges the two ranges and builds its own answer. This is the same "smaller question, then combine."

The difference is the shrink. Factorial reduces by one. Merge cuts in half. The depth of the stack therefore stays near `log n`, not `n` frames. The base case is still required here. Remove it and the range never stops.
:::

:::qa
Why can bubble and merge look different on equal elements?
---
Bubble swaps on `>`, not on `>=`. Equal neighbors stay where they are. Merge takes the left one first on `<=`. Both lean toward stable behaviour in this short code. The mutual order of two equal numbers does not change the value of the result.

If you sort objects and you need to keep their original order, the name stable will arrive later. For now, on `int`, `8` and `8` are the same. There is no need to worry about the two `8` values in the assignment. The first is `1`, and the last is `8`.
:::

:::qa
Why does Arrays.sort not give a new array?
---
This method works like `void` on your array. It changes the values inside. The variable `a` keeps pointing at the same object. You do not receive a new reference. So do not write `a = Arrays.sort(a)`. That will not compile, because no array is being returned for the assignment.

If you also need the old order, build a copy first, then sort the copy. You are asking for that extra `O(n)` space. The library itself does not save the old line. That is what in place means on this call.
:::

:::qa
How should a bubble trace be shown in an interview?
---
Write the whole array after every swap, not only the final order. From `4, 1, 3, 2` to `1, 4, 3, 2`, then `1, 3, 4, 2`, then `1, 3, 2, 4`. Then the second pass is `1, 2, 3, 4`. Circle the tail separately, so it is visible why the inner loop got smaller.

The three output lines are `1`, `2`, and `4`. Say that index `2` holds `3`, and it was not printed. The person who treats the printed numbers as the whole array loses `3`. A trace is of the full line.
:::

:::qa
Does merge have to build a new tmp on every level?
---
In this program one `tmp` is passed from `main`, with length equal to the whole array. Each merge uses the part of that same tray that matches its range. Each call does not build its own new array. That keeps the space at `O(n)`.

If every call does `new int[r - l + 1]`, the answer can still be correct. The allocation will be more. The design of this file is one scratch pad. Do not forget to copy it back into `a`. The caller does not read `tmp`.
:::
