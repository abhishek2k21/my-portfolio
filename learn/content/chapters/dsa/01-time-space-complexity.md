---
title: Time/Space Complexity
slug: time-space-complexity
section: dsa
description: Input bada ho to steps kaise badhte hain. Big O us growth ka naam hai. Extra memory alag hai.
tags: [big-o, time, space]
---

## Why it matters

Aap loops aur arrays bana chuke ho. DSA ka pehla sawal yeh hai ki input bada hone par code kitna kaam karega—chhoti list pe program theek lagta hai, par lakh numbers pe wahi atak sakta hai.

Is chapter mein teen sawal hain: ek loop aur nested loop mein step count ka farak, Big O un steps ko kaise naam deta hai, aur extra array aur in-place reverse mein memory ka kya farak hai.

Hum clock nahi dekhenge, kyunki laptop tez ho ya slow, steps ka shape same rehta hai. `n` ko input size maano: `n` badalne par count kaise badalta hai, wahi complexity hai. Pehle steps haath se gino, phir output se milao, aur complexity ka naam baad mein lagao.

## Definition

Time complexity batati hai ki input badhne par kaam kaise badhta hai, jabki space complexity input ke alawa extra memory ginti hai. Big O us term ka naam hai jo baaki sab se tez badhta hai.

Ek chhota example dekho: `n` items par ek loop `n` steps leta hai, jise `O(n)` kehte hain, loop ke andar loop `O(n²)` hota hai, aur kuch fixed variables `O(1)` extra space lete hain.

## Example

Brute matlab yeh maan lena ki chhota sample tez chala to idea theek hoga. Better matlab steps ginna, jaise `OpCount` ek loop ko nested loop ke saath dikhata hai. Optimal matlab tight family ka naam bolna (`O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, ya `O(n²)`), constants aur chhote terms hatane ke baad.

### 1. Counting the work

Complexity koi feeling nahi, ek step count hai. Aapko lag sakta hai ki loop chhota hai, par computer ko yeh feeling nahi dikhti—use sirf yeh dikhta hai ki loop body kitni baar chali.

#### 1.1 One loop

Ek loop tab linear hota hai jab har element ek baar visit hota hai, isliye `n` items par body `n` baar chalti hai. Array ka size double hone par yeh kaam bhi lagbhag double ho jaata hai—yeh seedha rishta hai, isliye hum ise linear kehte hain.

```text
for (int i = 0; i < n; i++) single++;
```

#### 1.2 Nested loops

```text
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) nested++;
}
```

Neeche dono counts ek hi `n` par hain: pehli line single loop ka count hai aur doosri line nested loop ka. Dono alag variables mein hain taaki ek doosre ko overwrite na kare.

```java OpCount.java run
public class OpCount {
    public static void main(String[] args) {
        // n steps once, then n*n steps
        int n = 4;
        int single = 0;
        for (int i = 0; i < n; i++) single++;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(single);
        System.out.println(nested);
    }
}
```

**Expected output**

```output
4
16
```

### 2. Big O names

Step count exact ho sakta hai, jabki Big O us growth ki family ka naam hai—yeh poochhte hue ki `n` bahut bada ho to kaun sa term jeetega.

#### 2.1 O(1) O(n) O(n^2)

`O(n)` input ke saath seedhi badhti hai: `n` double ho to steps bhi double hote hain. Array ko ek baar padhna, copy karna, ya sum nikalna sab isi family mein aate hain.

`O(log n)` binary search mein aayega; abhi teen naam kaafi hain. Ek slot padhna square nahi hota, aur do poori loops bhi linear rehti hain—naam loop ke shape se aata hai.

#### 2.2 Drop constants and smaller terms

Big O ka matlab zoom out karna hai: `16` aur `20` barabar nahi hain, par bade input par dono square jaise badhte hain. Chhote sample se shape samjho, aur bade `n` se Big O ka naam chuno.

> Yaad rakho: Big O exact step count nahi, balki growth ka naam hai. Ek loop `O(n)` hai, poora nested loop `O(n^2)` hai, aur fixed variables `O(1)` hain.

### 3. Space

Time steps ka count hai, jabki space extra memory ka count hai. Input ka array caller pehle hi de chuka hota hai, isliye use extra nahi gina jaata—extra woh memory hai jo aapka code input ke upar alag se maangta hai.

#### 3.1 An extra array

`copy.length` print karne se dikhta hai ki ek nayi line bani hai, aur uski value `3` hai kyunki `a` mein teen numbers the. Dhyan rahe ki `length` ek field hai, method nahi, isliye `copy.length()` mat likhna warna compile nahi hoga—Java core wala rule yahan bhi laagu hai.

Copy ke slots shuru mein `0` hote hain aur loop unme `a[i]` daalta hai; bina loop ke copy sirf zeros dikhayegi. `new` size deta hai aur values aap bharte ho, isliye bada input hone par copy bhi badi banti hai aur use bharne mein time bhi lagta hai.

#### 3.2 Reverse in place

```text
t = a[left];
a[left] = a[right];
a[right] = t;
```

Neeche pehli line copy ki length print karti hai, aur doosri-teesri line reverse ke baad ke ends dikhati hain. Beech wala `2` print nahi hota, par use gayab mat samajhna.

```java SpaceDemo.java run
public class SpaceDemo {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 3};
        int[] copy = new int[a.length];
        for (int i = 0; i < a.length; i++) copy[i] = a[i];
        System.out.println(copy.length);
        int left = 0;
        int right = a.length - 1;
        while (left < right) {
            int t = a[left];
            a[left] = a[right];
            a[right] = t;
            left++;
            right--;
        }
        System.out.println(a[0]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
3
3
1
```

## Dry run

`n` ko `4` rakho. Single loop chaar baar `1` jodta hai, isliye pehli line `4` aati hai, jabki nested loops `4` guna `4` chalte hain, isliye doosri line `16` aati hai. `SpaceDemo` `{1, 2, 3}` ki copy banakar length `3` print karta hai. Phir in-place reverse ends ko swap karta hai jisse array `{3, 2, 1}` ban jaata hai, aur program pehle `3` phir `1` print karta hai jabki beech wala `2` ab bhi wahin rehta hai.

## Common mistakes

- Nested loop ko `O(n)` bolna kyunki har inner step chhota dikhta hai.
- Input array ko extra space ginna. Extra space copy, recursion stack, ya map hai.
- Loop ki bound hatana. `n = 4` pe `16` inner steps hain, `n = 10` pe `100`.
- Middle ke baad bhi reverse chalana. `left` aur `right` mil gaye to agla swap reverse ko undo kar deta hai.

## Summary

- **Count.** Ek loop `n` steps hai. Nested loop `n` guna `n` steps hai, jaise `4` aur `16`.
- **Big O.** Yeh exact count nahi hai. Yeh growth ka naam hai jab `n` bada ho.
- **Space.** Extra memory input ke upar hai. Copy `O(n)` hai. `left`, `right`, aur `t` `O(1)` hain.
- **Constants.** Alag family compare karte waqt chhote terms hat jaate hain. Same family mein constant wapas matter karta hai.
- **One slot.** Index `0` padhna `n` ke saath nahi badhta. Do poori loops linear nahi hain.

## Practice

1. `n = 4` pe single loop `4` kyun deta hai, aur nested loop `8` kyun nahi deta?

:::answer
**Jawab:** single loop `4` deta hai, nested loop `16` deta hai. `8` galat hai. `n = 4` rakho. Single counter sirf `i` pe chalta hai: `0`, phir `1`, phir `2`, phir `3`. Har value pe ek increment. Ant `4`. Nested count alag hai. Bahar wala `4` baar chalta hai, aur har baar andar wala bhi `4` baar.

```java Dsa01Q1.java run
public class Dsa01Q1 {
    public static void main(String[] args) {
        // one pass over n, then n fresh inner passes
        int n = 4;
        int single = 0;
        for (int i = 0; i < n; i++) single++;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(single);
        System.out.println(nested);
        System.out.println(n + n);
    }
}
```

**Expected output**

```output
4
16
8
```
:::

2. `n` ko `10` karo to nested count kitna hoga? Sirf number nahi, multiply ka reason bhi likho.

:::answer
**Jawab:** nested count `100` hai. `n = 10`. Bahar wala `i` das baar aage badhta hai: `0` se `9`. Har ek `i` pe andar wala `j` phir se `0` se `9` tak chalta hai, das increments. `10 * 10 = 100`.

```java Dsa01Q2.java run
public class Dsa01Q2 {
    public static void main(String[] args) {
        // 10 outer steps, each one restarts j at 0
        int n = 10;
        int nested = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) nested++;
        }
        System.out.println(nested);
    }
}
```

**Expected output**

```output
100
```
:::

3. `O(1)` ka matlab "ek hi line" kyun nahi hai? Ek example do jo `n` ke saath nahi badalti.

:::answer
**Jawab:** `O(1)` ka matlab fixed kaam hai, source ki ek line nahi. Example: pehla slot padhna, `n` badalne pe bhi ek hi read. Do arrays lo, dono ka pehla number `8`. Pehli length `3` hai, doosri length `8` hai. Dono pe `row[0]` ek slot hai.

```java Dsa01Q3.java run
public class Dsa01Q3 {
    public static void main(String[] args) {
        // index 0 is one slot on both lengths
        int[] shortRow = {8, 1, 1};
        int[] longRow = {8, 1, 1, 4, 4, 4, 4, 4};
        System.out.println(shortRow.length);
        System.out.println(shortRow[0]);
        System.out.println(longRow.length);
        System.out.println(longRow[0]);
    }
}
```

**Expected output**

```output
3
8
8
8
```
:::

## Interview Q&A

:::qa
Big O aur exact step count mein farak kya hai?
---
Exact count yeh batata hai ki is `n` pe body kitni baar chali. `OpCount` mein woh numbers `4` aur `16` hain. Big O us count ki family ka naam hai jab `n` bada ho. Single loop `O(n)` hai. Nested wala `O(n^2)` hai. Chhote sample pe exact count dekho, taaki aankh ko yakeen ho. Naam bade `n` se chuno.
:::

:::qa
Nested loop hamesha O(n^2) kyun nahi hota?
---
Tab hota hai jab dono loops input ke size tak jaate hain. Agar andar wala loop hamesha teen baar chale, chahe `n` kuch bhi ho, to woh constant hai. Bahar wala `n` hai. Mila ke kaam ab bhi `O(n)` hai. Andar ki teen lines constant hain. Shape dono loops ke bound se aata hai.
:::

:::qa
O(1) space aur O(n) space ko reverse ke example se kaise alag karoge?
---
Copy wala hissa `new int[a.length]` karta hai. Slots ki ginti input jitni hai. Input double ho to extra slots bhi double hote hain. Yeh `O(n)` extra space hai. `copy.length` ki line `3` isi line ko dikhati hai. Reverse `left`, `right`, aur `t` rakhta hai. Yeh teen naam `n` ke saath nahi badhte.
:::

:::qa
Constant drop karna kab galat faisla ban jaata hai?
---
Jab do algorithms ek hi family mein hon. Dono `O(n)` hon to `n` aur `10n` ka farak asli machine pe dikhega. Tab constant wapas lao. Big O ne use isliye chhupaya tha kyunki hum family compare kar rahe the. Jab ek `O(n)` ho aur doosra `O(n^2)`, tab constant se faisla mat badlo.
:::

:::qa
Time complexity kam karne ke liye space badhana kab theek hai?
---
Jab aap wohi kaam baar baar kar rahe ho aur result rakh sakte ho. Prefix sum agle chapter mein yahi karega. Ek extra array banao, phir har range ek subtraction se nikal aayegi. Extra `O(n)` space, baad ke sawal tez. Yeh tab bhi theek hai jab purana data kharab nahi karna.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Easy
2. [Two Sum](https://leetcode.com/problems/two-sum/) — Easy
3. [Valid Anagram](https://leetcode.com/problems/valid-anagram/) — Easy
4. [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Medium
5. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
6. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) — Easy
