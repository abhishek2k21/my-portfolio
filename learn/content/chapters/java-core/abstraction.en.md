---
title: Abstraction
slug: abstraction
section: java-core
description: Abstraction shows the caller the action and hides the mechanism. Encapsulation hides the data. They are not the same question.
tags: [abstraction, encapsulation, oop]
template: concept
---

## Why it matters

You press Withdraw on an ATM. You do not count the hundred-rupee notes, and you do not care which tray they came from. If the screen made you do that, every bank would have a different set of buttons and every caller would break when the tray changed. A mess counter that only offers `withdraw(200)` can swap the note size later. The student code stays. Interviewers ask this beside encapsulation, and they want the difference, not one word used for both. Where you'll see this in a real job: a payment call that says "charge this amount" and does not contain the UPI steps and the card steps in the same method.

## Definition

Abstraction means the caller sees what to do, and the mechanism stays inside the type. The caller names the action. The type decides the steps.

Think of a car. You turn the wheel and you press the brake. You do not pull a cable to the left wheel, and you do not open the caliper. The wheel and the pedal are the actions. The cables are the how.

Tiny example: `atm.withdraw(200)` returns `cash 200`. The caller never reads how many notes that took.

## How it works

### The action and the steps

A useful type is a small set of actions. `withdraw`, `press`, `turn`. Each action has a name, parameters, and a result. The body can count notes, choose a tray, or turn wheels. That body is allowed to change. The call is not. If `withdraw` started returning the note count to the caller, every screen would depend on a detail that is not the user's question. The user's question is whether the cash came out.

This is why a long `main` that reaches into fields is brittle. The last chapters let `main` call methods on an object. Abstraction is the rule for which methods those should be: the ones that name an action, not the ones that expose a step. A method called `subtractNotes` is a step. A method called `withdraw` is an action. Prefer the action at the boundary. Keep the step private, or keep it as a method the outside does not need.

The program can still be simple. Hiding the how does not require a new keyword. An ordinary class with a private field and one public action is already an abstraction. The ATM below has `notes` and `withdraw`. The caller has the second name only.

### Not encapsulation

Encapsulation and abstraction get the same interview question because both use the word "hide". They hide different things.

Encapsulation hides data and guards the rule. The mess wallet's balance is private so `main` cannot store `-10`. The method `add` refuses a negative top-up. The question is "who may write this field, and what values are legal?"

Abstraction hides mechanism. The question is "what action does the caller need, and which steps should they never see?" An ATM can be well encapsulated and still be a bad abstraction if the only methods are `getNotes` and `setNotes`. The data is locked, and the caller is still doing the cashier's job. An ATM can also name `withdraw` and leave `notes` public. The action looks right, and any line can still corrupt the count. You want both. Encapsulation is the lock on the field. Abstraction is the choice of action on the outside.

| | Encapsulation | Abstraction |
| --- | --- | --- |
| What it is | Hide the data and keep its rule | Hide the steps and show the action |
| Syntax | `private` field, method that checks | A method the caller can use without the steps, often on a general type |
| When to use | A balance, a mark, an id | Withdraw, charge, turn, print a slip |
| Performance or memory | One field the outside cannot write | The caller does not depend on extra detail |
| Common pitfall | A setter that accepts every value | `getNotes` and `setNotes` as the whole ATM |

Which one should you pick? Both, for different holes. If a bad value must not stick, that is encapsulation, and the encapsulation chapter already did it. If the caller is performing steps that belong inside the type, that is abstraction, and this chapter is that repair.

### A general type

The caller gets even less detail when the parameter is a parent type. `use(Machine machine)` calls `machine.press()`. It does not mention `Atm` or `Counter`. Polymorphism, the previous chapter, is what makes the child's `press` run. Abstraction is why the method takes `Machine` and not `Atm`: the desk should depend on the action, not on which box is standing there. Add a new machine later and `use` stays. An `if` on the class name would not.

Two Java tools exist for this shape, and the next chapters are those tools. An abstract class is a parent you do not construct, with a method the child must fill in. An interface is a list of method names a class promises to write. This chapter does not use either keyword. The programs use a normal parent class, which you already know how to write. The preview is only the name of the tool. The syntax waits.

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

`withdraw(200)` needs 2 notes. Five are there, so two are removed and the result is `cash 200`. `withdraw(900)` needs 9 notes. Three are left, so the method returns `no` and does not change the count further. The division by 100 is the how. It sits inside `withdraw`. A caller that did `notes = notes - 2` itself would break the day the ATM started paying in fifties. The fix is this method. `notes` is private, which is the encapsulation you already know, used here so the action is the only door.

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

`use` never names `Atm` or `Counter`. It depends on `press`. The first object is an ATM, so the child's method returns `cash`. The second is a counter, so it returns `receipt`. That split is polymorphism. The decision to type the parameter as `Machine` is abstraction: the desk's job is "press", not "know which box". A new kind of machine can be passed in later without editing `use`.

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

The result names the action. It does not say which wheel moved or how far a rack slid. If the method were `pullLeftCable`, the caller would be doing the mechanic's job. `turn` is the pedal and the wheel. The body can grow later. The call stays.

Try it yourself. The ATM has 5 notes and you only call `withdraw(100)` once. What is printed, and does the caller know how many notes remain?

:::answer
The print is cash 100. One note is enough, so the method does not return no. The caller does not know the remaining count, because notes is private and withdraw does not return it. That is the point. The screen asked for cash, not for a stock take.
:::

## Common mistakes

- Using encapsulation and abstraction as two words for one idea. Data and mechanism are different hides.
- Giving the caller `getNotes` and `setNotes` and calling that an ATM. The data is locked or not, and the caller still does the steps.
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

Next is a small library card that uses the chapters you have, including a slip the caller can print without building the line by hand. Abstract classes come after that project.

## Practice

1. An ATM has 5 notes of 100. The caller runs `withdraw(200)` and then `withdraw(900)`. What are the two lines, and why is the second not `cash 900`?

:::answer
The lines are cash 200 and no. 200 needs 2 notes and 5 are available, so the cash comes out. 900 needs 9 notes and only 3 remain, so withdraw returns no and does not pretend to pay. The caller never subtracted the notes. The method did, which is the mechanism staying inside the type.
:::

2. `use` takes a `Machine` and prints `press()`. You pass an `Atm` and then a `Counter`. What is printed, and what would be worse about `use` checking the class name?

:::answer
The lines are cash and receipt. use does not mention Atm or Counter. The object decides the body, which is polymorphism, and the parameter type is the general action, which is abstraction. An if on the class name inside use would have to change for every new machine. A new class with its own press can be passed in and use stays.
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
Encapsulation hides data and protects a rule. A private balance cannot be set to a negative number from main, because the setter refuses it. Abstraction hides steps. An ATM with getNotes and setNotes can be encapsulated and still force the caller to do the cashier's job. An ATM with withdraw and a public notes field names the action and still lets anyone corrupt the count. You want the lock and the action. They answer different questions.
:::

:::qa
Why does use take a Machine instead of an Atm?
---
The desk's job is to press, not to know which box is installed. Machine is the general type that has press. Atm and Counter are the mechanisms. Polymorphism runs the child's press. Abstraction is the decision to depend on the general type so a new machine does not edit use. A chain of ifs on class names is the opposite of that decision.
:::

:::qa
What are the two Java tools for abstraction, and why are they not in this chapter's code?
---
An abstract class is a parent you do not construct, with a method the child must write. An interface is a set of method names a class promises. Both let a caller hold a general type. This chapter uses an ordinary parent class, which is enough to show the idea without those keywords. The next teaching chapters after the library card fill in the syntax. A preview here is the name, not a second copy of those chapters.
:::

:::qa
Can a class be encapsulated and still be a poor abstraction?
---
Yes. private notes plus getNotes and setNotes locks the field and still makes the caller subtract notes. The rule on the field may be perfect, and the boundary is still the wrong one. The repair is a method whose name is the user's action, with the arithmetic inside. CashOut does that. Encapsulation stays, because notes is private. Abstraction is the withdraw door.
:::
