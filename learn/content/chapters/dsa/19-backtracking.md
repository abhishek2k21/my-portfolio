---
title: Backtracking
slug: backtracking
section: dsa
description: Take-or-skip se subsets, used flag se permutations, duplicate skipping, aur N-Queens pruning.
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

#### 1.1 Why undo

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

#### 3.1 Put the choice back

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

#### 4.1 Duplicates and pruning (N-Queens)

Duplicates handling ko aise samjhein jaise aapke paas do bilkul ek jaisi safed shirts hon—pehle kapde sort karein taaki ek jaise items saath aa jaayein, phir ek hi level par doosri safed shirt tabhi chhod dein jab pehli ko abhi skip kiya gaya ho. Subsets mein `Arrays.sort(a)` ke baad `if (i > start && a[i] == a[i - 1]) continue;` duplicate subsets rokta hai, aur permutations mein `if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue;` duplicate branches rokta hai.

Pruning ka matlab hai galat raaste ko poora bharne se pehle hi kaat dena, jaise N-Queens mein do queens ko ek column ya diagonal par rakhte hi aage ki rows try hi na karna. `col[c]`, `diag1[r - c + n]`, aur `diag2[r + c]` arrays se har check `O(1)` mein hota hai; `n = 4` par poora `4^4 = 256` boards banane ke bajaye pruning sirf `2` valid solutions ginti hai.

```java NQueensCount.java run
public class NQueensCount {
    static int solve(int r, int n, boolean[] col, boolean[] d1, boolean[] d2) {
        if (r == n) return 1;
        int ways = 0;
        for (int c = 0; c < n; c++) {
            int id1 = r - c + n;
            int id2 = r + c;
            if (col[c] || d1[id1] || d2[id2]) continue; // prune attacked square
            col[c] = d1[id1] = d2[id2] = true;
            ways += solve(r + 1, n, col, d1, d2);
            col[c] = d1[id1] = d2[id2] = false;
        }
        return ways;
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(solve(0, n, new boolean[n], new boolean[2 * n], new boolean[2 * n]));
    }
}
```

**Expected output**

```output
2
```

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
- Chhote demos mein har node par immutable `String` copy karna (jaise `path + a[i]`) theek chalta hai, lekin bade inputs par shared `StringBuilder` ya `List` ko mutate karke sirf leaf par copy karein taaki har call par `O(n)` extra copy na ho.
- Saare subsets ke liye polynomial time expect karna. Woh `2^n` hote hain.

## Summary

- **Choose, explore, undo.** Ek choice try karo, aage jao, phir use hatao taaki agli choice saaf ho.
- **Subsets.** `{1, 2}` skip-first order mein `-|2|1|1,2` print karta hai, aur dash khali subset hai.
- **Permutations.** `A` aur `B` pe pehle `AB` banta hai, undo ke baad `BA` banta hai.
- **Used flag.** Permutation mein flag chahiye, kyunki agla letter kahin se bhi aa sakta hai.
- **Duplicates and pruning.** Sort karke same-level duplicates skip karo, aur N-Queens jaisi problems mein invalid branch turant prune karo (`n = 4` par `2` solutions).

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

3. Naye input `{1, 2, 2}` par bina duplicate wale kitne unique subsets bante hain?

:::answer
**Jawab:** `6` unique subsets bante hain: `[]`, `[1]`, `[1,2]`, `[1,2,2]`, `[2]`, aur `[2,2]`. Sort karne ke baad jab ek hi level par `i > start && a[i] == a[i - 1]` ho to doosra `2` skip ho jaata hai, isliye `[1,2]` aur `[2]` do baar nahi bante.

```java Dsa19Q3.java run
import java.util.Arrays;

public class Dsa19Q3 {
    static int countUnique(int[] a, int start) {
        int total = 1; // count current subset
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) continue;
            total += countUnique(a, i + 1);
        }
        return total;
    }
    public static void main(String[] args) {
        // new input with duplicates: sort first, then skip same-level repeats
        int[] a = {2, 1, 2};
        Arrays.sort(a);
        System.out.println(countUnique(a, 0));
    }
}
```

**Expected output**

```output
6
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
