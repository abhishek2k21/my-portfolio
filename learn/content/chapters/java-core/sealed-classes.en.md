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

Here are two exhaustive switches over a `sealed` `Pass` interface—one extracts a label and the other computes a fee. Guess the output lines.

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

Because `Pass` permits only `Student` and `Staff`, `label` binds `student` to return `"Meera"` and `staff` to return `"gate"`, while `fee` returns `40` and `0` without needing a `default` branch. Any third type attempting to implement `Pass` fails to compile unless it is added to `permits` and handled in every switch.

Try it yourself: what do `label(new Student("Meera"))` and `label(new Staff("gate"))` print?

:::answer
`Meera`, then `gate`. The first pattern arm binds `student` and calls `student.name()`, while the second binds `staff` and calls `staff.desk()`. Neither a cast nor a `default` branch is needed, and removing either arm would cause a compile error because the sealed hierarchy would no longer be exhaustively covered.
:::

## Common mistakes

- Writing a class or record that implements `Pass` without listing it in `permits`.
- Defining a permitted class without marking it `final`, `sealed`, or `non-sealed` (only `record` is implicitly `final`).
- Adding a `default` branch that silently hides a forgotten subtype arm.
- Trying to reference a pattern variable outside its own `case` arm.
- Manually casting to `Student` when `case Student student` has already bound the typed variable.
- Leaving `Pass` unsealed and expecting the compiler to verify that a `switch` covers all implementations.

## Summary

- **Closed hierarchy:** `sealed interface Pass permits Student, Staff` restricts implementations to those two types only.
- **Permitted records:** `Student` and `Staff` implement `Pass` and are implicitly `final` with `name()` and `desk()` accessors.
- **Exhaustive label switch:** Matches `Student` and `Staff` to print `"Meera"` and `"gate"` with no `default` branch.
- **Exhaustive fee switch:** Maps `Student` to `40` and `Staff` to `0` over the same closed set.
- **Pattern arms:** `case Student student -> ...` tests the type, binds the variable, and never falls through.

Next, the final project brings together a record, file storage, and a thread-safe counter in one small service.

## Practice

1. `label` switches on `new Student("Meera")` and `new Staff("gate")`. What is printed, and why is no `default` branch needed?

:::answer
`Meera`, then `gate`. `case Student student` returns `student.name()`, and `case Staff staff` returns `staff.desk()`. Because `Pass` is `sealed` and permits only `Student` and `Staff`, the compiler knows the switch is exhaustive without `default`.
:::

2. `fee` returns `40` for a `Student` and `0` for `Staff`. What are the two output lines?

:::answer
`40`, then `0`. The switch matches on runtime type and ignores `name` and `desk`. Both arms are required by the compiler, and because the records are immutable, `fee` cannot modify the pass it receives.
:::

## Interview Q&A

:::qa
What does a sealed interface change compared to an ordinary interface?
---
An ordinary interface can be implemented by any class in any file, whereas a `sealed` interface explicitly names its allowed subtypes with `permits` (such as `Pass permits Student, Staff`). Each permitted subtype must be `final`, `sealed`, or `non-sealed` (`record` types are implicitly `final`), and any unlisted implementation fails to compile.
:::

:::qa
Why is there no default branch in the switch?
---
Because `Pass` is sealed, the compiler knows `Student` and `Staff` are the only possible implementations, so covering both makes the switch exhaustive—just like covering every constant of an `enum`. Adding a `default` branch would hide a missing arm if a new permitted subtype were added later, whereas omitting `default` turns a forgotten case into a compile error.
:::

:::qa
What does case Student student -> ... do?
---
It is a pattern-matching switch arm: if the runtime value is a `Student`, it matches and binds the typed variable `student` within that arm so you can call `student.name()` directly with no cast. The variable is scoped strictly to its own arm, and arrow syntax (`->`) prevents fall-through.
:::

:::qa
Why are the permitted subtypes records here?
---
Because `Pass` represents simple immutable data (`name` or `desk`). Records automatically provide `equals`, `toString`, and `final` immutability—satisfying the sealed subtype rule while ensuring a pass cannot be mutated after its fee is computed. Using distinct types (`Student` vs. `Staff`) also avoids fragile boolean flags.
:::

:::qa
When should you leave a type unsealed?
---
Leave an interface unsealed when external code or plugins should be able to add new implementations freely; in that case, a `switch` must include a `default` arm (or dispatch via an interface method). Using `non-sealed` on a permitted subtype reopens only that specific branch, while keeping `Pass` closed forces a compile-time review of every switch whenever a new pass type is introduced.
:::
