---
title: Arrays
slug: arrays
section: java-core
description: Fixed-size arrays, index, for-each, aur 2D tables.
tags: [arrays, index, loops]
---

## Why it matters

Ab tak ek variable ek value rakhta tha. Hafte ke saat din ke steps ek-ek variable mein rakhoge to naam hi saat banenge, aur sum likhte waqt saat naam jodne padenge. Array ek hi naam ke neeche kai slots deta hai. Har slot same type ka hota hai. `int[]` mein har slot `int` hai.

Is chapter mein teen sawal hain. Array ki size fixed kyun hai, aur index `0` se kyun shuru hota hai? Ek slot ko bracket se kaise padhte hain, aur for-each loop index ke bina kaise chalata hai? Do dimension ka table asal mein array of arrays kyun hai, aur row ki length alag se kyun milti hai?

Examples ek walking week aur ek chhoti marks table hain. Dono poori files hain. Output neeche hai. Index ko ungli pe gino, phir program se milao. Galat index program ko crash karata hai. Woh crash main file mein nahi likhunga. Rule prose mein clear hoga, taaki aap use jaan ke bacho.

## Definition

Array ek type ki slots ki fixed line hai. Index 0 pehli slot hai. Aakhri legal index length minus one hai. Length tab fix ho jaati hai jab array banta hai. Two-dimensional array arrays ka array hai: outer length rows ki sankhya hai, aur har row ki apni length hai.

:::diagram
title: Ek naam, paanch slots
caption: int array ki length 5 hai. Bracket 0 pehli value padhta hai, bracket 4 aakhri. Length khud koi slot nahi hai.
lane: [0] 4 | [1] 7 | [2] 3 | [3] 8 | [4] 5
:::

## Example

Brute force har value ke liye alag variable rakhta hai, isliye saatve din ko naya naam chahiye. Better aur optimal store array hai: ek naam, ek index, aur ek loop. Badhana matlab naya array aur ek copy. Woh copy fixed size ki keemat hai. List, baad mein, copy ko chhupa leti hai. Yahan optimal lesson index aur length hai.

### 1. What an array is

Array ek object hai. Variable us object ka reference rakhta hai. Andar slots ek line mein baithe hain, aur unki ginti banate waqt decide ho jaati hai.

#### 1.1 Fixed size

```text
int[] slots = new int[7];
```

Type ek hi rehta hai. `int[]` ke slot mein `String` nahi daal sakte. Compiler rok dega. Mixed cheezein chahiye hon to woh alag design hai, is chapter ka nahi. Hafta steps ka hai, isliye `int[]` theek hai.

Size badalne wali list baad mein aayegi. Abhi yeh yaad rakho: length object ke saath band hai. Loop usi length tak chalna chahiye. Usse aage ka index us object mein hai hi nahi.

#### 1.2 Index starts at zero

> Yaad rakho: length `7` hai to last valid index `6` hai. `steps[7]` slot nahi hai. Woh line program ko crash karati hai.

Loop likhte waqt condition `i < steps.length` rakho. `i <= steps.length` aakhri chakkar mein wahi galat index chhu lega. `i` zero se chalu karo. Yeh `for` pichhle chapter wala hi hai. Sirf range array ki length se aati hai.

### 2. Reading and looping

Slot padhna bracket se hota hai. Saare slots padhna loop se hota hai. Dono alag tools hain. Ek din chahiye to bracket. Poora hafta chahiye to loop.

#### 2.1 Bracket access

`length` badal nahi sakti. Woh final hai. `steps.length = 8` compile nahi hoga. Nayi length chahiye to naya array banao.

#### 2.2 for-each

for-each tab likho jab har value chahiye aur index nahi chahiye. Colon padho "in". `for (int day : steps)` ka matlab hai: `steps` ki har value, ek-ek karke, `day` mein do.

```text
for (int day : steps) {
    total += day;
}
```

```text
for (int i = 0; i < steps.length; i++) {
    steps[i] = steps[i] + 100;
}
```

for-each index nahi deta. "Teesre din ko alag treat karo" jaise rule mein `i` chahiye, to classic `for` likho. Sirf total nikalna ho to for-each chhota aur safe hai, kyunki galat index likhne ki jagah hi nahi hai.

```java WeeklySteps.java run
public class WeeklySteps {
    public static void main(String[] args) {
        // seven days, index 0 is the first day
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        int total = 0;
        for (int day : steps) {
            total += day;
        }
        System.out.println(steps.length);
        System.out.println(steps[0]);
        System.out.println(total);
    }
}
```

**Expected output**

```output
7
3000
35800
```

Pehli line length hai, index nahi. Doosri line index `0` hai, "din number 1" ki value. Teesri line loop ka jod hai. `steps[7]` is file mein kahin nahi hai. Output tabhi milta hai jab program end tak chale.

### 3. Two dimensions

Table chahiye to log do index sochte hain: row aur column. Java mein 2D array ek array hai jiske slot khud arrays hain. Bahari array rows rakhta hai. Andar wala array us row ke numbers rakhta hai.

#### 3.1 Rows and columns

Do brackets do choices hain. Pehla bracket row choose karta hai. Doosra bracket us row ke andar column choose karta hai. Order ulta likhoge to number badal jayega. `marks[0][1]` `80` hai, `90` nahi. Index ko table pe ungli rakh ke padho.

```text
int[][] marks = {
    {70, 80},
    {90, 85}
};
```

#### 3.2 Length of a row

`marks.length` bahari array ki field hai. `marks[0].length` andar wale array ki field hai. Dono `length` hain, dono fields hain, method calls nahi. Parentheses mat lagana. `marks[0]` khud ek `int[]` hai, isliye uske paas bhi `length` field hai.

Is program mein bahari length `2` hai, kyunki do rows hain. Pehli row ki length `2` hai, kyunki har row mein do numbers hain. `marks[1][0]` doosri row ka pehla subject hai, `90`.

```java MarksTable.java run
public class MarksTable {
    public static void main(String[] args) {
        // two students, two subjects each
        int[][] marks = {
            {70, 80},
            {90, 85}
        };
        System.out.println(marks.length);
        System.out.println(marks[0].length);
        System.out.println(marks[1][0]);
    }
}
```

**Expected output**

```output
2
2
90
```

Pehli `2` rows hain. Doosri `2` pehli row ke subjects hain. `90` ek cell hai. Teeno sawal alag hain. Interview mein "2D array ki length" suno to yeh poocho: bahari length chahiye ya ek row ki length?

## Dry run

WeeklySteps 7 print karta hai. Yeh ek slot ki value hai, ya length, file ke print pe depend karta hai. Array literal kholo, slots 0 se gino, aur 7 ko us expression se milao jo print hota hai. MarksTable 2 print karta hai. Woh 2 ek cell hai ya row count. Bolo kis number ki baat hai, usse pehle row index aur column index likho.

## Common mistakes

- a[length] padhna. Aakhri legal index length - 1 hai.
- Yeh maan lena ki 2D array ki har row ki length same hai. Har row apna array hai.
- Value aur index ko mila dena. Index slot ka naam hai. Value andar baithi hai.
- Index chahiye ho to for-each use karna. for-each sirf value deta hai.

## Summary

- **1. What an array is.** Variable us object ka reference rakhta hai.
- **3. Two dimensions.** Table chahiye to log do index sochte hain: row aur column.
- length `7` hai to last valid index `6` hai. `steps[7]` slot nahi hai. Woh line program ko crash karati hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
- **5. Edge.** Length `0` ki array copy karoge to naya array sirf naye din ka hota hai, copy karne ko kuch nahi. Length `1` pe ek hi number copy hota hai. Do same steps, jaise do din `3000`, dono copy ho jaate hain. `null` array pe `.length` `NullPointerException` deta hai.

## Practice

1. Array ki size baad mein badal kyun nahi sakte? Naya din add karna ho to kya karna padta hai?

:::answer
**Jawab:** Array ki length object ke saath band hoti hai, isliye baad mein slot nahi khulta. Naya din chahiye to naya array banao aur purane saat numbers copy karo. 1. `steps` mein saat values hain: `3000, 5200, 4100, 8000, 2500, 6000, 7000`.

```java ArrGrowAnswer.java run
public class ArrGrowAnswer {
    public static void main(String[] args) {
        // the old array stays length 7; the eighth day lives in a new array
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        int[] next = new int[steps.length + 1];
        for (int i = 0; i < steps.length; i++) {
            next[i] = steps[i];
        }
        next[7] = 4500;
        System.out.println(steps.length);
        System.out.println(next.length);
        System.out.println(next[7]);
    }
}
```

**Expected output**

```output
7
8
4500
```
:::

2. `steps` ki length `7` hai. Valid indexes kaun se hain, aur `steps[7]` kya karta hai?

:::answer
**Jawab:** Length `7` pe valid indexes `0, 1, 2, 3, 4, 5, 6` hain. `steps[7]` aathwa slot maangta hai, jo hai hi nahi, isliye program `ArrayIndexOutOfBoundsException` se rukta hai. 1. Index ek offset hai. Offset ka matlab hai shuru se kitne slot door.

```java ArrIndexAnswer.java run
public class ArrIndexAnswer {
    public static void main(String[] args) {
        // valid indexes run from 0 through length - 1, so 7 is past the end
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        System.out.println(steps.length);
        System.out.println(steps[0]);
        System.out.println(steps[6]);
    }
}
```

**Expected output**

```output
7
3000
7000
```
:::

3. `steps.length` parentheses ke bina kyun likhte hain? `String` pe `length()` kyun hota hai?

:::answer
**Jawab:** `steps.length` parentheses ke bina hai kyunki array pe `length` ek field hai. `String` pe `length()` method hai, isliye wahan parentheses zaroori hain. 1. Field ka matlab hai object pe pada hua number, jo aap seedha padhte ho. `steps.length` saat dinon ka count `7` padhta hai. 2.

```java ArrLenAnswer.java run
public class ArrLenAnswer {
    public static void main(String[] args) {
        // array length is a field; String length is a method call
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        String name = "Abhishek";
        System.out.println(steps.length);
        System.out.println(name.length());
    }
}
```

**Expected output**

```output
7
8
```
:::

## Interview Q&A

:::qa
Array ki length fixed kyun hoti hai?
---
Array ek object hai jiski memory ek block mein milti hai. Block ka size banate waqt decide hota hai. `length` usi object pe likh diya jaata hai, aur woh badalta nahi. Naya slot chahiye to naya array banao aur purani values copy karo. Isliye hafta, ghante, ya fixed columns array mein acche rehte hain.
:::

:::qa
Index 0 se kyun shuru hota hai?
---
Index offset hai. Shuru se zero kadam pehla slot hai, isliye pehla index `0` hai. Doosra slot ek kadam door hai, index `1`. Aakhri slot `length - 1` kadam door hai. Saat din hain to indexes `0` se `6` tak hain. Ginati `1` se sochoge to `steps[1]` ko pehla din maan loge. Woh doosra din hai.
:::

:::qa
steps[7] length 7 pe crash kyun karta hai?
---
Length `7` ka matlab saat slots hain, indexes `0` se `6`. `7` aathwa slot maangta hai. Woh slot object mein hai hi nahi. Java index check karti hai aur `ArrayIndexOutOfBoundsException` phenkti hai. Program rukta hai. Galat jagah ka number chup chaap nahi milta. `i <= steps.length` wala loop aakhri chakkar mein yahi karta hai.
:::

:::qa
length field hai aur length() method hai. Farq kya hai?
---
Array pe `length` ek field hai. `steps.length` seedha woh number padhta hai. Parentheses nahi lagte. `steps.length()` compile nahi hota, kyunki array pe us naam ka method nahi hai. Size badal nahi sakte, isliye `length = 8` bhi compile nahi hota. `String` pe `length()` method hai, isliye wahan parentheses zaroori hain.
:::

:::qa
for-each loop index kyun nahi deta?
---
for-each har value ki copy laata hai, slot ka address nahi. `int` primitive hai, isliye `day` us number ki copy hai. `day` ko badloge to array nahi badlega. Index chahiye ho to classic `for` likho aur `steps[i]` use karo. Sirf padhna ho, jaise hafta ka total, to for-each safe hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Arrays](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html)
2. [The Arrays class](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Arrays.html)
3. [Language basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
4. [Primitive types](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)
5. [The for statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html)
6. [Variables](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html)
