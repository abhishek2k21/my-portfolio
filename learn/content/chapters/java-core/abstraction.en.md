---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction shows the caller the action and hides the mechanism. Encapsulation hides the data. They are different questions.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

When you press Withdraw on an ATM, you do not count the hundred-rupee notes or pick which tray they come from. If the screen forced you to do that work, every bank would expose different buttons and every caller would break whenever a tray changed. Calling `withdraw(200)` lets the ATM change its note size later without breaking any caller code. Interviewers often ask about abstraction alongside encapsulation and expect you to clearly explain the difference between the two. Where you'll see this in a real job: a payment call that simply says "charge this amount," keeping UPI steps and card steps hidden behind separate implementations rather than in the caller's method.

## Definition

Abstraction shows the caller *what* action it can perform while hiding the internal *how* (the mechanism) inside the type. The caller names the action, and the type decides the steps. The English term is abstraction.

For example, `atm.withdraw(200)` returns `"cash 200"`, and the caller never sees how many notes were counted.

## How it works

### The action and the steps

A well-designed type exposes a small set of clear actions—such as `withdraw`, `press`, or `turn`—where each action has a name, parameters, and a result. Inside the method body, the type can count notes, pick a tray, or turn wheels, and that body can change later without affecting the caller. If `withdraw` started returning the internal note count, every caller would become coupled to a detail it never needed; the user only cares whether the cash came out.

This is why a long `main` method that reaches directly into fields is fragile. Abstraction guides which methods a class should expose: methods that name a high-level action (like `withdraw`), rather than internal steps (like `subtractNotes`). Keep the action at the public boundary and keep internal steps private or hidden inside.

You do not need any special keyword to practice abstraction—an ordinary class with a `private` field and one public action method is already abstraction. In our ATM example, `notes` stays hidden and `withdraw` is the only door the caller sees.

### Not encapsulation

Encapsulation and abstraction often appear in the same interview question because both involve "hiding," yet they hide completely different things.

Encapsulation hides data and enforces rules on it: the `Wallet` from the Encapsulation chapter keeps `balance` `private` so `main` cannot store `-10`, and `add` refuses a negative top-up. It answers the question: *who may write this field, and which values are legal?*

Abstraction hides the mechanism and internal steps. It answers the question: *which action does the caller need, and which steps should they never see?* An ATM with `getNotes()` and `setNotes()` has strong encapsulation (the field is locked) but weak abstraction, because the caller is still doing the cashier's job. Conversely, an ATM with `withdraw()` and a `public` `notes` field has the right action name, yet any line can still corrupt the count. You need both: encapsulation is the lock on the field, and abstraction is the choice of action on the outside.

| | Encapsulation | Abstraction |
| --- | --- | --- |
| What it is | Hide the data and keep its rule | Hide the steps and show the action |
| Syntax | `private` field, method that checks | A method the caller can use without the steps, often on a general type |
| When to use | A balance, a mark, an id | Withdraw, charge, turn, print a slip |
| Performance or memory | One field the outside cannot write | The caller does not depend on extra detail |
| Common pitfall | A setter that accepts every value | `getNotes` and `setNotes` as the whole ATM |

Which one should you pick? You use both to solve different problems: use encapsulation to stop invalid values from sticking, and use abstraction to stop callers from performing steps that belong inside the type.

### A general type

The caller sees even less detail when a method parameter uses a parent type. Calling `use(Machine machine)` invokes `machine.press()` without ever naming `Atm` or `Counter`. Polymorphism (from the previous chapter) runs the child's `press()`, while abstraction is the design choice to depend on `Machine` rather than `Atm`. That way, a new machine can be added later without changing `use`, whereas an `if` on the class name would break.

Java also provides two dedicated tools for this pattern—an `abstract` class (a parent you do not instantiate directly, with methods children must implement) and an `interface` (a contract of method names a class promises to write). Those keywords come in later chapters; here, an ordinary parent class is enough to show the core idea.

## Example

Five notes are in the ATM. Guess both lines. The caller never prints `notes`.

```java CashOut.java run
public class CashOut {
    public static void main(String[] args) {
        // the caller asks for cash; it never counts notes
        Atm atm = new Atm(5);
        System.out.println(atm.withdraw(200));
        System.out.println(atm.withdraw(900));
    }
}

class Atm {
    private int notes;

    Atm(int notes) {
        this.notes = notes;
    }

    String withdraw(int rupees) {
        int needed = rupees / 100;
        if (needed > notes) {
            return "no";
        }
        notes = notes - needed;
        return "cash " + rupees;
    }
}
```

**Expected output**

```output
cash 200
no
```

`withdraw(200)` needs 2 notes. Five are there, so two are removed. The result is `cash 200`. `withdraw(900)` needs 9 notes. Three are left, so the method returns `no`. The count does not change further. Division by 100 is the how. It sits inside `withdraw`. A caller that did `notes = notes - 2` itself would break the day the ATM started paying in fifties. The fix is this method. `notes` is private. That is the encapsulation you already know. It is here so the action is the only way in.

The desk holds a machine and only presses. Guess the two words.

```java PressButton.java run
public class PressButton {
    public static void main(String[] args) {
        // use knows only Machine
        use(new Atm());
        use(new Counter());
    }

    static void use(Machine machine) {
        System.out.println(machine.press());
    }
}

class Machine {
    String press() {
        return "button";
    }
}

class Atm extends Machine {
    String press() {
        return "cash";
    }
}

class Counter extends Machine {
    String press() {
        return "receipt";
    }
}
```

**Expected output**

```output
cash
receipt
```

`use` never names `Atm` or `Counter`. It depends on `press`. The first object is an ATM, so the child's method returns `cash`. The second is a counter, so it returns `receipt`. That split is polymorphism. Typing the parameter as `Machine` is abstraction. The desk's job is "press", not "which box". A new kind of machine can be passed in later without editing `use`.

The car only offers a turn. Guess the two lines.

```java SteerOnly.java run
public class SteerOnly {
    public static void main(String[] args) {
        // turn hides the wheels
        Car car = new Car();
        System.out.println(car.turn("left"));
        System.out.println(car.turn("right"));
    }
}

class Car {
    String turn(String side) {
        return "turned " + side;
    }
}
```

**Expected output**

```output
turned left
turned right
```

The result names the action. It does not say which wheel moved. It does not say how far a rack slid. If the method were `pullLeftCable`, the caller would be doing the mechanic's job. `turn` is the caller's action. The body can grow later. The call stays.

Try it yourself. The ATM has 5 notes. You call `withdraw(100)` only once. What is printed? Does the caller know how many notes remain?

:::answer
The print is cash 100. One note is enough, so the method does not return no. The caller does not know the remaining count, because notes is private and withdraw does not return it. That is the point. The screen asked for cash, not for a stock take.
:::

## Common mistakes

- Treating encapsulation and abstraction as two words for one idea. Data and mechanism are different hides.
- Giving the caller `getNotes` and `setNotes` and calling that an ATM. Whether the data is locked or not, the caller still does the steps.
- Writing `if` on the class name inside `use`, so every new machine edits the desk.
- Putting the note size in the caller's code. `withdraw` owns the division.
- Reaching for an abstract class or an interface in this chapter. The parent you already know is enough for the idea. The keywords are next.
- Hiding so much that the caller cannot do the job. `press` and `withdraw` must still exist. Abstraction removes steps, not the action.

## Summary

- **The action.** The caller names what to do. The type keeps the steps.
- **The ATM.** `withdraw` counts notes. The screen does not.
- **Not encapsulation.** Encapsulation guards data. Abstraction chooses the action the outside is allowed to see.
- **A general type.** `use(Machine)` depends on `press`, not on `Atm` or `Counter`.
- **Two later tools.** An abstract class and an interface are the Java forms of this idea. This chapter does not write them.

Next is a small library card. It uses these chapters together. The slip is one the caller can print without joining the line by hand. Abstract classes come after that project.

## Practice

1. An ATM has 5 notes of 100. The caller runs `withdraw(200)` and then `withdraw(900)`. What are the two lines? Why is the second not `cash 900`?

:::answer
The lines are cash 200 and no. 200 needs 2 notes and 5 are available, so the cash comes out. 900 needs 9 notes and only 3 remain, so withdraw returns no and does not pretend to pay. The caller never subtracted the notes. The method did. That is the mechanism staying inside the type.
:::

2. `use` takes a `Machine` and prints `press()`. You pass an `Atm` and then a `Counter`. What is printed? Why is it worse for `use` to check the class name?

:::answer
The lines are cash and receipt. use does not mention Atm or Counter. The object decides the body, which is polymorphism. The parameter type is the general action, which is abstraction. An if on the class name inside use would have to change for every new machine. A new class with its own press can be passed in and use stays.
:::

## Interview Q&A

:::qa
What is abstraction?
---
Abstraction shows the caller an action and hides the mechanism. withdraw pays cash. The caller does not count notes or choose a tray. turn moves the car. The caller does not pull a cable. The method name is the what. The body is the how. If the how leaks into the caller, every change of tray or cable breaks the caller.
:::

:::qa
How is abstraction different from encapsulation?
---
Encapsulation hides data and protects a rule. A private balance cannot be set to a negative number from main, because the setter refuses it. Abstraction hides steps. An ATM with getNotes and setNotes can lock the field and still force the caller to do the cashier's job. An ATM with withdraw and a public notes field names the action and still lets anyone corrupt the count. You want the lock and the action. They answer different questions.
:::

:::qa
Why does use take a Machine instead of an Atm?
---
The desk's job is to press, not to know which box is installed. Machine is the general type that has press. Atm and Counter are the mechanisms. Polymorphism runs the child's press. Abstraction is the decision to depend on the general type, so a new machine does not edit use. A chain of ifs on class names is the opposite of that decision.
:::

:::qa
What are the two Java tools for abstraction, and why are they not in this chapter's code?
---
An abstract class is a parent you do not construct, with a method the child must write. An interface is a set of method names a class promises. Both let a caller hold a general type. This chapter uses an ordinary parent class. That is enough to show the idea, without those keywords. The teaching chapters after the library card fill in the syntax. A preview here is the name, not a second copy of those chapters.
:::

:::qa
Can a class be encapsulated and still be a poor abstraction?
---
Yes. private notes plus getNotes and setNotes locks the field and still makes the caller subtract notes. The rule on the field may be perfect, and the boundary is still the wrong one. The repair is a method whose name is the user's action, with the arithmetic inside. CashOut does that. Encapsulation stays, because notes is private. Abstraction is the withdraw way in.
:::
