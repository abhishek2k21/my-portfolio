---
title: Methods
slug: methods
section: java-core
description: Methods, return values, overloading, aur pass by value.
tags: [methods, parameters, overloading]
---

## Why it matters

`main` lambi hoti jaati hai to usme bill, tip, area, aur score ek saath padhne padte hain. Method us kaam ko ek naam de deta hai. Naam bulane se wahi kaam phir chalta hai. Copy-paste ki jagah ek jagah likho, kai jagah call karo.

Is chapter mein teen sawal hain. Method return kyun karta hai, aur `void` ka matlab kya hai jab koi value wapas nahi aani? Ek hi naam, `area`, do parameter lists ke saath kaise rehta hai, aur kaun sa farak overload nahi banata? Java argument ko copy kyun karti hai, isliye `int` method ke andar badalne pe bahar wahi ka wahi kyun rehta hai?

Programs teen hain. Pehla bill ko logon mein baantta hai aur tip jodta hai. Doosra square aur rectangle dono ko `area` kehta hai. Teesra `score` ko method mein bhejta hai aur dikhata hai ki bahar wala number nahi badla. Teesra idea, reference ki copy, prose mein hai. Uske liye alag runnable file nahi hai, kyunki `PassByValue` sirf `int` dikhata hai.

Backend mein method hi service ka chhota hissa hota hai. `share` jaise naam se reader ko contract milta hai: do `int` do, ek `int` lo. Contract galat hua to compiler rokta hai. Yahi clarity badi class se pehle chahiye.

## Definition

Method ek named block hai jiske parameters aur return type hote hain. void ka matlab hai koi returned value nahi. Overloading same naam hai alag parameter list ke saath. Java value pass karti hai: int parameter ek copy hai, isliye method ke andar badalne se caller ka variable nahi badalta. Varargs parameter, int... likha hua, extra arguments ko array mein pack karta hai. Khaali call zero-length array pack karti hai.

## Example

Brute force wahi arithmetic har main mein paste karta hai. Better step us arithmetic ko naam aur return type deta hai, jaise share. Optimal call site returned value print karta hai aur yeh expect nahi karta ki method caller ke int ko edit kare. Varargs optimal parameter hai jab ints ki count fixed nahi. Overloading optimal naam hai jab do calls parameter list se alag hon, boolean flag se nahi.

### 1. Why methods

Method class ke andar ek named block hai. Abhi yeh `static` hain, kyunki `main` bhi `static` hai aur agla chapter object banayega. `static` ka matlab yahan itna hai: object banaye bina call kar sakte ho. `share(900, 3)` likhna kaafi hai. `BillSplit.share(900, 3)` bhi chalta hai. Same class ke andar chhota naam theek hai.

#### 1.2 Return and void

`return` method ka jawab hai, aur method wahin khatam ho jaata hai. `return` ke baad ki line us path pe nahi chalti. `share` jawab `int` deta hai. Call ki jagah woh `int` baith jaata hai. `int each = share(900, 3);` ka matlab hai: method chalao, `300` lo, `each` mein rakho.

```java BillSplit.java run
public class BillSplit {
    // total split across people, integer division
    static int share(int total, int people) {
        return total / people;
    }

    static int addTip(int amount, int tip) {
        return amount + tip;
    }

    public static void main(String[] args) {
        int each = share(900, 3);
        System.out.println(each);
        System.out.println(addTip(each, 20));
    }
}
```

**Expected output**

```output
300
320
```

`900 / 3` se `300`. Us `300` pe tip `20` jodne se `320`. Pehli line share hai. Doosri line tip ke baad ki amount hai. `each` `300` hi rehta hai, kyunki `addTip` naya number return karta hai. Woh `each` ko chhedta nahi.

### 2. Overloading

Kabhi ek English naam do related kaamon pe baithta hai. Square ka area ek side se banta hai. Rectangle ka area lambai aur chaudai se. Dono ko `area` kehna padhta hai. Java yeh tab allow karti hai jab parameter list alag ho.

#### 2.1 Same name different parameters

`4 * 4` se `16`. `4 * 5` se `20`. Dono `int` hain. Method print nahi karta. `main` print karta hai. Comment file mein likha hai: ek argument square hai, do arguments rectangle hain. Comment compiler ke liye nahi hai. Compiler list se decide karta hai. Comment aapke liye hai.

#### 2.2 What does not overload

Sirf parameter ka naam badalna bhi overload nahi hai. `area(int side)` aur `area(int x)` ek hi list hai: ek `int`. Naam method ke andar ka local label hai. Bahar se call `area(4)` dono mein same dikhegi. Compiler doosri method ko naya nahi maanta.

```java OverloadDemo.java run
public class OverloadDemo {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        // one argument is the square, two arguments is the rectangle
        System.out.println(area(4));
        System.out.println(area(4, 5));
    }
}
```

**Expected output**

```output
16
20
```

`16` square hai. `20` rectangle hai. Dono lines same naam se aati hain. Farq parentheses ke andar ka count hai.

### 3. Pass by value

Java argument pass karte waqt value ki copy deti hai. Method ko apna variable milta hai. Woh variable caller ke variable ka doosra naam nahi hai. Yahi rule `int` pe saaf dikhta hai. Object pe bhi wahi rule hai, bas value ek reference hoti hai. Woh doosra hissa prose mein hai.

#### 3.1 int does not change outside

```java PassByValue.java run
public class PassByValue {
    static void bump(int n) {
        n = n + 1;
    }

    public static void main(String[] args) {
        // bump changes its own copy, not score
        int score = 10;
        bump(score);
        System.out.println(score);
    }
}
```

**Expected output**

```output
10
```

Output `11` hone ki ummeed tod do. `11` method ke andar tha. Bahar wala `score` `10` hai. Yahi line is program ka poora sabak hai.

> Yaad rakho: method ko `int` ki copy milti hai. Andar `n = n + 1` bahar wale `score` ko nahi badalta.

#### 3.2 A reference copy still sees the object

Sketch yeh hai. Yeh poori file nahi hai. `PassByValue.java` yeh nahi chalata. Woh sirf `int` dikhata hai.

```text
static void deposit(BankAccount account, int amount) {
    account.balance = account.balance + amount;
}

static void replace(BankAccount account) {
    account = new BankAccount("Temp", 0);
}
```

### Varargs

A varargs parameter packs the extra arguments into an array. An empty call is a zero-length array, so the loop adds nothing.

```java VarargsDemo.java run
public class VarargsDemo {
    // the last parameter packs every extra int
    static int sum(int... nums) {
        int total = 0;
        for (int n : nums) total += n;
        return total;
    }

    public static void main(String[] args) {
        System.out.println(sum(1, 2, 3));
        System.out.println(sum());
    }
}
```

**Expected output**

```output
6
0
```


## Dry run

BillSplit 300 print karta hai, phir 320. share(900, 3) hai 900 / 3, yaani 300. addTip 20 jodta hai aur 320 lautaata hai. Caller ka each 300 hi rehta hai. OverloadDemo 16 print karta hai, jo ek argument wale area se 4 * 4 hai. PassByValue 10 print karta hai: method ne apni copy badli, caller ka score 10 raha. VarargsDemo 1 + 2 + 3 ke liye 6 print karta hai, phir khaali call ke liye 0.

## Common mistakes

- Yeh expect karna ki method caller ka int badal de. Parameter copy hai.
- Sirf return type se overload karna. Parameter list alag honi chahiye.
- Varargs parameter ke baad koi parameter rakhna. Varargs aakhir mein hona chahiye.
- Khaali varargs call se null expect karna. Array maujood hai aur uski length 0 hai.

## Summary

- **1. Why methods.** Method class ke andar ek named block hai.
- **2. Overloading.** Kabhi ek English naam do related kaamon pe baithta hai.
- **3. Pass by value.** Java argument pass karte waqt value ki copy deti hai.
- method ko `int` ki copy milti hai. Andar `n = n + 1` bahar wale `score` ko nahi badalta.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `share` jaisa chhota method likhne ka fayda kya hai, jab body mein sirf ek divide hai?

:::answer
**Jawab:** `share` jaisa chhota method isliye faydemand hai kyunki naam bataata hai ki `900` teen logon mein baanta ja raha hai. Sirf `900 / 3` likhoge to maths dikhegi, irada nahi. 1. Parameter method ka input hai.

```java MetShareAnswer.java run
public class MetShareAnswer {
    static int share(int total, int people) {
        return total / people;
    }

    public static void main(String[] args) {
        // the name share tells you the line splits a bill; the body is still one division
        System.out.println(share(900, 3));
    }
}
```

**Expected output**

```output
300
```
:::

2. `return` ke baad usi method mein aur code kyun nahi chalta?

:::answer
**Jawab:** `return` method ka jawab dekar usi method ko wahin khatam kar deta hai. Uske baad ki line us path pe chalti hi nahi. 1. `share(900, 3)` body mein `return total / people` likha hai. `900 / 3` ka hisaab `300` hai. 2.

```java MetReturnAnswer.java run
public class MetReturnAnswer {
    static int share(int total, int people) {
        return total / people;
    }

    public static void main(String[] args) {
        // return hands 300 back and share ends on that line
        int each = share(900, 3);
        System.out.println(each);
    }
}
```

**Expected output**

```output
300
```
:::

3. `void` method ko `int x = bump(score)` kyun assign nahi kar sakte?

:::answer
**Jawab:** `int x = bump(score)` compile nahi hota, kyunki `bump` `void` hai. `void` ka matlab hai method koi value wapas nahi deta, aur `int` box ko value chahiye. 1. `score` `10` hai. `bump(score)` us `10` ki copy leta hai aur copy mein `1` jodta hai. 2.

```java MetVoidAnswer.java run
public class MetVoidAnswer {
    static void bump(int n) {
        n = n + 1;
    }

    public static void main(String[] args) {
        // bump is void, so the call is a statement and not a value to store
        int score = 10;
        bump(score);
        System.out.println(score);
    }
}
```

**Expected output**

```output
10
```
:::

## Interview Q&A

:::qa
Method likhne ka fayda kya hai jab kaam ek line ka ho?
---
Naam irada dikhata hai. `share` padh ke pata chalta hai ki total logon mein bat raha hai. `total / people` sirf maths hai. Agli jagah wahi rule chahiye to method dobara call karte ho. Rule badle to ek body badalti hai. Paanch copy-paste jagah alag-alag reh jaati hain. Parameter contract hai. Do `int` aayenge, ek `int` jayega.
:::

:::qa
return aur void mein farak kya hai?
---
`return` jawab deta hai aur method ko wahin khatam karta hai. Call ki jagah woh value baith jaati hai, jaise `share(900, 3)` ki jagah `300`. Us value ko variable mein rakh sakte ho, print kar sakte ho, ya agle method ko de sakte ho. `addTip` bhi yahi karta hai. Woh `each` ko chhedta nahi.
:::

:::qa
Overloading kaun sa rule follow karti hai?
---
Same name tab do methods ho sakte hain jab parameter list alag ho. Count, order, ya types alag hone chahiye. `area(int)` aur `area(int, int)` isliye chal jaate hain. Compiler call ke arguments dekh kar body choose karta hai. `area(4)` square hai. `area(4, 5)` rectangle hai. Yeh choice compile time pe hoti hai. Overriding se isko alag rakhna.
:::

:::qa
Sirf return type badalne se overload kyun nahi banta?
---
Compiler overload arguments se choose karta hai, result ko rakhne ki jagah se nahi. `area(4)` mein use ek `int` dikhta hai. `int area(int)` aur `double area(int)` dono us call pe fit baithte hain. Phir decide karne ka koi rule nahi bachta. Java dono ko ek saath rakhne deti nahi. Parameter ka naam badalna bhi kaafi nahi.
:::

:::qa
Pass by value int pe kya karta hai?
---
Call `bump(score)` number `10` ki copy parameter `n` mein daalti hai. `n = n + 1` us copy ko `11` karta hai. `score` doosra box hai. Use method ne assign nahi kiya, isliye woh `10` rehta hai. Method khatam hote hi `n` jaata hai. `11` usi ke saath jaata hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Defining methods](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html)
2. [Passing information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html)
3. [Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html)
4. [Return a value](https://docs.oracle.com/javase/tutorial/java/javaOO/returnvalue.html)
5. [Language basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
6. [Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/index.html)
