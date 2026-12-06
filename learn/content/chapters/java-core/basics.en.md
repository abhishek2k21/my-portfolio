---
title: Basics
slug: basics
section: java-core
description: How a Java program runs, how the JDK, JRE, and JVM differ, and how variables and data types store numbers, text, and yes or no.
tags: [jvm, jdk, jre, variables, data-types]
---

## Introduction

Java is a language, but your computer does not read a `.java` file directly. You write source code. `javac` turns that source into bytecode. The JVM runs the bytecode. Hold those three steps in mind and the later chapters stay much clearer.

This chapter answers three questions. How does a program travel from the start of the file to a running process? Why are the JDK, the JRE, and the JVM separate things? What do a variable and a data type mean when you store a number, a piece of text, or a yes or no?

The examples stay small. Each program is a complete file, and each one has a `main` method, so you can copy it and run it. The output sits underneath. Work out the result yourself, then match it with the printed lines.

The same base shows up again and again in backend work. API code still lives inside a class. A number that comes back from a database still sits in some type. Treat this chapter as the floor everything else stands on. A slip here grows into a large error later.

## 1. How a Java program runs

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: har passenger ke liye ek ticket program chalata hai.
en: IRCTC runs one ticket flow per passenger. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: How the program runs
subtitle: Like IRCTC compiling a ticket and running it
nodes: Source | Bytecode | JVM
captions: .java | .class | run
pill: ok | ticket printed
step: 1. File written | The passenger data sits in the source file | focus: 0
step: 2. Bytecode | javac compiles your .java file into bytecode, a .class file that any JVM can run. | focus: 1
step: 3. JVM runs it | The ticket line prints from the bytecode | focus: 2
:::

### 1.1 You write a .java file

:::steps
title: You write a .java file
subtitle: Like a worked trace of You write a .java file
nodes: .java | public | HelloJava | HelloJava.java
captions: start | check | result | edge
pill: ok | trace
step: 1. .java | Source code is a text file. | focus: 0
step: 2. public | Inside it there is a class. | focus: 1
step: 3. HelloJava | When the class is public, the class name and the file name must match. | focus: 2
step: 4. HelloJava.java | The HelloJava class lives in the file HelloJava.java. | focus: 3
:::

Source code is a text file. The name ends in `.java`. Inside it there is a class. When the class is `public`, the class name and the file name must match. The `HelloJava` class lives in the file `HelloJava.java`.

You can write that file in Notepad, in VS Code, or in IntelliJ. The tool can change. The rule stays. Inside the file there are words Java already understands: `class`, `public`, `static`, `void`. Those words are keywords. Their meaning is fixed. You cannot use one of them as a variable name.

### 1.2 javac produces bytecode

:::steps
title: javac produces bytecode
subtitle: Like a worked trace of javac produces bytecode
nodes: javac | .class | HelloJava.class | .java
captions: start | check | result | edge
pill: ok | trace
step: 1. javac | When the writing is wrong, it reports an error and skips the file. | focus: 0
step: 2. .class | When the writing is right, it creates HelloJava.class. | focus: 1
step: 3. HelloJava.class | Bytecode is a middle form. | focus: 2
step: 4. .java | It sits between the source text you wrote and the private code of one particular machine. | focus: 3
:::

`javac` is the compiler. It reads your file. When the writing is wrong, it reports an error and skips the `.class` file. When the writing is right, it creates `HelloJava.class`.

A `.class` file holds bytecode. Bytecode is a middle form. It sits between the source text you wrote and the private code of one particular machine. That middle form is why the same `.class` file can run on Windows and on Linux, as long as both machines have a JVM.

Keep the two files apart in your head. You read `.java`. The JVM reads `.class`.

### 1.3 The JVM runs the bytecode

JVM means Java Virtual Machine. It takes the `.class` file and runs those instructions on your operating system. The command `java HelloJava` tells the JVM to start the `main` method of that class.

The program below prints two lines. The first line is a greeting. The second line only reports that the program reached `main`.

```java HelloJava.java run
public class HelloJava {
    public static void main(String[] args) {
        // The program starts here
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

In the terminal the commands go in this order. Compile first, then run. On the run command, write only the class name. Leave `.java` and `.class` off that second command.

```bash
javac HelloJava.java
java HelloJava
```

When `javac` cannot be found, the JDK is missing, or it is missing from `PATH`. The next section separates those three names.

## 2. The JDK, the JRE, and the JVM

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: ek baar compile kiya hua program kai machines pe chalta hai, har machine apni runtime laati hai.
en: Uber compiles a program once and run it on many machines, each with its own runtime. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Write once, run anywhere
subtitle: Like Uber running one build on many machines
nodes: Source | Bytecode | Many machines
captions: write once | one .class | each runtime
pill: ok | same program
step: 1. Compile once | The JDK turns the source into one bytecode file | focus: 0
step: 2. Run on each machine | Each operating system brings its own JVM and runs that same file | focus: 1
step: 3. Many machines | Each machine brings its own JVM. The same .class file runs on every one of them. | focus: 2
:::

### 2.1 What the JVM does

:::steps
title: What the JVM does
subtitle: Like a worked trace of What the JVM does
nodes: .class | What | the | JVM
captions: start | check | result | edge
pill: ok | trace
step: 1. .class | The JVM is a program that runs bytecode. | focus: 0
step: 2. What | Java's large promise is this: compile once, then run wherever a JVM is present. | focus: 1
step: 3. the | People call that promise "write once, run anywhere". | focus: 2
step: 4. JVM | The honest detail is that each operating system has its own JVM, while your file stays the same file. | focus: 3
:::

The JVM is a program that runs bytecode. Java's large promise is this: compile once, then run wherever a JVM is present. People call that promise "write once, run anywhere". The honest detail is that each operating system has its own JVM, while your `.class` file stays the same file.

The JVM also looks after memory. Objects are created on the heap. Method calls go onto the stack. That detail belongs to a later chapter. For now, this is enough: the JVM is the runner. The compiler is a separate tool.

Google ships one compiled program to many machines and let each machine's runtime execute it. The picture above is that idea. It is a way to see the promise, and it is a teaching picture of the JVM.

### 2.2 What the JRE is

:::steps
title: What the JRE is
subtitle: Like a worked trace of What the JRE is
nodes: java.lang | java.util | What | the
captions: start | check | result | edge
pill: ok | trace
step: 1. java.lang | JRE means Java Runtime Environment. | focus: 0
step: 2. java.util | Inside it you get the JVM, and you get the libraries your program depends on. | focus: 1
step: 3. What | Packages such as and arrive with that runtime. | focus: 2
step: 4. the | With a JRE you can run a program. | focus: 3
:::

JRE means Java Runtime Environment. Inside it you get the JVM, and you get the libraries your program depends on. Packages such as `java.lang` and `java.util` arrive with that runtime. With a JRE you can **run** a program. Compiling a new program is outside the JRE's main job.

### 2.3 What the JDK is

:::steps
title: What the JDK is
subtitle: Like a worked trace of What the JDK is
nodes: javac | HelloJava.java | What | the
captions: start | check | result | edge
pill: ok | trace
step: 1. javac | JDK means Java Development Kit. | focus: 0
step: 2. HelloJava.java | Inside it you get the JRE, and you also get javac. | focus: 1
step: 3. What | The debugger and the jar tool belong to the same family. | focus: 2
step: 4. the | You are learning, so you need the JDK. | focus: 3
:::

JDK means Java Development Kit. Inside it you get the JRE, and you also get `javac`. The debugger and the jar tool belong to the same family. You are learning, so you need the JDK. A JRE alone cannot compile `HelloJava.java`.

Picture a kitchen. The JVM is the gas burner that cooks the food. The JRE is the kitchen, with the burner and the pots. The JDK is the whole house: the kitchen is there, and so is the table where you write the recipe. You are writing the recipe, so you need the whole house.

### 2.4 What should be on the machine

Java 21 LTS is a solid target. The examples on this site were checked on Java 21. To see the version, run `java -version` and `javac -version` in the terminal. The two numbers should sit close together. When `java` runs and `javac` does not, you likely have a runtime only, and the development kit is missing.

> Remember this: writing code needs the JDK. Running code needs a runtime. A learner's laptop should have the JDK.

## 3. The first program: class and main

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: ticket screen ek public class se shuru ho hai, jisme main pehli line chalaaye.
en: Google Maps starts a ticket screen from one public class whose main method prints the first line. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Class and main
subtitle: Like Google Maps starting a ticket from main
nodes: Public class | main | Printed line
captions: file name | entry | output
pill: ok | ticket line
step: 1. Names match | The public class name matches the file name | focus: 0
step: 2. JVM enters main | The first ticket line prints from that method | focus: 1
step: 3. Printed line | In "Class and main", Printed line is the last stop, after main. The note "output" is what you check on this stop: Printed line means output at this moment. | focus: 2
:::

### 3.1 What a class is here

:::steps
title: What a class is here
subtitle: Like a worked trace of What a class is here
nodes: public class HelloJava | public | java | main
captions: start | check | result | edge
pill: ok | trace
step: 1. public class HelloJava | In this chapter, treat the class as the box that holds the program. | focus: 0
step: 2. public | Full object-oriented design comes in later chapters. | focus: 1
step: 3. java | The name of the box matches the file name. | focus: 2
step: 4. main | means this class is also visible from outside the file. | focus: 3
:::

`public class HelloJava` is the name of a type. In this chapter, treat the class as the box that holds the program. Full object-oriented design comes in later chapters. The name of the box matches the file name. `public` means this class is also visible from outside the file. The `java` command looks for that public class.

Keep a single public class in one file. A second public class in the same file makes the compiler report an error. A small helper class can live in the same file later, and that helper will stay non-public. For now the shape is simple: one file, one public class, one `main`.

IRCTC puts the ticket screen in one public class and let `main` print the first line a passenger sees. The class is the box. `main` is the door the JVM opens.

### 3.2 The shape of main

:::steps
title: The shape of main
subtitle: Like a worked trace of The shape of main
nodes: public static void main(Stri | public | static | new
captions: start | check | result | edge
pill: ok | trace
step: 1. public static void main(Stri | The JVM looks for this signature. | focus: 0
step: 2. public | - public, so the JVM can call this method. | focus: 1
step: 3. static | - static, so the method runs without creating an object. | focus: 2
step: 4. new | You have not learned yet. | focus: 3
:::

`public static void main(String[] args)` is a fixed shape. The JVM looks for this signature.

- `public`, so the JVM can call this method.
- `static`, so the method runs without creating an object. You have not learned `new` yet. `static` means the method is tied to the class, and it is free of any one object.
- `void` means this method returns no value. It only does work, such as printing.
- `String[] args` holds the words you can pass after the command. This chapter leaves those words unused. Remove the parameter, and the JVM will refuse to treat the method as `main`.

`System.out.println` prints one line and moves the cursor to the next line. `print` without `ln` leaves the cursor on the same line. Use `println` at the start, so the output is easy to read.

### 3.3 Reading a compile error

When you forget a semicolon, the compiler tells you the line number. Go to that number. Leave the rest of the file in place. The mistake is usually small: a wrong bracket, a wrong name, or `String` written as `string`. Java is case-sensitive. `Main` and `main` are different names. `System` needs a capital S.

When the program runs, change one value and compile again. That habit pays off later. Reading alone does not train your hands. The compiler is the first reader of your ticket file, and the line number is the place it wants you to look.

## 4. Variables

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: ticket seats aur fare ko alag named boxes mein rakhta hai.
en: Zomato keeps seats and fare in separate named boxes on one ticket. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Named boxes on a ticket
subtitle: Like Zomato storing seats and fare apart
nodes: Seats | Fare | Total
captions: int box | int box | product
pill: ok | total stored
step: 1. Declare | Each box gets a type and a name | focus: 0
step: 2. Assign | A new value replaces the old one in that box | focus: 1
step: 3. Total | In "Named boxes on a ticket", Total is the last stop, after Fare. The note "product" is what you check on this stop: Total means product at this moment. | focus: 2
:::

### 4.1 Declare and assign

:::steps
title: Declare and assign
subtitle: Like a worked trace of Declare and assign
nodes: int | cups | 3 | =
captions: start | check | result | edge
pill: ok | trace
step: 1. int | A variable is a name that holds a value. | focus: 0
step: 2. cups | State the type first, then the name, then the value. | focus: 1
step: 3. 3 | In Java this sign puts the right-hand value into the left-hand name. | focus: 2
step: 4. = | The old value is replaced. | focus: 3
:::

A variable is a name that holds a value. State the type first, then the name, then the value.

```text
int cups = 3;
```

`int` is the type. `cups` is the name. `3` is the value. `=` assigns. In Java this sign puts the right-hand value into the left-hand name. Later you can write `cups = 4`. The old value is replaced.

In the tea-order program, cups and price are separate variables. The total is built by multiplying them. The price stays an integer, so rounding of paise stays out of this chapter.

```java TeaOrder.java run
public class TeaOrder {
    public static void main(String[] args) {
        // 3 cups, 20 rupees each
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

`total` is a new variable. It leaves `cups` and `price` unchanged. Multiplication builds a new number. The old boxes stay where they are. IRCTC keeps a seat count in one box and a fare in another, then store the product in a third box. The first two boxes still hold the numbers you put there.

### 4.2 Rules for names

:::steps
title: Rules for names
subtitle: Like a worked trace of Rules for names
nodes: _ | $ | 2ndOrder | order2
captions: start | check | result | edge
pill: ok | trace
step: 1. _ | A name can start with a letter, _, or $. | focus: 0
step: 2. $ | It cannot start with a number. | focus: 1
step: 3. 2ndOrder | A space in the middle is illegal. | focus: 2
step: 4. order2 | Everyday Java uses camelCase: the first word is lowercase, and the first letter of each later word is uppercase. | focus: 3
:::

A name can start with a letter, `_`, or `$`. It cannot start with a number. `2ndOrder` is illegal. `order2` is legal. A space in the middle is illegal. `order total` is illegal. `orderTotal` is legal.

Everyday Java uses camelCase: the first word is lowercase, and the first letter of each later word is uppercase. `teaPrice` and `cupCount` follow that shape. A class name uses PascalCase: `TeaOrder`. Give variables and classes different styles, so the difference is visible while you read.

Keep names short and honest. `x` is fine when it is a loop index. For a price, write a real name. Tomorrow you will forget what a bare `x` was supposed to mean. A seat count named `seats` still makes sense when you open the file next week.

### 4.3 One variable holds one type

`int cups = 3.5` will fail to compile. `int` is a whole number. `3.5` is a fraction. Java asks you to say so clearly. It will refuse to quietly cut the value down to `3`, because that cut would throw part of the data away.

You cannot change the type of the same variable later. An `int cups` cannot become a `String`. Create a new variable. That strictness catches bugs earlier. When a method asks for an `int` and you send text, the compiler stops you at once.

A local variable lives inside a method. Code outside that method cannot read it. `cups` inside `main` belongs only to `main`. Another method cannot see it until you send it across as a parameter. Methods are the topic of the next chapter. For now, know this: a variable lives as far as the block where it is written. The block is its whole life.

## 5. Data types

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ticket count, naam, aur paid flag alag types mein rakhta hai.
en: Swiggy stores a seat count, a passenger name, and a paid flag in different types. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Types on a ticket
subtitle: Like Swiggy keeping a count, a name, and a paid flag
nodes: Count | Name | Paid flag
captions: int | String | boolean
pill: ok | types fit
step: 1. Whole number | A seat count stays in an int box | focus: 0
step: 2. Text and flag | The name is a String and paid is true or false | focus: 1
step: 3. Paid flag | In "Types on a ticket", Paid flag is the last stop, after Name. The note "boolean" is what you check on this stop: Paid flag means boolean at this moment. | focus: 2
:::

### 5.1 Eight primitive types

:::steps
title: Eight primitive types
subtitle: Like a worked trace of Eight primitive types
nodes: int | double | boolean | long
captions: start | check | result | edge
pill: ok | trace
step: 1. int | A primitive type holds the value directly. | focus: 0
step: 2. double | It does not hold the address of an object. | focus: 1
step: 3. boolean | Java has eight primitive types. | focus: 2
step: 4. long | Everyday code uses int, double, boolean, and sometimes long a great deal. | focus: 3
:::

A primitive type holds the value directly. It does not hold the address of an object. Java has eight primitive types. Everyday code uses `int`, `double`, `boolean`, and sometimes `long` a great deal. Learn the rest as well, so you can read an error when it names one of them.

| Type | Example | What it holds |
| --- | --- | --- |
| byte | 12 | a small integer, from -128 to 127 |
| short | 240 | a slightly larger integer |
| int | 1500 | the everyday integer, and the default choice |
| long | 1400000000L | a very large integer; add `L` |
| float | 18.0f | a decimal; add `f` |
| double | 99.5 | a decimal, and the default choice |
| char | 'A' | one character, in single quotes |
| boolean | true | only true or false |

The `L` on a `long` literal is there because a bare number is first treated as an `int`. The `f` on a `float` is there because a bare decimal is first treated as a `double`. That small suffix saves you from an "incompatible types" error later.

Integer types (`byte`, `short`, `int`, `long`) have no decimal point. If you keep money in a `double`, `0.1 + 0.2` will sometimes fail to look exact. At the start of this course, keep a price as `int` rupees. Take a decimal when you truly need one, and make that decimal a `double`.

IRCTC stores a seat count as an `int`, a coach letter as a `char`, and a paid flag as a `boolean`. Each box has one job. Mixing those jobs in one box is what the compiler is there to stop.

### 5.2 String and null

:::steps
title: String and null
subtitle: Like a worked trace of String and null
nodes: String | "Abhishek" | char | 'A'
captions: start | check | result | edge
pill: ok | trace
step: 1. String | is a class, so it is outside the primitive list. | focus: 0
step: 2. "Abhishek" | Double quotes are used: "Abhishek". | focus: 1
step: 3. char | Single quotes belong only to char. | focus: 2
step: 4. 'A' | They are two different values. | focus: 3
:::

`String` is a class, so it is outside the primitive list. Text is an object. Double quotes are used: `"Abhishek"`. Single quotes belong only to `char`. `'A'` is one character. `"A"` is a String. They are two different values.

`String name = null` means the variable exists, and it points at no object. The empty string `""` is a different value. The empty string is an object whose length is 0. Call `.length()` on `null` and the program crashes with a `NullPointerException`. Call `null` a missing object. Call `""` empty text.

A reference-type variable holds an address. A primitive holds the value itself. That difference returns in the OOP chapter. For now, keep the table: numbers, `boolean`, and `char` are primitives. `String` is a reference.

### 5.3 A program that prints the types

:::steps
title: A program that prints the types
subtitle: Like a worked trace of A program that prints the types
nodes: char | A | boolean | true
captions: start | check | result | edge
pill: ok | trace
step: 1. char | Below, every primitive and one String is printed. | focus: 0
step: 2. A | The output has no quotes around the text. | focus: 1
step: 3. boolean | float shows 18.0, because println also shows a zero after the point when the value is whole. | focus: 2
step: 4. true | Expected output Compile this program and run it. | focus: 3
:::

Below, every primitive and one String is printed. The output has no quotes around the text. `char` shows only `A`. `boolean` shows `true`. `float` shows `18.0`, because `println` also shows a zero after the point when the value is whole.

```java DataTypesDemo.java run
public class DataTypesDemo {
    public static void main(String[] args) {
        // Each line shows a different type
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

Compile this program and run it. Then set `paid` to `false` and run it again. Then set `name` to `null` and look. The print writes `null`. It does not crash, because `println` knows how to handle null. The method call `name.length()` will crash. Try both ideas, and keep the `length` line inside a comment until you read the exception chapter. A comment starts with `//`. The compiler ignores that line.

The eight primitive lines and the name line are eight different boxes plus one reference. Changing `paid` changes only the flag. Changing `name` changes only the text. The other boxes keep the values you gave them. That is the whole point of giving each value its own type and its own name.

## Summary

- **1. How a Java program runs.** When the class is `public`, the class name and the file name must match.
- **2. The JDK, the JRE, and the JVM.** Java's large promise is this: compile once, then run wherever a JVM is present.
- **3. The first program: class and main.** `public class HelloJava` is the name of a type.
- **4. Variables.** State the type first, then the name, then the value.
- **5. Data types.** A primitive type holds the value directly.
## Practice Questions

1. What is the difference between a `.java` file and a `.class` file, and which file does the JVM run?

:::answer
**Answer:** A `.java` file is the text you write. A `.class` file is the bytecode the compiler writes, and the JVM runs that `.class` file.

1. Open `HelloJava.java`. Inside it the public class is named `HelloJava`. Source means the program text a person can read.
2. `javac HelloJava.java` reads that text. If a rule is broken, the compiler stops and writes no `.class` file.
3. When the text is legal, `HelloJava.class` appears. Bytecode means the short instructions the JVM understands. It is not your original sentences.
4. `java HelloJava` starts the JVM. The JVM loads `HelloJava.class` and calls `main`. It does not open the `.java` file again.

**Edges:** An empty file has no class, so the compiler stops. A `.class` file can exist with no `main`, but then the `java` command has no method to start. If the public class name and the file name differ, the compiler rejects the file.
:::

2. You want to write a program on your laptop. Do you need the JDK, or is a JRE enough? Why?

:::answer
**Answer:** Writing a new program needs the JDK. A JRE alone has no `javac`, so `HelloJava.java` cannot be compiled.

1. JRE means Java Runtime Environment: the JVM plus the libraries that run a `.class` file which already exists.
2. JDK means Java Development Kit. It includes that runtime and also the `javac` compiler.
3. You type source on the laptop. The command that turns source into bytecode is `javac`, and that command comes with the JDK.
4. With only a JRE, `java` may be present and `javac` is not. Without a `.class` file, the JVM has nothing to run.

**Edges:** A machine that only runs an already compiled `.class` file can use a runtime. Your own new code, even one line, still needs the JDK. If `javac` is missing from `PATH`, the shell says the command was not found. That is a setup gap, not a bug in the class.
:::

3. Why does `int order = 10.5;` fail to compile?

:::answer
**Answer:** `10.5` contains a decimal point, so it is a `double` literal. An `int` holds only a whole number, so `int order = 10.5;` does not compile.

1. The box named `order` has type `int`. That box stores a whole number such as `10` or `11`.
2. `10.5` means ten and one half. Java treats this literal as a `double`. A `double` is a number that can keep a fraction.
3. The half does not fit in an `int` box. Java does not cut it off in silence. The compiler reports an error and the program never starts.
4. To keep the fraction, change the type: `double order = 10.5;`. To keep a whole number, write `int order = 10;`.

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

**Edges:** `int order = 10;` is legal. `int order = 10.0;` still fails, because `10.0` is also a `double`. An `int` cannot be `null`. A whole number past the `int` limit is a separate compile error.
:::

4. Why is the variable name `2ndOrder` disallowed? Write one legal name.

:::answer
**Answer:** `2ndOrder` starts with the digit `2`, and a Java name cannot start with a digit. One legal name is `order2`.

1. The compiler looks at the first character of a name. A letter, `_`, or `$` is a legal start.
2. `2` is a digit. On `2ndOrder` the compiler stops, because the token looks like a number rather than a name.
3. `order2` starts with the letter `o`. The later `2` is allowed. There is no space in the middle.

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

**Edges:** `_order` and `$order` compile, but everyday programs skip them. `order total` splits into two tokens because of the space. A one-letter name such as `n` is allowed. `class` and `int` cannot be names, because they are keywords.
:::

5. Why are `String city = null` and `String city = ""` different values?

:::answer
**Answer:** `null` means `city` points at no String object. `""` is a real object that contains zero characters.

1. `String city = null` leaves the reference box empty. A reference is the address used to reach an object. Here there is no address.
2. `String city = ""` builds an object. That object's length is `0`. This is blank text, not a missing value.
3. `println` writes the word `null` for a missing reference and does not crash. `"".length()` returns the number `0`.
4. Calling `.length()` on `null` throws `NullPointerException`, because a call needs an object.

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

**Edges:** A single space `" "` has length `1`, so it is not empty. An `int` cannot store `null`. Two variables may both hold `""`. The difference is not a different letter. The difference is that one side has an object and the other side has none.
:::

6. Why do you leave `.class` off the command `java HelloJava`?

:::answer
**Answer:** The `java` command wants the class name, not a file suffix. You write `HelloJava`, and the JVM looks up `HelloJava.class` by itself.

1. After a successful compile, the file on disk is named `HelloJava.class`.
2. The run command is `java HelloJava`. The first word is the tool. The second word is the class name.
3. If you add `.class`, the JVM treats that whole text as the class name, as if the class were named `HelloJava.class`. No such class exists, so you get an error.
4. Do not add `.java` either. At run time the JVM wants a class name, not the source file.

**Edges:** Running the command from the wrong folder looks like a missing class, even when the file sits in another folder. A public class whose name differs from the file never compiles. A package uses a name such as `com.example.HelloJava`, and the command still omits `.class`.
:::

## Assignment

Write `MyIntro.java`. Create three variables: `String name`, `String city`, and `int months`. Put your own name, your city, and how many months you have been looking at Java into those variables. Print three lines with three `println` calls.

The example shape below uses sample values. Yours should be your own:

```text
Abhishek
Bengaluru
6
```

Rules:

- Keep the file name and the public class name the same.
- Keep the `main` method in the shape from this chapter.
- Keep the month count in an `int`, and keep it out of a String.
- The program should compile and print three lines.

Bonus: add a `boolean remote` and print that too. `true` or `false` both work, as long as the type is right.

## Q&A

:::qa
What is the difference between the JDK, the JRE, and the JVM?
---
The JVM is the machine that runs bytecode. The JRE is the runtime package: the JVM plus the libraries, so a program can run. The JDK is larger than that. It contains the JRE and the `javac` compiler as well.

In an interview, one line is enough. With the JDK you build, with the JRE you run, and the JVM is what actually executes the bytecode. When you install Java today you take the JDK, because the runtime comes inside it.
:::

:::qa
Why does Java source code fail to run straight on the CPU?
---
The CPU wants machine code for that particular machine. Java source is text. The compiler turns that text into bytecode. The JVM runs that bytecode in a way that fits the CPU in front of it.

That is why you can compile on Windows and run on Linux, when Linux has the right JVM. Portability comes from the JVM. The CPU reads machine code, and the JVM is the layer that meets the CPU.
:::

:::qa
What does each part of public static void main(String[] args) say?
---
`public` lets the method be called from outside. The JVM calls it from outside. `static` means the method runs without creating an object. `void` means there is no return value. `main` is the name the JVM looks for. `String[] args` holds the extra words from the command line.

Name the method `Main` and the program can still compile, but the `java` command will refuse to start it. Case matters. The signature has to match the shape the JVM expects, including the array of strings.
:::

:::qa
What is the difference between a primitive type and String?
---
A primitive holds a value directly: `int`, `double`, `boolean`, `char`, and their smaller and larger siblings. `String` is an object. The variable holds a reference to that object, which means it holds a way to reach the text.

That is why text uses double quotes and can be `null`. An `int` is never `null`. When you need to show that a number is missing, the wrapper class `Integer` comes later. For now, always give an `int` a number.
:::

:::qa
What is the difference between null and an empty string?
---
`null` means the reference points at no object. `""` is a real String object whose length is zero. Calling `.length()` on `null` throws a `NullPointerException`. Calling `.length()` on an empty string returns zero.

On a form, a user who typed nothing often produces an empty string. In a database, a value that is absent is often `null`. Keep the two cases apart in an `if` until you handle both on purpose. Printing `null` is safe. Calling a method on it is the crash.
:::

:::qa
Why do you have to write the type when you declare a variable?
---
The type tells the compiler what may go into this name. In `int cups` you cannot later put text. That mistake is caught before the program runs, and it is caught before a customer sees it.

Java is statically typed. In a language such as Python, a name can later hold a different kind of value. In Java the name keeps the type you wrote. At the start this feels like extra writing. In backend code it gives a clearer contract, because a method can say exactly which types it accepts and which type it returns.
:::
