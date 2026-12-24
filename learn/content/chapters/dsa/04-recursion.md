---
title: Recursion
slug: recursion
section: dsa
description: Base case pe rukna, call stack pe wait, factorial, aur digit sum.
tags: [recursion, base-case, stack]
---

## Why it matters

Recursion ka matlab hai ek method khud ko call kare. Aap methods bana chuke ho aur ek method se doosre method ko bulaya bhi hoga; yahan dono ka naam same hai, bas har call thoda chhota sawal leke aage jaati hai.

Is chapter mein teen sawal hain: base case ke bina yeh call rukti kyun nahi, call stack har wait ko kaise yaad rakhta hai, aur digit sum aakhri digit ko alag karke chhote call par bharosa kyun karta hai.

Do programs hain: `fact(5)` `120` deta hai aur `fact(1)` `1` deta hai, jabki `123` ke digits ka sum `6` aur `9` ka sum `9` aata hai. Numbers chhote rakhe hain taaki har call paper par likh sako—bada input abhi mat lena kyunki stack ki gehraai bhi ek limit hai, jiski baat beech mein aayegi.

Loop se bhi factorial aur digit sum nikal sakte hain, isliye yeh chapter loop ko replace karne nahi aaya, balki "chhota sawal, phir jodna" ki aadat sikhane aaya hai. Baad mein trees isi aadat par chalenge, aur number par practice sasti hai jabki tree par wahi galti mehengi padti hai.

## Definition

Recursive method khud ko chhote input par call karta hai aur base case par ruk jaata hai, jabki call stack har waiting call ko tab tak sambhal ke rakhta hai jab tak base case return na kare.

`n` ka factorial `n * fact(n - 1)` hota hai (jahan `1` ya `0` par `1` milta hai), aur `n` ka digit sum aakhri digit plus `n / 10` ka digit sum hota hai (jahan `0` ka sum `0` hota hai).

Chhota example: `fact(3)` hai `3 * fact(2)`, `fact(2)` hai `2 * fact(1)`, aur `fact(1)` seedha `1` hai—wapas aate hue yeh `2` aur phir `6` ban jaata hai.

## Example

Brute matlab pehla slow tarika—yahan ya to plain loop, ya aisi recursion jo chhoti hi na ho aur kabhi return na kare. Better matlab steps ginna: pehle base case tay karo, phir ek chhoti call lagao. Optimal matlab tight family ka naam bolna, jo in dono problems ke liye `O(n)` calls hai—factorial ko har `n` ki list nahi chahiye aur digit sum ko extra stack nahi chahiye. Memoization baad ka chapter hai; yahan jeet woh saaf base case hai jise aap dikha sako.

### 1. Base case

Base case woh line hai jo dubara call nahi karti. Woh ek seedha jawab deti hai. Bina is line ke recursion ek hi sawal ko hamesha ke liye poochti rehti hai.

#### 1.1 The stop

Har call ek number chhota sawal poochti hai. `fact(5)` `fact(4)` ko bulata hai. `fact(1)` ruk jaata hai. Woh base case hai. Bina is rukawat ke calls khatam nahi hoti.

#### 1.2 Factorial

```text
fact(5) = 5 * fact(4)
fact(4) = 4 * fact(3)
fact(3) = 3 * fact(2)
fact(2) = 2 * fact(1)
fact(1) = 1
```

`fact(1)` seedha `1` return karta hai aur yahi doosri print line hai. Yeh `fact(0)` ko call nahi karta kyunki `n <= 1` pehle hi pakad leta hai (`fact(0)` bhi isi code mein `1` hota, par `main` use call nahi karta).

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

`fact(5)` `120` hai aur `fact(1)` `1` hai kyunki base case wahi return karta hai. Beech ke `24` aur `6` print nahi hote—woh stack ke andar ke answers hain jo aap paper par likh chuke ho.

### 2. The call stack

Har call ek frame hai. Frame apna `n` yaad rakhta hai, aur yeh bhi yaad rakhta hai ki jawab aane ke baad kya karna hai. Frames ka dher stack hai.

#### 2.2 A smaller problem

```text
fact(1) returns 1
fact(2) waits, then 2 * 1
fact(3) waits, then 3 * 2
fact(4) waits, then 4 * 6
fact(5) waits, then 5 * 24
```

### 3. Digit sum

Digit sum wahi shape hai, alag jod. Multiply ki jagah aakhri digit plus bacha hua number. Base ab `0` hai, kyunki jod mein khali ka jawab `0` hota hai.

#### 3.2 Trust the rest

`sum(9)` hai `9 + sum(0)`. `sum(0)` hai `0`. Total `9`. Doosri line yahi hai. Ek digit apna hi sum hai. Extra call ne `0` joda. Number nahi badla. Yeh bekaar nahi hai. Yeh ek rule ko do rules banne se rokta hai.

```text
sum(123) = 3 + sum(12)
sum(12)  = 2 + sum(1)
sum(1)   = 1 + sum(0)
sum(0)   = 0
```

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

`123` ke digits `1 + 2 + 3` ka sum `6` hai, aur `9` ka digit sum `9` hai kyunki ek hi digit hai aur `sum(0)` zero jodta hai. Beech ke calls print nahi hote, isliye output sirf `main` ki do lines hain.

## Dry run

`fact(5)` `fact(4)` ka wait karta hai, phir `fact(3)`, `fact(2)`, aur `fact(1)` tak jaata hai jahan `fact(1)` `1` lautaata hai. Wapas aate hue `2 * 1 = 2`, `3 * 2 = 6`, `4 * 6 = 24`, aur `5 * 24 = 120` milta hai, jabki `fact(1)` seedha `1` print karta hai. `sum(123)` `3 + sum(12)`, `2 + sum(1)`, aur `1 + sum(0)` jodta hai jisse wapas aate hue `1`, `3`, aur `6` banta hai, aur `sum(9)` `9 + sum(0)` se `9` print karta hai.

## Common mistakes

- Base case na hona, ya aisa base case jise input kabhi chhue hi nahi—stack tab tak badhta hai jab tak crash na ho.
- Galat disha mein chhota karna, jaise fact(n) khud fact(n) ya fact(n + 1) ko call kare.
- Bahut bade n pe bharosa. Factorial ki stack depth n hai, aur int stack se pehle overflow ho jaata hai.
- Sirf sabse gehri return padhna aur bhoolna ki har caller wapas aate hue multiply karta hai.

## Summary

- **1. Base case.** Base case woh line hai jo dubara call nahi karti.
- **2. The call stack.** Frame apna `n` yaad rakhta hai, aur yeh bhi yaad rakhta hai ki jawab aane ke baad kya karna hai.
- **3. Digit sum.** Multiply ki jagah aakhri digit plus bacha hua number.
- Base case ke bina recursion nahi rukti. Har call chhota sawal poochti hai aur stack par wait karti hai, aur digit sum mein aakhri digit `% 10` hai jabki baaki `/ 10`.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `fact` base case `0` return kare to `fact(5)` kya banega? Kyun?

:::answer
**Jawab:** `fact(5)` `0` ban jaata hai. Base `n <= 1` pe `0` lautaaye to `fact(1)` `0` hai. Wapas chadhte hue `fact(2) = 2 * 0 = 0`, `fact(3) = 3 * 0 = 0`, `fact(4) = 0`, `fact(5) = 0`.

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
:::

2. `fact(4)` ke wait ke dauran stack pe kaun kaun se `n` zinda hain?

:::answer
**Jawab:** stack pe `4`, `3`, `2`, aur `1` zinda hain. `fact(4)` `fact(3)` ka wait karta hai. `fact(3)` `fact(2)` ka wait karta hai. `fact(2)` `fact(1)` ka wait karta hai. Base `1` return karne se pehle chaaron frames khule hain. Har frame apna `n` alag yaad rakhta hai.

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
:::

3. `fact(n)` agar `fact(n)` ko hi call kare to base case hone pe bhi rukta kyun nahi?

:::answer
**Jawab:** rukta nahi, kyunki `n` kabhi chhota nahi hota. Demo `4` calls ke baad `-1` dikha ke rukta hai, asal call base tak pahunchti hi nahi. `fact(4)` phir `fact(4)` bulata hai. `n` `4` hi rehta hai.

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
:::

## Interview Q&A

:::qa
Recursion aur loop mein farak kya hai jab dono same jawab de sakte hain?
---
Loop ek hi frame mein value badalta hai. Recursion har chhote sawal ke liye naya frame banati hai aur wait karti hai. Factorial aur digit sum dono loop se ho jaate hain. Jawab same ho sakta hai. Stack ka bill same nahi hota.
:::

:::qa
StackOverflowError chhote factorial pe kyun nahi aati, aur kab aayegi?
---
`fact(5)` paanch frames banata hai. Java ki stack itni jagah aaram se deti hai. Output `120` tak pahunch jaata hai. Gehraai kam hai. Har call sirf ek se ghatati hai to gehraai `n` hai. `n` bahut bada ho to frames ki limit toot sakti hai, number ke limit se pehle ya baad.
:::

:::qa
Base case return value operation pe depend kyun karti hai?
---
Jo number khali hisaab mein milta hai, wahi base hai. Multiply mein khali product `1` hota hai. Kuch bhi `1` se guna karo, wahi rehta hai. Jod mein khali sum `0` hota hai. Kuch bhi `0` mein jodo, wahi rehta hai. `fact` isliye `1` deta hai. `sum` isliye `0` deta hai.
:::

:::qa
fact(5) ka poora stack interview mein kaise likhoge?
---
Pehle neeche jaate hue calls likho: `5` wait, `4` wait, `3` wait, `2` wait, `1` return `1`. Phir upar aate hue multiply likho: `2`, `6`, `24`, `120`. Har frame ka apna `n` alag hai. `fact(5)` wala `n` tab bhi `5` hai jab neeche `1` chal raha ho. Sirf ant ka `120` likhna adhoora hai.
:::

:::qa
n % 10 aur n / 10 ko ek saath kyun likhte hain?
---
`% 10` aakhri digit nikalta hai bina number ko kharab kiye, agar aap use alag expression mein rakho. `/ 10` us digit ko hata ke bacha hua number deta hai, integer ki tarah. Dono mil ke ek digit chhilte hain. Agla call us chhote number pe hai. Sirf `%` karoge to number kabhi chhota nahi hoga.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) — Easy
2. [Power of Two](https://leetcode.com/problems/power-of-two/) — Easy
3. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
4. [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) — Easy
5. [Pow(x, n)](https://leetcode.com/problems/powx-n/) — Medium
6. [Subsets](https://leetcode.com/problems/subsets/) — Medium
