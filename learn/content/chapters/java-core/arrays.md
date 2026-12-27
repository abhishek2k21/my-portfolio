---
title: Arrays
slug: arrays
section: java-core
description: Array ek naam ke andar same-type values ki fixed-size, 0-indexed row store karta hai, aur java.util.Arrays helper methods deta hai.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Agar aapke paas 5 subjects ke marks hain, to `mark1`, `mark2`, `mark3`... alag variables mein rakh kar aap unpar loop nahi chala sakte—ab socho 500 records hon to kya hoga. Arrays iska solution hain, par shuruat mein do cheezein lagbhag sabko surprise karti hain: `marks[marks.length]` bina kisi error ke compile ho jaata hai aur phir runtime par `ArrayIndexOutOfBoundsException` se crash hota hai, aur `System.out.println(marks)` numbers ke bajaye `[I@4617c264` jaisa kuch print kar deta hai.

Ek baar aap memory mein array ka layout samajh lo aur yeh jaan lo ki index `0` se kyun shuru hota hai, to yeh dono baatein bilkul clear ho jayengi.

## Definition

**Array** ek fixed-size, indexed container hai jo ek hi type ki values ko ek variable name ke andar rakhta hai (primitive arrays ko JVM aam taur par contiguous rakhta hai, jabki object aur 2D arrays alag-alag allocated objects ke references store karte hain).

Wait—index `1` ke bajaye `0` se kyun shuru hota hai? Kyunki andar se index ek *offset* (doori) hai array ke starting address se. Pehla element base address se `0` kadam door hota hai, isliye uska index `0` hai, aur aakhri valid slot hamesha `length - 1` par hota hai. Dhyan rakhna ki `length` ek **field** hai (parentheses nahi lagte), aur ek baar array ban gaya to uska size badal nahi sakta.

## How it works

### Array banana, defaults, aur `length` index kyun nahi hai

Array aap do tareekon se bana sakte ho:
- Literal ke saath `int[] marks = { 72, 81, 69 };`, jo ek hi step mein memory banata aur values bhar deta hai.
- `new int[3]` ke saath, jo 3 khaali slots banata hai aur Java ke defaults bhar deta hai (`0` numbers ke liye, `false` `boolean` ke liye, `null` `String` jaise objects ke liye).

Loop chalate waqt hamesha `for (int i = 0; i < marks.length; i++)` likho. Yahan 90% log `<=` lagane ki galti karte hain, jisse loop `marks[marks.length]` par pahunch kar crash ho jaata hai. Grid ya matrix ke liye `int[][] grid` arrays ka array hota hai (`grid[row][col]`).

:::diagram
title: Paanch marks, index zero se shuru
caption: Pehla mark index 0 par hai aur aakhri index 4 par. length 5 hai aur yeh koi slot nahi hai jise aap mark ki tarah padh sako.
lane: "[0] 72" | "[1] 81" | "[2] 69" | "[3] 90" | "[4] 77"
:::

### `System.out.println(marks)` `[I@...` kyun print karta hai

Java mein array variable ke paas numbers nahi hote—uske paas heap memory mein pade array object ka **reference** (address) hota hai. Isliye seedha `marks` print karne par Java uska internal type (`[I` matlab `int[]`) aur hash code print kar deta hai.

Asli elements dekhne ke liye `Arrays.toString(marks)` (ya 2D array ke liye `Arrays.deepToString(grid)`) use karo. `java.util.Arrays` aapko `Arrays.sort(arr)` (in-place sort), `Arrays.binarySearch(arr, key)` (**sorted** array mein search—milne par index aur na milne par `-(insertionPoint) - 1` deta hai), `Arrays.fill(arr, val)`, aur `Arrays.copyOf(arr, newLen)` (naya resized copy, extra slots `0`/`null` ke saath) bhi deta hai.

| | `==` | `Arrays.equals(a, b)` |
| --- | --- | --- |
| Kya check karta hai | Memory mein same array object | Same length aur order mein matching elements |
| Syntax | `marks == again` | `Arrays.equals(marks, again)` |
| Common pitfall | Do identical arrays `false` dete hain | 2D arrays par `deepEquals` ki jagah `equals` lagana |

Ab dekho hota kya hai: agar memory mein do alag arrays mein `{ 69, 72, 81 }` rakha hai, to dono ke addresses alag honge, isliye `marks == again` `false` dega. Contents compare karne ke liye `Arrays.equals` use karo, aur jab dynamically grow hone wali list chahiye ho tab `ArrayList` (aage ke chapter mein) lo.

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

`marks[0]` `72` hai, `marks.length` `5` hai, aur loop `0` se `4` tak sum karta hai.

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

`copyOfRange(marks, 0, 2)` index `2` se pehle ruk jaata hai; `==` `false` hai jabki `Arrays.equals` `true` hai.

Aakhir mein 2D array access karo aur `Arrays.deepToString` se print karo.

```java MarksGrid.java run
import java.util.Arrays;

public class MarksGrid {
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

`grid[1][0]` row `1`, column `0` (`3`) padhta hai.

### Khud try karo

`{ 72, 81, 69, 90, 77 }` par `marks[marks.length - 1]` kya print karega, aur `marks[marks.length]` par kya hoga?

:::answer
`marks[marks.length - 1]` (`marks[4]`) `77` print karega. `marks[marks.length]` (`marks[5]`) runtime par `ArrayIndexOutOfBoundsException` throw karega.
:::

## Common mistakes

- `marks[1]` ko pehla element samajhna, jisse `marks[0]` chhoot jaata hai.
- Loop mein `i <= marks.length` likhna, jo end ke ek slot aage jaakar runtime par crash hota hai.
- `marks.length()` likhna—array par `length` ek field hai, method nahi.
- `==` se do arrays compare karna, jo contents ke bajaye memory reference check karta hai; iski jagah `Arrays.equals` use karo.

## Summary

- Array ek hi naam ke andar same-type values ki fixed-size row rakhta hai.
- Indexing 0-based hoti hai, aur aakhri valid slot `length - 1` par hota hai.
- `arr.length` (bina parentheses) slot count deta hai; naye arrays `0`, `false`, ya `null` se initialize hote hain.
- `java.util.Arrays` (`toString`, `sort`, `binarySearch`, `copyOf`, `equals`) se arrays inspect, sort, copy, aur compare karo.
- Arrays in-place grow nahi ho sakte; zyada space ke liye naya array (`Arrays.copyOf`) banao.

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

### Interview me ye bolo:

- "Java array fixed size ka indexed object hota hai jiske valid indexes `0` se `array.length - 1` tak hote hain."
- "`new` se array banane par har slot mein type ki default value (`0`, `false`, ya `null`) apne aap bhar jaati hai."
- "Array print karne ke liye `Arrays.toString` aur values compare karne ke liye `Arrays.equals` use karte hain kyunki `==` sirf reference check karta hai."
