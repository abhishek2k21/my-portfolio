---
title: Polymorphism
slug: polymorphism
section: java-core
description: A parent variable can hold a child object, and calling an overridden method runs the child's implementation at runtime. Fields follow the variable type, not the object.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

Branching on class names with `if/else` inside a loop breaks every time a new subtype is added. Holding a parent-typed variable (`Pass`) and letting each child override `gate()` pushes that decision onto the object at runtime.

Where you'll see this in a real job: processing heterogeneous lists—payment processors, notification senders, or request handlers—through one uniform loop without `instanceof` chains.

## Definition

**Polymorphism** lets a parent-type reference point to a child object so that calling an overridden method executes the child's version at runtime.
- **Variable type** decides which methods **compile**.
- **Object type** (from `new`) decides which overridden method body **runs**.
- **Fields do not dispatch:** Hidden fields resolve from the variable's compile-time type, not the runtime object.

## How it works

### 1. Overriding vs Overloading

- **Overriding (Runtime Dispatch):** `StaffPass extends Pass` redeclares `String gate()` with the exact same name and parameter list. Calling `gate()` on `Pass staff = new StaffPass()` runs `StaffPass.gate()`.
- **Overloading (Compile-Time):** Adding `String gate(int desk)` creates a separate method with a different parameter list. A `Pass` variable cannot see `gate(int)`, and calling `card.gate()` still runs `Pass.gate()`.

| | Overloading | Overriding |
| --- | --- | --- |
| What it is | Same name, different parameter list | Child method with parent's exact signature |
| Resolution | Compile time (from argument types) | Runtime (from actual `new` object) |
| Visible on parent variable | Only if declared on parent | Always (dispatches to child) |
| Common pitfall | Changing return type alone won't compile | Changing parameters creates an overload, not an override |

### 2. Why Fields Follow the Variable Type

If `Pass` defines `String kind = "student"` and `StaffPass` defines `String kind = "staff"`, that is **field hiding**, not overriding:

```text
StaffPass staff = new StaffPass();
Pass card = staff;

card.kind   // "student" (resolved from variable type Pass)
staff.kind  // "staff"   (resolved from variable type StaffPass)
card.gate() // "staff"   (resolved from runtime object StaffPass)
```

Whenever a value must vary by runtime subtype, expose it through an overridden method—never a hidden field. Also, a parent variable can only call methods declared on the parent type.

## Example

First, two `Pass` variables hold different runtime objects, and `gate()` dispatches dynamically.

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

- `staff` is typed as `Pass`, but the JVM invokes `StaffPass.gate()` because the runtime object is a `StaffPass`.

Next, field hiding vs method overriding on the exact same `StaffPass` instance.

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

- `card.kind` reads `Pass.kind` (`"student"`), while `card.gate()` runs `StaffPass.gate()` (`"staff"`).

Finally, `gate(int desk)` overloads `gate()` instead of overriding it.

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

- `card.gate()` calls `Pass.gate()` because `gate()` was not overridden, and `card.gate(2)` would not compile on `Pass`.

### Try it yourself

Given `Pass card = new StaffPass();`, where `StaffPass` overrides `gate()` to return `"staff"` and declares `String kind = "staff"` (while `Pass` has `String kind = "student"`), what do `card.gate()` and `card.kind` print?

:::answer
`card.gate()` prints `staff` (methods follow the runtime object), and `card.kind` prints `student` (fields follow the compile-time variable type `Pass`).
:::

## Common mistakes

- **Accidental overload:** Adding a parameter like `gate(int)` and expecting a `Pass` variable to dispatch to it.
- **Relying on hidden fields:** Expecting `card.kind` to reflect the child's value through a parent variable.
- **Calling child-only methods on parent variables:** Fails to compile unless declared on the parent.
- **Changing only return type:** Same name + same parameters with an incompatible return type won't compile.

## Summary

- A parent variable can hold any child object, and overridden methods dispatch to the child's body at runtime.
- Variable type controls what compiles; runtime object type controls which overridden method executes.
- Overloading (different parameters) is resolved at compile time; overriding (exact same signature) is resolved at runtime.
- Fields are hidden, not overridden—they always resolve from the variable's declared type.
- Polymorphism replaces brittle `if/else` type checks with uniform parent-method calls.

Next, `Abstraction` focuses on separating *what* an object does from *how* it does it—leading to abstract classes and interfaces.

## Practice

1. Given `Pass plain = new Pass();` and `Pass staff = new StaffPass();` (where `StaffPass` overrides `gate()` to return `"staff"`), what do `plain.gate()` and `staff.gate()` print?

:::answer
`plain.gate()` prints `student` and `staff.gate()` prints `staff`. Both are typed as `Pass`, but runtime dispatch picks the method on the actual object.
:::

2. `StaffPass` adds `String gate(int desk)` without overriding `gate()`. If `StaffPass staff = new StaffPass();` and `Pass card = staff;`, what do `card.gate()` and `staff.gate(2)` print?

:::answer
`card.gate()` prints `student` (inherited from `Pass`), and `staff.gate(2)` prints `desk 2` (the overloaded method on `StaffPass`).
:::

## Interview Q&A

:::qa
How does Java decide which overridden method runs at runtime?
---
At compile time, the compiler checks that the method exists on the variable's declared type (`Pass`). At runtime, the JVM uses dynamic dispatch on the actual object in memory (`StaffPass`) and executes the child's overridden method.
:::

:::qa
What is the difference between method overloading and method overriding?
---
Overloading uses the same method name with different parameter lists and is resolved at compile time. Overriding redefines a parent method with the exact same signature in a subclass and is resolved at runtime based on the object.
:::

:::qa
Why don't fields exhibit polymorphism in Java?
---
Fields are resolved statically at compile time from the variable's declared type (`field hiding`), not dynamically from the runtime object. Use overridden getter methods if a value needs polymorphic behavior.
:::

:::qa
Can a parent-typed variable call a method declared only on the child?
---
No. The compiler only permits methods declared on the variable's type. Any method you want to call polymorphically should be declared on the parent class or interface.
:::
