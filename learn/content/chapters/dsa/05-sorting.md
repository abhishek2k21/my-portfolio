---
title: Sorting
slug: sorting
section: dsa
description: Bubble sort padosi badalta hai, merge sort aadha karke jodta hai, aur Arrays.sort roz ka sort hai.
tags: [sorting, bubble, merge]
---

## Why it matters

Sorting ka matlab hai numbers ko ek order mein rakhna—yahan badhte hue order mein, chhota left aur bada right. Aap loops, arrays, aur recursion ka base case pehle hi jaan chuke ho, aur sorting in teeno ko ek kaam par lagati hai.

Is chapter mein teen sawal hain: bubble sort padosiyon ko swap karke sorted tail kyun chhodta hai, merge sort list ko aadha kyun todta hai aur do sorted hisse kaise jodta hai, aur `Arrays.sort` kab likhna chahiye jabki apna sort kab.

Teen programs hain: bubble sort `{4, 1, 3, 2}` ko `{1, 2, 3, 4}` banakar index `0`, `1`, aur `3` (`1`, `2`, `4`) print karta hai; merge sort `{5, 1, 4, 2}` sort karke pehla `1` aur aakhri `5` print karta hai; aur `Arrays.sort` `{9, 2, 7}` par `2` aur `9` print karta hai. Beech ke numbers gayab nahi hote, bas print nahi hote, isliye poori line paper par likhkar trace karo.

Chhoti list par teeno sort ek jaise tez lagenge, par farq bade `n` par dikhta hai: bubble nested loops chalata hai, merge list ko baar-baar aadha karta hai, aur jab sirf kaam khatam karna ho to library hi best hai.

## Definition

Sorting values ko order mein rakhta hai: bubble sort padosiyon ko tab tak swap karta hai jab tak ek pass mein koi swap na bache, merge sort line ko todkar halves ko sort karta hai aur extra buffer se merge karta hai, aur quick sort ek pivot chunkar line ko uske around partition karta hai.

Chhota example: `{4, 1}` par bubble sort `4` aur `1` ko badalkar `{1, 4}` bana deta hai, jabki `Arrays.sort` woh library sort hai jise tab use karte hain jab problem kisi khaas algorithm ko dikhane ko na kahe.

## Example

Brute matlab pehla slow tarika—yahan bubble sort, jisme baar-baar padosi swaps aur `O(n²)` comparisons hote hain. Better matlab steps ginna: merge sort `O(n log n)` time deta hai aur buffer par `O(n)` extra space kharch karta hai. Optimal matlab tight family ka naam bolna, jaise `O(n log n)`, jo aam Java code mein `Arrays.sort` hai jab tak interviewer partition ki kahani na maange. Quick sort wahi kahani hai: iska average `O(n log n)` hai, par pehle se sorted row par bura pivot `O(n²)` ki taraf gir sakta hai.

### 1. Bubble sort

Bubble sort ka rule chhota hai: do padosi dekho, aur agar left wala bada ho to unhe swap kar do. Is `if` ko baaki list ki chinta nahi hoti—loops bas yeh rule baar-baar chalate hain.

#### 1.1 Swap neighbours

```text
t = a[j]
a[j] = a[j + 1]
a[j + 1] = t
```

#### 1.2 The sorted tail

```java BubbleSort.java run
public class BubbleSort {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {4, 1, 3, 2};
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                }
            }
        }
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
1
2
4
```

### 2. Merge sort

Merge sort padosiyon ko baar-baar nahi khinchta, balki list ko tab tak todta hai jab tak ek element na bache (jo pehle se sorted hai), aur phir do sorted hisson ko milata hai.

#### 2.2 Merge two halves

```text
while both halves have items, take the smaller head
copy what is left in the other half
write tmp back into a
```

```java MergeSortDemo.java run
public class MergeSortDemo {
    static void merge(int[] a, int l, int m, int r, int[] tmp) {
        int i = l, j = m + 1, k = l;
        while (i <= m && j <= r) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else tmp[k++] = a[j++];
        }
        while (i <= m) tmp[k++] = a[i++];
        while (j <= r) tmp[k++] = a[j++];
        for (int t = l; t <= r; t++) a[t] = tmp[t];
    }
    static void sort(int[] a, int l, int r, int[] tmp) {
        if (l >= r) return;
        int m = (l + r) / 2;
        sort(a, l, m, tmp);
        sort(a, m + 1, r, tmp);
        merge(a, l, m, r, tmp);
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {5, 1, 4, 2};
        sort(a, 0, a.length - 1, new int[a.length]);
        System.out.println(a[0]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
1
5
```

`5, 1, 4, 2` sort hone ke baad `1, 2, 4, 5` ban jaata hai: pehli line pehla slot (`1`) aur doosri line aakhri slot (`5`) print karti hai, jabki `a[1] = 2` aur `a[2] = 4` output mein nahi dikhte.

### 3. The library

Apna sort samajhne ke liye hota hai, jabki roz ke code mein library call ki jaati hai—Java mein `Arrays.sort`.

#### 3.1 Arrays.sort

```java BuiltInSort.java run
import java.util.Arrays;
public class BuiltInSort {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {9, 2, 7};
        Arrays.sort(a);
        System.out.println(a[0]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
2
9
```

`9, 2, 7` sort hone ke baad `2, 7, 9` ban jaata hai, isliye pehli line sabse chhota (`2`) aur doosri line sabse bada (`9`) print karti hai, jabki index `1` par `7` aapke trace mein rehta hai.

#### 3.2 When to write your own

> Yaad rakho: bubble padosi swap karta hai aur tail ko chhod deta hai. Merge do sorted hisse jodta hai, isliye `tmp` chahiye. Kaam ke `int` array pe `Arrays.sort` likho.

Chaar numbers ka trace band karo tab hi jab beech ke chhupe slots bhi sahi hon. Output ki kam lines aapko aadha sort na dikha dein.

#### 4.2 Average and the worst case

```java QuickSortDemo.java run
public class QuickSortDemo {
    static int compares;
    static void sort(int[] a, int l, int r) {
        if (l >= r) return;
        int pivot = a[r];
        int i = l;
        for (int j = l; j < r; j++) {
            compares++;
            if (a[j] <= pivot) {
                int t = a[i];
                a[i] = a[j];
                a[j] = t;
                i++;
            }
        }
        int t = a[i];
        a[i] = a[r];
        a[r] = t;
        sort(a, l, i - 1);
        sort(a, i + 1, r);
    }
    static int run(int[] src) {
        compares = 0;
        int[] a = src.clone();
        sort(a, 0, a.length - 1);
        return compares;
    }
    public static void main(String[] args) {
        // last element is the pivot; count compares on two shapes
        int[] mixed = {5, 1, 4, 2, 8};
        sort(mixed, 0, mixed.length - 1);
        System.out.println(mixed[0] + " " + mixed[2] + " " + mixed[4]);
        System.out.println(run(new int[]{1, 2, 3, 4}));
        System.out.println(run(new int[]{3, 1, 4, 2}));
    }
}
```

**Expected output**

```output
1 4 8
6
4
```

> Yaad rakho: average `O(n log n)` hai jab pivot aadha kaate. Worst `O(n^2)` hai jab pivot har baar kinare pe settle ho, jaise sorted input aur last pivot. Space stack ki gehrai hai, average `O(log n)`, worst `O(n)`.

## Dry run

Bubble sort `{4, 1, 3, 2}` se shuru hota hai aur padosi swaps se `{1, 2, 3, 4}` banakar index `0`, `1`, aur `3` (`1`, `2`, aur `4`) print karta hai jabki index `2` par `3` chhupa rehta hai. `Arrays.sort` `{9, 2, 7}` par naye ends `2` aur `9` print karta hai, aur quick sort mixed row ke teen slots (`1 4 8`) ke saath `run` method se laute comparison counts `6` aur `4` print karta hai.

## Common mistakes

- Inner bound length - 1 - i bhoolna, jis se bubble sort un values ko phir padhta hai jo pehle se jagah pe hain.
- Temporary buffer ke bina merge karna, jis se ek half doosre ko overwrite kar de.
- Merge mein strict < jab equal keys apna order rakhein. Yeh merge <= use karta hai taaki left wala equal jeete.
- Yeh maan lena ki quick sort hamesha O(n log n) hai. Pivot ka choice cost ka hissa hai.

## Summary

- **1. Bubble sort.** Baaki list ki chinta is `if` ko nahi hai.
- **2. Merge sort.** Merge sort padosi ko baar baar nahi khinchta.
- **4. Quick sort.** Quick sort ek element ko uski final jagah pe pahunchata hai, aur baaki list ko do hisse mein baant deta hai.
- Bubble padosi swap karta hai aur tail ko chhod deta hai, merge do sorted hisse jodta hai isliye `tmp` chahiye, aur kaam ke `int` array par `Arrays.sort` likho.
- Average `O(n log n)` hai jab pivot aadha kaate, aur worst `O(n^2)` hai jab pivot har baar kinare par settle ho (jaise sorted input aur last pivot). Space stack ki gehrai hai: average `O(log n)`, worst `O(n)`.

## Practice

1. `4, 1, 3, 2` ke pehle pass ke baad array kya hai? `4` aakhri slot pe kyun pahunchta hai?

:::answer
**Jawab:** pehle pass ke baad line `1, 3, 2, 4` hai. `4` aakhri slot pe padosi swaps se pahunchta hai. `j = 0`: `4 > 1`, swap, line `1, 4, 3, 2`. `j = 1`: `4 > 3`, swap, line `1, 3, 4, 2`.

```java Dsa05Q1.java run
public class Dsa05Q1 {
    public static void main(String[] args) {
        // one neighbour pass pushes 4 to the end
        int[] a = {4, 1, 3, 2};
        for (int j = 0; j < a.length - 1; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
            }
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
1
3
2
4
```
:::

2. Inner loop `a.length - 1 - i` tak kyun hai? `- i` hata do to sort galat hoga ya sirf slow?

:::answer
**Jawab:** `- i` hataane se sort galat nahi hota, sirf slow hota hai. Bound wale checks `6` hain, bina bound `12`. Dono ka ant `1 ... 4` hai. `length - 1` isliye hai kyunki `j` aur `j + 1` dono padhne hain.

```java Dsa05Q2.java run
public class Dsa05Q2 {
    static int checks(int[] a, boolean skipTail) {
        int seen = 0;
        for (int i = 0; i < a.length; i++) {
            int limit = skipTail ? a.length - 1 - i : a.length - 1;
            for (int j = 0; j < limit; j++) {
                seen++;
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                }
            }
        }
        return seen;
    }
    public static void main(String[] args) {
        // both finish sorted; the tail bound only cuts checks
        int[] withBound = {4, 1, 3, 2};
        int[] noBound = {4, 1, 3, 2};
        System.out.println(checks(withBound, true));
        System.out.println(checks(noBound, false));
        System.out.println(withBound[0]);
        System.out.println(withBound[3]);
        System.out.println(noBound[0]);
        System.out.println(noBound[3]);
    }
}
```

**Expected output**

```output
6
12
1
4
1
4
```
:::

3. Merge `l >= r` pe kyun return karta hai? Ek element ko sort karne ko kya bacha hai?

:::answer
**Jawab:** `l >= r` pe return isliye hai kyunki ek index, ya khali range, todne layak nahi. Ek element mein sort karne ko kuch nahi bachta. `l = 2, r = 2` ek hi slot hai. Woh pehle se order mein hai.

```java Dsa05Q3.java run
public class Dsa05Q3 {
    static String decide(int l, int r) {
        if (l >= r) return "stop";
        return "split";
    }
    public static void main(String[] args) {
        // one index has nothing left to split
        System.out.println(decide(2, 2));
        System.out.println(decide(0, 3));
    }
}
```

**Expected output**

```output
stop
split
```
:::

## Interview Q&A

:::qa
Bubble sort ko O(n^2) kyun kehte hain jab tail har pass chhoti ho jaati hai?
---
Tail ki bachat constant ko aur chhote terms ko chhuti hai. Comparisons phir bhi lagbhag `n + (n - 1) + ... + 1` hain. Is jod ka bada term `n^2` hai. Complexity chapter ne yahi kaha tha: sabse tez badhne wala term naam ban jaata hai. Chaar elements pe yeh chhota lagta hai.
:::

:::qa
Merge sort recursion chapter se kaise judta hai?
---
`sort` khud ko do chhoti ranges pe bulata hai. Base case `l >= r` hai, jahan aur todne ko kuch nahi. Har call ko bharosa hai ki chhoti range sorted wapas aayegi. Phir woh do ranges ko merge karke apna jawab banati hai. Yeh wahi "chhota sawal, phir jodo" hai. Farq shrink ka hai.
:::

:::qa
Barabar elements pe bubble aur merge alag kyun dikh sakte hain?
---
Bubble `>` pe swap karta hai, `>=` pe nahi. Barabar padosi apni jagah rehte hain. Merge `<=` pe left wala pehle leta hai. Dono stable behaviour ki taraf hain, is chhote code mein. Do same numbers ka aapas ka order result ki value nahi badalta.
:::

:::qa
Arrays.sort naya array kyun nahi deta?
---
Yeh method `void` jaisa kaam karta hai aapke array pe. Woh andar ki values badalta hai. Variable `a` usi object ko point karta rehta hai. Naya reference nahi milta. Isliye `a = Arrays.sort(a)` mat likhna. Woh compile nahi hoga, kyunki assign karne ko koi array return nahi ho raha.
:::

:::qa
Interview mein bubble trace kaise dikhana chahiye?
---
Poori array har swap ke baad likho, sirf ant ka order nahi. `4, 1, 3, 2` se `1, 4, 3, 2`, phir `1, 3, 4, 2`, phir `1, 3, 2, 4`. Phir dusra pass `1, 2, 3, 4`. Tail ko alag se gher lo, taaki dikhe inner loop chhota kyun hua.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Sort an Array](https://leetcode.com/problems/sort-an-array/) — Medium
2. [Sort Colors](https://leetcode.com/problems/sort-colors/) — Medium
3. [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) — Easy
4. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — Medium
5. [Largest Number](https://leetcode.com/problems/largest-number/) — Medium
6. [Relative Sort Array](https://leetcode.com/problems/relative-sort-array/) — Easy
