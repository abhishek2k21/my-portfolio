---
title: OOP Classes & Objects
slug: oop-classes-objects
section: java-core
description: A class as a blueprint, objects, constructors, and this.
tags: [class, object, constructor]
---

## Why it matters

Until now, `static` methods did the work, and the data sat in variables inside `main`. A bank account is a different kind of data. It has a name, it has a balance, and it has work such as deposit. Those three stay together. A class is their blueprint. An object is one real account built from that blueprint.

This chapter answers three questions. Why are a class and an object different, and why do two uses of `new` build two separate balances? Why is a field state, and why is a method behaviour? How does a constructor start an object, and how does `this` take hold of the current object?

There are two programs. `BankAccount` keeps two people's money apart. `Book` builds a label from a title and a page count. Both have a constructor and `this`. Understand the blueprint first, then run the code. In the output, Riya's balance should stay clear of Abhishek's deposit. That is the most important check in this chapter.

## Definition

A class is the blueprint. An object is one built instance. Fields hold the object's data. Methods are the object's behaviour. A constructor runs when new creates the object. this is the current object. A static nested class does not need an outer object. An inner class does, and it can read the outer object's fields.

## Example

Brute force keeps the name and the balance in loose variables and hopes the next method receives the right ones. The better and optimal shape is the object: the data and the methods travel together. new plus a constructor is the optimal way to build one. A static nested class is optimal when the helper does not need the outer fields. An inner class is optimal when it must read them.

### 1. Class and object

A class is the design of a form. It says which fields will exist and which methods will exist. An object is a filled-in form. You write the design once. You build as many forms as there are people.

#### 1.2 Many objects

`second = new BankAccount("Riya", 50)` builds a second object. Now there are two references and two objects. `first.deposit(40)` takes only the first object's balance from `100` to `140`. `second.balance` stays `50`. The output proves that. Two people's money lives in two objects.

```text
BankAccount second = first;
```

> Remember this: two accounts need `new` twice. `second = first` gives one object two names, and the balance is shared.

`main` is `static`, so it has no `this` account of its own. It builds accounts and calls methods on them. Read `first.deposit(40)` as: object `first`, method `deposit`, argument `40`. The dot says which object the work belongs to.

Paytm treats a wallet class as the blueprint and call `new` once per user. Two wallets then hold two balances. A second variable that only copies the first reference would be a second name for one wallet. The picture is two `new` calls, two boxes of money.

### 2. Fields and methods

An object carries two kinds of things. What it remembers is state. What it can do is behaviour. Both are written in the class. The values live in the object.

#### 2.1 State

The state of two objects gets mixed when a field is `static`, or when both variables hold one reference. Both cases have already appeared above. Keeping state per object is the aim of this program.

#### 2.2 Behaviour

Paytm keeps owner and balance as the wallet's state and let `deposit` change only the wallet the call names. A label-style method could read that state and return text, leaving the balance as it was. State is what the wallet remembers. Behaviour is what the wallet does.

#### 3.2 this means the current object

```java BankAccount.java run
public class BankAccount {
    String owner;
    int balance;

    BankAccount(String owner, int balance) {
        // this.owner is the field, owner is the parameter
        this.owner = owner;
        this.balance = balance;
    }

    void deposit(int amount) {
        balance = balance + amount;
    }

    public static void main(String[] args) {
        BankAccount first = new BankAccount("Abhishek", 100);
        BankAccount second = new BankAccount("Riya", 50);
        first.deposit(40);
        System.out.println(first.owner);
        System.out.println(first.balance);
        System.out.println(second.balance);
    }
}
```

**Expected output**

```output
Abhishek
140
50
```

```java Book.java run
public class Book {
    String title;
    int pages;

    Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    String label() {
        return title + " (" + pages + ")";
    }

    public static void main(String[] args) {
        // label joins the title and the page count
        Book book = new Book("Clean Code", 400);
        System.out.println(book.label());
    }
}
```

**Expected output**

```output
Clean Code (400)
```

`label` left the title and the pages as they were. It gave a new `String`. The print is that string. The parentheses are in the output because they are part of the return value. They are the characters in the text, and they are separate from the parentheses of the method call.

Paytm fills a new wallet in the constructor, with `this.owner` and `this.balance` storing the arguments on the wallet being built. Later, `deposit` would see that same wallet as `this` when the call is written on the left of the dot. One class, many wallets, and `this` always means the wallet of this call.

### Nested classes

A static nested class does not need an outer object. An inner class does, and it can read the outer fields.

```java NestedDemo.java run
public class NestedDemo {
    int value = 7;

    static class Box {
        int size = 3;
    }

    class Handle {
        int read() {
            return value;
        }
    }

    public static void main(String[] args) {
        // static nested needs no outer instance; the inner class does
        Box box = new Box();
        NestedDemo outer = new NestedDemo();
        Handle handle = outer.new Handle();
        System.out.println(box.size);
        System.out.println(handle.read());
    }
}
```

**Expected output**

```output
3
7
```


## Dry run

BankAccount prints Abhishek, the name stored on the object the constructor set. Book prints Clean Code (400): the title and the page count the constructor stored. NestedDemo prints 3, the size of a static nested Box that needed no outer object, then 7, the outer value read by an inner Handle. The Handle exists only because main built an outer NestedDemo first.

## Common mistakes

- Using a field before the constructor set it, and reading the default 0 or null as if it were real data.
- Writing NestedDemo.new Handle() with no outer instance. The inner class needs the outer object.
- Calling a non-static method from a static main without an object.
- Thinking new copies the class. new builds one object from the blueprint.

## Summary

- **1. Class and object.** It says which fields will exist and which methods will exist.
- **3. Constructors and this.** Leave the object unfinished and the later calls have nothing solid to stand on.
- Read the trace again, including the empty input and the one-item case.
- **4. Edge.** Zero uses of `new` mean no account, only the class code. One `new` builds one account. Two `new` calls build two accounts, even when the owner name is the same. Missing constructor arguments, such as `new BankAccount()`, are rejected at compile time by this two-argument constructor. You can pass a `null` owner. The object is still built, and the name is missing.
- **5. Edge.** Setting `first` to `null` keeps the variable and cuts the path to the object. `first.owner` then crashes. One object and one reference is the ordinary case. Two variables can hold the same reference, and the object is still one object. An owner of `""` is an object with a blank name, not a `null` reference.

## Practice

1. Why is a class different from an object? After you write `BankAccount`, when does an account actually get built?

:::answer
**Answer:** A class is not an object. `BankAccount` is only the plan that there will be an owner and a balance. An account is built when `new BankAccount("Abhishek", 100)` runs. 1. A class is a blueprint.

```java ClsNewAnswer.java run
public class ClsNewAnswer {
    static class BankAccount {
        String owner;
        int balance;

        BankAccount(String owner, int balance) {
            this.owner = owner;
            this.balance = balance;
        }
    }

    public static void main(String[] args) {
        // the class is only the plan; new is what builds the account
        BankAccount first = new BankAccount("Abhishek", 100);
        System.out.println(first.owner);
        System.out.println(first.balance);
    }
}
```

**Expected output**

```output
Abhishek
100
```
:::

2. Is the variable `first` the object itself, or a reference? What does `new` return?

:::answer
**Answer:** The variable `first` is not the object itself. It is a reference, the address used to reach the object. `new` returns that address. 1. `new BankAccount("Abhishek", 100)` places the object on the heap. The heap is the memory where objects live. 2.

```java ClsRefAnswer.java run
public class ClsRefAnswer {
    static class BankAccount {
        String owner;
        int balance;

        BankAccount(String owner, int balance) {
            this.owner = owner;
            this.balance = balance;
        }
    }

    public static void main(String[] args) {
        // first stores the reference that new returns, not the object bytes themselves
        BankAccount first = new BankAccount("Abhishek", 100);
        System.out.println(first.owner);
        System.out.println(first.balance);
    }
}
```

**Expected output**

```output
Abhishek
100
```
:::

3. After `BankAccount second = first`, why does a deposit show up under both names?

:::answer
**Answer:** After `BankAccount second = first`, a deposit shows up under both names because there was no second `new`. Both variables hold a reference to one object. 1. `first` builds an object whose balance is `100`. `second = first` does not run a constructor.

```java ClsAliasAnswer.java run
public class ClsAliasAnswer {
    static class BankAccount {
        int balance;

        BankAccount(int balance) {
            this.balance = balance;
        }

        void deposit(int amount) {
            balance = balance + amount;
        }
    }

    public static void main(String[] args) {
        // second copies the reference, so both names reach one balance
        BankAccount first = new BankAccount(100);
        BankAccount second = first;
        first.deposit(40);
        System.out.println(first.balance);
        System.out.println(second.balance);
    }
}
```

**Expected output**

```output
140
140
```
:::

## Interview Q&A

:::qa
What is the difference between a class and an object?
---
A class is a blueprint. It writes the design of the fields and the methods. `BankAccount` says there will be an owner, a balance, and a deposit. The class itself is nobody's money. An object is built with `new`. It has its own values. `first` is a reference to that object. The reference lives in the variable.
:::

:::qa
How do two objects keep separate balances?
---
Every `new` builds a new object, with its own fields. `first` is Abhishek's account, with a starting balance of `100`. `second` is Riya's account, with a balance of `50`. `first.deposit(40)` runs on the object `first` points at. Riya's field never enters that call. The output of `140` and `50` shows exactly that.
:::

:::qa
Why does a static field share the balance?
---
A `static` field belongs to the class, and it belongs to no single object. There is one box, however many times you call `new`. `first.deposit` would change that box. `second.balance` would read the same box. Both customers' money would become one number. For a bank account, that is a bug.
:::

:::qa
How is a constructor different from an ordinary method?
---
A constructor's name matches the class, and it has no return type. `new` calls that constructor. The constructor itself returns no new object. The `new` expression gives the reference, and the constructor sets the fields. Add `void` and it becomes an ordinary method, and `new` will not call it. The fields can stay `null` and `0`.
:::

:::qa
Why do you have to write this.owner = owner?
---
When the parameter and the field share a name, the parameter wins. Write `owner` inside and you get the argument, while the field stays out of that bare name. `owner = owner` gives the parameter its own value again. The field stays `null`. `this.owner` is the current object's field. The `owner` on the right is the parameter.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html)
2. [Nested classes](https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html)
3. [Constructors](https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html)
4. [Objects](https://docs.oracle.com/javase/tutorial/java/javaOO/objects.html)
5. [Using this](https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html)
6. [Object-oriented programming](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
