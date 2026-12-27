---
title: Hashing
slug: hashing
section: dsa
description: Two sum with a map, first unique character, collisions with Java HashMap treeified bins, and HashSet.
tags: [hashmap, two-sum, frequency]
---

## Why it matters

To find a number in an array, you can walk from start to end, yet every new question repeats that same walk. Hashing replaces that repetition with memory: turn what you see into a key, and next time ask the map whether that key is present along with its stored value. In Java, `HashMap` handles this for you—no need to write a hash function yourself, just use `put`, `get`, and `containsKey`.

This chapter asks three questions: in Two Sum, how do you remember each number's index and check whether its partner has already appeared; after counting frequencies, how do you find the first unique character; and why do you trade extra memory for fast lookup without printing the map directly?

## Definition

A hash map stores a value under a key, and `containsKey` and `get` answer in expected constant time. Two Sum remembers each value's index as it walks, checking whether `target - current` has already been seen.

A collision happens when two keys land in the same bucket, though chaining still finds the right key; the load factor measures how full the table gets before it resizes.

As a quick example, on `{2, 7}` with target `9`, `2` is stored first so when `7` arrives the needed `2` is already there, returning indexes `0,1`.

:::diagram
title: Two keys, one bucket
caption: This is a 4-bucket teaching table, not Java's HashMap algorithm. The bucket is the first letter's code modulo 4. java and jar both land in bucket 2 and form a chain. map sits alone in bucket 1.
lane: bucket 0 empty
lane: bucket 1 | map
lane: bucket 2 | java | jar
lane: bucket 3 empty
:::

## Example

Brute means the first slow approach—here, checking every pair in Two Sum for `O(n²)` time and `O(1)` extra space. Better means counting the steps by storing seen values in a map so each index does one lookup and one insert. Optimal means naming the tight family: expected `O(n)` time and `O(n)` extra space for the map, which is the price of skipping the second loop. First Unique Character makes the same trade—count in one pass, then scan for the first count of `1`.

### 1. Remember what you saw

The Two Sum problem asks for two different indexes whose numbers add up to the target. Because the array is not guaranteed to be sorted, two pointers from opposite ends will not work directly, whereas a map remembers the original indexes.

#### 1.1 Two sum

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

#### 2.1 First unique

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

The output is a single character without quotes: in `aabbc`, `a` and `b` each appear twice while `c` appears once, so `c` is the first unique letter from the left. The map itself is not printed, and `?` is not printed because a unique letter was found.

### 3. The trade

A map feels fast because you avoid walking the list again, yet that speed costs memory—so understand both space and order limits before choosing a hash.

#### 3.1 Extra memory

> Remember this: do not print a `HashMap` directly, because its bucket iteration order is neither sorted nor guaranteed (it can shift on resize or across runs). Two sum looks for the partner first (`containsKey` before `put`), then stores the current number, and prints indexes in the shape `0,1`. First unique finishes the count first, then chooses the first count of `1` in the order of the string.

### 4. Collisions, load factor, and resize

A hash does not promise that every key gets its own bucket; when two keys ask for the same bucket, that is a collision. Java's `HashMap` handles collisions with **separate chaining** (linked lists per bucket, which in Java 8+ convert into balanced red-black tree bins when a bucket reaches 8 entries **and** table capacity is `>= 64` for `Comparable` keys; otherwise the table resizes instead), **not** open addressing.

#### 4.1 Chaining vs. open addressing

In a table of length `4`, the bucket is `key % 4`, so keys `1`, `5`, and `9` all land in bucket `1`—that is a collision. Separate chaining keeps them in bucket `1`, whereas open addressing (linear probing, shown in the `slot[]` array below) is a different strategy used in some other hash tables that probes forward for the next empty slot.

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

> Keep this: a collision is two keys asking for one bucket. Java `HashMap` uses separate chaining (plus balanced tree bins in Java 8+ for `Comparable` keys once a bucket hits 8 entries and `capacity >= 64`, giving `O(log n)` worst case instead of `O(n)`), **not** open addressing. Open addressing looks for the next free slot and needs a tombstone on delete. At a load factor of `0.75` the table doubles, so average lookup is `O(1)` and resizing is amortized.

### 5. HashSet and equals/hashCode

A `HashSet` is like a club guest list: you only ask whether a value is inside (`contains`) without attaching a second value to it. Under the hood, `HashSet` is backed by a `HashMap`, so `add` and `contains` also run in expected `O(1)` time.

#### 5.1 The equals and hashCode contract

Think of `hashCode()` as the building floor and `equals()` as checking the exact apartment door. If two keys are equal according to `equals()`, they **must** return the same `hashCode()`; otherwise `HashMap` and `HashSet` look in the wrong bucket and fail to find an equal key. (When overriding one on a custom class, always override both.)

```java HashSetDemo.java run
import java.util.HashSet;
import java.util.Set;
public class HashSetDemo {
    public static void main(String[] args) {
        // HashSet tracks unique values in expected O(1) time
        Set<Integer> seen = new HashSet<>();
        seen.add(3);
        seen.add(7);
        seen.add(3);
        System.out.println(seen.size());
        System.out.println(seen.contains(7));
    }
}
```

**Expected output**

```output
2
true
```

## Dry run

On `{2, 7, 11, 15}` with target `9`, index `0` stores `2`, and at index `1` the needed `2` is already in the map at index `0`, printing `0,1`. On `{1, 2, 3}` with target `7`, no partner is found, printing `none`. `FirstUnique` counts `"aabbc"` (`a:2, b:2, c:1`) and prints `c`. `CollisionDemo` models a separate-chaining bucket count (`3`), a separate open-addressing linear probe (`2`, not used by Java `HashMap`), and a `0.75` load-factor resize (`8`). `HashSetDemo` adds `3`, `7`, and duplicate `3`, printing size `2` and `true`.

## Common mistakes

- Printing the whole map. Its bucket iteration order is neither sorted nor guaranteed, so it is not part of the answer.
- Storing the index before the lookup in two sum, which can pair a value with itself (always store it after the lookup).
- Using a count table and then assuming key order is the string order. Scan the string for the first unique.
- Treating a collision as a wrong answer. The chain exists so the right key is still found.

## Summary

- **1. Remember what you saw.** Two Sum stores `value -> index` and uses lookup-before-store order (`containsKey` before `put`) so a value never pairs with itself.
- **2. Count then scan.** First Unique counts frequencies in one pass, then scans the original string for the first count of `1`.
- **3. The trade.** A map trades `O(n)` extra space for expected `O(1)` lookup, and its bucket iteration order is neither sorted nor guaranteed.
- **4. Collisions, load factor, and resize.** Java `HashMap` uses separate chaining (with balanced tree bins for `Comparable` keys when `capacity >= 64`, giving `O(log n)` worst case instead of `O(n)`) and doubles at load factor `0.75`.
- **5. HashSet and contract.** `HashSet` checks membership in expected `O(1)` time, and equal keys must share the same `hashCode`.

## Practice

1. On a new array `{3, 2, 4}` with target `6`, what does Two Sum return, and why does `3` not pair with itself?

:::answer
**Answer:** It returns `1,2` (values `2` and `4`). When `3` arrives at index `0`, the map is empty so `need = 3` misses, and only then is `3 -> 0` stored; later `2` and `4` form `6`.

```java Dsa09Q1.java run
import java.util.HashMap;
import java.util.Map;
public class Dsa09Q1 {
    public static void main(String[] args) {
        // 3 does not self-pair; 2 and 4 at indexes 1 and 2 sum to 6
        int[] a = {3, 2, 4};
        int target = 6;
        Map<Integer, Integer> seen = new HashMap<>();
        String answer = "none";
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) {
                answer = seen.get(need) + "," + i;
                break;
            }
            seen.put(a[i], i);
        }
        System.out.println(answer);
    }
}
```

**Expected output**

```output
1,2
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
The sum checks values, while the output asks for indexes. `2 + 7 = 9` prints `0,1`. The key is the number, the value is its index, and the partner is `target - a[i]`.
:::

:::qa
What breaks if you put before containsKey?
---
The current number enters the map first, so if `target` is double that number, `need` matches itself. A lone `5` with target `10` falsely becomes `0,0`.
:::

:::qa
Why does the string run twice for the first unique?
---
The first pass counts frequencies; only after the full count exists do we know which letter appeared once, and the second pass picks the earliest one in string order.
:::

:::qa
Why does getOrDefault take 0 here?
---
A missing key returns `null` from `get`, and `null + 1` crashes. `getOrDefault(c, 0)` treats a missing key as `0`, making the first count `1`.
:::

:::qa
Why does printing a HashMap directly shake the answer?
---
`HashMap` iteration follows internal buckets, so key order is neither sorted nor guaranteed (it can change on resize or across runs) and `println(map)` can fail exact output checks.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
2. [Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Medium
3. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) — Easy
4. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
5. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Medium (later, after ch15 heap)
6. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium (prefix-sum + HashMap)
