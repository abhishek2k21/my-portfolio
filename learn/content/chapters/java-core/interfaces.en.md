---
title: Interfaces
slug: interfaces
section: java-core
description: An interface is a contract of methods. A class can implement several, and a default method can carry a small body.
tags: [interface, implements, default]
template: concept
---

## Why it matters

The abstraction chapter named an interface as the second tool and stopped there. This chapter is that contract. A bus ticket has a fare and a label. Those are two promises, not one parent full of fields. If both promises are abstract classes, the ticket cannot extend both, because a class has one parent. It can implement both interfaces, and the gate can hold the ticket as `Payable` without knowing it is also `Named`. Interviewers want that split, and what a field on an interface actually is. Where you'll see this in a real job: a payment call that only needs `fare()`, shared by a bus ticket and a later card that is not a ticket at all.

## Definition

An interface is a contract of method names. A class `implements` the contract and writes the bodies. The interface is not constructed. A variable of the interface type can point at any class that implements it.

Think of two stamps on one ticket. One stamp says "this can be charged". The other says "this has a label". The ticket is not a subclass of the stamp. It carries both.

Tiny example: `bus.fare()` is `25`, `bus.label()` is `bus`, and `bus.slip()` is `fare 25` from a default method.

## How it works

### implements, and public

An interface method is public. You do not write a weaker method in the class. `int fare()` without `public` does not compile as the implementation, because the class method would be hidden from other classes while the contract says anyone can call it. The programs write `public int fare()`. The interface itself can omit the word `public`. It is implied.

A class extends one class and can implement many interfaces. `BusTicket implements Payable, Named` is legal. `extends Ticket` and `extends Gate` together is not. That limit is why the fare promise moved off the abstract class when a second promise appeared. The abstract class remains the right parent when you need fields and a constructor. `Ticket` stored a name and ran `super`. `Payable` stores neither. It only demands `fare()`.

`Payable card = new BusTicket()` is the same polymorphism as a parent variable. `card.fare()` and `card.slip()` compile because they are on `Payable`. `card.label()` does not compile on that variable, because `label` is on `Named`, not on `Payable`. The object has both. The variable sees one contract. There is no cast in the program.

### default and the constant

A `default` method has a body on the interface. `slip()` returns `"fare " + fare()`. A class that does not write `slip` still has it. You write your own `slip` only when that ticket's sentence should differ. The default exists so a small shared sentence does not force an abstract class. It is not a place to hide fields of user state. The static chapter already said a user's name does not belong in one shared slot.

A field on an interface is `public static final` even when you write only `int BUS = 25`. There is one `BUS` on the interface, not one per ticket. `Fare.BUS` prints `25`. `Fare.BUS = 30` does not compile. That is a constant, the `final` from the variables chapter plus the one slot from the static chapter. It is not an instance field. If each ticket has its own fare number that can differ, that number is the return of `fare()`, or a field on the class, not a field on the interface.

| | abstract class | interface |
| --- | --- | --- |
| What it is | A parent with fields, a constructor, and methods, some abstract | A contract of methods, with no instance fields |
| Syntax | `abstract class Ticket` and `class BusTicket extends Ticket` | `interface Payable` and `class BusTicket implements Payable, Named` |
| When to use | Shared name, `super`, and one is-a parent | A capability, and a second capability beside it |
| Performance or memory | The object's fields live on that parent | No per-object field from the interface itself |
| Common pitfall | Extending two of them, which does not compile | Treating `int BUS = 25` as a field of each ticket |

Which one should you pick? One parent that owns the name and the constructor is an abstract class. A fare you might stick on something that is not a ticket is an interface. When you need both, extend the one class and implement the interfaces. Do not invent a second parent to hold `label`.

## Example

One class, two interfaces, and a default slip. Guess the three lines.

```java PaySlip.java run
public class PaySlip {
    public static void main(String[] args) {
        // one class, two interfaces, and a default slip
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
        System.out.println(bus.label());
        System.out.println(bus.slip());
    }
}

interface Payable {
    int fare();

    default String slip() {
        return "fare " + fare();
    }
}

interface Named {
    String label();
}

class BusTicket implements Payable, Named {
    public int fare() {
        return 25;
    }

    public String label() {
        return "bus";
    }
}
```

**Expected output**

```output
25
bus
fare 25
```

`fare` and `label` are the two contracts, so both methods are `public` on the class. `slip` is not written on `BusTicket`. The default calls `fare()` on the same object and builds `fare 25`. A class that forgot `public` on `fare` would not compile. The fix is the word `public` on the method, which the program already has. The class did not extend a second parent.

The variable is the interface. Guess the two lines. `label` is not called here.

```java PayRef.java run
public class PayRef {
    public static void main(String[] args) {
        // the variable is the interface; fare and slip are on it
        Payable card = new BusTicket();
        System.out.println(card.fare());
        System.out.println(card.slip());
    }
}

interface Payable {
    int fare();

    default String slip() {
        return "fare " + fare();
    }
}

class BusTicket implements Payable {
    public int fare() {
        return 25;
    }
}
```

**Expected output**

```output
25
fare 25
```

`card` is `Payable`. Both calls are on that contract, so they compile, and the object supplies `fare`. `slip` is the default again. A call `card.label()` is not in this file because this `Payable` has no `label`, and the compiler would reject it. Add `Named` to the variable's type, or to the call's variable, when you need the label. Do not cast.

`BUS` is one constant. Guess both numbers.

```java FareBoard.java run
public class FareBoard {
    public static void main(String[] args) {
        // BUS is a public static final constant on the interface
        System.out.println(Fare.BUS);
        BusTicket bus = new BusTicket();
        System.out.println(bus.fare());
    }
}

interface Fare {
    int BUS = 25;

    int fare();
}

class BusTicket implements Fare {
    public int fare() {
        return BUS;
    }
}
```

**Expected output**

```output
25
25
```

`Fare.BUS` is the constant. `fare()` returns that same number, so both lines are `25`. A second ticket class that returned `40` would not change `BUS`. The constant is not the ticket's field. `Fare.BUS = 30` does not compile, because the field is final. The fix for a per-ticket number is a field on the class or a different return, not an assignment to `BUS`.

Try it yourself. `Payable card = new BusTicket()` as in `PayRef`, and `Named` is a second interface the class does not implement. Does `card.slip()` compile, and does `card.label()` compile?

:::answer
card.slip() compiles and prints fare 25, because slip is a default on Payable and fare returns 25. card.label() does not compile. label is not on Payable, and this class does not implement Named. The variable only sees the contract it is declared as. Implement Named and hold the object in a Named variable, or in the class type, when you need label.
:::

## Common mistakes

- Writing the class method without `public`. The contract is public, so the body must be public.
- Extending two classes because you wanted two contracts. Implement two interfaces instead.
- Calling `new Payable()`. An interface is not constructed. `new` the class.
- Treating `int BUS = 25` as each object's fare. It is one final constant.
- Calling `label` on a `Payable` variable. The variable sees `Payable` only.
- Putting a user's name in a default method's hidden static slot. A default method may call `fare()`. It should not store who the user is.

## Summary

- **A contract.** An interface names methods. The class writes the bodies and uses `public`.
- **Many stamps.** A class extends one class and can implement several interfaces.
- **The variable.** A `Payable` variable can call `fare` and `slip`. It cannot call `label` unless that method is on `Payable`.
- **default.** A small body can live on the interface. The class inherits it unless it writes its own.
- **The constant.** An interface field is `public static final`. It is not a per-object fare.

The library-card project stays Coming soon. It will use the strings, the classes, and `equals` against `==` once it is written. The next teaching chapter after that project is packages and access, which is also still Coming soon.

## Practice

1. `BusTicket` implements `Payable` and `Named`. `fare` returns `25` and `label` returns `bus`. `slip` is the default. What do the three calls print?

:::answer
25, then bus, then fare 25. fare and label are the class methods, both public. slip is not written on the class. The default calls fare() and joins the word fare in front. new Payable() does not compile. new BusTicket() does.
:::

2. The interface says `int BUS = 25`. What does `Fare.BUS` print, and what happens if a line assigns `Fare.BUS = 30`?

:::answer
Fare.BUS prints 25. The assignment does not compile. An interface field is public, static, and final, so there is one BUS and it cannot be changed. A ticket that should charge 40 returns 40 from fare(). It does not write into BUS. That constant is shared, like a static final, not like a field on each object.
:::

## Interview Q&A

:::qa
When do you choose an interface instead of an abstract class?
---
Choose an interface for a capability that more than one kind of class might have, especially when those classes already have a parent. A class extends one class and can implement many interfaces. Payable demands fare and can live on a bus ticket or on something that is not a Ticket. An abstract class is the parent that owns fields and a constructor, which is what Ticket did with name and super. Do not extend a second class just to pick up label.
:::

:::qa
Why must the implementing method be public?
---
An interface method is public even if the interface does not write the word. A class method without public is invisible outside its package, which is weaker than the contract, so it does not compile. PaySlip writes public int fare() and public String label(). The fix for the compile error is that word, not a change to the interface. The call bus.fare() is then legal from main.
:::

:::qa
What does a default method add?
---
It adds a body on the interface so a class can inherit a small sentence. slip returns fare plus the number from fare(), and BusTicket does not write slip. You override it only when one class needs a different sentence. A default method is not a place for instance fields. The interface still has none. User state stays on the object, which was the static chapter's rule as well.
:::

:::qa
What is a field declared on an interface?
---
It is public, static, and final. int BUS = 25 is one constant, read as Fare.BUS, and an assignment to it does not compile. It is not a fare stored on each BusTicket. Two classes that implement Fare share that one BUS. A number that differs per object is a return value or a field on the class. FareBoard prints 25 twice because fare returns BUS, not because each object has a copy.
:::

:::qa
Why can a Payable variable not call label?
---
The compiler looks at the variable type. Payable has fare and slip. Named has label. PayRef holds the object as Payable, so fare and slip compile and label would not. The object may implement both, as PaySlip's BusTicket does, and then a BusTicket variable or a Named variable can call label. A cast is not used. Widen the variable's type to the contract you actually call.
:::
