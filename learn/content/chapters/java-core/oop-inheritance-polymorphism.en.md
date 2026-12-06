---
title: OOP Inheritance and Polymorphism
slug: oop-inheritance-polymorphism
section: java-core
description: How extends shares a parent method, how overriding replaces the body, and why a parent reference still runs the child.
tags: [inheritance, polymorphism, overriding]
---

## Introduction

`BankAccount` and `Book` were separate classes. Sometimes two classes belong to one family. A bike is a kind of vehicle. A manager is a kind of employee. Inheritance keeps that family in code. The child class takes methods from the parent, and where a new result is needed it supplies a new body.

This chapter asks three questions. How does `extends` give the child the parent's behaviour, and how does `super` call the parent's body? What is the difference between overriding and overloading, and how does `@Override` catch a typo? If a parent-type reference points at a child object, which method runs?

There are two programs. `Fleet` stores a `Bike` in a `Vehicle` variable and calls `fuel()`. `Office` stores a `Manager` in an `Employee` variable and calls `role()`. In both, the variable's type is the parent and the object is the child. The output is not the parent's word. The output is the child's word. That difference is the lesson of this chapter.

In a backend service there is often a list that holds several roles. Each object brings its own body. You do not write a long chain of `if`. Java looks at the real object at the moment of the call. That is called dynamic dispatch. The name is large. The work is small: the variable's type gives permission, and the object's class chooses the body.

## 1. extends

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: bike ko Vehicle se extend karke parent behaviour rakhta hai.
en: IRCTC lets a bike extend a vehicle and keep the parent behavior. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Child keeps parent
subtitle: Like IRCTC keeping a bike inside the vehicle family
nodes: Vehicle | Bike | fuel
captions: parent | child | shared method
pill: ok | inherited
step: 1. Bike extends Vehicle | The child keeps the parent fuel method | focus: 0
step: 2. No override yet | The call can still return unknown | focus: 1
step: 3. fuel | In "Child keeps parent", fuel is the last stop, after Bike. The note "shared method" is what you check on this stop: fuel means shared method at this moment. | focus: 2
:::

Read `class Bike extends Vehicle`: Bike is a child of Vehicle. A method that Vehicle has, Bike keeps, until Bike itself writes a new body under that name. This relationship is called is-a. A bike is a vehicle. If that sentence feels false, do not use `extends`. Do not build a family only to reuse code.

### 1.1 Child keeps parent behaviour

:::steps
title: Child keeps parent behaviour
subtitle: Like a worked trace of Child keeps parent behaviour
nodes: Vehicle | fuel | "unknown" | Bike
captions: start | check | result | edge
pill: ok | trace
step: 1. Vehicle | Bike has written its own fuel, so a call on a Bike returns "petrol". | focus: 0
step: 2. fuel | Suppose Bike never writes fuel. | focus: 1
step: 3. "unknown" | Then Bike receives Vehicle's method. | focus: 2
step: 4. Bike | The parent's behaviour is already there. | focus: 3
:::

`Vehicle`'s `fuel` method returns `"unknown"`. `Bike` has written its own `fuel`, so a call on a Bike returns `"petrol"`. Suppose Bike never writes `fuel`. Then Bike receives Vehicle's method. `parked.fuel()` prints `"unknown"`. The child is not empty. The parent's behaviour is already there.

The same idea applies to fields, when the parent has fields. In this program the parent has no field, only one method. The method body is shared until an override. After the override, the child's body runs for that name. The parent's body does not disappear. You can still call it with `super`. That is the next subsection.

A class can extend only one class. `Bike` cannot extend both `Vehicle` and `Cycle` at once. Java keeps single inheritance for classes, so the question "which parent body" stays singular. If you need several contracts, an interface comes later. For now `extends` stops at one parent.

Constructors are not inherited. The child does not receive the parent's constructors automatically the way it receives methods. These files do not declare any constructor. Java gives every class an empty constructor, and that constructor calls the parent's empty constructor. Later, if the parent keeps only a constructor with parameters, the child must write `super(...)` itself. Right now both classes run on the empty constructor. The program creates them with `new Bike()`.

### 1.2 super briefly

`super` speaks to the parent. Inside a method, `super.fuel()` runs Vehicle's body, even while you are inside Bike. If the child wants to join its own text to the parent's text, first take the parent's answer with `super`, then add the child's part. The programs in this chapter do not use `super`. Bike replaces the old body with a direct `"petrol"`. If the old body were needed, we would write `super`.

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

## 2. Overriding

:::company
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: har vehicle type ko apna fuel rule deta hai, naam same rakh ke.
en: Uber gives each vehicle type its own fuel rule while keeping the same method name. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Same method, new body
subtitle: Like Uber giving a bike a fuel rule different from a car
nodes: Vehicle | Bike | @Override
captions: old body | new body | compiler check
pill: ok | overridden
step: 2. The signature stays the same | Bike changes the fuel body to petrol | focus: 1
step: 3. @Override catches a typo | A wrong name fails at compile time | focus: 2
step: 1. Vehicle | In "Same method, new body", Vehicle is the first stop, before Bike. The note "old body" is what you check on this stop: Vehicle means old body at this moment. | focus: 0
:::

A child can give the same method a new meaning. The name stays, the parameters stay, the body is new. That is overriding. Overloading shares the sound of the name. The work is different. Keep both in mind together, and do not mix them.

### 2.1 Same method new body

:::steps
title: Same method new body
subtitle: Like a worked trace of Same method new body
nodes: Vehicle.fuel() | String | Bike.fuel() | "unknown"
captions: start | check | result | edge
pill: ok | trace
step: 1. Vehicle.fuel() | The signature of Vehicle.fuel() is: no parameters, return type String. | focus: 0
step: 2. String | The signature of is the same. | focus: 1
step: 3. Bike.fuel() | Because the signature is the same, Bike did not add a new method. | focus: 2
step: 4. "unknown" | It replaced the body of the parent method, for calls that land on a Bike. | focus: 3
:::

The signature of `Vehicle.fuel()` is: no parameters, return type `String`. The signature of `Bike.fuel()` is the same. The body is different. Vehicle returns `"unknown"`. Bike returns `"petrol"`. Because the signature is the same, Bike did not add a new method. It replaced the body of the parent method, for calls that land on a Bike.

If Bike writes `fuel(int litres)`, that is not an override. The parameter list is different. That is an overload, or simply a new method. The parent's `fuel()` is still available on Bike. `parked.fuel()` with no argument will run the parent body. You may think an override happened. It did not. The lists must match.

Overloading is chosen at compile time from the arguments. `area(4)` and `area(4, 5)` worked that way. Overriding is chosen at run time from the object's class. When you write the call, you do not always know whether the object is a Bike or some other child. Java looks when the call happens. That is the dynamic dispatch of the next section. An overload does not get that dispatch. In an overload the compiler has already bound the body.

The return type must stay compatible too. Here both are `String`. Do not shrink access. In these files the method is package-visible, in both parent and child. Do not turn the rules into a full law yet. Keep the signature the same and change the body. That is an override.

### 2.2 @Override

`@Override` tells the compiler: this method is replacing a parent method. The parent must have the same name and the same parameters. If you write `fueL`, or if you add a parameter by mistake, a compile error appears. The error is useful. It tells you that the override did not happen.

Without the annotation, a typo creates a new method. The program compiles. `parked.fuel()` still prints `"unknown"`, because the real `fuel` is the parent's. You look at the output and think the logic is wrong. The logic was fine. The name was wrong. `@Override` turns that hour into a compile error. The annotation does not change behaviour when the override is correct. It is only a check.

Both programs put this annotation on the method. On `Bike.fuel`, and on `Manager.role`. If you remove the annotation, the output does not change, as long as the signature is correct. The annotation is there so that if the signature breaks tomorrow, today's silence does not remain. When you write a new override, keep the habit of the annotation.

## 3. Polymorphism

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: alag vehicle types ko ek parent type se chalata hai.
en: Google Maps treats bikes and cars as one vehicle type. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Parent reference
subtitle: Like Google Maps treating a cab or a bike as one Vehicle
nodes: Vehicle | Bike | Car
captions: parent | child | child
pill: ok | dispatched
step: 1. The type is Vehicle | The caller only needs a ride | focus: 0
step: 2. The real object is a Bike | The bike fuel method runs | focus: 1
step: 3. Car | In "Parent reference", Car is the last stop, after Bike. The note "child" is what you check on this stop: Car means child at this moment. | focus: 2
:::

The plain meaning of polymorphism here is this: one reference type, many object shapes. The variable is `Vehicle`. The object can be a `Bike`, and later some other child. The call `fuel()` stays written the same way. The body changes according to the object.

### 3.1 Parent reference

:::steps
title: Parent reference
subtitle: Like a worked trace of Parent reference
nodes: Vehicle parked = new Bike(); | parked | Vehicle | fuel()
captions: start | check | result | edge
pill: ok | trace
step: 1. Vehicle parked = new Bike(); | puts two types on one line. | focus: 0
step: 2. parked | The left side is the reference type. | focus: 1
step: 3. Vehicle | That is the compile-time contract. | focus: 2
step: 4. fuel() | On you can write only the methods that has. | focus: 3
:::

`Vehicle parked = new Bike();` puts two types on one line. The left side is the reference type. That is the compile-time contract. On `parked` you can write only the methods that `Vehicle` has. `fuel()` is on Vehicle, so the call compiles. Suppose Bike has another method, `ringBell()`, which is not on Vehicle. `parked.ringBell()` will not compile. The reference type gives permission. Even if the object has an extra method, that method is not visible through the parent variable.

The right side creates the object. `new Bike()` builds a Bike on the heap. `parked` is its reference, even though the type is Vehicle. The object remains a Bike. The variable's type does not convert the object into a Vehicle. It only limits your view to Vehicle's contract.

`instanceof` looks at the real object. `parked instanceof Bike` is true, because the heap holds a Bike. The variable is written as `Vehicle`, and that does not make the check false. `instanceof` asks: is this object of this class, or of a child of this class? Here it is directly a Bike. When you need to see the real class behind a parent reference, `instanceof` is a direct tool. In everyday code, use polymorphism first. Keep `instanceof` for the moment when a different class truly needs a different path.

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

### 3.2 The real method that runs

:::steps
title: The real method that runs
subtitle: Like a worked trace of The real method that runs
nodes: parked.fuel() | fuel() | Bike | "petrol"
captions: start | check | result | edge
pill: ok | trace
step: 1. parked.fuel() | Dynamic dispatch has a simple meaning. | focus: 0
step: 2. fuel() | From the variable's type, Java accepts that is allowed. | focus: 1
step: 3. Bike | When it chooses the body, it does not look at the variable. | focus: 2
step: 4. "petrol" | It looks at the object the reference points to. | focus: 3
:::

Dynamic dispatch has a simple meaning. The call `parked.fuel()` arrives. From the variable's type, Java accepts that `fuel()` is allowed. When it chooses the body, it does not look at the variable. It looks at the object the reference points to. The object is a `Bike`. Bike has overridden `fuel()`. Bike's body runs. The result is `"petrol"`.

If dispatch looked at the variable's type, the result would be `"unknown"`, because the variable is `Vehicle`. The output is the opposite. That is what makes the rule firm: permission comes from the reference type, the body comes from the object's class. The parent's body runs only when the child has not overridden that method.

`Office` shows the same rule on a second family. In `Employee person = new Manager();` the variable is an employee and the object is a manager. `role()` on Employee returns `"employee"`. Manager has overridden it and returned `"manager"`. The call `person.role()` prints manager. The name `person` tries to hand you the employee word. Dispatch does not follow that name.

> Remember this: the variable's type says which method you may call. The object's class says which body will run. That is called dynamic dispatch.

Picture a list, without a third Java file. Several `Employee` references, some objects are `Manager`, some are plain `Employee`. In the loop you write `person.role()`. On each turn, that object's body runs. You do not check the class with `if` and write a separate print. When a new child class arrives, the loop stays the same, and the new body supplies its own word. That is the everyday benefit of polymorphism.

Do not bring overload back in here. `role()` and `role(int shift)` would be overloads, and the compiler chooses from the arguments. The two bodies of `role()`, parent and child, are an override. Which of them runs is decided by the object, not by the arguments. The names sound alike. The time is different. Overload is compile time. Override is run time.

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

## Summary

- **1. extends.** Read `class Bike extends Vehicle`: Bike is a child of Vehicle.
- **2. Overriding.** A child can give the same method a new meaning.
- **3. Polymorphism.** The plain meaning of polymorphism here is this: one reference type, many object shapes.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. If `Bike` does not write `fuel`, what does `new Bike().fuel()` return, and why?

:::answer
**Answer:** If `Bike` does not write `fuel`, `new Bike().fuel()` returns `"unknown"`, because Bike already has the body from Vehicle.

1. `extends` means Bike is a child of Vehicle. A child can use the parent's methods until it writes a new body.
2. Vehicle's `fuel` takes no parameter and returns `"unknown"`.
3. There is no `fuel` written inside Bike. The call `new Bike().fuel()` looks on Bike, does not find a new body, and runs the parent body.
4. The result is `"unknown"`. A Bike is not an empty class. The parent's method is already available on it.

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

**Edges:** If Bike itself returns `"petrol"`, this same call returns `"petrol"`. `new Vehicle().fuel()` is also `"unknown"`, because the object is the parent. With no Bike object, there is no call. A `null` return appears only if the parent returns `null`. Here the parent returns `"unknown"`, not `null`.
:::

2. Which body does `super.fuel()` run when it is called from inside Bike?

:::answer
**Answer:** `super.fuel()`, called from inside Bike, runs the Vehicle body. The result is `"unknown"`, even though the call is written in Bike's code.

1. `super` means the parent. Here the parent is `Vehicle`.
2. Bike's method `fromParent` contains `super.fuel()`. That line does not run a `"petrol"` body of Bike's own. It goes straight into the parent body.
3. Vehicle does `return "unknown"`. That String comes back.
4. If Bike returned its own `"petrol"` instead of using `super`, the parent body would not run for this call.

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

**Edges:** If the parent has no `fuel`, `super.fuel()` does not compile. Bike can join `super.fuel()` with its own text, such as the parent's word plus `" petrol"`. On one object, `super` still runs the parent body. A `null` comes back only when the parent returns `null`. Here the text is `"unknown"`.
:::

3. Why does `fuel(int litres)` not override `fuel()`?

:::answer
**Answer:** `fuel(int litres)` does not override `fuel()`, because the parameter list is different. A call with no argument runs the parent body and returns `"unknown"`.

1. Override happens when the name is the same and the parameters are the same. A signature is the name plus the parameter list.
2. The list of `fuel()` is empty. The list of `fuel(int litres)` is one `int`. These are two methods.
3. After `Vehicle parked = new Bike()`, `parked.fuel()` with no argument runs the parent body. The print is `"unknown"`.
4. `new Bike().fuel(2)` runs Bike's new method and returns `"petrol"`. It is easy to think this was an override. It was not. The `2` only reached the second method.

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

**Edges:** `fuel(0)` is still the new method, not an override. Removing nothing from `fuel()` leaves the no-argument call returning `"unknown"` from the parent. Two methods with the same list, both `fuel()`, are an override. `null` litres do not apply, because the type is `int`. A wrong name such as `fueL()` is not an override either.
:::

4. Overloading is chosen at compile time. When is overriding chosen?

:::answer
**Answer:** Overriding is chosen at run time, when the call happens and Java looks at the class of the real object. Overloading is chosen at compile time from the arguments.

1. `plain` is a `Vehicle` object. `plain.fuel()` runs Vehicle's body and returns `"unknown"`.
2. The variable `parked` has type `Vehicle`, but `new Bike()` built a Bike object. Override means the child replaced the body of the same `fuel()`.
3. While you write the calls, both lines look like `fuel()`. The compiler only checks that `Vehicle` has `fuel()`.
4. When it picks the body, Java does not look at the variable's type. It looks at the object. On a Bike object, Bike's body runs and returns `"petrol"`. That choice is called dynamic dispatch: at run time the real object picks the body.

```java InhWhenAnswer.java run
public class InhWhenAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
        @Override
        String fuel() {
            return "petrol";
        }
    }

    public static void main(String[] args) {
        // the call is written once; the object present at run time picks the body
        Vehicle plain = new Vehicle();
        Vehicle parked = new Bike();
        System.out.println(plain.fuel());
        System.out.println(parked.fuel());
    }
}
```

**Expected output**

```output
unknown
petrol
```

**Edges:** If both variables are `Vehicle` and both objects are `Vehicle`, both calls return `"unknown"`. One Bike object held by two `Vehicle` variables makes both calls return `"petrol"`. If Bike never writes `fuel`, a Bike object also returns `"unknown"`. `fuel()` on a `null` reference crashes, and dispatch never starts.
:::

5. If you remove `@Override` and the name is correct, why does the output stay the same? If the name is wrong, what does the annotation save you from?

:::answer
**Answer:** Remove `@Override` and, when the name `fuel` and the empty parameter list are correct, the output stays `"petrol"`. When the name is wrong, the annotation saves you by failing the compile instead of quietly adding a new method.

1. The annotation is a check. It does not change behaviour when the signature already matches the parent.
2. Even without `@Override`, `String fuel()` on Bike replaces the parent's `fuel()`. `parked.fuel()` returns `"petrol"`.
3. Spell the name `fueL` and leave the annotation off, and the compiler accepts a new method. `parked.fuel()` runs the parent body and prints `"unknown"`. The program runs, and the override did not happen.
4. `@Override` stops on that wrong name. The error arrives at compile time, not after an hour of the wrong output.

```java InhAnnAnswer.java run
public class InhAnnAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
        String fuel() {
            return "petrol";
        }
    }

    public static void main(String[] args) {
        // the name and parameter list already match, so the annotation is only a check
        Vehicle parked = new Bike();
        System.out.println(parked.fuel());
    }
}
```

**Expected output**

```output
petrol
```

**Edges:** Put the annotation on a correct signature or leave it off, and one Bike object still returns `"petrol"`. A parent object does not need the annotation, and the call returns `"unknown"`. An annotation plus an extra parameter fails the compile. Drop the annotation and add a parameter, and the program runs with the old `fuel()` still belonging to the parent.
:::

6. In `Vehicle parked = new Bike()`, why does `parked.fuel()` return `"petrol"` and not `"unknown"`?

:::answer
**Answer:** In `Vehicle parked = new Bike()`, `parked.fuel()` returns `"petrol"` and not `"unknown"`, because the object is a Bike and Bike overrode `fuel()`.

1. The left side, `Vehicle`, is the permission: you may call `fuel()`, because the parent has that method.
2. The right side, `new Bike()`, builds a Bike on the heap. The variable's type does not turn the object into a plain Vehicle.
3. The call arrives. Java looks at the object's class. Bike's body is `return "petrol"`.
4. `"unknown"` appears when Bike does not override, or when the object really is a `Vehicle`. In this run the object is a Bike.

```java InhParkAnswer.java run
public class InhParkAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
        @Override
        String fuel() {
            return "petrol";
        }
    }

    public static void main(String[] args) {
        // parked is typed as Vehicle, but the object on the heap is a Bike
        Vehicle parked = new Bike();
        System.out.println(parked.fuel());
    }
}
```

**Expected output**

```output
petrol
```

**Edges:** `Vehicle parked = new Vehicle()` returns `"unknown"`. `Bike parkedBike = new Bike()` also returns `"petrol"`. Writing the variable's type as Bike does not change that result. If `parked` is `null`, `fuel()` crashes. Two Bike objects both return `"petrol"`. Another child that does not write `fuel` returns `"unknown"`.
:::

7. Why is `parked instanceof Bike` true when the variable's type is `Vehicle`?

:::answer
**Answer:** `parked instanceof Bike` is true because the object on the heap is a Bike. Writing `Vehicle` on the variable does not make this check false.

1. `instanceof` asks: is this object of this class, or of a child of this class? It does not ask what type was written on the variable.
2. `new Bike()` built a Bike. `parked` is a reference to it, even though the type says `Vehicle`.
3. A Bike is a Bike, so the first check is true. A Bike is a child of Vehicle, so `parked instanceof Vehicle` is also true.
4. The reference type only says which methods you may call. `instanceof` looks at the real class.

```java InhInstAnswer.java run
public class InhInstAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
        @Override
        String fuel() {
            return "petrol";
        }
    }

    public static void main(String[] args) {
        // instanceof looks at the object, not at the type written on the variable
        Vehicle parked = new Bike();
        System.out.println(parked instanceof Bike);
        System.out.println(parked instanceof Vehicle);
    }
}
```

**Expected output**

```output
true
true
```

**Edges:** On `new Vehicle()`, `instanceof Bike` is false and `instanceof Vehicle` is true. If `parked` is `null`, `instanceof` returns false and does not crash. Checking one Bike through two variables returns true both times. Another child that is not a Bike makes `instanceof Bike` false.
:::

## Assignment

Write `LampRoom.java`. Keep the public class named `LampRoom`, because the file name and the public class name must match. In the same file keep two more classes, without `public`, the way `Fleet` keeps `Vehicle` and `Bike`. `Lamp`'s method `glow` should return `"off"`. `DeskLamp` should extend `Lamp`, override `glow`, and return `"on"`. Add `@Override`. Put `main` in the public class `LampRoom`.

In `main`, write `Lamp desk = new DeskLamp();`. Print `desk.glow()`. Then print `desk instanceof DeskLamp`. The variable's type must stay `Lamp`. `DeskLamp desk = new DeskLamp()` hides the polymorphism part.

The output should be:

```text
on
true
```

Rules:

- Keep the parameter list of `glow` the same in the parent and the child. An extra parameter becomes an overload, not an override.
- Add `@Override`, so a wrong spelling stops the compile.
- Use a parent reference. Create the object with `new DeskLamp()`.
- `"off"` prints only when the override is missed. If the output is `"on"`, the body is the child's.

Bonus: inside `DeskLamp`, return `super.glow()` for one line, then change it back to `"on"`. The bonus run will show `"off"`. The final file should return to `"on"`.

## Q&A

:::qa
What does extends give the child?
---
`extends` gives the child the parent's methods. If Bike does not write `fuel`, Vehicle's body is available and the result is `"unknown"`. The child is not an empty class. The parent's behaviour is its starting point. Write your own body when the result must be different.

A class extends only one class. Two parents will not work together. Constructors are not inherited the way methods are. In these programs Java supplies the empty constructor itself. When the parent demands parameters, the child has to write `super(...)`.
:::

:::qa
When is super used?
---
Inside a method, `super.fuel()` runs the parent's body, even if the call is inside the child. `super` is useful when the child wants to keep the parent's result and add its own part. If the whole body must change, there is no need to write `super`. The `Fleet` program returns `"petrol"` directly.

In a constructor, `super(...)` calls the parent's constructor, and that call is the first line. If you write nothing, Java inserts `super()`, when the parent's empty constructor exists. `super` does not abandon the parent. It calls the parent on purpose.
:::

:::qa
How do you tell overriding and overloading apart?
---
Overloading is the same name and a different parameter list. `area(4)` and `area(4, 5)` were that kind of pair. The compiler looks at the arguments of the call and chooses the body at compile time. Overriding is the same name and the same parameter list, with a new body in the child class. `fuel()` exists on Vehicle and on Bike.

The override body is chosen at run time, from the object's class. `fuel(int litres)` does not override the parent's `fuel()`, because the list is different. The names sound alike, so people mix them. The test is this: if the parameters are the same, think override. If the parameters differ, think overload.
:::

:::qa
Why do we add the @Override annotation?
---
`@Override` asks the compiler to check that this signature exists on the parent. If the name is wrong, or an extra parameter appears, the compile stops. Without the annotation that typo becomes a new method. The program runs and the parent's body is printed. You treat the output as a logic mistake.

The annotation does not change the result of a correct override. If `fuel` is written correctly, `"petrol"` still appears without `@Override`. The annotation is for a future typo. Writing it on a new override is cheap protection.
:::

:::qa
Why does the child's method run on a parent reference?
---
In `Vehicle parked = new Bike()` the reference type is `Vehicle` and the object is `Bike`. `parked.fuel()` compiles because `fuel` is declared on Vehicle. At run time Java looks at the object. The object is a Bike and Bike has overridden `fuel`, so the body returns `"petrol"`. The variable's type does not hold the body at `"unknown"`.

That is called dynamic dispatch. Permission comes from the reference. The body comes from the object. In `Office` the same rule makes `role()` return `"manager"`. If dispatch looked at the variable, both programs would return the parent's word. The output shows that they do not.
:::

:::qa
How does instanceof check the real object?
---
`instanceof` looks at the class of the object on the heap, not at the type written on the variable. The type of `parked` is `Vehicle`, yet the object is a `Bike`, so `parked instanceof Bike` is true. The check asks whether the object is of that class or of a child of that class.

A parent reference does not show extra child methods at compile time. `instanceof` is useful when you truly need the class difference. For everyday `fuel()` and `role()` calls, dispatch is enough. Writing `instanceof` before every call turns polymorphism back into a chain of `if`.
:::
