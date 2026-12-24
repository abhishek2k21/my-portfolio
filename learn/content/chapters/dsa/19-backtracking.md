---
title: Backtracking
slug: backtracking
section: dsa
description: Subsets by take-or-skip, and permutations with a used flag.
tags: [backtracking, subsets, permutations]
---

## Why it matters

Backtracking choices try karta hai: ek choice lo, aage badho, aur raasta khatam hone par use hata do taaki agli choice saaf state se shuru ho.

Is chapter mein do programs hain: pehla subsets aur doosra permutations banata hai. Recursion mein method chhote kaam ke saath khud ko call karti hai aur base case par rukti hai; backtracking us par shared state wapas purani halat mein laane ka tarika hai.

`SubsetDemo` `1, 2` ke subsets skip-first order mein print karta hai (`-`, `2`, `1`, `1,2`), aur `PermDemo` `A` aur `B` ke permutations (`AB`, `BA`) print karta hai.

Asli kaam mein search aise hi chalti hai: ek letter try karo, aur raasta band ho to hata do.

## Definition

Backtracking ek choice try karta hai aur phir use undo karta hai—yahi undo sabse zaroori hai. Subsets current value ko ya chhodte hain ya lete hain aur phir agle index par jaate hain, jabki permutations kisi value ko used mark karke gehrai mein jaati hain aur lautne par mark hata deti hain. Call stack path ko pakde rehta hai; `{1, 2}` par output `-|2|1|1,2` aata hai.

## Example

Brute force ko nested loops ki tarah bhi likha ja sakta hai—har position par ek loop—lekin yeh tabhi chalta hai jab length fixed aur chhoti ho.

Better tarika recursive choose, explore, undo hai: choose ek option pakadta hai, explore uske saath aage badhta hai, aur undo us choice ko hataata hai taaki agli choice saaf state se shuru ho.

Subsets aur permutations ke liye yahi recursion optimal enumeration hai: har jawab ek baar banta hai aur fail hui branch store nahi hoti. Time phir bhi answers ki ginti guna ek copy ke kaam ke barabar rehta hai, kyunki `n` ke saare subsets `O(2^n)` outputs se kam mein nahi nikaale ja sakte.

#### 1.2 Why undo

> Yaad rakho: choose, explore, undo. Shared `used` array pe `false` likhna undo hai. Naya `String` banane pe caller ka path khud waisa hi rehta hai.

Subset wale program mein bhi wahi teen steps hain, jahan skip aur take do calls hain aur path copy ki tarah aage badhta hai. Is order ko yaad rakho, kyunki print isi sequence mein banta hai.

#### 2.1 Skip then take

Array `{1, 2}` par hum `i = 0` aur khali path se shuru karte hain. Pehli call `1` ko skip karti hai (`i` `1` hota hai, path ab bhi khali), aur uske andar `2` ko bhi skip karne par `i = 2` par `-` print hota hai, jabki `2` ko lene par `2` print hota hai.

Wapas `i = 0` par `1` ko lene par path `1` banta hai: `2` ko skip karne par `1` print hota hai, aur `2` ko lene par `1,2` print hota hai.

Neeche diya code isi order ko chalata hai: `main` ek `StringBuilder` banata hai, `go` ko `{1, 2}` deta hai, aur poora `out` ek line par print karta hai.

```java SubsetDemo.java run
public class SubsetDemo {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // lesson sample
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```

#### 2.2 How to read the print

`-` khali subset hai jahan dono numbers skip hue; ise dash se dikhaya gaya hai kyunki khali string print mein dikhai nahi deti. `2` mein `1` skip aur `2` take hua, `1` skip call return hone ke baad aaya, aur `1,2` mein dono liye gaye.

#### 3.2 Put the choice back

`A` aur `B` par dono `used` flags `false` se shuru hote hain. Pehle index `0` (`A`) lekar `used[0] = true` karte hain; andar `A` skip hokar `B` milta hai aur `AB` print hota hai, phir lautne par `used[1]` aur `used[0]` `false` ho jaate hain.

Phir index `1` (`B`) lekar `used[1] = true` karte hain; andar `A` free milne par `BA` print hota hai, aur undo dono ko free kar deta hai.

```java PermDemo.java run
public class PermDemo {
    static void go(char[] a, boolean[] used, String path, StringBuilder out) {
        if (path.length() == a.length) {
            if (out.length() > 0) out.append(' ');
            out.append(path);
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            go(a, used, path + a[i], out);
            used[i] = false;
        }
    }
    public static void main(String[] args) {
        // lesson sample
        StringBuilder out = new StringBuilder();
        go(new char[]{'A', 'B'}, new boolean[2], "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
AB BA
```

`continue` method ko khatam kiye bina us index ko chhod deta hai, taaki aap used letter ko explore karne ke bajaye agle free index par ja sakein. Agar aap `used[i] = false` bhool jaayein to `A` used hi reh jaata hai aur `BA` kabhi shuru nahi hota.

## Dry run

`{1, 2}` ke subsets `-|2|1|1,2` print hote hain.
Dash khali subset hai.
Phir woh branch jo sirf `2` leti hai.
Phir woh jo sirf `1` leti hai.
Phir woh jo `1` ke baad `2` leti hai.
`A` aur `B` ke permutations `AB BA` print hote hain.
Har path ek letter jodta hai.
Undo doosre letter ko woh slot deta hai.
Undo bhool gaye to doosra permutation shuru hi nahi hota.

## Common mistakes

- Undo bhoolna. Used mark ya path ganda rehta hai, aur baad ki branches galat hoti hain.
- Take aur skip ko aise order mein karna jo aap samjha na sako. Yeh subset code pehle skip karta hai, phir take, isliye printed order fixed hai.
- Path ko har node pe copy karna, sirf leaf pe nahi. Answers nahi badalte, kaam barbaad hota hai.
- Saare subsets ke liye polynomial time expect karna. Woh `2^n` hote hain.

## Summary

- **Choose, explore, undo.** Ek choice try karo, aage jao, phir use hatao taaki agli choice saaf ho.
- **Subsets.** `{1, 2}` skip-first order mein `-|2|1|1,2` print karta hai, aur dash khali subset hai.
- **Permutations.** `A` aur `B` pe pehle `AB` banta hai, undo ke baad `BA` banta hai.
- **Used flag.** Permutation mein flag chahiye, kyunki agla letter kahin se bhi aa sakta hai.
- **Index.** Subset index sirf aage badhta hai, isliye wahi number dobara nahi aata.

Agla chapter dynamic programming hai.
Wahan chhota jawab store hota hai, taaki aap use dobara na gino.

## Practice

1. `{1, 2}` pe skip-first order mein chaar subsets kaun se hain, aur khali subset screen pe kaise dikhta hai?

:::answer
**Jawab:** char subsets `-`, `2`, `1`, aur `1,2` hain. Khali subset screen pe `-` hai. Skip `1`, skip `2`: path khali, dash. Skip `1`, take `2`: `2`. Take `1`, skip `2`: `1`. Take `1`, take `2`: `1,2`.

```java Dsa19Q1.java run
public class Dsa19Q1 {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // empty path prints as a dash so the blank subset is visible
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```
:::

2. SubsetDemo mein take wali call skip wali call ke baad kyun chalti hai?

:::answer
**Jawab:** take baad mein chalti hai kyunki skip wali call code mein upar hai. Woh poori return hone ke baad hi take shuru hoti hai. Isi wajah se print `-` aur `2` pehle aate hain. `1` aur `1,2` baad mein aate hain.

```java Dsa19Q2.java run
public class Dsa19Q2 {
    static void go(int[] a, int i, String path, StringBuilder out) {
        if (i == a.length) {
            if (out.length() > 0) out.append('|');
            out.append(path.isEmpty() ? "-" : path);
            return;
        }
        go(a, i + 1, path, out);
        String next = path.isEmpty() ? Integer.toString(a[i]) : path + "," + a[i];
        go(a, i + 1, next, out);
    }
    public static void main(String[] args) {
        // the skip call is written above the take call, so it finishes first
        StringBuilder out = new StringBuilder();
        go(new int[]{1, 2}, 0, "", out);
        System.out.println(out);
    }
}
```

**Expected output**

```output
-|2|1|1,2
```
:::

3. `path + "," + a[i]` tab hi comma kyun lagata hai jab path pehle se khali nahi hai?

:::answer
**Jawab:** comma tab lagta hai jab path pehle se khali nahi hai. Khali path pe sirf `1` banta hai. Path `1` pe `1,2` banta hai. Pehle number ke aage comma lagoge to `,1` ban jaayega, jo subset nahi dikhta.

```java Dsa19Q3.java run
public class Dsa19Q3 {
    static String next(String path, int value) {
        return path.isEmpty() ? Integer.toString(value) : path + "," + value;
    }
    public static void main(String[] args) {
        // a comma is only a separator between two numbers already chosen
        System.out.println(next("", 1));
        System.out.println(next("1", 2));
    }
}
```

**Expected output**

```output
1
1,2
```
:::

## Interview Q&A

:::qa
Backtracking aur recursion ka farak aap interview mein kaise bataoge?
---
Recursion ka matlab hai method khud ko call karti hai, aur base case pe rukti hai. Factorial jaisa recursion ek hi raasta niche jaata hai aur ek number lekar upar aata hai. Wahan choice ki list nahi hoti. Backtracking tab hota hai jab har level pe kai choices hon, aur call ke baad undo ho.
:::

:::qa
SubsetDemo khali subset ko dash kyun banata hai?
---
Khali path ek sahi subset hai. Dono numbers skip hue, aur base case phir bhi chalta hai. Agar code khali string ko seedha append kare, to print mein woh hissa dikhai nahi dega. Padhne wala sochega ki teen subsets hain. Dash ek nishaan hai, number nahi.
:::

:::qa
Skip pehle likhne se output ka order kya ban jaata hai?
---
Method upar se neeche chalti hai. `go` ke andar pehli recursive call skip hai, doosri take hai. Take wali call tab shuru hoti hai jab skip wali call poori return ho chuki ho. Isliye `{1, 2}` pe pehle woh subsets aate hain jisme `1` nahi hai. Pehle `-`, phir `2`.
:::

:::qa
Permutation mein used array kyun chahiye, subset mein kyun nahi?
---
Subset har step pe index `i + 1` karta hai. Pichla index wapas decision mein aata hi nahi. Ek number ek subset mein do baar aa hi nahi sakta. Permutation agla letter kahin se bhi le sakta hai, aage se ya peeche se. Isliye flag batata hai ki letter abhi use ho chuka hai ya nahi.
:::

:::qa
used[i] = false call ke baad kyun aata hai, call se pehle kyun nahi?
---
Call se pehle flag true hota hai, taaki andar ki calls is letter ko dobara na lein. Explore us true ke saath hota hai. Jab andar ki saari choices return ho jaayen, tab yeh letter agli bahar wali choice ke liye free chahiye. Agar false call se pehle likh do, to letter kabhi used dikhega hi nahi.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Subsets](https://leetcode.com/problems/subsets/) — Medium
2. [Permutations](https://leetcode.com/problems/permutations/) — Medium
3. [Combination Sum](https://leetcode.com/problems/combination-sum/) — Medium
4. [Word Search](https://leetcode.com/problems/word-search/) — Medium
5. [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) — Medium
6. [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) — Medium
