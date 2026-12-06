---
title: Arrays
slug: arrays
section: java-core
description: Fixed-size arrays, index, for-each, aur 2D tables.
tags: [arrays, index, loops]
---

## Introduction

Ab tak ek variable ek value rakhta tha. Hafte ke saat din ke steps ek-ek variable mein rakhoge to naam hi saat banenge, aur sum likhte waqt saat naam jodne padenge. Array ek hi naam ke neeche kai slots deta hai. Har slot same type ka hota hai. `int[]` mein har slot `int` hai.

Is chapter mein teen sawal hain. Array ki size fixed kyun hai, aur index `0` se kyun shuru hota hai? Ek slot ko bracket se kaise padhte hain, aur for-each loop index ke bina kaise chalata hai? Do dimension ka table asal mein array of arrays kyun hai, aur row ki length alag se kyun milti hai?

Examples ek walking week aur ek chhoti marks table hain. Dono poori files hain. Output neeche hai. Index ko ungli pe gino, phir program se milao. Galat index program ko crash karata hai. Woh crash main file mein nahi likhunga. Rule prose mein clear hoga, taaki aap use jaan ke bacho.

Backend mein array tab aata hai jab count pehle se pata ho: saat din, 24 ghante, ek page ke fixed columns. Baad mein `ArrayList` size badal sakta hai. Pehle fixed array samajh lo. List usi idea ko aasaan banati hai. Base ke bina list ka `get` bhi andaza lagega.

## 1. What an array is

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: cart fixed slots mein items rakhta hai, aur pehla slot index 0 hota hai.
en: Swiggy keeps cart items in fixed slots, with the first slot at index 0. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Cart ke slots
subtitle: Jaise Swiggy cart ke slots index 0 se bhare
nodes: Slot 0 | Slot 1 | Last slot
captions: first item | next item | length - 1
pill: ok | size fixed
step: 1. Size band hai | Cart banate waqt slots ki ginti fix ho jaati hai | focus: 0
step: 2. Index 0 | Pehla item offset zero pe baithta hai | focus: 1
step: 3. Last slot | "Cart ke slots" mein Last slot aakhri stop hai, Slot 1 ke baad. Neeche likha "length - 1" batata hai ki is stop pe kya dekhna hai: Last slot ka matlab yahan length - 1 hai. | focus: 2
:::

Array ek object hai. Variable us object ka reference rakhta hai. Andar slots ek line mein baithe hain, aur unki ginti banate waqt decide ho jaati hai.

### 1.1 Fixed size

:::steps
title: Fixed size
subtitle: Jaise Fixed size ko chhote example se trace karo
nodes: 7 | new int[7] | int | 0
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 7 | Jab aap likhte ho, Java saat slots ka ek array banati hai aur values bhar deti hai. | focus: 0
step: 2. new int[7] | Size us object ka hissa hai. | focus: 1
step: 3. int | Aathwa din aaya to aap usi array mein aathwa slot nahi khol sakte. | focus: 2
step: 4. 0 | Naya array banana padta hai, purane values copy karni padti hain. | focus: 3
:::

Jab aap `int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};` likhte ho, Java saat slots ka ek array banati hai aur values bhar deti hai. Size `7` us object ka hissa hai. Aathwa din aaya to aap usi array mein aathwa slot nahi khol sakte. Naya array banana padta hai, purane values copy karni padti hain. Yeh limit bug nahi hai. Yeh design hai. Memory ek block mein milti hai, isliye length pehle se pata hoti hai.

Khali array bhi bana sakte ho. `new int[7]` saat slots deta hai, aur har `int` slot `0` se shuru hota hai. `String[]` hota to har slot `null` se shuru hota. Default isliye hota hai kyunki slot hai, value abhi aapne di nahi. Initializer list use karoge to jo number aap likhte ho wahi slot mein aata hai, zero nahi.

```text
int[] slots = new int[7];
```

Type ek hi rehta hai. `int[]` ke slot mein `String` nahi daal sakte. Compiler rok dega. Mixed cheezein chahiye hon to woh alag design hai, is chapter ka nahi. Hafta steps ka hai, isliye `int[]` theek hai.

Size badalne wali list baad mein aayegi. Abhi yeh yaad rakho: length object ke saath band hai. Loop usi length tak chalna chahiye. Usse aage ka index us object mein hai hi nahi.

### 1.2 Index starts at zero

Index slot ka offset hai, pehla number nahi. Offset `0` ka matlab hai shuru se zero kadam. Woh pehla din hai. Offset `1` ek kadam door hai, doosra din. Aakhri din offset `length - 1` pe hai. Saat slots mein indexes `0, 1, 2, 3, 4, 5, 6` hain. `6` aakhri valid index hai. `7` aathwa slot maangta hai, jo bana hi nahi.

`steps[0]` is week mein `3000` hai. `steps[6]` `7000` hai. Insaan ginati `1` se karta hai, isliye pehla din `steps[1]` lagta hai. Woh doosra slot hai. Yahi off-by-one array mein sabse sasti galti hai. Jab bhi "pehla" kaho, code mein `0` likho. Jab bhi "aakhri" kaho, `length - 1` likho.

`steps[7]` length `7` wale array pe crash karta hai. Java index ko runtime pe check karti hai. Slot nahi mila to `ArrayIndexOutOfBoundsException` aati hai aur program rukta hai. Yeh chup chaap galat number nahi deta. Yeh rukta hai, taaki aap galat din ka step na padh lo. Main woh line kisi runnable file mein nahi likh raha, kyunki example ko khatam hoke apna output dena chahiye. Aap soch sakte ho, run mat karna jab tak aap exception chapter na padh lo.

> Yaad rakho: length `7` hai to last valid index `6` hai. `steps[7]` slot nahi hai. Woh line program ko crash karati hai.

Loop likhte waqt condition `i < steps.length` rakho. `i <= steps.length` aakhri chakkar mein wahi galat index chhu lega. `i` zero se chalu karo. Yeh `for` pichhle chapter wala hi hai. Sirf range array ki length se aati hai.

## 2. Reading and looping

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: cart ek slot bracket se padh hai, ya har item par loop chalata hai.
en: Netflix reads one cart slot with brackets, or walk every item in a loop. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Cart padhna
subtitle: Jaise Netflix ek slot ya poora cart padhe
nodes: Cart | One slot | Running total
captions: items | brackets | for-each
pill: ok | total ready
step: 1. Ek slot | Bracket se pehla item nikalta hai | focus: 0
step: 2. Poora cart | for-each har value ko total mein jodta hai | focus: 1
step: 3. Running total | "Cart padhna" mein Running total aakhri stop hai, One slot ke baad. Neeche likha "for-each" batata hai ki is stop pe kya dekhna hai: Running total ka matlab yahan for-each hai. | focus: 2
:::

Slot padhna bracket se hota hai. Saare slots padhna loop se hota hai. Dono alag tools hain. Ek din chahiye to bracket. Poora hafta chahiye to loop.

### 2.1 Bracket access

:::steps
title: Bracket access
subtitle: Jaise Bracket access ko chhote example se trace karo
nodes: steps[0] | int | i + 1 | length
captions: shuru | check | result | edge
pill: ok | trace
step: 1. steps[0] | Woh us slot ki value deta hai. | focus: 0
step: 2. int | Use print kar sakte ho, kisi variable mein rakh sakte ho, ya sum mein jod sakte ho. | focus: 1
step: 3. i + 1 | Bracket ke andar koi bhi int expression chalega: ek number, ek variable, ya i + 1. | focus: 2
step: 4. length | Result wahi index hona chahiye jo array ke andar ho. | focus: 3
:::

`steps[0]` ek expression hai. Woh us slot ki value deta hai. Use print kar sakte ho, kisi variable mein rakh sakte ho, ya sum mein jod sakte ho. Bracket ke andar koi bhi `int` expression chalega: ek number, ek variable, ya `i + 1`. Result wahi index hona chahiye jo array ke andar ho.

`length` array pe ek field hai, method nahi. Isliye `steps.length` likhte hain, `steps.length()` nahi. Parentheses method call ke hain. Array ke paas length naam ka method nahi hai. `steps.length()` compile nahi hoga. `String` pe ulta hai: wahan `length()` method hai, isliye parentheses zaroori hain. Dono ko ek mat rakhna. Array ka size field hai, kyunki woh object ke header mein pada hai. Aap use padhte ho. Aap use call nahi karte.

`length` badal nahi sakti. Woh final hai. `steps.length = 8` compile nahi hoga. Nayi length chahiye to naya array banao.

Ek slot ko badalna allowed hai. `steps[1] = 1000` doosre din ki value badal deta hai. Array ka object wahi rehta hai. Reference wahi rehta hai. Andar ka `int` badalta hai. Yeh String se alag hai. String ka letter aap aise replace nahi karte. Array ka slot aap replace kar sakte ho.

### 2.2 for-each

for-each tab likho jab har value chahiye aur index nahi chahiye. Colon padho "in". `for (int day : steps)` ka matlab hai: `steps` ki har value, ek-ek karke, `day` mein do.

```text
for (int day : steps) {
    total += day;
}
```

`day` yahan array ka slot nahi hai. `int` primitive hai, isliye `day` us slot ki copy hai. `day = 0` likhoge to copy zero hogi, array ka din waisa ka waisa rahega. Slot badalna ho to index wala `for` use karo aur `steps[i]` pe assign karo.

```text
for (int i = 0; i < steps.length; i++) {
    steps[i] = steps[i] + 100;
}
```

for-each index nahi deta. "Teesre din ko alag treat karo" jaise rule mein `i` chahiye, to classic `for` likho. Sirf total nikalna ho to for-each chhota aur safe hai, kyunki galat index likhne ki jagah hi nahi hai.

Neeche ka program teen cheezein dikhata hai: length, pehla slot, aur saare slots ka total. Sum khud trace kar sakte ho. `3000 + 5200 = 8200`. Phir `4100` se `12300`. Phir `8000` se `20300`. Phir `2500` se `22800`. Phir `6000` se `28800`. Phir `7000` se `35800`.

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

## 3. Two dimensions

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: stock table rows aur columns mein numbers rakhta hai.
en: IRCTC stores stock in rows and columns, where each row is its own line of cells. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Row phir cell
subtitle: Jaise IRCTC ek row ke andar cell chune
nodes: Row list | Chosen row | Cell
captions: outer length | row length | value
pill: ok | cell found
step: 1. Bahari length | Kitni rows hain, cells ki ginti nahi | focus: 0
step: 2. Andar ka index | Pehle row chuno, phir us row ka column | focus: 1
step: 3. Cell | "Row phir cell" mein Cell aakhri stop hai, Chosen row ke baad. Neeche likha "value" batata hai ki is stop pe kya dekhna hai: Cell ka matlab yahan value hai. | focus: 2
:::

Table chahiye to log do index sochte hain: row aur column. Java mein 2D array ek array hai jiske slot khud arrays hain. Bahari array rows rakhta hai. Andar wala array us row ke numbers rakhta hai.

### 3.1 Rows and columns

:::steps
title: Rows and columns
subtitle: Jaise Rows and columns ko chhote example se trace karo
nodes: {70, 80} | {90, 85} | marks[0] | marks[1]
captions: shuru | check | result | edge
pill: ok | trace
step: 1. {70, 80} | Marks wale program mein do rows hain. | focus: 0
step: 2. {90, 85} | pehli row ka reference hai. | focus: 1
step: 3. marks[0] | doosri row ka reference hai. | focus: 2
step: 4. marks[1] | marks[1][0] ka matlab hai: pehle row 1 lo, phir us row ka index 0. | focus: 3
:::

Marks wale program mein do rows hain. Pehli row `{70, 80}` hai. Doosri row `{90, 85}` hai. `marks[0]` pehli row ka reference hai. `marks[1]` doosri row ka reference hai. `marks[1][0]` ka matlab hai: pehle row `1` lo, phir us row ka index `0`. Woh value `90` hai.

Do brackets do choices hain. Pehla bracket row choose karta hai. Doosra bracket us row ke andar column choose karta hai. Order ulta likhoge to number badal jayega. `marks[0][1]` `80` hai, `90` nahi. Index ko table pe ungli rakh ke padho.

```text
int[][] marks = {
    {70, 80},
    {90, 85}
};
```

Saare numbers gino to chaar hain. `marks.length` phir bhi `2` hai. Bahari length rows ki ginti hai. Woh cells ki ginti nahi hai. Poora total chahiye ho to pehle har row lo, phir us row ke andar loop chalao. Ek `length` se chaaron numbers ka count expect mat karo.

Rows ki length same honi zaroori nahi. Is table mein dono rows ki length `2` hai, isliye yeh rectangle dikhta hai. Java jagged array allow karti hai: ek row mein do numbers, doosri mein chaar. Tab "column 3" har row mein ho, yeh maan ke mat chalo. Har row se uski apni length poocho.

### 3.2 Length of a row

:::steps
title: Length of a row
subtitle: Jaise Length of a row ko chhote example se trace karo
nodes: marks.length | marks[0].length | length | marks[0]
captions: shuru | check | result | edge
pill: ok | trace
step: 1. marks.length | bahari array ki field hai. | focus: 0
step: 2. marks[0].length | andar wale array ki field hai. | focus: 1
step: 3. length | Dono hain, dono fields hain, method calls nahi. | focus: 2
step: 4. marks[0] | khud ek hai, isliye uske paas bhi field hai. | focus: 3
:::

`marks.length` bahari array ki field hai. `marks[0].length` andar wale array ki field hai. Dono `length` hain, dono fields hain, method calls nahi. Parentheses mat lagana. `marks[0]` khud ek `int[]` hai, isliye uske paas bhi `length` field hai.

Is program mein bahari length `2` hai, kyunki do rows hain. Pehli row ki length `2` hai, kyunki har row mein do numbers hain. `marks[1][0]` doosri row ka pehla subject hai, `90`.

Aakhri column `marks[0].length - 1` hota hai, `marks[0].length` nahi. Wahi crash rule yahan bhi hai. `marks[0][2]` is row pe invalid hai. `marks[2][0]` invalid hai kyunki teesri row hai hi nahi. Exception ka naam wahi `ArrayIndexOutOfBoundsException` hai. Dono galat indexes pe yahi aati hai.

Row ko ek saath print karna ho to `marks[i]` ko seedha `println` mat do agar aapko numbers chahiye. Seedha print karoge to reference ka default text aayega, `70 80` nahi. Numbers ke liye andar ka loop, ya ek-ek bracket, use karo. Is chapter ka program teen single values print karta hai, isliye output saaf hai.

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

## Summary

- **1. What an array is.** Variable us object ka reference rakhta hai.
- **2. Reading and looping.**
- **3. Two dimensions.** Table chahiye to log do index sochte hain: row aur column.
- length `7` hai to last valid index `6` hai. `steps[7]` slot nahi hai. Woh line program ko crash karati hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Array ki size baad mein badal kyun nahi sakte? Naya din add karna ho to kya karna padta hai?

:::answer
**Jawab:** Array ki length object ke saath band hoti hai, isliye baad mein slot nahi khulta. Naya din chahiye to naya array banao aur purane saat numbers copy karo.

1. `steps` mein saat values hain: `3000, 5200, 4100, 8000, 2500, 6000, 7000`. Length `7` usi object pe likhi hai.
2. Aathwa din `4500` usi object mein nahi daal sakte. Index `7` us object mein hai hi nahi.
3. Naya array `length + 1` size ka banao, yaani `8`. Purane slots `0` se `6` copy karo. Phir `next[7] = 4500`.
4. Purana `steps` ab bhi length `7` dikhata hai. Naya array length `8` dikhata hai aur aakhri slot `4500` hai.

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

**Time and space:** Saat slots copy karna `O(n)` time hai aur naya array `O(n)` extra space leta hai. Yahan `n` `7` hai.

**Edges:** Length `0` ki array copy karoge to naya array sirf naye din ka hota hai, copy karne ko kuch nahi. Length `1` pe ek hi number copy hota hai. Do same steps, jaise do din `3000`, dono copy ho jaate hain. `null` array pe `.length` `NullPointerException` deta hai.
:::

2. `steps` ki length `7` hai. Valid indexes kaun se hain, aur `steps[7]` kya karta hai?

:::answer
**Jawab:** Length `7` pe valid indexes `0, 1, 2, 3, 4, 5, 6` hain. `steps[7]` aathwa slot maangta hai, jo hai hi nahi, isliye program `ArrayIndexOutOfBoundsException` se rukta hai.

1. Index ek offset hai. Offset ka matlab hai shuru se kitne slot door. `0` pehla din hai, value `3000`.
2. Aakhri valid offset `length - 1` hai, yaani `6`. `steps[6]` ki value `7000` hai.
3. `7` length ke barabar hai. Woh agla slot hota, par slots sirf saat hain, indexes zero se gine gaye.
4. Java index ko run time pe check karti hai. Slot missing ho to woh galat number nahi deti. Woh exception throw karke rukti hai. Neeche wala program `7` ko padhta nahi, taaki output mil sake.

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

**Edges:** Length `0` pe koi valid index nahi, `steps[0]` bhi crash karta hai. Length `1` pe sirf index `0` valid hai. Do slots ki value same ho, jaise do baar `3000`, to indexes phir bhi alag rehte hain. Negative index, jaise `-1`, bhi `ArrayIndexOutOfBoundsException` hai.
:::

3. `steps.length` parentheses ke bina kyun likhte hain? `String` pe `length()` kyun hota hai?

:::answer
**Jawab:** `steps.length` parentheses ke bina hai kyunki array pe `length` ek field hai. `String` pe `length()` method hai, isliye wahan parentheses zaroori hain.

1. Field ka matlab hai object pe pada hua number, jo aap seedha padhte ho. `steps.length` saat dinon ka count `7` padhta hai.
2. Method ka matlab hai call, jo kaam karke result deti hai. `"Abhishek".length()` characters gin kar `8` deti hai.
3. `steps.length()` compile nahi hota, kyunki array pe us naam ka method nahi hai. `"Abhishek".length` bhi compile nahi hota, kyunki String pe field nahi, method hai.
4. Dono length batate hain. Call ka tarika alag hai.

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

**Edges:** Khali array ki field `0` hoti hai, parentheses phir bhi nahi lagte. Ek item ki array pe field `1` hai. `null` array pe `.length` crash karti hai. String `""` pe `length()` `0` deta hai. `null` String pe `length()` `NullPointerException` deta hai. Duplicate numbers length nahi badalte.
:::

4. for-each mein `day = 0` array ko zero kyun nahi karta?

:::answer
**Jawab:** `day = 0` array ko zero nahi karta, kyunki `day` slot khud nahi hai. Woh us `int` ki copy hai.

1. `for (int day : steps)` har value ko `day` mein deta hai. Colon yahan "in" padho: `steps` ki har value, ek ek karke.
2. `int` primitive hai. Primitive ka matlab hai value seedha box mein, reference nahi. `day` pehle din ki copy `3000` pakadta hai.
3. `day = 0` sirf us copy ko zero karta hai. Slot `steps[0]` `3000` rehta hai, aur `steps[6]` `7000` rehta hai.
4. Slot badalna ho to index wala loop likho aur `steps[i] = 0` assign karo. For-each index deta hi nahi.

```java ArrEachAnswer.java run
public class ArrEachAnswer {
    public static void main(String[] args) {
        // day is a copy of the int, so writing 0 does not touch the slot
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        for (int day : steps) {
            day = 0;
        }
        System.out.println(steps[0]);
        System.out.println(steps[6]);
    }
}
```

**Expected output**

```output
3000
7000
```

**Time and space:** Saat values dekhna `O(n)` time hai aur `O(1)` extra space, kyunki `day` ek hi box baar baar reuse hota hai.

**Edges:** Khali array pe for-each body zero baar chalti hai, crash nahi. Ek item pe copy zero karoge to woh akela slot phir bhi purana number dikhata hai. Duplicate values, do din `3000`, dono copies alag alag zero hoti hain aur slots nahi badalte. `null` array pe for-each `NullPointerException` deta hai.
:::

5. `marks.length` `4` kyun nahi hai, jab table mein chaar numbers hain?

:::answer
**Jawab:** `marks.length` `2` hai, `4` nahi, kyunki yeh bahari array ki length hai. Yeh rows ginti hai, table ke chaaron numbers nahi.

1. Table do rows hai: `{70, 80}` aur `{90, 85}`. Cells kul `70, 80, 90, 85` hain, chaar numbers.
2. `marks` khud un rows ka array hai. `marks.length` poochta hai kitni rows hain. Jawab `2` hai.
3. Har row ka apna array hai. Pehli row ki length `2`, doosri ki length `2`. Dono jodoge to cells `4` bante hain.
4. Ek `length` se chaaron cells ki ummeed mat rakho. Poora total chahiye to har row ke andar alag se gino.

```java ArrMarksAnswer.java run
public class ArrMarksAnswer {
    public static void main(String[] args) {
        // outer length counts rows, not every cell in the table
        int[][] marks = {
            {70, 80},
            {90, 85}
        };
        System.out.println(marks.length);
        System.out.println(marks[0].length + marks[1].length);
    }
}
```

**Expected output**

```output
2
4
```

**Edges:** Ek hi row ho to `marks.length` `1` hai, chahe us row mein chaar numbers hon. Zero rows pe bahari length `0` hai, aur `marks[0]` crash karega. Do rows ki length alag ho sakti hai, jaise ek row mein `2` numbers aur doosri mein `1`. `null` row pe `.length` crash karti hai.
:::

6. `marks[0].length` aur `marks.length` kis-kis array ki field hain?

:::answer
**Jawab:** `marks.length` bahari array ki field hai, jo rows ginti hai. `marks[0].length` pehli row wale andar ke array ki field hai.

1. `marks` do rows ka array hai, isliye `marks.length` `2` hai.
2. `marks[0]` pehli row hai, `{70, 80}`. Woh khud ek `int[]` hai, isliye uske paas apni `length` field hai. Woh `2` hai.
3. `marks[1].length` doosri row `{90, 85}` ki field hoti. Yeh `marks.length` nahi hai.
4. Dono fields hain, method calls nahi. Parentheses mat lagana.

```java ArrRowAnswer.java run
public class ArrRowAnswer {
    public static void main(String[] args) {
        // marks.length is the outer array; marks[0].length is the first row
        int[][] marks = {
            {70, 80},
            {90, 85}
        };
        System.out.println(marks.length);
        System.out.println(marks[0].length);
    }
}
```

**Expected output**

```output
2
2
```

**Edges:** Bahari length `1` ho to sirf `marks[0]` hai, `marks[1]` crash karta hai. Ek row khali ho to `marks[0].length` `0` hai, chahe bahari length `2` ho. `marks[0]` agar `null` ho to `.length` `NullPointerException` deta hai. Do rows same length ki hon, yahan dono `2`, phir bhi woh do alag fields hain.
:::

7. Aakhri din print karne ka index `steps.length` kyun nahi hona chahiye?

:::answer
**Jawab:** Aakhri din ka index `steps.length` nahi hona chahiye, kyunki length `7` hai aur `7` valid slot nahi. Aakhri index `length - 1` hai, yaani `6`, aur wahan `7000` hai.

1. Length batati hai kitne slots hain. Index batata hai kaun sa slot. Yeh do numbers ek jaise nahi hote.
2. Slots `0` se shuru hote hain, isliye aakhri slot `7 - 1 = 6` pe hai.
3. `steps[steps.length]` wahi `steps[7]` hai. Woh `ArrayIndexOutOfBoundsException` se rukta hai.
4. Print karne se pehle `int last = steps.length - 1` rakho, phir `steps[last]` padho.

```java ArrLastAnswer.java run
public class ArrLastAnswer {
    public static void main(String[] args) {
        // last valid index is length - 1, which is 6 when length is 7
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        int last = steps.length - 1;
        System.out.println(last);
        System.out.println(steps[last]);
    }
}
```

**Expected output**

```output
6
7000
```

**Edges:** Length `1` pe aakhri index `0` hai, pehla aur aakhri same slot. Length `0` pe `length - 1` minus `1` ban jaata hai, aur `steps[-1]` crash karta hai. Duplicate aakhri value, do din `7000`, index phir bhi `6` hi rehta hai. `null` array pe `.length` crash karti hai, index tak pahunchte hi nahi.
:::

## Assignment

`BusFare.java` likho. Paanch `int` ka array banao, initializer se: `12, 8, 20, 30, 40`. Yeh paanch safar ke fare hain.

Chaar cheezein print karo, isi order mein. Pehle `length`. Phir pehla fare, index `0` se. Phir aakhri fare, `length - 1` se. Phir for-each se saare fare ka sum.

In numbers pe output yeh hona chahiye:

```text
5
12
40
110
```

Rules:

- Index `5` mat padhna. Length `5` hai to last index `4` hai.
- Sum ke liye for-each use karo. Index tab use karo jab pehla ya aakhri slot chahiye.
- `length` ko method ki tarah call mat karna.
- Program crash karke khatam nahi hona chahiye. Exception wala line comment mein bhi mat chhodna, taaki galti se run na ho.

Bonus: array ko `new int[5]` se banao aur slots ko ek classic `for` se bharo. Output wahi rehna chahiye. Dono tarike se bana array same print de, yeh khud check karo.

## Q&A

:::qa
Array ki length fixed kyun hoti hai?
---
Array ek object hai jiski memory ek block mein milti hai. Block ka size banate waqt decide hota hai. `length` usi object pe likh diya jaata hai, aur woh badalta nahi. Naya slot chahiye to naya array banao aur purani values copy karo.

Isliye hafta, ghante, ya fixed columns array mein acche rehte hain. User ki list badhti rahe, to baad mein `ArrayList` use karoge. List andar se naya array bana kar copy kar leti hai. Yeh chapter woh copy chhupaata nahi. Yahan size aapke saamne hai.
:::

:::qa
Index 0 se kyun shuru hota hai?
---
Index offset hai. Shuru se zero kadam pehla slot hai, isliye pehla index `0` hai. Doosra slot ek kadam door hai, index `1`. Aakhri slot `length - 1` kadam door hai. Saat din hain to indexes `0` se `6` tak hain.

Ginati `1` se sochoge to `steps[1]` ko pehla din maan loge. Woh doosra din hai. "Pehla" ka code `0` hai. "Aakhri" ka code `length - 1` hai. Yahi do line array bugs ka aadha hissa rok deti hain.
:::

:::qa
steps[7] length 7 pe crash kyun karta hai?
---
Length `7` ka matlab saat slots hain, indexes `0` se `6`. `7` aathwa slot maangta hai. Woh slot object mein hai hi nahi. Java index check karti hai aur `ArrayIndexOutOfBoundsException` phenkti hai. Program rukta hai. Galat jagah ka number chup chaap nahi milta.

`i <= steps.length` wala loop aakhri chakkar mein yahi karta hai. Condition `i < steps.length` honi chahiye, aur `i` ki shuruaat `0`. Crash wala line practice mein tabhi chalao jab aap stack trace padhna seekh chuke ho. Example programs mein use mat chhodna.
:::

:::qa
length field hai aur length() method hai. Farq kya hai?
---
Array pe `length` ek field hai. `steps.length` seedha woh number padhta hai. Parentheses nahi lagte. `steps.length()` compile nahi hota, kyunki array pe us naam ka method nahi hai. Size badal nahi sakte, isliye `length = 8` bhi compile nahi hota.

`String` pe `length()` method hai, isliye wahan parentheses zaroori hain. Dono length batate hain, call ka tarika alag hai. 2D array mein `marks.length` bahari field hai aur `marks[0].length` us row ki field hai. Dono fields hain. Dono pe parentheses mat lagana.
:::

:::qa
for-each loop index kyun nahi deta?
---
for-each har value ki copy laata hai, slot ka address nahi. `int` primitive hai, isliye `day` us number ki copy hai. `day` ko badloge to array nahi badlega. Index chahiye ho to classic `for` likho aur `steps[i]` use karo.

Sirf padhna ho, jaise hafta ka total, to for-each safe hai. Galat index likhne ki jagah hi nahi banti. "Sirf teesra din" jaisa rule ho to index wapas chahiye. Tool kaam se choose karo.
:::

:::qa
2D array mein marks.length rows ki ginti kyun karta hai, cells ki nahi?
---
`int[][]` ek array hai jiske andar aur arrays hain. Bahari `length` batati hai kitni rows hain. Har row ki apni `length` hoti hai, jo us row ke cells ki ginti karti hai. Is table mein do rows hain aur har row mein do cells hain. Chaar numbers hain, phir bhi `marks.length` `2` hai.

`marks[1][0]` pehle doosri row ka array leta hai, phir uska index `0`. `90` wahi cell hai. Poora total chahiye ho to do loop chahiye: bahar rows, andar cells. Ek length se saare cells expect mat karo.
:::
