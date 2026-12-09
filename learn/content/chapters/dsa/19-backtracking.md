---
title: Backtracking
slug: backtracking
section: dsa
description: Subsets by take-or-skip, and permutations with a used flag.
tags: [backtracking, subsets, permutations]
---

## Why it matters

Backtracking choices try karta hai.
Aap ek choice pakadte ho.
Us choice ke saath aage badhte ho.
Jab woh raasta khatam ho jaye, choice hata dete ho.
Hataane ke baad agli choice saaf state se shuru hoti hai.

Is chapter mein do chhote programs hain.
Pehla subsets banata hai.
Doosra permutations banata hai.
Aap recursion pehle se jaante ho.
Recursion ka matlab hai ek method khud ko call kare.
Woh chhote kaam ke saath call karti hai.
Base case pe ruk jaati hai.
Backtracking us recursion ke upar ek aadat hai.
Call se wapas aane ke baad shared state ko purani halat mein lao.

`SubsetDemo` array `1, 2` ke subsets print karta hai.
Order skip-first hai.
Khali subset screen pe `-` dikhta hai.
Uske baad `2` aata hai.
Phir `1` aata hai.
Phir `1,2` aata hai.
`PermDemo` letters `A` aur `B` ke permutations print karta hai.
Pehle `AB` aata hai.
Phir `BA` aata hai.

Asli job mein search aise hi chalti hai.
Ek letter try karo, aur raasta band ho to use hatao.

## Definition

Backtracking ek choice try karta hai, phir use undo karta hai.
English term backtracking yahi hai.
Undo hi point hai.
Subsets current value ko ya chhodte hain ya lete hain.
Phir agle index pe jaate hain.
Permutations value ko used mark karte hain.
Gehrai mein jaate hain.
Phir mark hataate hain.
Call stack path ko pakde rehta hai.
Chhota example `{1, 2}` hai.
Print `-|2|1|1,2` hai.

## Example

Brute force nested loops ki tarah bhi likha ja sakta hai.
Har position pe ek loop.
Yeh tabhi chalta hai jab length fixed aur chhoti ho.

Better shape recursive choose, explore, undo hai.
Teen steps ka naam rakh lo.
Choose ek choice pakadta hai.
Explore us choice ke saath aage jaata hai.
Undo choice hataata hai, taaki agli choice saaf shuru ho.

Subsets aur permutations ke liye wahi recursion optimal enumeration hai.
Har jawab ek baar banta hai.
Har fail hui branch store nahi hoti.
Time phir bhi answers ki sankhya guna ek copy ke kaam ke barabar hai.
`n` ke saare subsets `O(2^n)` outputs se kam mein enumerate nahi ho sakte.

#### 1.2 Why undo

> Yaad rakho: choose, explore, undo. Shared `used` array pe `false` likhna undo hai. Naya `String` banane pe caller ka path khud waisa hi rehta hai.

Subset wale program mein bhi wahi teen steps hain.
Skip aur take do calls hain.
Path copy ki tarah aage jaata hai.
Order yaad rakho, kyunki print usi order mein banta hai.

#### 2.1 Skip then take

Array `{1, 2}` pe tree yeh hai.
Shuru `i = 0`, path khali.

Pehli call skip hai.
`i` `1` ho jaata hai, path ab bhi khali.
Uske andar phir skip: `i` `2` hai, path khali, dash print hota hai.
Phir take `2`: path `2` hai, `2` print hota hai.

Wapas `i = 0` pe take `1` chalti hai.
Path `1` ban jaata hai.
Skip `2`: path `1` print hota hai.
Take `2`: path `1,2` print hota hai.

Isi order ko code neeche chalata hai.
`main` ek `StringBuilder` banata hai.
`go` ko `{1, 2}` deta hai.
Poora `out` ek line pe print hota hai.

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

`-` khali subset hai.
Dono numbers skip hue.
Yeh valid subset hai.
Khali group bhoolna common galti hai.
Code use dash se dikha kar bachata hai.
Khali string seedha print karoge to dikhegi nahi.

`2` woh subset hai jisme `1` skip hua aur `2` liya gaya.
`1` baad mein aata hai kyunki `1` ki take call skip call ke return ke baad chalti hai.
`1,2` aakhri hai.
Dono liye gaye.
Comma tab laga jab path pehle se `"1"` tha.

#### 3.2 Put the choice back

`A` aur `B` ka trace yeh hai.
Shuru mein dono flags false hain.
Path khali hai.

Pehle index `0` pe `A` lo.
`used[0]` true ho jaata hai.
Path `A` hai.
Andar `A` used hai, isliye `continue` us index ko chhodta hai.
`B` free hai.
Path `AB` ban jaata hai.
Length poori hai, isliye `AB` print hota hai.
Wapas aate hi `used[1]` false ho jaata hai.
Phir `used[0]` false ho jaata hai.

Ab index `1` pe `B` lo.
`used[1]` true hai.
Path `B` hai.
Andar `A` free hai.
Path `BA` print hota hai.
Undo `A` ko free karta hai.
Phir undo `B` ko free karta hai.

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

`continue` us index ko chhodta hai.
Method khatam nahi hota.
Jo letter used hai, uspe explore mat karo.
Agle index pe jao.
Woh free ho sakta hai.

Agar `used[i] = false` bhool jao to `A` used pada rehta hai, aur `BA` shuru hi nahi hota.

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
