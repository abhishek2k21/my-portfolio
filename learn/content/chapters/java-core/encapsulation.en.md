---
title: Encapsulation
slug: encapsulation
section: java-core
description: Fields stay private. The outside changes them only through methods that keep the rules.
tags: [encapsulation, private, invariant]
template: concept
---

## Why it matters

A mess card with a public balance lets any line write `-10`. The counter then shows a negative wallet, and no method had a chance to refuse. `private` closes the field. The method `add` is the only door, and it ignores a negative top-up. Interviewers want that rule in the setter, not the keyword alone. Where you'll see this in a real job: marks that must stay between 0 and 100, even when a form posts 140.

## Definition

Encapsulation means the object's data stays inside, and the outside uses methods. The field is `private`. The method checks the rule before it writes.

Think of the mess window again. You do not reach into the cash box. You pass rupees to the clerk, and the clerk refuses a negative number. The balance is the clerk's, not yours.

Tiny example: a wallet opens at `100`, `add(40)` runs, `add(-10)` does nothing, and `getBalance()` returns `140`.

## How it works

### private is the lock, not the idea

`private int balance` can be read and written only by code inside `Wallet`. `main` is another class, even in the same file, so `card.balance = -10` does not compile. The classes chapter left fields open so the first objects were easy to see. That was a temporary door. This chapter closes it.

A private field with a setter that assigns whatever it is given is only a longer path to the same write. Encapsulation is the rule in the method. `add` returns immediately when `rupees < 0`, so the field does not change. The constructor treats a negative opening the same way: it stores `0`. Marks use a boolean. `setMarks` returns `false` and leaves the old value when the number is outside `0` to `100`. The caller can see the refusal. A silent `return` on the wallet is enough when the caller does not need a flag. Pick the shape that matches the question you have to answer.

`getBalance` returns the `int`. The caller receives a copy of the number, the same pass-by-value rule as the methods chapter. Changing a local `int` after the call does not change the field. That is safe for a number. A getter that returned a mutable builder would hand out the inside. This chapter returns an `int` and a `String`. A `String` cannot be edited, so returning `name` does not let the caller rewrite the field's characters.

### What stays public

The class can stay visible. The constructor stays callable, or you could not write `new Wallet(100)`. Methods you want the outside to use stay without `private`: `add`, `getBalance`, `setMarks`, `line`. A `private` method would be a helper only the class calls. This chapter does not need one. `private` on the field is the piece that matters.

Other classes in the file are outside. `MessAccount` cannot mention `balance`. It calls `getBalance`. The next chapter, inheritance, will add `extends`. A child does not see a `private` field of the parent either. You will learn `protected` with packages, later. This chapter uses `private` and does not write `extends`.

| | public field | private field and a method |
| --- | --- | --- |
| What it is | Any class can write the slot | Only the class writes the slot, through a method |
| Syntax | `card.marks = 140;` | `paper.setMarks(140)` returns false |
| When to use | Almost never, once the rule exists | A balance, a score, a name the object must guard |
| Performance or memory | One write | One call, and the check |
| Common pitfall | `140` is stored and looks like a real score | A setter that assigns anything, so private changed nothing |

Which one should you pick? If a bad value must not stick, the field is `private` and the method refuses it. A public field cannot refuse. Marking the field `private` and then assigning blindly in the setter is the same hole with more typing.

The static chapter's count can stay a class slot. A user's balance cannot. Encapsulation does not replace `static`. It stops outsiders from breaking one object's rule. `GateCount` left `inside` open on purpose so the count was visible. A balance is not that kind of number.

## Example

One hundred, plus forty, and a negative that must not land. Guess the balance.

```java MessAccount.java run
public class MessAccount {
    public static void main(String[] args) {
        // a negative add is ignored; the field is private
        Wallet card = new Wallet(100);
        card.add(40);
        card.add(-10);
        System.out.println(card.getBalance());
    }
}

class Wallet {
    private int balance;

    Wallet(int opening) {
        if (opening < 0) {
            opening = 0;
        }
        balance = opening;
    }

    void add(int rupees) {
        if (rupees < 0) {
            return;
        }
        balance = balance + rupees;
    }

    int getBalance() {
        return balance;
    }
}
```

**Expected output**

```output
140
```

The constructor stores `100`. `add(40)` passes the check and the field becomes `140`. `add(-10)` returns before the write, so the field stays `140`. `main` never names `balance`. `card.balance = -10` would not compile. The fix for a public field is this method, not a comment that says "please do not write a negative".

Marks must sit between `0` and `100`. Guess the boolean results and the line.

```java MarksCap.java run
public class MarksCap {
    public static void main(String[] args) {
        // 140 is rejected and the stored marks stay 86
        Subject paper = new Subject("Meera");
        System.out.println(paper.setMarks(86));
        System.out.println(paper.setMarks(140));
        System.out.println(paper.line());
    }
}

class Subject {
    private String name;
    private int marks;

    Subject(String name) {
        this.name = name;
    }

    boolean setMarks(int incoming) {
        if (incoming < 0 || incoming > 100) {
            return false;
        }
        marks = incoming;
        return true;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
true
false
Meera 86
```

`86` is inside the range, so the method stores it and returns `true`. `140` is outside, so the method returns `false` and does not assign. `line` still shows `86`. The parameter is `incoming` so it does not hide a field named the same way. A setter that did `marks = incoming` with no test would store `140` and the `private` keyword would not have saved you.

A negative opening becomes zero, then a real top-up works.

```java ClosedWallet.java run
public class ClosedWallet {
    public static void main(String[] args) {
        // a negative opening is stored as 0
        Wallet card = new Wallet(-50);
        System.out.println(card.getBalance());
        card.add(20);
        System.out.println(card.getBalance());
    }
}

class Wallet {
    private int balance;

    Wallet(int opening) {
        if (opening < 0) {
            opening = 0;
        }
        balance = opening;
    }

    void add(int rupees) {
        if (rupees < 0) {
            return;
        }
        balance = balance + rupees;
    }

    int getBalance() {
        return balance;
    }
}
```

**Expected output**

```output
0
20
```

The constructor rewrites a negative opening to `0` before the field is set. The object never holds `-50`. `add(20)` then stores `20`. The rule lives in both doors that write the field: the constructor and `add`. A third door, a public field, would bypass both. There is no third door.

Try it yourself. `setMarks(86)` has already returned true. You call `setMarks(-1)` and then `line()`. What does `line` print, and what does the call return?

:::answer
The call returns false. line still prints Meera 86. The method returns before the assignment when the number is below 0 or above 100, so the stored marks stay 86. private is what stops main from writing -1 into the field directly. The if is what stops the method from writing it.
:::

## Common mistakes

- Leaving the field public and asking callers to be careful.
- Making the field `private` and writing a setter that assigns every value, including `140`.
- Checking the range in `main` and not in the class, so the next caller forgets the check.
- Returning a mutable object from a getter and calling that safe. An `int` or a `String` is safe. A builder would not be.
- Writing `card.balance` from `main` and wondering why it does not compile. That error is the lock working.
- Using one `static` balance for every student. Encapsulation of one card does not mean one slot for the whole class.

## Summary

- **The field is private.** Other classes, including `main`, cannot read or write it.
- **The method is the door.** `add` and `setMarks` are where a write is allowed to happen.
- **The rule.** A negative top-up is ignored. Marks outside `0` to `100` are refused and the old value stays.
- **private is not enough.** A setter that assigns anything leaves the hole open.
- **The return.** `getBalance` hands back a copy of the `int`. The caller cannot use that copy to edit the field.

Next, a child class will reuse a parent's methods with `extends`. A `private` field stays invisible to that child too.

## Practice

1. A wallet is constructed with `100`, then `add(40)` and `add(-10)`. What does `getBalance` print, and why is the balance not `130`?

:::answer
It prints 140. 100 plus 40 is 140, and add(-10) returns before the write, so the negative never lands. 130 would be 100 plus 40 minus 10, which is the bug a public field would allow. The method is the fix. card.balance = -10 does not compile.
:::

2. `setMarks(86)` returned true and `setMarks(140)` is next. What does `line()` print afterward, and what would a setter without the range test print?

:::answer
line prints Meera 86. 140 fails the test, the method returns false, and marks is left alone. A setter that assigned incoming with no test would print Meera 140. The field could still be private. The missing if is what let the bad score in.
:::

## Interview Q&A

:::qa
Is a private field the whole of encapsulation?
---
No. private stops other classes from writing the field, which is the lock. Encapsulation is the rule those classes must go through. A setter that does marks = incoming for every int, including 140, keeps the lock and drops the rule. setMarks returns false and leaves 86 in place. The caller sees the refusal. A comment asking people not to pass 140 is not the rule.
:::

:::qa
Why does add(-10) leave the balance at 140?
---
add returns immediately when rupees is negative, before balance = balance + rupees. The earlier add(40) on an opening of 100 stored 140. There is no exception. The constructor uses the same idea for a negative opening and stores 0 instead. Both writes go through code that knows the rule. A public field would let main skip that code.
:::

:::qa
Can main read card.balance if Wallet is in the same file?
---
No. private is the class, not the file. MessAccount and Wallet are two classes, so MessAccount cannot name balance. It calls getBalance. The compile error is the point of the keyword. Same-file does not mean same class. protected and package access are a later chapter. This chapter only needs private.
:::

:::qa
Why is returning an int from getBalance safe?
---
Java passes a copy of the int. The caller can change its own local and the field stays as it was. A String is safe for the other reason: the caller cannot edit its characters. A getter that returned a StringBuilder would hand out the mutable inside, and append would change the object. This chapter returns an int and a String and does not return a builder.
:::

:::qa
Where should the range check live?
---
In the method that writes the field, and in the constructor if the constructor also writes it. A check only in main protects one caller. The next caller of setMarks can pass 140 and, without the if, the object stores it. MarksCap keeps the if on Subject. ClosedWallet keeps the negative check on Wallet. The object is responsible for its own rule.
:::
