---
title: Recursion
slug: recursion
section: dsa
description: Base case, the call stack, factorial, aur digit sum.
tags: [recursion, base-case, stack]
---

## Introduction

Recursion ka matlab hai ek method khud ko call kare. Aap methods bana chuke ho. Aapne ek method se doosri method ko bulaya hoga. Yahan bulane wali aur bulayi gayi method ka naam same hai. Farq sirf itna hai ki har call thoda chhota sawal leke jaati hai.

Is chapter mein teen sawal hain. Base case ke bina yeh call rukti kyun nahi? Call stack har wait ko kaise yaad rakhti hai? Digit sum aakhri digit aur bache hue number ko alag kyun karta hai, aur chhote call pe bharosa kyun karte hain?

Do programs hain. `fact(5)` hai `120`. `fact(1)` hai `1`. `123` ke digits ka sum `6` hai. `9` ka sum `9` hai. Yeh numbers chhote hain, taaki aap har call ko paper pe likh sako. Bada input abhi mat lena. Stack ki gehraai bhi ek limit hai. Woh baat beech mein aayegi.

Loop se bhi factorial aur digit sum ho sakte hain. Yeh chapter loop ko haraane nahi aaya. Yeh aaya hai taaki aap "chhota sawal, phir jodna" seekh lo. Baad ke trees isi habit pe chalenge. Number pe practice sasti hai. Tree pe wahi galti mehengi padti hai.

## 1. Base case

:::company
name: Amazon
hi: Ek system jaise Amazon ek box ke andar chhota box rakh sakta hai aur sabse chhote box pe ruk jaata hai. Yeh Amazon ka warehouse code nahi hai.
en: A system like Amazon could pack a smaller box inside a box and stop when it reaches the smallest box. This is not Amazon's warehouse code.
:::

:::steps
title: Boxes inside boxes
subtitle: Jaise Amazon box ke andar chhota box rakhe aur base pe ruke
nodes: Box 5 | Box 2 | Box 1
captions: 5 times rest | smaller | stop
pill: ok | base case
step: 1. Bada box | Apna number times andar ka jawab | focus: 0
step: 2. Chhota karo | Har call ek box chhota | focus: 1
step: 3. Sabse chhota | 1 return, aur andar call nahi | focus: 2
:::

Base case woh line hai jo dubara call nahi karti. Woh ek seedha jawab deti hai. Bina is line ke recursion ek hi sawal ko hamesha ke liye poochti rehti hai.

### 1.1 The stop

:::steps
title: The stop
subtitle: Jaise The stop ko chhote example se trace karo
nodes: fact | if (n <= 1) return 1 | n | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. fact | Jaise aap ek chhote cousin se kehte ho, "yeh thoda chhota hisaab laga ke de." Woh apne aur chhote cousin se wahi kehta hai. | focus: 0
step: 2. if (n <= 1) return 1 | Kisi ek ko kehna padega, "ab aur chhota kuch nahi, yeh raha jawab." Woh cousin base case hai. | focus: 1
step: 3. n | ek ya usse chhota ho to method lautaata hai. | focus: 2
step: 4. 1 | Rukna hi is line ka kaam hai. | focus: 3
:::

Jaise aap ek chhote cousin se kehte ho, "yeh thoda chhota hisaab laga ke de." Woh apne aur chhote cousin se wahi kehta hai. Kisi ek ko kehna padega, "ab aur chhota kuch nahi, yeh raha jawab." Woh cousin base case hai. Woh rukta hai.

`fact` mein woh line `if (n <= 1) return 1` hai. `n` ek ya usse chhota ho to method `1` lautaata hai. Woh `fact(n - 1)` nahi bulata. Rukna hi is line ka kaam hai. `return 1` isliye, kyunki aage multiply hoga. Agar yahan `0` lautoge, to poora product `0` ban jayega. `5 * 4 * 3 * 2 * 0` barah nahi hota. Yeh `0` hota hai. `1` se multiply number ko nahi badalta. Isliye chhoti factorials `1` hain. `1!` bhi `1` hai. `0!` ko bhi maths `1` maanti hai. Yeh code `n <= 1` se dono ko `1` de deta hai.

Base case pehle likho, recursive call baad mein. Aadat yeh rakho. Warna aankh call pe atak jaati hai aur rukna bhool jaati hai. Compiler yeh bhool nahi pakadta. Program chalta hai, phir stack khatam hone pe girta hai. `StackOverflowError` aati hai. Yeh `Exception` wala chapter baad mein hai. Abhi itna jaan lo: infinite recursion crash hai, galat number nahi.

`n` ko har call pe chhota karna bhi rukne ka hissa hai. Base case ek darwaza hai. `n - 1` woh raasta hai jo darwaze tak le jaata hai. Darwaza ho aur raasta na ho, to aap us tak pahunchte hi nahi. `fact(n)` jo `fact(n)` ko hi bulaye, base case ke hote hue bhi nahi rukega. Input same hai. Condition kabhi sach nahi hoti agar shuru ka `n` bada ho.

### 1.2 Factorial

`fact(5)` ka matlab `5 * fact(4)` hai. `fact(4)` ka matlab `4 * fact(3)` hai. Aise hi `fact(2)` ka matlab `2 * fact(1)` hai. `fact(1)` base hai. Woh `1` de deta hai. Ab wapas chadhte hain. `2 * 1 = 2`. `3 * 2 = 6`. `4 * 6 = 24`. `5 * 24 = 120`. Yahi pehli line hai.

```text
fact(5) = 5 * fact(4)
fact(4) = 4 * fact(3)
fact(3) = 3 * fact(2)
fact(2) = 2 * fact(1)
fact(1) = 1
```

`fact(1)` seedha `1` hai. Doosri line yahi hai. Woh `fact(0)` ko nahi bulata, kyunki `n <= 1` pehle hi pakad leta hai. `fact(0)` bhi isi code mein `1` hota, lekin yeh `main` use bulati nahi. Dono calls jaan bujh ke chhoti hain.

Kyun multiply `n` se hota hai, `n - 1` se nahi? Is frame ka kaam apna `n` lagana hai. Chhota factorial cousin de chuka hai. `5` logon ki line mein aakhri aadmi `5` jagah pe baith sakta hai, bachi hui line `fact(4)` hai. Yeh kahani yaad rakhne ke liye hai. Code mein kahani ek line hai: `return n * fact(n - 1)`.

Negative `n` is method ka wada nahi hai. `n <= 1` use bhi `1` de dega. `-3` factorial nahi hai. Interview mein bolo: "main non-negative maan raha hoon." Warna base case infinite minus mein chali jaati hai agar aap sirf `n == 0` pe ruko aur caller negative bheje. `<=` yahan ek suraksha hai chhote positive ke liye. Negative ko sach mein rokna ho to alag check chahiye. Is file mein woh nahi hai.

```java FactorialDemo.java run
public class FactorialDemo {
    static int fact(int n) {
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(fact(5));
        System.out.println(fact(1));
    }
}
```

**Expected output**

```output
120
1
```

`fact(5)` hai `120`. `fact(1)` hai `1`, kyunki base case wahi return karta hai. Beech ke `24` aur `6` print nahi hote. Woh stack ke andar ke answers hain. Aap unhe paper pe likh chuke ho.

## 2. The call stack

:::company
name: Amazon
hi: Ek system jaise Amazon har khula box stack pe yaad rakhe jab tak andar wala box apna jawab na de de. Yeh Amazon ka call stack nahi hai.
en: A system like Amazon could remember every open box on a stack until the inner box returns an answer. This is not Amazon's call stack.
:::

:::steps
title: Open boxes wait
subtitle: Jaise Amazon har khula box stack pe wait kare
nodes: Frame 5 | Frame 3 | Frame 1
captions: waits | waits | returns 1
pill: warn | depth n
step: 1. Bahar ruka | Frame 5 tab tak wait jab tak 4 na aaye | focus: 0
step: 2. Beech | Har frame apna n alag yaad rakhta hai | focus: 1
step: 3. Wapas | Neeche se upar multiply hota hai | focus: 2
:::

Har call ek frame hai. Frame apna `n` yaad rakhta hai, aur yeh bhi yaad rakhta hai ki jawab aane ke baad kya karna hai. Frames ka dher stack hai.

### 2.1 Each call waits

:::steps
title: Each call waits
subtitle: Jaise Each call waits ko chhote example se trace karo
nodes: fact(5) | fact(4) | fact(1) | 1
captions: shuru | check | result | edge
pill: ok | trace
step: 1. fact(5) | multiply nahi kar sakta jab tak wapas na aaye. | focus: 0
step: 2. fact(4) | Yeh wait khatam nahi hoti jab tak seedha na de. | focus: 1
step: 3. fact(1) | Us pal paanch frames zinda hain. | focus: 2
step: 4. 1 | Sabse upar wala, jo sabse pehle bana tha, abhi bhi yaad rakhe hue hai. | focus: 3
:::

`fact(5)` multiply nahi kar sakta jab tak `fact(4)` wapas na aaye. Woh wait karta hai. `fact(4)` bhi wait karta hai. Yeh wait khatam nahi hoti jab tak `fact(1)` seedha `1` na de. Us pal paanch frames zinda hain. Sabse upar wala, jo sabse pehle bana tha, abhi bhi `5` yaad rakhe hue hai. Neeche wala base hai.

Wapas aate waqt neeche wala frame khatam hota hai. Uska number upar wale ko milta hai. Upar wala multiply karke khud khatam hota hai. Dher chhota hota jaata hai. Ant mein `main` ko `120` milta hai. `main` bhi ek frame tha. Woh `fact` ke frames ke neeche wait kar raha tha.

Yeh memory hai. Har frame ka kharcha hai. `fact(5)` pe yeh chhota hai. `fact(10000)` pe `int` beech mein overflow karega, kyunki product bahut bada ho jayega. Stack bhi itni lambi wait pe gir sakti hai. Yeh do seemayein alag hain. Recursion ki gehraai input jitni ho, to bade input pe yeh darr asli hai. Factorial ki gehraai `n` hai, kyunki har call `n` ko sirf ek se ghatati hai.

Loop mein yeh dher nahi banta. Ek hi frame `n` ko ghatata rehta hai. Time dono ka `O(n)` ho sakta hai. Space recursion mein `O(n)` frames hai, loop mein `O(1)` hai. Yeh pichhli complexity ki bhasha hai. Yahan usse yeh dekhna hai ki wait muft nahi hai. Stack woh bill hai.

### 2.2 A smaller problem

Recursive call ko aap tabhi likh sakte ho jab aap chhote sawal pe bharosa karo. `fact(5)` ke frame ko `fact(4)` ka poora table nahi likhna. Use sirf itna pata hai: jo bhi number wapas aayega, use `5` se guna karna hai. Agar chhota jawab sahi hai, to yeh jawab bhi sahi hai. Base case chhote se chhote sawal ko sahi banata hai. Uske upar har layer ek sahi layer aur jodti hai.

Yeh bharosa tab toot jaata hai jab chhota sawal sach mein chhota na ho. `n - 1` chhota hai. `n` wapas `n` ko de dena chhota nahi hai. `n - 2` bhi chhota hai, lekin phir aap ek value kood dete ho. Factorial mein kood galat hai, kyunki beech ka multiply gayab ho jayega. Shrink utna hi rakho jitna rule maange. Yahan rule ek kam hai.

Do recursive calls bhi ho sakti hain. Sorting ke merge mein aisa hoga: aadha left, aadha right. Wahan bhi har call range ko chhota karti hai, aur base ek element pe rukta hai. Aaj ek call kaafi hai. Habit wahi hai. Chhota banao. Bharosa karo. Wapas aake jodo.

```text
fact(1) returns 1
fact(2) waits, then 2 * 1
fact(3) waits, then 3 * 2
fact(4) waits, then 4 * 6
fact(5) waits, then 5 * 24
```

Upar se neeche call jaati hai. Neeche se upar number aata hai. In dono dishaon ko ek mat samajhna. Paper pe pehle neeche tak likho. Phir upar ki taraf multiply karo. Jo log seedha `120` likh dete hain, woh stack nahi dekh rahe. Chhote `n` pe poora dher likhna hi practice hai.

## 3. Digit sum

:::company
name: Amazon
hi: Ek system jaise Amazon parcel id ka aakhri digit alag kare aur bachi hui chhoti id andar ke folder ko de. Yeh Amazon ka tracking code nahi hai.
en: A system like Amazon could peel the last digit of a parcel id and hand the smaller id to an inner folder. This is not Amazon's tracking code.
:::

:::steps
title: Peel one digit
subtitle: Jaise Amazon parcel id ka aakhri digit alag kare
nodes: 123 | 12 | 0
captions: plus 3 | plus 2 | base 0
pill: ok | digit sum
step: 1. Aakhri digit | 123 ka 3, bacha hua 12 | focus: 0
step: 2. Andar ka folder | Chhoti id ka sum laata hai | focus: 1
step: 3. Khali id | 0 ka sum 0, aur call nahi | focus: 2
:::

Digit sum wahi shape hai, alag jod. Multiply ki jagah aakhri digit plus bacha hua number. Base ab `0` hai, kyunki jod mein khali ka jawab `0` hota hai.

### 3.1 Last digit

:::steps
title: Last digit
subtitle: Jaise Last digit ko chhote example se trace karo
nodes: n % 10 | 123 % 10 | 3 | 9 % 10
captions: shuru | check | result | edge
pill: ok | trace
step: 1. n % 10 | Decimal number mein aakhri digit hai. | focus: 0
step: 2. 123 % 10 | Bacha hua number hai, integer division. | focus: 1
step: 3. 3 | Point ka hissa Java kaat deti hai. | focus: 2
step: 4. 9 % 10 | alag se save ho chuka hai. | focus: 3
:::

Decimal number mein aakhri digit `n % 10` hai. `123 % 10` hai `3`. `9 % 10` hai `9`. Bacha hua number `n / 10` hai, integer division. `123 / 10` hai `12`. Point ka hissa Java kaat deti hai. Yahan wahi chahiye. `3` alag se save ho chuka hai. `12` mein woh nahi rehna chahiye.

`9 / 10` hai `0`. Ek digit ke baad kuch nahi bachta. Yeh zero base tak pahunchaata hai. `sum(9)` phir bhi ek recursive call karta hai. Woh call `sum(0)` hai. Kuch log `n < 10` pe seedha `n` return kar dete hain. Woh bhi sahi sum deta hai. Is file ka rule alag hai, aur ek hai: jab tak number zero na ho, aakhri digit uthao aur baaki ko call do. Single digit ke liye doosra rule nahi hai.

`sum(0)` hai `0`. Aur digits nahi hain. Unka sum zero hai. `return 0` multiply wale `1` se alag hai. Jod ka khali element `0` hota hai. Guna ka khali element `1` hota hai. Base case operation ke hisaab se badalta hai. Use copy karke mat chipka dena.

### 3.2 Trust the rest

:::steps
title: Trust the rest
subtitle: Jaise Trust the rest ko chhote example se trace karo
nodes: sum(123) | 3 | 1 | 2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. sum(123) | apne frame mein sirf dekhta hai. | focus: 0
step: 2. 3 | aur ko woh pe chhod deta hai. | focus: 1
step: 3. 1 | Use yakeen hai ki unka sum le aayega. | focus: 2
step: 4. 2 | sirf dekhta hai aur pe bharosa karta hai. | focus: 3
:::

`sum(123)` apne frame mein sirf `3` dekhta hai. `1` aur `2` ko woh `sum(12)` pe chhod deta hai. Use yakeen hai ki `sum(12)` unka sum le aayega. `sum(12)` sirf `2` dekhta hai aur `sum(1)` pe bharosa karta hai. `sum(1)` sirf `1` dekhta hai aur `sum(0)` se `0` leta hai. Wapas: `1 + 0 = 1`, phir `2 + 1 = 3`, phir `3 + 3 = 6`. Program ki pehli line `6` hai.

`sum(9)` hai `9 + sum(0)`. `sum(0)` hai `0`. Total `9`. Doosri line yahi hai. Ek digit apna hi sum hai. Extra call ne `0` joda. Number nahi badla. Yeh bekaar nahi hai. Yeh ek rule ko do rules banne se rokta hai.

```text
sum(123) = 3 + sum(12)
sum(12)  = 2 + sum(1)
sum(1)   = 1 + sum(0)
sum(0)   = 0
```

Loop se bhi yahi nikalta hai. `while` mein `% 10` jodo aur `/ 10` karte jao jab tak number khatam na ho. Time dono ka digits jitna hai. Recursion stack pe utni hi frames rakhti hai jitne digits hain. `123` pe teen-char frames hain. Koi darr nahi. Lakh digits ka number yahan `int` mein aayega hi nahi. `int` ka size pehle khatam hoga. Is example mein stack ko dekhna hai, speed record nahi banana.

Negative number is method ka wada nahi hai. Java mein negative `% 10` negative digit de sakta hai. Sum ajeeb ho jayega. Caller se non-negative lo. `main` `123` aur `9` bhejti hai. Dono safe hain.

> Yaad rakho: base case ke bina recursion rukti nahi. Har call chhota sawal poochti hai aur stack pe wait karti hai. Digit sum mein aakhri digit `% 10` hai aur baaki `/ 10`.

```java DigitSum.java run
public class DigitSum {
    static int sum(int n) {
        if (n == 0) return 0;
        return (n % 10) + sum(n / 10);
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(sum(123));
        System.out.println(sum(9));
    }
}
```

**Expected output**

```output
6
9
```

`123` ke digits `1 + 2 + 3` hain. Sum `6` hai. `9` ka digit sum `9` hai, kyunki ek hi digit hai aur `sum(0)` zero jodta hai. Beech ke calls print nahi hote. Output sirf `main` ki do lines hain.

## Complexity

Factorial `n` se `1` tak ek call ghataata hai. Calls `n` hain, time `O(n)`. Har call stack pe ek frame chhodti hai jab tak base return na ho, space `O(n)`. Wahi kaam ek loop `O(n)` time aur `O(1)` space mein karta hai. Dono ka number same ho sakta hai. Bill ka farq stack hai.

Digit sum har call ek digit hataati hai. Digits `log10(n)` ke kareeb hote hain, isliye time aur stack `O(log n)` hain. Base case `n < 10` ek digit pe rukta hai. Base case hata do to stack `n` ke saath nahi, kabhi khatam hi nahi hoti. `n = 0` pe factorial ka base `1` hai, zero calls aur. Negative pe yeh code rukta nahi agar base sirf zero pe ho. Caller negative ko pehle rokhe.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Factorial recursion | `O(n)` | `O(n)` | Ek frame per call. Base `0` ya `1` pe `1` return. |
| Factorial loop | `O(n)` | `O(1)` | Wahi multiply, ek hi frame. Stack nahi badhti. |
| Digit sum | `O(log n)` | `O(log n)` | Har call `n / 10`. Digits hi lambai hain. |
| Missing base case | `unbounded` | `unbounded` | Chhota input nahi banta. Stack overflow tak jaati hai. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/). Seedhi recursion `O(2^n)` hai. Memo ya loop `O(n)` hai. `F(0)` aur `F(1)` base hain.
2. [Power of Three](https://leetcode.com/problems/power-of-three/). Divide by 3 jab tak `1` na bane. Negative aur `0` false hain.
3. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). Recursion bina memo `O(2^n)`. Do variables `O(n)` time `O(1)` space.
4. [Reverse Linked List recursion](https://leetcode.com/problems/reverse-linked-list/). Stack `O(n)`. Loop wala reverse `O(1)` extra space hai.
5. [Pow(x, n)](https://leetcode.com/problems/powx-n/). Aadha karke `O(log n)`. `n` negative ho to `1 / x` ka dhyan, aur `n` ka sabse chhota int overflow.
6. [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/). Calls Catalan shape ki hain. Base open aur close ka count hai.
7. [Subsets](https://leetcode.com/problems/subsets/). Har element take ya skip. Time `O(n * 2^n)` kyunki har subset likhna padta hai.
## Summary

- **1. Base case.** Base case woh line hai jo dubara call nahi karti.
- **2. The call stack.** Frame apna `n` yaad rakhta hai, aur yeh bhi yaad rakhta hai ki jawab aane ke baad kya karna hai.
- **3. Digit sum.** Multiply ki jagah aakhri digit plus bacha hua number.
- base case ke bina recursion rukti nahi. Har call chhota sawal poochti hai aur stack pe wait karti hai. Digit sum mein aakhri digit `% 10` hai aur baaki `/ 10`.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `fact` base case `0` return kare to `fact(5)` kya banega? Kyun?

:::answer
`fact`, `0`, `fact(5)` se shuru karo. `fact(1)` hai `1`, kyunki base case wahi return karta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `fact(4)` ke wait ke dauran stack pe kaun kaun se `n` zinda hain?

:::answer
`fact(4)`, `n` se shuru karo. `fact(5)` multiply nahi kar sakta jab tak `fact(4)` wapas na aaye. Yeh wait khatam nahi hoti jab tak `fact(1)` seedha `1` na de. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `fact(n)` agar `fact(n)` ko hi call kare to base case hone pe bhi rukta kyun nahi?

:::answer
`fact(n)`, `fact(n)` se shuru karo. `n` ko har call pe chhota karna bhi rukne ka hissa hai. `n - 1` woh raasta hai jo darwaze tak le jaata hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `123` pe `n % 10` aur `n / 10` kya dete hain? Agli call kaun si hai?

:::answer
`123`, `n % 10`, `n / 10` se shuru karo. Jo log seedha `120` likh dete hain, woh stack nahi dekh rahe. Chhote `n` pe poora dher likhna hi practice hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `sum(9)` seedha `9` kyun nahi return karta is code mein? Ant ka number phir `9` hi kyun rehta hai?

:::answer
`sum(9)`, `9`, `9` se shuru karo. `sum(9)` phir bhi ek recursive call karta hai. Kuch log `n < 10` pe seedha `n` return kar dete hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. Factorial recursion aur digit sum recursion mein base value `1` aur `0` alag kyun hai?

:::answer
`1`, `0` se shuru karo. Base case ke bina yeh call rukti kyun nahi? Call stack har wait ko kaise yaad rakhti hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`SmallRecursion.java` likho. Ek `static` method `fact` likho. `n <= 1` pe `1` return karo. Warna `n * fact(n - 1)`. `main` se `fact(4)` print karo. Woh `24` hona chahiye. `fact(0)` bhi print karo. Isi base pe woh `1` hona chahiye.

Phir ek `static` method `sum` likho. `n == 0` pe `0`. Warna `(n % 10) + sum(n / 10)`. `sum(405)` print karo. Digits `4 + 0 + 5` hain, line `9` honi chahiye. `sum(10)` print karo. `1 + 0` hai, line `1` honi chahiye.

Negative mat bhejna. Dono methods mein pehle base case likho, phir chhoti call. File ka naam aur public class same rakho. Poora dher paper pe likho, phir code. Yahan se method ki body copy karne ki jagah `405` ko khud chhilo.

```text
24
1
9
1
```

## Q&A

:::qa
Recursion aur loop mein farak kya hai jab dono same jawab de sakte hain?
---
Loop ek hi frame mein value badalta hai. Recursion har chhote sawal ke liye naya frame banati hai aur wait karti hai. Factorial aur digit sum dono loop se ho jaate hain. Jawab same ho sakta hai. Stack ka bill same nahi hota.

Hum recursion isliye seekh rahe hain kyunki baad ke trees aur subsets ek saaf loop mein nahi aate. Wahan "left chhota hai, right chhota hai" naturally do calls hain. Number pe woh habit sasti padti hai. Loop ko bhoolna nahi hai. Tool sawal ke shape se chuno.
:::

:::qa
StackOverflowError chhote factorial pe kyun nahi aati, aur kab aayegi?
---
`fact(5)` paanch frames banata hai. Java ki stack itni jagah aaram se deti hai. Output `120` tak pahunch jaata hai. Gehraai kam hai.

Har call sirf ek se ghatati hai to gehraai `n` hai. `n` bahut bada ho to frames ki limit toot sakti hai, number ke limit se pehle ya baad. Is chapter ke samples us limit ke paas nahi jaate. Production mein lambi chain ho to loop, ya aisi recursion jo input ko aadha karti hai, zyada surakshit hoti hai. Merge sort wahi aadha karega.
:::

:::qa
Base case return value operation pe depend kyun karti hai?
---
Jo number khali hisaab mein milta hai, wahi base hai. Multiply mein khali product `1` hota hai. Kuch bhi `1` se guna karo, wahi rehta hai. Jod mein khali sum `0` hota hai. Kuch bhi `0` mein jodo, wahi rehta hai. `fact` isliye `1` deta hai. `sum` isliye `0` deta hai.

Agar aap digit sum ko `1` se shuru kar doge, to har number ka sum ek zyada ho jayega. `123` ka jawab `7` ban jayega. Woh bug base case ki value ka hai, loop ki nahi. Operation pehle bolo. Phir khali value choose karo.
:::

:::qa
fact(5) ka poora stack interview mein kaise likhoge?
---
Pehle neeche jaate hue calls likho: `5` wait, `4` wait, `3` wait, `2` wait, `1` return `1`. Phir upar aate hue multiply likho: `2`, `6`, `24`, `120`. Har frame ka apna `n` alag hai. `fact(5)` wala `n` tab bhi `5` hai jab neeche `1` chal raha ho.

Sirf ant ka `120` likhna adhoora hai. Interviewer yeh dekhna chahta hai ki aap wait aur return dono disha samajhte ho. Chhota `n` isliye dete hain taaki yeh table ek minute mein ban sake.
:::

:::qa
n % 10 aur n / 10 ko ek saath kyun likhte hain?
---
`% 10` aakhri digit nikalta hai bina number ko kharab kiye, agar aap use alag expression mein rakho. `/ 10` us digit ko hata ke bacha hua number deta hai, integer ki tarah. Dono mil ke ek digit chhilte hain. Agla call us chhote number pe hai.

Sirf `%` karoge to number kabhi chhota nahi hoga. Base case nahi aayegi. Sirf `/` karoge to digit save nahi hogi. Sum galat hoga. Dono kaam ek return line mein hain: `(n % 10) + sum(n / 10)`. Order matter karta hai is hisaab se ki digit pehle expression mein aa jaaye, phir call.
:::

:::qa
Chhote call pe bharosa karna aur base case likhna alag kaam kyun hain?
---
Bharosa yeh kehta hai ki chhote input ka jawab sahi maan lo aur use apne `n` ke saath jodo. Base case yeh kehti hai ki sabse chhote input pe bharosa ki jagah seedha number do. Bina base ke bharosa hawa mein hai. Koi frame seedha jawab nahi deta. Stack badhti rehti hai.

Bina shrink ke base bhi kaam nahi aati. Darwaza hai, lekin aap uski taraf nahi badhte. Dono lines chahiye. Pehle rukna. Phir chhota sawal. Phir jodna. Is order mein method padho, chahe code mein `return` ek hi line dikhe.
:::
