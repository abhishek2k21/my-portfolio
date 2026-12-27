---
title: Arrays
slug: arrays
section: dsa
description: Prefix se range ka sum, 1 ya k steps right rotate, aur Kadane ka sabse bada lagatar sum.
tags: [arrays, prefix-sum, rotation]
---

## Why it matters

Aap array ke slot, index, aur `length` jaan chuke ho. DSA mein usi line par sawal aate hain—kisi range ka sum nikalna, array ko `1` ya `k` steps rotate karna, ya sabse bada contiguous subarray dhoondhna. Pehla array `2, 1, 3, 4` hai (prefix `10`, index `1` se `3` ka sum `8`), aur rotate samples `1, 2, 3, 4` aur `1, 2, 3, 4, 5` hain.

## Definition

Array slots ki ek fixed line hai, jahan index `0` pehli slot aur `length - 1` aakhri legal index hai.

Index `i` par prefix, `0` se `i` tak ka total hota hai (dono ends samet). Right rotation by one aakhri value ko index `0` par laata hai aur baaki sabko ek step right khiskata hai, jabki Kadane ka running sum woh best contiguous stretch rakhta hai jo isi index par khatam hota hai.

Chhota example: `{2, 1, 3}` ka prefix `{2, 3, 6}` hai, isliye index `1` se `2` ka sum `6 - 2 = 4` hai, jahan `2` range se pehle ka total hai.

:::diagram
title: Index 0 pehli slot hai
caption: Paanch values ek array mein hain. Slot 0 mein 4 hai. Length 5 hai, isliye aakhri legal index 4 hai. Index 5 array ke bahar hai.
lane: [0] 4 | [1] 7 | [2] 3 | [3] 8 | [4] 5
:::

## Example

Brute matlab pehla slow tarika—yahan har range ko naye loop se jodna, jisse line baar baar padhni padti hai. Better matlab steps ginna: prefix ek baar `O(n)` mein banao, phir har range ek subtraction hai. Optimal matlab tight family ka naam bolna, jaise `O(1)` per query jab array badalta nahi. Isi tarah doosra array banana sahi rotate hai par extra space leta hai, jabki optimal in-place walk last value bacha ke end se chalta hai. Kadane ek hi pass mein best stretch rakhta hai.

### 1. Prefix sums

Har baar range ko shuru se jodna mehnga ho jaata hai. Prefix us jod ko pehle se rakh leta hai. Ek slot yaad rakhta hai ki yahan tak ka total kya hai.

#### 1.1 Build the prefix

```text
pre[0] = a[0];
pre[i] = pre[i - 1] + a[i];
```

#### 1.2 A range sum

```java PrefixSum.java run
public class PrefixSum {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 3, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        int sum = pre[3] - pre[0];
        System.out.println(pre[3]);
        System.out.println(sum);
    }
}
```

**Expected output**

```output
10
8
```

### 2. Rotate

Right rotate by one ka matlab hai har value ek index aage khisak jaaye aur aakhri slot ki value front par aa jaaye. Array ki length nahi badalti, sirf values ghoomti hain.

#### 2.1 Index movement (by 1)

```text
last = a[length - 1]
a[i] = a[i - 1]    // i end se 1 tak
a[0] = last
```

```java RotateRight.java run
public class RotateRight {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 3, 4};
        int last = a[a.length - 1];
        for (int i = a.length - 1; i > 0; i--) a[i] = a[i - 1];
        a[0] = last;
        System.out.println(a[0]);
        System.out.println(a[1]);
        System.out.println(a[3]);
    }
}
```

**Expected output**

```output
4
1
3
```

#### 2.2 Rotate by k (3-reverse trick)

Socho paanch dibbon ki ek train `[1, 2, 3, 4, 5]` hai, aur aakhri `k = 2` dibbon ko aage laana hai. Ek-ek karke `k` baar shift karna `O(n * k)` lega. Iske bajaye teen baar palat do: pehle poori train palto (`5, 4, 3, 2, 1`), phir pehle `k` dibbe palto (`4, 5, 3, 2, 1`), aur phir baaki `n - k` dibbe palto (`4, 5, 1, 2, 3`). Hamesha pehle `k = ((k % n) + n) % n` se normalize kar lo taaki `k >= n` aur negative `k` (left rotation) dono safely wrap ho jaayein. Yeh `O(n)` time aur `O(1)` extra space leta hai.

```java RotateByK.java run
import java.util.Arrays;
public class RotateByK {
    static void reverse(int[] a, int l, int r) {
        while (l < r) {
            int t = a[l];
            a[l] = a[r];
            a[r] = t;
            l++;
            r--;
        }
    }
    static void rotate(int[] a, int k) {
        int n = a.length;
        if (n == 0) return;
        k = ((k % n) + n) % n;
        reverse(a, 0, n - 1);
        reverse(a, 0, k - 1);
        reverse(a, k, n - 1);
    }
    public static void main(String[] args) {
        // rotate right by k = 2, k = 7 (wraps), and k = -1 (left by 1)
        int[] a = {1, 2, 3, 4, 5};
        rotate(a, 2);
        System.out.println(Arrays.toString(a));
        int[] b = {1, 2, 3, 4, 5};
        rotate(b, 7);
        System.out.println(Arrays.toString(b));
        int[] c = {1, 2, 3, 4, 5};
        rotate(c, -1);
        System.out.println(Arrays.toString(c));
    }
}
```

**Expected output**

```output
[4, 5, 1, 2, 3]
[4, 5, 1, 2, 3]
[2, 3, 4, 5, 1]
```

### 3. Kadane's algorithm

#### 3.1 The running sum

Ungli rakh ke step by step chalo:

- `1` aata hai: `-2 + 1 = -1`, par akela `1` bada hai, isliye `cur` aur `best` dono `1` ho jaate hain.
- `-3` aata hai: `1 + -3 = -2`, jo `-3` se bada hai, isliye `cur = -2` aur `best = 1`.
- `4` aata hai: `-2 + 4 = 2`, par akela `4` bada hai, isliye `cur` aur `best` dono `4` ban jaate hain.
- `-1` aata hai: `4 + -1 = 3`, isliye hissa chalta rehta hai (`cur = 3`, `best = 4`).
- `2` aur `1` aate hain: `cur` aur `best` pehle `5` aur phir `6` ho jaate hain (window `4, -1, 2, 1`).
- `-5` aur `4` aate hain: `cur` `1` aur `5` tak jaata hai par `6` se chhota rehta hai, isliye `6` final jawab hai.

Khali array par `a[0]` crash karega, isliye pehle length check karo. Ek element par loop nahi chalta aur wahi element best hota hai.

#### 3.2 All negative, and a zero

Teesra sample `{0}` hai, jahan loop nahi chalta aur output `0` aata hai—zero ek valid subarray hai.

```java KadaneDemo.java run
public class KadaneDemo {
    static int maxSum(int[] a) {
        // cur is this stretch, best is the winner so far
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
        System.out.println(maxSum(new int[]{0}));
    }
}
```

**Expected output**

```output
6
-1
0
```

> Yaad rakho: har index pe ya to purana sum jodo, ya yahin se naya hissa shuru karo. `best` kabhi chhote `cur` ki wajah se neeche nahi aata. Khali array pe `a[0]` mat padhna.

## Dry run

`2, 1, 3, 4` ka prefix `2, 3, 6, 10` banta hai, isliye `10` aur range `1..3` (`10 - 2 = 8`) print hote hain. Rotate `1, 2, 3, 4` ko `4, 1, 2, 3` banata hai (`4, 1, 3` print), `RotateByK` `{1, 2, 3, 4, 5}` ko `k = 2` aur `k = 7` par `[4, 5, 1, 2, 3]` aur `k = -1` par `[2, 3, 4, 5, 1]` banata hai, aur Kadane `6`, `-1`, aur `0` deta hai.

## Common mistakes

- prefix[L - 1] ki jagah prefix[L] ghatana, jis se a[L] gir jaata hai.
- Index 0 ke left dekhna. Jo range 0 se shuru ho, uska jawab seedha prefix[R] hai.
- Left se rotate karna. Pehli likhai agle original value ko mita deti hai.
- a[length] padhna. Aakhri legal index length - 1 hai, aur khali array pe Kadane ka slot 0 hai hi nahi.

## Summary

- **Prefix.** Ek baar jodo. Range `L` se `R` ka sum `pre[R] - pre[L - 1]` hai. `L = 0` pe seedha `pre[R]` hai.
- **Rotate.** Ek step mein last value bacha kar end se shift karo; `k` steps ke liye `k = ((k % n) + n) % n` lekar teen reverse (poora, `0..k-1`, `k..n-1`) `O(n)` time aur `O(1)` space mein karte hain.
- **Bounds.** Index `0` pehli slot hai. Aakhri legal index `length - 1` hai. `a[length]` array ke bahar hai.
- **Kadane.** Har index pe purana sum jodo, ya yahin se naya hissa shuru karo. `best` chhote `cur` se neeche nahi aata.
- **Edges.** Khali array pe `a[0]` mat padhna. Sab negative ho to sabse bada number hi best hai. Akela `0` valid hai.

## Practice

1. Array `5, 2, 6, 1` pe `pre[2]` kitna hai, aur woh kaun se indexes ka sum hai?

:::answer
**Jawab:** `pre[2]` `13` hai. Woh indexes `0`, `1`, aur `2` ka sum hai: `5 + 2 + 6`. `a = {5, 2, 6, 1}`. `pre[0]` seedha `5` hai. `pre[1] = 5 + 2 = 7`. `pre[2] = 7 + 6 = 13`.

```java Dsa02Q1.java run
public class Dsa02Q1 {
    public static void main(String[] args) {
        // prefix at index 2 covers slots 0, 1, and 2
        int[] a = {5, 2, 6, 1};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[2]);
        System.out.println(a[0] + a[1] + a[2]);
    }
}
```

**Expected output**

```output
13
13
```
:::

2. Array `3, 8, 2, 4` par indexes `1` se `3` ka sum `pre[3] - pre[0]` kyun hai? `pre[3] - pre[1]` galat kyun hai?

:::answer
**Jawab:** `14` sahi hai (`8 + 2 + 4`). `pre[3] - pre[1]` `6` deta hai, woh galat hai. Prefix: `3, 11, 13, 17`. `pre[3]` poori line `17` hai, aur `pre[0] = 3` hatane par `14` milta hai, jabki `pre[1]` hatane par `8` bhi gir jaata hai.

```java Dsa02Q2.java run
public class Dsa02Q2 {
    public static void main(String[] args) {
        // subtract the slot before the range, not the range start
        int[] a = {3, 8, 2, 4};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[3] - pre[0]);
        System.out.println(pre[3] - pre[1]);
    }
}
```

**Expected output**

```output
14
6
```
:::

3. Array `5, 2, 6, 1` par prefix ka loop `i = 0` se kyun nahi chalna chahiye?

:::answer
**Jawab:** `i = 0` se loop `pre[-1]` maangta hai, woh slot hai hi nahi. Sahi shuruaat: `pre[0] = a[0] = 5`, phir `i` `1` se. `pre[1] = 7`, `pre[2] = 13`, `pre[3] = 14`.

```java Dsa02Q3.java run
public class Dsa02Q3 {
    public static void main(String[] args) {
        // seed index 0 by hand, then add from index 1
        int[] a = {5, 2, 6, 1};
        int[] pre = new int[a.length];
        pre[0] = a[0];
        for (int i = 1; i < a.length; i++) pre[i] = pre[i - 1] + a[i];
        System.out.println(pre[0]);
        System.out.println(pre[1]);
        System.out.println(pre[2]);
        System.out.println(pre[3]);
    }
}
```

**Expected output**

```output
5
7
13
14
```
:::

## Interview Q&A

:::qa
Prefix sum simple loop se behtar kab hai?
---
Jab same array pe kai ranges poochi jaayein. Build ek baar `O(n)` mein ho jaati hai. Har range uske baad ek subtraction hai. Bina prefix ke har range apna loop chalati hai. Sau lambi ranges poori list ko sau baar padh sakti hain. Ek hi chhoti range pe jeet chhoti hai.
:::

:::qa
pre[R] - pre[L] kab sahi hota hai, aur kab nahi?
---
Is chapter ka `pre[i]` index `0` se `i` tak ka sum hai, `i` samet. Range `L` se `R` chahiye to left ka extra hissa `0` se `L - 1` tak hai. Use `pre[L - 1]` se hatao. `pre[L]` khud `a[L]` ko rakh chuka hota hai. Use hatane se range ki shuru ki value bhi chali jaati hai.
:::

:::qa
Right rotate mein loop ko end se kyun chalana chahiye?
---
Har step left ki value ko right slot mein likhta hai. Right slot ki purani value pehle safe honi chahiye. End se chalne pe woh value ya to aur right ja chuki hoti hai, ya `last` mein padi hoti hai. Left se chalne pe pehli likhai agle slot ka original mita deti hai.
:::

:::qa
Rotate ke liye doosra array kab theek hai?
---
Jab extra space allowed ho aur code seedha chahiye ho. Naye array mein index `(i + 1) % length` likh sakte ho. Purana array safe rehta hai. Padhna aasaan hota hai, kyunki aap overwrite ka darr nahi rakhte. Jab interviewer `O(1)` extra space bole, tab wahi ek `last` wala tareeka chahiye.
:::

:::qa
Output mein kuch indexes hi kyun print hote hain?
---
Taaki aap poori line khud banao, sirf aankh se output na utha lo. Prefix wala program ant ka total aur ek range dikhata hai, beech ke `pre[1]` aur `pre[2]` nahi. Rotate wala program `a[0]`, `a[1]`, aur `a[3]` dikhata hai. `a[2]` chhupa rehta hai. Aapko pata hona chahiye ki chhupa hua slot bhi sahi hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) — Easy
2. [Rotate Array](https://leetcode.com/problems/rotate-array/) — Medium
3. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Medium
4. [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Easy
5. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Medium (baad me, ch09 prefix-sum + HashMap ke baad)
6. [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) — Medium (baad me, prefix-sum ke baad)
