---
title: Backtracking
slug: backtracking
section: dsa
description: Subsets by take-or-skip, and permutations with a used flag.
tags: [backtracking, subsets, permutations]
---

## Why it matters

Backtracking ek tarika hai choices ko try karne ka. Aap ek choice pakadte ho, us choice ke saath aage badhte ho, aur jab woh raasta khatam ho jaye to choice hata dete ho. Hataane ke baad agli choice saaf state se shuru hoti hai. Is chapter mein do chhote programs hain. Pehla subsets banata hai. Doosra permutations banata hai.

Abhishek, aap basic Java jaante ho: class, `main`, array, `if`, aur method call. Yahan recursion bhi hai. Recursion ka matlab hai ek method khud ko call kare, chhote kaam ke saath, aur ek base case pe ruk jaye. Backtracking recursion ke upar ek aadat hai. Call se wapas aane ke baad shared state ko purani halat mein lao.

SubsetDemo array `1, 2` ke subsets print karta hai. Order skip-first hai. Khali subset screen pe `-` dikhta hai. Uske baad `2`, phir `1`, phir `1,2`. PermDemo letters `A` aur `B` ke permutations print karta hai. Pehle `AB`, phir `BA`. Dono files poori hain. Output neeche likha hai. Pehle haath se order socho, phir print se match karo.

## Definition

Backtracking jawab ko ek choice ek baar banata hai, explore karta hai, phir agli choice se pehle us choice ko undo karta hai. Undo hi point hai. Subsets current value ko ya chhodte hain ya lete hain, phir agle index pe jaate hain. Permutations value ko used mark karte hain, gehrai mein jaate hain, phir mark hataate hain. Call stack path ko pakde rehta hai.

## Example

Brute force nested loops ki tarah bhi likha ja sakta hai, har position pe ek loop, jo sirf tab chalta hai jab length fixed aur chhoti ho. Better shape recursive choose, explore, undo hai. Subsets aur permutations ke liye wahi recursion optimal enumeration hai: har jawab ek baar banta hai, aur har fail hui branch store nahi hoti. Time phir bhi answers ki sankhya guna ek copy ke kaam ke barabar hai. n ke saare subsets O(2^n) outputs se kam mein enumerate nahi ho sakte.

#### 1.1 Three steps

Teen steps ka naam rakh lo, phir code padhna seedha ho jaata hai. Har step ek sentence mein bola ja sakta hai.

#### 1.2 Why undo

> Yaad rakho: choose, explore, undo. Shared `used` array pe `false` likhna undo hai. Naya `String` banane pe caller ka path khud waisa hi rehta hai.

Subset wale program mein bhi wahi teen steps hain, bas skip aur take do calls hain, aur path copy ki tarah aage jaata hai. Agle section mein un do calls ka order dekhte hain. Order yaad rakhna, kyunki print usi order mein banta hai.

#### 2.1 Skip then take

Array `{1, 2}` pe yeh tree banta hai. Shuru `i = 0`, path khali.

Isi order ko code neeche chalata hai. `main` ek `StringBuilder` banata hai, `go` ko `{1, 2}` deta hai, aur poora `out` ek line pe print karta hai.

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

`main` ke upar `go` static hai, isliye object banane ki zaroorat nahi. Aap methods wale chapter mein `static` dekh chuke ho. Yahan `static` isliye hai taaki `main` seedha `go` ko call kar sake.

#### 2.2 How to read the print

`-` khali subset hai. Dono numbers skip hue. Yeh valid subset hai. Use bhoolna common galti hai, kyunki khali group sochne mein ajeeb lagta hai. Code use dash se dikha kar bachata hai.

#### 3.2 Put the choice back

`A` aur `B` ka trace yeh hai. Shuru mein dono flags false hain, path khali hai.

Space sirf doosre permutation se pehle aata hai, kyunki pehli baar `out.length()` zero hota hai. Yeh wahi idea hai jo subset mein pipe ka tha. Separator tab lagta hai jab dabbe mein pehle se koi answer ho.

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

`continue` us index ko chhodta hai, method ko khatam nahi karta. Yeh operators wale chapter ka loop-control hai. Yahan uska kaam saaf hai: jo letter used hai, uspe explore mat karo. Agle index pe jao, shayad woh free ho.

Practice mein inhi do files ke numbers se sawal hain. Nayi file likhne se pehle in traces ko bina code dekhe bol kar dekho. Agar `BA` ka undo atak jaye, to section 3.2 ka trace phir se do flags ke saath chalao.

## Dry run

{1, 2} ke subsets -|2|1|1,2 print hote hain. Dash khaali subset hai. Phir woh branch jo sirf 2 leti hai, woh jo sirf 1 leti hai, aur woh jo 1 ke baad 2 leti hai. A aur B ke permutations AB BA print hote hain. Har path ek letter jodta hai, aur undo doosre letter ko woh slot deta hai. Undo bhool gaye to doosra permutation shuru hi nahi hota.

## Common mistakes

- Undo bhoolna. Used mark ya path ganda rehta hai, aur baad ki branches galat hoti hain.
- Take aur skip ko aise order mein karna jo aap samjha na sako. Yeh subset code pehle skip karta hai, phir take, isliye printed order fixed hai.
- Path ko sirf leaf pe copy karne ki jagah har node pe copy karna. Answers nahi badalte, kaam barbaad hota hai.
- Saare subsets ke liye polynomial time expect karna. Woh 2^n hote hain.

## Summary

- **1. Choose, explore, undo.** Teen steps ka naam rakh lo, phir code padhna seedha ho jaata hai.
- **2. Subsets.** Subset ka matlab hai array ke kuch numbers ka group.
- **3. Permutations.** Permutation ka matlab hai saare letters use hue, aur order alag ho sakta hai.
- choose, explore, undo. Shared `used` array pe `false` likhna undo hai. Naya `String` banane pe caller ka path khud waisa hi rehta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `{1, 2}` pe skip-first order mein chaar subsets kaun se hain, aur khali subset screen pe kaise dikhta hai?

:::answer
**Jawab:** char subsets `-`, `2`, `1`, aur `1,2` hain. Khali subset screen pe `-` hai. Skip `1`, skip `2`: path khali, dash. Skip `1`, take `2`: `2`. Take `1`, skip `2`: `1`. Take `1`, take `2`: `1,2`. Khali string seedha print karoge to dikhegi nahi, isliye dash.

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
**Jawab:** take baad mein chalti hai kyunki skip wali call code mein upar hai aur poori return hone ke baad hi take shuru hoti hai. Isi wajah se print `-` aur `2` pehle aate hain.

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
**Jawab:** comma tab lagta hai jab path pehle se khali nahi hai. Khali path pe sirf `1`. Path `1` pe `1,2`. Pehla number akele hai, uske aage comma lagoge to `,1` ban jaayega, jo subset nahi dikhta. Doosra number judte waqt beech ka comma separator hai.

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
Recursion ka matlab hai method khud ko call karti hai, aur base case pe rukti hai. Call stack us kaam ko sambhalti hai. Factorial jaisa recursion ek hi raasta niche jaata hai aur ek number lekar upar aata hai. Wahan choice ki list nahi hoti.
:::

:::qa
SubsetDemo khali subset ko dash kyun banata hai?
---
Khali path ek sahi subset hai. Dono numbers skip hue, aur base case phir bhi chalta hai. Agar code khali string ko seedha append kare, to print mein woh hissa dikhai nahi dega. Padhne wala sochega ki teen subsets hain. Dash ek nishaan hai, number nahi. Pipe uske baad tab aata hai jab doosra subset judta hai.
:::

:::qa
Skip pehle likhne se output ka order kya ban jaata hai?
---
Java method ko upar se neeche chalti hai. `go` ke andar pehli recursive call skip hai, doosri take hai. Skip wali call poori tarah return hone ke baad hi take wali call shuru hoti hai. Isliye `{1, 2}` pe pehle woh subsets aate hain jisme `1` nahi hai. Pehle `-`, phir `2`.
:::

:::qa
Permutation mein used array kyun chahiye, subset mein kyun nahi?
---
Subset har step pe index `i + 1` karta hai. Pichla index wapas decision mein aata hi nahi. Ek number ek subset mein do baar aa hi nahi sakta, kyunki array ke us index pe dobara call nahi hoti. Permutation agla letter kahin se bhi le sakta hai, aage se ya peeche se.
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
