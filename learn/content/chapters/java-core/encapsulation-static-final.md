---
title: Encapsulation/Static/Final
slug: encapsulation-static-final
section: java-core
description: private fields, static members, aur final variables.
tags: [encapsulation, static, final]
---

## Why it matters

Encapsulation ka matlab hai data ko class ke andar rakhna, aur bahar se sirf methods dena. Abhishek, ek locker ka pin number usi locker ka raaz hai. Bahar wala banda pin padh ke print nahi kar sakta. Woh sirf ek try bhejta hai, aur locker haan ya na bolta hai. Java mein yeh `private` field aur ek method se banta hai.

Is chapter ke doosre hisse `static` ke hain. `static` cheez object ki nahi, class ki hoti hai. Sau lockers bhi hon, unka count ek hi number hai. Teesra hissa `final` hai. `final` variable ek baar set hota hai. `final` method override nahi hota. `final` class extend nahi hoti.

Backend mein yeh teen words ek saath aate hain. User ka password hash `private` hona chahiye. GST ka percent `static final` hona chahiye, kyunki woh har bill pe same rule hai aur beech request mein badalna nahi chahiye. Jo number har object ka apna hai, jaise is locker ka pin, woh static nahi hona chahiye. Galat jagah static lagaoge to do users ek dusre ka data dekhne lagte hain.

## Definition

Encapsulation fields ko private rakhti hai aur unhe methods se badalti hai, taaki galat value ek jagah reject ho sake. static class ka hai, ek object ka nahi. final ka matlab variable ek baar assign hota hai. Enum ek class hai jiski instances ki set fixed hai. Aap doosre ke liye new nahi likhte. Har constant fields le ja sakta hai, aur values() unhe list karta hai.

## Example

Brute force public fields aur public static final ints use karta hai seasons jaise closed set ke liye. Better step fields chhupata hai aur unhe method mein check karta hai. Optimal closed set enum hai: compiler har constant jaanta hai, valueOf anjaan naam reject karta hai, aur enum pe switch exhaustive ho sakta hai. static optimal hai us value ke liye jo har object share kare, jaise rate. Yeh ek customer ke balance ke liye galat jagah hai.

#### 1.1 private fields

```text
locker.pin
```

Private se test likhna thoda alag hota hai. Test bahar se pin set nahi karega. Woh constructor ko pin dega, phir `open` ko sahi try aur galat try dega. Yahi `Locker` ka program karta hai. Behavior test hota hai, field ki chori nahi.

#### 1.2 Methods as the gate

Method woh gate hai jahan se bahar ka code andar ke data ko chhoo sakta hai. `open` ek `int` try leta hai aur `boolean` deta hai. Sahi pin pe `true`. Galat pin pe `false`. Method pin return nahi karta. Caller ko raaz nahi milta, faisla milta hai.

Neeche ka program pin, count, aur constant ko ek saath dikhata hai. Abhi `open` ko gate ki tarah padho. Agle sections usi file ke `static` aur `final` hisse ko kholenge.

```java Locker.java run
public class Locker {
    private int pin;
    private static int lockers = 0;
    static final int MAX_TRIES = 3;

    Locker(int pin) {
        this.pin = pin;
        lockers = lockers + 1;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }

    static int count() {
        return lockers;
    }

    public static void main(String[] args) {
        // wrong pin stays false; count is shared by the class
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
        System.out.println(locker.open(1111));
        System.out.println(Locker.count());
        System.out.println(Locker.MAX_TRIES);
    }
}
```

**Expected output**

```output
true
false
1
3
```

`lockers = lockers + 1` constructor mein hai. Ek object bana, count 1 hua. `Locker.count()` woh shared number lautata hai. `Locker.MAX_TRIES` constant 3 print karta hai. Char lines isi order mein hain: true, false, 1, 3.

#### 2.1 Class level not object level

Static field private bhi ho sakta hai. `lockers` private static hai. Bahar ki class use seedha nahi badal sakti. Woh `count()` se sirf padh sakti hai. Shared hone ka matlab open hone ka nahi hai. Encapsulation static pe bhi lagti hai.

#### 3.1 final variable

Naam capital letters mein, words ke beech `_`, yeh constants ki aam style hai. `MAX_TRIES`, `GST_PERCENT`. Local variable aur field camelCase mein rehte hain. Constant ko door se alag dikhna chahiye.

Integer literal ke aage extra zero mat lagana. `3` teen hai. Pin `1234` hai. Zero chipka ke align karne wali likhai Java mein doosra number system ban jaati hai, decimal nahi. Is chapter ke saare numbers seedhe decimal hain.

```java Tax.java run
public class Tax {
    static final int GST_PERCENT = 18;

    static int withTax(int amount) {
        // integer percent, so 100 becomes 118
        return amount + (amount * GST_PERCENT) / 100;
    }

    public static void main(String[] args) {
        System.out.println(withTax(100));
        System.out.println(withTax(50));
    }
}
```

**Expected output**

```output
118
59
```

#### 3.2 final method and class

```text
final boolean open(int attempt) {
    return attempt == pin;
}
```

```text
final class Locker {
}
```

Final class ke andar methods ko alag se final likhne ki zaroorat kam padti hai, kyunki class hi extend nahi hoti, to override ka mauka hi nahi. Phir bhi method pe final tab likhte hain jab class khuli hai aur sirf kuch methods band karne hain.

Teen jagah ka chhota naksah yaad rakho. `final` variable ek assignment. `final` method pe koi override nahi. `final` class pe koi subclass nahi. `static final` dono ko jodta hai: ek shared constant. `MAX_TRIES` aur `GST_PERCENT` usi pattern ke hain. Unhe object banake mat padhna. Class ke naam se padho.

> Yaad rakho: private field bahar se nahi khulti, static count sab objects ka ek shared number hai, aur final value ek baar set hoti hai.

### Enum

An enum is the closed set of instances. You do not call `new` for another one.

```java Season.java run
public enum Season {
    HOT(40), COLD(5);

    final int temp;

    Season(int temp) {
        this.temp = temp;
    }

    public static void main(String[] args) {
        // the constants are the only instances
        System.out.println(Season.HOT.temp);
        System.out.println(Season.valueOf("COLD"));
        System.out.println(Season.values().length);
    }
}
```

**Expected output**

```output
40
COLD
2
```


## Dry run

Locker true print karta hai jab method ne change accept kiya, ya private check pass hua. Boolean lautanewale method ko padho, usse pehle true ko stored secret mat samjho. Tax 118 print karta hai. Rate aur amount chalo: static rate ne ek value pe 118 banaya. Season 40 print karta hai, phir COLD, phir 2. HOT 40 le ke chalta hai. valueOf COLD dhoondhta hai. values() ki length 2 hai kyunki sirf HOT aur COLD hain.

## Common mistakes

- Public field jise koi bhi code negative age pe set kar de. Check ek method mein honi chahiye.
- Static balance. Har object ek customer ka paisa share karega.
- Reference pe final, phir us object ko andar se badalna. final nayi assignment rokta hai, object ke andar ki change nahi.
- Enum constants ko equals se compare karna jab == kaafi hai. HOT ek hi hai.

## Summary

- **1. Encapsulation.** `private` field sirf usi class ke code se dikhti hai.
- **2. static.** `static` field class ke paas ek baar rehta hai.
- **3. final.** `final` variable ko ek baar value milti hai.
- private field bahar se nahi khulti, static count sab objects ka ek shared number hai, aur final value ek baar set hoti hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `Locker` ka `pin` private hai. `main` pin ko seedha print kyun nahi kar sakta, aur `open` kyun kar sakta hai?

:::answer
**Jawab:** `pin` private hai, isliye `main` use seedha print nahi kar sakta. `open` kar sakta hai kyunki `open` usi `Locker` class ke andar hai, jahan private field dikhti hai. 1. Private ka matlab hai field sirf usi class ke code se padhi ya likhi ja sakti hai.

```java EncPinAnswer.java run
class Locker {
    private int pin;

    Locker(int pin) {
        this.pin = pin;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }
}

public class EncPinAnswer {
    public static void main(String[] args) {
        // main is outside the locker class, so it calls open instead of reading pin
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
    }
}
```

**Expected output**

```output
true
```
:::

2. `open(1234)` true kyun hai aur `open(1111)` false kyun hai? Pin return ho raha hai ya sirf faisla?

:::answer
**Jawab:** `open(1234)` true hai kyunki try field `1234` se match karti hai. `open(1111)` false hai kyunki `1111` match nahi karta. Method pin return nahi karta, sirf `boolean` faisla return karta hai. 1. Constructor pin `1234` store karta hai. `open` ek `int` try leta hai. 2.

```java EncOpenAnswer.java run
class Locker {
    private int pin;

    Locker(int pin) {
        this.pin = pin;
    }

    boolean open(int attempt) {
        return attempt == pin;
    }
}

public class EncOpenAnswer {
    public static void main(String[] args) {
        // open compares the try with the hidden pin and returns only true or false
        Locker locker = new Locker(1234);
        System.out.println(locker.open(1234));
        System.out.println(locker.open(1111));
    }
}
```

**Expected output**

```output
true
false
```
:::

3. `lockers` static hai. Ek aur `new Locker` ho to count kiske paas badlega, sirf naye object ke paas ya sabke shared number mein?

:::answer
**Jawab:** `lockers` static hai, isliye ek aur `new Locker` count sabke shared number mein badalta hai. Naye object ke paas alag count nahi banta. 1. Static field class pe ek baar rehta hai. `lockers` shuru mein `0` hai. 2.

```java EncCountAnswer.java run
public class EncCountAnswer {
    static class Locker {
        static int lockers = 0;

        Locker() {
            lockers = lockers + 1;
        }
    }

    public static void main(String[] args) {
        // one static counter moves for every new Locker, not a private copy per object
        Locker first = new Locker();
        Locker second = new Locker();
        System.out.println(Locker.lockers);
        System.out.println(first.lockers);
        System.out.println(second.lockers);
    }
}
```

**Expected output**

```output
2
2
2
```
:::

## Interview Q&A

:::qa
Encapsulation ka matlab kya hai?
---
Encapsulation data ko class ke andar rakhti hai aur bahar ko methods deti hai. `pin` private hai, isliye `main` use dot se nahi padh sakta. `open` andar se pin se compare karta hai aur sirf true ya false deta hai. Raaz class ke andar rehta hai, faisla bahar jaata hai. Isse rule ek jagah rehta hai.
:::

:::qa
private sirf usi object tak hai ya poori class tak?
---
`private` class ki boundary hai. `Locker` ka code doosre `Locker` object ka private pin dekh sakta hai, kyunki class same hai. `Checkout` jaisi doosri class `locker.pin` nahi likh sakti, chahe object uske haath mein ho. Isliye encapsulation ko "yeh object apna data chhupata hai" itna hi mat samajhna. Compiler class dekhta hai. Bahar ka gate methods hain.
:::

:::qa
static count har object ka alag number kyun nahi hota?
---
`static` field class pe ek baar banta hai. `lockers` isi tarah ek hai. Constructor har `new` pe usi ek number mein ek jodta hai. Program ek locker banata hai, isliye `Locker.count()` 1 print karta hai. Doosra locker banta to wahi number 2 hota, aur pehla locker bhi 2 dekhta.
:::

:::qa
Static kab theek hai aur kab smell hai?
---
Constant aur pure helper theek hain. `GST_PERCENT` static final hai kyunki har bill pe 18 same hai. `withTax` static hai kyunki woh sirf amount aur us constant se naya number banata hai. Use kisi user ke object ki zaroorat nahi. UPI ho ya Card, GST ka formula yahan same hai.
:::

:::qa
final variable, final method, aur final class alag kya band karte hain?
---
`final` variable ek baar set hota hai. `MAX_TRIES = 3` ke baad use 4 nahi diya ja sakta. `GST_PERCENT` bhi isi tarah band hai. Integer divide us constant se 100 ko 118 aur 50 ko 59 banata hai. Fraction nahi bachta, kyunki type `int` hai. `final` method ko child override nahi kar sakti.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Enum types](https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html)
2. [Enum](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Enum.html)
3. [Class variables](https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html)
4. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
5. [Enum in the language spec](https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html)
6. [Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/index.html)
