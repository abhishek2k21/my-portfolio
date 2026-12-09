---
title: Time/Space Complexity
slug: time-space-complexity
section: dsa
description: Input bada ho to steps kaise badhte hain. Big O us growth ka naam hai. Extra memory alag hai.
tags: [big-o, time, space]
---

## Why it matters

Aap loop chala chuke ho. Aap array bhi bana chuke ho. DSA ka pehla sawal yeh nahi hai ki code chalta hai ya nahi. Sawal yeh hai ki input bada ho to code kitna kaam karega. Chhoti list pe program theek lagta hai. Lakh numbers pe wahi program atak sakta hai.

Is chapter mein teen sawal hain. Ek loop kitne steps leta hai? Nested loop itna bada kyun ho jaata hai? Big O un steps ka naam kaise rakhta hai, aur chhote terms kyun hat jaate hain? Extra array aur in-place reverse mein memory ka farak kya hai?

Hum clock nahi dekhenge. Laptop tez ho ya slow, step ka shape same rehta hai. Isliye hum `n` ko input ka size maante hain. `n` badla, to count kaise badla, wahi complexity hai.

Do programs hain. Pehla ek loop aur ek nested loop ka count print karta hai. Doosra ek copy banata hai, phir usi array ko ulta karta hai. Pehle numbers haath se gino. Phir output se milao. Naam baad mein lagana.

## Definition

Time complexity yeh hai ki input badhe to kaam kaise badhta hai. English term time complexity hai. Space complexity extra memory hai. Input ka array is ginti mein nahi aata. Big O us term ka naam hai jo baaki sab se tez badhta hai.

Chhota example: `n` items pe ek loop `n` steps hai. Ise `O(n)` kehte hain. Loop ke andar loop `O(n²)` hai. Thodi si variables `O(1)` extra space hain.

## Example

Brute matlab pehla slow tarika. Yahan brute yeh feeling hai ki chhota sample tez chala, isliye idea theek hoga. Better matlab aap steps gino. `OpCount` ek loop ko nested loop se milata hai. Optimal matlab aap tight family ka naam bolo, jaise `O(n)`. Constants aur chhote terms hata ke family yeh ho sakti hai: `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, ya `O(n²)`. Naam sach ho, tab tool chuno.

### 1. Counting the work

Complexity ek feeling nahi hai. Yeh ek count hai. Aap soch sakte ho ki loop chhota hai. Computer ko yeh feeling nahi dikhti. Use yeh dikhta hai ki body kitni baar chali.

#### 1.1 One loop

Ek loop tab seedha hota hai jab har element ek baar milta hai. `n` items hain to body `n` baar chalti hai. Array ka size double ho, to yeh kaam bhi lagbhag double hota hai. Yeh seedha rishta hai. Isliye hum ise linear kehte hain.

```text
for (int i = 0; i < n; i++) single++;
```

#### 1.2 Nested loops

```text
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) nested++;
}
```

Neeche dono counts ek hi `n` pe hain. Pehli line single loop hai. Doosri line nested loop hai. Dono alag variables mein hain, taaki ek doosre ko overwrite na kare.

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

Count exact ho sakta hai. Naam us family ka hota hai. Big O woh family hai. Hum yeh poochte hain: `n` bahut bada ho, to kaun sa term jeetega?

#### 2.1 O(1) O(n) O(n^2)

`O(n)` ek aisi line hai jo input ke saath badhti hai. Upar wala single loop yahi hai. `n` double ho, to steps double hote hain. Array ko ek baar padhna, ek baar copy karna, ya ek baar sum nikalna, yeh sab isi family mein aate hain jab har element ek constant kaam kare.

Aur bhi naam hain, jaise `O(log n)`. Woh binary search mein aayega. Abhi teen naam kaafi hain. Inhe mix mat karo. Ek slot padhna square nahi hai. Do poori loops linear nahi hain. Naam loop ke shape se aata hai, file ke naam se nahi.

#### 2.2 Drop constants and smaller terms

Yeh beimaani nahi hai. Yeh zoom out hai. Hum yeh nahi keh rahe ki `16` aur `20` same number hain. Hum keh rahe hain ki bade input pe shape square ki hai. Chhote sample se shape seekho. Bade `n` se naam choose karo. Dono kaam alag hain.

> Yaad rakho: Big O exact step count nahi hai. Yeh growth ka naam hai. Ek loop `O(n)` hai. Poora nested loop `O(n^2)` hai. Fixed variables `O(1)` hain.

### 3. Space

Time steps ka count hai. Space extra memory ka count hai. Input ka array caller de chuka hai. Usse hum aksar extra nahi kehte. Extra woh hai jo aapka code input ke upar maangta hai.

#### 3.1 An extra array

`copy.length` print karna yeh dikhata hai ki nayi line bani hai. Value `3` hai kyunki `a` mein teen numbers the. `length` field hai, method nahi. `copy.length()` mat likhna. Woh compile nahi hoga. Yeh Java core wala rule yahan bhi wahi hai.

Copy ke slots shuru mein `0` hote hain. Loop unme `a[i]` daalta hai. Bina loop ke copy zeros dikhayegi, original numbers nahi. `new` size deta hai. Values aap bharte ho. Size mil gayi, kaam khatam nahi hua. Copy banane mein time bhi lagta hai.

#### 3.2 Reverse in place

```text
t = a[left];
a[left] = a[right];
a[right] = t;
```

Neeche pehli line copy ki length hai. Doosri aur teesri line reverse ke baad ke ends hain. Beech wala `2` print nahi hota. Usse gayab mat samajhna.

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

`n` ko `4` rakho. Single loop char baar ek jodti hai, isliye pehli line `4` hai. Nested loops `4` guna `4` chalte hain, isliye doosri line `16` hai. `SpaceDemo` `{1, 2, 3}` ki copy banata hai aur length `3` print karta hai. In-place reverse ends ko badalta hai, array `{3, 2, 1}` ban jaata hai. Program naye ends print karta hai, pehle `3`, phir `1`. Beech wala `2` print nahi hota. Woh gayab nahi hota. Woh ab bhi beech mein hai.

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
