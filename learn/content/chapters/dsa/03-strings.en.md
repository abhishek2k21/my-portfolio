---
title: Strings
slug: strings
section: dsa
description: Character frequency and an anagram check with a 26-slot count.
tags: [strings, anagram, frequency]
---

## Why it matters

A string is a line of characters. You already know `length` and `charAt`. In this course the question is often: how many times did each letter appear, and do two words hold the same letters? You can sort and compare. On a small alphabet there is a cheaper array. Twenty-six slots. One slot, one letter.

This chapter asks three questions. Why are `a` through `z` turned into numbers `0` through `25`, and how does one word fall into that array? What does anagram mean, and why is plus then minus on one array enough? When do these `26` slots break, and when is a map safer?

There are two programs. The first word is `aabbc`. `a` twice, `b` twice, `c` once. The second accepts `listen` and `silent` as the same, and rejects `rat` and `car`. Both programs assume only lowercase English letters. Do not send a capital yet. That limit will be clear at the end.

This count will later feel like a small sibling of hashing. You do not need a `HashMap` yet. When the alphabet is fixed, an array is direct and fast. Take that in hand first.

## Definition

A string here is a row of characters with indexes, just like an array. A frequency table counts how often each letter appears. Two strings are anagrams when they use the same letters the same number of times, in any order. The table in this chapter has 26 slots, one per lowercase English letter.

## Example

Brute force sorts both strings and compares the results, which is correct and costs a sort. The better count adds one string and subtracts the other in a 26-slot table. That single pass is the optimal check for lowercase anagrams: if every slot ends at zero, the letters match. Building a new sorted copy is the extra space you can skip.

### 1. A count of letters

Frequency means a count. Forget the order of the letters. Remember only who arrived how many times. Order is not needed later for the anagram either.

#### 1.1 26 slots

```text
count[letter - 'a']++;
```

This `O(1)` breaks when the alphabet is not fixed. The last section will say that. The promise for now is: only `a` through `z`.

The nodes `a`, `b`, and `c` with captions `2`, `2`, and `1` are the used rooms of that array for the word `aabbc`. Zomato keeps a dish name in the same 26 rooms and ignore the order of the letters. The rest of the rooms stay zero.

#### 1.2 Read a word

The word is `aabbc`. The loop runs from `i = 0` up to `length`. `charAt(i)` gives the letter at that place. A string has a `length()` method, not the field that an array has. Forgetting the parentheses is a compile error. That Java core difference is still alive here.

Why three separate lines? So you can read each letter's count apart from the others. A string `"2 2 1"` would also be correct, but the style of this course is one value, one line. `println` does that.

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

### 2. Anagrams

An anagram means two strings hold the same letters, in the same counts, in any order. Places can change. An extra letter cannot arrive. A letter cannot go missing.

#### 2.1 Same letters

The same length does not mean an anagram. `rat` and `car` have the same length, and they are still different. Length is only the first sieve. The count inside is the second sieve. You need both.

Zomato asks whether two dish names are anagrams of each other: same letters, same counts, any order. `listen` and `silent` pass. `rat` and `car` fail. That is the lesson, not a menu rule.

#### 2.2 Plus then minus

One array handles both words. A letter from the first word does `+1` in its slot. The letter at the same index from the second word does `-1`. A different order does not change the end. Plus and minus look at the total, not the position.

```text
count[a.charAt(i) - 'a']++;
count[b.charAt(i) - 'a']--;
```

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

## Dry run

The word aabbc fills slot 0 twice, slot 1 twice, and slot 2 once, so the program prints 2, then 2, then 1. listen and silent share the same letters, so the first anagram line is true. rat and car do not, so the second line is false. The table never stores the words again. It only stores counts.

## Common mistakes

- Using char - 'a' on an uppercase or symbol. Those indexes fall outside 0 to 25.
- Forgetting the length check. Different lengths cannot be anagrams, and the loops would not line up.
- Comparing the strings with ==. That checks the object, not the letters.
- Assuming the table already knows about spaces or digits. This chapter's table is lowercase a to z only.

## Summary

- **1. A count of letters.** Remember only who arrived how many times.
- **2. Anagrams.** An anagram means two strings hold the same letters, in the same counts, in any order.
- **3. Limits.** If the promise breaks, the array goes to the wrong slot, or it falls outright.
- `letter - 'a'` is only for `a` through `z`. Check the length before an anagram. After plus and minus, every slot must be zero.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Which index is `'d' - 'a'`? Does `count` store the letter at that index, or the count?

:::answer
**Answer:** The index is `3`. `count` stores a tally there, not the letter. `'d' - 'a'` is a gap between character codes. `a` is slot `0`, `b` is slot `1`, `c` is slot `2`, and `d` is slot `3`. The `++` inside the slot increases a number.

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
:::

2. Why is `count[2]` equal to `1` in `aabbc`, and why is `count[3]` not printed?

:::answer
**Answer:** `count[2]` is `1` because `c` appears once. `count[3]` is `0`, and the chapter program never prints it. Walk `aabbc`. Index `0` sets slot `0` (`a`) to `1`. Index `1` makes that same slot `2`. Index `2` sets slot `1` (`b`) to `1`.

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
:::

3. `listen` and `silent` are anagrams. Why does a different position for one letter not spoil the count?

:::answer
**Answer:** Position does not spoil the count. The result is `true`. The first characters are `l` and `s`, and the slots still return to zero. In `listen`, `l` is at index `0`. In `silent`, `l` is at index `2`.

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
:::

## Interview Q&A

:::qa
How would you explain char minus 'a' in an interview?
---
A `char` is a number. Lowercase letters are encoded one after another. If you treat `'a'` as zero, then `'b'` is one and `'z'` is twenty-five. That same number becomes the array index. The slot holds a count, not the letter. Say this only when the input is `a` through `z`.
:::

:::qa
What is the difference between two frequency arrays and plus-minus?
---
With two arrays you count the first word in one tray and the second word in another tray. Then you check equality at every index. That is easy to understand. The space is two trays. Plus-minus is one tray. The first word adds, the second subtracts. Matching letters return to zero.
:::

:::qa
When would you choose a sort for an anagram check?
---
When there is no alphabet promise and you do not want to write a map. You can sort the letters and compare the two strings. Case and unusual characters sort as well, as long as the compare rule stays clear. The time is near `O(n log n)`, larger than the `O(n)` of the count.
:::

:::qa
What does it mean when true and false are printed?
---
`isAnagram` returns a boolean. `System.out.println` writes a boolean as words. `true` means the method returned `true`. No quotes appear. This is not a `String` you built. If you expect `1` and `0`, the output will look wrong even when the method is right. This is how Java prints a boolean.
:::

:::qa
How does the anagram method see an empty string and a one-letter string?
---
Two empty strings have length `0`. The loop does not run. Every slot is zero. The answer is `true`. Having no letters is still the same count. The one-letter strings `"a"` and `"b"` match in length. `a` is plus, `b` is minus. Two slots stay non-zero. The answer is `false`.
:::

## Problems

Work these next. Open the statement, solve it, then check the tag. The tag is the usual difficulty on that site.

1. [Valid Anagram](https://leetcode.com/problems/valid-anagram/) — Easy
2. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) — Easy
3. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium
4. [Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Medium
5. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Easy
6. [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) — Medium
