---
title: Hashing
slug: hashing
section: dsa
description: Two sum with a map, and the first character that appears once.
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
step: 1. First number | 2 is stored at index 0, and need 7 is not in the map yet
step: 2. Partner found | 7 needs 2, and the map returns the older index 0
:::

The two-sum question is this: find two different indexes whose numbers add up to the target. There is no promise that the array is sorted. The pointers from both ends will not run straight here. The map remembers the original order.

### 1.1 Key to index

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
        // verified sample for this note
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
step: 1. Full count | a twice, b twice, c once, and the first scan does not pick an answer
step: 2. String order | From the left, skip a and b, and the first letter with count 1 is c
:::

The unique-character question is different from two sum. There is no partner to find. The work is to count how many times each letter appeared, then to choose, from the left, the first letter that appeared only once.

### 2.1 Frequency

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
        // verified sample for this note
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
step: 1. Ask the key | Check whether need is in the map, with no second scan of the array
step: 2. Extra room | Every id already seen can sit as an entry in the map
:::

A map feels fast because you do not walk the whole list again. That speed costs space. Learn the limit of both space and order, and then choose a hash.

### 3.1 Fast lookup

Two sum can be built without a map as well. The outer index holds one number, the inner index looks to its right, and the sum is compared with the target. On four numbers that is fine. Every new number is compared with the old numbers. On a long array those compares grow fast. The map version asks one `need` at each index. `containsKey` and `get` look up that key. You do not scan the partner in the array yourself. A Java `HashMap` uses a hash inside, then confirms the key with `equals`. On an integer key the class already does that work. You do not need to write your own hash in this chapter.

"Fast" does not mean that one line of code will always look fast on a short list. On `2, 7, 11, 15` a nested loop also pulls out `0,1` at once. The difference shows up on the day when the array is long and you are searching for each number's partner from the start again and again. The pattern is this: when you need an exact key and you do not need order, a map fits. In two sum the partner is an exact number, `target - a[i]`. A hash fits for that reason.

A hash does not give sorted order. You cannot ask a map directly for "the next larger number after this one." That question is about order. The stack version of next greater comes later, because there you need "the next larger," not an exact partner. Here the partner of `2` for `9` is exactly `7`. An exact question belongs to a hash. Putting a hash on the wrong question makes the code a short name and leaves the answer wrong.

### 3.2 Extra memory

A map takes extra space. In two sum, the numbers you have already seen can sit as entries in the map, until a pair is found and the method returns. The first call returns early, so `11` and `15` are not stored. In the second call all three numbers are stored, because no pair is ever found. Nested loops have a few variables besides the array. They save that extra space and do more compares. A map saves compares and takes space. In an interview, say this trade: one walk, and the numbers already seen kept in extra memory.

In the frequency program the extra space has a different shape. The map holds one entry for each different character, not a copy of the whole string. In `aabbc` there are three entries, for five characters. The second scan does not build new memory. It reads the old count and uses the order of the string. There is a trade here too. One scan does not do the job, because the count can still change later. Two scans and one small map together pull out the first unique.

Do not hand the map to `System.out.println`. The order is not stable. A test can fail on that line without your logic being wrong. Build the answer you need yourself. In two sum that answer is a string of two indexes. In first unique that answer is one `char`. Both programs print exactly that. While debugging, do not make a full dump of the map into the expected output. `get` one key and look at it. That line is under your control.

> Remember this: do not print a HashMap directly, because the order is not stable. Two sum looks for the partner first, then stores the current number, and prints indexes in the shape `0,1`. First unique finishes the count first, then chooses the first count of `1` in the order of the string.

## Practice Questions

1. On `2, 7, 11, 15` and target `9`, whose `need` becomes `7` first, and when is the answer `0,1` returned?
2. Why is `containsKey` before `put`? On a lone `5` and target `10`, why does the reverse order turn the same index into a pair?
3. Why is `1, 2, 3` with target `7` equal to `none`? Why is the sum of all three, `6`, not the answer to this question?
4. In the first scan of `aabbc`, how does the value of `a` go from `1` to `2`, and why does `getOrDefault` return `0`?
5. Why does the second loop not walk the keys of the map? How does the order of the string make the first unique certain?
6. When would `'?'` appear in the output, and why is it not printed for `aabbc`?
7. What extra thing does a map take in exchange for a fast lookup, and why does printing it directly shake the answer?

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
