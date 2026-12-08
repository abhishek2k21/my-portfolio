---
title: Abstraction and Interfaces
slug: abstraction-interfaces
section: java-core
description: Abstract classes, interfaces, implements, and inheritance between interfaces.
tags: [abstract, interface, implements]
---

## Why it matters

The plain meaning of abstraction is this: show the caller the job, and hide the method of doing it. Abhishek, when you send money by UPI, you do not look at the ledger inside the bank. You only say that this amount should be charged. In Java that idea is written with two tools. One tool is an abstract class. The other tool is an interface.

This chapter asks three questions. What does an abstract class leave unfinished, and how does the child class finish that unfinished method? How does an interface become a contract, and how does `implements` join that contract to a class? If one interface extends another interface, how many methods land on the class?

In backend code this is an everyday decision. An order handler needs to know that a payment can be charged. Do not copy the UPI rule and the card fee rule into that handler. UPI charges the amount as it is. A card adds a flat fee on that amount. If you keep both behind one `Payment` type, a new mode will not break the old caller. That is the value of abstraction.

## Definition

An abstract class can hold shared code and abstract methods that have no body. A child must implement those methods unless the child is abstract too. An interface is a contract: the implementing class promises the methods. A class extends one class and can implement many interfaces. A variable of the interface type can hold any object that implements it.

## Example

Brute force checks a string tag such as circle or card and branches. The better step is an abstract method, so the compiler demands a body in each child. The optimal contract, when there is no shared field to inherit, is the interface. The caller depends on the contract, not on one concrete class. Default methods are a later addition for a small shared body on the interface.

#### 1.2 Abstract class

```java ShapeDemo.java run
abstract class Shape {
    abstract int area();
}

class Square extends Shape {
    int side;

    Square(int side) {
        this.side = side;
    }

    int area() {
        return side * side;
    }
}

public class ShapeDemo {
    public static void main(String[] args) {
        // you cannot new Shape(); the variable can still hold a Square
        Shape shape = new Square(6);
        System.out.println(shape.area());
    }
}
```

**Expected output**

```output
36
```

`new Shape()` is not allowed in this file. You can imagine that line, and the compiler will stop it.

```text
Shape broken = new Shape();
```

The variable can still have type `Shape`, as it does above. That uses the abstract type as a handle. `area()` is written on the handle. The grip holds a `Square`.

> Remember this: an abstract class does not get an object. A variable of that type is allowed. The real object belongs to the child that wrote the body of the unfinished method.

#### 2.1 Interface methods

Even if you do not write `public` and `abstract` on an interface method, the compiler adds them. A method without a body is public and abstract. That is the default. The long spelling and the short spelling mean the same thing.

```text
int charge(int amount);
public abstract int charge(int amount);
```

Both lines are one promise. The programs in this chapter use the short spelling. While reading, assume `public abstract`, even if it is not on the screen.

An interface object is not created with `new Payment()`. An interface has no constructor. It is not a box of data. It is a list of names the class must write.

#### 2.2 implements

```java Checkout.java run
interface Payment {
    int charge(int amount);
}

class Upi implements Payment {
    public int charge(int amount) {
        return amount;
    }
}

class Card implements Payment {
    public int charge(int amount) {
        return amount + 10;
    }
}

public class Checkout {
    public static void main(String[] args) {
        // UPI returns the amount, card adds a fee
        Payment method = new Upi();
        System.out.println(method.charge(200));
        method = new Card();
        System.out.println(method.charge(200));
    }
}
```

**Expected output**

```output
200
210
```

One class can implement many interfaces. Java allows that. You write the names separated by commas.

```text
class Card implements Payment, Receipt {
}
```

A Java class does not extend many classes. One class has one parent class. This line does not compile.

```text
class Card extends Upi, Audit {
}
```

`Checkout` is a small model of this rule. `main` does not know the formula of `Upi` or `Card`. It knows `Payment`. If someday a `NetBank` class implements `Payment`, `main`'s variable can hold that too, as long as `charge` is written.

#### 3.1 interface extends interface

An interface can extend another interface. Here the keyword is `extends`, not `implements`. `implements` is the class's job. `Printable extends Readable` means: whatever is `Printable` is also `Readable`. The promise of `read` arrives automatically with `Printable`, and the new promise of `print` is added.

```java NoteDemo.java run
interface Readable {
    String read();
}

interface Printable extends Readable {
    String print();
}

class Note implements Printable {
    public String read() {
        return "read";
    }

    public String print() {
        return "print";
    }
}

public class NoteDemo {
    public static void main(String[] args) {
        // Printable extends Readable, so both methods exist
        Note note = new Note();
        System.out.println(note.read());
        System.out.println(note.print());
    }
}
```

**Expected output**

```output
read
print
```

If `Note` writes only `print` and forgets `read`, the compile will stop. The parent contract does not vanish. This forgotten mistake shows up in tab and menu code, where one interface is stacked on another and the class writes only the top method.

One interface can extend many interfaces. The class limit does not apply here.

```text
interface Printable extends Readable, Sharable {
}
```

#### 3.2 Abstract class versus interface

One class can do both at once. It can extend one abstract or concrete parent, and implement many interfaces.

```text
class Card extends Audit implements Payment, Receipt {
}
```
## Dry run

ShapeDemo prints 36. That is the area the concrete shape computed, for example 6 times 6. The variable may be the abstract type or the interface, and the body that ran is the child's. Checkout prints 200, the amount after the concrete payment or total ran. NoteDemo prints read, the word the implementing class promised. Match each printed word to the class that supplied the method body.

## Common mistakes

- new on an abstract class or an interface. You construct a concrete class.
- Implementing an interface and forgetting one method. The class must be abstract or complete.
- Putting fields of state on an interface and expecting every implementer to share one copy. An interface field is public, static, and final.
- Using an abstract class only to get multiple inheritance. A class has one parent. Extra contracts are interfaces.

## Summary

- **1. Abstraction.** It is a thought first, and a keyword later.
- **2. Interfaces in Java.** In it you write the method name, the parameters, and the return type.
- **3. Inheritance in interfaces.** An interface can extend another interface.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** `new Square(0)` builds an object and `area` returns `0`. `new Square(1)` returns `1`. If Square also skips `area`, Square must be `abstract` too, and `new Square` is blocked. If `shape` is `null`, `area()` crashes. Two Square objects, both with side `6`, both return `36`, and the objects stay separate.

## Practice

1. In `ShapeDemo`, why is `Shape shape = new Square(6)` allowed, and why is `new Shape()` not allowed?

:::answer
**Answer:** In `ShapeDemo`, `Shape shape = new Square(6)` is allowed because the variable may have the abstract type while the object is a concrete Square. `new Shape()` is not allowed, because `area` on `Shape` is unfinished and that object cannot be built. 1.

```java AbsShapeAnswer.java run
public class AbsShapeAnswer {
    static abstract class Shape {
        abstract int area();
    }

    static class Square extends Shape {
        int side;

        Square(int side) {
            this.side = side;
        }

        int area() {
            return side * side;
        }
    }

    public static void main(String[] args) {
        // the variable type is Shape, but the object built with new is a Square
        Shape shape = new Square(6);
        System.out.println(shape.area());
    }
}
```

**Expected output**

```output
36
```
:::

2. Why does `Square`'s `area` return 36 for a side of 6? Which class holds the formula?

:::answer
**Answer:** `area` is `36` for a side of `6` because Square does `side * side`. The formula lives inside Square. `Shape` has no formula. 1. `new Square(6)` stores `6` in the field `side`. `this.side = side` is that assignment. 2. The type of `shape` is `Shape`.

```java AbsAreaAnswer.java run
public class AbsAreaAnswer {
    static abstract class Shape {
        abstract int area();
    }

    static class Square extends Shape {
        int side;

        Square(int side) {
            this.side = side;
        }

        int area() {
            return side * side;
        }
    }

    public static void main(String[] args) {
        // side times side is written inside Square, not inside Shape
        Shape shape = new Square(6);
        System.out.println(shape.getClass().getSimpleName());
        System.out.println(shape.area());
    }
}
```

**Expected output**

```output
Square
36
```
:::

3. If you do not write `public` and `abstract` on an interface method, which access and which kind does the compiler give it?

:::answer
**Answer:** If you leave `public` and `abstract` off an interface method, the compiler adds them. A method with no body is public and abstract. 1. An interface is a contract. A contract is the method name, the parameters, and the return type. A class writes the body.

```java AbsIfaceAnswer.java run
public class AbsIfaceAnswer {
    interface Payment {
        int charge(int amount);
    }

    static class Upi implements Payment {
        public int charge(int amount) {
            return amount;
        }
    }

    public static void main(String[] args) {
        // the short declaration is still a public abstract method, so main may call it
        Payment method = new Upi();
        System.out.println(method.charge(200));
    }
}
```

**Expected output**

```output
200
```
:::

## Interview Q&A

:::qa
What is the difference between an abstract class and an interface?
---
An abstract class is a parent class. It can have fields, a constructor, ordinary methods, and abstract methods. You do not create its object directly. The child class writes the body of the abstract methods. `Square` extends `Shape` because a square is a shape and the area formula belongs to the child. An interface is a contract.
:::

:::qa
Why does the class mark an interface method public?
---
An interface method is public, whether you write `public` in the interface or not. That is the compiler's default. When a class implements that method, it cannot reduce the visibility. Without `public` the method becomes package-private, and that is smaller than the public contract. That is why both `Upi` and `Card` have `public int charge`.
:::

:::qa
A class can implement many interfaces. Why can it not extend many classes?
---
In Java a class has one parent. Two parent classes can have methods of the same name and different fields, and the language does not allow that tangle in class inheritance. So only one class name comes after `extends`. `Card extends Upi, Audit` does not compile. Interfaces exist for many roles.
:::

:::qa
Why is there no direct object of an abstract class or an interface?
---
An abstract class can have a method with no body. If that method were called on the object, the JVM would have nothing to run. That is why `new Shape()` is blocked. An interface object is not created because an interface is not a box of data.
:::

:::qa
Why does the same Payment variable in Checkout print 200 and 210?
---
First the variable holds `Upi`. `Upi.charge` returns the amount, so 200 is printed. Then a `Card` is placed in the same variable. `Card.charge` adds 10 to the amount, so 210 is printed. The type is `Payment` both times, and the object has changed. That is why the fee calculation is not written in `main`.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Abstract methods](https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html)
2. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
3. [Default methods](https://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html)
4. [Interfaces and inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/index.html)
5. [Implementing an interface](https://docs.oracle.com/javase/tutorial/java/IandI/usinginterface.html)
6. [Abstract classes](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/package-summary.html)
