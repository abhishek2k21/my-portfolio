---
title: Basics
slug: basics
section: java-core
description: How a Java program runs, how the JDK, JRE, and JVM differ, and how variables and data types store numbers, text, and yes or no.
tags: [jvm, jdk, jre, variables, data-types]
---

## Why it matters

Java is a language, but your computer does not read a `.java` file directly. You write source code. `javac` turns that source into bytecode. The JVM runs the bytecode. Hold those three steps in mind and the later chapters stay much clearer.

This chapter answers three questions. How does a program travel from the start of the file to a running process? Why are the JDK, the JRE, and the JVM separate things? What do a variable and a data type mean when you store a number, a piece of text, or a yes or no?

The examples stay small. Each program is a complete file, and each one has a `main` method, so you can copy it and run it. The output sits underneath. Work out the result yourself, then match it with the printed lines.

The same base shows up again and again in backend work. API code still lives inside a class. A number that comes back from a database still sits in some type. Treat this chapter as the floor everything else stands on. A slip here grows into a large error later.

## Definition

A Java program starts in a class, at the method named main. The JDK holds the compiler. The JRE holds the libraries a program needs to run. The JVM is the program that executes the class file on a particular machine. A variable is a named slot. A type says what may sit in that slot: int for a whole number, boolean for true or false, String for text.

## Example

Brute force is one long main that mixes the greeting, the count, and the types. The better step splits those into small classes so each file answers one question. The optimal shape for a first program is still main, a type on every variable, and a print of the value you mean to show. The compiler checks the type. The JVM runs the class file.

#### 1.2 javac produces bytecode

`javac` is the compiler. It reads your file. When the writing is wrong, it reports an error and skips the `.class` file. When the writing is right, it creates `HelloJava.class`.

Keep the two files apart in your head. You read `.java`. The JVM reads `.class`.

#### 1.3 The JVM runs the bytecode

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

#### 2.1 What the JVM does

. The picture above is that idea. It is a way to see the promise, and it is a teaching picture of the JVM.

#### 2.4 What should be on the machine

> Remember this: writing code needs the JDK. Running code needs a runtime. A learner's laptop should have the JDK.

#### 3.1 What a class is here

IRCTC puts the ticket screen in one public class and let `main` print the first line a passenger sees. The class is the box. `main` is the door the JVM opens.

#### 3.2 The shape of main

`public static void main(String[] args)` is a fixed shape. The JVM looks for this signature.

`System.out.println` prints one line and moves the cursor to the next line. `print` without `ln` leaves the cursor on the same line. Use `println` at the start, so the output is easy to read.

#### 4.1 Declare and assign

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

#### 4.2 Rules for names

A name can start with a letter, `_`, or `$`. It cannot start with a number. `2ndOrder` is illegal. `order2` is legal. A space in the middle is illegal. `order total` is illegal. `orderTotal` is legal.

#### 5.2 String and null

`String` is a class, so it is outside the primitive list. Text is an object. Double quotes are used: `"Abhishek"`. Single quotes belong only to `char`. `'A'` is one character. `"A"` is a String. They are two different values.

A reference-type variable holds an address. A primitive holds the value itself. That difference returns in the OOP chapter. For now, keep the table: numbers, `boolean`, and `char` are primitives. `String` is a reference.

#### 5.3 A program that prints the types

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
## Dry run

HelloJava prints Hello, Abhishek. That line is the whole job of the first program: a class, a main, and one print. TeaOrder prints 3, the count the program stored. DataTypesDemo prints 12, a whole number stored in an int. Read the declaration above each print and say the type before you trust the line.

## Common mistakes

- Writing the class name and the file name differently. They must match.
- Calling the compiler java and the runner javac. javac compiles. java runs.
- Using a variable before it has a value. The compiler stops that.
- Treating String as a primitive. It is an object type, even though it is built in.

## Summary

- **1. How a Java program runs.** When the class is `public`, the class name and the file name must match.
- **2. The JDK, the JRE, and the JVM.** Java's large promise is this: compile once, then run wherever a JVM is present.
- **3. The first program: class and main.** `public class HelloJava` is the name of a type.
- **4. Variables.** State the type first, then the name, then the value.
- **5. Data types.** A primitive type holds the value directly.

## Practice

1. What is the difference between a `.java` file and a `.class` file, and which file does the JVM run?

:::answer
**Answer:** A `.java` file is the text you write. A `.class` file is the bytecode the compiler writes, and the JVM runs that `.class` file. 1. Open `HelloJava.java`. Inside it the public class is named `HelloJava`. Source means the program text a person can read. 2. `javac HelloJava.java` reads that text. If a rule is broken, the compiler stops and writes no `.class` file. 3. When the text is legal, `HelloJava.class` appears. Bytecode means the short instructions the JVM understands. It is not your original sentences. 4.
:::

2. You want to write a program on your laptop. Do you need the JDK, or is a JRE enough? Why?

:::answer
**Answer:** Writing a new program needs the JDK. A JRE alone has no `javac`, so `HelloJava.java` cannot be compiled. 1. JRE means Java Runtime Environment: the JVM plus the libraries that run a `.class` file which already exists. 2. JDK means Java Development Kit. It includes that runtime and also the `javac` compiler. 3. You type source on the laptop. The command that turns source into bytecode is `javac`, and that command comes with the JDK. 4. With only a JRE, `java` may be present and `javac` is not.
:::

3. Why does `int order = 10.5;` fail to compile?

:::answer
**Answer:** `10.5` contains a decimal point, so it is a `double` literal. An `int` holds only a whole number, so `int order = 10.5;` does not compile. 1. The box named `order` has type `int`. That box stores a whole number such as `10` or `11`. 2.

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
What is the difference between the JDK, the JRE, and the JVM?
---
The JVM is the machine that runs bytecode. The JRE is the runtime package: the JVM plus the libraries, so a program can run. The JDK is larger than that. It contains the JRE and the `javac` compiler as well. In an interview, one line is enough.
:::

:::qa
Why does Java source code fail to run straight on the CPU?
---
The CPU wants machine code for that particular machine. Java source is text. The compiler turns that text into bytecode. The JVM runs that bytecode in a way that fits the CPU in front of it. That is why you can compile on Windows and run on Linux, when Linux has the right JVM.
:::

:::qa
What does each part of public static void main(String[] args) say?
---
`public` lets the method be called from outside. The JVM calls it from outside. `static` means the method runs without creating an object. `void` means there is no return value. `main` is the name the JVM looks for. `String[] args` holds the extra words from the command line.
:::

:::qa
What is the difference between a primitive type and String?
---
A primitive holds a value directly: `int`, `double`, `boolean`, `char`, and their smaller and larger siblings. `String` is an object. The variable holds a reference to that object, which means it holds a way to reach the text. That is why text uses double quotes and can be `null`. An `int` is never `null`.
:::

:::qa
What is the difference between null and an empty string?
---
`null` means the reference points at no object. `""` is a real String object whose length is zero. Calling `.length()` on `null` throws a `NullPointerException`. Calling `.length()` on an empty string returns zero. On a form, a user who typed nothing often produces an empty string. In a database, a value that is absent is often `null`.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Getting started](https://docs.oracle.com/javase/tutorial/getStarted/index.html)
2. [Language basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
3. [Primitive types](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html)
4. [System](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html)
5. [The java.lang package](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/package-summary.html)
6. [Variables](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html)
