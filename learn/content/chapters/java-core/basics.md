---
title: Basics
slug: basics
section: java-core
description: Java program kaise chalta hai, JDK JRE aur JVM ka farak, aur variables plus data types.
tags: [jvm, jdk, jre, variables, data-types]
---

## Introduction

Java ek language hai, lekin aapka computer seedha `.java` file nahi padhta. Aap source code likhte ho. `javac` usko bytecode mein badalta hai. JVM us bytecode ko chalaati hai. Yeh teen step yaad rakhoge to aage ka confusion kam hoga.

Is chapter mein teen sawal hain. Program start se run tak kaise jaata hai? JDK, JRE, aur JVM alag cheezein kyun hain? Variable aur data type ka matlab kya hai jab aap number, text, ya haan/na store karte ho?

Main examples chhote rakhunga. Har program ek poori file hai. Usme `main` method hai, taaki aap copy karke chala sako. Output neeche likha hai. Pehle khud socho, phir match karo.

Backend job mein yahi base baar baar aata hai. API ka code bhi class mein hota hai. Database ka number bhi kisi na kisi type mein store hota hai. Isliye yeh chapter boring mat samajhna. Yahan ki galti baad mein badi error ban jaati hai.

## 1. Java program kaise chalta hai

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: har passenger ke liye ek ticket program chalata hai.
en: IRCTC runs one ticket flow per passenger. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Program kaise chalta hai
subtitle: Jaise IRCTC ek ticket ko compile karke chalaaye
nodes: Source | Bytecode | JVM
captions: .java | .class | run
pill: ok | ticket printed
step: 1. File likhi | Passenger ka data source file mein hai | focus: 0
step: 2. Bytecode | javac aapki .java file ko bytecode mein compile karta hai. Woh .class file hai, aur koi bhi JVM use chala sakti hai. | focus: 1
step: 3. JVM chalaati hai | Bytecode se ticket print hoti hai | focus: 2
:::

### 1.1 Aap ek .java file likhte ho

:::steps
title: Aap ek .java file likhte ho
subtitle: Jaise Aap ek .java file likhte ho ko chhote example se trace karo
nodes: .java | public | HelloJava | HelloJava.java
captions: shuru | check | result | edge
pill: ok | trace
step: 1. .java | Source code ek text file hai. | focus: 0
step: 2. public | Class ka naam aur file ka naam same hona chahiye jab class ho. | focus: 1
step: 3. HelloJava | Aap Notepad, VS Code, ya IntelliJ mein likh sakte ho. | focus: 2
step: 4. HelloJava.java | Tool badalta hai, rule nahi badalta. | focus: 3
:::

Source code ek text file hai. Naam `.java` pe khatam hota hai. Andar ek class hoti hai. Class ka naam aur file ka naam same hona chahiye jab class `public` ho. `HelloJava` class `HelloJava.java` file mein rahegi.

Aap Notepad, VS Code, ya IntelliJ mein likh sakte ho. Tool badalta hai, rule nahi badalta. File ke andar words hote hain jo Java samajhta hai: `class`, `public`, `static`, `void`. In words ko keyword kehte hain. Inka matlab fixed hai. Aap inhe variable ka naam nahi bana sakte.

### 1.2 javac bytecode banata hai

:::steps
title: javac bytecode banata hai
subtitle: Jaise javac bytecode banata hai ko chhote example se trace karo
nodes: javac | .class | HelloJava.class | .java
captions: shuru | check | result | edge
pill: ok | trace
step: 1. javac | Woh aapki file padhta hai. | focus: 0
step: 2. .class | Agar likhai galat hai, to error deta hai aur file nahi banata. | focus: 1
step: 3. HelloJava.class | Agar likhai sahi hai, to ban jaati hai. | focus: 2
step: 4. .java | file ke andar bytecode hota hai. | focus: 3
:::

`javac` compiler hai. Woh aapki file padhta hai. Agar likhai galat hai, to error deta hai aur `.class` file nahi banata. Agar likhai sahi hai, to `HelloJava.class` ban jaati hai.

`.class` file ke andar bytecode hota hai. Yeh na pure English hai, na machine ka private code. Yeh beech ka form hai. Isliye same `.class` file Windows pe bhi chal sakti hai aur Linux pe bhi, jab dono pe JVM ho.

Yaad rakho: `.java` aap padhte ho. `.class` JVM padhti hai. Dono ko ek mat samajhna.

### 1.3 JVM bytecode chalaati hai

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

## 2. JDK, JRE, aur JVM

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek baar compile kiya hua program kai machines pe chalta hai, har machine apni runtime laati hai.
en: Uber compiles a program once and run it on many machines, each with its own runtime. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Ek baar likho, kahin bhi chalao
subtitle: Jaise Uber ek build ko kai machines pe chalaaye
nodes: Source | Bytecode | Kai machines
captions: JDK compile | same .class | har JVM
pill: ok | same program
step: 1. JDK compile karti hai | Source se ek bytecode banti hai | focus: 0
step: 2. Har machine ki JVM | Alag OS, wahi .class file chalti hai | focus: 1
step: 3. Kai machines | Har machine apni JVM laati hai. Wahi .class file un sab pe chalti hai. | focus: 2
:::

### 2.1 JVM kya karti hai

:::steps
title: JVM kya karti hai
subtitle: Jaise JVM kya karti hai ko chhote example se trace karo
nodes: .class | JVM | kya | karti
captions: shuru | check | result | edge
pill: ok | trace
step: 1. .class | JVM ek program hai jo bytecode chalaati hai. | focus: 0
step: 2. JVM | Java ka bada wada yahi hai: aap ek baar compile karo, JVM jahan hai wahan chalao. | focus: 1
step: 3. kya | Is wade ko "write once, run anywhere" kehte hain. | focus: 2
step: 4. karti | Sach yeh hai ki JVM har OS ke liye alag hoti hai, lekin aapka file same rehta hai. | focus: 3
:::

JVM ek program hai jo bytecode chalaati hai. Java ka bada wada yahi hai: aap ek baar compile karo, JVM jahan hai wahan chalao. Is wade ko "write once, run anywhere" kehte hain. Sach yeh hai ki JVM har OS ke liye alag hoti hai, lekin aapka `.class` file same rehta hai.

JVM memory bhi sambhalti hai. Objects heap pe bante hain. Method calls stack pe jaate hain. Woh detail baad ke chapter mein hai. Abhi itna kaafi hai: JVM runner hai, compiler nahi.

### 2.2 JRE kya hai

:::steps
title: JRE kya hai
subtitle: Jaise JRE kya hai ko chhote example se trace karo
nodes: java.lang | java.util | JRE | kya
captions: shuru | check | result | edge
pill: ok | trace
step: 1. java.lang | JRE ka matlab Java Runtime Environment. | focus: 0
step: 2. java.util | Iske andar JVM hoti hai, aur libraries hoti hain jinpe aapka program depend karta hai. | focus: 1
step: 3. JRE | java.lang, java.util jaise packages isi runtime ke saath aate hain. | focus: 2
step: 4. kya | JRE se aap program chala sakte ho. | focus: 3
:::

JRE ka matlab Java Runtime Environment. Iske andar JVM hoti hai, aur libraries hoti hain jinpe aapka program depend karta hai. `java.lang`, `java.util` jaise packages isi runtime ke saath aate hain. JRE se aap program **chala** sakte ho. Naya program **compile** karne ka tool JRE ka main kaam nahi hai.

### 2.3 JDK kya hai

:::steps
title: JDK kya hai
subtitle: Jaise JDK kya hai ko chhote example se trace karo
nodes: javac | HelloJava.java | JDK | kya
captions: shuru | check | result | edge
pill: ok | trace
step: 1. javac | JDK ka matlab Java Development Kit. | focus: 0
step: 2. HelloJava.java | Iske andar JRE hota hai, aur bhi hota hai. | focus: 1
step: 3. JDK | Debugger aur jar tool bhi isi family mein aate hain. | focus: 2
step: 4. kya | Aap seekh rahe ho, isliye aapko JDK chahiye. | focus: 3
:::

JDK ka matlab Java Development Kit. Iske andar JRE hota hai, aur `javac` bhi hota hai. Debugger aur jar tool bhi isi family mein aate hain. Aap seekh rahe ho, isliye aapko JDK chahiye. Sirf JRE se aap `HelloJava.java` compile nahi kar paoge.

Socho ek kitchen. JVM gas burner hai, jo khaana pakata hai. JRE kitchen hai, jisme burner aur bartan hain. JDK poora ghar hai, jisme kitchen bhi hai aur recipe likhne ki table bhi. Aap recipe likh rahe ho, isliye poora ghar chahiye.

### 2.4 Machine pe kya hona chahiye

Java 21 LTS ek accha target hai. Is site ke examples Java 21 pe check hue hain. Version dekhne ke liye terminal mein `java -version` aur `javac -version` chalao. Dono ka number pass-paas hona chahiye. Agar `java` chal raha hai aur `javac` nahi, to shayad sirf runtime hai, development kit nahi.

> Yaad rakho: code likhna hai to JDK. Code sirf chalana hai to runtime kaafi hai. Seekhne wale ke laptop pe JDK hona chahiye.

## 3. Pehla program: class aur main

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ticket screen ek public class se shuru ho hai, jisme main pehli line chalaaye.
en: Google Maps starts a ticket screen from one public class whose main method prints the first line. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Class aur main
subtitle: Jaise Google Maps ticket class ka main chalaaye
nodes: Public class | main | Printed line
captions: file name | entry | output
pill: ok | line printed
step: 1. Naam milta hai | File aur public class ka naam same hota hai | focus: 0
step: 2. JVM main se aati hai | Pehli ticket line usi method se print hoti hai | focus: 1
step: 3. Printed line | "Class aur main" mein Printed line aakhri stop hai, main ke baad. Neeche likha "output" batata hai ki is stop pe kya dekhna hai: Printed line ka matlab yahan output hai. | focus: 2
:::

### 3.1 Class yahan kya hai

:::steps
title: Class yahan kya hai
subtitle: Jaise Class yahan kya hai ko chhote example se trace karo
nodes: public class HelloJava | public | java | main
captions: shuru | check | result | edge
pill: ok | trace
step: 1. public class HelloJava | Is chapter mein class ko sirf program ka dabba samjho. | focus: 0
step: 2. public | Poora OOP agle chapters mein hai. | focus: 1
step: 3. java | Dabbe ka naam file ke naam se match karta hai. | focus: 2
step: 4. main | ka matlab hai yeh class file ke bahar se bhi dikhe. | focus: 3
:::

`public class HelloJava` ek type ka naam hai. Is chapter mein class ko sirf program ka dabba samjho. Poora OOP agle chapters mein hai. Dabbe ka naam file ke naam se match karta hai. `public` ka matlab hai yeh class file ke bahar se bhi dikhe. `java` command isi public class ko dhundhti hai.

Ek file mein ek hi public class rakhna. Warna compiler error dega. Chhoti helper class baad mein same file mein ho sakti hai, lekin woh public nahi hogi. Abhi ek file, ek public class, ek `main`.

### 3.2 main method ka shape

:::steps
title: main method ka shape
subtitle: Jaise main method ka shape ko chhote example se trace karo
nodes: public static void main(Stri | public | static | new
captions: shuru | check | result | edge
pill: ok | trace
step: 1. public static void main(Stri | JVM isi signature ko dhundhti hai. | focus: 0
step: 2. public | - taaki JVM is method ko call kar sake. | focus: 1
step: 3. static | - taaki object banaye bina method chale. | focus: 2
step: 4. new | ka matlab hai: class se juda hua, object se nahi. | focus: 3
:::

`public static void main(String[] args)` ek fixed shape hai. JVM isi signature ko dhundhti hai.

- `public` taaki JVM is method ko call kar sake.
- `static` taaki object banaye bina method chale. Aapne abhi `new` nahi seekha. `static` ka matlab hai: class se juda hua, object se nahi.
- `void` ka matlab hai yeh method koi value return nahi karta. Woh sirf kaam karta hai, jaise print.
- `String[] args` woh words hain jo aap command ke baad de sakte ho. Is chapter mein hum unhe use nahi karte, lekin parameter hataoge to JVM `main` nahi maanti.

`System.out.println` ek line print karta hai aur cursor ko agle line pe le jaata hai. `print` bina `ln` ke cursor ko usi line pe rakhta hai. Shuru mein `println` use karo, taaki output padhna aasaan ho.

### 3.3 Compile error ko padhna

Agar aap semicolon bhool jao, compiler line number batata hai. Us number pe jao. Poori file mat hatao. Ek chhoti galti hoti hai: galat bracket, galat naam, ya `String` ko `string` likh dena. Java case-sensitive hai. `Main` aur `main` alag hain. `System` capital S ke bina nahi chalta.

Jab program chal jaye, tab ek value badal kar phir se compile karo. Yeh habit aage kaam aayegi. Sirf padhne se haath ko yaad nahi rehta.

## 4. Variables

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ticket seats aur fare ko alag named boxes mein rakhta hai.
en: Zomato keeps seats and fare in separate named boxes on one ticket. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Ticket ke named boxes
subtitle: Jaise Zomato seats aur fare alag boxes mein rakhe
nodes: Seats | Fare | Total
captions: int box | int box | product
pill: ok | total stored
step: 1. Declare | Har box ka type aur naam pehle likha jaata hai | focus: 0
step: 2. Assign | Nayi value usi box mein purani value ki jagah aati hai | focus: 1
step: 3. Total | "Ticket ke named boxes" mein Total aakhri stop hai, Fare ke baad. Neeche likha "product" batata hai ki is stop pe kya dekhna hai: Total ka matlab yahan product hai. | focus: 2
:::

### 4.1 Declare aur assign

:::steps
title: Declare aur assign
subtitle: Jaise Declare aur assign ko chhote example se trace karo
nodes: int | cups | 3 | =
captions: shuru | check | result | edge
pill: ok | trace
step: 1. int | Variable ek naam hai jispe value rakhi hai. | focus: 0
step: 2. cups | Pehle type batao, phir naam, phir value. | focus: 1
step: 3. 3 | Yeh maths wala "barabar" nahi hai. | focus: 2
step: 4. = | Yeh "daalne" ka sign hai. | focus: 3
:::

Variable ek naam hai jispe value rakhi hai. Pehle type batao, phir naam, phir value.

```text
int cups = 3;
```

`int` type hai. `cups` naam hai. `3` value hai. `=` assign karta hai. Yeh maths wala "barabar" nahi hai. Yeh "daalne" ka sign hai. Baad mein aap `cups = 4` likh sakte ho. Purani value hatt jaati hai.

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

### 4.2 Naam rakhne ke rules

:::steps
title: Naam rakhne ke rules
subtitle: Jaise Naam rakhne ke rules ko chhote example se trace karo
nodes: _ | $ | 2ndOrder | order2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. _ | Naam letter, _, ya $ se shuru ho sakta hai. | focus: 0
step: 2. $ | Number se shuru nahi ho sakta. | focus: 1
step: 3. 2ndOrder | Java mein aam taur pe camelCase use hota hai: pehla word chhota, baad ke words ka pehla letter bada. | focus: 2
step: 4. order2 | Class ka naam PascalCase mein hota hai: TeaOrder. | focus: 3
:::

Naam letter, `_`, ya `$` se shuru ho sakta hai. Number se shuru nahi ho sakta. `2ndOrder` galat hai. `order2` sahi hai. Beech mein space nahi. `order total` galat hai. `orderTotal` sahi hai.

Java mein aam taur pe camelCase use hota hai: pehla word chhota, baad ke words ka pehla letter bada. `teaPrice`, `cupCount`. Class ka naam PascalCase mein hota hai: `TeaOrder`. Variable aur class ko same style mat do. Padhte waqt farak dikhna chahiye.

Naam short magar sachcha rakho. `x` tab theek hai jab woh loop ka index ho. Price ke liye `x` mat likho. Aap khud kal bhool jaoge.

### 4.3 Ek variable ek type pakadta hai

`int cups = 3.5` compile nahi hoga. `int` poora number hai. `3.5` poora nahi hai. Java aapse clearly bolne ko kehta hai. Woh chup chap kaat ke `3` nahi bana deta, kyunki woh data ki chori hoti.

Aap type badal nahi sakte usi variable ka. `int cups` baad mein `String` nahi ban sakta. Naya variable banao. Yeh strictness baad mein bugs kam karti hai. Jab koi method `int` maangta hai aur aap text bhejte ho, compiler turant rok deta hai.

Local variable method ke andar hota hai. Usse method ke bahar nahi padh sakte. `main` ke andar `cups` sirf `main` ke liye hai. Doosri method use tab tak nahi dekh sakti jab tak aap use parameter ki tarah bhejo na. Methods agle chapter ka topic hai. Abhi itna jaan lo: variable ki zindagi us block tak hai jahan woh likha hai.

## 5. Data types

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ticket count, naam, aur paid flag alag types mein rakhta hai.
en: Swiggy stores a seat count, a passenger name, and a paid flag in different types. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Ticket pe alag types
subtitle: Jaise Swiggy count, naam, aur paid flag alag rakhe
nodes: Count | Name | Paid flag
captions: int | String | boolean
pill: ok | types fit
step: 1. Poora number | Seat count int box mein rehta hai | focus: 0
step: 2. Text aur flag | Naam String hai, paid true ya false hai | focus: 1
step: 3. Paid flag | "Ticket pe alag types" mein Paid flag aakhri stop hai, Name ke baad. Neeche likha "boolean" batata hai ki is stop pe kya dekhna hai: Paid flag ka matlab yahan boolean hai. | focus: 2
:::

### 5.1 Eight primitive types

:::steps
title: Eight primitive types
subtitle: Jaise Eight primitive types ko chhote example se trace karo
nodes: int | double | boolean | long
captions: shuru | check | result | edge
pill: ok | trace
step: 1. int | Primitive type seedha value rakhta hai, object ka address nahi. | focus: 0
step: 2. double | Java mein aath primitive types hain. | focus: 1
step: 3. boolean | Roz ke code mein int, double, boolean, aur kabhi long bahut aate hain. | focus: 2
step: 4. long | Baaki ko pehchaan lo, taaki error padh sako. | focus: 3
:::

Primitive type seedha value rakhta hai, object ka address nahi. Java mein aath primitive types hain. Roz ke code mein `int`, `double`, `boolean`, aur kabhi `long` bahut aate hain. Baaki ko pehchaan lo, taaki error padh sako.

| Type | Example | Kya rakhta hai |
| --- | --- | --- |
| byte | 12 | chhota integer, -128 se 127 |
| short | 240 | thoda bada integer |
| int | 1500 | aam integer, default choice |
| long | 1400000000L | bahut bada integer, `L` lagao |
| float | 18.0f | decimal, `f` lagao |
| double | 99.5 | decimal, default choice |
| char | 'A' | ek character, single quotes |
| boolean | true | sirf true ya false |

`long` literal pe `L` isliye hai kyunki number pehle `int` maana jaata hai. `float` pe `f` isliye hai kyunki decimal pehle `double` maana jaata hai. Yeh chhoti suffix baad mein "incompatible types" error se bachati hai.

Integer types (`byte`, `short`, `int`, `long`) mein point nahi hota. Paisa agar aap `double` mein rakho ge to kabhi `0.1 + 0.2` exact nahi dikhega. Is course ke shuru mein price ko `int` rupaye mein rakho. Decimal tab lo jab sach mein zaroori ho, aur usse `double` banao.

### 5.2 String aur null

:::steps
title: String aur null
subtitle: Jaise String aur null ko chhote example se trace karo
nodes: String | "Abhishek" | char | 'A'
captions: shuru | check | result | edge
pill: ok | trace
step: 1. String | Isliye text object hota hai. | focus: 0
step: 2. "Abhishek" | Double quotes use hote hain: "Abhishek". | focus: 1
step: 3. char | Single quotes sirf ke liye hain. | focus: 2
step: 4. 'A' | ka matlab hai: variable hai, lekin woh kisi object ko point nahi karta. | focus: 3
:::

`String` primitive nahi hai. Yeh ek class hai. Isliye text object hota hai. Double quotes use hote hain: `"Abhishek"`. Single quotes sirf `char` ke liye hain. `'A'` ek character hai. `"A"` ek String hai. Dono same nahi.

`String name = null` ka matlab hai: variable hai, lekin woh kisi object ko point nahi karta. Yeh empty string `""` nahi hai. Empty string ek object hai jiski length 0 hai. `null` pe aap `.length()` call karoge to program crash karega. `NullPointerException` aayega. Isliye `null` ko "khali text" mat kaho.

Reference type ka variable address rakhta hai. Primitive value khud rakhta hai. Yeh farak OOP chapter mein phir aayega. Abhi table yaad rakho: numbers aur `boolean` aur `char` primitive hain. `String` reference hai.

### 5.3 Ek program jo types print kare

:::steps
title: Ek program jo types print kare
subtitle: Jaise Ek program jo types print kare ko chhote example se trace karo
nodes: char | A | boolean | true
captions: shuru | check | result | edge
pill: ok | trace
step: 1. char | Neeche har primitive aur ek String print ho raha hai. | focus: 0
step: 2. A | Output mein quotes nahi aate. | focus: 1
step: 3. boolean | dikhta hai kyunki point ke baad zero bhi dikha deta hai jab value whole ho. | focus: 2
step: 4. true | Expected output Is program ko compile karke chalao. | focus: 3
:::

Neeche har primitive aur ek String print ho raha hai. Output mein quotes nahi aate. `char` sirf `A` dikhta hai. `boolean` `true` dikhta hai. `float` `18.0` dikhta hai kyunki `println` point ke baad zero bhi dikha deta hai jab value whole ho.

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

Is program ko compile karke chalao. Phir `paid` ko `false` karke phir chalao. Phir `name` ko `null` karke dekho. Print `null` likhega, crash nahi karega, kyunki `println` null ko handle kar leta hai. Method call `name.length()` crash karega. Dono ko try karna, lekin `length` wali line ko comment mein rakhna jab tak aap exception chapter na padh lo. Comment `//` se shuru hota hai. Compiler us line ko ignore karta hai.

## Summary

- **1. Java program kaise chalta hai.** Class ka naam aur file ka naam same hona chahiye jab class `public` ho.
- **2. JDK, JRE, aur JVM.** JVM ek program hai jo bytecode chalaati hai.
- **3. Pehla program: class aur main.** `public class HelloJava` ek type ka naam hai.
- **4. Variables.** Variable ek naam hai jispe value rakhi hai.
- **5. Data types.** Primitive type seedha value rakhta hai, object ka address nahi.
- code likhna hai to JDK. Code sirf chalana hai to runtime kaafi hai. Seekhne wale ke laptop pe JDK hona chahiye.
## Practice Questions

1. `.java` file aur `.class` file mein farak kya hai, aur kaun si file JVM chalaati hai?

:::answer
**Jawab:** `.java` file woh text hai jo aap khud likhte ho. `.class` file us text ka bytecode hai, aur JVM wahi `.class` file chalati hai.

1. `HelloJava.java` kholo. Andar `public class HelloJava` likha hai. Source ka matlab hai woh program jo aap padh sakte ho.
2. `javac HelloJava.java` us text ko padhta hai. Koi rule toota to compiler ruk jaata hai aur `.class` file banati hi nahi.
3. Likhai theek ho to `HelloJava.class` ban jaati hai. Bytecode ka matlab hai chhoti instructions jo JVM samajhti hai. Yeh aapka original text nahi hota.
4. `java HelloJava` JVM start karta hai. JVM `HelloJava.class` load karti hai aur `main` chalati hai. Woh `.java` file dubara nahi kholti.

**Edges:** Khali file mein class nahi hoti, isliye compile ruk jaata hai. `.class` bina `main` ke ban sakti hai, par `java` command ko start karne ka method nahi milta. Public class ka naam file ke naam se alag ho to compiler file ko reject kar deta hai.
:::

2. Aapke laptop pe program likhna hai. JDK chahiye ya sirf JRE? Kyun?

:::answer
**Jawab:** Naya program likhna hai to JDK chahiye. Sirf JRE se `javac` nahi milta, isliye `HelloJava.java` compile nahi hogi.

1. JRE ka matlab Java Runtime Environment hai: JVM aur libraries, taaki pehle se bani `.class` chal sake.
2. JDK ka matlab Java Development Kit hai. Uske andar wahi runtime hota hai, aur `javac` compiler bhi hota hai.
3. Aap laptop pe source likhte ho. Us source ko bytecode mein badalne wala command `javac` hai. Yeh command JDK ke saath aata hai.
4. Sirf JRE ho to `java` mil sakta hai aur `javac` nahi. Bina `.class` ke JVM ke paas chalane ko kuch hai hi nahi.

**Edges:** Kisi aur machine pe sirf pehle se compiled `.class` chalani ho to runtime kaafi hai. Aapka naya code, chahe ek hi line ka ho, compile ke liye JDK maangta hai. `javac` PATH pe na ho to command "not found" aata hai. Yeh program ki galti nahi hai.
:::

3. `int order = 10.5;` compile kyun nahi hota?

:::answer
**Jawab:** `10.5` mein point hai, isliye yeh `double` literal hai. `int` sirf poora number rakhta hai, isliye `int order = 10.5;` compile nahi hota.

1. `order` ka type `int` hai. Is box mein sirf poora number baithta hai, jaise `10` ya `11`.
2. `10.5` ka matlab das aur aadha hai. Java is number ko `double` maanti hai. `double` point wala number hai.
3. Aadha hissa `int` box mein seedha nahi ja sakta. Java us aadhe hisse ko chupchaap nahi hataati. Compiler error dekar ruk jaata hai, program chalta hi nahi.
4. Point rakhna ho to type badlo: `double order = 10.5;`. Poora number chahiye ho to `int order = 10;` likho.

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

**Edges:** `int order = 10;` chal jaata hai. `int order = 10.0;` phir bhi fail hota hai, kyunki `10.0` bhi `double` hai. `int` kabhi `null` nahi hota. Bahut bada number jo `int` ki limit se bahar ho, alag compile error hai.
:::

4. Variable ka naam `2ndOrder` allowed kyun nahi hai? Ek sahi naam likho.

:::answer
**Jawab:** `2ndOrder` digit `2` se shuru hota hai, aur Java naam ko digit se shuru nahi hone deti. Sahi naam `order2` hai.

1. Compiler naam ka pehla character dekhta hai. Letter, `_`, ya `$` se shuruat allowed hai.
2. `2` ek digit hai. `2ndOrder` pe compiler ruk jaata hai, kyunki yeh naam nahi, number jaisa token lagta hai.
3. `order2` letter `o` se shuru hota hai. Baad ka `2` allowed hai. Beech mein space nahi hai.

```java BasNameAnswer.java run
public class BasNameAnswer {
    public static void main(String[] args) {
        // order2 starts with a letter, so the digit may sit later
        int order2 = 2;
        System.out.println(order2);
    }
}
```

**Expected output**

```output
2
```

**Edges:** `_order` aur `$order` compile ho jaate hain, par aam program mein unhe chhodo. `order total` space ki wajah se do tukde ban jaata hai. Ek akshar ka naam `n` allowed hai. `class` ya `int` naam nahi ban sakte, kyunki woh keywords hain.
:::

5. `String city = null` aur `String city = ""` same kyun nahi hain?

:::answer
**Jawab:** `null` ka matlab hai `city` kisi String object ko point nahi karti. `""` ek asli object hai jiske andar zero characters hain.

1. `String city = null` reference box ko khali chhodta hai. Reference ka matlab hai object tak pahunchne wala pata. Yahan pata hai hi nahi.
2. `String city = ""` ek object banata hai. Us object ki length `0` hai. Yeh khali text hai, missing text nahi.
3. `println` missing reference ko word `null` likh deta hai aur crash nahi karta. `"".length()` number `0` deta hai.
4. `null` pe `.length()` call karoge to `NullPointerException` aayegi, kyunki call ke liye object chahiye.

```java BasCityAnswer.java run
public class BasCityAnswer {
    public static void main(String[] args) {
        // null prints as the word null; the empty string has length 0
        String missing = null;
        String blank = "";
        System.out.println(missing);
        System.out.println(blank.length());
    }
}
```

**Expected output**

```output
null
0
```

**Edges:** Sirf ek space `" "` length `1` hai, empty nahi. `int` mein `null` likh hi nahi sakte. Do alag variables dono `""` pakad sakte hain. Farak yeh nahi ki letters alag hain. Farak yeh hai ki ek taraf object hai aur doosri taraf koi object nahi.
:::

6. `java HelloJava` command mein `.class` kyun nahi likhte?

:::answer
**Jawab:** `java` command class ka naam maangti hai, file ka suffix nahi. Aap `HelloJava` likhte ho, aur JVM khud `HelloJava.class` dhoondh leti hai.

1. Compile ke baad disk pe file ka naam `HelloJava.class` hota hai.
2. Run command `java HelloJava` hai. Pehla word tool hai. Doosra word class ka naam hai.
3. `.class` laga doge to JVM us poore text ko class ka naam maan legi, jaise naam hi `HelloJava.class` ho. Aisi class nahi hoti, isliye error aata hai.
4. `.java` bhi mat lagana. Run time pe source file nahi, class ka naam chahiye.

**Edges:** Galat folder se command chalaoge to class missing lagegi, chahe file kisi aur folder mein ho. Public class ka naam file se alag ho to compile hi nahi hota. Package ho to naam `com.example.HelloJava` jaisa hota hai, phir bhi command pe `.class` nahi likhte.
:::

## Assignment

`MyIntro.java` likho. Teen variables banao: `String name`, `String city`, aur `int months`. Apna naam, sheher, aur kitne months se Java dekh rahe ho, yeh values do. Teen `println` se teen line print karo.

Example shape, values apni hon:

```text
Abhishek
Bengaluru
6
```

Rules:

- File ka naam aur public class ka naam same rakho.
- `main` method ka shape wahi rakho jo is chapter mein hai.
- Price ya months ko `int` mein rakho, String mein nahi.
- Program compile ho aur teen line de.

Bonus: ek `boolean remote` add karo aur usse bhi print karo. `true` ya `false` dono chalenge, bas type sahi ho.

## Q&A

:::qa
JDK, JRE, aur JVM mein farak kya hai?
---
JVM woh machine hai jo bytecode chalaati hai. JRE us runtime ka package hai: JVM plus libraries, taaki program chal sake. JDK usse bada hai: usme JRE hai aur `javac` compiler bhi hai.

Interview mein ek line kaafi hai: JDK se aap banate ho, JRE se chalte ho, JVM actually run karti hai. Aaj kal install karte waqt aap JDK hi loge, kyunki uske andar runtime bhi aa jaata hai.
:::

:::qa
Java source code seedha CPU kyun nahi chalta?
---
CPU ko usi machine ka machine code chahiye. Java ka source text hai. Compiler us text ko bytecode banata hai. JVM us bytecode ko us CPU ke hisaab se chalaati hai.

Isliye aap Windows pe compile karke Linux pe chala sakte ho, jab Linux pe sahi JVM ho. Portability JVM ki wajah se hai, isliye nahi ki CPU Java padh leta hai.
:::

:::qa
public static void main(String[] args) ka har hissa kya kehta hai?
---
`public` method ko bahar se call hone deta hai. JVM bahar se hi call karti hai. `static` ka matlab hai object banaye bina method chale. `void` ka matlab hai koi return value nahi. `main` woh naam hai jo JVM dhundhti hai. `String[] args` command line ke extra words hain.

Naam `Main` kar doge to program compile ho sakta hai, lekin `java` command use start nahi karegi. Case matter karta hai.
:::

:::qa
Primitive type aur String mein farak kya hai?
---
Primitive seedha value rakhta hai: `int`, `double`, `boolean`, `char`, aur unke bade-chhote bhai. `String` ek object hai. Variable us object ka reference rakhta hai.

Isliye text double quotes mein hota hai aur `null` ho sakta hai. `int` kabhi `null` nahi hota. Agar aapko "number missing hai" dikhana ho, to baad mein wrapper class `Integer` aati hai. Abhi `int` ko hamesha ek number do.
:::

:::qa
null aur empty string mein farak kya hai?
---
`null` ka matlab hai reference kisi object pe nahi hai. `""` ek asli String object hai jiski length zero hai. `null` pe `.length()` call karna `NullPointerException` hai. Empty string pe `.length()` zero deta hai.

Form mein user ne kuch nahi likha, yeh aksar empty string hota hai. Database mein value gayab hai, yeh aksar `null` hota hai. Dono ko ek `if` se mat milao jab tak aap dono cases jaan ke handle na karo.
:::

:::qa
Variable declare karte waqt type kyun likhna padta hai?
---
Type compiler ko batati hai is naam mein kya aa sakta hai. `int cups` mein aap baad mein text nahi daal sakte. Yeh galti program chalne se pehle pakdi jaati hai, customer ke saamne nahi.

Java statically typed hai. Python jaise languages mein naam baad mein doosri cheez ban sakta hai. Java mein nahi. Shuru mein yeh zyada likhai lagti hai. Backend code mein yeh zyada suraksha deti hai, kyunki method ka contract clear hota hai.
:::
