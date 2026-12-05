---
title: Strings
slug: strings
section: dsa
description: Character frequency and an anagram check with a 26-slot count.
tags: [strings, anagram, frequency]
---

## Introduction

A string is a line of characters. You already know `length` and `charAt`. In this course the question is often: how many times did each letter appear, and do two words hold the same letters? You can sort and compare. On a small alphabet there is a cheaper array. Twenty-six slots. One slot, one letter.

This chapter asks three questions. Why are `a` through `z` turned into numbers `0` through `25`, and how does one word fall into that array? What does anagram mean, and why is plus then minus on one array enough? When do these `26` slots break, and when is a map safer?

There are two programs. The first word is `aabbc`. `a` twice, `b` twice, `c` once. The second accepts `listen` and `silent` as the same, and rejects `rat` and `car`. Both programs assume only lowercase English letters. Do not send a capital yet. That limit will be clear at the end.

This count will later feel like a small sibling of hashing. You do not need a `HashMap` yet. When the alphabet is fixed, an array is direct and fast. Take that in hand first.

A system like Zomato could use the same count on a dish name: how many times each letter appears, and whether two dish names are the same letters in a different order. The dishes in the programs are ordinary English words, not a live menu.

## 1. A count of letters

:::company
name: Zomato
hi: Ek system jaise Zomato dish name ke letters ki ginti 26 slots mein rakh sakta hai aur order ko bhool sakta hai. Yeh Zomato ka search code nahi hai.
en: A system like Zomato could count the letters in a dish name with 26 slots and ignore the order of those letters. This is not Zomato's search code.
:::

:::steps
title: Letter counts
subtitle: Like Zomato keeping a count of every letter in a dish name
nodes: a | b | c
captions: 2 | 2 | 1
pill: ok | 26 slots
step: 1. Slot | letter minus a, and a sits at index 0 | focus: 0
step: 2. aabbc | a twice, b twice, c once | focus: 2
step: 3. The rest | A letter that never arrived stays at zero | focus: 2
step: 4. b | This node is b. Its role in the picture is 2. | focus: 1
:::

Frequency means a count. Forget the order of the letters. Remember only who arrived how many times. Order is not needed later for the anagram either.

### 1.1 26 slots

:::steps
title: 26 slots
subtitle: Like a worked trace of 26 slots
nodes: 26 | a | z | new int[26]
captions: start | check | result | edge
pill: ok | trace
step: 1. 26 | There are lowercase English letters from to . | focus: 0
step: 2. a | A letter that never arrived keeps a count of . | focus: 1
step: 3. z | You do not need to fill in advance. | focus: 2
step: 4. new int[26] | How does the index come from the letter? | focus: 3
:::

There are `26` lowercase English letters from `a` to `z`. `new int[26]` builds `26` rooms for them. Index `0` means `a`. Index `1` means `b`. Index `25` means `z`. New `int` slots start at `0`. A letter that never arrived keeps a count of `0`. You do not need to fill `0` in advance.

How does the index come from the letter? A `char` is a number on the inside. `'b'` sits one past `'a'`. `'c'` sits two past. So `letter - 'a'` is that letter's slot. `'a' - 'a'` is `0`. `'b' - 'a'` is `1`. `'c' - 'a'` is `2`. This math can look odd. It is only a shift of the zero point. We treat `'a'` as zero so it matches the start of the array.

```text
count[letter - 'a']++;
```

Why an array, and not a list? The number of slots is known in advance. It will not grow. You reach that slot in `O(1)`, because the index comes from arithmetic. No search. No sort. One letter, one increment. If the word length is `n`, the whole count is one loop, `O(n)`. The extra space is `26`. It does not grow with `n`. On a fixed alphabet the space is `O(1)`, even if the word has a hundred thousand letters. There are only `26` rooms.

This `O(1)` breaks when the alphabet is not fixed. The last section will say that. The promise for now is: only `a` through `z`.

The nodes `a`, `b`, and `c` with captions `2`, `2`, and `1` are the used rooms of that array for the word `aabbc`. A system like Zomato could keep a dish name in the same 26 rooms and ignore the order of the letters. The rest of the rooms stay zero.

### 1.2 Read a word

The word is `aabbc`. The loop runs from `i = 0` up to `length`. `charAt(i)` gives the letter at that place. A string has a `length()` method, not the field that an array has. Forgetting the parentheses is a compile error. That Java core difference is still alive here.

At `i = 0`, `'a'`. `count[0]` becomes one. At `i = 1`, `'a'` again. `count[0]` becomes two. At `i = 2`, `'b'`. `count[1]` is one. At `i = 3`, `'b'` again. `count[1]` is two. At `i = 4`, `'c'`. `count[2]` is one. The other slots stay `0`. The program prints only the first three slots. Those are `a`, `b`, and `c`. The output is `2`, `2`, `1`.

Why three separate lines? So you can read each letter's count apart from the others. A string `"2 2 1"` would also be correct, but the style of this course is one value, one line. `println` does that.

If the word is empty, the loop does not run even once. All three prints stay `0`. That is not a crash. An empty word has no letter. The count should be zero. `charAt` falls on an empty string only if you read `0`. The loop condition `i < s.length()` saves you from that. When the length is zero, the body does not run.

```java CharFreq.java run
public class CharFreq {
    public static void main(String[] args) {
        // lesson sample
        String s = "aabbc";
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        System.out.println(count[0]);
        System.out.println(count[1]);
        System.out.println(count[2]);
    }
}
```

**Expected output**

```output
2
2
1
```

The word is `aabbc`. `count[0]` is the letter `a`, twice. `count[1]` is the letter `b`, twice. `count[2]` is the letter `c`, once. The other `23` slots are zero. The program does not print them.

## 2. Anagrams

:::company
name: Zomato
hi: Ek system jaise Zomato do dish names ko same maan sakta hai jab letter counts match karein, chahe spelling ka order alag ho. Yeh Zomato ka menu rule nahi hai.
en: A system like Zomato could treat two dish names as the same letters when the counts match, even if the order of letters differs. This is not a Zomato menu rule.
:::

:::steps
title: Plus then minus
subtitle: Like Zomato matching the letter counts of two dish names
nodes: l | i | s | t | e | n
captions: slot | slot | slot | slot | slot | slot
pill: ok | all zero
step: 1. First name | Plus one in each letter's slot | focus: 2
step: 2. Second name | Minus one in that same slot | focus: 1
step: 3. Anagram | True when every slot is left at zero | focus: 2
step: 4. l | This node is l. Its role in the picture is slot. | focus: 0
step: 5. t | This node is t. Its role in the picture is slot. | focus: 3
step: 6. e | This node is e. Its role in the picture is slot. | focus: 4
step: 7. n | This node is n. Its role in the picture is slot. | focus: 5
:::

An anagram means two strings hold the same letters, in the same counts, in any order. Places can change. An extra letter cannot arrive. A letter cannot go missing.

### 2.1 Same letters

:::steps
title: Same letters
subtitle: Like a worked trace of Same letters
nodes: listen | silent | l, i, s, t, e, n | rat
captions: start | check | result | edge
pill: ok | trace
step: 1. listen | Read and in different orders. | focus: 0
step: 2. silent | Only the line is shuffled. | focus: 1
step: 3. l, i, s, t, e, n | In and , and look common. | focus: 2
step: 4. rat | Length is the first gate. | focus: 3
:::

Read `listen` and `silent` in different orders. Both have `l, i, s, t, e, n` once each. No double, no absence. Only the line is shuffled. That is an anagram. In `rat` and `car`, `a` and `r` look common. Even so, `rat` has `t` and `car` has `c`. The counts do not match. That is not an anagram.

Length is the first gate. Different lengths cannot be an anagram, because the total count of letters differs. `isAnagram` returns `false` at the start when `a.length() != b.length()`. This is not only a shortcut. The loop below runs only up to `a.length()` and reads `b.charAt(i)` at that same `i`. If `b` is shorter, that read crashes. If `b` is longer, the final extra letters are never subtracted. The length check stops both kinds of damage. On different lengths, a direct `false` is also the right answer.

The same length does not mean an anagram. `rat` and `car` have the same length, and they are still different. Length is only the first sieve. The count inside is the second sieve. You need both.

You can also compare by sorting. Put the letters of both words in order, then see whether the strings are equal. That is also correct. A sort sits near `O(n log n)`. A count finishes in one loop, on a fixed alphabet. That is why this chapter uses a count. The sort path is not wrong. This chapter is showing a smaller bill.

A system like Zomato could ask whether two dish names are anagrams of each other: same letters, same counts, any order. `listen` and `silent` pass. `rat` and `car` fail. That is the lesson, not a menu rule.

### 2.2 Plus then minus

One array handles both words. A letter from the first word does `+1` in its slot. The letter at the same index from the second word does `-1`. A different order does not change the end. Plus and minus look at the total, not the position.

On `listen` and `silent`, every letter is plus once and minus once. The two strings do not always hold the same letter at the same `i`. That does not matter. `l` is at the start of the first string and in the middle of the second. The slot does not care about position. At the end every slot is `0`. The loop `for (int c : count)` finds no non-zero. The method returns `true`.

On `rat` and `car`, `r` is plus, then `c` is minus. `a` is plus, `a` is minus, and `a` returns to `0`. `t` is plus, `r` is minus. Now `r` is back at `0`, but `t` is stuck at one and `c` is stuck at minus one. One non-zero is enough. The method returns `false`. The whole array must be zero. One leftover letter breaks the anagram.

```text
count[a.charAt(i) - 'a']++;
count[b.charAt(i) - 'a']--;
```

Two separate arrays would also work. The frequency of the first word, the frequency of the second, then a slot-by-slot compare. That is also correct. Plus-minus folds that compare into one array. Less memory, fewer loops. The idea is a little deeper, so the trace above is necessary. First run `rat` and `car` on paper with only `a, c, r, t` instead of all `26`. You do not need to write the full `26`. A slot that was never touched stays zero.

The nodes `l | i | s | t | e | n` are those letter slots. After plus and minus on an anagram, each of them is zero. A dish-name check in a system like Zomato could use the same row.

`println` writes a boolean as `true` or `false`, not as `1` or `0`. Those are the words in the output. Do not hunt for quotes as if they were strings. `println` does not add quotes.

```java AnagramCheck.java run
public class AnagramCheck {
    static boolean isAnagram(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        for (int c : count) if (c != 0) return false;
        return true;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(isAnagram("listen", "silent"));
        System.out.println(isAnagram("rat", "car"));
    }
}
```

**Expected output**

```output
true
false
```

The first line is `listen` and `silent`. Same letters, same counts. It is an anagram. The second line is `rat` and `car`. `t` and `c` do not match. It is not an anagram.

## 3. Limits

:::company
name: Zomato
hi: Ek system jaise Zomato sirf a se z ke dish letters pe 26 slots use kare, aur mixed text pe map safer maan le. Yeh Zomato ka text stack nahi hai.
en: A system like Zomato could use 26 slots only for dish letters from a to z, and a map when the name mixes other characters. This is not Zomato's text stack.
:::

:::steps
title: Alphabet promise
subtitle: Like Zomato keeping an array for a to z and a map for the rest
nodes: a–z | A | map
captions: 26 slots | out of range | any key
pill: warn | lowercase
step: 1. Lowercase letter | letter minus a is a direct slot | focus: 0
step: 2. Capital A | The index falls outside 0 to 25 and the array crashes | focus: 1
step: 3. Map | An unknown character becomes a new key | focus: 2
:::

This array stands on a promise. If the promise breaks, the array goes to the wrong slot, or it falls outright. Failing to recognize the promise is the limit of this tool.

### 3.1 Lowercase only here

:::steps
title: Lowercase only here
subtitle: Like a worked trace of Lowercase only here
nodes: 'A' - 'a' | A | 0 | 25
captions: start | check | result | edge
pill: ok | trace
step: 1. 'A' - 'a' | Capital sits before lowercase in the encoding. | focus: 0
step: 2. A | The difference is negative, or at least outside through . | focus: 1
step: 3. 0 | The program does not return . | focus: 2
step: 4. 25 | is not an allowed input for this method. | focus: 3
:::

`'A' - 'a'` is not zero. Capital `A` sits before lowercase `a` in the encoding. The difference is negative, or at least outside `0` through `25`. `count[negative]` crashes. An `ArrayIndexOutOfBoundsException` arrives. The program does not return `false`. It falls in the middle. `"Listen"` is not an allowed input for this method.

A space, a digit, and a comma are also outside. `'1' - 'a'` does not fall inside the `26` slots either. The words in this chapter are clean: `aabbc`, `listen`, `silent`, `rat`, `car`. No space, no capital. When you try it yourself, keep this style first.

If the problem says case does not matter, first turn both strings into lowercase letters, then run this array. That is a separate step. This code does not have that step. Do not quietly assume it. `equals` also hears case. The count here will hear case too, and it can fall on a capital.

If both strings are empty, the lengths match, the loop does not run, every slot is zero, and the answer is `true`. You can treat two empty strings as an anagram. No letters, so no difference. This edge case comes out of the method's rule. It did not need a separate write-up.

### 3.2 When a map is safer

:::steps
title: When a map is safer
subtitle: Like a worked trace of When a map is safer
nodes: HashMap | 26 | n | O(n)
captions: start | check | result | edge
pill: ok | trace
step: 1. HashMap | Take a map when you do not know which characters will arrive. | focus: 0
step: 2. 26 | A keeps, as the key, the character that actually appeared. | focus: 1
step: 3. n | It does not need the promise of . | focus: 2
step: 4. O(n) | A digit, a space, a letter outside this alphabet, or an emoji, whatever arrives, can become an entry. | focus: 3
:::

Take a map when you do not know which characters will arrive. A `HashMap` keeps, as the key, the character that actually appeared. It does not need the promise of `26`. A digit, a space, a letter outside this alphabet, or an emoji, whatever arrives, can become an entry. The array falls on those. The map does not. It builds a new key.

The map's bill is larger. Every update does a hash. Memory does not stay fixed at `26`. It grows with the characters that arrived. In the worst case the distinct characters can be `n`. The space becomes `O(n)`. On a fixed English alphabet this extra bill is wasted. The array is cheaper and clearer.

Decide from the promise of the input. If the problem statement says "lowercase English," the `26` slots are right. If it says "any string," use a map, or some other structure that does not depend on a range. Fast code with the wrong tool is still wrong. On `listen` the array wins. On mixed text that same array shows an interviewer that you never read the promise.

> Remember: `letter - 'a'` is only for `a` through `z`. Check the length before an anagram. After plus and minus, every slot must be zero.

The next chapter is recursion. There the pile is calls, not a count. These `26` slots will not do that work. Make them solid here. Count one word by hand. Then match two words with plus and minus.

The nodes `a–z`, `A`, and `map` are that choice. A system like Zomato could keep 26 slots for a lowercase dish name and switch to a map when the name mixes other characters. Capital `A` is the crash case for the array.

## Complexity

There are `26` slots from `a` to `z`. If the word length is `n`, the count is one loop, time `O(n)`. The slots do not grow with `n`, so the space is `O(1)` when the alphabet is fixed. Plus-then-minus for an anagram is also `O(n)` time on the two words, on that same tray.

Comparing after a sort is correct, but the time is `O(n log n)`. A map is what you want when a letter sits outside `a` to `z`. There are `k` distinct characters. The space is `O(k)`, and `O(n)` in the worst case. Two empty strings have two empty counts and they match, so they are anagrams. One different letter leaves one slot non-zero at the end. When the case differs, fold to lower case with one rule first, or `A` and `a` are two slots.

| Operation | Time | Space | Why |
| --- | --- | --- | --- |
| Count 26 letters | `O(n)` | `O(1)` | A fixed alphabet. The slot comes straight from the index. |
| Plus then minus | `O(n)` | `O(1)` | The first word adds and the second subtracts. Everything should be zero at the end. |
| Sort and compare | `O(n log n)` | `O(n)` | A correct answer with a larger bill. A copy makes the space `O(n)` too. |
| Map for an open alphabet | `O(n)` | `O(k)` | `k` distinct characters. The worst `k` is `n`. A hash update is average `O(1)`. |

## Interview practice

The problems below are public, and they have this chapter's shape. The link opens the statement. Name the edge case before you code. A company box is only an analogy. These names are the public titles on LeetCode.

1. [Valid Anagram](https://leetcode.com/problems/valid-anagram/). If the lengths differ, return false at once, in `O(1)`. Counts are `O(n)`.
2. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/). Two scans are `O(n)`. Count first, then the first count of `1` from the left.
3. [Ransom Note](https://leetcode.com/problems/ransom-note/). The magazine count is `O(n)`. If the note asks for more, return false.
4. [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/). The first characters of every string. An empty list and one string are separate cases.
5. [Is Subsequence](https://leetcode.com/problems/is-subsequence/). Two pointers are `O(n)`. This is not a substring. Characters in the middle may be skipped.
6. [Longest Palindrome by concatenating](https://leetcode.com/problems/longest-palindrome/). Counts are `O(n)`. One odd count can sit in the middle.
7. [Reverse String](https://leetcode.com/problems/reverse-string/). Two pointers in place are `O(n)` time and `O(1)` space.
## Summary

- **1. A count of letters.** Remember only who arrived how many times.
- **2. Anagrams.** An anagram means two strings hold the same letters, in the same counts, in any order.
- **3. Limits.** If the promise breaks, the array goes to the wrong slot, or it falls outright.
- `letter - 'a'` is only for `a` through `z`. Check the length before an anagram. After plus and minus, every slot must be zero.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Which index is `'d' - 'a'`? Does `count` store the letter at that index, or the count?

:::answer
Start from `'d' - 'a'`, `count`. You reach that slot in `O(1)`, because the index comes from arithmetic. If the word length is `n`, the whole count is one loop, `O(n)`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why is `count[2]` equal to `1` in `aabbc`, and why is `count[3]` not printed?

:::answer
Start from `count[2]`, `1`, `aabbc`, `count[3]`. Walk the same numbers the section already traced, one step at a time, and write the result before you look back at the output. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. `listen` and `silent` are anagrams. Why does a different position for one letter not spoil the count?

:::answer
Start from `listen`, `silent`. On `listen` and `silent`, every letter is plus once and minus once. The two strings do not always hold the same letter at the same `i`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. `rat` and `car` have the same length, so why is the result `false`? Which slots are left non-zero?

:::answer
Start from `rat`, `car`, `false`. In this course the question is often: how many times did each letter appear, and do two words hold the same letters? On a small alphabet there is a cheaper array. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Remove the length check and make `b` shorter. Will the code return a wrong `false`, or can it crash? Why?

:::answer
Start from `b`, `false`. Different lengths cannot be an anagram, because the total count of letters differs. `isAnagram` returns `false` at the start when `a.length() != b.length()`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is `"Ab"` unsafe on this 26-slot count? What does a map do differently in that case?

:::answer
Start from `"Ab"`. If the problem says case does not matter, first turn both strings into lowercase letters, then run this array. The count here will hear case too, and it can fall on a capital. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `WordCheck.java`. Take the frequency of the word `"abba"`, in `26` slots, lowercase letters only. Print the count of `a` and the count of `b` on two separate lines. Both should be `2`.

Then write a method `isAnagram` with the plus-minus rule from this chapter. Check the length first. Then one array. If any slot is non-zero at the end, return `false`. Print `isAnagram("abc", "bca")`. That should be `true`. Print `isAnagram("abc", "abd")`. That should be `false`. `d` and `c` do not match.

Do not send a capital letter. Keep the file name and the public class the same. You may keep the method `static`, as in the chapter program. Do not copy a full solution from here. Build the count of `"abba"` and `"abc"` on paper, then write the code.

```text
2
2
true
false
```

## Q&A

:::qa
How would you explain char minus 'a' in an interview?
---
A `char` is a number. Lowercase letters are encoded one after another. If you treat `'a'` as zero, then `'b'` is one and `'z'` is twenty-five. That same number becomes the array index. The slot holds a count, not the letter.

Say this only when the input is `a` through `z`. A capital letter walks outside `0` through `25` under this arithmetic. The array crashes there. Do not call the trick universal. Say it together with the promise.
:::

:::qa
What is the difference between two frequency arrays and plus-minus?
---
With two arrays you count the first word in one tray and the second word in another tray. Then you check equality at every index. That is easy to understand. The space is two trays.

Plus-minus is one tray. The first word adds, the second subtracts. Matching letters return to zero. There is less code, and the same `O(n)` time. Understand it on paper with two trays first. Then fold it into one tray. Both answers should be the same.
:::

:::qa
When would you choose a sort for an anagram check?
---
When there is no alphabet promise and you do not want to write a map. You can sort the letters and compare the two strings. Case and unusual characters sort as well, as long as the compare rule stays clear. The time is near `O(n log n)`, larger than the `O(n)` of the count.

When the problem clearly says lowercase English, the `26` slots are better. A sort is not wrong. It only does more work where a direct index was available. If the interviewer says "use a count," do not show a sort.
:::

:::qa
What does it mean when true and false are printed?
---
`isAnagram` returns a boolean. `System.out.println` writes a boolean as words. `true` means the method returned `true`. No quotes appear. This is not a `String` you built.

If you expect `1` and `0`, the output will look wrong even when the method is right. This is how Java prints a boolean. If you want an integer, print `1` or `0` yourself. The program in this chapter prints the boolean directly.
:::

:::qa
How does the anagram method see an empty string and a one-letter string?
---
Two empty strings have length `0`. The loop does not run. Every slot is zero. The answer is `true`. Having no letters is still the same count.

The one-letter strings `"a"` and `"b"` match in length. `a` is plus, `b` is minus. Two slots stay non-zero. The answer is `false`. `"a"` and `"a"` become zero after plus and minus. The answer is `true`. The base cases do not need a separate write. The same loop covers them.
:::

:::qa
Why is replacing 26 slots with a map not always an upgrade?
---
An upgrade happens when the input set is large or unknown. There the array falls and the map runs. On a known lowercase word the map will also give the right answer, but with more code and a larger constant cost. On a fixed `26`, a direct index is cheaper.

In an interview, repeat the promise first. "Is it only a through z?" If yes, use the array. If no, use a map. That one line shows you chose the tool from the problem, not from habit.
:::
