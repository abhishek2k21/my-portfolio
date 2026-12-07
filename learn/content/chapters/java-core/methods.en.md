---
title: Methods
slug: methods
section: java-core
description: Methods, return values, overloading, and pass by value.
tags: [methods, parameters, overloading]
---

## Why it matters

When `main` grows long, a bill, a tip, an area, and a score all have to be read in one place. A method gives that work a name. Calling the name runs the same work again. Write it in one place and call it from many places, instead of copying and pasting.

This chapter answers three questions. Why does a method return a value, and what does `void` mean when no value comes back? How can one name, `area`, live with two parameter lists, and which difference fails to make an overload? Why does Java pass a copy of the argument, so an `int` changed inside the method stays the same outside?

There are three programs. The first splits a bill across people and adds a tip. The second calls both a square and a rectangle `area`. The third sends `score` into a method and shows that the number outside stayed the same. The third idea, a copy of a reference, lives in the prose. It has no separate runnable file, because `PassByValue` shows only the `int`.

## Definition

A method is a named block with parameters and a return type. void means there is no returned value. Overloading is the same name with a different parameter list. Java passes the value: an int parameter is a copy, so changing it inside the method does not change the caller's variable. A varargs parameter, written int..., packs the extra arguments into an array. An empty call packs a zero-length array.

## Example

Brute force pastes the same arithmetic into every main. The better step gives that arithmetic a name and a return type, as share does. The optimal call site prints the returned value and does not expect the method to edit the caller's int. Varargs is the optimal parameter when the count of ints is not fixed. Overloading is the optimal name when two calls differ by the parameter list, not by a boolean flag.

#### 1.2 Return and void

`return` is the method's answer, and the method ends right there. A line after `return` does not run on that path. `share` answers with an `int`. That `int` sits in the place of the call. `int each = share(900, 3);` means: run the method, take `300`, and store it in `each`.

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

`900 / 3` gives `300`. Adding a tip of `20` to that `300` gives `320`. The first line is the share. The second line is the amount after the tip. `each` stays `300`, because `addTip` returns a new number. It leaves `each` alone.

PhonePe puts a bill split in a method named `share` and a tip in a method named `addTip`. The caller prints. The methods return numbers. Call the name again and the same contract runs again.

### 2. Overloading

Sometimes one English name sits on two related jobs. A square's area is built from one side. A rectangle's area is built from length and width. Both deserve the name `area`. Java allows that when the parameter lists differ.

#### 2.1 Same name, different parameters

`4 * 4` gives `16`. `4 * 5` gives `20`. Both are `int`. The method does not print. `main` prints. The comment in the file says: one argument is the square, two arguments are the rectangle. The comment is for you. The compiler decides from the list.

#### 2.2 What fails to overload

Changing only a parameter's name also fails to make an overload. `area(int side)` and `area(int x)` are one list: one `int`. The name is a local label inside the method. From the outside, the call `area(4)` would look the same in both. The compiler treats the second method as a repeat.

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

`16` is the square. `20` is the rectangle. Both lines come from the same name. The difference is the count inside the parentheses.

PhonePe offers one name for a one-number cost and a two-number cost, and the compiler would pick from the argument list. The picture is the same idea as `area`. One argument, one body. Two arguments, the other body.

#### 3.1 An int stays the same outside

`score` is `10` in `main`. `bump(score)` puts a copy of that `10` into `n`. Inside `bump`, `n = n + 1` makes that copy `11`. The box for `score` stays in `main`. Nobody assigned to it. When the method ends, `n` ends. The `11` leaves with it. The print is `10`.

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

Drop the hope that the output will be `11`. The `11` lived inside the method. The `score` outside is `10`. That line is the whole lesson of this program.

> Remember this: the method receives a copy of the `int`. Inside, `n = n + 1` leaves the outside `score` unchanged.

#### 3.2 A copy of a reference still sees the object

The sketch is below. It is a fragment, and `PassByValue.java` does not run it. That file shows only the `int`.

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

BillSplit prints 300, then 320. share(900, 3) is 900 / 3, which is 300. addTip adds 20 and returns 320. The caller's each stays 300. OverloadDemo prints 16, which is 4 * 4 from the one-argument area. PassByValue prints 10: the method changed its copy, and the caller's score stayed 10. VarargsDemo prints 6 for 1 + 2 + 3, then 0 for the empty call.

## Common mistakes

- Expecting a method to change the caller's int. The parameter is a copy.
- Overloading by return type only. The parameter list must differ.
- Putting a parameter after the varargs parameter. Varargs must be last.
- Calling an empty varargs method and expecting null. The array exists and its length is 0.

## Summary

- **1. Why methods.** A method is a named block inside a class.
- **2. Overloading.** Sometimes one English name sits on two related jobs.
- **3. Pass by value.** When Java passes an argument, it gives a copy of the value.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** If `people` is `0`, `900 / 0` throws `ArithmeticException`. If `people` is `1`, the result is the whole `900`, because there is one person. If `total` is `0`, the result is `0`. `1000 / 3` returns `333`, and `int` division drops the leftover rupee. `null` does not apply, because both parameters are `int`.

## Practice

1. What is the benefit of a small method such as `share`, when the body is only one division?

:::answer
**Answer:** A small method such as `share` is useful because the name says that `900` is being split across three people. A bare `900 / 3` shows the maths and hides the intent. 1. A parameter is the method's input.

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

2. Why does further code in the same method stay off the path after `return`?

:::answer
**Answer:** `return` hands back the method's answer and ends that method on the same line. Later code on that path does not run. 1. Inside `share(900, 3)` the line is `return total / people`. The arithmetic `900 / 3` is `300`. 2.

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

3. Why can you not assign a `void` method with `int x = bump(score)`?

:::answer
**Answer:** `int x = bump(score)` does not compile, because `bump` is `void`. `void` means the method returns no value, and an `int` box needs a value. 1. `score` is `10`. `bump(score)` receives a copy of that `10` and adds `1` to the copy. 2.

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
What is the benefit of a method when the work is one line?
---
The name shows the purpose. Read `share` and you can tell that a total is being split across people. `total / people` is only the maths. The next place that needs the same rule calls the method again. When the rule changes, one body changes. Five copy-pasted places would drift apart. A parameter is a contract.
:::

:::qa
What is the difference between return and void?
---
`return` gives an answer and ends the method right there. That value sits in the place of the call, as `300` sits in the place of `share(900, 3)`. You can store that value in a variable, print it, or hand it to the next method. `addTip` does the same thing. It leaves `each` alone.
:::

:::qa
Which rule does overloading follow?
---
Two methods can share a name when the parameter lists differ. The count, the order, or the types have to differ. `area(int)` and `area(int, int)` work for that reason. The compiler looks at the call's arguments and chooses the body. `area(4)` is the square. `area(4, 5)` is the rectangle. That choice happens at compile time.
:::

:::qa
Why does changing only the return type fail to make an overload?
---
The compiler chooses an overload from the arguments, and it ignores the place where you meant to store the result. In `area(4)` it sees one `int`. Both `int area(int)` and `double area(int)` fit that call. Then no rule remains for the choice. Java refuses to keep both. Changing a parameter's name is also too little.
:::

:::qa
What does pass by value do on an int?
---
The call `bump(score)` puts a copy of the number `10` into the parameter `n`. `n = n + 1` makes that copy `11`. `score` is a second box. The method never assigned to it, so it stays `10`. When the method ends, `n` goes away. The `11` goes with it.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Defining methods](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html)
2. [Passing information](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html)
3. [Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html)
4. [Return a value](https://docs.oracle.com/javase/tutorial/java/javaOO/returnvalue.html)
5. [Language basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/index.html)
6. [Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/index.html)
