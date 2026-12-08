---
title: OOP Inheritance and Polymorphism
slug: oop-inheritance-polymorphism
section: java-core
description: How extends shares a parent method, how overriding replaces the body, and why a parent reference still runs the child.
tags: [inheritance, polymorphism, overriding]
---

## Why it matters

`BankAccount` and `Book` were separate classes. Sometimes two classes belong to one family. A bike is a kind of vehicle. A manager is a kind of employee. Inheritance keeps that family in code. The child class takes methods from the parent, and where a new result is needed it supplies a new body.

This chapter asks three questions. How does `extends` give the child the parent's behaviour, and how does `super` call the parent's body? What is the difference between overriding and overloading, and how does `@Override` catch a typo? If a parent-type reference points at a child object, which method runs?

There are two programs. `Fleet` stores a `Bike` in a `Vehicle` variable and calls `fuel()`. `Office` stores a `Manager` in an `Employee` variable and calls `role()`. In both, the variable's type is the parent and the object is the child. The output is not the parent's word. The output is the child's word. That difference is the lesson of this chapter.

## Definition

extends makes a child class that starts from a parent. The child inherits the parent's fields and methods and can override a method with the same signature. The call uses the object's real class, not only the type of the variable. That is polymorphism. A parent reference can point at a child object.

## Example

Brute force copies the parent class and edits the copy. The better step is extends, so the shared behaviour lives once. The optimal call is a parent reference holding a child, with the overridden method chosen from the real object. If the method is static, or the signatures differ, you do not get that choice. Overriding needs the same name and the same parameter list.

#### 1.1 Child keeps parent behaviour

`Vehicle`'s `fuel` method returns `"unknown"`. `Bike` has written its own `fuel`, so a call on a Bike returns `"petrol"`. Suppose Bike never writes `fuel`. Then Bike receives Vehicle's method. `parked.fuel()` prints `"unknown"`. The child is not empty. The parent's behaviour is already there.

A class can extend only one class. `Bike` cannot extend both `Vehicle` and `Cycle` at once. Java keeps single inheritance for classes, so the question "which parent body" stays singular. If you need several contracts, an interface comes later. For now `extends` stops at one parent.

#### 1.2 super briefly

In a constructor, `super(...)` calls the parent's constructor. That call must be the first line of the child constructor. Java inserts `super()` itself when you write nothing and the parent has an empty constructor. The sketch below is the idea. It is not a complete runnable file.

```text
class Bike extends Vehicle {
    Bike() {
        super();
    }

    @Override
    String fuel() {
        return super.fuel();
    }
}
```

In this sketch, `fuel` still returns the parent's `"unknown"`, because the body is `super.fuel()`. The real `Fleet` program does not do that. The real program returns its own `"petrol"`. Use `super` when you want to keep the parent's work. If the whole body must change, `super` is not required.

### 2. Overriding

A child can give the same method a new meaning. The name stays, the parameters stay, the body is new. That is overriding. Overloading shares the sound of the name. The work is different. Keep both in mind together, and do not mix them.

#### 2.1 Same method new body

The return type must stay compatible too. Here both are `String`. Do not shrink access. In these files the method is package-visible, in both parent and child. Do not turn the rules into a full law yet. Keep the signature the same and change the body. That is an override.

#### 2.2 @Override

`@Override` tells the compiler: this method is replacing a parent method. The parent must have the same name and the same parameters. If you write `fueL`, or if you add a parameter by mistake, a compile error appears. The error is useful. It tells you that the override did not happen.

### 3. Polymorphism

The plain meaning of polymorphism here is this: one reference type, many object shapes. The variable is `Vehicle`. The object can be a `Bike`, and later some other child. The call `fuel()` stays written the same way. The body changes according to the object.

#### 3.1 Parent reference

The right side creates the object. `new Bike()` builds a Bike on the heap. `parked` is its reference, even though the type is Vehicle. The object remains a Bike. The variable's type does not convert the object into a Vehicle. It only limits your view to Vehicle's contract.

```java Fleet.java run
class Vehicle {
    String fuel() {
        return "unknown";
    }
}

class Bike extends Vehicle {
    @Override
    String fuel() {
        return "petrol";
    }
}

public class Fleet {
    public static void main(String[] args) {
        // the variable type is Vehicle, the object is a Bike
        Vehicle parked = new Bike();
        System.out.println(parked.fuel());
        System.out.println(parked instanceof Bike);
    }
}
```

**Expected output**

```output
petrol
true
```

`petrol` is the body of the override. `true` is the class of the object. `unknown` does not appear in this run, because Java did not choose Vehicle's body. That choice is the topic of the next subsection.

#### 3.2 The real method that runs

> Remember this: the variable's type says which method you may call. The object's class says which body will run. That is called dynamic dispatch.

```java Office.java run
class Employee {
    String role() {
        return "employee";
    }
}

class Manager extends Employee {
    @Override
    String role() {
        return "manager";
    }
}

public class Office {
    public static void main(String[] args) {
        // person is an Employee reference, the object is a Manager
        Employee person = new Manager();
        System.out.println(person.role());
    }
}
```

**Expected output**

```output
manager
```

`employee` prints when the object really is an `Employee`, from `new Employee()`, or when Manager forgets the override. In this file the object is a `Manager` and `@Override` is present. That body is the one that runs.

## Dry run

Fleet prints petrol. A vehicle reference points at a child whose overridden method returns petrol, so the printed word comes from the child, not from a copied parent method. Office prints manager. Walk the objects in that file and name which class supplied the word manager. If you expected the parent text, the variable's type fooled you. The object did not.

## Common mistakes

- Overloading and thinking you overrode. A different parameter list is a new method.
- Calling a child-only method on a parent reference without a cast. The reference type does not see it.
- Forgetting super when the child constructor must call a parent constructor that needs arguments.
- Expecting a static method to be polymorphic. The variable's declared type picks a static method.

## Summary

- **1. extends.** Read `class Bike extends Vehicle`: Bike is a child of Vehicle.
- **2. Overriding.** A child can give the same method a new meaning.
- **3. Polymorphism.** The plain meaning of polymorphism here is this: one reference type, many object shapes.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** If Bike itself returns `"petrol"`, this same call returns `"petrol"`. `new Vehicle().fuel()` is also `"unknown"`, because the object is the parent. With no Bike object, there is no call. A `null` return appears only if the parent returns `null`. Here the parent returns `"unknown"`, not `null`.

## Practice

1. If `Bike` does not write `fuel`, what does `new Bike().fuel()` return, and why?

:::answer
**Answer:** If `Bike` does not write `fuel`, `new Bike().fuel()` returns `"unknown"`, because Bike already has the body from Vehicle. 1. `extends` means Bike is a child of Vehicle. A child can use the parent's methods until it writes a new body. 2.

```java InhFuelAnswer.java run
public class InhFuelAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
    }

    public static void main(String[] args) {
        // Bike writes no fuel method, so the parent body answers
        System.out.println(new Bike().fuel());
    }
}
```

**Expected output**

```output
unknown
```
:::

2. Which body does `super.fuel()` run when it is called from inside Bike?

:::answer
**Answer:** `super.fuel()`, called from inside Bike, runs the Vehicle body. The result is `"unknown"`, even though the call is written in Bike's code. 1. `super` means the parent. Here the parent is `Vehicle`. 2. Bike's method `fromParent` contains `super.fuel()`.

```java InhSuperAnswer.java run
public class InhSuperAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
        String fromParent() {
            return super.fuel();
        }
    }

    public static void main(String[] args) {
        // super.fuel() starts in Vehicle even though the call sits inside Bike
        System.out.println(new Bike().fromParent());
    }
}
```

**Expected output**

```output
unknown
```
:::

3. Why does `fuel(int litres)` not override `fuel()`?

:::answer
**Answer:** `fuel(int litres)` does not override `fuel()`, because the parameter list is different. A call with no argument runs the parent body and returns `"unknown"`. 1. Override happens when the name is the same and the parameters are the same.

```java InhSigAnswer.java run
public class InhSigAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
        String fuel(int litres) {
            return "petrol";
        }
    }

    public static void main(String[] args) {
        // no-argument fuel() is still the parent; the int method is a different list
        Vehicle parked = new Bike();
        System.out.println(parked.fuel());
        System.out.println(new Bike().fuel(2));
    }
}
```

**Expected output**

```output
unknown
petrol
```
:::

## Interview Q&A

:::qa
What does extends give the child?
---
`extends` gives the child the parent's methods. If Bike does not write `fuel`, Vehicle's body is available and the result is `"unknown"`. The child is not an empty class. The parent's behaviour is its starting point. Write your own body when the result must be different. A class extends only one class.
:::

:::qa
When is super used?
---
Inside a method, `super.fuel()` runs the parent's body, even if the call is inside the child. `super` is useful when the child wants to keep the parent's result and add its own part. If the whole body must change, there is no need to write `super`. The `Fleet` program returns `"petrol"` directly.
:::

:::qa
How do you tell overriding and overloading apart?
---
Overloading is the same name and a different parameter list. `area(4)` and `area(4, 5)` were that kind of pair. The compiler looks at the arguments of the call and chooses the body at compile time. Overriding is the same name and the same parameter list, with a new body in the child class.
:::

:::qa
Why do we add the @Override annotation?
---
`@Override` asks the compiler to check that this signature exists on the parent. If the name is wrong, or an extra parameter appears, the compile stops. Without the annotation that typo becomes a new method. The program runs and the parent's body is printed. You treat the output as a logic mistake.
:::

:::qa
Why does the child's method run on a parent reference?
---
In `Vehicle parked = new Bike()` the reference type is `Vehicle` and the object is `Bike`. `parked.fuel()` compiles because `fuel` is declared on Vehicle. At run time Java looks at the object. The object is a Bike and Bike has overridden `fuel`, so the body returns `"petrol"`. The variable's type does not hold the body at `"unknown"`.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
2. [Overriding](https://docs.oracle.com/javase/tutorial/java/IandI/override.html)
3. [Polymorphism](https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html)
4. [The Object class](https://docs.oracle.com/javase/tutorial/java/IandI/objectclass.html)
5. [Interfaces and inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/index.html)
6. [Using super](https://docs.oracle.com/javase/tutorial/java/IandI/super.html)
