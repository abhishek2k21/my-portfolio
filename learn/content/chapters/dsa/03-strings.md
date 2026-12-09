---
title: Strings
slug: strings
section: dsa
description: Har letter ki ginti, aur 26 slots se anagram check.
tags: [strings, anagram, frequency]
---

## Why it matters

String characters ki line hai. Aap `length` aur `charAt` pehle se jaante ho. DSA mein aksar sawal yeh hota hai. Har letter kitni baar aaya? Do words mein wahi letters hain ya nahi? Sort karke compare kar sakte ho. Chhoti alphabet pe usse sasta ek array hai. Chhabbees slots. Ek slot ek letter.

Is chapter mein teen sawal hain. `a` se `z` ko `0` se `25` kyun banaya jaata hai? Ek word us array mein kaise girta hai? Anagram ka matlab kya hai? Ek hi array pe plus, phir minus, kyun kaafi hai? Yeh `26` slots kab toot te hain? Map kab safer hai?

Do programs hain. Pehla word `aabbc` hai. `a` do baar, `b` do baar, `c` ek baar. Doosra `listen` aur `silent` ko same maanta hai. `rat` aur `car` ko nahi. Dono sirf chhote English letters maan ke chalte hain. Bada letter abhi mat bhejna. Woh limit ant mein saaf hogi.

Yeh count baad mein hashing jaisa lagega. Abhi `HashMap` ki zaroorat nahi. Fixed alphabet ho to array seedha aur tez hota hai. Pehle yahi lo.

## Definition

String yahan characters ki line hai, indexes ke saath, array ki tarah. English term string hai. Frequency table ginti hai ki har letter kitni baar aaya. Do strings anagram hain jab same letters same count mein hon. Order koi bhi ho.

Chhota example: `aab` mein `a` do baar hai aur `b` ek baar. `aba` anagram hai. `abc` nahi, kyunki `c` extra hai. Is chapter ki table mein `26` slots hain, har lowercase English letter ke liye ek.

## Example

Brute matlab pehla slow tarika. Yahan brute dono strings ko sort karke compare karta hai. Yeh sahi hai, aur sort ka kharcha hai. Better matlab aap steps gino. Ek string jodo, doosri ko `26` slots mein ghatao. Optimal matlab tight family ka naam, jaise `O(n)` ek pass, jab har slot zero pe khatam ho. Nayi sorted copy woh extra space hai jise aap chhod sakte ho.

### 1. A count of letters

Frequency ka matlab hai ginti. Letter ka order bhool jao. Sirf yeh yaad rakho kaun kitni baar aaya. Order baad mein anagram ke liye bhi nahi chahiye.

#### 1.1 26 slots

English ke chhote letters `a` se `z` tak `26` hain. `new int[26]` unke liye `26` khane banata hai. Index `0` ka matlab `a`. Index `1` ka matlab `b`. Index `25` ka matlab `z`. Naye `int` slots `0` se shuru hote hain. Jo letter aaya hi nahi, uski ginti `0` rehti hai. Aapko pehle se `0` bharne ki zaroorat nahi.

```text
count[letter - 'a']++;
```

Yeh `O(1)` tab toot jaata hai jab alphabet fixed na ho. Ant wala section wahi baat karega. Abhi wada yeh hai: sirf `a` se `z`.

#### 1.2 Read a word

Word `aabbc` hai. Loop `i = 0` se `length` tak chalta hai. `charAt(i)` us jagah ka letter deta hai. String pe `length()` method hai, array wala field nahi. Parentheses bhoolna compile error hai. Yeh Java core ka farak yahan bhi zinda hai.

Kyun teeno alag lines? Taaki aap har letter ki ginti alag padh sako. Ek string `"2 2 1"` bhi sahi hoti, lekin is course ka style ek value, ek line hai. `println` yahi karta hai.

Agar word khali ho, to loop ek baar bhi nahi chalta. Teenon prints `0` rehte. Yeh crash nahi hai. Khali word mein koi letter nahi. Ginti zero hi honi chahiye. `charAt` khali string pe tab hi girta hai jab aap `0` padho. Loop condition `i < s.length()` usse bachati hai. Length zero ho to body nahi chalti.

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

Word `aabbc` hai. `count[0]` letter `a` hai, do baar. `count[1]` letter `b` hai, do baar. `count[2]` letter `c` hai, ek baar. Baaki `23` slots zero hain. Unhe program print nahi karta.

### 2. Anagrams

Anagram ka matlab hai do strings mein wahi letters, wahi ginti, order kuch bhi. Jagah badal sakti hai. Extra letter nahi aa sakta. Letter kam nahi ho sakta.

#### 2.1 Same letters

Same length ka matlab anagram nahi hai. `rat` aur `car` same length hain, phir bhi alag hain. Length sirf pehli chhanni hai. Andar ki ginti doosri chhanni hai. Dono chahiye.

Sort karke bhi compare kar sakte ho. Dono words ke letters ko order mein rakho, phir strings barabar dekho. Woh bhi sahi hai. Sort `O(n log n)` ke aas-paas hota hai. Count ek loop mein khatam hota hai, fixed alphabet pe. Isliye yahan count hai. Sort wala raasta galat nahi hai. Yeh chapter usse chhota bill dikha raha hai.

#### 2.2 Plus then minus

Ek hi array dono words ko sambhal leta hai. Pehle word ka letter slot mein `+1` karta hai. Doosre word ka usi index wala letter `-1` karta hai. Order alag ho to bhi ant mein farak nahi padta. Plus aur minus total dekhte hain, position nahi.

```text
count[a.charAt(i) - 'a']++;
count[b.charAt(i) - 'a']--;
```

`println` boolean ko `true` ya `false` likhta hai, `1` ya `0` nahi. Output ke words yahi hain. Inhe string samajh ke quotes mat dhundhna. `println` quotes nahi lagata.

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

Pehli line `listen` aur `silent` hai. Same letters, same ginti. Anagram hai. Doosri line `rat` aur `car` hai. `t` aur `c` match nahi karte. Anagram nahi hai.

## Dry run

aabbc slot 0 ko do baar, slot 1 ko do baar, aur slot 2 ko ek baar bharta hai, isliye program 2, phir 2, phir 1 print karta hai. listen aur silent ke same letters hain, isliye pehli anagram line true hai. rat aur car ke nahi, isliye doosri line false hai. Table words ko dobara store nahi karti. Woh sirf counts rakhti hai.

## Common mistakes

- Uppercase ya symbol pe char - 'a' use karna. Woh index 0 se 25 ke bahar chala jaata hai.
- Length check bhoolna. Alag length anagram nahi ho sakti, aur loops line up nahi karenge.
- Strings ko == se compare karna. Yeh object check karta hai, letters nahi.
- Yeh maan lena ki table spaces ya digits jaanti hai. Is chapter ki table sirf lowercase a se z hai.

## Summary

- **1. A count of letters.** Sirf yeh yaad rakho kaun kitni baar aaya.
- **2. Anagrams.** Anagram ka matlab hai do strings mein wahi letters, wahi ginti, order kuch bhi.
- **3. Limits.** Wada toote to array galat slot pe jaata hai, ya seedha girta hai.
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

2. `aabbc` mein `count[2]` `1` kyun hai, aur `count[3]` print kyun nahi hota?

:::answer
**Jawab:** `count[2]` `1` hai kyunki `c` ek baar aaya. `count[3]` `0` hai aur chapter ka program use print nahi karta.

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

3. `listen` aur `silent` anagram hain. Ek letter ki position alag hone se count kyun nahi bigadta?

:::answer
**Jawab:** position count ko nahi bigaadti. Jawab `true` hai. Pehle characters `l` aur `s` alag hain, phir bhi slots zero pe laut aate hain. `listen` ka `l` index `0` pe hai. `silent` ka `l` index `2` pe hai.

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
`isAnagram` boolean lautat hai. `System.out.println` boolean ko words mein likhta hai. `true` ka matlab method ne `true` return kiya. Quotes nahi aati. Yeh `String` nahi hai jo aapne banayi ho. Agar aap `1` aur `0` expect kar rahe ho, to output galat lagega jabki method sahi hai. Java mein boolean ka print yahi hai.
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
3. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium
4. [Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Medium
5. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Easy
6. [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) — Medium
