---
title: Hashing
slug: hashing
section: dsa
description: Two sum with a map, the first unique character, and what a hash collision is.
tags: [hashmap, two-sum, frequency]
---

## Why it matters

If you have to find one number in an array, you can walk from the start to the end. That walk is correct. A new question starts the same walk again. A hash replaces that repetition with memory. Make a key from the thing you saw once. Next time, ask for the key. The map says whether the key is there, and it also gives the stored value. In Java, `HashMap` does this work. You do not write the hash function yourself. You use `put`, `get`, and `containsKey`.

This chapter asks three questions. In two sum, how do you remember a number by its index, and how do you ask whether the partner has already appeared? After the counts are done, how do you find the first unique character? Why do you spend extra memory for a fast lookup, and why do you not print the map directly?

## Definition

A hash map stores a value under a key. `contains` and `get` answer in expected constant time. Two sum remembers each value's index as it walks. It asks whether `target - current` was already seen.

A collision means two keys land in the same bucket. The chain still finds the right key. The load factor is how full the table is before it grows.

A tiny example: on `{2, 7}` with target `9`, `2` is stored first. When `7` arrives, the need `2` is already there. The indexes are `0,1`.

:::diagram
title: Two keys, one bucket
caption: This is a 4-bucket teaching table, not Java's HashMap algorithm. The bucket is the first letter's code modulo 4. java and jar both land in bucket 2 and form a chain. map sits alone in bucket 1.
lane: bucket 0 empty
lane: bucket 1 | map
lane: bucket 2 | java | jar
lane: bucket 3 empty
:::

## Example

Brute means the first slow way. Here brute checks every pair for two sum: `O(n²)` time and `O(1)` extra space. Better means you count the steps. Store seen values in a map, so each index does one lookup and one insert. Optimal means you name the tight family, such as expected `O(n)` time. The extra space is `O(n)` for the map. That space is the price of skipping the second loop. First unique character is the same trade. Count in one pass, then scan for the first count of one.

### 1. Remember what you saw

The two-sum question is this: find two different indexes whose numbers add up to the target. There is no promise that the array is sorted. The pointers from both ends will not run straight here. The map remembers the original order.

#### 1.2 Two sum

```java TwoSum.java run
import java.util.HashMap;
import java.util.Map;
public class TwoSum {
    static String find(int[] a, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) return seen.get(need) + "," + i;
            seen.put(a[i], i);
        }
        return "none";
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(find(new int[]{2, 7, 11, 15}, 9));
        System.out.println(find(new int[]{1, 2, 3}, 7));
    }
}
```

**Expected output**

```output
0,1
none
```

### 2. Count then scan

The unique-character question is different from two sum. There is no partner to find. The work is to count how many times each letter appeared, then to choose, from the left, the first letter that appeared only once.

#### 2.2 First unique

```java FirstUnique.java run
import java.util.HashMap;
import java.util.Map;
public class FirstUnique {
    public static void main(String[] args) {
        // lesson sample
        String s = "aabbc";
        Map<Character, Integer> count = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            count.put(c, count.getOrDefault(c, 0) + 1);
        }
        char answer = '?';
        for (int i = 0; i < s.length(); i++) {
            if (count.get(s.charAt(i)) == 1) {
                answer = s.charAt(i);
                break;
            }
        }
        System.out.println(answer);
    }
}
```

**Expected output**

```output
c
```

One character, without quotes. In the string `aabbc`, `a` appears twice, `b` appears twice, and `c` appears once. The first letter from the left whose count is `1` is `c`. The map was not printed. `?` was not printed either, because a unique letter was found.

### 3. The trade

A map feels fast because you do not walk the whole list again. That speed costs space. Learn the limit of both space and order, and then choose a hash.

#### 3.2 Extra memory

> Remember this: do not print a HashMap directly, because the order is not stable. Two sum looks for the partner first, then stores the current number, and prints indexes in the shape `0,1`. First unique finishes the count first, then chooses the first count of `1` in the order of the string.

#### 4.2 Load factor and how Java's HashMap resizes

```java CollisionDemo.java run
public class CollisionDemo {
    public static void main(String[] args) {
        // keys 1, 5 and 9 share bucket 1 when the table length is 4
        int size = 4;
        int[] chain = new int[size];
        for (int k : new int[]{1, 5, 9}) chain[k % size]++;
        System.out.println(chain[1]);
        int[] slot = new int[size];
        java.util.Arrays.fill(slot, -1);
        slot[1] = 1;
        int key = 5;
        int i = key % size;
        while (slot[i] != -1) i = (i + 1) % size;
        slot[i] = key;
        System.out.println(i);
        int n = 3;
        int cap = 4;
        if ((n + 1) * 4 > cap * 3) cap = cap * 2;
        System.out.println(cap);
    }
}
```

**Expected output**

```output
3
2
8
```

> Keep this: a collision is two keys asking for one bucket. Chaining keeps a list. Open addressing looks for the next free slot, and a delete needs a tombstone. At a load factor of `0.75` the table doubles. Average `O(1)`, worst `O(n)`, and the resize is amortized.

## Dry run

On {2, 7, 11, 15} with target 9, index 0 stores 2. At index 1 the need is 2, which is already in the map at index 0, so the program prints 0,1. On {1, 2, 3} with target 7 no need is present, so the second line is none. The collision demo prints the chain length it built, then the index it found, then the capacity. Read those three lines against the inserts in that file, not against a guessed bucket.

## Common mistakes

- Printing the whole map. Its order is not part of the answer and is not stable.
- Storing the index after the lookup in two sum, which can pair a value with itself.
- Using a count table and then assuming key order is the string order. Scan the string for the first unique.
- Treating a collision as a wrong answer. The chain exists so the right key is still found.

## Summary

- **1. Remember what you saw.** The two-sum question is this: find two different indexes whose numbers add up to the target.
- **2. Count then scan.** The unique-character question is different from two sum.
- **3. The trade.** A map feels fast because you do not walk the whole list again.
- **4. Collisions, load factor, and resize.** A hash does not promise that every key gets its own bucket.
- a collision is two keys asking for one bucket. Chaining keeps a list. Open addressing looks for the next free slot, and a delete needs a tombstone. At a load factor of `0.75` the table doubles. Average `O(1)`, worst `O(n)`, and the resize is amortized.

## Practice

1. On `2, 7, 11, 15` and target `9`, whose `need` becomes `7` first, and when is the answer `0,1` returned?

:::answer
**Answer:** The first `need` is `7`, for the number `2`. The answer `0,1` is returned when `7` arrives at index `1`. On `2, 7, 11, 15` with target `9`, `i = 0` and `9 - 2 = 7`.

```java Dsa09Q1.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa09Q1 {
    public static void main(String[] args) {
        // first need is 7, the hit is the pair 0,1
        int[] a = {2, 7, 11, 15};
        int target = 9;
        Map<Integer, Integer> seen = new HashMap<>();
        int firstNeed = target - a[0];
        String answer = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) {
                answer = seen.get(need) + "," + i;
                break;
            }
            seen.put(a[i], i);
        }
        System.out.println(firstNeed);
        System.out.println(answer);
    }
}
```

**Expected output**

```output
7
0,1
```
:::

2. Why is `containsKey` before `put`? On a lone `5` and target `10`, why does the reverse order turn the same index into a pair?

:::answer
**Answer:** The check comes first so the current number does not accept itself as the partner. The reverse order turns a lone `5` with target `10` into the indexes `0,0`. Correct order: ask for `need` `5` while the map is empty, then store `5`.

```java Dsa09Q2.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa09Q2 {
    public static void main(String[] args) {
        // put first lets the only 5 find itself
        int[] a = {5};
        int target = 10;
        Map<Integer, Integer> early = new HashMap<>();
        early.put(a[0], 0);
        String reversed = early.containsKey(target - a[0]) ? early.get(target - a[0]) + ",0" : "none";
        Map<Integer, Integer> seen = new HashMap<>();
        String correct = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) correct = seen.get(need) + "," + i;
            seen.put(a[i], i);
        }
        System.out.println(correct);
        System.out.println(reversed);
    }
}
```

**Expected output**

```output
none
0,0
```
:::

3. Why is `1, 2, 3` with target `7` equal to `none`? Why is the sum of all three, `6`, not the answer to this question?

:::answer
**Answer:** `none`, because no two indexes add up to `7`. The sum of all three, `6`, is not a pair. `i = 0`, value `1`, need `6`, miss, store. `i = 1`, value `2`, need `5`, miss, store. `i = 2`, value `3`, need `4`, miss, store.

```java Dsa09Q3.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa09Q3 {
    public static void main(String[] args) {
        // every pair misses 7, and 6 is three numbers
        int[] a = {1, 2, 3};
        int target = 7;
        Map<Integer, Integer> seen = new HashMap<>();
        String answer = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) answer = seen.get(need) + "," + i;
            seen.put(a[i], i);
        }
        System.out.println(answer);
        System.out.println(a[0] + a[1] + a[2]);
    }
}
```

**Expected output**

```output
none
6
```
:::

## Interview Q&A

:::qa
Why does the map in two sum remember a number by its index?
---
The question is a sum of values, but the print asks for indexes. The sum of `2` and `7` is `9`, and the program writes `0,1`. The key of the map is the number, and the value of the map is the place of that number. The partner is `target - a[i]`.
:::

:::qa
What breaks if you put before containsKey?
---
The current number enters the map, and then you search for that same number as a partner. If the target is double that number, `need` is the current number itself. The map says yes, but there is no second place. A lone `5` with target `10` becomes a false pair.
:::

:::qa
Why does the string run twice for the first unique?
---
The first time you count. When the first `a` arrives, another `a` is still ahead. Calling it unique is too early. Once the full count exists, the value of `a` is `2`, the value of `b` is `2`, and the value of `c` is `1`. Only then is the meaning of "once" certain.
:::

:::qa
Why does getOrDefault take 0 here?
---
The first time a letter arrives, its key is not in the map at all. `get` returns `null` for it. Adding `1` to `null` is a crash, because `null` is not a number. `getOrDefault(c, 0)` treats a missing key as `0`. `0 + 1` makes the first count `1`.
:::

:::qa
Why does printing a HashMap directly shake the answer?
---
A `HashMap` does not promise to walk its keys in one fixed order. One run can show one order and the next run can show another. Even when the logic is correct, the line of expected output will not match. Both programs refuse to `println` the map for that reason.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Medium
3. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) — Easy
4. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
5. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Medium
6. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium
