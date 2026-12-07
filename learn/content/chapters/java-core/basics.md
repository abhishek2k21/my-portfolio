---
title: Basics
slug: basics
section: java-core
description: Java program kaise chalta hai, JDK JRE aur JVM ka farak, aur variables plus data types.
tags: [jvm, jdk, jre, variables, data-types]
---

## Why it matters

Java ek language hai, lekin aapka computer seedha `.java` file nahi padhta. Aap source code likhte ho. `javac` usko bytecode mein badalta hai. JVM us bytecode ko chalaati hai. Yeh teen step yaad rakhoge to aage ka confusion kam hoga.

Is chapter mein teen sawal hain. Program start se run tak kaise jaata hai? JDK, JRE, aur JVM alag cheezein kyun hain? Variable aur data type ka matlab kya hai jab aap number, text, ya haan/na store karte ho?

Main examples chhote rakhunga. Har program ek poori file hai. Usme `main` method hai, taaki aap copy karke chala sako. Output neeche likha hai. Pehle khud socho, phir match karo.

Backend job mein yahi base baar baar aata hai. API ka code bhi class mein hota hai. Database ka number bhi kisi na kisi type mein store hota hai. Isliye yeh chapter boring mat samajhna. Yahan ki galti baad mein badi error ban jaati hai.

## Definition

Java program ek class mein shuru hota hai, method main pe. JDK ke paas compiler hai. JRE ke paas libraries hain jo program ko chalane ke liye chahiye. JVM woh program hai jo class file ko ek machine pe chalata hai. Variable ek named slot hai. Type batata hai slot mein kya baith sakta hai: int poore number ke liye, boolean true ya false ke liye, String text ke liye.

## Example

Brute force ek lamba main hai jisme greeting, count, aur types ek saath hain. Better step unhe chhoti classes mein baantta hai taaki har file ek sawal ka jawab de. Optimal shape pehle program ke liye phir bhi main hai, har variable pe type, aur us value ka print jo aap dikhana chahte ho. Compiler type check karta hai. JVM class file chalata hai.

#### 1.2 javac bytecode banata hai

`javac` compiler hai. Woh aapki file padhta hai. Agar likhai galat hai, to error deta hai aur `.class` file nahi banata. Agar likhai sahi hai, to `HelloJava.class` ban jaati hai.

Yaad rakho: `.java` aap padhte ho. `.class` JVM padhti hai. Dono ko ek mat samajhna.

#### 1.3 JVM bytecode chalaati hai

JVM ka matlab Java Virtual Machine. Woh `.class` file leti hai aur uske instructions ko aapke operating system pe chalaati hai. `java HelloJava` command JVM se kehta hai: is class ka `main` method shuru karo.

Neeche wala program do line print karta hai. Pehli line greeting hai. Doosri line sirf itna batati hai ki program `main` tak pahunch gaya.

```java HelloJava.java run
public class HelloJava {
    public static void main(String[] args) {
        // Program yahin se start hota hai
        System.out.println("Hello, Abhishek");
        System.out.println("Java program chal gaya");
    }
}
```

**Expected output**

```output
Hello, Abhishek
Java program chal gaya
```

Terminal mein commands is order mein hoti hain. Pehle compile, phir run. Run karte waqt `.java` ya `.class` mat likhna. Sirf class ka naam.

```bash
javac HelloJava.java
java HelloJava
```

Agar `javac` nahi milta, to JDK install nahi hai, ya PATH mein nahi hai. Agle section mein yeh teen naam clear karte hain.

#### 2.1 JVM kya karti hai

JVM memory bhi sambhalti hai. Objects heap pe bante hain. Method calls stack pe jaate hain. Woh detail baad ke chapter mein hai. Abhi itna kaafi hai: JVM runner hai, compiler nahi.

#### 2.4 Machine pe kya hona chahiye

> Yaad rakho: code likhna hai to JDK. Code sirf chalana hai to runtime kaafi hai. Seekhne wale ke laptop pe JDK hona chahiye.

#### 3.1 Class yahan kya hai

Ek file mein ek hi public class rakhna. Warna compiler error dega. Chhoti helper class baad mein same file mein ho sakti hai, lekin woh public nahi hogi. Abhi ek file, ek public class, ek `main`.

#### 3.2 main method ka shape

`public static void main(String[] args)` ek fixed shape hai. JVM isi signature ko dhundhti hai.

`System.out.println` ek line print karta hai aur cursor ko agle line pe le jaata hai. `print` bina `ln` ke cursor ko usi line pe rakhta hai. Shuru mein `println` use karo, taaki output padhna aasaan ho.

#### 3.3 Compile error ko padhna

Jab program chal jaye, tab ek value badal kar phir se compile karo. Yeh habit aage kaam aayegi. Sirf padhne se haath ko yaad nahi rehta.

#### 4.1 Declare aur assign

Variable ek naam hai jispe value rakhi hai. Pehle type batao, phir naam, phir value.

```text
int cups = 3;
```

Tea order wale program mein cups aur price alag variables hain. Total unke multiply se banta hai. Hum integer price rakhte hain, taaki paise ka round-off is chapter mein beech mein na aaye.

```java TeaOrder.java run
public class TeaOrder {
    public static void main(String[] args) {
        // 3 cup, har cup 20 rupaye
        int cups = 3;
        int price = 20;
        int total = cups * price;
        System.out.println(cups);
        System.out.println(price);
        System.out.println(total);
    }
}
```

**Expected output**

```output
3
20
60
```

`total` ek naya variable hai. Woh `cups` aur `price` ko change nahi karta. Multiply ek naya number banata hai. Purane boxes apni jagah rehte hain.

#### 4.2 Naam rakhne ke rules

Naam letter, `_`, ya `$` se shuru ho sakta hai. Number se shuru nahi ho sakta. `2ndOrder` galat hai. `order2` sahi hai. Beech mein space nahi. `order total` galat hai. `orderTotal` sahi hai.

Naam short magar sachcha rakho. `x` tab theek hai jab woh loop ka index ho. Price ke liye `x` mat likho. Aap khud kal bhool jaoge.

#### 5.1 Eight primitive types

`long` literal pe `L` isliye hai kyunki number pehle `int` maana jaata hai. `float` pe `f` isliye hai kyunki decimal pehle `double` maana jaata hai. Yeh chhoti suffix baad mein "incompatible types" error se bachati hai.

#### 5.2 String aur null

Reference type ka variable address rakhta hai. Primitive value khud rakhta hai. Yeh farak OOP chapter mein phir aayega. Abhi table yaad rakho: numbers aur `boolean` aur `char` primitive hain. `String` reference hai.

#### 5.3 Ek program jo types print kare

```java DataTypesDemo.java run
public class DataTypesDemo {
    public static void main(String[] args) {
        // Har line ek alag type dikhati hai
        byte small = 12;
        short pages = 240;
        int orders = 1500;
        long population = 1400000000L;
        float tax = 18.0f;
        double price = 99.5;
        char grade = 'A';
        boolean paid = true;
        String name = "Abhishek";
        System.out.println(small);
        System.out.println(pages);
        System.out.println(orders);
        System.out.println(population);
        System.out.println(tax);
        System.out.println(price);
        System.out.println(grade);
        System.out.println(paid);
        System.out.println(name);
    }
}
```

**Expected output**

```output
12
240
1500
1400000000
18.0
99.5
A
true
Abhishek
```
## Dry run

HelloJava Hello, Abhishek print karta hai. Yahi pehle program ka poora kaam hai: ek class, ek main, aur ek print. TeaOrder 3 print karta hai, woh count jo program ne rakha. DataTypesDemo 12 print karta hai, ek int mein pada poora number. Har print ke upar declaration padho aur line pe bharosa karne se pehle type bolo.

## Common mistakes

- Class ka naam aur file ka naam alag rakhna. Dono match hone chahiye.
- Compiler ko java aur runner ko javac kehna. javac compile karta hai. java chalata hai.
- Variable ko value se pehle use karna. Compiler rok deta hai.
- String ko primitive maan lena. Yeh object type hai, chahe built in ho.

## Summary

- **1. Java program kaise chalta hai.** Class ka naam aur file ka naam same hona chahiye jab class `public` ho.
- **2. JDK, JRE, aur JVM.** JVM ek program hai jo bytecode chalaati hai.
- **3. Pehla program: class aur main.** `public class HelloJava` ek type ka naam hai.
- **4. Variables.** Variable ek naam hai jispe value rakhi hai.
- **5. Data types.** Primitive type seedha value rakhta hai, object ka address nahi.

## Practice

1. `.java` file aur `.class` file mein farak kya hai, aur kaun si file JVM chalaati hai?

:::answer
**Jawab:** `.java` file woh text hai jo aap khud likhte ho. `.class` file us text ka bytecode hai, aur JVM wahi `.class` file chalati hai. 1. `HelloJava.java` kholo. Andar `public class HelloJava` likha hai. Source ka matlab hai woh program jo aap padh sakte ho. 2. `javac HelloJava.java` us text ko padhta hai. Koi rule toota to compiler ruk jaata hai aur `.class` file banati hi nahi. 3. Likhai theek ho to `HelloJava.class` ban jaati hai. Bytecode ka matlab hai chhoti instructions jo JVM samajhti hai.
:::

2. Aapke laptop pe program likhna hai. JDK chahiye ya sirf JRE? Kyun?

:::answer
**Jawab:** Naya program likhna hai to JDK chahiye. Sirf JRE se `javac` nahi milta, isliye `HelloJava.java` compile nahi hogi. 1. JRE ka matlab Java Runtime Environment hai: JVM aur libraries, taaki pehle se bani `.class` chal sake. 2. JDK ka matlab Java Development Kit hai. Uske andar wahi runtime hota hai, aur `javac` compiler bhi hota hai. 3. Aap laptop pe source likhte ho. Us source ko bytecode mein badalne wala command `javac` hai. Yeh command JDK ke saath aata hai. 4.
:::

3. `int order = 10.5;` compile kyun nahi hota?

:::answer
**Jawab:** `10.5` mein point hai, isliye yeh `double` literal hai. `int` sirf poora number rakhta hai, isliye `int order = 10.5;` compile nahi hota. 1. `order` ka type `int` hai. Is box mein sirf poora number baithta hai, jaise `10` ya `11`. 2.

```java BasOrderAnswer.java run
public class BasOrderAnswer {
    public static void main(String[] args) {
        // 10.5 has a fraction, so it lives in a double, not an int
        double order = 10.5;
        System.out.println(order);
    }
}
```

**Expected output**

```output
10.5
```
:::

## Interview Q&A

:::qa
JDK, JRE, aur JVM mein farak kya hai?
---
JVM woh machine hai jo bytecode chalaati hai. JRE us runtime ka package hai: JVM plus libraries, taaki program chal sake. JDK usse bada hai: usme JRE hai aur `javac` compiler bhi hai. Interview mein ek line kaafi hai: JDK se aap banate ho, JRE se chalte ho, JVM actually run karti hai.
:::

:::qa
Java source code seedha CPU kyun nahi chalta?
---
CPU ko usi machine ka machine code chahiye. Java ka source text hai. Compiler us text ko bytecode banata hai. JVM us bytecode ko us CPU ke hisaab se chalaati hai. Isliye aap Windows pe compile karke Linux pe chala sakte ho, jab Linux pe sahi JVM ho.
:::

:::qa
public static void main(String[] args) ka har hissa kya kehta hai?
---
`public` method ko bahar se call hone deta hai. JVM bahar se hi call karti hai. `static` ka matlab hai object banaye bina method chale. `void` ka matlab hai koi return value nahi. `main` woh naam hai jo JVM dhundhti hai. `String[] args` command line ke extra words hain.
:::

:::qa
Primitive type aur String mein farak kya hai?
---
Primitive seedha value rakhta hai: `int`, `double`, `boolean`, `char`, aur unke bade-chhote bhai. `String` ek object hai. Variable us object ka reference rakhta hai. Isliye text double quotes mein hota hai aur `null` ho sakta hai. `int` kabhi `null` nahi hota. Agar aapko "number missing hai" dikhana ho, to baad mein wrapper class `Integer` aati hai.
:::

:::qa
null aur empty string mein farak kya hai?
---
`null` ka matlab hai reference kisi object pe nahi hai. `""` ek asli String object hai jiski length zero hai. `null` pe `.length()` call karna `NullPointerException` hai. Empty string pe `.length()` zero deta hai. Form mein user ne kuch nahi likha, yeh aksar empty string hota hai. Database mein value gayab hai, yeh aksar `null` hota hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Getting started](https://docs.oracle.com/javase/tutorial/getStarted/index.html)
2. [Language basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
3. [Primitive types](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)
4. [System](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html)
5. [The java.lang package](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/package-summary.html)
6. [Variables](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html)
