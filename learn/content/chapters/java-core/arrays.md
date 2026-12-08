---
title: Arrays
slug: arrays
section: java-core
description: Array ek naam hai ek type ki fixed row ke liye. Har value index se milti hai, aur index zero se shuru hota hai.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Paanch subject marks ko `int m1, m2, m3, m4, m5` likhna us din toot jaata hai jab chhatha subject aaye. Aap "har mark" pe abhi wale loop se nahi chal sakte, kyunki koi ek counter nahi jo "agla mark" kahe. Array poori row ka ek naam hai. Index batata hai kaun si seat. Yeh opening stretch ka aakhri idea hai: kai values, ek type, fixed length, aur loop jo unhe jod sake.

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
