---
title: Abstraction and Interfaces
slug: abstraction-interfaces
section: java-core
description: Abstract classes, interfaces, implements, and inheritance between interfaces.
tags: [abstract, interface, implements]
---

## Introduction

The plain meaning of abstraction is this: show the caller the job, and hide the method of doing it. Abhishek, when you send money by UPI, you do not look at the ledger inside the bank. You only say that this amount should be charged. In Java that idea is written with two tools. One tool is an abstract class. The other tool is an interface.

This chapter asks three questions. What does an abstract class leave unfinished, and how does the child class finish that unfinished method? How does an interface become a contract, and how does `implements` join that contract to a class? If one interface extends another interface, how many methods land on the class?

In backend code this is an everyday decision. An order handler needs to know that a payment can be charged. Do not copy the UPI rule and the card fee rule into that handler. UPI charges the amount as it is. A card adds a flat fee on that amount. If you keep both behind one `Payment` type, a new mode will not break the old caller. That is the value of abstraction.

Read each program as if you were writing it yourself. Guess the output. Then match it with the output printed below. Memorising a definition alone does not teach your hands to write an interface.

## 1. Abstraction

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka charge ka naam dikha sakta hai aur fee ka hisaab andar chhupa sakta hai. Yeh Razorpay ka secret design nahi hai.
en: A system like Razorpay's could show the name charge and hide the fee formula inside. This is a plausible analogy, not Razorpay's source code.
:::

:::steps
title: Hide the how
subtitle: Like Razorpay showing the caller only charge
nodes: Caller | charge | Fee
captions: outside | method name | hidden rule
pill: ok | abstracted
step: 1. The caller asks for charge | The side formula stays inside | focus: 1
step: 2. The fee changes inside | Lines that call charge stay the same | focus: 1
step: 3. Caller | This node is Caller. Its role in the picture is outside. | focus: 0
step: 4. Fee | This node is Fee. Its role in the picture is hidden rule. | focus: 2
:::

### 1.1 Hide the how

:::steps
title: Hide the how
subtitle: Like a worked trace of Hide the how
nodes: side * side | Square | area() | Card
captions: start | check | result | edge
pill: ok | trace
step: 1. side * side | Abstraction is a design decision. | focus: 0
step: 2. Square | It is a thought first, and a keyword later. | focus: 1
step: 3. area() | You decide which name the outside code will see, and which calculation will stay inside. | focus: 2
step: 4. Card | The area of a square is . | focus: 3
:::

Abstraction is a design decision. It is a thought first, and a keyword later. You decide which name the outside code will see, and which calculation will stay inside. The area of a square is `side * side`. That calculation should stay inside `Square`. Outside code should only ask for `area()`. It does not need to remember the formula for the side.

Bring the thought to a counter. You do not tell the cashier which slot of the drawer to open. You say: take a bill of 200. Whether the cashier takes it by UPI or by card, your line stays the same: charge it. On a card, a fee of 10 rupees is added inside. That fee is the cashier's rule, not a line the customer wrote. In code, do not hand the caller the fee formula. Give the caller a method.

Hiding the formula has two benefits. First, the caller stays small. Second, when the rule changes you edit one place. If the card fee moves from 10 to 15, `Card`'s method changes. The lines that call `charge` do not change. In a backend service that difference shows up as a small class versus a scattered file. In a scattered file the formula is copied in five places, and one place keeps the old copy.

Abstraction does not mean you hide the code so thoroughly that a reader gets lost. Keep names clear. `charge` is a good name, because it states the job. `doStuff` is a bad name, because it hides the job and hides the meaning too. Hiding is for the steps inside. The name is for the intention outside.

### 1.2 Abstract class

An abstract class is an unfinished class. It can have a method with no body. That method is marked `abstract`. The class is marked `abstract` too. The compiler's rule is direct: if a method is unfinished, an object of that class will not be created with `new`. An unfinished object cannot run, because the JVM will not find a body for that method.

`Shape` does exactly that. `area` has no body, only a promise that some number will be returned. `Square` extends that class and writes the body of `area`. `side * side` lives there. `Shape` does not know the area formula, and it should not, because a circle's formula would be different and a square's formula is different.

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

`main` creates a `Square` whose side is 6. The variable's type is `Shape`. The object is actually a `Square`. When `shape.area()` runs, Square's body runs, so `6 * 6`, which is 36, is printed. The variable's type says which methods can be called. The object's class says which body of the method will run.

`new Shape()` is not allowed in this file. You can imagine that line, and the compiler will stop it.

```text
Shape broken = new Shape();
```

The variable can still have type `Shape`, as it does above. That uses the abstract type as a handle. `area()` is written on the handle. The grip holds a `Square`.

The child must write the abstract method, or stay abstract itself. `Square` is not abstract, so it wrote `area`. If `Square` also skipped `area`, then `Square` would need `abstract` too, and then `new Square` would also be blocked. The chain continues until some concrete class supplies a body.

In this program `area` is not `public`. Both classes are in one file, in one package. On an abstract class method, you choose the access yourself. It is not automatically public the way an interface method is. A `private` abstract method cannot exist, because the child would not be able to see it. A `final` abstract method cannot exist either, because `final` means override is closed, and an abstract method means override is required.

An abstract class can also hold ordinary fields, a constructor, and ordinary methods. `Square`'s constructor stores `side` in `this.side`. Keeping shared code on the parent is right when every child class truly uses that state. If you only need an empty promise, the next piece, an interface, is more direct.

> Remember this: an abstract class does not get an object. A variable of that type is allowed. The real object belongs to the child that wrote the body of the unfinished method.

## 2. Interfaces in Java

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka UPI aur card ko ek Payment interface ke peeche rakh sakta hai. Yeh Razorpay ka secret design nahi hai.
en: A system like Razorpay's could keep UPI and card behind one Payment interface. This is a plausible analogy, not Razorpay's source code.
:::

:::steps
title: One Payment contract
subtitle: Like Razorpay treating UPI and card as Payment
nodes: Payment | UPI | Card
captions: interface | implements | implements
pill: ok | charged
step: 1. Both write charge | The contract name stays the same | focus: 0
step: 2. The object changes | UPI returns 200 and card returns 210 | focus: 1
step: 3. Card | This node is Card. Its role in the picture is implements. | focus: 2
:::

### 2.1 Interface methods

:::steps
title: Interface methods
subtitle: Like a worked trace of Interface methods
nodes: Payment | int charge(int amount) | public | abstract
captions: start | check | result | edge
pill: ok | trace
step: 1. Payment | An interface is a contract. | focus: 0
step: 2. int charge(int amount) | In it you write the method name, the parameters, and the return type. | focus: 1
step: 3. public | The class that takes this contract will write the body. | focus: 2
step: 4. abstract | is that kind of contract. | focus: 3
:::

An interface is a contract. In it you write the method name, the parameters, and the return type. The class that takes this contract will write the body. `Payment` is that kind of contract. It has one job: `int charge(int amount)`. UPI will do this job one way. A card will do it another way. Both are acceptable, and the actual contract is the same.

Even if you do not write `public` and `abstract` on an interface method, the compiler adds them. A method without a body is public and abstract. That is the default. The long spelling and the short spelling mean the same thing.

```text
int charge(int amount);
public abstract int charge(int amount);
```

Both lines are one promise. The programs in this chapter use the short spelling. While reading, assume `public abstract`, even if it is not on the screen.

An interface field has a default too. The field is `public static final`. It is a constant, not a separate copy on every object. Whether you write `int FEE = 10` or `public static final int FEE = 10`, the meaning is one. A constant cannot be changed later. So do not store a changing payment balance on an interface. A balance is data on an object. A fixed fee number can live on the interface, and only when it really is a constant.

After Java 8 an interface can also have a `default` method, which has a small body. That helps when a new optional job must be added to old contracts. In the three programs of this chapter the methods have no body. Their meaning is the same public abstract promise. The class must supply a body. Treat the default method as a topic for a later chapter, so today's rule does not get blurry.

An interface object is not created with `new Payment()`. An interface has no constructor. It is not a box of data. It is a list of names the class must write.

### 2.2 implements

`implements` is the keyword that joins a class to an interface. The moment you read `class Upi implements Payment`, understand this: `Upi` has promised to write `charge`. If the promise breaks, the file will not compile. This is a different keyword from `extends` on an abstract class. A class does not extend an interface. It implements it.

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

The first line creates a `Upi` and stores it in a `Payment` variable. `charge(200)` runs the UPI body, which returns the amount as it is. The print is 200. Then a `Card` is placed in the same variable. Now `charge(200)` runs the Card body. `200 + 10`, which is 210, is printed. The variable's type did not change. The object changed. The result of the call changed according to the object.

Both `Upi` and `Card` write `public` on the method. This is not optional decoration. An interface method is public, even if you did not write `public` in the interface. The class cannot hide that method. Without `public` the method would become package-private, which is weaker than public. The compiler stops that. The error means: you are reducing the visibility of the contract. Outside code must be able to call `charge` through `Payment`, so the real method must be public too.

One class can implement many interfaces. Java allows that. You write the names separated by commas.

```text
class Card implements Payment, Receipt {
}
```

`Card` must write every method of `Payment` and every method of `Receipt`. If both interfaces have `charge(int)` with the same signature, one method completes both contracts. If the signatures differ, write separate methods. This helps when one class plays several roles: charging is one role, producing a receipt is another role.

A Java class does not extend many classes. One class has one parent class. This line does not compile.

```text
class Card extends Upi, Audit {
}
```

Two parent classes can have methods of the same name and different fields. The language does not allow that tangle in class inheritance. When you need several contracts, use interfaces. When you need shared state, keep one parent class, or keep one object inside another object. A card can hold a separate fee-calculator object. That does not require Card to become the child of a second class.

`Checkout` is a small model of this rule. `main` does not know the formula of `Upi` or `Card`. It knows `Payment`. If someday a `NetBank` class implements `Payment`, `main`'s variable can hold that too, as long as `charge` is written.

## 3. Inheritance in interfaces

:::company
name: Razorpay
hi: Ek system jaise Razorpay ka ek payment contract ko doosre contract ke upar chadha sakta hai. Yeh Razorpay ka secret design nahi hai.
en: A system like Razorpay's could stack one payment contract on top of another contract. This is a plausible analogy, not Razorpay's source code.
:::

:::steps
title: Contract on contract
subtitle: Like Razorpay joining a printable slip to a readable contract
nodes: Readable | Printable | Note
captions: parent interface | child interface | class
pill: ok | both
step: 1. Printable extends Readable | The read promise comes along | focus: 1
step: 2. Note writes both methods | read and print both run | focus: 2
step: 3. Readable | This node is Readable. Its role in the picture is parent interface. | focus: 0
:::

### 3.1 interface extends interface

:::steps
title: interface extends interface
subtitle: Like a worked trace of interface extends interface
nodes: extends | implements | Printable extends Readable | Printable
captions: start | check | result | edge
pill: ok | trace
step: 1. extends | An interface can extend another interface. | focus: 0
step: 2. implements | Here the keyword is , not . | focus: 1
step: 3. Printable extends Readable | means: whatever is is also . | focus: 2
step: 4. Printable | The promise of arrives automatically with , and the new promise of is added. | focus: 3
:::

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

`Note` implements only `Printable`. Even so it has both `read` and `print`. `read` came from the parent interface. `print` is `Printable`'s own method. Both bodies are in `Note`, both are public, and both return a short word. The first output line is `read`, and the second line is `print`.

If `Note` writes only `print` and forgets `read`, the compile will stop. The parent contract does not vanish. This forgotten mistake shows up in tab and menu code, where one interface is stacked on another and the class writes only the top method.

One interface can extend many interfaces. The class limit does not apply here.

```text
interface Printable extends Readable, Sharable {
}
```

`Printable` is now the union of three things: its own methods, `Readable`'s methods, and `Sharable`'s methods. The class that implements `Printable` will write the full list. `NoteDemo` shows the idea with one parent. In an interview, keep this line: a class extends one class, an interface can extend many interfaces, and a class can implement many interfaces.

You can also keep a variable on the parent interface. With `Readable page = new Note();`, `page.read()` will run. `page.print()` will not run, because `print` is not visible on the `Readable` type. The object has the method, but the variable's type hides it. Write a call only when the method exists on the type. This is the same rule that allows `area` on `Shape shape`, because `area` is written on `Shape`.

### 3.2 Abstract class versus interface

:::steps
title: Abstract class versus interface
subtitle: Like a worked trace of Abstract class versus interface
nodes: new | Square | Shape | extends
captions: start | check | result | edge
pill: ok | trace
step: 1. new | Neither makes a direct object with . | focus: 0
step: 2. Square | The difference is in their intention. | focus: 1
step: 3. Shape | An abstract class is the parent of a family. | focus: 2
step: 4. extends | An interface is the contract of a role. | focus: 3
:::

Both tools hide work. Neither makes a direct object with `new`. The difference is in their intention. An abstract class is the parent of a family. An interface is the contract of a role. `Square` is a `Shape`, so `extends` fits. `Upi` and `Card` are not each other's parent. Both can only charge, so `Payment` is an interface.

| Question | Abstract class | Interface |
| --- | --- | --- |
| Object from `new` | not created | not created |
| Class relation | one class extends | many interfaces implemented |
| Interface relation | a class may implement it | many interfaces extend |
| Fields | instance fields allowed | public static final |
| Methods | abstract or ordinary | public abstract, no body |
| Constructor | allowed | not present |

Choose an abstract class when children share state. Every shape has a name, or every shape has a common helper that converts units. That helper can be an ordinary method on the parent, and `area` can stay abstract. Choose an interface when different families need the same job. UPI is one payment rail. A card is another rail. Forcing them into a shared object tree would be artificial. A contract is enough.

One class can do both at once. It can extend one abstract or concrete parent, and implement many interfaces.

```text
class Card extends Audit implements Payment, Receipt {
}
```

`Audit` can be the parent of shared logs. `Payment` and `Receipt` are roles. That is an everyday backend shape: one parent, many contracts. The wrong shape is to make `Payment` a class and make both `Upi` and `Card` its children when there is no shared field between them. The tree gets deep, and useless parents stand around in tests.

One more practical rule. Put the interface method's name in the caller's language, not in the implementation's language. `charge` is right. `chargeThroughBankSwitch` is bad on an interface, because a second implementation does not use a bank switch at all. The inner method stays in the class. Outside, only the promise remains.

When a compile error says a method is missing, read the full chain of the interface. If the error is on `Note`, do not look only at `Printable`. Look at `Readable` too. When the error says weaker access, add `public` on the implementing method. When the error says a class cannot extend more than one class, turn the second parent into an interface, or make that parent an object field. These three errors are the reverse side of the three rules in this chapter.

## Summary

- **1. Abstraction.** It is a thought first, and a keyword later.
- **2. Interfaces in Java.** In it you write the method name, the parameters, and the return type.
- **3. Inheritance in interfaces.** An interface can extend another interface.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. In `ShapeDemo`, why is `Shape shape = new Square(6)` allowed, and why is `new Shape()` not allowed?

:::answer
Start from `ShapeDemo`, `Shape shape = new Square(6)`, `new Shape()`. public class ShapeDemo { public static void main(String[] args) { // you cannot new Shape(); the variable can still hold a Square Shape shape = new Square(6); System.out.println(shape.area()); } } ``` Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why does `Square`'s `area` return 36 for a side of 6? Which class holds the formula?

:::answer
Start from `Square`, `area`. It is a thought first, and a keyword later. You decide which name the outside code will see, and which calculation will stay inside. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. If you do not write `public` and `abstract` on an interface method, which access and which kind does the compiler give it?

:::answer
Start from `public`, `abstract`. Even if you do not write `public` and `abstract` on an interface method, the compiler adds them. A method without a body is public and abstract. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why is an interface field not an ordinary instance field? Explain `public static final` in your own words.

:::answer
Start from `public static final`. | Question | Abstract class | Interface | | --- | --- | --- | | Object from `new` | not created | not created | | Class relation | one class extends | many interfaces implemented | | Interface relation | a class may implement it | many interfaces extend | | Fields | instance fields allowed | public static final | | Methods | abstract or ordinary | public abstract, no body | | Constructor | allowed | not present | Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. In `Checkout` the first print is 200 and the second is 210. The variable's type is `Payment` both times, so why is the result different?

:::answer
Start from `Checkout`, `Payment`. The first line creates a `Upi` and stores it in a `Payment` variable. `charge(200)` runs the UPI body, which returns the amount as it is. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. `Note` implements only `Printable`, so why must it still write `read`?

:::answer
Start from `Note`, `Printable`, `read`. Both bodies are in `Note`, both are public, and both return a short word. The first output line is `read`, and the second line is `print`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why can one class not extend two classes, and how can it implement two interfaces?

:::answer
Start from the sample in the question. `Printable` is now the union of three things: its own methods, `Readable`'s methods, and `Sharable`'s methods. The class that implements `Printable` will write the full list. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `FeeCheck.java`. Keep an interface `Payment` whose method is `int charge(int amount)`. Make two classes, `Upi` and `Card`. Both should implement `Payment`. The UPI `charge` should return the amount as it is. The card `charge` should add a flat fee to the amount. You choose the fee number, and keep it in one place.

In `main`, keep the variable's type as `Payment`. First put a UPI object in it and print `charge` on 500. Then put a Card object in the same variable and print `charge` on 500. The card line should be larger than the UPI line by the fee.

Rules:

- Do not write `new Payment()`. That will not compile, and that is the point of the assignment.
- Keep the implementing methods `public`.
- Keep the fee formula only inside `Card`. Do not open a calculation such as `500 + 10` inside `main`.
- Do not rewrite this assignment as an abstract class. This is practice for an interface and `implements`.
- The program should compile, and it should print two lines.

Bonus: make a small interface `Receipt` with `String slip()`, and let `Card` implement that too. In `main`, call slip only when the variable's type is `Receipt`, or when the variable is a `Card`. Try calling `slip` on a `Payment` variable, see what the compiler says, then remove that line.

## Q&A

:::qa
What is the difference between an abstract class and an interface?
---
An abstract class is a parent class. It can have fields, a constructor, ordinary methods, and abstract methods. You do not create its object directly. The child class writes the body of the abstract methods. `Square` extends `Shape` because a square is a shape and the area formula belongs to the child.

An interface is a contract. Methods without a body are public and abstract, and fields are public static final. A class `implements` it. UPI and Card are not each other's parent; both play the role of `Payment`. If there is shared state, think of an abstract class. If different types need the same job, think of an interface.
:::

:::qa
Why does the class mark an interface method public?
---
An interface method is public, whether you write `public` in the interface or not. That is the compiler's default. When a class implements that method, it cannot reduce the visibility. Without `public` the method becomes package-private, and that is smaller than the public contract.

That is why both `Upi` and `Card` have `public int charge`. The compiler error "weaker access" is stating this rule. The field default is different: an interface field is public static final, which means a constant. Do not turn it into an object's private balance.
:::

:::qa
A class can implement many interfaces. Why can it not extend many classes?
---
In Java a class has one parent. Two parent classes can have methods of the same name and different fields, and the language does not allow that tangle in class inheritance. So only one class name comes after `extends`. `Card extends Upi, Audit` does not compile.

Interfaces exist for many roles. `class Card implements Payment, Receipt` is allowed. Card will write the methods of both contracts. An interface itself can extend many interfaces, as in `Printable extends Readable`. The rule is: one parent class on a class, many interfaces on a class, and many parent interfaces on an interface.
:::

:::qa
Why is there no direct object of an abstract class or an interface?
---
An abstract class can have a method with no body. If that method were called on the object, the JVM would have nothing to run. That is why `new Shape()` is blocked. An interface object is not created because an interface is not a box of data. It has no constructor, and the bodies of its methods live in a class.

A variable can still have those types. `Shape shape = new Square(6)` and `Payment method = new Upi()` are both this pattern. The type shows the promise. The object fulfills the promise. `main` does not know the formula, yet it can still call `area` or `charge`.
:::

:::qa
Why does the same Payment variable in Checkout print 200 and 210?
---
First the variable holds `Upi`. `Upi.charge` returns the amount, so 200 is printed. Then a `Card` is placed in the same variable. `Card.charge` adds 10 to the amount, so 210 is printed. The type is `Payment` both times, and the object has changed.

That is why the fee calculation is not written in `main`. If the card fee changes later, `Card`'s method changes. Code that calls `charge` on `Payment` does not change. Abstraction shows up here: the caller does not know how, the caller knows what.
:::

:::qa
What effect does Printable extends Readable have on Note?
---
As soon as `Note` implements `Printable`, it must write both `print` and `read`. `read` is a method of the parent interface. Inheritance of interfaces means the upper contract is included in the lower contract. In the output, `read` is printed first, then `print`, because `main` calls them in that order.

If you write `Readable page = new Note()`, then `page.read()` will run and `page.print()` will not compile. The method is inside the object, but the `Readable` type does not show it. Write a call only for a method that exists on the variable's type.
:::
