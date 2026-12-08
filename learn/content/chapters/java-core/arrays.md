---
title: Arrays
slug: arrays
section: java-core
description: Array ek naam hai ek type ki fixed row ke liye. Har value index se milti hai, aur index zero se shuru hota hai.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Paanch alag variables ko ek loop se total nahi kiya ja sakta, aur `marks[marks.length]` compile ho kar crash karta hai kyunki woh index slot nahi hai. Array ko `println` se print karo to `[I@` aur hex identity dikhti hai, marks nahi, isliye batch ka log khali lagta hai jab numbers andar hain. Interviewer index 0, field `length`, default values, array of arrays wali 2D array, aur `java.util.Arrays` sunta hai: `toString`, `sort`, sorted array pe hi `binarySearch`, `fill`, `copyOf`, `equals` versus `==`, aur `asList` ki fixed-size list.

## Definition

Array ek fixed-size row hai un values ki jo ek type share karti hain, ek variable ke neeche. Har value ek index pe baithti hai. Pehla index 0 hai, 1 nahi. Length batati hai kitne slots hain, aur aakhri legal index `length - 1` hai. Length tab chunte ho jab array banta hai. Ek aur slot assign karke use badhate nahi.

Train ki bench socho jispe teen number paint hain: 0, 1, aur 2. Meera 0 pe, Arjun 1 pe, Neha 2 pe. Nayi bench banaye bina 3 paint nahi kar sakte. Seat 3 maangna "agla insaan" nahi hai. Woh bench se bahar hai.

Chhota example: `int[] marks = { 72, 81, 69, 90, 77 };` phir `marks[0]` 72 hai aur `marks.length` 5 hai.

## How it works

### Banana aur index

`int[] marks` type hai: `int` ki array. Braces `{ 72, 81, 69, 90, 77 }` array banate hain aur bharte hain. `new int[5]` paanch slots banata hai jo 0 se shuru hote hain, aur aap baad mein `marks[0] = 72` se bharte ho. `String[] seats = new String[3]` teen slots banata hai jo `null` se shuru hote hain jab tak naam na do. Index `0` pehla slot hai. Log 1 se ginte hain. Java ki arrays nahi. Length 5 ki array mein `marks[4]` paanchva mark hai. `marks[5]` hai hi nahi. Use padhna run time pe exception deta hai, compile ke baad, kyunki compiler hamesha index nahi jaan sakta.

`length` field hai, method nahi. Aap `marks.length` likhte ho, `marks.length()` nahi. Yeh slots ki ginti hai, aakhri index nahi, aur aisa slot nahi jisme aap store karo.

### Loop se chalna

`for (int i = 0; i < marks.length; i++)` aam chaal hai. 0 se shuru. `length` se pehle ruko. Body `marks[i]` padhti hai. `<= marks.length` ek index zyada maangta hai aur aakhri pass pe crash karta hai. `total` mein jodo jo 0 se shuru hua. Array khud total nahi rakhti jab tak aap use kahin aur store na karo.

### Fixed size point bhi hai aur limit bhi

`marks[0] = 80` 72 ki jagah 80 rakh deta hai. Baaki marks ko aage nahi dhakelta. Chhe marks rakhne ke liye naya array banao aur copy karo. Woh copy fixed row ki keemat hai. Lists, baad ka chapter, copy chhupa deti hain jab row badhni ho. Array tab use karo jab ginti pata ho: paanch subjects, teen seats, chhote buffer ke bytes. Asli job mein yeh yahan dikhega: sensor readings ki batch jaani hui ginti ke saath aati hai, aur off-by-one index ya to aakhri reading gira deta hai ya job crash kar deta hai.

:::diagram
title: Paanch marks, index zero se
caption: Pehla mark index 0 pe hai aur aakhri index 4 pe. length 5 hai aur khud woh slot nahi jise aap mark ki tarah padho.
lane: "[0] 72" | "[1] 81" | "[2] 69" | "[3] 90" | "[4] 77"
:::

### Array aur ArrayList

`ArrayList` agla collections chapter hai. Preview yahan hai taaki aap array ko badhta hua na samjho.

| | array | ArrayList |
| --- | --- | --- |
| Kya hai | Ek type ki fixed row | List jo add pe badi row allocate karti hai |
| Syntax | `int[] marks = new int[3];` | `ArrayList<String> names = new ArrayList<>();` |
| Kab use karo | Ginti pata ho: paanch subjects, buffer | Ginti badle: naam jab tak user ruke |
| Speed ya memory | Ek block, index multiply aur add | Add poori row copy kar sakta hai; `get` tez rehta hai |
| Common pitfall | `marks[marks.length]` crash | Khali list pe `get`, ya iterate karte hue badalna |

Kaun sa chunoon? Jaani hui ginti: array. Badhte naam: baad mein `ArrayList`. Business code mein haath se resize mat karo jab list mil chuki ho.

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

`length` field hai, method nahi. `Arrays` utility class hai. `toString` values dikhata hai. `sort` row ko usi jagah order karta hai, chhota pehle. `binarySearch` us sort ke baad hi valid hai; unsorted row pe index promise nahi. `fill` har slot mein ek value likhta hai. `copyOf` nayi row banata hai, lambi length pe default se bharta hai. `copyOfRange` slice copy karta hai. End index exclusive hai. `stream` bina haath ke loop ke sum kar sakta hai. `asList` array ko fixed-size list banata hai: `set` chalta hai, `add` throw karta hai. Nayi `int[]` 0 se shuru, `boolean[]` false, `String[]` null. 2D array arrays ki array hai. `deepToString` rows print karta hai. `marks[marks.length]` run time pe `ArrayIndexOutOfBoundsException` deta hai kyunki compiler hamesha index nahi dekh pata.

## Example

Paanch subjects, aur aap pehla mark, length, aur total chahte ho. Teen lines guess karo. Dekhne se pehle jodo: 72, 81, 69, 90, 77.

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

`marks[0]` 72 hai, pehla subject, 81 nahi. `length` 5 hai. Loop har slot jodta hai: 72 + 81 = 153, plus 69 = 222, plus 90 = 312, plus 77 = 389. `i` 0, 1, 2, 3, 4 chalta hai. Body ke andar woh 5 nahi banta.

Bench pe teen naam wali seats hain. Guess karo index 1 pe kaun hai, aur length kya hai.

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

`new String[3]` row banata hai usse pehle ki koi naam ho. Index 1 doosri seat hai, Arjun. Assignments ke baad length 3 hi rehti hai. Aapne khali slots bhare. Bench nahi badhayi.

### Khud try karo

Paanch subject marks pe `marks[marks.length - 1]` kya print karta hai, aur `marks[marks.length]` se kya bigadta hai?

:::answer
`marks.length - 1` 4 hai, aur `marks[4]` 77 hai, aakhri mark. `marks[marks.length]` `marks[5]` hai, jo end ke baad hai. Program run time pe index exception deta hai. Aakhri legal index hamesha length minus one hai.
:::

Lines guess karo. Raw print sirf `[I@` prefix rakhta hai, kyunki hex har run badalta hai. Phir utilities.

```java ArrayTools.java run
import java.util.Arrays;

public class ArrayTools {
    public static void main(String[] args) {
        int[] marks = { 72, 81, 69 };
        // Identity text changes every run, so keep only the [I@ prefix
        String raw = String.valueOf(marks);
        int at = raw.indexOf('@');
        System.out.println(raw.substring(0, at + 1) + "...");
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
        System.out.println(Arrays.stream(marks).sum());
    }
}
```

**Expected output**

```output
[I@...
[72, 81, 69]
[69, 72, 81]
1
[7, 7, 7]
[69, 72, 81, 0, 0]
[69, 72]
false
true
222
```

`toString` sort se pehle 72, 81, 69 dikhata hai. `sort` ke baad 72 index 1 pe hai, isliye `binarySearch` 1 deta hai. Length 5 wala `copyOf` 0 se bharta hai. `copyOfRange(marks, 0, 2)` index 2 se pehle rukta hai. `==` false hai kyunki `again` alag object hai. `equals` true hai kyunki values milti hain. Sum 69 + 72 + 81 hai.

`asList` slot badalne deta hai aur `add` mana karta hai.

```java FixedList.java run
import java.util.Arrays;
import java.util.List;

public class FixedList {
    public static void main(String[] args) {
        // asList shares the array and refuses add
        List<String> row = Arrays.asList("Meera", "Arjun");
        row.set(1, "Neha");
        System.out.println(row.get(1));
        try {
            row.add("Kabir");
            System.out.println("added");
        } catch (UnsupportedOperationException ex) {
            System.out.println("fixed size");
        }
    }
}
```

**Expected output**

```output
Neha
fixed size
```

Nayi row khali text nahi hai. Woh type ka default hai. End se ek aage bounds exception hai.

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
        try {
            System.out.println(nums[2]);
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("out of bounds");
        }
    }
}
```

**Expected output**

```output
0
false
null
out of bounds
```

2D grid rows ki array hai. `grid[1][0]` doosri row ki pehli value hai.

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

`deepToString` 2D wala `toString` hai. `println(grid)` numbers nahi, `[I@` style identity dikhata.

Enhanced for values dekhta hai. List preview aisi row dikhati hai jo badh sakti hai.

```java ForEachDemo.java run
public class ForEachDemo {
    public static void main(String[] args) {
        // Enhanced for visits each value, not each index
        int[] marks = { 72, 81, 69 };
        int total = 0;
        for (int mark : marks) {
            total = total + mark;
        }
        System.out.println(total);
    }
}
```

**Expected output**

```output
222
```

```java ListPreview.java run
import java.util.ArrayList;

public class ListPreview {
    public static void main(String[] args) {
        // ArrayList can grow; an array cannot
        ArrayList<String> names = new ArrayList<>();
        names.add("Meera");
        names.add("Arjun");
        System.out.println(names.size());
        System.out.println(names.get(0));
    }
}
```

**Expected output**

```output
2
Meera
```

## Common mistakes

- Index 1 ko pehli cheez maan lena. Index 0 pehli hai. Doosra subject `marks[1]` hai.
- `i <= marks.length` se loop chalana. Aakhri pass woh slot padhta hai jo hai hi nahi.
- `marks.length()` parentheses ke saath bulana. Array pe `length` method nahi hai.
- `marks[5] = 88` se length-5 array badhne ki ummeed. Woh nahi badhti. Naya array banao aur copy karo.

## Summary

- **Row.** Array ek variable hai jo ek type ki fixed ginti ki values rakhta hai.
- **Index.** Index 0 se shuru hote hain. Aakhri legal index `length - 1` hai.
- **length.** `length` slots ki ginti hai, bina parentheses, aur yeh stored mark nahi hai.
- **Loop.** `for (int i = 0; i < marks.length; i++)` se chalo aur `marks[i]` padho.
- **Fixed.** Slot badalne se length nahi badalti. Badhana naya array hai.

Ab aap row rakh sakte ho aur use jod sakte ho. Baad ke chapters, jo abhi Coming soon hain, aisa text denge jo badalta nahi, aisa method jo hisaab ko naam de, aur aisi list jo badh sake. Yahan wali index aadat woh chapters maan ke chalte hain.

## Practice

1. `String[] seats = new String[3];` aur aap assignment se pehle `seats[0]` print karte ho. Kya dikhta hai, aur yeh khali naam kyun nahi?

:::answer
`null` dikhta hai. Nayi object array har slot ko `null` se bharti hai, jiska matlab "abhi koi object nahi," khali text `""` nahi. Slot ko naam maanne se pehle `"Meera"` assign karo. `int` array 0 dikhati, kyunki numeric slots zero se shuru hote hain.
:::

2. `{10, 20, 30}` ka total 40 print hota hai. Loop `for (int i = 1; i < marks.length; i++)` hai. Start index ne kya chhoda?

:::answer
Usne index 0 chhoda, yaani 10. Loop ne 20 aur 30 jode. Har slot chahiye to 0 se shuru karo. 1 se shuru karna tab sahi hai jab aap jaan boojh kar pehli value chhod rahe ho.
:::

## Interview Q&A

:::qa
Java array indexes 0 se kyun shuru hote hain?
---
Index row ke shuru se offset hai. Offset 0 pehli value hai. Doosri value ek kadam aage hai, index 1. Yeh loop `i < length` se milta hai. 1 se ginna aakhri legal index ko length ke barabar kar deta aur aam loop ko ek kadam aage le jaata.
:::

:::qa
marks.length mein kya store hai?
---
Slots ki ginti, jo array banne pe fixed ho gayi. Yeh aakhri index nahi aur values ka jod nahi. Ise `marks.length` bina parentheses padho. Aakhri index `marks.length - 1` hai.
:::

:::qa
End se ek aage padho to kya hota hai?
---
Compiler aksar nahi bata pata. Run time pe JVM index-out-of-bounds exception deti hai aur `main` rukta hai jab tak aap use handle na karo. Safe loop test `i < marks.length` hai, `i <= marks.length` nahi.
:::

:::qa
Kya length-5 array mein chhatha element jod sakte ho?
---
Usi array mein nahi. Length fixed hai. Naya lamba array allocate karo, purani values copy karo, phir chhatha jodo. `ArrayList`, baad ka chapter, woh copy khud karta hai jab badhti row chahiye. Array tab rakho jab ginti problem ka hissa ho.
:::

:::qa
int[] a = new int[3] aur teen alag variables mein farak kya hai?
---
`new int[3]` ek object hai teen slots aur ek naam ke saath, isliye loop index se har slot dekh sakta hai. Teen variables ko teen naam chahiye aur total ke liye teen alag lines. Array ke slots 0 se shuru hote hain. Variables ko apna initialiser chahiye hoga.
:::
