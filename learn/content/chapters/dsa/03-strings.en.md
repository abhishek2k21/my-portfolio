---
title: Strings
slug: strings
section: dsa
description: Count each letter, then check an anagram with 26 slots.
tags: [strings, anagram, frequency]
---

## Why it matters

A string is a line of characters, and you already know `length()` and `charAt()`. On a fixed lowercase alphabet, a `26`-slot count array beats sorting for frequency and anagram checks—and because `String` is immutable, loops should use `StringBuilder` instead of `+`.

The programs count `aabbc`, check `listen`/`silent` vs `rat`/`car`, and close with the `26`-slot limits and `StringBuilder`.

## Definition

Here a string is an indexed row of characters, much like an array, and a frequency table counts how often each letter appears. Two strings are anagrams when they use the same letters the same number of times, in any order.

As a quick example, in `aab`, `a` appears twice and `b` once: `aba` is an anagram, whereas `abc` is not because `c` is extra. This chapter's table has `26` slots, one per lowercase English letter.

## Example

Brute means the first slow approach—here, sorting both strings and comparing them, which works but pays the cost of a sort. Better means counting the steps by adding one string and subtracting the other in a 26-slot table. Optimal means naming the tight family, `O(n)` for a single pass where every slot ends at zero, skipping the extra space of a sorted copy.

### 1. A count of letters

Frequency simply means a count: forget the order of the letters and remember only how many times each one arrived, since order is not needed for an anagram either.

#### 1.1 26 slots

```text
count[letter - 'a']++;
```

This `26`-slot indexing breaks—correctness fails or the index goes out of bounds—if the alphabet is not fixed, as the end of the chapter notes, so for now the promise is strictly `a` through `z`.

For `aabbc`, slot `a` holds `2`, slot `b` holds `2`, and slot `c` holds `1`, while all other slots stay `0` regardless of letter order.

#### 1.2 Read a word

For the word `aabbc`, the loop runs from `i = 0` up to `length()`, and `charAt(i)` reads the letter at each index. Remember that a string has a `length()` method rather than an array's `length` field, so forgetting the parentheses is a compile error.

Printing three separate lines lets you read each letter's count on its own; a single string `"2 2 1"` would also work, but this course prints one value per line with `println`.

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

For `aabbc`, `count[0]` holds `2` for `a`, `count[1]` holds `2` for `b`, and `count[2]` holds `1` for `c`, while the other `23` slots remain zero and are not printed.

### 2. Anagrams

An anagram means two strings hold the same letters in the same counts, regardless of order—positions can change, but no extra letter can arrive and none can go missing.

#### 2.1 Same letters

Having the same length does not guarantee an anagram: `rat` and `car` have the same length yet are still different. Length is only the first sieve, while the character count inside is the second—you need both.

`listen` and `silent` pass because both their letters and counts match, whereas `rat` and `car` fail despite having the same length.

#### 2.2 Plus then minus

One array can handle both words: a letter from the first word adds `+1` to its slot, and the letter at the same index in the second word subtracts `-1`. Because addition and subtraction track totals rather than positions, a different letter order does not change the final result.

```text
count[a.charAt(i) - 'a']++;
count[b.charAt(i) - 'a']--;
```

After plus and minus on an anagram, every slot returns to zero—all letters of `listen` cancel out, and position never enters the slot.

Notice that `println` prints a boolean as `true` or `false` rather than `1` or `0`, without quotes around them because they are boolean values, not strings.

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

The first pair, `listen` and `silent`, has the same letters and counts, so it is an anagram (`true`), whereas `rat` and `car` differ at `t` and `c`, so it is not (`false`).

### 3. Limits

#### 3.1 Beyond lowercase a-z

A `26`-slot array works only when every character is lowercase `a` through `z`. If an uppercase `'A'`, digit `'5'`, space `' '`, or Unicode character arrives, `char - 'a'` falls outside `0..25` and crashes with `ArrayIndexOutOfBoundsException`. For general ASCII you can use `new int[128]`, and for arbitrary Unicode use a `HashMap` (covered in the Hashing chapter).

#### 3.2 String immutability and StringBuilder

In Java, a `String` is immutable—like a stone tablet you cannot edit in place. Writing `res = res + ch` inside a loop copies the entire string so far on every step, costing `1 + 2 + ... + n = O(n²)` total work.

Instead, `StringBuilder` acts like a whiteboard: you `append` characters at the end and call `toString()` once when done, keeping the whole loop `O(n)`.

```java StringBuildDemo.java run
public class StringBuildDemo {
    public static void main(String[] args) {
        // StringBuilder avoids O(n^2) copying in loops
        StringBuilder sb = new StringBuilder();
        String word = "dsa";
        for (int i = word.length() - 1; i >= 0; i--) {
            sb.append(word.charAt(i));
        }
        System.out.println(sb.toString());
    }
}
```

**Expected output**

```output
asd
```

## Dry run

The word `aabbc` increments slot `0` twice, slot `1` twice, and slot `2` once, so `CharFreq` prints `2`, `2`, and `1`. `listen` and `silent` share the exact same letter counts, so `AnagramCheck` prints `true`, while `rat` and `car` leave non-zero slots and print `false`. Finally, `StringBuildDemo` appends `"dsa"` from back to front into a `StringBuilder` and prints `asd`. Notice that the frequency table never stores the words themselves, only their counts.

## Common mistakes

- Using char - 'a' on an uppercase or symbol. Those indexes fall outside 0 to 25.
- Forgetting the length check. Different lengths cannot be anagrams, and the loops would not line up.
- Comparing the strings with ==. That checks the object, not the letters.
- Assuming the table already knows about spaces or digits. This chapter's table is lowercase a to z only.

## Summary

- **1. A count of letters.** Remember only who arrived how many times.
- **2. Anagrams.** An anagram means two strings hold the same letters, in the same counts, in any order.
- **3. Limits.** `26` slots only cover `a..z`; other characters crash `char - 'a'`, and building strings in a loop should use `StringBuilder` (`O(n)`) instead of `+` (`O(n²)`).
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

2. In `"banana"`, what are `count[0]` (`'a'`) and `count[1]` (`'b'`), and why is `count[2]` (`'c'`) zero?

:::answer
**Answer:** In `"banana"`, `count[0]` (`'a'`) is `3` and `count[1]` (`'b'`) is `1`. `count[2]` (`'c'`) is `0` because `'c'` never appears.

```java Dsa03Q2.java run
public class Dsa03Q2 {
    public static void main(String[] args) {
        // banana has 3 'a', 1 'b', and 0 'c'
        String s = "banana";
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
3
1
0
```
:::

3. `"earth"` and `"heart"` are anagrams. Why does a different position for one letter not spoil the count?

:::answer
**Answer:** Position does not spoil the count. The result is `true`. The first characters are `e` and `h`, and the slots still return to zero. In `"earth"`, `'e'` is at index `0`. In `"heart"`, `'e'` is at index `1`.

```java Dsa03Q3.java run
public class Dsa03Q3 {
    public static void main(String[] args) {
        // position never enters the slot math
        String a = "earth";
        String b = "heart";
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
e
h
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
3. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium (later, after ch08)
4. [Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Medium (later, after ch09)
5. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Easy (later, after ch07)
6. [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) — Medium (later, after ch07/ch20 DP)
