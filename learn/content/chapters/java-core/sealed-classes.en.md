---
title: Sealed classes
slug: sealed-classes
section: java-core
description: sealed names the types allowed to extend or implement a type. A switch can list every permitted record. The compiler checks that the list is complete.
tags: [sealed, permits, pattern]
template: concept
---

## Why it matters

An open interface can grow a new implementation in another file. A switch that thought it knew every kind can be wrong without a compiler error. `sealed` names the permitted types. The switch that lists them is checked. Interviewers want `permits`. They want why the set is closed. They want a pattern arm `case Student student`. Where you'll see this in a real job: a pass is a student named Meera or a staff desk called gate. A fee is 40 or 0. No third kind is hiding in the code.

## Definition

A sealed type uses `permits` to list the types that may extend or implement it. Each permitted type is `final`, `sealed`, or `non-sealed`. A record that implements a sealed interface is already final. A switch on a sealed type can name every permitted type. It does not demand `default`. The arm `case Student student` tests the type and binds the value.

Tiny example: a `Student` named Meera prints Meera. A `Staff` desk named gate prints gate.

## How it works

### The permitted set

`sealed interface Pass permits Student, Staff {}` says those two types, and no others, may implement `Pass`. `record Student(String name) implements Pass {}` is allowed because its name is in the list. `record Staff(String desk) implements Pass {}` is allowed too. A third record in this file that says `implements Pass` does not compile. The set is that list. The records are the records from the records chapter. `name()` and `desk()` are the accessors. The components are final.

A permitted class that is not a record must say `final`, `sealed`, or `non-sealed`. `final` means no further subclass. `sealed` means it has its own `permits` list. `non-sealed` opens that branch again. These programs use records. Records are final. The word `final` is not repeated on the record. The interface is the sealed part.

The types in `permits` must be types the compiler can see. In one file, as here, they are the records under the interface. Across packages they must be public and named. One file is enough to see the rule.

### A switch that is complete

`label` takes a `Pass` and switches on it. `case Student student -> student.name()` runs when the value is a `Student`. `student` is that value. `name()` is Meera. `case Staff staff -> staff.desk()` prints gate. There is no `default`. The compiler knows the permitted set is those two records. Delete the staff arm and the switch does not compile. That is the same exhaustiveness as the enum switch. Here it applies to types.

This pattern arm is new here. The switch chapter used `case TUE -> "dal"` on a constant. It did not bind a variable from a type. The arrow still does not fall through. Each arm is one result. `label` returns that result. The first call prints Meera. The second call prints gate.

A fee method can use the same switch and ignore the name. A student is 40. Staff is 0. The second program prints 40, then 0. A pattern variable is in scope only in its arm. `student` is not in the staff arm. You do not cast. The arm already tested the type.

An open interface needs `default`, because a new implementation can appear. A default hides that new type. Sealing turns a new type into a compile error in every switch that used to be complete. That is why you seal a small hierarchy instead of leaving it open.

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
