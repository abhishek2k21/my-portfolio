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
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ek request ko tab rokta hai jab sabse chhota case mil jaaye, aur uske baad aur request na khole.
en: Swiggy stops a request when the smallest case is reached, and not open another request after that. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Boxes inside boxes
subtitle: Jaise Swiggy sabse chhote case pe request rok de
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
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: har khula box stack pe yaad rakhe jab tak andar wala box apna jawab na de de.
en: Netflix remembers every open box on a stack until the inner box returns an answer. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Open boxes wait
subtitle: Jaise Netflix har khula box stack pe wait kare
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
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: parcel id ka aakhri digit alag kare aur bachi hui chhoti id andar ke folder ko de.
en: IRCTC peels the last digit of a parcel id and hand the smaller id to an inner folder. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Peel one digit
subtitle: Jaise IRCTC parcel id ka aakhri digit alag kare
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

:::answer
**Jawab:** `F(6)` `8` hai.

Seedhi recursion har number ko do baar todti hai, calls `2^n` ke kareeb. Loop do variables rakhta hai: `0` aur `1`, phir `1, 1, 2, 3, 5, 8`. `F(0)` aur `F(1)` base hain, loop unhe dobara nahi todta. Memo bhi har number ek baar likhta hai, `O(n)`.

```java Dsa04I1.java run
public class Dsa04I1 {
    public static void main(String[] args) {
        // two rolling numbers, not a tree of calls
        int n = 6;
        int a = 0;
        int b = 1;
        for (int i = 2; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        System.out.println(b);
    }
}
```

**Expected output**

```output
8
```

**Time and space:** Loop `O(n)` time aur `O(1)` space hai. Bina memo recursion `O(2^n)` time hai.

**Edges:** `F(0)` `0` hai, `F(1)` `1`. Negative index is sequence mein nahi. Duplicate subproblems wahi hain jinhe memo kaat-ta hai.
:::

2. [Power of Three](https://leetcode.com/problems/power-of-three/). Divide by 3 jab tak `1` na bane. Negative aur `0` false hain.

:::answer
**Jawab:** `true`. `27` teen ka power hai.

`27 / 3 = 9`, `9 / 3 = 3`, `3 / 3 = 1`. `1` pe ruk jao. `1` khud `3^0` hai, `true`. `10` aise nahi toot-ta, `10 / 3` integer `3` bacha `1` ke saath nahi milta, `false`. Negative aur `0` shuru mein hi `false`.

```java Dsa04I2.java run
public class Dsa04I2 {
    public static void main(String[] args) {
        // divide by 3 until 1 remains
        int n = 27;
        boolean ok = n > 0;
        while (ok && n % 3 == 0) n /= 3;
        System.out.println(ok && n == 1);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Divisions `O(log n)` time aur `O(1)` space hain.

**Edges:** `1` `true` hai. `0` aur negative `false`. `3` `true` hai. Doosra factor, jaise `6`, `false` hai.
:::

3. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/). Recursion bina memo `O(2^n)`. Do variables `O(n)` time `O(1)` space.

:::answer
**Jawab:** `5` seedhiyon ke `8` tarike.

`n = 1` pe `1` tarika, `n = 2` pe `2`. Aage har step pichhli do sankhyaon ka jod hai: `3`, `5`, `8`. Seedhi recursion bina memo har branch ko do calls deti hai, `O(2^n)`. Do variables wahi jod `O(n)` time aur `O(1)` space mein rakhte hain.

```java Dsa04I3.java run
public class Dsa04I3 {
    public static void main(String[] args) {
        // each step is the sum of the two steps before it
        int n = 5;
        int a = 1;
        int b = 1;
        for (int i = 2; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        System.out.println(b);
    }
}
```

**Expected output**

```output
8
```

**Time and space:** Loop `O(n)` time aur `O(1)` space hai.

**Edges:** `n = 1` pe `1`. `n = 2` pe `2`. `n = 0` is sawal ka normal input nahi. Order matters: 1+1 aur 2 alag tarike hain, numbers same hone se tarike same nahi ho jaate.
:::

4. [Reverse Linked List recursion](https://leetcode.com/problems/reverse-linked-list/). Stack `O(n)`. Loop wala reverse `O(1)` extra space hai.

:::answer
**Jawab:** `3, 2, 1`.

List `1 → 2 → 3`. Sabse gehra call `3` pe rukta hai, wahi naya head. Wapas aate hue `2.next` ko `2` ki taraf mod do, phir `2.next` ko null. Phir `1` ke saath wahi. Stack pe `n` frames hain. Loop wala reverse prev pointer se `O(1)` extra space mein yahi order de deta hai.

```java Dsa04I4.java run
public class Dsa04I4 {
    static class Node {
        int v;
        Node next;
        Node(int v, Node next) {
            this.v = v;
            this.next = next;
        }
    }
    static Node rev(Node n) {
        if (n == null || n.next == null) return n;
        Node head = rev(n.next);
        n.next.next = n;
        n.next = null;
        return head;
    }
    public static void main(String[] args) {
        // the deepest node becomes the new head
        Node head = rev(new Node(1, new Node(2, new Node(3, null))));
        System.out.println(head.v);
        System.out.println(head.next.v);
        System.out.println(head.next.next.v);
    }
}
```

**Expected output**

```output
3
2
1
```

**Time and space:** Recursive reverse `O(n)` time aur `O(n)` stack space hai.

**Edges:** Khali list `null` head rehti hai. Ek node khud head rehti hai. Cycle is code ka wada nahi.
:::

5. [Pow(x, n)](https://leetcode.com/problems/powx-n/). Aadha karke `O(log n)`. `n` negative ho to `1 / x` ka dhyan, aur `n` ka sabse chhota int overflow.

:::answer
**Jawab:** `2^10` `1024` hai.

Exponent ko aadha karte jao. `10` even hai, `2^2 = 4` aur exponent `5`. `5` odd hai, answer mein `4` jodo, base `16`, exponent `2`. Phir `256` aur exponent `1`. Odd pe `256` answer mein jod do. `1 * 4 * 256 = 1024`. Har step exponent aadha hota hai, `O(log n)`. `n` negative ho to `1 / x^|n|`, aur sabse chhota int aadha karte waqt overflow karta hai.

```java Dsa04I5.java run
public class Dsa04I5 {
    static long pow(long x, int e) {
        long ans = 1;
        while (e > 0) {
            if ((e & 1) == 1) ans *= x;
            x *= x;
            e >>= 1;
        }
        return ans;
    }
    public static void main(String[] args) {
        // square the base, halve the exponent
        System.out.println(pow(2, 10));
    }
}
```

**Expected output**

```output
1024
```

**Time and space:** Halving `O(log n)` time aur `O(1)` space hai is loop mein.

**Edges:** Exponent `0` answer `1` hai, base kuch bhi ho (zero base alag). Negative exponent fraction hai. `x = 0` aur negative exponent divide by zero hai.
:::

6. [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/). Calls Catalan shape ki hain. Base open aur close ka count hai.

:::answer
**Jawab:** `n = 2` pe `(())` aur `()()`.

Open tabhi lagao jab open `n` se kam ho. Close tabhi lagao jab close open se kam ho, taaki koi close akele aage na nikle. `n = 2` pe pehli branch do open phir do close: `(())`. Doosri branch ek pair band karke doosra pair: `()()`. Calls Catalan shape ki hain. Base tab hai jab string ki lambai `2n` ho.

```java Dsa04I6.java run
public class Dsa04I6 {
    static void build(String cur, int open, int close, int n) {
        if (cur.length() == n * 2) {
            System.out.println(cur);
            return;
        }
        if (open < n) build(cur + "(", open + 1, close, n);
        if (close < open) build(cur + ")", open, close + 1, n);
    }
    public static void main(String[] args) {
        // open stays ahead of close, and both end equal
        build("", 0, 0, 2);
    }
}
```

**Expected output**

```output
(())
()()
```

**Time and space:** Calls output ke size jitni hain, time Catalan number ke around `O(4^n / sqrt(n))` hai, space depth `O(n)` hai.

**Edges:** `n = 0` ek khali string hai. `n = 1` sirf `()`. Close ko open se aage nikalne dena invalid lines banata hai.
:::

7. [Subsets](https://leetcode.com/problems/subsets/). Har element take ya skip. Time `O(n * 2^n)` kyunki har subset likhna padta hai.

:::answer
**Jawab:** chaar subsets: `[1, 2]`, `[1]`, `[2]`, aur `[]`.

`1` lo phir `2` lo. `1` lo phir `2` chhodo. `1` chhodo phir `2` lo. Dono chhodo. Har element ki do choices hain, `2^n` subsets. Har subset likhna `n` tak ka kaam hai, isliye time `O(n * 2^n)`. Khali input ka ek subset khali list hai.

```java Dsa04I7.java run
public class Dsa04I7 {
    static void pick(int[] a, int i, java.util.List<Integer> cur) {
        if (i == a.length) {
            System.out.println(cur);
            return;
        }
        cur.add(a[i]);
        pick(a, i + 1, cur);
        cur.remove(cur.size() - 1);
        pick(a, i + 1, cur);
    }
    public static void main(String[] args) {
        // take this element, or skip it
        pick(new int[]{1, 2}, 0, new java.util.ArrayList<>());
    }
}
```

**Expected output**

```output
[1, 2]
[1]
[2]
[]
```

**Time and space:** Time `O(n * 2^n)` hai aur recursion depth `O(n)` hai, output space `O(n * 2^n)` hai.

**Edges:** Khali array ek khali subset deta hai. Ek element do subsets deta hai: woh element, aur khali. Duplicates hon to yahi code repeated subsets dega.
:::
## Summary

- **1. Base case.** Base case woh line hai jo dubara call nahi karti.
- **2. The call stack.** Frame apna `n` yaad rakhta hai, aur yeh bhi yaad rakhta hai ki jawab aane ke baad kya karna hai.
- **3. Digit sum.** Multiply ki jagah aakhri digit plus bacha hua number.
- base case ke bina recursion rukti nahi. Har call chhota sawal poochti hai aur stack pe wait karti hai. Digit sum mein aakhri digit `% 10` hai aur baaki `/ 10`.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `fact` base case `0` return kare to `fact(5)` kya banega? Kyun?

:::answer
**Jawab:** `fact(5)` `0` ban jaata hai.

Base `n <= 1` pe `0` lautaaye to `fact(1)` `0` hai. Wapas chadhte hue `fact(2) = 2 * 0 = 0`, `fact(3) = 3 * 0 = 0`, `fact(4) = 0`, `fact(5) = 0`. Guna mein ek zero poori line ko zero kar deta hai. Base `1` isliye chahiye kyunki `1` se guna number ko waisa hi chhodta hai. `5 * 4 * 3 * 2 * 1` hi `120` hai.

```java Dsa04Q1.java run
public class Dsa04Q1 {
    static int fact(int n) {
        if (n <= 1) return 0;
        return n * fact(n - 1);
    }
    public static void main(String[] args) {
        // a zero base wipes every product above it
        System.out.println(fact(5));
    }
}
```

**Expected output**

```output
0
```

**Time and space:** Calls `O(n)` time aur `O(n)` stack space hain, jawab `0` hone ke baad bhi.

**Edges:** `n = 0` aur `n = 1` dono isi base se `0` denge, jo `0!` aur `1!` ke `1` se alag hai. Negative is base pe bhi `0` dega, woh factorial nahi.
:::

2. `fact(4)` ke wait ke dauran stack pe kaun kaun se `n` zinda hain?

:::answer
**Jawab:** stack pe `4`, `3`, `2`, aur `1` zinda hain.

`fact(4)` `fact(3)` ka wait karta hai. `fact(3)` `fact(2)` ka wait karta hai. `fact(2)` `fact(1)` ka wait karta hai. Base `1` return karne se pehle chaaron frames khule hain. Har frame apna `n` alag yaad rakhta hai. `4` wala frame tab bhi `4` hai jab neeche `1` chal raha ho. Return ke baad neeche wala frame hatta hai, upar wala multiply karta hai.

```java Dsa04Q2.java run
public class Dsa04Q2 {
    static int[] stack = new int[8];
    static int top = 0;
    static int fact(int n) {
        stack[top++] = n;
        if (n <= 1) {
            for (int i = 0; i < top; i++) System.out.println(stack[i]);
            top--;
            return 1;
        }
        int ans = n * fact(n - 1);
        top--;
        return ans;
    }
    public static void main(String[] args) {
        // print the frames that are open when the base is reached
        fact(4);
    }
}
```

**Expected output**

```output
4
3
2
1
```

**Time and space:** Gehraai `O(n)` time aur `O(n)` stack space hai.

**Edges:** `fact(1)` pe stack mein sirf `1` hai, koi wait nahi. `fact(0)` bhi isi base pe ek hi frame hai. Bahut bada `n` stack limit tod sakta hai.
:::

3. `fact(n)` agar `fact(n)` ko hi call kare to base case hone pe bhi rukta kyun nahi?

:::answer
**Jawab:** rukta nahi, kyunki `n` kabhi chhota nahi hota. Demo `4` calls ke baad `-1` dikha ke rukta hai, asal call base tak pahunchti hi nahi.

`fact(4)` phir `fact(4)` bulata hai. `n` `4` hi rehta hai. `n <= 1` tabhi sach hota hai jab input pehle se `1` ya chhota ho. Bada start base line ke hote hue bhi us line tak walk nahi karta. Shrink `n - 1` wahi raasta hai. Bina shrink ke guard hataoge to stack badhti rahegi.

```java Dsa04Q3.java run
public class Dsa04Q3 {
    static int calls = 0;
    static int fact(int n) {
        calls++;
        if (calls > 4) return -1;
        if (n <= 1) return 1;
        return fact(n);
    }
    public static void main(String[] args) {
        // same n forever, so the base line is never the reason we stop
        System.out.println(fact(4));
        System.out.println(calls);
    }
}
```

**Expected output**

```output
-1
5
```

**Time and space:** Sahi shrink `O(n)` time aur `O(n)` space hai. Bina shrink ke time aur space dono unbounded hain.

**Edges:** `n <= 1` se seedha start ho to base mil jaata hai, call khud ko na bulaaye. Negative aur same-n call dono base se door rehte hain.
:::

4. `123` pe `n % 10` aur `n / 10` kya dete hain? Agli call kaun si hai?

:::answer
**Jawab:** `n % 10` `3` deta hai, `n / 10` `12` deta hai. Agli call `sum(12)` hai.

`123` ka aakhri digit `3` hai, remainder `10` se. Integer divide `12` chhodta hai, point ka hissa kat jaata hai. Frame `3` ko jodta hai aur `12` ko agle frame pe chhod deta hai. Agle frame ka aakhri digit `2` hoga aur uske baad `sum(1)`.

```java Dsa04Q4.java run
public class Dsa04Q4 {
    public static void main(String[] args) {
        // last digit, then the smaller integer
        int n = 123;
        System.out.println(n % 10);
        System.out.println(n / 10);
    }
}
```

**Expected output**

```output
3
12
```

**Time and space:** Ek peel `O(1)` time hai. Poori digit sum `O(log n)` time aur `O(log n)` stack space hai.

**Edges:** `0` pe `% 10` `0` hai aur `/ 10` bhi `0`, base yahin rukti hai. Ek digit `9` pe `% 10` `9` hai aur `/ 10` `0` hai. Negative remainder is method ka wada nahi.
:::

5. `sum(9)` seedha `9` kyun nahi return karta is code mein? Ant ka number phir `9` hi kyun rehta hai?

:::answer
**Jawab:** seedha `9` return nahi hota kyunki base `n == 0` hai, `n < 10` nahi. Ant `9` hi rehta hai kyunki `sum(0)` `0` jodta hai.

`sum(9)` call `1` hai. `9` zero nahi, isliye `9 + sum(0)`. `sum(0)` call `2` hai aur `0` return karta hai. `9 + 0 = 9`. Do calls isliye hain. Number nahi badla. Ek alag rule "ek digit ho to khud return" bhi `9` deta, is file ka ek rule zero tak chhilta hai.

```java Dsa04Q5.java run
public class Dsa04Q5 {
    static int calls = 0;
    static int sum(int n) {
        calls++;
        if (n == 0) return 0;
        return (n % 10) + sum(n / 10);
    }
    public static void main(String[] args) {
        // 9 is not the base, the extra call adds 0
        System.out.println(sum(9));
        System.out.println(calls);
    }
}
```

**Expected output**

```output
9
2
```

**Time and space:** Digits jitni calls `O(log n)` time aur `O(log n)` space hain.

**Edges:** `sum(0)` seedha `0` hai, ek hi call. `sum(10)` `1 + sum(1)` phir `1 + sum(0)` hai, ant `1`. Khali number yahin `0` hai.
:::

6. Factorial recursion aur digit sum recursion mein base value `1` aur `0` alag kyun hai?

:::answer
**Jawab:** factorial ka base `1` hai kyunki khali product `1` hota hai. Digit sum ka base `0` hai kyunki khali jod `0` hota hai.

`fact(3) = 3 * 2 * 1 = 6` jab base `1` ho. Base `0` hota to yahi `0` hota. `sum(123)` sahi base pe `1 + 2 + 3 = 6`. Wahi sum agar `sum(0)` ko `1` return karaaye to `6 + 1 = 7`. Ek extra `1` base ki value ka bug hai. Operation pehle chuno, phir khali value.

```java Dsa04Q6.java run
public class Dsa04Q6 {
    static int fact(int n) {
        if (n <= 1) return 1;
        return n * fact(n - 1);
    }
    static int sumRight(int n) {
        if (n == 0) return 0;
        return (n % 10) + sumRight(n / 10);
    }
    static int sumWrong(int n) {
        if (n == 0) return 1;
        return (n % 10) + sumWrong(n / 10);
    }
    public static void main(String[] args) {
        // multiply wants 1, addition wants 0
        System.out.println(fact(3));
        System.out.println(sumRight(123));
        System.out.println(sumWrong(123));
    }
}
```

**Expected output**

```output
6
6
7
```

**Time and space:** Factorial `O(n)` time aur `O(n)` space hai. Digit sum `O(log n)` time aur `O(log n)` space hai.

**Edges:** `fact(0)` aur `fact(1)` dono `1` hone chahiye. `sum(0)` `0` hai. Galat base har input ko ek se shift kar deta hai, ek element ko bhi.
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
