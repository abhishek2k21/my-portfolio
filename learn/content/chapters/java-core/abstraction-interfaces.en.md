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
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: charge ka naam dikha hai aur fee ka hisaab andar chhupa hai.
en: Google Maps shows the name charge and hide the fee formula inside. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Hide the how
subtitle: Like Google Maps showing the caller only charge
nodes: Caller | charge | Fee
captions: outside | method name | hidden rule
pill: ok | abstracted
step: 2. The caller asks for charge | The side formula stays inside | focus: 1
step: 2. The fee changes inside | Lines that call charge stay the same | focus: 1
step: 1. Caller | In "Hide the how", Caller is the first stop, before charge. The note "outside" is what you check on this stop: Caller means outside at this moment. | focus: 0
step: 3. Fee | In "Hide the how", Fee is the last stop, after charge. The note "hidden rule" is what you check on this stop: Fee means hidden rule at this moment. | focus: 2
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
step: 4. Card | The area of a square is side * side. | focus: 3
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
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: uPI aur card ko ek Payment interface ke peeche rakhta hai.
en: Zomato keeps UPI and card behind one Payment interface. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: One Payment contract
subtitle: Like Zomato treating UPI and card as Payment
nodes: Payment | UPI | Card
captions: interface | implements | implements
pill: ok | charged
step: 1. Both write charge | The contract name stays the same | focus: 0
step: 2. The object changes | UPI returns 200 and card returns 210 | focus: 1
step: 3. Card | In "One Payment contract", Card is the last stop, after UPI. The note "implements" is what you check on this stop: Card means implements at this moment. | focus: 2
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
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: ek payment contract ko doosre contract ke upar chadha hai.
en: Swiggy stacks one payment contract on top of another contract. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Contract on contract
subtitle: Like Swiggy joining a printable slip to a readable contract
nodes: Readable | Printable | Note
captions: parent interface | child interface | class
pill: ok | both
step: 2. Printable extends Readable | The read promise comes along | focus: 1
step: 3. Note writes both methods | read and print both run | focus: 2
step: 1. Readable | In "Contract on contract", Readable is the first stop, before Printable. The note "parent interface" is what you check on this stop: Readable means parent interface at this moment. | focus: 0
:::

### 3.1 interface extends interface

:::steps
title: interface extends interface
subtitle: Like a worked trace of interface extends interface
nodes: extends | implements | Printable extends Readable | Printable
captions: start | check | result | edge
pill: ok | trace
step: 1. extends | An interface can extend another interface. | focus: 0
step: 2. implements | Here the keyword is extends, not implements. | focus: 1
step: 3. Printable extends Readable | Printable extends Readable means: whatever is Printable is also Readable. | focus: 2
step: 4. Printable | The promise of read arrives automatically with Printable, and the new promise of print is added. | focus: 3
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
step: 1. new | Neither makes a direct object with new. | focus: 0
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
**Answer:** In `ShapeDemo`, `Shape shape = new Square(6)` is allowed because the variable may have the abstract type while the object is a concrete Square. `new Shape()` is not allowed, because `area` on `Shape` is unfinished and that object cannot be built.

1. An abstract class means the class is unfinished. `area` has no body, only a promise that an `int` will come back.
2. The compiler rejects `new Shape()`. The JVM would have no body for that method, so an unfinished object cannot run.
3. `new Square(6)` builds a Square. Square wrote `area` as `side * side`. That object is complete.
4. The variable's type is `Shape`, so you may call `area()`. At run time the body is Square's. `6 * 6` is `36`.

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

**Edges:** `new Square(0)` builds an object and `area` returns `0`. `new Square(1)` returns `1`. If Square also skips `area`, Square must be `abstract` too, and `new Square` is blocked. If `shape` is `null`, `area()` crashes. Two Square objects, both with side `6`, both return `36`, and the objects stay separate.
:::

2. Why does `Square`'s `area` return 36 for a side of 6? Which class holds the formula?

:::answer
**Answer:** `area` is `36` for a side of `6` because Square does `side * side`. The formula lives inside Square. `Shape` has no formula.

1. `new Square(6)` stores `6` in the field `side`. `this.side = side` is that assignment.
2. The type of `shape` is `Shape`. `Shape` only says that `area()` will return a number. The body there is empty.
3. The call `shape.area()` looks at the object's class. The object is a `Square`, and `getClass().getSimpleName()` reports that name.
4. Square's body does `6 * 6`. The print is `36`. A circle's formula is not here, and Shape does not know it.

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

**Edges:** Side `0` gives area `0`, and the formula is still inside Square. Side `1` gives area `1`. A negative side such as `-6` still gives `36`, because a negative times a negative is positive. `area()` on a `null` shape crashes. A second formula appears when another child class writes its own body. One Square returns `36` every time it is asked.
:::

3. If you do not write `public` and `abstract` on an interface method, which access and which kind does the compiler give it?

:::answer
**Answer:** If you leave `public` and `abstract` off an interface method, the compiler adds them. A method with no body is public and abstract.

1. An interface is a contract. A contract is the method name, the parameters, and the return type. A class writes the body.
2. `int charge(int amount);` is the short form. The compiler reads it as `public abstract int charge(int amount);`.
3. Public means the method can be called from outside. Abstract means this interface has no body, so a class must supply one.
4. `Upi` wrote `public int charge` and returned `amount`. `method.charge(200)` returns `200`. Without `public`, the class method would be weaker than the contract, and the compiler stops.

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

**Edges:** On amount `0`, UPI returns `0`. On amount `1`, it returns `1`. `new Payment()` does not compile, because an interface object cannot be built. If `method` is `null`, `charge` crashes. Two classes that take the same contract must both use public methods, whether or not `public` is written on the interface.
:::

4. Why is an interface field not an ordinary instance field? Explain `public static final` in your own words.

:::answer
**Answer:** An interface field is not an ordinary instance field. The compiler makes it `public static final`: one shared constant, not a separate copy on every object, and a later assignment is blocked.

1. Inside an interface, `int FEE = 10` and `public static final int FEE = 10` mean the same thing.
2. Public means the name is visible outside. Static means the value exists once on the interface, not on an object. Final means a second assignment does not compile.
3. `Payment.FEE` reads `10` directly. No `new` is required, because this is not object data.
4. `Payment.FEE = 11` is rejected by the compiler. Do not keep a changing balance on an interface. A balance is data on an object.

```java AbsFieldAnswer.java run
public class AbsFieldAnswer {
    interface Payment {
        int FEE = 10;
    }

    public static void main(String[] args) {
        // FEE is one shared constant, read through the interface name
        System.out.println(Payment.FEE);
    }
}
```

**Expected output**

```output
10
```

**Edges:** If `FEE` is `0`, the read is `0`, and it still cannot change. Two variables that read `Payment.FEE` both see `10`. There are not two copies. A `null` object does not erase this constant. An instance field belongs on a class, not on an interface. Two interfaces may each declare a constant with the same name. When one class would mix them, write the name as `Payment.FEE`.
:::

5. In `Checkout` the first print is 200 and the second is 210. The variable's type is `Payment` both times, so why is the result different?

:::answer
**Answer:** In `Checkout` the first print is `200` and the second is `210`. The variable's type is `Payment` both times, and the object changed. UPI returns the amount, and Card adds `10`.

1. `Payment method = new Upi()` keeps the variable as `Payment` and builds a UPI object.
2. `method.charge(200)` runs the object's body. UPI does `return amount`. The print is `200`.
3. `method = new Card()` points that same variable at a new object. The type is still `Payment`.
4. `method.charge(200)` is now Card's body. `200 + 10` is `210`. The type did not change. The object changed, so the result changed.

```java AbsPayAnswer.java run
public class AbsPayAnswer {
    interface Payment {
        int charge(int amount);
    }

    static class Upi implements Payment {
        public int charge(int amount) {
            return amount;
        }
    }

    static class Card implements Payment {
        public int charge(int amount) {
            return amount + 10;
        }
    }

    public static void main(String[] args) {
        // same Payment variable, two objects, two bodies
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

**Edges:** On amount `0`, UPI returns `0` and Card returns `10`. On amount `1`, UPI returns `1` and Card returns `11`. If `method` is `null`, `charge` crashes. Assigning UPI twice keeps both prints at `200`. Card's fee is the fixed `10` here. The second amount is still `200`. The fee does not double the amount.
:::

6. `Note` implements only `Printable`, so why must it still write `read`?

:::answer
**Answer:** `Note` only implements `Printable`, and it still has to write `read`, because `Printable` extends `Readable`. The `read` promise arrives together with `Printable`.

1. `Readable` has the method `read`. `Printable extends Readable` means a Printable is also a Readable.
2. `print` is the new promise. `read` is the older promise that comes along on the child interface.
3. `class Note implements Printable` demands both methods. Write only `print` and the compile stops, because `read` is missing.
4. Note supplies both bodies. `note.read()` returns `"read"` and `note.print()` returns `"print"`.

```java AbsNoteAnswer.java run
public class AbsNoteAnswer {
    interface Readable {
        String read();
    }

    interface Printable extends Readable {
        String print();
    }

    static class Note implements Printable {
        public String read() {
            return "read";
        }

        public String print() {
            return "print";
        }
    }

    public static void main(String[] args) {
        // Printable includes Readable, so Note must supply read as well as print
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

**Edges:** If `read` returns an empty string, the print is blank, and the method still had to be written. Write one method and skip the other, and the compile fails. If `note` is `null`, both calls crash. Two Note objects can each offer both methods. Implementing `Readable` alone requires `read` and does not require `print`.
:::

7. Why can one class not extend two classes, and how can it implement two interfaces?

:::answer
**Answer:** One class cannot extend two classes, because Java allows one parent class. It can implement two interfaces, because those are two contracts, not two parent classes.

1. `class Card extends Upi, Audit` does not compile. Two parents could hold methods of the same name and different fields. The language does not allow that in class inheritance.
2. `class Card implements Payment, Receipt` is allowed. Card must write `charge` and must write `slip`.
3. `charge(200)` uses Card's body, `200 + 10`, and returns `210`. `slip()` returns `"slip"`.
4. Shared state can live on one parent class, or as one object stored inside another. A second contract comes from an interface.

```java AbsTwoAnswer.java run
public class AbsTwoAnswer {
    interface Payment {
        int charge(int amount);
    }

    interface Receipt {
        String slip();
    }

    static class Card implements Payment, Receipt {
        public int charge(int amount) {
            return amount + 10;
        }

        public String slip() {
            return "slip";
        }
    }

    public static void main(String[] args) {
        // one class may implement two interfaces; it may extend only one class
        Card card = new Card();
        System.out.println(card.charge(200));
        System.out.println(card.slip());
    }
}
```

**Expected output**

```output
210
slip
```

**Edges:** Implementing only `Payment` does not provide `slip`. If both interfaces declare the same `charge(int)`, one method can satisfy both contracts. If `card` is `null`, both calls crash. Two Card objects are separate, and the fee is `10` on both because the body is the same. One class may extend one class and implement several interfaces at the same time. Two `extends` targets together are rejected.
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
