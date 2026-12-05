---
title: Operators & Control Flow
slug: operators-control-flow
section: java-core
description: Arithmetic, integer division, if, switch, aur loops.
tags: [operators, if, switch, loops]
---

## Introduction

Pichhle chapter mein aapne variable banaya aur usme value rakhi. Ab program ko us value pe kaam karna hai. Operator woh sign hai jo kaam karta hai: jodna, ghatana, compare karna. Control flow woh raasta hai jispe program chalta hai. Seedhi line hamesha kaafi nahi hoti. Kabhi aage badhna hai, kabhi rukna hai, kabhi wahi kaam dohrana hai.

Is chapter mein teen sawal hain. Arithmetic operator number ko kaise badalta hai, aur integer division fraction ko kahan chhod deti hai? `if` aur `switch` program ko branch kaise karte hain? `for` aur `while` loop ek kaam ko baar baar kaise chalate hain, bina copy-paste ke?

Main examples chhote bill, gate, aur counting pe rakhunga. Har program ek poori file hai. Usme `main` method hai, taaki aap `javac` karke chala sako. Output neeche likha hai. Pehle numbers khud trace karo, phir match karo.

Backend code mein yahi lines roz aati hain. Discount ka hisaab, age check, aur retry count, teeno isi chapter ke ideas hain. Yahan `5 / 2` ko `2.5` samajh liya to baad mein paisa galat niklega. Isliye operator ko chhota topic mat samajhna.

## 1. Arithmetic operators

:::company
name: Swiggy
hi: Ek system jaise Swiggy ka bill price aur quantity se total nikal sakta hai, phir discount kaat sakta hai. Yeh Swiggy ka private number nahi hai.
en: A system like Swiggy's could multiply price and quantity into a total, then cut a discount. This is not a private fact about Swiggy.
:::

:::steps
title: Bill phir discount
subtitle: Jaise Swiggy ek order ka bill kaate
nodes: Price x qty | Total | Payable
captions: 120 x 3 | divide by 10 | minus off
pill: ok | 324 payable
step: 1. Total banta hai | Teen items ka multiply 360 deta hai | focus: 1
step: 2. Discount girta hai | Integer divide fraction ko chhod deta hai | focus: 1
step: 3. Price x qty | Yeh node Price x qty hai. Picture mein iska kaam 120 x 3 hai. | focus: 0
step: 4. Payable | Yeh node Payable hai. Picture mein iska kaam minus off hai. | focus: 2
:::

Number pe kaam karne wale operator yahin se shuru hote hain. `int` pe inka result bhi `int` hi rehta hai, jab tak aap khud `double` na banao.

### 1.1 Plus minus multiply

:::steps
title: Plus minus multiply
subtitle: Jaise Plus minus multiply ko chhote example se trace karo
nodes: + | - | * | String
captions: shuru | check | result | edge
pill: ok | trace
step: 1. + | Dono taraf number hona chahiye, ya phir ek taraf ho to jodne ki jagah text jod deta hai. | focus: 0
step: 2. - | Woh string wala agle chapter ka topic hai. | focus: 1
step: 3. * | Abhi dono taraf rakho, taaki operator maths kare. | focus: 2
step: 4. String | ab bhi assign hai, maths wala barabar nahi. | focus: 3
:::

`+` jodta hai. `-` ghataata hai. `*` guna karta hai. Dono taraf number hona chahiye, ya phir ek taraf `String` ho to `+` jodne ki jagah text jod deta hai. Woh string wala `+` agle chapter ka topic hai. Abhi dono taraf `int` rakho, taaki operator maths kare.

`=` ab bhi assign hai, maths wala barabar nahi. `total = price * qty` ka matlab hai: pehle multiply karo, phir woh result `total` mein daal do. `price` aur `qty` apni jagah rehte hain. Naya variable naya box hai.

`*` aur `/` pehle chalte hain, `+` aur `-` baad mein. `2 + 3 * 4` ka result `14` hota hai, `20` nahi, kyunki multiply pehle hota hai. Jab order clear rakhna ho, parentheses lagao. `(2 + 3) * 4` ka result `20` hai. Bill ke hisaab mein parentheses ki aadat mehngi galti se bachati hai.

Chhote operators bhi hain jo baad ke loop mein dikhenge. `sum += i` ka matlab `sum = sum + i` hai. `i++` ka matlab `i = i + 1` hai. `n--` ka matlab `n = n - 1` hai. Yeh naye ideas nahi hain. Yeh wahi jod aur ghatana hain, chhote likhe hue.

### 1.2 Integer division

`/` bhi divide karta hai, lekin `int / int` integer division hai. Dono taraf `int` ho to result bhi `int` hota hai. `int` fraction store nahi karta. Isliye decimal hissa result mein aata hi nahi.

`5 / 2` ko dheere dekho. 2, paanch ke andar do poori baar aata hai, kyunki `2 * 2 = 4`. Ek bacha rehta hai. Woh ek `int` result ka hissa nahi ban sakta. Java use round karke `3` nahi banati. Woh hissa chhoot jaata hai. Result `2` hota hai. Isi ko truncation kehte hain, zero ki taraf. Positive number pe yeh "neeche ka poora number" jaisa dikhta hai. Negative pe bhi zero ki taraf jaata hai: `-5 / 2` ka result `-2` hota hai, `-3` nahi. Is chapter ke bills positive hain. Rule yahi yaad rakho: fraction gir jaata hai, round nahi hota.

Agar `2.5` chahiye, to kam se kam ek taraf `double` hona chahiye.

```text
double exact = 5.0 / 2;
```

`5.0` ek `double` literal hai. Division `double` ho jaati hai. Result `2.5` hota hai. `(double) 5 / 2` bhi yahi karta hai, kyunki pehle 5 `double` ban jaata hai, phir divide hota hai. `(double) (5 / 2)` galat jagah pe cast hai: pehle `5 / 2` ho chuka hota hai, result `2` ban chuka hota hai, uske baad cast sirf `2.0` dikhata hai. Cast ki jagah se matlab badal jaata hai.

`%` remainder operator hai. Yeh woh hissa deta hai jo divide ke baad bachta hai. `17 % 5` ka result `2` hai, kyunki `5 * 3 = 15` aur `17 - 15 = 2`. Even check isi pe tikta hai. `n % 2` jab `0` ho to number even hai. Yeh program mein nahi hai, isliye snippet text hai.

```text
int leftover = 17 % 5;
int evenCheck = 8 % 2;
```

Discount wale program mein teen item hain, har ek `120`. Total `360` hai. Dus percent ka matlab total ko `10` se divide karna. `360 / 10` exact `36` hai, isliye is bill pe truncation dikhti nahi. Rule phir bhi wahi hai. Agar total `365` hota, to `365 / 10` ka result `36` hota, `36.5` nahi. Ek rupaya integer division kha jaati. Paisa `int` mein rakhoge to yeh loss jaan ke accept karo, ya `double` choose karo. Chup chaap expect mat karo ki Java paise ka point bacha legi.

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

## 2. Decisions

:::company
name: Swiggy
hi: Ek system jaise Swiggy ka order age aur din ke hisaab se alag raasta chun sakta hai. Yeh Swiggy ka private rule nahi hai.
en: A system like Swiggy's could choose a different path from the customer's age and the day of the order. This is not a private fact about Swiggy.
:::

:::steps
title: Order ka raasta
subtitle: Jaise Swiggy age aur din se raasta chune
nodes: Age check | Day cases | Message
captions: if else | switch | print
pill: ok | path chosen
step: 1. if else | 17 saal pe not allowed wala block chalta hai | focus: 0
step: 2. switch | Day 3 Wednesday naam pe jaata hai | focus: 1
step: 3. Message | Yeh node Message hai. Picture mein iska kaam print hai. | focus: 2
:::

Arithmetic naya number banata hai. Decision program ko alag line pe le jaata hai. Condition ek `boolean` honi chahiye: `true` ya `false`.

### 2.1 if else

:::steps
title: if else
subtitle: Jaise if else ko chhote example se trace karo
nodes: if | else | age | 17
captions: shuru | check | result | edge
pill: ok | trace
step: 1. if | condition check karta hai. | focus: 0
step: 2. else | Condition true ho to uska block chalta hai. | focus: 1
step: 3. age | False ho to block chalta hai, agar likha hai. | focus: 2
step: 4. 17 | Dono blocks ek saath nahi chalte. | focus: 3
:::

`if` condition check karta hai. Condition true ho to uska block chalta hai. False ho to `else` block chalta hai, agar `else` likha hai. Dono blocks ek saath nahi chalte. Gate wale program mein `age` `17` hai. `17 >= 18` false hai, isliye `else` chalta hai aur `not allowed` print hota hai.

Comparison operators yeh hain: `==`, `!=`, `<`, `>`, `<=`, `>=`. `==` do values ko compare karta hai. `=` assign karta hai. `if (age = 18)` compile nahi hoga, kyunki assign ka result `int` hai aur `if` ko `boolean` chahiye. Yeh error acchi hai. Yeh aapko galat bill se bachati hai.

`&&` aur `||` do conditions ko jodte hain. `&&` tab true hai jab dono taraf true hon. `||` tab true hai jab kam se kam ek taraf true ho. Dono short-circuit hain. `&&` mein left side false ho to right side chalti hi nahi. `||` mein left side true ho to right side chalti hi nahi. Isliye `count != 0 && total / count > 10` safe hai: count zero ho to divide wali side chalti hi nahi.

```text
boolean weekend = day == 6 || day == 7;
boolean canEnter = age >= 18 && hasTicket;
boolean safe = count != 0 && total / count > 10;
```

`&` aur `|` alag operators hain. Number pe woh bitwise kaam karte hain. Condition mein `&&` aur `||` likho. Ek sign wala form yahan confuse karega.

`if` ke baad braces rakho, chahe andar ek hi line ho. Bina braces ke sirf agla statement `if` ke saath judta hai. Doosri line hamesha chalti hai. Woh bug padhte waqt chhota dikhta hai aur run pe bada.

### 2.2 switch expression

`if` accha hai jab condition range ho, jaise umar `18` se kam. Jab ek number ke alag-alag exact case hon, `switch` seedha un cases pe jaata hai. Java 14 ke baad switch expression ek value de sakta hai. Arrow `->` us case ka result batata hai. `break` nahi likhna. Arrow wale case agle case mein girte nahi.

`day` jab `3` hai, `case 3` choose hota hai. `name` mein `"Wednesday"` aata hai. `case 1` aur `case 2` us waqt chalte nahi. `int` ke bahut saare possible values hain, isliye expression ko `default` chahiye. `default` baaki har number ko `"other"` de deta hai. Bina `default` ke yeh switch compile nahi hota, kyunki compiler poochta hai: jo case likhe hi nahi, unka result kya hai?

Purane `switch` mein colon hota tha aur `break` bhoolne se agla case bhi chal jaata tha. Woh fall-through hai. Arrow wala form woh galti karne nahi deta. Purana code dekho to `break` dhundo. Naya code likho to arrow use karo, jaise neeche ki file mein hai.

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

## 3. Loops

:::company
name: Swiggy
hi: Ek system jaise Swiggy ka orders ki line pe loop chala kar sum ya bache hue orders ka count nikal sakta hai. Yeh Swiggy ka private design nahi hai.
en: A system like Swiggy's could loop over orders to add a sum or count how many are still left. This is not a private fact about Swiggy.
:::

:::steps
title: Orders par dohrao
subtitle: Jaise Swiggy orders par loop chalaaye
nodes: Order 1 | Later orders | Sum
captions: add | keep going | stop
pill: ok | sum ready
step: 1. for range | 1 se 5 tak har order sum mein judta hai | focus: 0
step: 2. while bache | Jab tak orders bache, count badhta hai | focus: 1
step: 3. Sum | Yeh node Sum hai. Picture mein iska kaam stop hai. | focus: 2
:::

Loop wahi kaam dohrata hai jab tak condition true hai. Copy-paste se pandrah line mat likho. Ek loop likho, condition ko boss banao.

### 3.1 for

:::steps
title: for
subtitle: Jaise for ko chhote example se trace karo
nodes: for | i | 1 | i <= 5
captions: shuru | check | result | edge
pill: ok | trace
step: 1. for | tab saaf hai jab aapko shuru, rukna, aur har chakkar ka step pata ho. | focus: 0
step: 2. i | Teen hisse hain, semicolon se alag. | focus: 1
step: 3. 1 | Pehla hissa ek baar chalta hai: ki shuruaat hai. | focus: 2
step: 4. i <= 5 | Doosra hissa har chakkar se pehle check hota hai: . | focus: 3
:::

`for` tab saaf hai jab aapko shuru, rukna, aur har chakkar ka step pata ho. Teen hisse hain, semicolon se alag.

```text
for (int i = 1; i <= 5; i++) {
    sum += i;
}
```

Pehla hissa ek baar chalta hai: `i` ki shuruaat `1` hai. Doosra hissa har chakkar se pehle check hota hai: `i <= 5`. Teesra hissa body ke baad chalta hai: `i++`. Body mein `sum` us `i` ko apne andar jod leta hai.

Trace yeh hai. `i = 1`, sum `1`. `i = 2`, sum `3`. `i = 3`, sum `6`. `i = 4`, sum `10`. `i = 5`, sum `15`. Phir `i` `6` hota hai, `6 <= 5` false hai, loop rukta hai. Print `15` hai. `i` loop ke bahar dikhta nahi, kyunki woh `for` ke andar declare hua hai. Uski zindagi loop tak hai.

`i <= 5` aur `i < 5` mein ek chakkar ka farak hai. `1` se shuru karke `i < 5` sirf chaar baar chalta hai. Off-by-one yahin se aata hai. Condition ko awaaz se padho: "jab tak i paanch se chhota ya barabar hai".

`i` ki shuruaat `0` kab hoti hai? Arrays mein, agle chapter. Wahan pehla index `0` hota hai. Is sum mein pehli sankhya `1` hai, isliye `i` bhi `1` se shuru hai. Loop ka start data ke start se match karo.

### 3.2 while

:::steps
title: while
subtitle: Jaise while ko chhote example se trace karo
nodes: while | n | n > 0 | count
captions: shuru | check | result | edge
pill: ok | trace
step: 1. while | sirf condition rakhta hai. | focus: 0
step: 2. n | Jab tak condition true hai, body chalti hai. | focus: 1
step: 3. n > 0 | Step aap body mein khud likhte ho. | focus: 2
step: 4. count | Yahan teen se shuru hota hai. | focus: 3
:::

`while` sirf condition rakhta hai. Jab tak condition true hai, body chalti hai. Step aap body mein khud likhte ho. Yahan `n` teen se shuru hota hai. Jab tak `n > 0`, `count` ek badhta hai aur `n` ek ghatata hai.

Trace: `n = 3`, count `1`, `n` ab `2`. Phir count `2`, `n` ab `1`. Phir count `3`, `n` ab `0`. `0 > 0` false hai, loop rukta hai. Print `3` hai. Teen chakkar, kyunki teen se zero tak teen kadam hain.

Agar body mein `n--` bhool jao, to `n` hamesha `3` rehta hai aur `3 > 0` hamesha true rehta hai. Loop kabhi nahi rukta. Program atka dikhta hai. Har `while` mein yeh sawal poocho: kaun si line condition ko false ki taraf le jaati hai?

`while` shuru hone se pehle bhi check karta hai. `n` agar pehle se `0` ho, to body ek baar bhi nahi chalti aur count `0` rehta hai. `for` bhi apni condition pehle check karta hai. Dono "zero baar" chal sakte hain. `do-while` body ko pehle chalaata hai. Woh is chapter ke programs mein nahi hai. Naam pehchaan lo, taaki baad mein dekh ke ghabrao nahi.

`for` aur `while` dono same kaam kar sakte hain. `for` tab padhne mein seedha hai jab index ka range pata ho. `while` tab seedha hai jab rukne ka reason ek condition ho, jaise count down, ya "jab tak item bacha hai". Naam us hisaab se choose karo.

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

## Summary

- **1. Arithmetic operators.** Number pe kaam karne wale operator yahin se shuru hote hain.
- **2. Decisions.** Decision program ko alag line pe le jaata hai.
- **3. Loops.** Loop wahi kaam dohrata hai jab tak condition true hai.
- `int` ko `int` se divide karoge to fraction result mein nahi aata. `5 / 2` ka result `2` hota hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `5 / 2` ka result `2` kyun hota hai? Round hoke `3` kyun nahi banta?

:::answer
`5 / 2`, `2`, `3` se shuru karo. 2, paanch ke andar do poori baar aata hai, kyunki `2 * 2 = 4`. Woh ek `int` result ka hissa nahi ban sakta. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `365 / 10` ko discount maan lo. Kitne rupaye truncate ho jaate hain, aur kyun?

:::answer
`365 / 10` se shuru karo. Backend code mein yahi lines roz aati hain. Discount ka hisaab, age check, aur retry count, teeno isi chapter ke ideas hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `17 % 5` kya dega? Even number pakadne mein `%` kaise kaam aata hai?

:::answer
`17 % 5`, `%` se shuru karo. Arithmetic operator number ko kaise badalta hai, aur integer division fraction ko kahan chhod deti hai? `if` aur `switch` program ko branch kaise karte hain? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `age = 18` ko `if` ki condition mein kyun nahi rakh sakte? `==` wahan kya karta hai?

:::answer
`age = 18`, `if`, `==` se shuru karo. `while` shuru hone se pehle bhi check karta hai. `n` agar pehle se `0` ho, to body ek baar bhi nahi chalti aur count `0` rehta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `&&` short-circuit kab right side ko chhod deta hai? Ek misaal apne shabdon mein do.

:::answer
`&&` se shuru karo. `&&` aur `||` do conditions ko jodte hain. `&&` tab true hai jab dono taraf true hon. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `for` mein `i <= 5` aur `i < 5` ka chakkar count alag kyun hai jab `i` `1` se shuru ho?

:::answer
`for`, `i <= 5`, `i < 5`, `i` se shuru karo. `for` tab saaf hai jab aapko shuru, rukna, aur har chakkar ka step pata ho. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. `while (n > 0)` ke andar `n--` hata do to loop rukta kyun nahi?

:::answer
`while (n > 0)`, `n--` se shuru karo. Phir `i` `6` hota hai, `6 <= 5` false hai, loop rukta hai. `i` loop ke bahar dikhta nahi, kyunki woh `for` ke andar declare hua hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`Canteen.java` likho. `main` mein do `int` rakho: `plates = 4` aur `rate = 80`. Total `plates * rate` hoga. Paanch percent discount integer division se nikaalo. Paanch percent ka matlab total ko `20` se divide karna, kyunki `5/100` wahi `1/20` hai. Payable total minus discount hoga.

Phir ek `if` likho. Payable `300` se kam ho to `small` print karo. Warna `regular` print karo. Braces dono branches pe lagao.

Uske baad ek `while` se plates ko zero tak ginao. `count` shuru mein `0` rakho. Jab tak plates `0` se bade hain, count badhao aur plates ek se ghatao. Last mein count print karo.

In numbers pe output is shape ka hona chahiye. Apna program isi ko match kare:

```text
320
16
304
regular
4
```

Rules:

- File ka naam aur public class ka naam `Canteen` rakho.
- Discount ke liye `double` mat use karna. Integer division hi seekh rahe ho.
- `5 / 2` wala rule yahan bhi lagega. `320 / 20` exact hai, phir bhi operator ko pehchaan ke likho.
- Program khud rukna chahiye. `while` ki condition ko false banana mat bhoolna.

Bonus: `plates` ko `5` karke phir chalao aur naye total pe discount khud trace karo. Output badlega. Trace notebook mein likh ke compiler se milao.

## Q&A

:::qa
Integer division mein 5/2 result 2 kyun hota hai?
---
Dono taraf `int` hai, isliye `/` operator `int` hi deta hai. `int` ke andar `2.5` sama hi nahi sakta. 2, paanch mein do baar poora aata hai, aur ek bachta hai. Woh bacha hua hissa result mein nahi jaata. Java use `3` bhi nahi banati. Yeh round nahi hai. Yeh truncate hai, zero ki taraf.

`2.5` chahiye to ek taraf `double` do, jaise `5.0 / 2`. Cast ko divide se pehle lagana. Pehle divide ho gaya to `2` ban chuka hoga, aur baad ki cast sirf `2.0` dikhayegi. Paisa `int` mein ho to is loss ko jaan ke choose karo.
:::

:::qa
% operator kya kaam karta hai?
---
`%` remainder deta hai, woh hissa jo divide ke baad bachta hai. `17 % 5` isliye `2` hai kyunki `5 * 3 = 15` aur `17 - 15 = 2`. Yeh second result hai. `/` poora hissa deta hai, `%` bacha hua hissa deta hai. Dono saath mein poori baat batate hain.

Even check isi pe hai. `n % 2` jab `0` ho to `n` even hai. Jab `1` ho to odd hai. Loop mein har teesre item ke liye bhi `i % 3 == 0` kaam aata hai. Positive numbers pe yeh seedha hai. Negative remainder ka sign Java mein dividend ke saath chalta hai. Shuru mein positive numbers pe practice karo.
:::

:::qa
&& aur || mein short-circuit ka matlab kya hai?
---
`&&` tab aage badhta hai jab left side true ho. Left false ho to right side chalti hi nahi, kyunki result waise bhi false hai. `||` tab aage badhta hai jab left side false ho. Left true ho to result true hai, right side ki zaroorat nahi. Isi ko short-circuit kehte hain.

Yeh sirf speed nahi hai. Yeh safety hai. `count != 0 && total / count > 10` mein count zero ho to divide hota hi nahi. Condition ka order isliye matter karta hai. Pehle woh check likho jo danger ko roke, phir woh hisaab jo danger maangta hai.
:::

:::qa
if aur switch expression mein farak kya hai?
---
`if` koi bhi `boolean` condition le sakta hai: range, `&&`, `||`, method ka result. Do branches hoti hain, ya usse zyada `else if` se. `switch` ek value ke exact cases pe jaata hai. Arrow wala switch expression khud ek value return karta hai, jaise din ka naam.

`int` wale switch expression ko `default` chahiye, kyunki saare integers ko case nahi bana sakte. Arrow form agle case mein girta nahi, isliye `break` nahi likhte. Purane colon wale switch mein `break` bhoolna fall-through hai. Naya code likho to arrow rakho.
:::

:::qa
for loop aur while loop kaun sa kab choose karte hain?
---
`for` tab seedha padhta hai jab start, stop, aur step teeno pata hon. Index `1` se `5` tak hai, to `for` us range ko header mein dikha deta hai. `while` tab seedha hai jab rukne ki wajah ek condition ho aur step body mein ho, jaise `n` ko zero tak ghatana.

Dono condition pehle check karte hain. Condition shuru se false ho to body ek baar bhi nahi chalti. `while` mein update bhool gaye to condition hamesha true reh sakti hai. Header likhne se pehle yeh poocho: kaun si line is loop ko khatam karegi?
:::

:::qa
= aur == mein farak kya hai?
---
`=` assign operator hai. Woh right side ki value left side ke variable mein daalta hai. `==` comparison operator hai. Woh do values ko dekh ke `true` ya `false` deta hai. `if` ko wahi `boolean` chahiye, isliye condition mein `==` aata hai.

`if (age = 18)` isliye compile nahi hota kyunki assign ka result number hai. Compiler aapko rokta hai. `String` pe `==` alag sawal poochta hai, reference wala. Woh agle chapters mein hai. `int` pe `==` seedha number compare karta hai, aur yahi aap abhi use karoge.
:::
