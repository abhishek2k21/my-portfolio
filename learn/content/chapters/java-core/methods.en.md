---
title: Methods
slug: methods
section: java-core
description: A method is a named block with parameters and a return. Java sends a copy of the value.
tags: [methods, overloading, pass-by-value]
template: concept
---

## Why it matters

A fee formula copied into three places drifts. One copy adds the bus fee. The other two forget it. The receipt does not match the counter. A named block is the single place that does the arithmetic, so a fix lands once. Interviewers ask what `void` returns, how overloading picks a method, and why changing an `int` parameter does not change the caller. Where you'll see this in a real job: a fee rule that several screens call, instead of three pasted formulas.

## Definition

A method is a named block of code. It has parameters. It has a return type. You call the name. The block runs. A method that is not `void` hands a value back to the caller. The English term is method.

Tiny example: `share(200, 3)` returns `66`. The call site prints it. The method does not have to print by itself.

## How it works

### The signature

A signature is the name plus the parameter types, in order. `share(int, int)` is a different signature from `share(int)`. The return type is not part of the signature. Two methods that differ only by the return type do not compile. The compiler cannot tell which call it was.

`static` is on every method in this chapter. It is the same word `main` already takes. There is no object yet. The full meaning of `static` is the Static Members chapter. Until then the word means only this. You call the method from `main` by name, without `new`.

A parameter is a new slot. It starts as a copy of the argument. `share(200, 3)` copies `200` into `rupees` and `3` into `people`. Those names exist only while the method runs. `return` sends the value back and ends the method. Code after `return` on that path does not run.

`void` means there is nothing to send back. The method can print. A print is a side effect. That means the screen changes, and no value comes back. The caller cannot write `int x = announce(66)`, because `announce` has no value. Use `void` when the job is an action. Use a return when the caller needs the number for a later decision.

### Overloading

Overloading is two or more methods with one name and different parameter lists. `fee(int)` and `fee(int, int)` are both `fee`. The call `fee(40000)` can match only the first. The call `fee(40000, 2000)` matches only the second. The choice happens when the code compiles, from the arguments you wrote, not from a value inside the method.

A boolean flag, `fee(tuition, true)`, hides two jobs in one method. Two straight signatures are easier to read. Changing only the return type is not overloading. A method in a child class that replaces a parent method with the same signature is overriding, not overloading. You will learn overriding in the Polymorphism chapter. This chapter has no `extends`.

| | Overloading | Overriding |
| --- | --- | --- |
| What it is | One name, different parameter lists | A child method that replaces the parent's same signature |
| Syntax | `fee(int)` and `fee(int, int)` | You will learn this in the polymorphism chapter |
| When to use | Two real ways to compute one idea | A child that must change the parent's behaviour |
| Performance or memory | Chosen at compile time from the arguments | Chosen at run time from the object |
| Common pitfall | A different return type alone does not compile | A different parameter list is an overload, not a replacement |

Which one should you pick? In this chapter you can only overload, because there is no parent and child yet. Choose two signatures when the arguments really differ. Do not add a boolean to change the body.

### Pass by value

Java always sends a copy. The English term is pass by value. For an `int`, the copy is the number. `bump` does `marks = marks + 5` on its own slot. The caller's `marks` stays `40`. A method cannot fix the caller's `int` by assigning the parameter.

For an array or a `StringBuilder`, the copy is the reference, not the whole object. `scores[0] = scores[0] + 5` writes in the one array that both references share, so the caller sees `45`. `name.append("ra")` edits the same builder. `name = new StringBuilder("Rahul")` only points the method's copy at a new builder. The caller still has `Meera`. Assigning the parameter again never changes the caller's variable. Editing the object behind the reference does.

A `String` is the same kind of reference copy, and the last chapter said a `String` cannot be edited. Inside the method, `text = text.trim()` changes only the method's variable. The caller keeps the old `String` unless you `return` the new one and the caller stores it.

| | int parameter | array or StringBuilder parameter |
| --- | --- | --- |
| What it is | A copy of the number | A copy of the reference |
| Syntax | `bump(marks)` | `bumpSlot(scores)` or `grow(name)` |
| When to use | The caller slot must stay as it was | You mean to edit the shared object |
| Performance or memory | The bits of one int | The reference, not a copy of every slot |
| Common pitfall | Expecting the caller to become 45 | `name = new StringBuilder(...)` does not retitle the caller |

Which one should you pick? Return a new `int` or `String` when the caller should keep the result. Edit an array or a builder when sharing that object is the point. Do not expect an assignment to a parameter to leak backward.

## Example

Two hundred rupees, three people. Guess the share and what is left. The method returns. `announce` only prints.

```java ShareBill.java run
public class ShareBill {
    public static void main(String[] args) {
        // share returns the int; announce only prints
        int each = share(200, 3);
        announce(each);
        announce(leftOver(200, 3));
    }

    static int share(int rupees, int people) {
        return rupees / people;
    }

    static int leftOver(int rupees, int people) {
        return rupees % people;
    }

    static void announce(int value) {
        System.out.println(value);
    }
}
```

**Expected output**

```output
66
2
```

`share` copies `200` and `3`, does integer division, and returns `66`. `main` keeps it in `each`. `leftOver` returns `200 % 3`, which is `2`. `announce` is `void`, so it prints, and `main` cannot assign the call. The fix for a duplicated formula is this one `share`. Call it from every place that needs the bill.

The counter has a tuition-only fee and a tuition-plus-bus fee. Guess which overload runs.

```java FeeDesk.java run
public class FeeDesk {
    public static void main(String[] args) {
        // the argument count picks the method
        System.out.println(fee(40000));
        System.out.println(fee(40000, 2000));
    }

    static int fee(int tuition) {
        return tuition;
    }

    static int fee(int tuition, int bus) {
        return tuition + bus;
    }
}
```

**Expected output**

```output
40000
42000
```

One argument matches `fee(int)`. Two arguments match `fee(int, int)`. The names are the same and the lists differ, so this is overloading. The compiler picks. A boolean flag is not required. If you remove the one-argument method, `fee(40000)` will not compile. That failure is not run here.

One `int`, one array, and one builder go into methods. Guess the four lines. The last call looks like a rename and is not.

```java PassCopy.java run
public class PassCopy {
    public static void main(String[] args) {
        // int is a copy; the array slot and the builder are shared objects
        int marks = 40;
        bump(marks);
        System.out.println(marks);
        int[] scores = {40, 50};
        bumpSlot(scores);
        System.out.println(scores[0]);
        StringBuilder name = new StringBuilder("Mee");
        grow(name);
        System.out.println(name.toString());
        retitle(name);
        System.out.println(name.toString());
    }

    static void bump(int marks) {
        marks = marks + 5;
    }

    static void bumpSlot(int[] scores) {
        scores[0] = scores[0] + 5;
    }

    static void grow(StringBuilder name) {
        name.append("ra");
    }

    static void retitle(StringBuilder name) {
        name = new StringBuilder("Rahul");
    }
}
```

**Expected output**

```output
40
45
Meera
Meera
```

`bump` adds 5 in its own copy. The caller prints `40`. `bumpSlot` writes slot 0 of the same array, so the caller prints `45`. `grow` appends on the same builder, so `Mee` becomes `Meera`. `retitle` only points the parameter at a new builder. The caller still prints `Meera`. The fix, when the caller should see a new name, is to `return` the builder or the `String` and assign it in `main`.

Try it yourself. `share(100, 4)` and `leftOver(100, 4)`. What do they return?

:::answer
share returns 25, because 100 / 4 is 25 and there is no remainder. leftOver returns 0. Integer division drops a fraction, and here the fraction was already zero. The methods do not print. The caller prints if it wants to.
:::

## Common mistakes

- Writing two methods that differ only by the return type. They do not compile.
- Using `void` and then storing the call in an `int`.
- Expecting `marks = marks + 5` inside the method to change the caller's `int`.
- Expecting `name = new StringBuilder("Rahul")` to change the caller's variable.
- Packing two jobs into one method with a boolean flag when two signatures say it plainly.
- Forgetting that `text = text.trim()` inside a method changes only that method's copy of the reference.

## Summary

- **Named block.** A method has a name, parameters, and a return type. `return` sends a value back.
- **void.** A void method can print or edit a shared object. It does not give a value you can store.
- **Overloading.** The same name, different parameter lists. The arguments pick the method at compile time.
- **Copy of an int.** Assigning the parameter does not change the caller's slot.
- **Copy of a reference.** Editing an array or a builder is visible to the caller. Assigning the parameter again is not.

The next chapter is Classes and objects. There you will make a blueprint and a real card from it. Overriding waits until there is a child class.

## Practice

1. `fee(40000)` and `fee(40000, 2000)` both exist, as in the program. What does each call return, and which part of the call picks the method?

:::answer
fee(40000) returns 40000 because one int matches fee(int). fee(40000, 2000) returns 42000 because two ints match fee(int, int). The choice is the argument list of the call, when the code compiles. The body does not look at a flag. A version that differs only by the return type does not compile, so it cannot be the thing that gets picked.
:::

2. `int marks = 40;` and `bump(marks)` sets its parameter to `marks + 5`. What does the caller print for `marks`? What changes if you return the new number and the caller assigns it?

:::answer
The caller prints 40. The parameter is a copy of the int, so the assignment stays inside bump. If bump returns marks + 5 and the caller writes marks = bump(marks), the caller prints 45. The return is the fix. Editing the parameter does not write the caller's slot.
:::

## Interview Q&A

:::qa
What is in a method signature, and why is the return type outside overloading?
---
The signature is the name and the parameter types in order. Overloading needs a different list so the compiler can see which method the call is. The return type is not part of that match. Two methods that differ only by the return do not compile, because the arguments at the call site are the same either way. void is the return type that means there is no value to store.
:::

:::qa
Why does bump leave the caller's int at 40?
---
Java sends a copy of the value. bump gets its own int slot that starts at 40, then 45 is assigned to that slot. The caller's slot is a different variable and stays 40. There is no exception. If the caller should keep 45, bump returns a new int and the caller assigns that return. An assignment to the parameter does not travel back.
:::

:::qa
Why does append on a StringBuilder parameter show up for the caller, when the pass is still a copy?
---
The copy is the reference, not the characters. append writes in the one builder that both references point at, so the caller sees Meera. A new assignment, name = new StringBuilder("Rahul"), only moves the method's copy to another object, and the caller still has Meera. The same split is between writing an array slot and assigning the array variable again.
:::

:::qa
What is the difference between overloading and overriding?
---
Overloading is one name with different parameter lists, and the compiler picks from the arguments. Overriding is a child method whose signature matches the parent, and the object decides at run time. A different parameter list on the child is still an overload, not a replacement. This chapter overloads fee and does not use extends. Overriding comes in the Polymorphism chapter.
:::

:::qa
When should a method return a value instead of printing?
---
Return a value when the caller still has a decision to make, such as storing the share or adding a bus fee later. Print inside the method when the job itself is the print, and mark that method void. A method that both prints and returns is hard to call again, because every caller is stuck with the side effect. share returns an int, and announce is a separate void method that prints.
:::
