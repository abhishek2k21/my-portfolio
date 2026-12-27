---
title: Strings
slug: strings
section: dsa
description: Har letter ki ginti, aur 26 slots se anagram check.
tags: [strings, anagram, frequency]
---

## Why it matters

String characters ki ek line hai, aur aap `length()` aur `charAt()` jaante ho. DSA mein aksar yeh sawal aata hai ki har letter kitni baar aaya, ya do words anagram hain ya nahi. Fixed lowercase alphabet par `26` slots ka count array sorting se sasta padta hai—aur `String` immutable hone ke kaaran loop mein `StringBuilder` use karna zaroori hota hai.

Do programs `aabbc` ko ginte hain aur `listen`/`silent` ko `rat`/`car` se alag karte hain, jabki ant mein `26` slots ki limits aur `StringBuilder` saaf dikhte hain.

## Definition

String yahan indexes ke saath characters ki ek line hai (array ki tarah), aur frequency table ginti hai ki har letter kitni baar aaya. Do strings tab anagram hoti hain jab unme same letters same ginti mein hon, chahe order kuch bhi ho.

Chhota example: `aab` mein `a` do baar aur `b` ek baar hai, isliye `aba` anagram hai jabki `abc` nahi kyunki `c` extra hai. Is chapter ki table mein `26` slots hain, har lowercase English letter ke liye ek.

## Example

Brute matlab pehla slow tarika—yahan dono strings ko sort karke compare karna, jo sahi hai par sort ka kharcha leta hai. Better matlab steps ginna: ek string ko `26` slots mein jodo aur doosri ko ghatao. Optimal matlab tight family ka naam bolna, jaise ek pass mein `O(n)` jab har slot zero par khatam ho, bina nayi sorted copy ki extra space liye.

### 1. A count of letters

Frequency ka matlab ginti hai: letter ka order bhool jao aur sirf yeh yaad rakho ki kaun kitni baar aaya, kyunki baad mein anagram ke liye bhi order nahi chahiye.

#### 1.1 26 slots

English ke chhote letters `a` se `z` tak `26` hain, isliye `new int[26]` unke liye `26` khane banata hai—index `0` par `a`, index `1` par `b`, aur index `25` par `z`. Naye `int` slots `0` se shuru hote hain, isliye jo letter nahi aaya uski ginti apne aap `0` rehti hai aur aapko pehle se `0` bharne ki zaroorat nahi padti.

```text
count[letter - 'a']++;
```

Yeh `26`-slot indexing tab toot jaati hai—correctness bigadti hai ya index out-of-bounds crash hota hai—jab alphabet fixed na ho (jiski baat ant wale section mein hogi), isliye abhi wada sirf `a` se `z` ka hai.

#### 1.2 Read a word

Word `aabbc` hai, jahan loop `charAt(i)` se har letter padhta hai (`String` par `length()` method hota hai, array wala field nahi). Khali word par loop nahi chalta aur teeno counts `0` rehte hain.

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

Word `aabbc` mein `count[0]` (`a`) `2` hai, `count[1]` (`b`) `2` hai, aur `count[2]` (`c`) `1` hai, jabki baaki `23` slots zero hain aur print nahi hote.

### 2. Anagrams

Anagram ka matlab hai do strings mein wahi letters aur wahi ginti ho, chahe order kuch bhi ho—jagah badal sakti hai, par na koi extra letter aa sakta hai aur na koi kam ho sakta hai.

#### 2.1 Same letters

Sirf same length anagram nahi hoti: `rat` aur `car` ki length barabar hai, par letters alag hain. Sort `O(n log n)` leta hai jabki fixed alphabet par count `O(n)` mein ho jaata hai.

#### 2.2 Plus then minus

Ek hi array dono words ko sambhal leta hai: pehle word ka letter apne slot mein `+1` karta hai aur doosre word ka usi index wala letter `-1` karta hai. Order alag hone par bhi ant mein farak nahi padta kyunki plus aur minus sirf total dekhte hain, position nahi.

```text
count[a.charAt(i) - 'a']++;
count[b.charAt(i) - 'a']--;
```

Dhyan rahe ki `println` boolean ko `true` ya `false` print karta hai (`1` ya `0` nahi), aur bina quotes ke kyunki yeh boolean values hain, strings nahi.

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

Pehli line `listen` aur `silent` hai, jahan same letters aur same ginti hone se yeh anagram hai (`true`), jabki `rat` aur `car` mein `t` aur `c` match nahi karte isliye `false` aata hai.

### 3. Limits

#### 3.1 Beyond lowercase a-z

`26` slots wala array tabhi kaam karta hai jab saare letters lowercase `a` se `z` hon. Agar uppercase `'A'`, digit `'5'`, space `' '`, ya koi Unicode letter aa jaaye, to `char - 'a'` `0..25` ke bahar chala jaata hai aur `ArrayIndexOutOfBoundsException` crash deta hai. General ASCII ke liye `new int[128]` use kar sakte ho, aur kisi bhi Unicode character ke liye `HashMap` (Hashing chapter mein).

#### 3.2 String immutability and StringBuilder

Java mein `String` immutable (patthar par likhi) hoti hai—use badla nahi ja sakta. Loop mein `res = res + ch` karne par har step par poori purani string nayi jagah copy hoti hai, jo `n` steps mein `1 + 2 + ... + n = O(n²)` time le leta hai.

Iske bajaye `StringBuilder` ek whiteboard ki tarah hai jiske end mein aap characters `append` karte ho aur ant mein ek baar `toString()` banate ho—kul `O(n)` time.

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

`aabbc` slot `0` ko do baar, slot `1` ko do baar, aur slot `2` ko ek baar bharta hai, isliye `CharFreq` `2`, `2`, aur `1` print karta hai. `listen` aur `silent` mein same letters hain isliye `AnagramCheck` `true` deta hai, jabki `rat` aur `car` mein slots zero nahi hote isliye `false` aata hai. Ant mein `StringBuildDemo` `"dsa"` ko peeche se `StringBuilder` mein append karke `asd` print karta hai. Table words ko store nahi karti, sirf counts rakhti hai.

## Common mistakes

- Uppercase ya symbol pe char - 'a' use karna. Woh index 0 se 25 ke bahar chala jaata hai.
- Length check bhoolna. Alag length anagram nahi ho sakti, aur loops line up nahi karenge.
- Strings ko == se compare karna. Yeh object check karta hai, letters nahi.
- Yeh maan lena ki table spaces ya digits jaanti hai. Is chapter ki table sirf lowercase a se z hai.

## Summary

- **1. A count of letters.** Sirf yeh yaad rakho kaun kitni baar aaya.
- **2. Anagrams.** Anagram ka matlab hai do strings mein wahi letters, wahi ginti, order kuch bhi.
- **3. Limits.** `26` slots sirf `a..z` ke liye hain; baaki characters par `char - 'a'` crash karta hai, aur loop mein string jodne ke liye `+` (`O(n²)`) ke bajaye `StringBuilder` (`O(n)`) chuno.
- `letter - 'a'` sirf `a` se `z` ke liye hai. Anagram se pehle length check karo. Plus aur minus ke baad har slot zero hona chahiye.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `'d' - 'a'` kaun sa index hai? `count` us index pe kya rakhta hai, letter ya ginti?

:::answer
**Jawab:** index `3` hai. `count` us slot pe ginti rakhta hai, letter nahi. `'d' - 'a'` char codes ka farq hai. `a` slot `0`, `b` slot `1`, `c` slot `2`, `d` slot `3`. Slot ke andar `++` ek number badhata hai.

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

2. `"banana"` mein `count[1]` (`'b'`) aur `count[0]` (`'a'`) kitne hain, aur `count[2]` (`'c'`) zero kyun hai?

:::answer
**Jawab:** `"banana"` mein `count[1]` (`'b'`) `1` hai aur `count[0]` (`'a'`) `3` hai. `count[2]` (`'c'`) `0` hai kyunki `'c'` aaya hi nahi.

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

3. `"earth"` aur `"heart"` anagram hain. Ek letter ki position alag hone se count kyun nahi bigadta?

:::answer
**Jawab:** position count ko nahi bigaadti. Jawab `true` hai. Pehle characters `e` aur `h` alag hain, phir bhi slots zero pe laut aate hain. `"earth"` ka `'e'` index `0` pe hai, jabki `"heart"` ka `'e'` index `1` pe hai.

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
char minus 'a' interview mein kaise samjhaoge?
---
`char` ek number hai. Chhote letters ek ke baad ek encode hote hain. `'a'` ko zero maan lo to `'b'` ek hai aur `'z'` pachees hai. Wahi number array ka index ban jaata hai. Slot ke andar ginti rehti hai, letter nahi. Yeh tab hi bolna jab input `a` se `z` ho.
:::

:::qa
Do alag frequency arrays aur plus-minus mein farak kya hai?
---
Do arrays mein aap pehle word ko ek tray mein ginte ho aur doosre ko doosri tray mein. Phir har index pe barabar dekhte ho. Samajhna seedha hai. Space do trays ki hai. Plus-minus ek tray hai. Pehla word jodta hai, doosra ghataata hai. Barabar letters zero pe laut aate hain.
:::

:::qa
Anagram check mein sort kab choose karoge?
---
Jab alphabet ka wada na ho aur aap map nahi likhna chahte. Letters ko sort karke do strings compare kar sakte ho. Case aur ajeeb characters bhi sort ho jaate hain, bas compare ka rule clear rakho. Time `O(n log n)` ke kareeb hai, count wale `O(n)` se bada.
:::

:::qa
true aur false print hone ka matlab kya hai?
---
`isAnagram` boolean return karta hai, aur `System.out.println` boolean ko `true` ya `false` words mein print karta hai. Bina quotes ke dikhta hai kyunki yeh koi `String` nahi hai jo aapne banaya ho. Agar aap `1` aur `0` expect kar rahe ho, to output galat lagega jabki method sahi hai—Java mein boolean aise hi print hota hai.
:::

:::qa
Khali string aur ek letter wale string ko anagram method kaise dekhega?
---
Do khali strings ki length `0` hai. Loop nahi chalta. Saare slots zero hain. Jawab `true` hai. Koi letter na hona bhi same ginti hai. Ek letter `"a"` aur `"b"` length mein barabar hain. `a` plus hota hai, `b` minus. Do slots non-zero rehte hain. Jawab `false` hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Valid Anagram](https://leetcode.com/problems/valid-anagram/) — Easy
2. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) — Easy
3. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium (baad me, ch08 ke baad)
4. [Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Medium (baad me, ch09 ke baad)
5. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Easy (baad me, ch07 ke baad)
6. [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) — Medium (baad me, ch07/ch20 DP ke baad)
