---
title: Arrays
slug: arrays
section: java-core
description: Array ek naam hai ek type ki fixed row ke liye. Har value index se milti hai, aur index zero se shuru hota hai.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Paanch alag-alag variables ko ek loop se total nahi kiya ja sakta, aur `marks[marks.length]` compile hone ke baad runtime pe crash ho jaata hai kyunki woh index exist hi nahi karta.

Array ko seedha `println` se print karne par bhi numbers ki jagah `[I@` aur ek memory hex identity dikhti hai—jisse batch logs khali lagte hain bhale hi data andar maujood ho.

Interview mein 0-based indexing, `length` ka field hona (method nahi), default values, 2D array (arrays ki array), aur `java.util.Arrays` (`toString`, `sort`, sorted array pe hi `binarySearch`, `fill`, `copyOf`, aur `equals` vs `==`) pooche jaate hain.

## Definition

**Array** ek hi type ki values ki ek fixed-size row hai jo ek variable naam ke andar rehti hai. Har slot ko ek integer **index** se access kiya jaata hai jo `0` se shuru hota hai (`1` se nahi).

`length` batati hai kitne slots hain, isliye aakhri valid index hamesha `length - 1` hota hai. Ek baar banne ke baad array ka size fix rehta hai—aap aage ke index pe assign karke ise bada nahi sakte.

Chhota example: `int[] marks = { 72, 81, 69, 90, 77 };` mein `marks[0]` = `72` aur `marks.length` = `5` hota hai.

## How it works

### Banana aur index

`int[] marks` ek `int` array declare karta hai. `{ 72, 81, 69, 90, 77 }` turant array banakar bhar deta hai, jabki `new int[5]` paanch slots banata hai jo `0` se start hote hain aur jinhein aap baad mein `marks[0] = 72;` se bharte ho. Isi tarah `String[] seats = new String[3];` teen `null` slots banata hai.

Index `0` hamesha pehla slot hota hai, isliye 5-length wali array mein `marks[4]` paanchva element hai aur `marks[5]` exist nahi karta. `marks[5]` padhna compile ho jaata hai par runtime pe `ArrayIndexOutOfBoundsException` throw karta hai.

Dhyaan rahe: `length` ek **field** hai, method nahi—hamesha `marks.length` likho, `marks.length()` nahi.

### Loop se chalna

`for (int i = 0; i < marks.length; i++)` standard loop hai: `0` se shuru karo aur `marks.length` se pehle ruk jaao. `<= marks.length` likhne par loop ek step aage jaakar aakhri pass pe crash ho jaata hai.

Total nikalne ke liye ek alag `total = 0` variable rakho—array khud total nahi rakhti.

### Fixed size point bhi hai aur limit bhi

`marks[0] = 80;` likhne se `72` overwrite ho jaata hai, baaki elements aage nahi khisakte. Agar aapko 5 ki jagah 6 marks rakhne hon, to ek nayi array banakar purane elements copy karne padte hain.

Jab aapko badhne wali list chahiye ho tab Lists (aage ke chapter mein) yeh copy ka kaam khud sambhal leti hain. Array tab use karo jab count pehle se pata aur fixed ho—jaise 5 subjects, 3 seats, ya fixed byte buffer.

Asli job mein yeh yahan dikhega: sensor readings ka batch fixed count ke saath aata hai, aur ek off-by-one loop condition ya to aakhri reading chhod deti hai ya poori job crash kar deti hai.

:::diagram
title: Paanch marks, index zero se
caption: Pehla mark index 0 pe hai aur aakhri index 4 pe. length 5 hai aur khud woh slot nahi jise aap mark ki tarah padho.
lane: "[0] 72" | "[1] 81" | "[2] 69" | "[3] 90" | "[4] 77"
:::

Badhti list baad ka chapter hai. Yeh chapter fixed row pe rehta hai.

### Arrays.equals aur ==

| | == | Arrays.equals |
| --- | --- | --- |
| Kya hai | Memory mein wahi object | Same length aur order mein same values |
| Syntax | `marks == again` | `Arrays.equals(marks, again)` |
| Kab use karo | Matlab ek hi row hai, copy nahi | Matlab numbers milte hain |
| Speed ya memory | Ek reference compare | Har slot pe chalta hai |
| Common pitfall | Do same rows false | 2D pe `deepEquals` bhoolna |

Kaun sa chunoon? Content ke liye `Arrays.equals`. `==` tab jab matlab "yahi row" ho. `println(marks)` list jaisa `toString` nahi bulata. `int[]` `[I@` aur identity hex print karta hai, jo har run badalta hai, isliye neeche wala example stable prefix print karta hai.

### java.util.Arrays

`length` field hai, method nahi. `Arrays` utility class hai. `toString` values dikhata hai. `sort` row ko usi jagah order karta hai, chhota pehle. `binarySearch` us sort ke baad hi valid hai. Bina sort ke jo index mile, woh promise nahi.

`fill` har slot mein ek value likhta hai. `copyOf` nayi row banata hai. Lambi `int` row 0 se bharti hai. `copyOfRange` slice copy karta hai aur end index exclusive hai.

Nayi `int[]` 0 se shuru hoti hai. `boolean[]` false se. `String[]` null se. 2D array arrays ki array hai. `deepToString` rows print karta hai.

`int[]` pe `println` numbers nahi dikhata. Woh `[I@` aur ek hex identity dikhata hai jo har run badalti hai, isliye stable line nahi hai. `marks[marks.length]` run pe `ArrayIndexOutOfBoundsException` deta hai kyunki woh index slot nahi hai. Compiler aksar galat index nahi dekh pata, isliye file compile ho sakti hai.

Lists aur streams baad mein aayenge. Stream values par chalne ka baad ka tarika hai. Yahan unhe use mat karo.

## Example

Maan lo aapke paas paanch subjects ke marks hain aur aapko pehla mark, array ki length, aur total print karna hai. Output guess karo.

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

`marks[0]` `72` hai (pehla subject, `81` nahi), aur `marks.length` `5` hai. Loop `i = 0, 1, 2, 3, 4` ke liye chalta hai aur saare marks jodkar `389` deta hai, bina index `5` ko chhue.

Agle example mein teen seats ki fixed row hai. Guess karo index `1` pe kaun hai aur `length` kya print hogi.

```java SeatRow.java run
public class SeatRow {
    public static void main(String[] args) {
        // A fixed row: you cannot add a sixth seat here
        String[] seats = new String[3];
        seats[0] = "Meera";
        seats[1] = "Arjun";
        seats[2] = "Neha";
        System.out.println(seats[1]);
        System.out.println(seats.length);
    }
}
```

**Expected output**

```output
Arjun
3
```

`new String[3]` teen khali slots banata hai, aur index `1` pe `"Arjun"` (doosri seat) hai. Values bharne se slots bharte hain, lekin array ki fixed length `3` hi rehti hai.

### Khud try karo

Paanch subject marks `{ 72, 81, 69, 90, 77 }` pe `marks[marks.length - 1]` kya print karega, aur `marks[marks.length]` likhne par kya hoga?

:::answer
`marks.length - 1` `4` hota hai, isliye `marks[4]` `77` (aakhri mark) print karega. `marks[marks.length]` `marks[5]` padhne ki koshish karega jo bounds se bahar hai aur runtime pe `ArrayIndexOutOfBoundsException` throw karega—aakhri valid index hamesha `length - 1` hota hai.
:::

Ab `java.util.Arrays` ke utilities dekho: `toString`, `sort`, `binarySearch`, `fill`, `copyOf`, `copyOfRange`, aur `equals`.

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

`Arrays.sort` `marks` ko `[69, 72, 81]` mein sort karta hai, isliye `binarySearch` `72` ko index `1` pe paata hai. `copyOf(marks, 5)` extra slots mein `0` bhar deta hai, `copyOfRange(marks, 0, 2)` index `2` se pehle ruk jaata hai, aur `==` `false` deta hai jabki `Arrays.equals` `true` deta hai kyunki dono alag objects hain par contents bilkul same hain.

Jab aap `new` se nayi array banate ho, to Java har slot mein uske type ki default value bhar deta hai (numbers ke liye `0`, `boolean` ke liye `false`, aur `String` jaise object references ke liye `null`).

```java DefaultSlots.java run
public class DefaultSlots {
    public static void main(String[] args) {
        // new fills numeric slots with 0 and references with null
        int[] nums = new int[2];
        boolean[] flags = new boolean[1];
        String[] names = new String[1];
        System.out.println(nums[0]);
        System.out.println(flags[0]);
        System.out.println(names[0]);
    }
}
```

**Expected output**

```output
0
false
null
```

2D array arrays ki array hoti hai: `grid[1][0]` doosri row ki pehli value deta hai, aur `Arrays.deepToString` saari rows ko saaf print karta hai.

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

Is input example mein pehla number batata hai ki kitne marks aage aayenge, aur `for` loop ek-ek karke sabko array mein store karta hai.

```java ReadMarksIn.java run stdin:3|70|80|90
import java.util.Scanner;

public class ReadMarksIn {
    public static void main(String[] args) {
        // The first number is how many marks follow
        Scanner scanner = new Scanner(System.in);
        int count = scanner.nextInt();
        int[] marks = new int[count];
        for (int i = 0; i < marks.length; i++) {
            marks[i] = scanner.nextInt();
        }
        System.out.println(marks.length);
        System.out.println(marks[0]);
        System.out.println(marks[marks.length - 1]);
    }
}
```

**Expected output**

```output
3
70
90
```

Aakhir mein, aap array pe walk karke highest/lowest values nikal sakte ho ya linear search kar sakte ho jo target milte hi `break` kar jaaye.

```java MinMaxSearch.java run
public class MinMaxSearch {
    public static void main(String[] args) {
        // Linear search walks every slot until the value is found
        int[] marks = { 72, 81, 69, 90 };
        int highest = marks[0];
        int lowest = marks[0];
        for (int i = 1; i < marks.length; i++) {
            if (marks[i] > highest) {
                highest = marks[i];
            }
            if (marks[i] < lowest) {
                lowest = marks[i];
            }
        }
        int target = 69;
        int found = -1;
        for (int i = 0; i < marks.length; i++) {
            if (marks[i] == target) {
                found = i;
                break;
            }
        }
        System.out.println(highest);
        System.out.println(lowest);
        System.out.println(found);
    }
}
```

**Expected output**

```output
90
69
2
```

## Common mistakes

- Index `1` ko pehla element maan lena: Java arrays 0-indexed hain, isliye pehla element `marks[0]` aur doosra `marks[1]` hota hai.
- Loop mein `i <= marks.length` likhna: aakhri pass `marks[marks.length]` padhne ki koshish karta hai aur out-of-bounds crash hota hai.
- `marks.length()` parentheses ke saath likhna: array pe `length` ek field hai, method nahi.
- Yeh sochna ki `marks[5] = 88;` likhne se length-5 array badh jaayegi: array ka size fix hota hai—badhane ke liye nayi array banakar copy karna padta hai.

## Summary

- **Fixed row:** Array ek variable naam ke andar ek hi type ki fixed ginti ki values rakhta hai.
- **0-based index:** Index `0` se shuru hote hain, aur aakhri valid index `length - 1` hota hai.
- **`length`:** `marks.length` (bina parentheses) array mein maujood slots ki ginti batata hai.
- **Looping:** `for (int i = 0; i < marks.length; i++)` se walk karke `marks[i]` padho.
- **Fixed size:** Kisi slot ki value badalne se length nahi badalti; size badhane ke liye nayi array (ya `Arrays.copyOf`) chahiye.

Ab aap values ki ek row store aur process kar sakte ho, jo aage reports aur collections banane ki neev hai.

## Practice

1. Aap `String[] seats = new String[3];` declare karke bina koi value assign kiye `seats[0]` print karte ho. Kya print hoga, aur yeh empty string `""` kyun nahi hai?

:::answer
`null` print hoga. Nayi object array har slot ko `null` ("abhi koi object nahi") se initialise karti hai, empty text `""` se nahi—jabki nayi `int[]` array numeric slots ko `0` se initialise karti hai.
:::

2. `{10, 20, 30}` ka total `40` print hota hai jab loop `for (int i = 1; i < marks.length; i++)` likha ho. Loop ne kya skip kiya?

:::answer
Usne index `0` (`10`) skip kar diya aur sirf `20 + 30` joda. Har element ko shaamil karne ke liye loop hamesha `i = 0` se shuru karo.
:::

## Interview Q&A

:::qa
Java array indexes 0 se kyun shuru hote hain?
---
Array index shuruat se offset batata hai: offset `0` pehla element hai, offset `1` ek kadam aage wala element hai, and so on. Yeh `i < length` wale loop se bilkul fit baithta hai aur aakhri valid index `length - 1` rehta hai.
:::

:::qa
marks.length mein kya store hota hai?
---
`marks.length` array banate waqt allocate hue slots ki fixed ginti batata hai—yeh ek field hai (method nahi), aur aakhri valid index `marks.length - 1` hota hai.
:::

:::qa
Agar aap array ke end se ek slot aage padhne ki koshish karo to kya hota hai?
---
Code aksar compile ho jaata hai kyunki compiler runtime index values track nahi karta, lekin runtime pe JVM `ArrayIndexOutOfBoundsException` throw karke thread rok deti hai. Loops mein hamesha `i < marks.length` use karo.
:::

:::qa
Kya aap length-5 array mein chhatha element jod sakte ho?
---
Usi array mein nahi—ek baar banne ke baad array ki length fix hoti hai. Chhatha element rakhne ke liye nayi badi array banakar purani values copy karni padti hain (jaise `Arrays.copyOf` se), ya phir dynamic `ArrayList` use karna hota hai jo aage aayega.
:::

:::qa
int[] a = new int[3] aur teen alag variables mein kya farak hai?
---
`new int[3]` ek single array object banata hai jismein teen indexed slots ek naam ke andar hote hain taaki loop sabhi elements pe chal sake, aur slots default mein `0` hote hain. Teen alag variables ko alag naam chahiye, loop se index nahi ho sakte, aur har ek ko alag initialise karna padta hai.
:::
