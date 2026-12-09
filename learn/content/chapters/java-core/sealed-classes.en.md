---
title: Sealed classes
slug: sealed-classes
section: java-core
description: sealed names the types allowed to implement a type. A switch can list every permitted record and the compiler checks that the list is complete.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

An open interface can grow a new implementation in another file, and a switch that thought it knew every kind is wrong without a compiler error. `sealed` names the permitted types. The switch that lists them is checked. Interviewers want `permits`, why the set is closed, and a pattern arm `case Student student`. Where you'll see this in a real job: a pass is a student named Meera or a staff desk called gate, and a fee is 40 or 0, with no third kind hiding in the code.

## Definition

A sealed type lists the types that may extend or implement it, with `permits`. Each permitted type is `final`, `sealed`, or `non-sealed`. A record that implements the sealed interface is final already. A switch on the sealed type can name every permitted type and needs no `default`. The arm `case Student student` both tests the type and binds the value.

Think of a gate list with two kinds of badge and a rule that no one may invent a third badge in another package. The clerk's switch names both badges. A new badge is a source change, not a surprise at runtime.

Tiny example: a `Student` named Meera prints Meera. A `Staff` desk named gate prints gate.

## How it works

### The permitted set

`sealed interface Pass permits Student, Staff {}` says those two types, and no others, may implement `Pass`. `record Student(String name) implements Pass {}` is allowed because it is named. `record Staff(String desk) implements Pass {}` is allowed. A third record in this file that says `implements Pass` does not compile. The set is the list. The records are the ones from the records chapter: `name()` and `desk()` are the accessors, and the components are final.

A permitted class that is not a record must say `final`, `sealed`, or `non-sealed`. `final` means no further subclass. `sealed` means it has its own `permits` list. `non-sealed` opens that branch again. These programs use records, which are final, so the word `final` is not repeated on the record. The interface is the sealed part.

`permits` must be types the compiler can see. In one file, as here, they are the records below the interface. Across packages you would need them public and named. One file is enough to see the rule.

### A switch that is complete

`label` takes a `Pass` and switches on it. `case Student student -> student.name()` runs when the value is a `Student`, and `student` is that value, so `name()` is Meera. `case Staff staff -> staff.desk()` prints gate. There is no `default`. The compiler knows the permitted set is those two records. If you delete the staff arm, the switch does not compile. That is the same exhaustiveness as the enum switch, applied to types.

This pattern arm is new here. The switch chapter used `case TUE -> "dal"` on a constant. It did not bind a variable from a type. The arrow still does not fall through. Each arm is one result. `label` returns that result. The first call prints Meera. The second prints gate.

A fee method can use the same switch and ignore the name: a student is 40, staff is 0. The second program prints 40 then 0. The pattern variables are in scope only in their arm. `student` does not exist in the staff arm. You do not cast. The arm already did.

An open interface would need `default`, because a new implementation could appear. The default would hide that new type. Sealing makes the new type a compile error in every switch that used to be complete. That is the reason to seal a small hierarchy instead of leaving `Pass` open.

| | sealed | open interface | pattern arm |
| --- | --- | --- | --- |
| What it is | A closed list of types | Anyone may implement it | A case that tests and binds |
| Syntax | `sealed interface Pass permits Student, Staff` | `interface Pass` | `case Student student -> student.name()` |
| When to use | A pass is only student or staff | A plugin anyone can add | One result per permitted type |
| Performance or memory | The same objects | The same | No cast, one arm |
| Common pitfall | Forgetting a type in permits | A switch that cannot see a new type | A default that hides a missing arm |

Which one should you pick? A fixed set of cards, seal it and switch on it. A library callback anyone implements, leave it open and use `default` or a method on the interface. Do not seal a type and then `non-sealed` the only implementation unless you mean to reopen that branch.

The records stay immutable. `label` does not change the pass. Two calls pass two different objects. The print order is the order of the calls, Meera then gate, because both calls happen on main. There is no thread in this chapter's samples.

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

`Student` is permitted, so the first arm binds `student` and returns the name. `Staff` hits the second arm and returns the desk. The fee switch does not use the name. A student pays 40. Staff pays 0. Neither switch has `default`, because `permits` already listed both types. A third implementation would not compile against this interface.

Try it yourself. `label(new Student("Meera"))` and `label(new Staff("gate"))`. What are the two lines?

:::answer
Meera, then gate. The first arm calls name() on the student. The second calls desk() on the staff record. There is no cast and no default. Deleting one arm would make the switch fail to compile, because the sealed set would no longer be covered.
:::

## Common mistakes

- An implementation that is not in `permits`.
- A permitted class that says neither `final`, `sealed`, nor `non-sealed`.
- A `default` that hides a missing pattern arm.
- Using the pattern variable outside its arm.
- Casting to `Student` when the switch already bound it.
- Leaving `Pass` open and expecting the compiler to find every implementation.

## Summary

- **permits.** `Pass` allows `Student` and `Staff`, and no other type.
- **Records.** Each record implements `Pass`. `name()` and `desk()` are the accessors.
- **Label.** The switch prints Meera, then gate. No `default`.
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
40, then 0. The switch matches the runtime type and does not read the name or the desk. Both arms are required because both types are permitted. The records are immutable, so the fee method cannot change the pass it received. The calls run on main, in the order written.
:::

## Interview Q&A

:::qa
What does sealed change about an interface?
---
An ordinary interface can be implemented by any type in any file. A sealed interface names the permitted types. Pass permits Student and Staff, and a third record that implements Pass does not compile. Each permitted type is final, sealed, or non-sealed. A record is already final, so these programs do not write final again. The set is closed on purpose so a switch can be checked.
:::

:::qa
Why does the switch have no default?
---
The compiler knows every permitted type. Two arms cover Student and Staff. A missing arm is a compile error, the same idea as an enum switch that lists every constant. default would compile and would also hide the fact that an arm was forgotten. For a closed set, omit default and let the missing arm fail the build. An open interface cannot do that, because a new implementation can appear later.
:::

:::qa
What does case Student student mean?
---
It is a pattern arm. The value matches when it is a Student, and the variable student is that Student inside the arm. student.name() is the accessor from the record, so the print is Meera. staff in the other arm is the Staff value, and desk() is gate. The variable is not in scope in the other arm. You do not cast. The arrow form still does not fall through. This pattern was not in the switch chapter, which switched on ints and enum constants.
:::

:::qa
Why records as the permitted types?
---
A pass here is data: a name or a desk. A record carries that data, writes equals and toString, and is final, which satisfies the sealed rule. A class with setters could change a pass after a switch decided the fee. The record cannot. Staff and Student are different types so the fee can be 40 or 0 without a flag field that every caller must remember. The interface is the thing you pass around. The records are the things you construct.
:::

:::qa
When would you leave a type unsealed?
---
When unknown code should be allowed to add an implementation, such as a plugin. Then a switch needs default, because the set is not closed. non-sealed on one permitted type reopens that branch only. These programs do not reopen anything. The gate's badges are student and staff. A new badge is a change to permits and to every switch, which is the review you want before the fee rules change.
:::
