---
title: Abstract Classes
slug: abstract-classes
section: java-core
description: An abstract class is a half-written parent. You do not call new on it, and each child must fill the abstract method.
tags: [abstract, class, fare]
template: concept
---

## Why it matters

The abstraction chapter already said the caller should see the action and not the steps. This chapter is the first Java tool for that, not a second definition of the idea. A ticket that can be constructed with no fare lets a bus pass and a metro pass both print `0`, and the counter charges nothing. The shared line, name plus fare, is real. The fare itself is not one number. An abstract method forces every child to supply that number, and `new` on the parent is refused so a half ticket cannot leave the constructor. Interviewers want that split: shared code on the parent, a hole the child must fill. Where you'll see this in a real job: one receipt line for every ticket, and a fare that only the bus or the metro knows.

## Definition

An abstract class is a parent you do not construct. It can hold fields, a constructor, and ordinary methods. An abstract method is a signature with no body. Each concrete child must write that body.

Think of a ticket form with the name already printed and the fare box empty. The clerk will not hand you the form. A bus ticket and a metro ticket each fill the box, then the shared line can be read.

Tiny example: `Ticket bus = new BusTicket("Meera")` then `bus.line()` prints `Meera 25`. `new Ticket("Meera")` does not compile.

## How it works

### No new on the abstract type

`abstract class Ticket` cannot be the target of `new`. The variable can still be `Ticket`. The polymorphism chapter showed a parent variable pointing at a child. That still works: `Ticket bus = new BusTicket("Meera")`. What does not work is `new Ticket(...)`. The object that exists is the child. The variable's type is the parent, so the loop can call `line()` without knowing bus from metro.

A class can be abstract even when every method has a body. `abstract class Gate` has only `label()`, and `new Gate("north")` still does not compile. You mark it abstract when the type is a category, not a thing you would hold. `new NorthGate("north")` is the object. Use abstract for that reason, not as a decoration on a class you do construct.

### The hole the child fills

`abstract int fare();` has a semicolon and no braces. `line()` is concrete. It returns `name + " " + fare()`. When `line` runs on a `BusTicket`, `fare()` is the child's method, the same dispatch as the polymorphism chapter, and the number is `25`. On a `MetroTicket` it is `40`. The parent could not have written one honest return, because the two fares differ. Leaving `fare` concrete and returning `0` would compile and charge nothing. Abstract makes that mistake a compile error on the child that forgets the method.

A child that does not write `fare` must itself be abstract. A concrete class, one you can `new`, has to fill every abstract method it inherits. The constructor on `Ticket` is still required in the sense that the children call `super(name)`. Abstract classes can have constructors. You just do not call `new` on them. `super` is how the name gets stored. `name` is not private here so the examples stay short. The encapsulation rule still applies when a later class hides the field. This chapter's point is the abstract method, not a second pass over `private`.

| | abstract class | concrete class |
| --- | --- | --- |
| What it is | A parent with shared code and at least the option of a missing body | A class you can construct |
| Syntax | `abstract class Ticket` and `abstract int fare();` | `class BusTicket extends Ticket` with a `fare` body |
| When to use | Every ticket has a line, and only the child knows the fare | The thing you actually `new` |
| Performance or memory | No object of the abstract type itself | One object per `new` |
| Common pitfall | `new Ticket(...)`, which does not compile | A concrete `fare` that returns `0` so the hole looks filled |

Which one should you pick? Shared fields and a method with a real body belong on the abstract parent. The part that has no single answer, the fare, is abstract. The bus and the metro are concrete. An interface, which has no constructor and no instance fields, is the next chapter. You will learn it there. This chapter does not write `interface`.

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

Both variables are `Ticket`. `line()` is the parent's method. It reads `name`, then calls `fare()`. On the bus object that call returns `25`. On the metro object it returns `40`. `super(name)` stored the name before `new` returned, which is the constructor rule. A child that omitted `fare()` would not compile unless it was abstract too. The fix is the method you see on each child. `new Ticket("Meera")` is not in the file because it does not compile.

A gate with no abstract method is still abstract. Guess the line.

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

`Gate` has a full `label` and is still abstract, so `new Gate("north")` does not compile. `NorthGate` is the thing you construct. `super(name)` runs the parent constructor. `label()` is inherited, not abstract. Abstract here means "do not make a bare gate". It does not mean "there is a missing method". Use a missing method when the child must decide, as `fare` does. Use abstract alone when the category should not be an object.

Try it yourself. You add `class WalkTicket extends Ticket` and do not write `fare`. What does the compiler say, and what is the smallest body that makes `new WalkTicket("Aman")` legal if the fare is `0` on purpose?

:::answer
WalkTicket does not compile while it is a concrete class, because fare has no body. The smallest fix is int fare() { return 0; } and a constructor that calls super(name). Returning 0 is honest only when a walk ticket really is free. If you do not know the fare yet, mark WalkTicket abstract too and do not call new on it.
:::

## Common mistakes

- Calling `new` on the abstract class. The variable may be that type. The object may not.
- Giving `fare` a body that returns `0` so the class compiles, then charging every rider nothing.
- Forgetting `fare` on a concrete child. The child must be abstract or must implement the method.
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

1. `Ticket bus = new BusTicket("Meera")` and `Ticket metro = new MetroTicket("Rahul")`. What does each `line()` print, and why is the number not written inside `line`?

:::answer
Meera 25 and Rahul 40. line is on Ticket and calls fare(). BusTicket.fare returns 25 and MetroTicket.fare returns 40, the same dispatch as an overridden method. The number is not in line because the two tickets do not share one fare. new Ticket("Meera") does not compile, so there is no object whose fare was left blank.
:::

2. `Gate` is abstract, has a constructor and `label()`, and has no abstract method. What does `new NorthGate("north")` print from `label()`, and what is wrong with `new Gate("north")`?

:::answer
label() prints north. super(name) stored the name and the child inherited label. new Gate("north") does not compile because the class is abstract, even though every method has a body. Abstract here means the category is not an object. The object is NorthGate.
:::

## Interview Q&A

:::qa
Why mark a class abstract instead of writing fare to return 0?
---
A concrete fare that returns 0 compiles and then charges nothing, which looks like a real ticket. abstract int fare() has no body, so a concrete child that forgets it does not compile. line() on the parent can still build the sentence, because it calls fare() and the object supplies the number. BusTicket returns 25. MetroTicket returns 40. The parent does not pretend those are the same.
:::

:::qa
Can you call new on an abstract class?
---
No. new Ticket("Meera") does not compile. Ticket bus = new BusTicket("Meera") does, because the variable is the parent type and the object is the child. The polymorphism rule is unchanged. What changed is that a half parent is no longer a legal object. An abstract class may still have a constructor. The child calls it with super. Nothing calls new on the abstract type.
:::

:::qa
Can a class be abstract with no abstract methods?
---
Yes. Gate has only label and a constructor, and new Gate("north") still does not compile. NorthGate extends it, calls super(name), and label prints north. You do this when the type is a category you would never hold by itself. You add an abstract method when every child must fill a hole, which is fare, not when you only want to block new.
:::

:::qa
What must a concrete child do?
---
It must write a body for every abstract method it inherits, and it must call the parent constructor the parent actually has. BusTicket writes fare and calls super(name). If it skips fare, it does not compile unless you mark BusTicket abstract too, and then you cannot new that either. A concrete class is one you are allowed to construct. Abstract means you are not.
:::

:::qa
How does line on the parent see the child's fare?
---
line calls fare(). The variable is Ticket and the object is BusTicket or MetroTicket, so the call uses the child's body, which is polymorphism from the polymorphism chapter. The parent method does not contain a switch on the class name. Adding a third ticket means a new child with its own fare, and the loop that calls line does not change. An interface can hold the same kind of promise without fields, and that is the next chapter.
:::
