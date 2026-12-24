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

Teen naam wali seats hain. Guess karo index 1 pe kaun hai, aur length kya hai.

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

`new String[3]` row banata hai usse pehle ki koi naam ho. Index 1 doosri seat hai, Arjun. Assignments ke baad length 3 hi rehti hai. Aapne khali slots bhare. Row nahi badhi.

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

`toString` sort se pehle 72, 81, 69 dikhata hai. `sort` ke baad 72 index 1 pe hai, isliye `binarySearch` 1 deta hai. Length 5 wala `copyOf` 0 se bharta hai. `copyOfRange(marks, 0, 2)` index 2 se pehle rukta hai. `==` false hai kyunki `again` alag object hai. `equals` true hai kyunki values milti hain.

Nayi row khali text nahi hai. Woh type ka default hai. Length 2 ki array pe `nums[2]` run pe `ArrayIndexOutOfBoundsException` deta hai. Woh line neeche ke program mein nahi hai, kyunki build ruk jayega. Legal reads defaults hain.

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

Pehla number batata hai kitne marks aayenge. Phir woh array mein baithte hain.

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

Is file ka naam `ReadMarksIn` hai taaki pehle wale `ReadMarks` se na takraye, jo sirf ek number padhta tha. Highest, lowest, aur linear search: ek walk, phir doosri walk jo jaldi ruk sakti hai.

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

Ab aap row rakh sakte ho aur use jod sakte ho. Agle project mein aap isi index se paanch marks ka report banaoge.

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
