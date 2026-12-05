---
title: Hashing
slug: hashing
section: dsa
description: Two sum with a map, the first unique character, and hash collisions.
tags: [hashmap, two-sum, frequency]
---

## Introduction

If you have to find one number in an array, you can walk from the start to the end. That walk is correct. It starts over from the beginning every time you ask a new question. A hash replaces that repetition with memory. Take the thing you saw once and make it a key. Next time, ask for the key. The map says whether the key is there, and it also gives the value that was stored with it. In Java, `HashMap` does this work. You do not write the hash function yourself. You use `put`, `get`, and `containsKey`.

This chapter asks three questions. In two sum, how do you remember a number by its index, and how do you ask whether the partner has already appeared? After counting the frequency of every character in a string, how do you find the first unique character? Why do you give extra memory in exchange for a fast lookup, and why do you not print the map directly?

The first array is `2, 7, 11, 15` and the target is `9`. `2 + 7` is the pair. Their indexes are `0` and `1`. The program prints `0,1`, not the values. The second array is `1, 2, 3` and the target is `7`. No two different numbers make `7`, so the program prints `none`. In the string `aabbc`, `a` appears twice, `b` appears twice, and `c` appears once. The first unique character from the left is `c`. The program prints that one character.

The key of a map and the value of a map are different words from the value of an array. In two sum the key of the map is a number from the array, and the value of the map is the index of that number. "Value" exists in both places. Keep them apart while you read, or you will treat an index as a number and a number as an index. The programs do not `println` the map. They build a string of indexes, or they print one character. There is no promise that the inner order of a `HashMap` stays the same on every run.

## 1. Remember what you saw

:::company
name: Swiggy
hi: Ek system jaise Swiggy restaurant id ko HashMap mein rakh kar partner id seedha poochh sakta hai. Yeh Swiggy ka internal id nahi hai.
en: A system like Swiggy could store a restaurant id in a HashMap and ask whether the partner id was already seen. This is not Swiggy's internal id.
:::

:::steps
title: Restaurant id already seen
subtitle: Like a Swiggy restaurant-id lookup in a HashMap
nodes: put 2 at 0 | need 7 | return 0,1
captions: key 2 | lookup | indexes
pill: ok | found
step: 1. First number | 2 is stored at index 0, and need 7 is not in the map yet | focus: 1
step: 2. Partner found | 7 needs 2, and the map returns the older index 0 | focus: 1
step: 3. put 2 at 0 | This node is put 2 at 0. Its role in the picture is key 2. | focus: 0
step: 4. return 0,1 | This node is return 0,1. Its role in the picture is indexes. | focus: 2
:::

The two-sum question is this: find two different indexes whose numbers add up to the target. There is no promise that the array is sorted. The pointers from both ends will not run straight here. The map remembers the original order.

### 1.1 Key to index

:::steps
title: Key to index
subtitle: Like a worked trace of Key to index
nodes: seen | Map<Integer, Integer> | 2 | 0
captions: start | check | result | edge
pill: ok | trace
step: 1. seen | The key is a number you have already seen. | focus: 0
step: 2. Map<Integer, Integer> | The value is the index of that number. | focus: 1
step: 3. 2 | If is at index , the map holds key and value . | focus: 2
step: 4. 0 | Later, if some partner asks for , says yes and returns index . | focus: 3
:::

`seen` is a `Map<Integer, Integer>`. The key is a number you have already seen. The value is the index of that number. If `2` is at index `0`, the map holds key `2` and value `0`. Later, if some partner asks for `2`, `containsKey` says yes and `get` returns index `0`. You do not walk the array from the start again.

The loop goes from left to right. The current index is `i` and the current number is `a[i]`. The partner you need is `target - a[i]`. Call it `need`. If `need` is already in the map, the pair is found. The value in the map is the older index. `i` is the new index. The method joins those two with a comma and builds a string. There is no space. The print is `0,1`, not `0, 1`.

`put` happens after the check. Ask first, then put the current number into the map. Reverse that and the current number will find itself. Suppose the array holds only `5` and the target is `10`. `need` is also `5`. If you `put` first and then ask, the map says `5` was found, and it is the `5` at this same index. There were not two different places. If the check comes first, `5` is not in the map yet, no pair is found, and then `5` is stored. The loop ends, and the answer is `none`. This case is not a print in this file. It is the reason for the order of the lines.

If there are two separate `5` values and the target is `10`, the first `5` is stored after its check. The second `5` finds the first one on its check. The two indexes are different. The pair is real. "Check first, then put" blocks the same index and does not block two copies. The samples in this chapter have no repeated number. The rule is still visible in the code.

### 1.2 Two sum

The first call is `2, 7, 11, 15`, target `9`. At `i = 0`, the number is `2` and `need` is `7`. The map is empty. `7` is not found. Store `2` with index `0`. At `i = 1`, the number is `7` and `need` is `2`. `2` is in the map, at index `0`. The method joins `0` and `1` and returns `0,1`. `11` and `15` are never stored in this call, because the pair has already been found. `main` prints this string.

The smaller index comes first because the earlier number was stored first and `i` is the later index. If the array were `7, 2` and the target were `9`, `7` would be stored first, then `2` would find it, and the string would still be the older index first and the new index second. The array in this file starts with `2`, so the print is `0,1`. The values `2` and `7` are not printed. The question is about place.

The second call is `1, 2, 3`, target `7`. At `i = 0`, the number is `1` and `need` is `6`. `6` is absent. Store `1` at index `0`. At `i = 1`, the number is `2` and `need` is `5`. `5` is absent. Store `2` at index `1`. At `i = 2`, the number is `3` and `need` is `4`. `4` is absent. Store `3` at index `2`. The loop ends. The method returns `none`. This is not `null`, and it is not `-1`. It is the word that `println` writes on the second line.

`1 + 2 + 3` is a sum of three numbers. The question is about two numbers. `1 + 2` is only `3`, `1 + 3` is only `4`, and `2 + 3` is only `5`. No pair is `7`, so `none` is correct. At the end the map holds three keys. There is no need to print them, because the answer is "no pair." The order of the keys inside does not change `none`.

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

The first line is indexes. `2` and `7` are at indexes `0` and `1`, and their sum is `9`. There is no space after the comma, because the code joins `","`. The second line is `none`. In `1, 2, 3` there is no pair for `7`. The map itself was not printed. If you add `println(seen)`, the order of the line can change with the JDK, and the expected output stops being certain.

## 2. Count then scan

:::company
name: Swiggy
hi: Ek system jaise Swiggy pehle har restaurant id ki ginti HashMap mein kare, phir pehli id chune jo ek baar aayi. Yeh Swiggy ka asli count nahi hai.
en: A system like Swiggy could count each restaurant id in a HashMap, then scan in order for the first id that appears once. This is not a real Swiggy count.
:::

:::steps
title: First id that appears once
subtitle: Like Swiggy counting restaurant ids before the scan
nodes: a x2 | b x2 | c x1
captions: skip | skip | first unique
pill: ok | answer c
step: 1. Full count | a twice, b twice, c once, and the first scan does not pick an answer | focus: 0
step: 2. String order | From the left, skip a and b, and the first letter with count 1 is c | focus: 1
step: 3. c x1 | This node is c x1. Its role in the picture is first unique. | focus: 2
:::

The unique-character question is different from two sum. There is no partner to find. The work is to count how many times each letter appeared, then to choose, from the left, the first letter that appeared only once.

### 2.1 Frequency

:::steps
title: Frequency
subtitle: Like a worked trace of Frequency
nodes: count | Map<Character, Integer> | aabbc | a
captions: start | check | result | edge
pill: ok | trace
step: 1. count | The value is the count of that character. | focus: 0
step: 2. Map<Character, Integer> | returns for a missing key. | focus: 1
step: 3. aabbc | makes the count , and writes it. | focus: 2
step: 4. a | The key is present now, the old count is , and the new count is . | focus: 3
:::

`count` is a `Map<Character, Integer>`. The key is a character. The value is the count of that character. The string is `aabbc`. The first `a` arrives. `a` is not in the map. `getOrDefault(c, 0)` returns `0` for a missing key. `0 + 1` makes the count `1`, and `put` writes it. The second `a` arrives. The key is present now, the old count is `1`, and the new count is `2`. A new `put` on the same key takes the place of the old value. That overwrite is what grows the count.

The same thing happens for `b`. The first time is `1`, the second time is `2`. `c` arrives only once, so its value stays `1`. After the loop the map holds three keys: `2` for `a`, `2` for `b`, and `1` for `c`. That is the work of the first scan. The answer is not decided in this scan. When you see the first `a`, you do not know that another `a` is still ahead. Calling it unique is too early.

`get` returns `null` for a missing key. Adding `1` to `null` is not a number, and the program crashes. `getOrDefault` treats that missing key as `0`, when you know the count is never stored as `null` on purpose. In this program every value is an `int` count. The first time is `0 + 1`, and after that the old count plus `1`. When a `char` becomes a map key it becomes a `Character`, and the count is an `Integer`. You do not need a separate boxing line. Java does that conversion.

A single scan can pull out "the first unique" only when you already know the whole part ahead. You do not. The count has to be complete. A set only says whether the letter was seen before. It does not say that the letter will be cancelled later. A count shows the cancel as a number: `2` means not unique, and `1` means unique.

### 2.2 First unique

The second loop walks the string from the left again, not the keys of the map. Index `0` holds `a`, the count is `2`, skip it. Index `1` holds `a` again, the count is `2`, skip it. Index `2` holds `b`, the count is `2`, skip it. Index `3` holds `b` again, the count is `2`, skip it. Index `4` holds `c`, the count is `1`. That is the first unique. `answer` is set to that character and `break` stops the loop. There is no need to look at the rest of the string, because "first" has already been found.

`answer` starts as `'?'`. That is a placeholder. If every letter in the whole string appeared two or more times, the second loop never changes `answer`, and `println` writes `?`. `aabb` would be such a string. The string in this file is `aabbc`, so `c` is found and `?` does not appear in the output. The placeholder exists so the variable is not left without a value. A `char` cannot be given `null`.

Do not choose "first" by iterating the map. A `HashMap` does not walk its keys in the order of the string. Today `c` might come first and tomorrow `a` might come first. `a` is not even unique, but there is no promise about order. The second loop holds the order of the string. It starts at index `0`, so the unique letter that is farthest left is the one that wins. In this string `c` is both the last letter and the first unique letter, because the letters before it have already repeated.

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

## 3. The trade

:::company
name: Swiggy
hi: Ek system jaise Swiggy HashMap se tez restaurant-id lookup le aur uske badle extra memory de. Yeh Swiggy ka server size nahi hai.
en: A system like Swiggy could trade extra memory for a fast restaurant-id lookup in a HashMap. This is not a claim about Swiggy's servers.
:::

:::steps
title: Fast lookup, extra memory
subtitle: Like a Swiggy HashMap used for restaurant-id lookup
nodes: Key | HashMap | Hit
captions: partner id | stored ids | no rescan
pill: ok | trade
step: 1. Ask the key | Check whether need is in the map, with no second scan of the array | focus: 0
step: 2. Extra room | Every id already seen can sit as an entry in the map | focus: 1
step: 3. Hit | This node is Hit. Its role in the picture is no rescan. | focus: 2
:::

A map feels fast because you do not walk the whole list again. That speed costs space. Learn the limit of both space and order, and then choose a hash.

### 3.1 Fast lookup

:::steps
title: Fast lookup
subtitle: Like a worked trace of Fast lookup
nodes: need | containsKey | get | HashMap
captions: start | check | result | edge
pill: ok | trace
step: 1. need | Two sum can be built without a map as well. | focus: 0
step: 2. containsKey | The outer index holds one number, the inner index looks to its right, and the sum is compared with the target. | focus: 1
step: 3. get | On four numbers that is fine. | focus: 2
step: 4. HashMap | Every new number is compared with the old numbers. | focus: 3
:::

Two sum can be built without a map as well. The outer index holds one number, the inner index looks to its right, and the sum is compared with the target. On four numbers that is fine. Every new number is compared with the old numbers. On a long array those compares grow fast. The map version asks one `need` at each index. `containsKey` and `get` look up that key. You do not scan the partner in the array yourself. A Java `HashMap` uses a hash inside, then confirms the key with `equals`. On an integer key the class already does that work. You do not need to write your own hash in this chapter.

"Fast" does not mean that one line of code will always look fast on a short list. On `2, 7, 11, 15` a nested loop also pulls out `0,1` at once. The difference shows up on the day when the array is long and you are searching for each number's partner from the start again and again. The pattern is this: when you need an exact key and you do not need order, a map fits. In two sum the partner is an exact number, `target - a[i]`. A hash fits for that reason.

A hash does not give sorted order. You cannot ask a map directly for "the next larger number after this one." That question is about order. The stack version of next greater comes later, because there you need "the next larger," not an exact partner. Here the partner of `2` for `9` is exactly `7`. An exact question belongs to a hash. Putting a hash on the wrong question makes the code a short name and leaves the answer wrong.

### 3.2 Extra memory

A map takes extra space. In two sum, the numbers you have already seen can sit as entries in the map, until a pair is found and the method returns. The first call returns early, so `11` and `15` are not stored. In the second call all three numbers are stored, because no pair is ever found. Nested loops have a few variables besides the array. They save that extra space and do more compares. A map saves compares and takes space. In an interview, say this trade: one walk, and the numbers already seen kept in extra memory.

In the frequency program the extra space has a different shape. The map holds one entry for each different character, not a copy of the whole string. In `aabbc` there are three entries, for five characters. The second scan does not build new memory. It reads the old count and uses the order of the string. There is a trade here too. One scan does not do the job, because the count can still change later. Two scans and one small map together pull out the first unique.

Do not hand the map to `System.out.println`. The order is not stable. A test can fail on that line without your logic being wrong. Build the answer you need yourself. In two sum that answer is a string of two indexes. In first unique that answer is one `char`. Both programs print exactly that. While debugging, do not make a full dump of the map into the expected output. `get` one key and look at it. That line is under your control.

> Remember this: do not print a HashMap directly, because the order is not stable. Two sum looks for the partner first, then stores the current number, and prints indexes in the shape `0,1`. First unique finishes the count first, then chooses the first count of `1` in the order of the string.

## 4. Collisions, load factor, and resize

:::company
name: IRCTC
hi: Ek system jaise IRCTC ek PNR ko chhote bucket number mein badal sakta hai, aur do PNR ek hi bucket mein ja sakte hain. Yeh IRCTC ka private hash nahi hai.
en: A system like IRCTC could turn a PNR into a small bucket number, and two PNRs can land in the same bucket. This is not IRCTC's private hash.
:::

:::steps
title: Two keys, one bucket
subtitle: Like IRCTC placing two PNRs in one bucket
nodes: Key 1 | Key 5 | Probe 2 | Size 8
captions: bucket 1 | same bucket | next free slot | after resize
pill: ok | load 0.75
step: 1. Key 1 | 1 % 4 is bucket 1 | focus: 0
step: 2. Key 5 and 9 | Both also fall in bucket 1, so the chain length is 3 | focus: 1
step: 3. Open address | Slot 1 is full, so 5 takes the next free slot 2 | focus: 2
step: 4. Resize | Before a fourth entry the capacity grows from 4 to 8 | focus: 3
:::

A hash does not promise that every key gets its own bucket. There are few buckets and there can be many keys. When two keys ask for the same bucket, that is a collision. A collision is not an error. Two direct ways to handle it are chaining and open addressing.

### 4.1 Chaining and open addressing

:::steps
title: Chaining and open addressing
subtitle: Like a worked trace of Chaining and open addressing
nodes: 4 | key % 4 | 1 | 5
captions: start | check | result | edge
pill: ok | trace
step: 1. 4 | Keep the length of a tiny table at . | focus: 0
step: 2. key % 4 | The keys , , and all give , because , , and are all . | focus: 1
step: 3. 1 | Three different keys, one bucket. | focus: 2
step: 4. 5 | With chaining, a bucket is a list, not a single slot. | focus: 3
:::

Keep the length of a tiny table at `4`. The bucket number is `key % 4`. The keys `1`, `5`, and `9` all give `1`, because `1 % 4`, `5 % 4`, and `9 % 4` are all `1`. Three different keys, one bucket. That is the collision.

With chaining, a bucket is a list, not a single slot. `1`, then `5`, then `9` join that same list. The lookup code first computes the bucket, then walks the list and uses `equals` to catch the right key. In this sample the length of bucket `1` is `3`. The other buckets are `0`. On average the list stays short when the table is large. In the worst case every key can fall into one list, and a lookup becomes `O(n)`. Average `put` and `get` are called `O(1)` because a good hash and a large table keep the list short. That `O(1)` is not a promise for every bad input.

Open addressing has no list. Each key sits directly in one slot of an array. If the slot is full, look at the next slot. That is called linear probing. Sample: key `1` is already sitting in slot `1`. Key `5` also asks for slot `1`. The slot is full, so look at index `(1 + 1) % 4`, which is `2`. Slot `2` is empty, so `5` sits there. The program prints that index `2`.

Probing has a new danger: delete. If you clear a slot to empty, the path to a later key breaks. `5` reached slot `2` because slot `1` looked full. If you erase `1` and mark slot `1` empty, the next search for `5` stops at slot `1` and says "not found". That is why open addressing needs a tombstone on delete, a mark that says "someone was here, keep looking". This file has no delete. In an interview, say the word tombstone.

Delete with chaining is direct. Remove the node from the list. The next bucket does not break. The extra memory is the list nodes. Open addressing does not build extra nodes, but the probe gets long when the table fills up. Both are average `O(1)` when the load stays under control. Both are worst `O(n)`.

### 4.2 Load factor and how Java's HashMap resizes

:::steps
title: Load factor and how Java's HashMap resizes
subtitle: Like a worked trace of Load factor and how Java's HashMap resizes
nodes: 4 | 3 / 4 | 0.75 | HashMap
captions: start | check | result | edge
pill: ok | trace
step: 1. 4 | The load factor is the ratio of filled entries to the length of the table. | focus: 0
step: 2. 3 / 4 | Three keys and a length of give a load of , which is . | focus: 1
step: 3. 0.75 | The default load factor of Java's is also . | focus: 2
step: 4. HashMap | That number is written in the public HashMap javadoc (https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html). | focus: 3
:::

The load factor is the ratio of filled entries to the length of the table. Three keys and a length of `4` give a load of `3 / 4`, which is `0.75`. The default load factor of Java's `HashMap` is also `0.75`. That number is written in the [public HashMap javadoc](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html). When the entries are about to pass this ratio, the table grows.

The rule in this demo is that same ratio, written with integers: the next entry resizes when `(n + 1) * 4 > cap * 3`. `n` is `3` and `cap` is `4`. The left side is `16` and the right side is `12`. `16 > 12`, so the capacity becomes `8`. The program prints `8` on the third line. It doubles because a `HashMap` keeps its capacity a power of two. On the new table every old key computes its bucket again. The old bucket numbers are not still correct, because the divisor of `%` changed.

A resize is `O(n)` work, because every entry moves once. It does not happen on every `put`. Many `put` calls keep a cheap average cost, and once in a while one `put` pays the resize bill. That average is called amortized `O(1)`. Amortized means: share one expensive call across the cheap calls that follow it. In an interview, do not say "every put is O(1)" unless you also say average or amortized. A bad hash, such as every key returning a `hashCode` of zero, makes the chain `O(n)`. Java uses chaining inside `HashMap`. This file does not copy the private source of `HashMap`. It shows the same two ideas on small counts.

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

The first line is the chain length. The second line is the open-addressing slot. The third line is the capacity after resize. Do not `println` a `HashMap`. Its order is not stable, and these three numbers do not come from its `toString`. These three numbers come from the arithmetic above.

> Keep this: a collision is two keys asking for one bucket. Chaining keeps a list. Open addressing looks for the next free slot, and a delete needs a tombstone. At a load factor of `0.75` the table doubles. Average `O(1)`, worst `O(n)`, and the resize is amortized.

## Complexity

On two sum with `2, 7, 11, 15` and target `9`, each index asks one `need` and does one `put`. Average `HashMap` get and put are `O(1)`, so the whole scan is average `O(n)` time. The numbers you have seen sit in the map, space `O(n)`. A nested scan is `O(n^2)` time and `O(1)` space. `containsKey` before `put` is required, or a lone `5` with target `10` becomes a false pair.

The frequency of `aabbc` is two scans, time `O(n)`. There are `k` distinct letters, here `3`, space `O(k)`. When the alphabet is fixed from `a` to `z`, `26` slots are `O(1)` space.

The collision chain of `1, 5, 9` in bucket `1` has length `3`. The average chain is short, so a lookup is `O(1)`. When every key falls in one chain, a lookup is `O(n)`. Open addressing gives the next slot `2`. At load `0.75` the capacity grows from `4` to `8`. A resize is `O(n)`, and across many puts it is amortized `O(1)`. The public javadoc writes this same default.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Two sum with a map | `O(n) average` | `O(n)` | One scan. A worst hash is `O(n)` per lookup. |
| Two sum with loops | `O(n^2)` | `O(1)` | Every pair. No extra map. |
| Frequency, then scan | `O(n)` | `O(k)` | Two walks. `k` distinct keys. Do not print the map directly. |
| Chaining lookup | `O(1) average, O(n) worst` | `O(n)` | The list nodes. The list stays short when the load is under control. |
| Open addressing | `O(1) average, O(n) worst` | `O(n)` | The probe. A delete needs a tombstone, or a later key breaks. |
| Resize at 0.75 | `O(n), amortized O(1)` | `O(n)` | The capacity doubles. Old buckets are computed again. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Two Sum](https://leetcode.com/problems/two-sum/). A map is average `O(n)`. Do not pair an index with itself. Two copies of one value are allowed.
2. [Group Anagrams](https://leetcode.com/problems/group-anagrams/). A count key is `O(nk)`. A sort key is `O(nk log k)`. An empty string is its own group.
3. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). Counts are `O(n)`, then a heap is `O(n log k)`. The order of ties can differ.
4. [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/). A set is average `O(n)`. Start only at a number whose `x - 1` is missing.
5. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/). The frequency of a prefix sum is `O(n)`. Forgetting a zero or a negative prefix gives a wrong count.
6. [First Unique Character](https://leetcode.com/problems/first-unique-character-in-a-string/). Two scans are `O(n)`. When no character is unique, return `-1`.
7. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/). A set is average `O(n)` time and `O(n)` space. A sort is `O(n log n)` time and can be `O(1)` extra.
8. [Design HashMap](https://leetcode.com/problems/design-hashmap/). Write the chaining yourself. Say the bill for a collision and a resize.
## Summary

- **1. Remember what you saw.** The two-sum question is this: find two different indexes whose numbers add up to the target.
- **2. Count then scan.** The unique-character question is different from two sum.
- **3. The trade.** A map feels fast because you do not walk the whole list again.
- **4. Collisions, load factor, and resize.** A hash does not promise that every key gets its own bucket.
- a collision is two keys asking for one bucket. Chaining keeps a list. Open addressing looks for the next free slot, and a delete needs a tombstone. At a load factor of `0.75` the table doubles. Average `O(1)`, worst `O(n)`, and the resize is amortized.
## Practice Questions

1. On `2, 7, 11, 15` and target `9`, whose `need` becomes `7` first, and when is the answer `0,1` returned?

:::answer
Start from `2, 7, 11, 15`, `9`, `need`, `7`. Ask first, then put the current number into the map. Reverse that and the current number will find itself. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why is `containsKey` before `put`? On a lone `5` and target `10`, why does the reverse order turn the same index into a pair?

:::answer
Start from `containsKey`, `put`, `5`, `10`. Ask first, then put the current number into the map. Reverse that and the current number will find itself. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why is `1, 2, 3` with target `7` equal to `none`? Why is the sum of all three, `6`, not the answer to this question?

:::answer
Start from `1, 2, 3`, `7`, `none`, `6`. Ask first, then put the current number into the map. Reverse that and the current number will find itself. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. In the first scan of `aabbc`, how does the value of `a` go from `1` to `2`, and why does `getOrDefault` return `0`?

:::answer
Start from `aabbc`, `a`, `1`, `2`. The value is the count of that character. `getOrDefault(c, 0)` returns `0` for a missing key. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does the second loop not walk the keys of the map? How does the order of the string make the first unique certain?

:::answer
Start from the sample in the question. Do not choose "first" by iterating the map. A `HashMap` does not walk its keys in the order of the string. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. When would `'?'` appear in the output, and why is it not printed for `aabbc`?

:::answer
Start from `'?'`, `aabbc`. If every letter in the whole string appeared two or more times, the second loop never changes `answer`, and `println` writes `?`. The string in this file is `aabbc`, so `c` is found and `?` does not appear in the output. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. What extra thing does a map take in exchange for a fast lookup, and why does printing it directly shake the answer?

:::answer
Start from the sample in the question. In two sum, how do you remember a number by its index, and how do you ask whether the partner has already appeared? After counting the frequency of every character in a string, how do you find the first unique character? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `HashPractice.java`. Match the public class to the file name. The first method is two sum. Keep the array `3, 1, 4` and the target `5`. `3` will be stored first, at index `0`. `1` will be stored after that, at index `1`. When `4` arrives, `need` is `1`, which sits at index `1`. The method should return `1,2`, with no space. Another call, `1, 2, 3` with target `10`, should return `none`, because none of `1 + 2`, `1 + 3`, and `2 + 3` is `10`. Always `put` after the check. Do not print the map.

The second part is first unique. Keep the string `swiss`. `s` appears three times, `w` appears once, and `i` appears once. The first unique from the left is `w`, because the first `s` has already repeated and `w` comes before `i`. Build the full count first, then look at the string from the left. `main` should print three lines: `1,2`, then `none`, then `w`. Do not put quotes on the character. `println` will write one character by itself.

## Q&A

:::qa
Why does the map in two sum remember a number by its index?
---
The question is a sum of values, but the print asks for indexes. The sum of `2` and `7` is `9`, and the program writes `0,1`. The key of the map is the number, and the value of the map is the place of that number. The partner is `target - a[i]`. If that key is already present, the older index is found, and the current `i` is the second index.

The array was not assumed to be sorted. The pointers from both ends cannot run straight here. The map remembers the original order. A nested loop can also pull out the correct indexes. The map asks for each number's partner without scanning the array again.
:::

:::qa
What breaks if you put before containsKey?
---
The current number enters the map, and then you search for that same number as a partner. If the target is double that number, `need` is the current number itself. The map says yes, but there is no second place. A lone `5` with target `10` becomes a false pair.

The code asks for `need` first, while the current number is not in the map yet. Then it calls `put`. If there are two separate `5` values, the first one has already been stored and the second one finds it. That same order blocks the same index and accepts two copies. The samples in this file have no repeat, but the order of the lines is what protects you.
:::

:::qa
Why does the string run twice for the first unique?
---
The first time you count. When the first `a` arrives, another `a` is still ahead. Calling it unique is too early. Once the full count exists, the value of `a` is `2`, the value of `b` is `2`, and the value of `c` is `1`. Only then is the meaning of "once" certain.

The second time you read the string from the left, not the map. "First" is the order of the string. The order of a `HashMap` is not the order of the string. If you walk the keys, `c` can come first or it can come later. A scan from index `0` skips `a` and `b` and stops on `c`. That is what gets printed.
:::

:::qa
Why does getOrDefault take 0 here?
---
The first time a letter arrives, its key is not in the map at all. `get` returns `null` for it. Adding `1` to `null` is a crash, because `null` is not a number. `getOrDefault(c, 0)` treats a missing key as `0`. `0 + 1` makes the first count `1`.

The second time the key is present, so the default is not used. The old count is found and `1` is added to it. `put` writes the new count in place of the old value of the same key. The values in this program are not `null` on purpose. They are always a count.
:::

:::qa
Why does printing a HashMap directly shake the answer?
---
A `HashMap` does not promise to walk its keys in one fixed order. One run can show one order and the next run can show another. Even when the logic is correct, the line of expected output will not match. Both programs refuse to `println` the map for that reason.

Two sum builds its own string: the older index, then a comma, then the new index. First unique prints one `char` that the second scan chose. Both lines are under the control of your code. While debugging, do not dump the whole map either. `get` one key and look at it.
:::

:::qa
What is the trade of extra memory with a fast lookup?
---
A map keeps the numbers or letters already seen in a separate place. In two sum every number already seen can be one entry, until a pair is found and the method returns. Nested loops do not keep those extra entries. They compare inside the inner loop. On a short array both give an answer at once. On a long array the map removes the repeated scan and takes space.

A frequency map does not keep a copy of the whole string. It keeps one count for each different character. `aabbc` has three entries. The second scan does not ask for new space. This trade is right for a question with an exact key. On an order question such as "the next larger number," a hash by itself will not give the order.
:::
