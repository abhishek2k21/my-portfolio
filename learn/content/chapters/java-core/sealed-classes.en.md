---
title: Sealed classes
slug: sealed-classes
section: java-core
description: sealed names the types allowed to extend or implement a type. A switch can list every permitted record. The compiler checks that the list is complete.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

An open interface can gain a new implementation in another file at any time, which means a `switch` that thought it handled every case can silently go wrong without a compiler error. A `sealed` type explicitly lists its permitted subtypes, so the compiler can verify that your `switch` covers all of them. Interviewers often ask about `permits`, why closing a hierarchy is useful, and how a pattern arm like `case Student student` works. Where you'll see this in a real job: modeling a pass that can only be a `Student` (fee `40`) or `Staff` (fee `0`), with no third hidden type sneaking into the codebase.

## Definition

A sealed type uses `permits` to declare the exact types allowed to extend or implement it, and each permitted type must be marked `final`, `sealed`, or `non-sealed` (a `record` is already implicitly `final`). When you `switch` on a sealed type, you can cover every permitted subtype without needing a `default` branch, and a pattern arm like `case Student student` both tests the type and binds the variable.

Tiny example: a `Student` named `"Meera"` prints `Meera`, and a `Staff` desk named `"gate"` prints `gate`.

## How it works

### The permitted set

Writing `sealed interface Pass permits Student, Staff {}` tells the compiler that only `Student` and `Staff` may implement `Pass`. Both `record Student(String name) implements Pass {}` and `record Staff(String desk) implements Pass {}` are allowed because they appear in `permits`, whereas adding a third record in this file that implements `Pass` will fail to compile.

Any permitted class that is not a `record` must declare itself `final` (no further subclasses), `sealed` (with its own `permits` list), or `non-sealed` (reopening that branch). Because records are already `final`, you do not repeat `final` on them.

Every type listed in `permits` must be visible to the compiler—either in the same file as the sealed interface (as shown here) or `public` and named across packages.

### A switch that is complete

The `label` method switches on a `Pass`. When the value is a `Student`, `case Student student -> student.name()` matches, binds `student`, and returns `"Meera"`; when it is `Staff`, `case Staff staff -> staff.desk()` returns `"gate"`. Notice there is no `default` branch, because the compiler knows `Student` and `Staff` are the entire permitted set—just like an `enum` switch, deleting either arm causes a compile error.

Unlike the `case TUE -> "dal"` constant match in the switch-expressions chapter, `case Student student` is a pattern arm that tests the runtime type and binds a typed variable. The arrow syntax still prevents fall-through, so each arm produces one result.

The `fee` method uses the same exhaustive switch while ignoring the name and desk, returning `40` for `Student` and `0` for `Staff`. Each pattern variable is only in scope inside its own arm—you cannot use `student` inside the `Staff` arm, and you never need a manual cast.

With an open interface, you need a `default` arm because new implementations could appear later, and that `default` can accidentally hide a newly added subtype. Sealing a small hierarchy turns a new subtype into a compile error in every switch until you handle it.

| | sealed | open interface | pattern arm |
| --- | --- | --- | --- |
| What it is | A closed list of types | Anyone may implement it | A case that tests and binds |
| Syntax | `sealed interface Pass permits Student, Staff` | `interface Pass` | `case Student student -> student.name()` |
| When to use | A pass is only student or staff | A plugin anyone can add | One result per permitted type |
| Performance or memory | The same objects | The same | No cast, one arm |
| Common pitfall | Forgetting a type in permits | A switch that cannot see a new type | A default that hides a missing arm |

Which one should you pick? When the set of cards is fixed, seal it and switch on it. A callback that anyone may implement stays open. Then keep `default`, or keep a method on the interface. Do not seal a type and mark the only implementation `non-sealed` unless you mean to open that branch.

The records stay immutable. `label` does not change the pass. The two calls pass two different objects. The print order is the order of the calls. Meera, then gate. Both calls happen on main. There is no thread in this chapter's samples.

## Example

A name and a desk, then a fee. Guess the lines.

```java SealedPass.java run
public class SealedPass {
    public static void main(String[] args) {
        // every permitted type is named
        Pass pass = new Student("Meera");
        System.out.println(label(pass));
        System.out.println(label(new Staff("gate")));
    }
    static String label(Pass pass) {
        return switch (pass) {
            case Student student -> student.name();
            case Staff staff -> staff.desk();
        };
    }
}

sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {}
record Staff(String desk) implements Pass {}
```

**Expected output**

```output
Meera
gate
```

```java SealedFee.java run
public class SealedFee {
    public static void main(String[] args) {
        // the switch names every permitted type
        System.out.println(fee(new Student("Meera")));
        System.out.println(fee(new Staff("gate")));
    }
    static int fee(Pass pass) {
        return switch (pass) {
            case Student student -> 40;
            case Staff staff -> 0;
        };
    }
}

sealed interface Pass permits Student, Staff {}
record Student(String name) implements Pass {}
record Staff(String desk) implements Pass {}
```

**Expected output**

```output
40
0
```

`Student` is permitted. The first arm binds `student` and returns the name. `Staff` goes to the second arm and returns the desk. The fee switch does not use the name. A student gives 40. Staff gives 0. Neither switch has `default`. `permits` already lists both types. A third implementation does not compile against this interface.

Try it yourself. `label(new Student("Meera"))` and `label(new Staff("gate"))`. What are the two lines?

:::answer
Meera, then gate. The first arm calls name() on the student. The second calls desk() on the staff record. There is no cast and no default. Deleting one arm would make the switch fail to compile, because the sealed set would no longer be covered.
:::

## Common mistakes

- An implementation that is not in `permits`.
- A permitted class that says neither `final`, nor `sealed`, nor `non-sealed`.
- A `default` that hides a missing pattern arm.
- Using a pattern variable outside its arm.
- Casting to `Student` when the switch already bound it.
- Leaving `Pass` open and expecting the compiler to find every implementation.

## Summary

- **permits.** `Pass` allows `Student` and `Staff`. No other type.
- **Records.** Each record implements `Pass`. `name()` and `desk()` are the accessors.
- **Label.** The switch prints Meera, then gate. There is no `default`.
- **Fee.** A student is 40. Staff is 0. The same closed set.
- **Arm.** `case Student student` binds the value. It does not fall through.

Next, the last project puts a record, a file, and a locked counter in one small service.

## Practice

1. `label` switches on a `Student("Meera")` and a `Staff("gate")`. What is printed, and why is there no default?

:::answer
Meera, then gate. case Student student returns name(). case Staff staff returns desk(). The sealed interface permits only those two types, so the switch is complete without default. A new type would have to be added to permits, and every switch would then need an arm. The pattern variable exists only in its arm.
:::

2. `fee` returns 40 for a student and 0 for staff. What are the two lines?

:::answer
40, then 0. The switch matches the runtime type. It does not read the name or the desk. Both arms are required because both types are permitted. The records are immutable, so the fee method cannot change the pass it was given. The calls run on main, in the order written.
:::

## Interview Q&A

:::qa
What changes in a sealed interface?
---
An ordinary interface can be implemented by any type in any file. A sealed interface names the permitted types. Pass permits Student and Staff. A third record that implements Pass does not compile. Each permitted type is final, sealed, or non-sealed. A record is already final, so these programs do not write final a second time. The set is closed on purpose so the switch can be checked.
:::

:::qa
Why is there no default in the switch?
---
The compiler knows every permitted type. Two arms cover Student and Staff. A missing arm is a compile error. That is the same idea as an enum switch that names every constant. A default would compile and would also hide the fact that an arm was forgotten. For a closed set, skip default and let a missing arm fail the build. An open interface cannot do this, because a new implementation can arrive later.
:::

:::qa
What does case Student student mean?
---
It is a pattern arm. The value matches when it is a Student, and the variable student is that Student inside the arm. student.name() is the accessor from the record, so the print is Meera. In the other arm staff is the Staff value, and desk() is gate. The variable is not in scope in the other arm. You do not cast. The arrow form does not fall through. This pattern was not in the switch chapter, which switched on ints and enum constants.
:::

:::qa
Why are the permitted types records?
---
The pass here is data: a name, or a desk. A record carries that data, writes equals and toString, and is final, which satisfies the sealed rule. A class with setters could change the pass after the fee was decided. A record cannot change. Staff and Student are different types so the fee can be 40 or 0 without a flag field every caller must remember. The interface is what you pass around. The records are what you construct.
:::

:::qa
When would you leave a type unsealed?
---
When unknown code should be allowed to add an implementation, such as a plugin. Then a switch needs default, because the set is not closed. non-sealed on one permitted type reopens that branch only. These programs do not reopen anything. Only student and staff are permitted. A new type is a change to permits and to every switch. That is the review you want before the fee rules change.
:::
