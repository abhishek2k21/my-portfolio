---
title: Two Pointers
slug: two-pointers
section: dsa
description: Pair sum from both ends of a sorted list, and a palindrome check.
tags: [two-pointers, pair, palindrome]
---

## Introduction

Two numbers sit on one line, and that line is sorted: the smaller one on the left, the larger one on the right. The direct way to find a pair is to add every number to every other number. That work is correct, but it touches the same region again and again. Two pointers turn the work into one walk. One pointer stands at the left end. The other pointer stands at the right end. Both move toward the middle, and each step leaves one index behind.

This chapter asks three questions. On a sorted array, how does a pair sum get checked from both ends, and which pointer moves? On a palindrome, how do those same two ends land on characters? When does the sum rule break, once the data is no longer sorted?

A pointer here is an index. It is a place in the array, and it is separate from the memory address that a pointer stores in C. That address is outside this chapter. `i` shows one place in the array. `j` shows another place. The name is pointer because both show a place, and both move only one step at a time. You already know `int` variables. The new part is the decision of which variable grows and which variable shrinks.

The examples stay small so you can trace them with a finger. The array is `1, 2, 4, 7`. Inside it, `2 + 4` makes the target `6`, so a pair exists. No two different numbers make `10`. The string `level` is the same forward and backward, so it is a palindrome. The string `java` breaks on the first character. The programs print these four lines. Walk the table by hand first, then match it with the output.

## 1. Both ends

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: sorted price list ke do ends se ek chhoti aur ek badi price jod kar pair dhoondh hai.
en: Swiggy adds a small price and a large price from the two ends of a sorted price list. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Sorted price pair
subtitle: Like Swiggy prices at both ends of a sorted list
nodes: Left 1 | Right 7 | Right 4 | Pair 2+4
captions: i = 0 | sum 8 | sum 5 | sum 6
pill: ok | target 6
step: 1. First pair | 1 and 7 sum to 8, so the right end moves from 7 to 4 | focus: 0
step: 2. Left moves | 1 and 4 sum to 5, so the left end moves from 1 to 2 | focus: 1
step: 3. Pair found | 2 and 4 sum to 6, and the walk stops there | focus: 2
step: 4. Pair 2+4 | In "Sorted price pair", Pair 2+4 is the last stop, after Right 4. The note "sum 6" is what you check on this stop: Pair 2+4 means sum 6 at this moment. | focus: 3
:::

In a pair sum both pointers start at the two ends of the array. The middle indexes stay hidden until one end walks toward them.

### 1.1 Sorted array

:::steps
title: Sorted array
subtitle: Like a worked trace of Sorted array
nodes: 1, 2, 4, 7 | 1 | 2 | 4
captions: start | check | result | edge
pill: ok | trace
step: 1. 1, 2, 4, 7 | Sorted means the next number is larger than the previous one, or at least equal to it. | focus: 0
step: 2. 1 | Because of that order you can decide without opening every pair. | focus: 1
step: 3. 2 | The index under the left pointer is the smallest number in the part that is still left. | focus: 2
step: 4. 4 | The index under the right pointer is the largest number in that same part. | focus: 3
:::

Sorted means the next number is larger than the previous one, or at least equal to it. `1, 2, 4, 7` stands in that order. Because of that order you can decide without opening every pair. The index under the left pointer is the smallest number in the part that is still left. The index under the right pointer is the largest number in that same part. Only a sorted array gives you those two facts. In an unsorted array the end is only the last slot. It is the largest number only when the order says so.

Picture a scale. The left pan is the current small number. The right pan is the current large number. Compare their sum with the target. When the sum is exactly the target, the pair is found. When the sum is less than the target, making the left pan even smaller does no good, because it is already the smallest and the right pan is already the largest. A small sum grows only when the left pointer moves right. On a sorted line the new left number is larger than the old one, so the sum goes up.

When the sum is greater than the target, the right pan has to get smaller. The right pointer moves left. The new right number is smaller than the old one, so the sum goes down. Both pointers come toward the middle. No pointer turns back. Once a left index is left behind, that number does not enter a later pair. Once a right index is left behind, it does not enter one either. That is the one walk.

On four numbers, nested loops see these pairs: `1` with `2`, `4`, and `7`, then `2` with `4` and `7`, then `4` with `7`. Two pointers drop one index at each step, and they do not scan that index again from the start. On a short list the difference looks small. On a long sorted list this habit is the part that saves work, because every index travels in one direction. Sorting itself is separate work. The array in this file is already sorted, so the method does not sort inside itself.

### 1.2 Which side moves

`hasPair` starts by placing `i` at `0` and `j` at `a.length - 1`. There are four slots, so `j` starts at `3`. The loop condition is `i < j`. Stop when both land on the same slot. Adding one slot to itself is not a pair. `7 + 7` is `14` only when the array holds two separate `7` values. This array holds `7` once. If the condition were `i <= j`, a pointer could meet itself and return a false `true`. `i < j` blocks that false result.

The walk for target `6` is straight. First `1 + 7 = 8`. `8` is larger than the target, so the right pointer leaves `7` and arrives at `4`. Then `1 + 4 = 5`. `5` is smaller than the target, so the left pointer leaves `1` and arrives at `2`. Then `2 + 4 = 6`. The sum equals the target, and the method returns `true`. The remaining slots are not examined. `main` prints this call first.

Leaving `1` behind is safe because the largest partner of `1` was `7`, and that sum had already become `8`. After that, `7` is gone. The partners that remain with `1` are smaller than `7`, so their sums are smaller than `8` as well. If the target `6` is met by one of them, the way `1 + 4` missed and `2 + 4` hit, that pair shows up only after the left pointer moves. After a large number leaves from the right, the left pointer gets its chance.

Target `10` is a fresh call. `i` and `j` are local variables of the method, so the pointers from the first call do not survive into the second call. Once again `i` is at zero and `j` is at the last index. `1 + 7 = 8`, which is smaller than `10`. Even the largest partner of `1` fell short, so `1` can never make `10`. The left pointer moves. `2 + 7 = 9`, still short. `2` leaves as well. `4 + 7 = 11`, which is too large, so `7` is too big for this `4`. The right pointer moves left and meets `i`. The loop stops. The method returns `false`.

`4 + 2` and `1 + 4` are not checked separately in this call, and they do not need to be. `2` was already left behind because `2 + 7` was only `9`. At that moment `7` was the largest partner still available. A smaller partner does not carry the sum up to `10`. That is the gain from sorted order: a pair that falls short retires its left number completely.

```java PairSum.java run
public class PairSum {
    static boolean hasPair(int[] a, int target) {
        int i = 0, j = a.length - 1;
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) return true;
            if (sum < target) i++;
            else j--;
        }
        return false;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 4, 7};
        System.out.println(hasPair(a, 6));
        System.out.println(hasPair(a, 10));
    }
}
```

**Expected output**

```output
true
false
```

The first line is target `6`, so `true`. The second line is target `10`, so `false`. Java prints a `boolean` without quotes. In the array `1, 2, 4, 7` the pair is `2 + 4`, and `10` has no pair. If the second line came out `true`, either the target changed or the array order stopped being sorted. The method does not sort on its own.

## 2. Palindrome

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek order code ke do ends ke letters milakar dekhe ki code ulta bhi wahi hai.
en: Netflix compares letters at both ends of an order code to see if the code reads the same backward. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Ends of an order code
subtitle: Like Netflix order-code letters checked from both ends
nodes: l at 0 | e at 1 | v in middle
captions: matches l | matches e | no partner
pill: ok | level
step: 1. First pair | The l at index 0 matches the l at index 4, and both pointers move inward | focus: 0
step: 2. Middle alone | e matches e, and the middle v of an odd length has no partner | focus: 1
step: 3. v in middle | In "Ends of an order code", v in middle is the last stop, after e at 1. The note "no partner" is what you check on this stop: v in middle means no partner at this moment. | focus: 2
:::

A palindrome also has two ends. The difference is that no sum is built here. A pair of characters has to match, and both pointers always move together.

### 2.1 Compare chars

:::steps
title: Compare chars
subtitle: Like a worked trace of Compare chars
nodes: level | l | e | v
captions: start | check | result | edge
pill: ok | trace
step: 1. level | A palindrome means that reading the string forward or backward brings the characters in the same order. | focus: 0
step: 2. l | Backward it is the same five characters. | focus: 1
step: 3. e | starts with forward and starts with backward. | focus: 2
step: 4. v | The first pair is already different. | focus: 3
:::

A palindrome means that reading the string forward or backward brings the characters in the same order. `level` forward is `l`, `e`, `v`, `e`, `l`. Backward it is the same five characters. `java` starts with `j` forward and starts with `a` backward. The first pair is already different.

`i` walks from index `0`. `j` walks from `s.length() - 1`. `charAt` gives the `char` at that index. `s.charAt(i) != s.charAt(j)` means these two places do not hold the same letter. One mismatch is enough. The method returns `false` at that moment. Looking at the rest of the string does not repair that mismatch, so further compares are wasted.

When both characters are equal, `i` grows by one and `j` shrinks by one. In the sum code, sometimes only `i` grew and sometimes only `j` shrank. A palindrome has no half step like that. Both sides of the mirror move together. If you push the left forward and leave the right where it is, you are not building the next mirror pair. You are matching one letter against a letter from a different place.

Java compares `char` values with case included. `'L'` and `'l'` are not equal. `Level` will not be a palindrome in this method, because the first character is capital and the last character is small. The samples in this file are pure small letters. A space is a character too. This method does not skip a space, a comma, or a digit. Every index that exists in the string enters the compare. An interview sometimes says to keep only letters and drop the rest. That cleanup is separate. This program has no such cleanup, and the sample strings have nothing that needs to be dropped.

### 2.2 Meet in the middle

The length of `level` is `5`, so `j` starts at `4`. The `l` at index `0` matches the `l` at index `4`. `i` becomes `1` and `j` becomes `3`. The `e` at index `1` matches the `e` at index `3`. `i` becomes `2` and `j` becomes `2`. Now `i < j` is false. The loop stops. The middle `v` is left alone. In an odd length the middle character is its own mirror. It does not need another character. No mismatch was found, so the method returns `true`.

The length of `java` is `4`, so `j` starts at `3`. Index `0` holds `j` and index `3` holds `a`. Those two are not equal. The method returns `false` at once. The middle `a` and `v` are never compared with `charAt` in this call. An even length has no single middle character. If the string were `abba`, first `a` and `a`, then `b` and `b`, then the pointers would meet, and the result would be `true`. That string is not in this file. The print is only `level` and `java`.

A one-letter string, such as `a`, puts both `i` and `j` at `0`. The loop does not run even once. There is no chance of a mismatch, so the result is `true`. This program does not print that string. The rule is enough to see: until some pair breaks, the method keeps treating the string as `true` through to the end. The two pointers meet in the middle, or they settle on one character. That is meeting in the middle.

```java PalindromeCheck.java run
public class PalindromeCheck {
    static boolean isPal(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(isPal("level"));
        System.out.println(isPal("java"));
    }
}
```

**Expected output**

```output
true
false
```

The first line is `level`, so `true`. The second line is `java`, so `false`. `level` is a palindrome because its ends match `l` with `l` and then `e` with `e`, and the middle `v` is left alone. `java` is not a palindrome because `j` and `a` differ on the very first check. Both lines are `boolean` values, the same print type as the pair-sum program. The question changed. The type of the print did not.

## 3. When this fails

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: unsorted price list pe ends ko min aur max maan le to asli pair chhoot hai.
en: IRCTC misses a real pair if unsorted prices are treated as a minimum at the left end and a maximum at the right end. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Unsorted ends miss the pair
subtitle: Like IRCTC prices when the list is not sorted
nodes: 7 left | 2 right | 4+2
captions: sum 9 | dropped | real pair 6
pill: warn | false
step: 1. Right end drops | 7 and 2 sum to 9, and the rule removes the right end 2 | focus: 0
step: 2. Pair missed | 4 and 2 were the target 6, because the right end was not the largest | focus: 1
step: 3. 4+2 | In "Unsorted ends miss the pair", 4+2 is the last stop, after 2 right. The note "real pair 6" is what you check on this stop: 4+2 means real pair 6 at this moment. | focus: 2
:::

A sum from both ends is an honest walk only when you can say this at every step: the smallest remaining value is on the left, and the largest remaining value is on the right. That sentence belongs to a sorted array. Without it, the same `if` retires the wrong index.

### 3.1 Unsorted data

:::steps
title: Unsorted data
subtitle: Like a worked trace of Unsorted data
nodes: 7, 1, 4, 2 | 6 | 4 + 2 | 2
captions: start | check | result | edge
pill: ok | trace
step: 1. 7, 1, 4, 2 | Take the array 7, 1, 4, 2 and the target 6. | focus: 0
step: 2. 6 | It contains 4 + 2, at indexes 2 and 3. | focus: 1
step: 3. 4 + 2 | If you run the same end-based code without sorting, i holds 7 and j holds 2. | focus: 2
step: 4. 2 | The sum is 9, larger than the target. | focus: 3
:::

Take the array `7, 1, 4, 2` and the target `6`. It contains `4 + 2`, at indexes `2` and `3`. If you run the same end-based code without sorting, `i` holds `7` and `j` holds `2`. The sum is `9`, larger than the target. The code moves the right pointer left, because it believes the right end is a large number. `2` leaves. The next step is `7 + 4 = 11`, still larger, and the right pointer moves left again. Then `7 + 1 = 8`, still larger. The pointers meet and the method says `false`. The pair was in the array. The rule threw it away.

The mistake was not the addition. The mistake was the belief that the right end is the largest remaining number. In this array the right end is `2`, which is small, and `7` sits at the left end as a large number. Removing the right side after a large sum is correct only when the numbers get smaller as you move from right to left. Here `4` sits to the left of `2` and their sum is exactly `6`. The code removed `2` after treating it as a partner that was too large. The habit of assuming sorted order tells a lie on unsorted data.

If the question only asks yes or no, you can sort first and then run these same pointers. After the sort these numbers become `1, 2, 4, 7`, and target `6` returns `true`. A sort changes the order of the values. If the question asks for the original place, such as which indexes they were, sorting alone erases that place. `4` does not stay in its old slot after the sort unless you save the old index with the value. A yes-or-no program does not need the original index, so `PairSum` does not print indexes at all. It returns `true` or `false`.

### 3.2 Use a map instead

:::steps
title: Use a map instead
subtitle: Like a worked trace of Use a map instead
nodes: 1, 2, 4, 7 | n | O(n) | O(1)
captions: start | check | result | edge
pill: ok | trace
step: 1. 1, 2, 4, 7 | When the original index is required and moving the array is not allowed, a map keeps that memory. | focus: 0
step: 2. n | Store the index of each number you have already seen. | focus: 1
step: 3. O(n) | At the next number ask: has target minus this number already appeared? | focus: 2
step: 4. O(1) | If it has, the pair is found, and the map gives the older index. | focus: 3
:::

When the original index is required and moving the array is not allowed, a map keeps that memory. Walk from left to right. Store the index of each number you have already seen. At the next number ask: has target minus this number already appeared? If it has, the pair is found, and the map gives the older index. The order of the array stays as it was. That work belongs to the next hashing chapter. Here, see only this much: two pointers are not the tool for every pair question. The tool fits when the meaning of the ends is clear.

Nested loops also give the right answer, whether the array is sorted or not. The outer index holds one number, and the inner index checks the part to its right. On four numbers this is easy to read as well. On a long list the pairs grow fast, because every new number joins with all the old ones. Sorted two pointers leave each index behind in one direction. A map looks at each index once and keeps the key in extra memory. A palindrome does not need a map, because the order of the string is the question itself. Comparing from the ends is the direct path there. On a sum, ask first: is the array sorted, and does the answer need an index? Choose the tool from that.

> Remember this: two pointers for a pair sum run correctly when the array is sorted. The left pointer grows when the sum is small, and the right pointer shrinks when the sum is large. On a palindrome the characters at both ends match, and one mismatch makes the whole string false.

## Complexity

On `1, 2, 4, 7` the pair-sum pointers only move inward. Each index can be dropped once from the left or once from the right. The loop body runs at most `n` times. The time is `O(n)` and the extra space is `O(1)`, two integers. Nested pairs would be `O(n^2)`. Target `6` is found on the third step. Target `10` is false when the pointers meet.

On an empty array `j` is `-1`, `i < j` is false, and the method returns false in `O(1)`. One element is not a pair. When duplicates are sorted, `2, 2` with target `4` is true only because there are two slots. `i < j` stops one slot from pairing with itself.

The palindrome `level` does about half as many comparisons, time `O(n)`, space `O(1)` if you read the characters in place. A reversed copy is `O(n)` space and is not required. On an unsorted pair this rule is wrong. Then a map is average `O(n)` time and `O(n)` space, or nested loops are `O(n^2)` time and `O(1)` space.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Sorted pair sum | `O(n)` | `O(1)` | Both ends move inward. Each index travels once in one direction. |
| Palindrome | `O(n)` | `O(1)` | Half the pairs. Building a reversed string makes the space `O(n)`. |
| Unsorted fallback, map | `O(n)` | `O(n)` | Average hash. A worst chain can make one lookup `O(n)`. |
| Unsorted fallback, loops | `O(n^2)` | `O(1)` | Every pair. Fine on a short list, slow on a long list. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Two Sum II](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/). It is sorted, so the ends can move. Return 1-based indexes. One element and an empty input give no pair.

:::answer
**Answer:** The 1-based indexes are `1` and `2`.

On `2, 7, 11, 15` with target `9`, `2 + 15 = 17` moves the right end back. `2 + 11 = 13` moves it back again. `2 + 7 = 9`, so stop. Print `i + 1` and `j + 1`, which are `1` and `2`. The array is sorted, so the ends can move. The 0-based pair `0` and `1` is not the format this question wants.

```java Dsa07I1.java run
public class Dsa07I1 {
    public static void main(String[] args) {
        // ends move inward, then add 1 for the 1-based answer
        int[] a = {2, 7, 11, 15};
        int target = 9;
        int i = 0;
        int j = a.length - 1;
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) break;
            if (sum < target) i++;
            else j--;
        }
        System.out.println(i + 1);
        System.out.println(j + 1);
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** The walk is `O(n)` time and `O(1)` space.

**Edges:** One element and an empty input give no pair. Two equal numbers work only from different indexes. If the row is unsorted, sort first, and then the original 1-based index has to be saved separately.
:::

2. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/). Skip anything that is not a letter or a digit. An empty string is true. Fold the case.

:::answer
**Answer:** `true`.

The ends of `A man, a plan, a canal: Panama` are `A` and `a`. After folding case, both are `a`. Commas, spaces, and the colon are skipped, so each pointer stops only on a letter or a digit. The letters that remain are `amanaplanacanalpanama`, and every pair matches. An empty string has no pair that can fail, so it is `true`. Treating the commas as letters makes the first unequal character return `false`.

```java Dsa07I2.java run
public class Dsa07I2 {
    public static void main(String[] args) {
        // skip anything that is not a letter or a digit, then fold case
        String s = "A man, a plan, a canal: Panama";
        int i = 0;
        int j = s.length() - 1;
        boolean ok = true;
        while (i < j) {
            while (i < j && !Character.isLetterOrDigit(s.charAt(i))) i++;
            while (i < j && !Character.isLetterOrDigit(s.charAt(j))) j--;
            if (Character.toLowerCase(s.charAt(i)) != Character.toLowerCase(s.charAt(j))) ok = false;
            i++;
            j--;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** The walk is `O(n)` time and `O(1)` space.

**Edges:** An empty string is `true`. One letter is `true`. Punctuation alone is `true`. Different case can be `false` if you skip the fold.
:::

3. [Container With Most Water](https://leetcode.com/problems/container-with-most-water/). Drop the pointer at the shorter height. The time is `O(n)`. Every pair is `O(n^2)`.

:::answer
**Answer:** The area is `49`.

Heights are `1, 8, 6, 2, 5, 4, 8, 3, 7`. The start is `min(1, 7) * 8 = 8`. The shorter height is on the left, so `i` moves. `min(8, 7) * 7 = 49`. The right side is shorter now, so `j` moves back. No later width rebuilds that area. Every pair is `O(n^2)`. Dropping the shorter side is an `O(n)` walk, because a smaller width needs a taller side to keep the area.

```java Dsa07I3.java run
public class Dsa07I3 {
    public static void main(String[] args) {
        // drop the pointer on the shorter side
        int[] h = {1, 8, 6, 2, 5, 4, 8, 3, 7};
        int i = 0;
        int j = h.length - 1;
        int best = 0;
        while (i < j) {
            int area = Math.min(h[i], h[j]) * (j - i);
            if (area > best) best = area;
            if (h[i] < h[j]) i++;
            else j--;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
49
```

**Time and space:** The walk is `O(n)` time and `O(1)` space.

**Edges:** Fewer than two heights give area `0`. Equal heights can drop either side. The heights are unsorted on purpose. Do not sort them, because the index gap is the width.
:::

4. [3Sum](https://leetcode.com/problems/3sum/). Sort is `O(n log n)`, then a pair scan per index. Skip duplicates or the same triple returns again.

:::answer
**Answer:** `-1 -1 2` and `-1 0 1`.

After the sort the row is `-4, -1, -1, 0, 1, 2`. At `i` on `-1`, the ends `-1` and `2` sum to `0`. Then `0` and `1` sum to `0`. Skip a duplicate `-1` at `i`, or the same triple comes back. The sort is `O(n log n)`, and each index runs a pair scan, for `O(n^2)` overall.

```java Dsa07I4.java run
public class Dsa07I4 {
    public static void main(String[] args) {
        // sort, then a pair scan that skips duplicate values
        int[] a = {-1, 0, 1, 2, -1, -4};
        java.util.Arrays.sort(a);
        for (int i = 0; i < a.length; i++) {
            if (i > 0 && a[i] == a[i - 1]) continue;
            int l = i + 1;
            int r = a.length - 1;
            while (l < r) {
                int sum = a[i] + a[l] + a[r];
                if (sum == 0) {
                    System.out.println(a[i] + " " + a[l] + " " + a[r]);
                    l++;
                    r--;
                    while (l < r && a[l] == a[l - 1]) l++;
                    while (l < r && a[r] == a[r + 1]) r--;
                } else if (sum < 0) {
                    l++;
                } else {
                    r--;
                }
            }
        }
    }
}
```

**Expected output**

```output
-1 -1 2
-1 0 1
```

**Time and space:** Time is `O(n^2)` and extra space besides the sort is `O(1)`, with the output separate.

**Edges:** Fewer than three elements give no triple. All zeros emit `0 0 0` once. Skip nothing and the same triple returns twice. Unsorted input is sorted first.
:::

5. [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/). One slow pointer is `O(n)` time and `O(1)` space. On unsorted input the sort is a separate bill.

:::answer
**Answer:** The length is `2`, and the values are `1, 2`.

On `1, 1, 2` the slow pointer `w` starts at `1`, because the first number is already a unique prefix. The second `1` matches the previous write, so skip it. `2` is different, so write it at index `1`. The new length is `2`. On unsorted input this neighbour test is wrong, and a sort is a separate bill.

```java Dsa07I5.java run
public class Dsa07I5 {
    public static void main(String[] args) {
        // slow pointer writes the next new value
        int[] a = {1, 1, 2};
        int w = 1;
        for (int i = 1; i < a.length; i++) {
            if (a[i] != a[w - 1]) a[w++] = a[i];
        }
        System.out.println(w);
        System.out.println(a[0]);
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
2
1
2
```

**Time and space:** On sorted input this is `O(n)` time and `O(1)` space.

**Edges:** An empty array has length `0`. One element has length `1`. An all-unique row keeps its full length. A unique value between duplicates still needs the row to be sorted.
:::

6. [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/). Two pointers or two prefix maximums are `O(n)`. Every pair is `O(n^2)`.

:::answer
**Answer:** The water is `6`.

Two pointers keep the max seen on each side. The shorter side decides the water on that column, because the other side is at least that tall. Checking every pair is `O(n^2)`. Two prefix-max arrays are also `O(n)` time and cost `O(n)` space. This walk does not build those arrays.

```java Dsa07I6.java run
public class Dsa07I6 {
    public static void main(String[] args) {
        // the shorter side decides how much water this column can hold
        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
        int lo = 0;
        int hi = h.length - 1;
        int leftMax = 0;
        int rightMax = 0;
        int water = 0;
        while (lo < hi) {
            if (h[lo] < h[hi]) {
                if (h[lo] >= leftMax) leftMax = h[lo];
                else water += leftMax - h[lo];
                lo++;
            } else {
                if (h[hi] >= rightMax) rightMax = h[hi];
                else water += rightMax - h[hi];
                hi--;
            }
        }
        System.out.println(water);
    }
}
```

**Expected output**

```output
6
```

**Time and space:** The walk is `O(n)` time and `O(1)` extra space.

**Edges:** Empty and one column hold `0` water. Two columns have no gap in this formula. Unsorted heights are normal. A negative height is outside the promise.
:::

7. [Sort Colors](https://leetcode.com/problems/sort-colors/). Three pointers, one walk, `O(n)` and `O(1)`. Only three values.

:::answer
**Answer:** `0, 0, 1, 1, 2, 2`.

`lo` is the next zero, `hi` is the next two, and `mid` scans. A `2` swaps with `hi` and `mid` stays. A `0` swaps with `lo` and both move forward. A `1` only moves `mid`. The promise is three values. Four values would need more than these three buckets.

```java Dsa07I7.java run
public class Dsa07I7 {
    public static void main(String[] args) {
        // three pointers, one walk, only 0 1 2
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

**Edges:** An empty array writes nothing. One value stays itself. A row of only `1`s only moves `mid`. The input order of `0` and `2` can vary, and the output order does not.
:::
## Summary

- **1. Both ends.** In a pair sum both pointers start at the two ends of the array.
- **2. Palindrome.** The difference is that no sum is built here.
- **3. When this fails.** A sum from both ends is an honest walk only when you can say this at every step: the smallest remaining value is on the left, and the largest remaining value is on the right.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. On the array `1, 2, 4, 7` and target `6`, which values meet, and how do the pointers reach them?

:::answer
**Answer:** The values are `2` and `4`. Their sum is `6`.

`i` starts on `1` and `j` starts on `7`. `1 + 7 = 8`, which is above target `6`, so `j` moves to `4`. `1 + 4 = 5`, which is below the target, so `i` moves to `2`. `2 + 4 = 6`. That is the pair. `7` had already left because it was too large with `1`. `1` left later because it was too small with `4`.

```java Dsa07Q1.java run
public class Dsa07Q1 {
    public static void main(String[] args) {
        // 1+7 is too big, 1+4 is too small, 2+4 hits
        int[] a = {1, 2, 4, 7};
        int target = 6;
        int i = 0;
        int j = a.length - 1;
        System.out.println(a[i] + a[j]);
        j--;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[i] + a[j]);
        System.out.println(a[i]);
        System.out.println(a[j]);
    }
}
```

**Expected output**

```output
8
5
6
2
4
```

**Time and space:** Sorted ends are `O(n)` time and `O(1)` space.

**Edges:** An empty array and one element make `i < j` false, so there is no pair. Duplicate `3, 3` hits target `6` only when the two indexes differ. Unsorted input can drop the wrong number.
:::

2. On target `10`, why is `1` left behind after the first step, even though `1 + 7` is still only `8`?

:::answer
**Answer:** `1` is left behind because its largest partner is `7`, and `1 + 7 = 8` is still short of `10`.

The first sum is `8`. The left pointer moves forward and `1` stays behind. The next sum is `2 + 7 = 9`, still under `10`. Every partner of `1` that sits left of `7` is smaller than `7`, so that sum is even smaller than `8`. `8` is already short. Keeping `1` cannot build `10`.

```java Dsa07Q2.java run
public class Dsa07Q2 {
    public static void main(String[] args) {
        // 1+7 is 8, still short of 10, so 1 is retired
        int[] a = {1, 2, 4, 7};
        int i = 0;
        int j = 3;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[0]);
        System.out.println(a[i] + a[j]);
    }
}
```

**Expected output**

```output
8
1
9
```

**Time and space:** The walk is `O(n)` time and `O(1)` space.

**Edges:** If the target is small enough that the first ends already match, the left pointer does not move. One element has no partner. Sorted duplicates move `i` forward only while the sum is still short.
:::

3. When the sum is larger than the target, why does `j` shrink? If the array is sorted, what happens to that sum if you grow `i` instead?

:::answer
**Answer:** `j` shrinks because the right end is the large number. Growing `i` makes the sum larger.

On target `6`, `1 + 7 = 8`, which is too big. Move `j` to `4` and `1 + 4 = 5`, so the sum falls. Grow `i` instead and `2 + 7 = 9`, which is even higher than `8`. On a sorted line the new left is larger than the old left, and the new right is smaller than the old right. Bringing a too-large sum down is the right pointer's job.

```java Dsa07Q3.java run
public class Dsa07Q3 {
    public static void main(String[] args) {
        // growing i makes 9, shrinking j makes 5
        int[] a = {1, 2, 4, 7};
        System.out.println(a[0] + a[3]);
        System.out.println(a[1] + a[3]);
        System.out.println(a[0] + a[2]);
    }
}
```

**Expected output**

```output
8
9
5
```

**Time and space:** The choice is `O(1)` time and `O(1)` space. The full walk is `O(n)` time.

**Edges:** An equal sum moves a pointer only after the pair is recorded. An unsorted row breaks the promise that the right end is the large one. One element has no second index to shrink.
:::

4. On the unsorted array `7, 1, 4, 2` and target `6`, why does the end rule remove `2`, even though `4 + 2` is present?

:::answer
**Answer:** The ends make `7 + 2 = 9`, and the rule removes `2`. The real pair `4 + 2 = 6` depends on that same `2`.

The sorted assumption says the right end should be the largest value still in play. Here `2` is the last slot, not the largest value. Seeing `9 > 6` moves `j` backward and `2` disappears. `4` sits in the middle, and its partner is now outside the window. The rule is safe only when the numbers grow from left to right.

```java Dsa07Q4.java run
public class Dsa07Q4 {
    public static void main(String[] args) {
        // ends sum to 9, while 4+2 is the real pair
        int[] a = {7, 1, 4, 2};
        System.out.println(a[0] + a[3]);
        System.out.println(a[2] + a[3]);
    }
}
```

**Expected output**

```output
9
6
```

**Time and space:** The walk is still `O(n)` time and `O(1)` space on the wrong row, and the answer is unreliable. A map for unsorted data is `O(n)` time and `O(n)` space.

**Edges:** Empty and one element have no pair. Sorted duplicates can form a pair from two different indexes. Unsorted duplicates can still lose a partner under the end rule.
:::

5. In `"level"`, why is the middle `v` compared with nobody, and why is `"java"` false on the first check?

:::answer
**Answer:** `v` has no partner because the pointers meet at index `2`. `"java"` is `false` on the first check because `j` and `a` differ.

`level` has length `5`. Indexes `0` and `4` are both `l`. Indexes `1` and `3` are both `e`. Then `i` and `j` are both `2`. `2 < 2` is false, so the loop stops. The middle `v` is alone. `"java"` has length `4`. Index `0` is `j` and index `3` is `a`. They are not equal, so the result is `false` immediately. The middle letters are never compared on this call.

```java Dsa07Q5.java run
public class Dsa07Q5 {
    public static void main(String[] args) {
        // v is the meeting point, j and a fail at once
        System.out.println("level".charAt(2));
        System.out.println(2 < 2);
        System.out.println("java".charAt(0));
        System.out.println("java".charAt(3));
        System.out.println("java".charAt(0) == "java".charAt(3));
    }
}
```

**Expected output**

```output
v
false
j
a
false
```

**Time and space:** The palindrome walk is `O(n)` time and `O(1)` space.

**Edges:** An empty string and one character are `true`, because the loop never runs. Two characters get one check. A space or a capital is a different character under this direct compare.
:::

6. Why is the loop `i < j`? Why is one index added to itself not treated as a pair?

:::answer
**Answer:** The loop is `i < j` so the two indexes stay different. Adding one index to itself is not a pair.

On `{7}`, `i` and `j` are both `0`. `0 < 0` is false, so the loop does not run. `7 + 7 = 14` is a pair only when two different `7`s exist. `i <= j` could let this lone `7` match itself and report a fake hit. Two slots are required.

```java Dsa07Q6.java run
public class Dsa07Q6 {
    public static void main(String[] args) {
        // equal indexes are not a pair, even if 7+7 is 14
        int[] a = {7};
        int i = 0;
        int j = 0;
        System.out.println(i < j);
        System.out.println(a[0] + a[0]);
    }
}
```

**Expected output**

```output
false
14
```

**Time and space:** The condition is `O(1)` time and `O(1)` space. The full pair walk is `O(n)` time.

**Edges:** An empty array, even with a start like `j = -1`, does not enter the loop. Two equal values at different indexes can be a real pair. Being unsorted does not change `i < j`. It changes which side is allowed to move.
:::

7. When only yes or no is required, two pointers after a sort are fine. When the original index is required, why is a sort by itself not enough?

:::answer
**Answer:** A sort changes the order of the values and does not keep the original index. `7` moves from index `0` to index `3`.

`7, 1, 4, 2` becomes `1, 2, 4, 7`. A yes or no question only needs the values, and a pair can be found on that sorted line. When the original index is required, save the index before the sort, or keep a map from value to index. The sort alone says where the number ended up. It does not say where the number began.

```java Dsa07Q7.java run
public class Dsa07Q7 {
    public static void main(String[] args) {
        // 7 starts at index 0 and lands at index 3 after the sort
        int[] a = {7, 1, 4, 2};
        java.util.Arrays.sort(a);
        int at = -1;
        for (int i = 0; i < a.length; i++) if (a[i] == 7) at = i;
        System.out.println(0);
        System.out.println(at);
    }
}
```

**Expected output**

```output
0
3
```

**Time and space:** The sort is `O(n log n)` time. An index map is `O(n)` extra space. Yes-or-no two pointers after that are `O(n)` time and `O(1)` extra space.

**Edges:** Empty and one element have no pair whose index you would need to save. Duplicates need a list of indexes if the map would keep only one. An already sorted input can still move an index when equal values trade places.
:::

## Assignment

Write `PairPractice.java`. Keep the public class name the same as the file name, and keep the shape of `main` the same as in the earlier chapters. Inside, keep one sorted array: `1, 3, 5, 8`. One method should use two pointers to report whether two different indexes add up to the target. `main` should print `true` for target `8`, because `3 + 5` is there. It should print `false` for target `20`. `1 + 8` is only `9`, `3 + 8` is only `11`, and `5 + 8` is only `13`, so `20` is not formed. Do not let `i` become equal to `j`.

After that, one method should compare characters from both ends of a string, in the same way as the palindrome in this chapter. `main` should print `true` for `"noon"` and `false` for `"note"`. In `noon` the first `n` matches `n`, then `o` matches `o`. In `note` the first `n` does not match the last `e`. Do not skip spaces, and do not write a sort inside the method. The array is already sorted. Four lines should arrive in this order: both sums first, then both strings.

## Q&A

:::qa
How does a pair sum come out of two pointers on a sorted array?
---
The left pointer sits on the smallest remaining number and the right pointer sits on the largest. When their sum is smaller than the target, the left pointer moves forward, because the new left number is larger. When the sum is larger, the right pointer moves backward, because the new right number is smaller. When the sum is equal, the pair is found.

Each step removes one index, so that same index is not scanned again. This is correct when the array is sorted. `i < j` stays in place so that one slot does not become a pair with itself. The program in this chapter does not return indexes. It returns `true` or `false`.
:::

:::qa
In the walk for target 6, why do 1 and 7 join first?
---
The pointers start at the ends, not in the middle. The first pair is `1` and `7`, even though the real pair is `2` and `4`. Their sum is `8`, larger than the target, so `7` leaves. Then the sum of `1` and `4` is `5`, smaller than the target, so `1` leaves. The third pair is `2` and `4`, the sum is `6`, and the method stops.

You do not jump straight to `2`, because at the start you do not know which left number is useful. The walk is the way that fact gets discovered. On a short list you can see the pair before the code runs. The code is not shown that pair in advance.
:::

:::qa
How is a palindrome check different from the two pointers used for a sum?
---
In a palindrome every step looks at both characters. When they are equal, `i` grows and `j` shrinks, both together. When they differ, the result is `false` at once. There is no decision of the form "the sum is small, so move only the left." The order of the string is the answer, so sorting would damage that order.

`level` has an odd length, so the middle `v` remains without a partner and the result is `true`. `java` has an even length, but the first pair `j` and `a` already differs, so the inner letters are not examined. Case matters too. A capital letter and a small letter are not equal in this method.
:::

:::qa
Why does the loop stop when i and j meet on the same index?
---
At that moment both variables are showing the same slot. A pair needs two different places. As soon as `i < j` breaks, the loop is over, even if the sum is still below the target. Adding one number twice invents an extra copy that the array does not hold.

On a palindrome that same stop is the middle. The middle character of an odd string is being asked to match itself, which is pointless. In an even string the pointers meet by crossing each other, after every pair has been checked. In both questions `i < j` means two different places are still left.
:::

:::qa
Why can this same code return false when a pair exists and the array is not sorted?
---
The code believes that the right end is the largest remaining number. On a sorted line that belief is true. On an unsorted line the right end is only the last slot. If the sum looks large and you remove that slot, that slot may have been the small half of the real pair. In `7, 1, 4, 2` with target `6`, `2` sits at the end. `7 + 2` is large, the code removes `2`, and `4 + 2` is never seen.

When yes or no is enough, sort first and then run the pointers. When the original index is required, a sort gives the values a new order. Then a map, or a sort that saves the index, keeps that place. Two pointers need sorted order. When the order is missing, build the order first, or take the other tool.
:::

:::qa
Nested loops are always correct, so why learn two pointers?
---
Nested loops are correct. One index on the outside, the index to its right on the inside, and a sum check. On a short list this is also the straight thing to write. On a long list the inner loop walks the old part again for every new number. Two pointers, on a sorted array, leave each index behind once. For the reader both answers should be the same. The difference is that the second walk is shorter.

In an interview, saying the name "two pointers" is not enough by itself. You have to say that the array is sorted, that the left side is there to grow the sum, that the right side is there to shrink the sum, and that the same index is not a pair. You can pull those three lines out of the `6` and the `10` in this chapter. The palindrome has a separate line: if the characters do not match, the result is false, and if they match, both pointers move toward the middle.
:::
