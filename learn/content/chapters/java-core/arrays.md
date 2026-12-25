---
title: Arrays
slug: arrays
section: java-core
description: Array ek naam ke andar same-type values ki fixed-size, 0-indexed row store karta hai, aur java.util.Arrays helper methods deta hai.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Paanch alag variables ko ek loop mein sum nahi kar sakte, aur `marks[marks.length]` compile hone ke baad runtime par `ArrayIndexOutOfBoundsException` phenk deta hai. Seedha `System.out.println(marks)` karne par bhi numbers ke bajaye `[I@` aur memory identity hex print hota hai.

Asli job mein yeh yahan dikhega: fixed-size buffers, batch metric payloads, aur interviews mein off-by-one (`i < arr.length`) checks.

## Definition

**Array** ek fixed-size, contiguous row hai jo ek hi type ki values ko ek variable name ke andar rakhti hai.
- Indexes **`0`** se shuru hote hain, isliye aakhri valid index `length - 1` hota hai.
- `length` ek **field** hai (parentheses nahi), aur banne ke baad array ka size badal nahi sakta.

## How it works

### 1. Creating, Indexing, aur Defaults

- **Literal vs `new`:** `int[] marks = { 72, 81, 69 };` ek saath banata aur bharta hai; `new int[3]` 3 slots type defaults ke saath banata hai (`0` numbers ke liye, `false` `boolean` ke liye, `null` `String` jaise objects ke liye).
- **Safe looping:** Hamesha `for (int i = 0; i < marks.length; i++)` use karo—`<=` lagane par `marks[marks.length]` access hokar crash hota hai.
- **2D arrays:** `int[][] grid` arrays ka array hai (`grid[row][col]`); ise `Arrays.deepToString(grid)` se print karo.

:::diagram
title: Five marks, indexes from zero
caption: The first mark sits at index 0 and the last at index 4. length is 5 and is not itself a slot you can read as a mark.
lane: "[0] 72" | "[1] 81" | "[2] 69" | "[3] 90" | "[4] 77"
:::

### 2. `java.util.Arrays` Utilities aur `==` vs `Arrays.equals`

`Arrays.toString(arr)` values cleanly print karta hai, `Arrays.sort(arr)` in-place sort karta hai, `Arrays.binarySearch(arr, key)` **sorted** array mein dhoondhta hai, `Arrays.fill(arr, val)` har slot bharta hai, aur `Arrays.copyOf(arr, newLen)` naya resized array banata hai.

| | `==` | `Arrays.equals(a, b)` |
| --- | --- | --- |
| Kya check karta hai | Memory mein same array object | Same length aur order mein matching elements |
| Syntax | `marks == again` | `Arrays.equals(marks, again)` |
| Common pitfall | Do identical arrays `false` dete hain | 2D arrays par `deepEquals` ki jagah `equals` lagana |

Kaun sa chunein? Contents compare karne ke liye `Arrays.equals` use karo, aur jab dynamically grow hone wali list chahiye ho tab `ArrayList` (aage ke chapter mein) lo.

## Example

Pehle array index karo, `length` padho, aur loop mein sabhi elements sum karo.

```java SubjectMarks.java run
public class SubjectMarks {
    public static void main(String[] args) {
        // Index 0 is the first subject; length is not a slot
        int[] marks = { 72, 81, 69, 90, 77 };
        System.out.println(marks[0]);
        System.out.println(marks.length);
        int total = 0;
        for (int i = 0; i < marks.length; i++) {
            total = total + marks[i];
        }
        System.out.println(total);
    }
}
```

**Expected output**

```output
72
5
389
```

- `marks[0]` `72` hai, `marks.length` `5` hai, aur loop `0` se `4` tak sum karta hai.

Ab `java.util.Arrays` helpers (`toString`, `sort`, `binarySearch`, `fill`, `copyOf`, `copyOfRange`, `equals`) dekho.

```java ArrayTools.java run
import java.util.Arrays;

public class ArrayTools {
    public static void main(String[] args) {
        int[] marks = { 72, 81, 69 };
        // toString shows the numbers; println on the array itself does not
        System.out.println(Arrays.toString(marks));
        Arrays.sort(marks);
        System.out.println(Arrays.toString(marks));
        System.out.println(Arrays.binarySearch(marks, 72));
        int[] blank = new int[3];
        Arrays.fill(blank, 7);
        System.out.println(Arrays.toString(blank));
        System.out.println(Arrays.toString(Arrays.copyOf(marks, 5)));
        System.out.println(Arrays.toString(Arrays.copyOfRange(marks, 0, 2)));
        int[] again = { 69, 72, 81 };
        System.out.println(marks == again);
        System.out.println(Arrays.equals(marks, again));
    }
}
```

**Expected output**

```output
[72, 81, 69]
[69, 72, 81]
1
[7, 7, 7]
[69, 72, 81, 0, 0]
[69, 72]
false
true
```

- `copyOfRange(marks, 0, 2)` index `2` ko exclude karta hai; `==` `false` hai jabki `Arrays.equals` `true` hai.

Aakhir mein 2D array access karo aur `Arrays.deepToString` se print karo.

```java SeatGrid.java run
import java.util.Arrays;

public class SeatGrid {
    public static void main(String[] args) {
        // A 2D array is an array of arrays
        int[][] grid = { { 1, 2 }, { 3, 4 } };
        System.out.println(grid[1][0]);
        System.out.println(Arrays.deepToString(grid));
    }
}
```

**Expected output**

```output
3
[[1, 2], [3, 4]]
```

- `grid[1][0]` row `1`, column `0` (`3`) padhta hai.

### Khud try karo

`{ 72, 81, 69, 90, 77 }` par `marks[marks.length - 1]` kya print karega, aur `marks[marks.length]` par kya hoga?

:::answer
`marks[marks.length - 1]` (`marks[4]`) `77` print karega. `marks[marks.length]` (`marks[5]`) runtime par `ArrayIndexOutOfBoundsException` throw karega.
:::

## Common mistakes

- **1-based indexing:** `marks[1]` ko pehla element samajhne se `marks[0]` chhoot jaata hai.
- **`i <= marks.length` se loop chalana:** End ke ek slot aage jaakar runtime par crash hota hai.
- **`marks.length()` likhna:** Array par `length` field hai, method nahi.
- **`==` se arrays compare karna:** Yeh contents ke bajaye object identity check karta hai; `Arrays.equals` use karo.

## Summary

- Array ek hi naam ke andar same-type values ki fixed-size row rakhta hai.
- Indexing 0-based hoti hai, aur aakhri valid slot `length - 1` par hota hai.
- `arr.length` (bina parentheses) slot count deta hai; naye arrays `0`, `false`, ya `null` se initialize hote hain.
- `java.util.Arrays` (`toString`, `sort`, `binarySearch`, `copyOf`, `equals`) se arrays inspect, sort, copy, aur compare karo.
- Arrays in-place grow nahi ho sakte; zyada space ke liye naya array (`Arrays.copyOf`) banao.

Aage aap **`String`** objects seekhoge—text kaise store, pool, aur safely compare hota hai.

## Practice

1. Aap `String[] seats = new String[3];` declare karke `seats[0]` print karte ho. Kya print hoga, aur kyun?

:::answer
`null` print hoga kyunki naye object arrays ke har slot mein default `null` hota hai, `""` nahi.
:::

## Interview Q&A

:::qa
Agar arr[arr.length] access karein to kya hota hai?
---
Aksar compile ho jaata hai kyunki compiler runtime bounds track nahi karta, lekin runtime par JVM `ArrayIndexOutOfBoundsException` throw karti hai kyunki valid indexes `0` se `arr.length - 1` tak hote hain.
:::

:::qa
== aur Arrays.equals() mein kya farak hai?
---
`==` check karta hai ki dono variables memory mein ek hi array object ko point kar rahe hain ya nahi, jabki `Arrays.equals(a, b)` check karta hai ki dono ki length aur order mein elements same hain ya nahi.
:::

:::qa
Kya array ko in-place resize kar sakte hain?
---
Nahi. Array ki length banne par fix ho jaati hai. Resize karne ke liye naya array allocate karke copy karna padta hai (`Arrays.copyOf`), ya `ArrayList` use karna hota hai.
:::

:::qa
Naye allocate kiye gaye array mein default values kya hoti hain?
---
Numeric arrays (`int[]`, `double[]`) `0` / `0.0`, `boolean[]` `false`, aur object arrays (`String[]`) `null` se initialize hote hain.
:::
