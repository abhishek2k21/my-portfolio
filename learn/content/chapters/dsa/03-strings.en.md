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

Zomato uses the same count on a dish name: how many times each letter appears, and whether two dish names are the same letters in a different order. The dishes in the programs are ordinary English words, not a live menu.

## 1. A count of letters

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: dish name ke letters ki ginti 26 slots mein rakhta hai aur order ko bhool hai.
en: Google Maps counts the letters in a dish name with 26 slots and ignore the order of those letters. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Letter counts
subtitle: Like Google Maps keeping a count of every letter in a dish name
nodes: a | b | c
captions: 2 | 2 | 1
pill: ok | 26 slots
step: 1. Slot | letter minus a, and a sits at index 0 | focus: 0
step: 3. aabbc | a twice, b twice, c once | focus: 2
step: 3. The rest | A letter that never arrived stays at zero | focus: 2
step: 2. b | In "Letter counts", b sits between a and c. The note "2" is what you check on this stop: b means 2 at this moment. | focus: 1
:::

Frequency means a count. Forget the order of the letters. Remember only who arrived how many times. Order is not needed later for the anagram either.

### 1.1 26 slots

:::steps
title: 26 slots
subtitle: Like a worked trace of 26 slots
nodes: 26 | a | z | new int[26]
captions: start | check | result | edge
pill: ok | trace
step: 1. 26 | There are 26 lowercase English letters from a to z. | focus: 0
step: 2. a | A letter that never arrived keeps a count of 0. | focus: 1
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

The nodes `a`, `b`, and `c` with captions `2`, `2`, and `1` are the used rooms of that array for the word `aabbc`. Zomato keeps a dish name in the same 26 rooms and ignore the order of the letters. The rest of the rooms stay zero.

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
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: do dish names ko same maanta hai jab letter counts match karein, chahe spelling ka order alag ho.
en: Zomato treats two dish names as the same letters when the counts match, even if the order of letters differs. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Plus then minus
subtitle: Like Zomato matching the letter counts of two dish names
nodes: l | i | s | t | e | n
captions: slot | slot | slot | slot | slot | slot
pill: ok | all zero
step: 3. First name | Plus one in each letter's slot | focus: 2
step: 2. Second name | Minus one in that same slot | focus: 1
step: 3. Anagram | True when every slot is left at zero | focus: 2
step: 1. l | In "Plus then minus", l is the first stop, before i. The note "slot" is what you check on this stop: l means slot at this moment. | focus: 0
step: 4. t | In "Plus then minus", t sits between s and e. The note "slot" is what you check on this stop: t means slot at this moment. | focus: 3
step: 5. e | In "Plus then minus", e sits between t and n. The note "slot" is what you check on this stop: e means slot at this moment. | focus: 4
step: 6. n | In "Plus then minus", n is the last stop, after e. The note "slot" is what you check on this stop: n means slot at this moment. | focus: 5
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
step: 3. l, i, s, t, e, n | In rat and car, a and r look common. | focus: 2
step: 4. rat | Length is the first gate. | focus: 3
:::

Read `listen` and `silent` in different orders. Both have `l, i, s, t, e, n` once each. No double, no absence. Only the line is shuffled. That is an anagram. In `rat` and `car`, `a` and `r` look common. Even so, `rat` has `t` and `car` has `c`. The counts do not match. That is not an anagram.

Length is the first gate. Different lengths cannot be an anagram, because the total count of letters differs. `isAnagram` returns `false` at the start when `a.length() != b.length()`. This is not only a shortcut. The loop below runs only up to `a.length()` and reads `b.charAt(i)` at that same `i`. If `b` is shorter, that read crashes. If `b` is longer, the final extra letters are never subtracted. The length check stops both kinds of damage. On different lengths, a direct `false` is also the right answer.

The same length does not mean an anagram. `rat` and `car` have the same length, and they are still different. Length is only the first sieve. The count inside is the second sieve. You need both.

You can also compare by sorting. Put the letters of both words in order, then see whether the strings are equal. That is also correct. A sort sits near `O(n log n)`. A count finishes in one loop, on a fixed alphabet. That is why this chapter uses a count. The sort path is not wrong. This chapter is showing a smaller bill.

Zomato asks whether two dish names are anagrams of each other: same letters, same counts, any order. `listen` and `silent` pass. `rat` and `car` fail. That is the lesson, not a menu rule.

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
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: sirf a se z ke dish letters pe 26 slots use kare, aur mixed text pe map safer maan le.
en: Swiggy uses 26 slots only for dish letters from a to z, and a map when the name mixes other characters. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Alphabet promise
subtitle: Like Swiggy keeping an array for a to z and a map for the rest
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
step: 2. A | The difference is negative, or at least outside 0 through 25. | focus: 1
step: 3. 0 | The program does not return false. | focus: 2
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
step: 3. n | It does not need the promise of 26. | focus: 2
step: 4. O(n) | A digit, a space, a letter outside this alphabet, or an emoji, whatever arrives, can become an entry. | focus: 3
:::

Take a map when you do not know which characters will arrive. A `HashMap` keeps, as the key, the character that actually appeared. It does not need the promise of `26`. A digit, a space, a letter outside this alphabet, or an emoji, whatever arrives, can become an entry. The array falls on those. The map does not. It builds a new key.

The map's bill is larger. Every update does a hash. Memory does not stay fixed at `26`. It grows with the characters that arrived. In the worst case the distinct characters can be `n`. The space becomes `O(n)`. On a fixed English alphabet this extra bill is wasted. The array is cheaper and clearer.

Decide from the promise of the input. If the problem statement says "lowercase English," the `26` slots are right. If it says "any string," use a map, or some other structure that does not depend on a range. Fast code with the wrong tool is still wrong. On `listen` the array wins. On mixed text that same array shows an interviewer that you never read the promise.

> Remember: `letter - 'a'` is only for `a` through `z`. Check the length before an anagram. After plus and minus, every slot must be zero.

The next chapter is recursion. There the pile is calls, not a count. These `26` slots will not do that work. Make them solid here. Count one word by hand. Then match two words with plus and minus.

The nodes `a–z`, `A`, and `map` are that choice. Zomato keeps 26 slots for a lowercase dish name and switch to a map when the name mixes other characters. Capital `A` is the crash case for the array.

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

:::answer
**Answer:** `true`.

`eat` and `tea` both have length `3`, so the gate passes. `e`, `a`, and `t` go up, then `t`, `e`, and `a` go down. Every slot is zero. A different length would return `false` before the loop. A sort also works, and its bill is about `O(n log n)`.

```java Dsa03I1.java run
public class Dsa03I1 {
    public static void main(String[] args) {
        // length gate, then plus and minus
        String a = "eat";
        String b = "tea";
        if (a.length() != b.length()) {
            System.out.println(false);
            return;
        }
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        boolean ok = true;
        for (int c : count) if (c != 0) ok = false;
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** The count is `O(n)` time and `O(1)` space.

**Edges:** Two empty strings are `true`. One different letter is `false`. A capital can fall outside this fixed array.
:::

2. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/). Two scans are `O(n)`. Count first, then the first count of `1` from the left.

:::answer
**Answer:** Index `0`.

On `leetcode` the first scan sees `e` three times and `l`, `t`, `c`, `o`, `d` once each. The second scan walks from the left. Index `0` holds `l` with a tally of `1`, so stop there. `e` shows up later with a tally of `3`, and it is not the pick. Two scans exist so the first unique letter is known only after the full tally exists.

```java Dsa03I2.java run
public class Dsa03I2 {
    public static void main(String[] args) {
        // count, then the first index whose tally is 1
        String s = "leetcode";
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        int ans = -1;
        for (int i = 0; i < s.length(); i++) {
            if (count[s.charAt(i) - 'a'] == 1) {
                ans = i;
                break;
            }
        }
        System.out.println(ans);
    }
}
```

**Expected output**

```output
0
```

**Time and space:** Two scans are `O(n)` time and `O(1)` space on a fixed alphabet.

**Edges:** An empty string returns `-1`. A string of only repeats returns `-1`. One letter returns index `0`.
:::

3. [Ransom Note](https://leetcode.com/problems/ransom-note/). The magazine count is `O(n)`. If the note asks for more, return false.

:::answer
**Answer:** `true`.

Magazine `aab` supplies two `a`s and one `b`. Note `aa` spends two `a`s, both available, and `b` is left over. A note `aaa` would ask for a third `a` on a slot that is already `0`, and the result would be `false`. Build the magazine tally first, then let the note spend it.

```java Dsa03I3.java run
public class Dsa03I3 {
    public static void main(String[] args) {
        // magazine supplies letters, the note spends them
        String magazine = "aab";
        String note = "aa";
        int[] count = new int[26];
        for (int i = 0; i < magazine.length(); i++) count[magazine.charAt(i) - 'a']++;
        boolean ok = true;
        for (int i = 0; i < note.length(); i++) {
            int slot = note.charAt(i) - 'a';
            if (count[slot] == 0) ok = false;
            else count[slot]--;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** The count is `O(n)` time and `O(1)` space on `26` letters.

**Edges:** An empty note is `true`, because it asks for nothing. An empty magazine and a non-empty note are `false`. Extra magazine letters do no harm.
:::

4. [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/). The first characters of every string. An empty list and one string are separate cases.

:::answer
**Answer:** `"fl"`.

Column `0` is `f`, `f`, `f`. Column `1` is `l`, `l`, `l`. Column `2` is `o`, `o`, and `i`. `i` disagrees, so stop. The prefix is `fl`. An empty list has no first string. One string is its own full prefix.

```java Dsa03I4.java run
public class Dsa03I4 {
    public static void main(String[] args) {
        // stop at the first column that disagrees
        String[] words = {"flower", "flow", "flight"};
        int i = 0;
        while (i < words[0].length()) {
            char c = words[0].charAt(i);
            boolean same = true;
            for (int w = 1; w < words.length; w++) {
                if (i >= words[w].length() || words[w].charAt(i) != c) same = false;
            }
            if (!same) break;
            i++;
        }
        System.out.println(words[0].substring(0, i));
    }
}
```

**Expected output**

```output
fl
```

**Time and space:** The columns are `O(S)` time where `S` is the sum of the lengths, and the extra space is `O(1)` before the prefix string is built.

**Edges:** An empty list is a separate case. One string returns its whole text. No shared column returns an empty string.
:::

5. [Is Subsequence](https://leetcode.com/problems/is-subsequence/). Two pointers are `O(n)`. This is not a substring. Characters in the middle may be skipped.

:::answer
**Answer:** `true`.

The pattern is `abc` and the text is `ahbgdc`. `a` hits at index `0`, and the pattern pointer becomes `1`. `b` hits the `b` in the text, and the pointer becomes `2`. The `h` in the middle is skipped. `c` hits the last `c`. The pointer equals the pattern length. This is not a substring: `abc` is not contiguous in the text, and middle characters may be skipped.

```java Dsa03I5.java run
public class Dsa03I5 {
    public static void main(String[] args) {
        // pattern pointer only moves on a hit, text pointer always moves
        String pattern = "abc";
        String text = "ahbgdc";
        int p = 0;
        for (int i = 0; i < text.length() && p < pattern.length(); i++) {
            if (text.charAt(i) == pattern.charAt(p)) p++;
        }
        System.out.println(p == pattern.length());
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Two pointers are `O(n)` time and `O(1)` space.

**Edges:** An empty pattern is `true`. An empty text and a non-empty pattern are `false`. A broken order never moves the pattern pointer to the end.
:::

6. [Longest Palindrome by concatenating](https://leetcode.com/problems/longest-palindrome/). Counts are `O(n)`. One odd count can sit in the middle.

:::answer
**Answer:** The length is `7`.

`abccccdd` has one `a`, one `b`, four `c`s, and two `d`s. The even parts are `4` from `c` and `2` from `d`, summing to `6`. The odd counts are `a` and `b`. One of them can sit in the center, which adds `1`, for a total of `7`. The other odd contributes an even part of `0`. The counts are one walk.

```java Dsa03I6.java run
public class Dsa03I6 {
    public static void main(String[] args) {
        // pairs from every count, plus one odd center
        String s = "abccccdd";
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        int length = 0;
        boolean odd = false;
        for (int c : count) {
            length += c / 2 * 2;
            if (c % 2 == 1) odd = true;
        }
        if (odd) length++;
        System.out.println(length);
    }
}
```

**Expected output**

```output
7
```

**Time and space:** The count is `O(n)` time and `O(1)` space.

**Edges:** An empty string has length `0`. One letter has length `1`. An all-even string skips the extra center `+1`.
:::

7. [Reverse String](https://leetcode.com/problems/reverse-string/). Two pointers in place are `O(n)` time and `O(1)` space.

:::answer
**Answer:** `o, l, l, e, h`.

The ends of `h e l l o` trade `h` and `o`, giving `o e l l h`. Then `e` and `l` trade, giving `o l l e h`. The pointers meet in the middle, and the center `l` stays. A second array is not built.

```java Dsa03I7.java run
public class Dsa03I7 {
    public static void main(String[] args) {
        // swap ends until they meet
        char[] s = {'h', 'e', 'l', 'l', 'o'};
        int i = 0;
        int j = s.length - 1;
        while (i < j) {
            char t = s[i];
            s[i] = s[j];
            s[j] = t;
            i++;
            j--;
        }
        for (char c : s) System.out.println(c);
    }
}
```

**Expected output**

```output
o
l
l
e
h
```

**Time and space:** The in-place reverse is `O(n)` time and `O(1)` extra space.

**Edges:** An empty array never enters the loop. One character stays itself. Two characters flip in one swap.
:::
## Summary

- **1. A count of letters.** Remember only who arrived how many times.
- **2. Anagrams.** An anagram means two strings hold the same letters, in the same counts, in any order.
- **3. Limits.** If the promise breaks, the array goes to the wrong slot, or it falls outright.
- `letter - 'a'` is only for `a` through `z`. Check the length before an anagram. After plus and minus, every slot must be zero.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Which index is `'d' - 'a'`? Does `count` store the letter at that index, or the count?

:::answer
**Answer:** The index is `3`. `count` stores a tally there, not the letter.

`'d' - 'a'` is a gap between character codes. `a` is slot `0`, `b` is slot `1`, `c` is slot `2`, and `d` is slot `3`. The `++` inside the slot increases a number. The demo inserts `'d'` once, so the lines are `3` and then `1`. The character `'d'` is not what the slot holds. The letter only chooses the index.

```java Dsa03Q1.java run
public class Dsa03Q1 {
    public static void main(String[] args) {
        // 'd' lands in slot 3, and the slot stores a tally
        int index = 'd' - 'a';
        int[] count = new int[26];
        count[index]++;
        System.out.println(index);
        System.out.println(count[index]);
    }
}
```

**Expected output**

```output
3
1
```

**Time and space:** One letter update is `O(1)` time and `O(1)` space, with `26` fixed slots.

**Edges:** An empty word increments nothing, so every slot stays `0`. One letter sets one slot to `1`. A capital `'D'` falls outside `0` through `25` under this arithmetic.
:::

2. Why is `count[2]` equal to `1` in `aabbc`, and why is `count[3]` not printed?

:::answer
**Answer:** `count[2]` is `1` because `c` appears once. `count[3]` is `0`, and the chapter program never prints it.

Walk `aabbc`. Index `0` sets slot `0` (`a`) to `1`. Index `1` makes that same slot `2`. Index `2` sets slot `1` (`b`) to `1`. Index `3` makes it `2`. Index `4` sets slot `2` (`c`) to `1`. `d` never arrives, so slot `3` stays zero. The lesson prints only the first three slots, which is why `count[3]` is absent from that output. It is an unprinted zero, not a missing letter from the word.

```java Dsa03Q2.java run
public class Dsa03Q2 {
    public static void main(String[] args) {
        // c is slot 2 once, d is slot 3 and stays zero
        String s = "aabbc";
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        System.out.println(count[2]);
        System.out.println(count[3]);
    }
}
```

**Expected output**

```output
1
0
```

**Time and space:** The full count is `O(n)` time and `O(1)` space.

**Edges:** An empty string leaves the printed slots at `0`. A single `c` makes `count[2]` equal `1`. Two copies of `c` make that same slot `2`.
:::

3. `listen` and `silent` are anagrams. Why does a different position for one letter not spoil the count?

:::answer
**Answer:** Position does not spoil the count. The result is `true`. The first characters are `l` and `s`, and the slots still return to zero.

In `listen`, `l` is at index `0`. In `silent`, `l` is at index `2`. Plus and minus choose a slot from the letter, not from `i`. `l` is `+1` once and `-1` once, even though those events sit at different indexes. `s`, `i`, `t`, `e`, and `n` follow the same arithmetic. No slot is left non-zero.

```java Dsa03Q3.java run
public class Dsa03Q3 {
    public static void main(String[] args) {
        // position never enters the slot math
        String a = "listen";
        String b = "silent";
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        boolean ok = true;
        for (int c : count) if (c != 0) ok = false;
        System.out.println(ok);
        System.out.println(a.charAt(0));
        System.out.println(b.charAt(0));
    }
}
```

**Expected output**

```output
true
l
s
```

**Time and space:** Plus and minus are `O(n)` time and `O(1)` space on a fixed `26`.

**Edges:** Different lengths cannot be an anagram. Two empty strings are `true`. An extra repeat, such as two copies of `l`, leaves that slot away from `0`.
:::

4. `rat` and `car` have the same length, so why is the result `false`? Which slots are left non-zero?

:::answer
**Answer:** `false`. The non-zero slots are `c` at `-1` and `t` at `1`. `a` and `r` return to `0`.

Both lengths are `3`, so the first gate passes. At `i = 0`, `r` goes up and `c` goes down. At `i = 1`, `a` goes up and `a` goes down, so `a` is `0` again. At `i = 2`, `t` goes up and `r` goes down, so `r` is `0` again, `t` stays at `1`, and `c` stays at `-1`. One leftover letter is enough. Equal length only matches the total number of letters, not their identity.

```java Dsa03Q4.java run
public class Dsa03Q4 {
    public static void main(String[] args) {
        // same length, leftover c and t
        String a = "rat";
        String b = "car";
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        boolean ok = true;
        for (int c : count) if (c != 0) ok = false;
        System.out.println(ok);
        System.out.println(count['c' - 'a']);
        System.out.println(count['t' - 'a']);
        System.out.println(count['a' - 'a']);
        System.out.println(count['r' - 'a']);
    }
}
```

**Expected output**

```output
false
-1
1
0
0
```

**Time and space:** The check is `O(n)` time and `O(1)` space.

**Edges:** Two empty strings return `true`. The words `a` and `b` have equal length and return `false`. Two copies of the same word return `true`.
:::

5. Remove the length check and make `b` shorter. Will the code return a wrong `false`, or can it crash? Why?

:::answer
**Answer:** The code does not return a tidy `false`. It crashes.

`a` is `"abc"` and `b` is `"ab"`. With the length check removed, the loop takes `i` through `0, 1, 2` because it follows `a.length()`. At `i = 2` it reads `b.charAt(2)`. `b` has no index `2`. That is a `StringIndexOutOfBoundsException`. A longer `b` would skip the crash and leave the extra letters unsubtracted, so the boolean could be quietly wrong. A shorter `b` falls immediately.

```java Dsa03Q5.java run
public class Dsa03Q5 {
    public static void main(String[] args) {
        // shorter second word, index walks off its end
        String a = "abc";
        String b = "ab";
        int[] count = new int[26];
        try {
            for (int i = 0; i < a.length(); i++) {
                count[a.charAt(i) - 'a']++;
                count[b.charAt(i) - 'a']--;
            }
            System.out.println("ran");
        } catch (StringIndexOutOfBoundsException ex) {
            System.out.println("crash");
        }
    }
}
```

**Expected output**

```output
crash
```

**Time and space:** The length check itself is `O(1)` time and `O(1)` space. Without it, a shorter string can fail in `O(1)`.

**Edges:** Two empty strings never enter the loop. One letter against an empty string should be `false` at the gate. Remove the gate and `charAt` can throw.
:::

6. Why is `"Ab"` unsafe on this 26-slot count? What does a map do differently in that case?

:::answer
**Answer:** `"Ab"` crashes on this `26`-slot array. A map stores `'A'` and `'b'` as separate keys, each with tally `1`.

`'A' - 'a'` is a negative number, outside `0` through `25`. `count` at that index throws `ArrayIndexOutOfBoundsException`. A map keeps the real character as the key. `'A'` and `'a'` are different keys until you fold case yourself. The fixed array is safe only when every letter is promised to be from `a` through `z`.

```java Dsa03Q6.java run
public class Dsa03Q6 {
    public static void main(String[] args) {
        // capital A is outside 0..25, a map keeps the real char
        String s = "Ab";
        int[] count = new int[26];
        try {
            count[s.charAt(0) - 'a']++;
            System.out.println("ok");
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("crash");
        }
        java.util.Map<Character, Integer> map = new java.util.HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            map.put(ch, map.getOrDefault(ch, 0) + 1);
        }
        System.out.println(map.get('A'));
        System.out.println(map.get('b'));
    }
}
```

**Expected output**

```output
crash
1
1
```

**Time and space:** An array update is `O(1)` time and `O(1)` space. A map is average `O(n)` time and `O(k)` space, where `k` is the number of distinct characters.

**Edges:** An empty string is an empty count for both tools. One capital is enough to crash the array. On lowercase only, the array and the map agree.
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
