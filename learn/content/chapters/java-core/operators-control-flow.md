---
title: Operators & Control Flow
slug: operators-control-flow
section: java-core
description: Arithmetic, integer division, if, switch, aur loops.
tags: [operators, if, switch, loops]
---

## Why it matters

Pichhle chapter mein aapne variable banaya aur usme value rakhi. Ab program ko us value pe kaam karna hai. Operator woh sign hai jo kaam karta hai: jodna, ghatana, compare karna. Control flow woh raasta hai jispe program chalta hai. Seedhi line hamesha kaafi nahi hoti. Kabhi aage badhna hai, kabhi rukna hai, kabhi wahi kaam dohrana hai.

Is chapter mein teen sawal hain. Arithmetic operator number ko kaise badalta hai, aur integer division fraction ko kahan chhod deti hai? `if` aur `switch` program ko branch kaise karte hain? `for` aur `while` loop ek kaam ko baar baar kaise chalate hain, bina copy-paste ke?

Main examples chhote bill, gate, aur counting pe rakhunga. Har program ek poori file hai. Usme `main` method hai, taaki aap `javac` karke chala sako. Output neeche likha hai. Pehle numbers khud trace karo, phir match karo.

Backend code mein yahi lines roz aati hain. Discount ka hisaab, age check, aur retry count, teeno isi chapter ke ideas hain. Yahan `5 / 2` ko `2.5` samajh liya to baad mein paisa galat niklega. Isliye operator ko chhota topic mat samajhna.

## Definition

Operator values ko jodta hai. + jodta hai, == compare karta hai, && tabhi true hai jab dono sides true hon. if ek branch chunta hai. switch known values mein se ek branch chunta hai. Loop tab tak dohrata hai jab tak condition true rahe. Integer division fraction gira deti hai: 7 / 2 hai 3, 3.5 nahi.

## Example

Brute force har case ke liye wahi if copy karta hai aur use itna nest karta hai ki path padhna mushkil ho. Better step condition ka naam rakhta hai aur har decision ki ek branch. Known values ke chhote set ke liye optimal form switch hai, aur count ke liye optimal form woh for loop hai jiski bound pe aap ungli rakh sako. Short-circuit && right side ko tab nahi chalata jab left side pehle se false ho.

### 1. Arithmetic operators

Number pe kaam karne wale operator yahin se shuru hote hain. `int` pe inka result bhi `int` hi rehta hai, jab tak aap khud `double` na banao.

#### 1.1 Plus minus multiply

`=` ab bhi assign hai, maths wala barabar nahi. `total = price * qty` ka matlab hai: pehle multiply karo, phir woh result `total` mein daal do. `price` aur `qty` apni jagah rehte hain. Naya variable naya box hai.

#### 1.2 Integer division

`/` bhi divide karta hai, lekin `int / int` integer division hai. Dono taraf `int` ho to result bhi `int` hota hai. `int` fraction store nahi karta. Isliye decimal hissa result mein aata hi nahi.

Agar `2.5` chahiye, to kam se kam ek taraf `double` hona chahiye.

```text
double exact = 5.0 / 2;
```

```text
int leftover = 17 % 5;
int evenCheck = 8 % 2;
```

```java Bill.java run
public class Bill {
    public static void main(String[] args) {
        // 3 items, 120 each, then 10 percent off using integer division
        int price = 120;
        int qty = 3;
        int total = price * qty;
        int discount = total / 10;
        int payable = total - discount;
        System.out.println(total);
        System.out.println(discount);
        System.out.println(payable);
    }
}
```

**Expected output**

```output
360
36
324
```

Trace chhota hai. `price * qty` se `360`. `total / 10` se `36`. `total - discount` se `324`. Teen `println` teen line dete hain. `price` aur `qty` end tak `120` aur `3` hi rehte hain.

> Yaad rakho: `int` ko `int` se divide karoge to fraction result mein nahi aata. `5 / 2` ka result `2` hota hai.

### 2. Decisions

Arithmetic naya number banata hai. Decision program ko alag line pe le jaata hai. Condition ek `boolean` honi chahiye: `true` ya `false`.

#### 2.1 if else

```text
boolean weekend = day == 6 || day == 7;
boolean canEnter = age >= 18 && hasTicket;
boolean safe = count != 0 && total / count > 10;
```

`&` aur `|` alag operators hain. Number pe woh bitwise kaam karte hain. Condition mein `&&` aur `||` likho. Ek sign wala form yahan confuse karega.

`if` ke baad braces rakho, chahe andar ek hi line ho. Bina braces ke sirf agla statement `if` ke saath judta hai. Doosri line hamesha chalti hai. Woh bug padhte waqt chhota dikhta hai aur run pe bada.

#### 2.2 switch expression

```text
switch (day) {
    case 1:
        name = "Monday";
        break;
    default:
        name = "other";
}
```

Gate ka program pehle umar check karta hai, phir din ka naam banata hai. Dono decisions ek file mein hain. Pehla `if` hai. Doosra switch expression hai.

```java Gate.java run
public class Gate {
    public static void main(String[] args) {
        // 17 is under 18, so the else branch runs
        int age = 17;
        if (age >= 18) {
            System.out.println("allowed");
        } else {
            System.out.println("not allowed");
        }
        int day = 3;
        String name = switch (day) {
            case 1 -> "Monday";
            case 2 -> "Tuesday";
            case 3 -> "Wednesday";
            default -> "other";
        };
        System.out.println(name);
    }
}
```

**Expected output**

```output
not allowed
Wednesday
```

`age` ko `18` karke phir chalao. Pehli line `allowed` ho jayegi. `day` ko `9` karke dekho. Doosri line `other` ho jayegi. Dono changes alag hain. Ek decision doosre ko nahi chhedta.

### 3. Loops

Loop wahi kaam dohrata hai jab tak condition true hai. Copy-paste se pandrah line mat likho. Ek loop likho, condition ko boss banao.

#### 3.1 for

`for` tab saaf hai jab aapko shuru, rukna, aur har chakkar ka step pata ho. Teen hisse hain, semicolon se alag.

```text
for (int i = 1; i <= 5; i++) {
    sum += i;
}
```

Pehla hissa ek baar chalta hai: `i` ki shuruaat `1` hai. Doosra hissa har chakkar se pehle check hota hai: `i <= 5`. Teesra hissa body ke baad chalta hai: `i++`. Body mein `sum` us `i` ko apne andar jod leta hai.

`i` ki shuruaat `0` kab hoti hai? Arrays mein, agle chapter. Wahan pehla index `0` hota hai. Is sum mein pehli sankhya `1` hai, isliye `i` bhi `1` se shuru hai. Loop ka start data ke start se match karo.

#### 3.2 while

`while` sirf condition rakhta hai. Jab tak condition true hai, body chalti hai. Step aap body mein khud likhte ho. Yahan `n` teen se shuru hota hai. Jab tak `n > 0`, `count` ek badhta hai aur `n` ek ghatata hai.

Trace: `n = 3`, count `1`, `n` ab `2`. Phir count `2`, `n` ab `1`. Phir count `3`, `n` ab `0`. `0 > 0` false hai, loop rukta hai. Print `3` hai. Teen chakkar, kyunki teen se zero tak teen kadam hain.

```java LoopSum.java run
public class LoopSum {
    public static void main(String[] args) {
        // for adds 1 through 5; while counts down from 3
        int sum = 0;
        for (int i = 1; i <= 5; i++) {
            sum += i;
        }
        System.out.println(sum);
        int n = 3;
        int count = 0;
        while (n > 0) {
            count++;
            n--;
        }
        System.out.println(count);
    }
}
```

**Expected output**

```output
15
3
```

Pehli line `for` ki hai. Doosri line `while` ki hai. `sum` aur `count` alag boxes hain. Loop khatam hone ke baad bhi woh boxes zinda hain, kyunki dono `main` mein declare hue hain, loop ke header mein nahi.

## Dry run

Bill 360 print karta hai. Us file ki arithmetic chalo aur 360 ko expression se milao, tip ya tax samet jo code jodta hai. Gate not allowed print karta hai jab condition fail hoti hai, isliye else branch chali. LoopSum 15 print karta hai, loop ka total. Loop ki values paper pe jodo aur ruk jao jab condition false ho jaaye.

## Common mistakes

- == ki jagah = likhna. Ek equals assign karta hai. Do equals compare karte hain.
- 7 / 2 likh kar do int se 3.5 expect karna.
- Aisi loop bound jo kabhi na badle, isliye loop kabhi na ruke.
- Classic switch mein break bhoolna, jis se agla case bhi chalta hai.

## Summary

- **1. Arithmetic operators.** Number pe kaam karne wale operator yahin se shuru hote hain.
- **2. Decisions.** Decision program ko alag line pe le jaata hai.
- **3. Loops.** Loop wahi kaam dohrata hai jab tak condition true hai.
- `int` ko `int` se divide karoge to fraction result mein nahi aata. `5 / 2` ka result `2` hota hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `5 / 2` ka result `2` kyun hota hai? Round hoke `3` kyun nahi banta?

:::answer
**Jawab:** `5 / 2` ka result `2` hai, kyunki dono numbers `int` hain. Bacha hua `1` result mein nahi jaata, aur Java use round karke `3` nahi banati. 1. `5 / 2` poochta hai: `2` paanch ke andar kitni poori baar aata hai.

```java OpsHalfAnswer.java run
public class OpsHalfAnswer {
    public static void main(String[] args) {
        // both operands are int, so the leftover 1 is dropped
        System.out.println(5 / 2);
        System.out.println(5.0 / 2);
    }
}
```

**Expected output**

```output
2
2.5
```
:::

2. `365 / 10` ko discount maan lo. Kitne rupaye truncate ho jaate hain, aur kyun?

:::answer
**Jawab:** `365 / 10` discount `36` rupaye rakhta hai. `36.5` ka aadha rupaya cut jaata hai, kyunki `int` division fraction nahi rakhti. 1. Dus percent ka matlab bill ko `10` se divide karna. `365 / 10` socho: `10 * 36 = 360`. 2.

```java OpsBillAnswer.java run
public class OpsBillAnswer {
    public static void main(String[] args) {
        // 10 percent of 365 is 36.5, and int division keeps only 36
        int bill = 365;
        System.out.println(bill / 10);
        System.out.println(bill % 10);
    }
}
```

**Expected output**

```output
36
5
```
:::

3. `17 % 5` kya dega? Even number pakadne mein `%` kaise kaam aata hai?

:::answer
**Jawab:** `17 % 5` ka result `2` hai. `%` remainder deta hai, aur even number woh hai jiska `% 2` result `0` ho. 1. Pehle poora divide dekho. `5 * 3 = 15`, aur `17 - 15 = 2`. Remainder woh `2` hai. 2.

```java OpsModAnswer.java run
public class OpsModAnswer {
    public static void main(String[] args) {
        // 5*3 is 15, and 17-15 leaves 2; a remainder of 0 means even
        System.out.println(17 % 5);
        System.out.println(8 % 2);
        System.out.println(7 % 2);
    }
}
```

**Expected output**

```output
2
0
1
```
:::

## Interview Q&A

:::qa
Integer division mein 5/2 result 2 kyun hota hai?
---
Dono taraf `int` hai, isliye `/` operator `int` hi deta hai. `int` ke andar `2.5` sama hi nahi sakta. 2, paanch mein do baar poora aata hai, aur ek bachta hai. Woh bacha hua hissa result mein nahi jaata. Java use `3` bhi nahi banati. Yeh round nahi hai. Yeh truncate hai, zero ki taraf.
:::

:::qa
% operator kya kaam karta hai?
---
`%` remainder deta hai, woh hissa jo divide ke baad bachta hai. `17 % 5` isliye `2` hai kyunki `5 * 3 = 15` aur `17 - 15 = 2`. Yeh second result hai. `/` poora hissa deta hai, `%` bacha hua hissa deta hai. Dono saath mein poori baat batate hain. Even check isi pe hai.
:::

:::qa
&& aur || mein short-circuit ka matlab kya hai?
---
`&&` tab aage badhta hai jab left side true ho. Left false ho to right side chalti hi nahi, kyunki result waise bhi false hai. `||` tab aage badhta hai jab left side false ho. Left true ho to result true hai, right side ki zaroorat nahi. Isi ko short-circuit kehte hain. Yeh sirf speed nahi hai.
:::

:::qa
if aur switch expression mein farak kya hai?
---
`if` koi bhi `boolean` condition le sakta hai: range, `&&`, `||`, method ka result. Do branches hoti hain, ya usse zyada `else if` se. `switch` ek value ke exact cases pe jaata hai. Arrow wala switch expression khud ek value return karta hai, jaise din ka naam.
:::

:::qa
for loop aur while loop kaun sa kab choose karte hain?
---
`for` tab seedha padhta hai jab start, stop, aur step teeno pata hon. Index `1` se `5` tak hai, to `for` us range ko header mein dikha deta hai. `while` tab seedha hai jab rukne ki wajah ek condition ho aur step body mein ho, jaise `n` ko zero tak ghatana. Dono condition pehle check karte hain.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Operators](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html)
2. [Control flow](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html)
3. [The switch statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html)
4. [The for statement](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/for.html)
5. [Language basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
6. [Equality](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html)
