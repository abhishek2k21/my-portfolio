---
title: Sorting
slug: sorting
section: dsa
description: Bubble sort padosi badalta hai, merge sort aadha karke jodta hai, aur Arrays.sort roz ka sort hai.
tags: [sorting, bubble, merge]
---

## Why it matters

Sorting ka matlab hai numbers ko badhte order mein rakhna. Yahan bubble sort (`swapped` flag se `O(n)` best case), merge sort (`O(n log n)`), quick sort partition, selection/insertion sort, aur `Arrays.sort` (plus `Comparator`) ek saath aate hain.

Chhoti list par sab tez lagte hain, par bade `n` par `O(n²)` aur `O(n log n)` ka farq saaf dikhta hai.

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

#### 1.2 The sorted tail and early exit

`swapped` flag lagane se agar ek poore pass mein koi swap na ho (array pehle se sorted ho), to loop wahin ruk jaata hai—isliye bubble sort ka **best case `O(n)`** hota hai, jabki average aur worst case `O(n²)` rehte hain.

```java BubbleSort.java run
public class BubbleSort {
    public static void main(String[] args) {
        // lesson sample with early-exit swapped flag
        int[] a = {4, 1, 3, 2};
        for (int i = 0; i < a.length; i++) {
            boolean swapped = false;
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j] > a[j + 1]) {
                    int t = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = t;
                    swapped = true;
                }
            }
            if (!swapped) break;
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

#### 2.1 Split

`{5, 1, 4, 2}` ko baar-baar aadha todne par sorted halves `1, 5` aur `2, 4` milte hain, jinhe jodkar `1, 2, 4, 5` banta hai.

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
        int m = l + (r - l) / 2;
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

#### 3.2 Custom order with Comparator

`Arrays.sort(int[])` primitives ko seedha badhte order mein sort karta hai. Jab aapko custom order chahiye ho—jaise `Integer[]` ko ulta sort karna ya `int[][]` pairs ko pehle column se sort karna—tab `Comparator` dete hain: `Arrays.sort(pairs, (x, y) -> Integer.compare(x[0], y[0]))`. Dhyan rahe ki `x[0] - y[0]` ke bajaye `Integer.compare` likho taaki bade numbers par overflow na ho.

#### 3.3 When to write your own

> Yaad rakho: bubble padosi swap karta hai aur `swapped` flag se sorted input par `O(n)` mein ruk jaata hai. Merge do sorted hisse jodta hai, isliye `tmp` chahiye. Kaam ke `int` array pe `Arrays.sort` likho.

Chaar numbers ka trace band karo tab hi jab beech ke chhupe slots bhi sahi hon. Output ki kam lines aapko aadha sort na dikha dein.

### 4. Quick sort

#### 4.1 How partition works

Quick sort ek element ko **pivot** chunta hai (yahan aakhri element `a[r]`)—jaise ek height line. Ek boundary `i` rakho jo batati hai ki `i` ke left mein sab `<= pivot` hain. `j` ko left se `r - 1` tak chalao: jab bhi `a[j] <= pivot` mile, use `a[i]` se swap karke `i` ko aage badhao. Ant mein `a[r]` (pivot) ko `a[i]` par rakh do—ab pivot apni pakki jagah par hai, left chhote aur right bade hain.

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

### 5. Selection and Insertion sort

#### 5.1 Selection vs Insertion

- **Selection sort**: Har step par bache hue hisse mein se sabse chhota element dhoondhkar front par swap karta hai. Yeh hamesha `O(n²)` comparisons karta hai (best case bhi `O(n²)`), par sirf `O(n)` swaps karta hai.
- **Insertion sort**: Taash ke patte haath mein jamaane jaisa hai—agla element uthao aur pehle se sorted left hisse mein sahi jagah tak khiskao. Lagbhag sorted array par iska best case `O(n)` hai aur yeh stable rehta hai, jabki worst case `O(n²)` hai.

```java SelectionInsertionDemo.java run
import java.util.Arrays;
public class SelectionInsertionDemo {
    static void selectionSort(int[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] < a[minIdx]) minIdx = j;
            }
            int t = a[i];
            a[i] = a[minIdx];
            a[minIdx] = t;
        }
    }
    static void insertionSort(int[] a) {
        for (int i = 1; i < a.length; i++) {
            int key = a[i];
            int j = i - 1;
            while (j >= 0 && a[j] > key) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = key;
        }
    }
    public static void main(String[] args) {
        // selection and insertion sort on {4, 1, 3, 2}
        int[] s = {4, 1, 3, 2};
        selectionSort(s);
        System.out.println(Arrays.toString(s));
        int[] ins = {4, 1, 3, 2};
        insertionSort(ins);
        System.out.println(Arrays.toString(ins));
    }
}
```

**Expected output**

```output
[1, 2, 3, 4]
[1, 2, 3, 4]
```

## Dry run

Bubble sort `{4, 1, 3, 2}` ko `{1, 2, 3, 4}` banakar `1, 2, 4` print karta hai; merge sort `{5, 1, 4, 2}` par `1` aur `5`; `Arrays.sort` `{9, 2, 7}` par `2` aur `9`; quick sort `1 4 8` ke saath comparison counts `6` aur `4` print karta hai; aur `SelectionInsertionDemo` dono sorts se `[1, 2, 3, 4]` deta hai.

## Common mistakes

- Inner bound length - 1 - i bhoolna, jis se bubble sort un values ko phir padhta hai jo pehle se jagah pe hain.
- Temporary buffer ke bina merge karna, jis se ek half doosre ko overwrite kar de.
- Merge mein strict < jab equal keys apna order rakhein. Yeh merge <= use karta hai taaki left wala equal jeete.
- Yeh maan lena ki quick sort hamesha O(n log n) hai. Pivot ka choice cost ka hissa hai.

## Summary

- **1. Bubble sort.** `swapped` flag se sorted input par `O(n)` best case, warna `O(n²)`.
- **2. Merge sort.** Halves todta hai aur `tmp` buffer se `O(n log n)` mein merge karta hai.
- **3. Library & Comparator.** Kaam ke `int` array par `Arrays.sort`, custom order ke liye `Comparator` (`Integer.compare`).
- **4. Quick sort.** Pivot ke around partition: average `O(n log n)`, worst `O(n²)`, stack space `O(log n)` / `O(n)`.
- **5. Selection & Insertion.** Selection hamesha `O(n²)` comparisons (`O(n)` swaps); Insertion nearly-sorted par `O(n)` best case.

## Practice

1. `6, 2, 5, 3` ke pehle pass ke baad array kya hai? `6` aakhri slot pe kyun pahunchta hai?

:::answer
**Jawab:** pehle pass ke baad line `2, 5, 3, 6` hai. `6` aakhri slot pe padosi swaps se pahunchta hai: `6 > 2` swap (`2, 6, 5, 3`), `6 > 5` swap (`2, 5, 6, 3`), `6 > 3` swap (`2, 5, 3, 6`).

```java Dsa05Q1.java run
public class Dsa05Q1 {
    public static void main(String[] args) {
        // one neighbour pass pushes 6 to the end
        int[] a = {6, 2, 5, 3};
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
2
5
3
6
```
:::

2. `{7, 3, 9, 4}` par inner loop `a.length - 1 - i` tak kyun hai? `- i` hata do to sort galat hoga ya sirf slow?

:::answer
**Jawab:** `- i` hataane se sort galat nahi hota, sirf slow hota hai. Bound wale checks `6` hain, bina bound `12`. Dono ka ant `3 ... 9` hai. `length - 1` isliye hai kyunki `j` aur `j + 1` dono padhne hain.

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
        int[] withBound = {7, 3, 9, 4};
        int[] noBound = {7, 3, 9, 4};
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
3
9
3
9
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
`sort` khud ko do chhoti ranges par bulata hai jab tak base case `l >= r` na aa jaaye, phir dono sorted halves ko merge karke apna jawab banata hai.
:::

:::qa
Barabar elements pe bubble aur merge alag kyun dikh sakte hain?
---
Bubble `>` par swap karta hai (`>=` par nahi) aur merge `<=` par left wala pehle leta hai, isliye dono equal elements ka order preserve (stable) rakhte hain.
:::

:::qa
Arrays.sort naya array kyun nahi deta?
---
`Arrays.sort` `void` hai aur array ko in-place sort karta hai, isliye `a = Arrays.sort(a)` compile nahi hoga.
:::

:::qa
Interview mein bubble trace kaise dikhana chahiye?
---
Har pass ke baad poori array dikhao (`4, 1, 3, 2` -> `1, 3, 2, 4` -> `1, 2, 3, 4`) aur sorted tail ko alag mark karo taaki inner bound samajh aaye.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Sort an Array](https://leetcode.com/problems/sort-an-array/) — Medium
2. [Sort Colors](https://leetcode.com/problems/sort-colors/) — Medium (baad me, ch07 ke baad)
3. [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) — Easy
4. [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) — Medium (baad me, ch15 ke baad)
5. [Largest Number](https://leetcode.com/problems/largest-number/) — Medium (custom Comparator, §3.2)
6. [Relative Sort Array](https://leetcode.com/problems/relative-sort-array/) — Easy (custom Comparator, §3.2)
