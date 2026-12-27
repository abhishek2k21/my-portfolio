---
title: Polymorphism
slug: polymorphism
section: java-core
description: A parent variable can hold a child object, and calling an overridden method runs the child's implementation at runtime. Fields follow the variable type, not the object.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

Imagine you are building a campus gate system. Today you have a student `Pass` and a `StaffPass`, and tomorrow someone adds a `GuestPass` and a `VendorPass`. If your gate scanner loops through cards using `if/else` or `instanceof` checks to decide which gate to open, you have to crack open and edit that scanner loop every single time a new pass type is invented.

Polymorphism flips that around. You write your scanner once against the parent type `Pass`, store whatever child object you want inside it, and let the object itself decide which `gate()` method runs when the card is tapped.

## Definition

**Polymorphism** means "many forms"—in Java, it allows a parent-type reference variable to point to a child-type object so that calling an overridden method executes the child's version at runtime.

Two rules govern every line of polymorphic code: the **variable's declared type** decides what compiles, while the **actual object in heap memory** (created by `new`) decides which overridden method body runs. Fields are the one exception—they never dispatch at runtime and always resolve from the variable's compile-time type.

## How it works

### Compile-time check vs runtime dispatch

Think of what happens in two separate phases when you write `Pass staff = new StaffPass();` and then call `staff.gate();`.

First, at **compile time**, `javac` does not run `new StaffPass()`. It only looks at the left-hand side—the variable type `Pass`—and asks: "Does `Pass` have a `gate()` method?" If yes, the code compiles. If `StaffPass` has some extra method `badgeId()` that `Pass` does not declare, `staff.badgeId()` fails to compile right here, even though the object in memory is a `StaffPass`.

Second, at **runtime**, the JVM follows the `staff` reference to the actual `StaffPass` object sitting on the heap. Every object carries a pointer to its class's method table (often called a **vtable**). When `gate()` is invoked, the JVM looks up `gate()` in `StaffPass`'s method table and executes `StaffPass.gate()` instead of `Pass.gate()`. That runtime lookup is called **dynamic method dispatch**.

### Overriding vs overloading

Beginners often confuse overriding and overloading because both involve methods with the same name, yet Java resolves them at completely different times.

- Overriding happens when `StaffPass extends Pass` redeclares `String gate()` with the exact same name and parameter list (mark it with `@Override` so the compiler verifies you actually overrode a parent method). Calling `gate()` on `Pass staff = new StaffPass()` dispatches to `StaffPass.gate()` at runtime.
- Overloading happens when you add `String gate(int desk)`—same name, different parameter list. That creates a brand-new method. A `Pass` variable cannot even see `gate(int)`, and calling `staff.gate()` still runs `Pass.gate()`.

Three overriding rules trip up interviews:

- **`private` and `final` methods cannot be overridden**: `private` methods are not visible to subclasses (declaring the same signature in a child creates an unrelated method), and `final` methods are locked against overriding (the compiler rejects any attempt).
- **No access narrowing**: an overriding method cannot have a stricter access modifier than the parent method (e.g., overriding a `public` method as `protected` or package-private fails to compile; widening package-private to `protected` or `public` is allowed).

| | Overloading | Overriding |
| --- | --- | --- |
| What it is | Same name, different parameter list | Child method with parent's exact signature |
| Resolution | Compile time (from argument types) | Runtime (from actual `new` object) |
| Visible on parent variable | Only if declared on parent | Always (dispatches to child) |
| Common pitfall | Changing return type alone won't compile | Changing parameters creates an overload, not an override |

### Why fields follow the variable type

Here is the classic interview trap. Suppose `Pass` declares `String kind = "student"` and `StaffPass` also declares `String kind = "staff"`. That does **not** override `kind`—it creates two separate variables in memory inside the same `StaffPass` object, a mechanism called **field hiding**.

```java
StaffPass staff = new StaffPass();
Pass card = staff;

card.kind   // "student" (resolved from variable type Pass)
staff.kind  // "staff"   (resolved from variable type StaffPass)
card.gate() // "staff"   (resolved from runtime object StaffPass)
```

Because fields do not go through the runtime vtable, `javac` binds `card.kind` directly to `Pass.kind` at compile time. Whenever a value needs to vary by the runtime subtype, expose it through an overridden method rather than reading a field directly.

### Casting: upcast and downcast

**Casting** changes the reference type you use to look at an object; it never changes the object itself.

- **Upcast** (child to parent) is implicit and always safe: `Pass card = new StaffPass();` needs no cast syntax, because every `StaffPass` is a `Pass`.
- **Downcast** (parent to child) must be explicit: `StaffPass s = (StaffPass) card;`. The compiler trusts you, but the JVM checks the real object at runtime. If `card` actually holds a plain `Pass` (or a different child), the cast throws `ClassCastException`.
- Guard every downcast with `instanceof`. Since Java 16, **pattern matching** checks and casts in one step: `if (card instanceof StaffPass s) { ... }` — inside the `if`, `s` is already a `StaffPass`.

### Static methods are hidden, not overridden

If `Pass` and `StaffPass` both declare `static String type()`, the child version **hides** the parent version; it does not override it. Static methods belong to the class, not to an object, so there is no dynamic dispatch. The call is resolved at compile time from the **reference type**: `Pass card = new StaffPass(); card.type()` runs `Pass.type()`. Always call static methods through the class name (`StaffPass.type()`) to avoid this confusion.

## Example

Let's trace runtime dispatch first: two `Pass` variables hold different objects on the heap, and `gate()` picks the right body automatically.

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
    @Override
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

- Both `plain` and `staff` are declared as `Pass`, so `javac` allows `.gate()` on both. At runtime, `staff` points to a `StaffPass` object, so the JVM invokes `StaffPass.gate()`.

Next, watch what happens on the exact same `StaffPass` object when you access a hidden field versus an overridden method.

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

    @Override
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

- Notice `card` and `staff` point to the exact same object in memory! Yet `card.kind` prints `"student"` because `card` has type `Pass`, while `card.gate()` prints `"staff"` because methods dispatch on the object.

Next, see how adding a parameter turns an intended override into an overload.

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

- `StaffPass` never overrode the zero-argument `gate()`, so `card.gate()` falls back to `Pass.gate()`. Calling `card.gate(2)` wouldn't even compile because `Pass` has no `gate(int)` method.

In interviews, name both kinds explicitly: method **overloading** is **compile-time polymorphism**, whereas method **overriding** (dispatched on the runtime object) is **runtime polymorphism**. Now look at **casting**: the upcast to `Shape` is implicit and safe, a wrong explicit downcast throws `ClassCastException` at runtime, and an `instanceof` pattern check makes the downcast safe:

```java CastTrap.java run
public class CastTrap {
    public static void main(String[] args) {
        // upcasting is implicit and safe; wrong downcast fails at runtime
        Shape s = new Circle();
        try {
            Square sq = (Square) s;
            System.out.println(sq);
        } catch (ClassCastException e) {
            System.out.println("Bad downcast caught");
        }
        // instanceof pattern matching checks and casts in one step
        if (s instanceof Circle c) {
            System.out.println("Safe downcast: " + c.name());
        }
    }
}

class Shape {}
class Circle extends Shape {
    String name() {
        return "circle";
    }
}
class Square extends Shape {}
```

**Expected output**

```output
Bad downcast caught
Safe downcast: circle
```

Finally, see static method hiding: the call follows the reference type, while the instance method still follows the object.

```java StaticHide.java run
public class StaticHide {
    public static void main(String[] args) {
        // static methods are hidden, so the reference type decides
        Pass card = new StaffPass();
        System.out.println(card.type());
        System.out.println(StaffPass.type());
        System.out.println(card.gate());
    }
}

class Pass {
    static String type() {
        return "Pass.type";
    }

    String gate() {
        return "student";
    }
}

class StaffPass extends Pass {
    static String type() {
        return "StaffPass.type";
    }

    String gate() {
        return "staff";
    }
}
```

**Expected output**

```output
Pass.type
StaffPass.type
staff
```

- `card.type()` compiles to `Pass.type()` because `card` is declared as `Pass`; no runtime dispatch happens for static methods.

### Try it yourself

Given `Pass card = new StaffPass();`, where `StaffPass` overrides `gate()` to return `"staff"` and declares `String kind = "staff"` (while `Pass` has `String kind = "student"`), what do `card.gate()` and `card.kind` print?

:::answer
`card.gate()` prints `staff` (methods follow the runtime object), and `card.kind` prints `student` (fields follow the compile-time variable type `Pass`).
:::

## Common mistakes

- Adding a parameter like `gate(int)` and expecting a `Pass` variable to dispatch to it—changing parameters creates an overload, not an override.
- Reading `card.kind` through a parent variable and expecting the child's field value; fields are hidden, not overridden.
- Trying to call a child-only method on a parent variable—the compiler rejects any method not declared on the variable's type.
- Trying to override a `private` or `final` method, or narrowing access visibility (like overriding a `public` method as package-private)—`final` and access narrowing fail to compile, while `private` creates a separate method.
- Downcasting without an `instanceof` check—if the object is a different subtype, the cast throws `ClassCastException` at runtime.
- Expecting a child's `static` method to override the parent's—static methods are hidden, and the reference type decides which one runs.

## Summary

- A parent variable can hold any child object, and overridden methods dispatch to the child's body at runtime.
- Variable type controls what compiles; runtime object type controls which overridden method executes.
- Overloading is compile-time polymorphism; overriding (exact same signature, marked with `@Override`, no access narrowing, and not `private`/`final`) is runtime polymorphism via dynamic dispatch.
- Fields and `static` methods are hidden, not overridden—they always resolve from the reference type.
- Upcasting is implicit and safe; downcasting is explicit and can throw `ClassCastException`, so guard it with `instanceof`.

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
No. The compiler only permits methods declared on the variable's type. Any method you want to call polymorphically should be declared on the parent class or interface. To reach a child-only method, downcast safely with an `instanceof` pattern check.
:::

:::qa
Can you override a static method?
---
No. A child `static` method with the same signature hides the parent one. The call is resolved at compile time from the reference type, so `Pass card = new StaffPass(); card.type()` runs `Pass.type()`.
:::

### Say this in the interview:

- "Method overloading is compile-time polymorphism, whereas method overriding resolved on the actual heap object is runtime polymorphism."
- "At compile time the reference type decides which methods are visible; at runtime the actual object's class decides which overridden method runs."
- "Fields and `static` methods are hidden, not overridden—they bind at compile time to the reference type."
- "Upcasting is implicit and safe; downcasting is explicit, can throw `ClassCastException`, and should be guarded with `instanceof` pattern matching."
