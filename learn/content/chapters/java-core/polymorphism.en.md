---
title: Polymorphism
slug: polymorphism
section: java-core
description: A parent variable can point at a child object. The method that runs is the child's. A field does not follow the child.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

Suppose you have a list of passes—some for staff and some for students. Writing an `if` check on the class name in every loop breaks the day a third pass type is added, because every loop has to be updated with the new name. Holding a parent variable and letting each child replace the method pushes that decision onto the object itself. Interviewers look for this runtime dispatch, as well as knowing that fields do not behave the same way. Where you'll see this in a real job: a single loop over a list of passes that prints the right label without ever asking each object for its class.

## Definition

Polymorphism allows a variable of a parent type to point at a child object so that calling a method executes the child's version. The variable's type decides which methods you are allowed to call, while the object's type decides which method body actually runs. The English term is polymorphism.

For example, after `Pass staff = new StaffPass();`, calling `staff.gate()` prints `"staff"`.

## How it works

### The method follows the object

When `StaffPass` extends `Pass` and writes `gate()` again with the exact same name and empty parameter list, that is called overriding. Writing `Pass staff = new StaffPass()` is legal because a staff pass is a pass (as covered in the Inheritance chapter). Calling `staff.gate()` looks up the method on the actual object in memory—since the object is a `StaffPass`, the body returning `"staff"` runs, whereas `Pass plain = new Pass()` runs the parent body and returns `"student"`.

This decision happens at runtime based on the object created by `new`, unlike overloading (`fee(int)` vs `fee(int, int)`), where the compiler picks from the argument types at compile time. A child method like `gate(int desk)` does not override `gate()`; it overloads it. A `Pass` variable cannot see `gate(int)` because the parent type has no such method, while a `StaffPass` variable can. Meanwhile, calling `card.gate()` on that object still runs `Pass.gate()` and prints `"student"`, because nothing replaced the zero-argument method.

| | Overloading | Overriding |
| --- | --- | --- |
| What it is | One name, different parameter lists | A child method with the parent's exact signature |
| Syntax | `fee(int)` and `fee(int, int)`, or `gate(int)` beside `gate()` | `String gate()` written again on the child |
| When to use | Two honest ways to call one idea | A child that must change the parent's behaviour |
| Performance or memory | Chosen at compile time from the arguments | Chosen at run time from the object |
| Common pitfall | A different return type alone does not compile | A different parameter list is an overload, so the parent call does not see it |

Which one should you pick? Change the parameter list when the caller is passing different arguments, and keep the exact same signature on the child when a parent variable should run the child's body. Adding a boolean flag inside a single `gate` method remains the weaker third option.

### A field follows the variable

If `StaffPass` declares `String kind = "staff"` while `Pass` has `String kind = "student"`, that is field hiding, not overriding. After `Pass card = staff`, `card.kind` reads the parent's field (`"student"`), whereas `staff.kind` reads the child's field (`"staff"`). Even on the same object, fields are resolved from the variable's type at compile time, while `card.gate()` still prints `"staff"` because methods follow the object. Whenever a value needs to follow the object, put it in a method instead of hiding a field.

Also note that a parent variable cannot call a method that exists only on the child. We do not use casts in these programs because a wrong cast can fail at runtime (covered in a later chapter), so keep calls on methods the parent actually declares.

## Example

Two different objects held in `Pass` variables. Predict the two words printed.

```java GatePass.java run
public class GatePass {
    public static void main(String[] args) {
        // the variable type is Pass; the object decides gate
        Pass plain = new Pass();
        Pass staff = new StaffPass();
        System.out.println(plain.gate());
        System.out.println(staff.gate());
    }
}

class Pass {
    String gate() {
        return "student";
    }
}

class StaffPass extends Pass {
    String gate() {
        return "staff";
    }
}
```

**Expected output**

```output
student
staff
```

Both `plain` and `staff` are typed as `Pass`. `plain` points to a `Pass` object, so `plain.gate()` returns `"student"`, whereas `staff` points to a `StaffPass` object, so `staff.gate()` runs the overridden child method and returns `"staff"`. The compiler allows the call because `Pass` declares `gate()`, and the JVM picks the method body from the actual object at runtime—eliminating the need for `if` checks on the class name.

In the next example, a hidden field and an overridden method behave differently on the same object. Predict the three lines.

```java FieldHide.java run
public class FieldHide {
    public static void main(String[] args) {
        // the field follows the variable type; the method follows the object
        StaffPass staff = new StaffPass();
        Pass card = staff;
        System.out.println(card.kind);
        System.out.println(staff.kind);
        System.out.println(card.gate());
    }
}

class Pass {
    String kind = "student";

    String gate() {
        return "student";
    }
}

class StaffPass extends Pass {
    String kind = "staff";

    String gate() {
        return "staff";
    }
}
```

**Expected output**

```output
student
staff
staff
```

Although `card` and `staff` point to the exact same `StaffPass` object, `card.kind` reads `Pass.kind` (`"student"`) because `card` is typed as `Pass`, while `staff.kind` reads `StaffPass.kind` (`"staff"`). By contrast, `card.gate()` calls the overridden method on the object and returns `"staff"`. Whenever a value needs to follow the object's runtime type, put it in a method rather than hiding a field.

In the third example, `gate(int)` is an overload—not a replacement for `gate()`. Predict both output lines.

```java ExtraGate.java run
public class ExtraGate {
    public static void main(String[] args) {
        // gate(int) is an overload, so the Pass variable does not see it
        StaffPass staff = new StaffPass();
        Pass card = staff;
        System.out.println(card.gate());
        System.out.println(staff.gate(2));
    }
}

class Pass {
    String gate() {
        return "student";
    }
}

class StaffPass extends Pass {
    String gate(int desk) {
        return "desk " + desk;
    }
}
```

**Expected output**

```output
student
desk 2
```

Because `StaffPass` did not override the zero-argument `gate()`, `card.gate()` still runs `Pass.gate()` and prints `"student"`. Meanwhile, `staff.gate(2)` calls the overloaded method that only `StaffPass` declares, printing `"desk 2"`. Calling `card.gate(2)` on the `Pass` variable would not compile; to make a `Pass` variable print `"staff"`, `StaffPass` must override `gate()` with the exact same empty parameter list, as in `GatePass`.

Try it yourself. Suppose `Pass card = new StaffPass();`, where `StaffPass` overrides `gate()` to return `"staff"` and declares `String kind = "staff"` (while `Pass` has `String kind = "student"`). What do `card.gate()` and `card.kind` print?

:::answer
`card.gate()` prints `staff` because methods follow the runtime object, while `card.kind` prints `student` because fields follow the compile-time variable type (`Pass`). If you need the child's value through a `Pass` variable, expose it through an overridden method rather than a hidden field.
:::

## Common mistakes

- Writing `gate(int)` and assuming it overrides `gate()`—a different parameter list creates an overload, so a `Pass` variable still calls `Pass.gate()`.
- Hiding a field in the child class and expecting a `Pass` variable to read the child's value.
- Writing `if` branches on the class name for every subtype instead of using a single overridden method.
- Calling a child-only method through a parent-typed variable, which fails to compile without a cast.
- Changing only the return type of a method with the same name and parameters, which neither overrides nor compiles as an overload.
- Forgetting `super(name)` when extending a parent that has no zero-argument constructor (in these examples `Pass` has no constructors, so the default constructor works).

## Summary

- **Methods follow the object:** A parent variable can hold a child object, and calling an overridden method runs the child's implementation.
- **Variables control what compiles:** The variable's type decides which methods you can call; the object's type decides which body runs.
- **Overloading is not overriding:** Changing the parameter list creates a separate method that a parent variable cannot see.
- **Fields hide rather than override:** `card.kind` uses the variable's type (`Pass`), whereas `card.gate()` uses the object's type (`StaffPass`).
- **Cleaner loops:** Call the parent's method uniformly instead of checking each object's class with `if` statements.

Next is Abstraction, where callers depend on what an object can do rather than how it does it—leading into abstract classes and interfaces.

## Practice

1. Given `Pass plain = new Pass();` and `Pass staff = new StaffPass();`, where `StaffPass` overrides `gate()` to return `"staff"`, what do `plain.gate()` and `staff.gate()` print?

:::answer
`plain.gate()` prints `student` and `staff.gate()` prints `staff`. Even though both variables have type `Pass`, the JVM dispatches `gate()` based on the actual object created by `new`, running `Pass.gate()` for `plain` and `StaffPass.gate()` for `staff`.
:::

2. `StaffPass` adds `String gate(int desk)` without overriding `gate()`. If `StaffPass staff = new StaffPass();` and `Pass card = staff;`, what do `card.gate()` and `staff.gate(2)` print?

:::answer
`card.gate()` prints `student` because `StaffPass` inherited `gate()` unchanged from `Pass`. `staff.gate(2)` prints `desk 2` because the overloaded method is visible on a `StaffPass` variable (whereas `card.gate(2)` would not compile on `Pass`).
:::

## Interview Q&A

:::qa
What runs when a parent variable calls an overridden method?
---
The child's method body runs. `Pass staff = new StaffPass();` is valid because `StaffPass` is a `Pass`. At compile time, the compiler checks that `Pass` declares `gate()`; at runtime, the JVM looks at the actual `StaffPass` object and executes `StaffPass.gate()`, printing `"staff"`.
:::

:::qa
Why isn't a method with a different parameter list an override?
---
Overriding requires the exact same method name and parameter list as the parent method. Adding a parameter—such as `gate(int desk)` alongside `gate()`—creates an overload instead. A `Pass` variable cannot call `gate(int)`, and calling `card.gate()` still invokes `Pass.gate()`.
:::

:::qa
Why doesn't a hidden field follow the object at runtime?
---
Java resolves field accesses at compile time using the variable's declared type rather than the object's runtime type. After `Pass card = staff;`, `card.kind` reads `Pass.kind` (`"student"`), even though `staff.kind` reads `StaffPass.kind` (`"staff"`) and `card.gate()` runs `StaffPass.gate()`.
:::

:::qa
How does polymorphism improve on `if` checks over class names?
---
An `if` chain checking each object's class must be updated in every loop whenever a new subtype is added. With polymorphism, each new subtype simply overrides `gate()`, and existing loops calling `card.gate()` automatically work for the new type without modification.
:::

:::qa
Can a parent variable call a method that only exists on the child?
---
No. The compiler only allows methods declared on the variable's type (`Pass`), so `card.gate(2)` does not compile when `gate(int)` is only on `StaffPass`. While casting could expose the child type, an incorrect cast fails at runtime—so any method needed polymorphically should be declared on the parent.
:::
