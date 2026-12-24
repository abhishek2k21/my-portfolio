---
title: Abstract Classes
slug: abstract-classes
section: java-core
description: An abstract class is a half-written parent. You do not call new on it. Each concrete child fills the abstract method.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

In the previous chapter, we saw that callers should depend on *what* an action does rather than *how* it's implemented. An **abstract class** is Java's first tool for enforcing that rule.

Suppose a base `Ticket` class could be instantiated with no fare—both bus and metro passes could accidentally print `0` and charge nothing. Every ticket shares a receipt line (`name + fare`), yet only the specific child (`BusTicket` or `MetroTicket`) knows its real fare. Marking `Ticket` and `fare()` as `abstract` prevents anyone from calling `new Ticket(...)` and forces every concrete child to supply a real `fare()`.

In interviews, you are expected to explain that split: shared state and logic on the parent, and an abstract contract the child must fill.

Where you'll see this in a real job: a single receipt formatter shared across all ticket types, where each concrete type supplies its own pricing rule.

## Definition

An **abstract class** is a parent class that cannot be instantiated directly with `new`. It can hold fields, constructors, and normal concrete methods, along with **abstract methods**—method signatures without a body that every concrete child class is forced to implement.

Tiny example: after `Ticket bus = new BusTicket("Meera");`, calling `bus.line()` prints `Meera 25`, while `new Ticket("Meera")` fails to compile.

## How it works

### No new on the abstract type

You cannot call `new` on `abstract class Ticket`, but you *can* declare a variable of type `Ticket` and point it to a child object: `Ticket bus = new BusTicket("Meera");`. Just as in Polymorphism, your code can loop over `Ticket` references and call `line()` without caring whether each one is a bus or metro ticket.

A class can be declared `abstract` even if every method inside it already has a body (like `abstract class Gate` with a concrete `label()` method)—you do this when the parent represents a general category rather than something you should instantiate directly.

### The hole the child fills

`abstract int fare();` ends with a semicolon and has no `{}` body. Meanwhile, `line()` is concrete and returns `name + " " + fare()`. When `bus.line()` runs, dynamic dispatch calls `BusTicket`'s `fare()` (`25`), whereas `metro.line()` calls `MetroTicket`'s `fare()` (`40`). Leaving `fare()` concrete on `Ticket` returning `0` would compile and silently charge `0` if a child forgot to override it; making it `abstract` turns that oversight into a compile error.

Any child class that doesn't implement all inherited abstract methods must also be marked `abstract`. And yes—an abstract class *can* have a constructor (`Ticket(String name)`), which child classes call via `super(name)` to initialize shared fields, even though you can't call `new Ticket(...)` directly. (We keep `name` package-private here for brevity; in production code, keep fields `private` with encapsulation.)

| | abstract class | concrete class |
| --- | --- | --- |
| What it is | A parent with shared code and optional abstract methods | A complete class you can instantiate |
| Syntax | `abstract class Ticket` and `abstract int fare();` | `class BusTicket extends Ticket` implementing `fare()` |
| When to use | Shared state/logic where only children know a specific step | Something you actually create with `new` |
| Performance or memory | No direct instance of the abstract type itself | One object allocated per `new` |
| Common pitfall | Calling `new Ticket(...)` (won't compile) | Writing a dummy `return 0;` instead of `abstract` |

Which one should you pick? Put shared fields, constructors, and common logic on the `abstract` parent, and mark only the child-specific behavior `abstract`. (Next, we'll cover **interfaces**, which define contracts without constructors or instance fields.)

## Example

Two tickets, one `line`. Guess both lines. There is no `new Ticket`.

```java BusFare.java run
public class BusFare {
    public static void main(String[] args) {
        // line is shared; fare is filled in by each child
        Ticket bus = new BusTicket("Meera");
        Ticket metro = new MetroTicket("Rahul");
        System.out.println(bus.line());
        System.out.println(metro.line());
    }
}

abstract class Ticket {
    String name;

    Ticket(String name) {
        this.name = name;
    }

    abstract int fare();

    String line() {
        return name + " " + fare();
    }
}

class BusTicket extends Ticket {
    BusTicket(String name) {
        super(name);
    }

    int fare() {
        return 25;
    }
}

class MetroTicket extends Ticket {
    MetroTicket(String name) {
        super(name);
    }

    int fare() {
        return 40;
    }
}
```

**Expected output**

```output
Meera 25
Rahul 40
```

Both variables are `Ticket`. `line()` is the parent's method. It reads `name`, then calls `fare()`. On the bus object that call returns `25`. On the metro object it returns `40`. `super(name)` stored the name before `new` returned. That is the constructor rule. A child that omitted `fare()` would not compile unless it was abstract too. The fix is the method you see on each child. `new Ticket("Meera")` is not in the file, because it does not compile.

A gate with no abstract method can still be abstract. Guess the line.

```java NorthOnly.java run
public class NorthOnly {
    public static void main(String[] args) {
        // the abstract class has no abstract method and still cannot be new
        NorthGate gate = new NorthGate("north");
        System.out.println(gate.label());
    }
}

abstract class Gate {
    String name;

    Gate(String name) {
        this.name = name;
    }

    String label() {
        return name;
    }
}

class NorthGate extends Gate {
    NorthGate(String name) {
        super(name);
    }
}
```

**Expected output**

```output
north
```

`Gate` has a full `label` and is still abstract, so `new Gate("north")` does not compile. `NorthGate` is the thing you construct. `super(name)` runs the parent constructor. `label()` is inherited, not abstract. Abstract here means "do not make a bare gate". It does not mean "a method is missing". Use a missing method when the child must decide, as `fare` does. Use abstract alone when the category should not be an object.

Try it yourself. You add `class WalkTicket extends Ticket` and do not write `fare`. What does the compiler say? What is the smallest body that makes `new WalkTicket("Aman")` legal if the fare is `0` on purpose?

:::answer
WalkTicket does not compile while it is a concrete class, because fare has no body. The smallest fix is int fare() { return 0; } and a constructor that calls super(name). Returning 0 is honest only when a walk ticket really is free. If you do not know the fare yet, mark WalkTicket abstract too and do not call new on it.
:::

## Common mistakes

- Calling `new` on the abstract class. The variable may be that type. The object may not.
- Giving `fare` a body that returns `0` so the class compiles, then charging every rider nothing.
- Forgetting `fare` on a concrete child. The child must be abstract or must write the method.
- Forgetting `super(name)` in the child. The parent constructor still has to run.
- Marking a class abstract and also expecting `new Gate(...)` in tests. The test constructs `NorthGate`.
- Putting the fare in a field on `Ticket` and letting every child inherit `0`. The method is what the child replaces.

## Summary

- **No direct new.** An abstract class is a parent type. The object is a concrete child.
- **The hole.** An abstract method has no body. A concrete child must write one.
- **Shared code.** `line()` lives on the parent and calls `fare()`, so the child's number shows up in the parent's sentence.
- **Still a constructor.** Children call `super`. You do not call `new` on the abstract class to reach that constructor.
- **Category.** A class can be abstract with no abstract methods, when a bare instance would be a lie.

Next you will split the fare promise off the fields entirely. That is an interface. A class will be able to implement more than one.

## Practice

1. `Ticket bus = new BusTicket("Meera")` and `Ticket metro = new MetroTicket("Rahul")`. What does each `line()` print? Why is the number not written inside `line`?

:::answer
Meera 25 and Rahul 40. line is on Ticket and calls fare(). BusTicket.fare returns 25 and MetroTicket.fare returns 40, the same dispatch as an overridden method. The number is not in line because the two tickets do not share one fare. new Ticket("Meera") does not compile, so there is no object whose fare was left blank.
:::

2. `Gate` is abstract. It has a constructor and `label()`. It has no abstract method. What does `new NorthGate("north")` print from `label()`? What is wrong with `new Gate("north")`?

:::answer
label() prints north. super(name) stored the name and the child inherited label. new Gate("north") does not compile because the class is abstract, even though every method has a body. Abstract here means the category is not an object. The object is NorthGate.
:::

## Interview Q&A

:::qa
Why mark a class abstract instead of writing fare to return 0?
---
A concrete fare that returns 0 compiles and then charges nothing. It looks like a real ticket. abstract int fare() has no body, so a concrete child that forgets it does not compile. line() on the parent can still build the sentence, because it calls fare() and the object supplies the number. BusTicket returns 25. MetroTicket returns 40. The parent does not pretend those are the same.
:::

:::qa
Can you call new on an abstract class?
---
No. new Ticket("Meera") does not compile. Ticket bus = new BusTicket("Meera") does, because the variable is the parent type and the object is the child. The polymorphism rule is unchanged. What changed is that a half parent is no longer a legal object. An abstract class may still have a constructor. The child calls it with super. Nothing calls new on the abstract type.
:::

:::qa
Can a class be abstract with no abstract methods?
---
Yes. Gate has only label and a constructor, and new Gate("north") still does not compile. NorthGate extends it, calls super(name), and label prints north. You do this when the type is a category you would never hold by itself. You add an abstract method when every child must fill a hole, which is fare. Not when you only want to block new.
:::

:::qa
What must a concrete child do?
---
It must write a body for every abstract method it inherits. It must call the parent constructor the parent actually has. BusTicket writes fare and calls super(name). If it skips fare, it does not compile unless you mark BusTicket abstract too. Then you cannot new that either. A concrete class is one you are allowed to construct. Abstract means you are not.
:::

:::qa
How does line on the parent see the child's fare?
---
line calls fare(). The variable is Ticket and the object is BusTicket or MetroTicket, so the call uses the child's body. That is the rule from the polymorphism chapter. The parent method does not contain a switch on the class name. Adding a third ticket means a new child with its own fare. The loop that calls line does not change. An interface can hold the same kind of promise without fields. That is the next chapter.
:::
