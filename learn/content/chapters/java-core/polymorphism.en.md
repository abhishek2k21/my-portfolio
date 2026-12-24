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

One list of passes, two objects. Guess the two words.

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

Both variables are `Pass`. `plain` is a `Pass` object, so `gate` returns `student`. `staff` is a `StaffPass` object stored in a `Pass` variable. The child's `gate` runs and returns `staff`. The compiler allowed the call because `Pass` has `gate()`. The body came from the object. That is the fix for an `if` that asks every pass what class it is.

The field and the method give different answers. Guess the three lines.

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

`card` and `staff` point at one object. `card.kind` uses the `Pass` field because the variable is `Pass`. The line is `student`. `staff.kind` uses the `StaffPass` field. The line is `staff`. `card.gate()` is a method, so the object wins. The line is `staff`. When the word must follow the object, the method is the fix. Hiding `kind` does not do that job.

`gate(int)` is an extra method. It is not a replacement. Guess both lines.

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

`StaffPass` did not write `gate()` again. So `card.gate()` runs the parent and prints `student`. `staff.gate(2)` is a different signature. It is visible on the child variable. It prints `desk 2`. `card.gate(2)` does not compile. When the parent variable must print `staff`, write `gate()` on the child with the same empty list. `GatePass` already shows that.

Try it yourself. `Pass card = new StaffPass()`. `StaffPass` overrides `gate()` so it returns `staff`. The child also has `String kind = "staff"`. The parent has `String kind = "student"`. What do `card.gate()` and `card.kind` print?

:::answer
card.gate() prints staff, because the method follows the object. card.kind prints student, because the field follows the variable type, which is Pass. Same object, two rules. If you need the child's word through a Pass variable, use the method.
:::

## Common mistakes

- Writing `gate(int)` and believing you replaced `gate()`. The parent call still runs the parent body.
- Hiding a field and expecting `Pass card` to print the child's value.
- Adding a new `if` for every child class instead of one overridden method.
- Calling a child-only method on a parent variable. It does not compile. The programs do not cast.
- Changing only the return type of `gate`. That does not override. It also does not compile as a second method.
- Forgetting `super(name)` when the parent has fields to set. These programs use the empty parent constructor on purpose, because `Pass` declares none.

## Summary

- **The object.** A parent variable may point at a child. An overridden method runs the child's body.
- **The variable.** It decides which calls compile. It does not decide the body.
- **Overload is not override.** A different parameter list is a second method. The parent call does not see it.
- **Fields hide.** `card.kind` uses the parent's field. `card.gate()` uses the child's method.
- **One loop.** Call the method the parent has. Do not ask each object for its class name.

Next is abstraction. The caller sees the action and not the steps. An abstract class, the parent you do not construct, comes after that idea and after a short project. This chapter's `Pass` was still a real object. You could call `new` on it.

## Practice

1. `Pass staff = new StaffPass()`. `StaffPass` overrides `gate()` so it returns `staff`. `Pass plain = new Pass()`. What do the two `gate()` calls print?

:::answer
plain.gate() prints student. staff.gate() prints staff. Both variables are Pass. The body comes from the object that new created. The compiler only checked that Pass has gate(). Overloading would have needed a different parameter list. This override is not that.
:::

2. `StaffPass` adds `gate(int desk)`. It does not write `gate()` again. `Pass card` points at that object. What does `card.gate()` print? What does `staff.gate(2)` print?

:::answer
card.gate() prints student, the parent body, because the no-argument method was not overridden. staff.gate(2) prints desk 2. That method is an overload visible on the StaffPass variable. card.gate(2) does not compile. To make the Pass variable print staff, write String gate() on the child with the same signature.
:::

## Interview Q&A

:::qa
What runs when a parent variable calls an overridden method?
---
The child's body runs. Pass staff = new StaffPass() is allowed, because the child is the parent type. staff.gate() looks at the object. It finds StaffPass.gate, and it prints staff. A plain Pass object prints student. The variable type only decides that the call is legal. The object decides the body, at run time. That is the opposite of overloading's compile-time choice.
:::

:::qa
Why is a different parameter list not an override?
---
Overriding needs the same name and the same parameter list. gate(int) beside gate() is an overload. That is the same idea as fee(int) and fee(int, int) from the methods chapter. A Pass variable does not have gate(int), so that call does not compile on the parent type. card.gate() still runs Pass.gate and prints student, if the child never replaced the empty signature. The fix is to write that empty signature on the child.
:::

:::qa
Why does a hidden field not follow the object?
---
Field hiding is resolved from the variable's type when the code compiles. After Pass card = staff, card.kind reads Pass.kind and prints student, even though the object is a StaffPass. staff.kind prints staff. card.gate() still prints staff, because methods do follow the object. If the word must show up through a parent variable, put it in a method. Do not expect a second field of the same name to do that.
:::

:::qa
How is this different from an if on the class name?
---
An if that asks whether the object is a StaffPass has to grow every time a new pass appears. Every loop copies that if. An overridden gate keeps the new behaviour on the new class. The loop still calls gate() on a Pass. The programs print student and staff from two objects in one pair of calls. They do not ask for the class name.
:::

:::qa
Can the parent variable call a method that only the child has?
---
No. The compiler looks at the variable type. ExtraGate shows staff.gate(2) on a StaffPass variable and card.gate() on a Pass variable. card.gate(2) is not in the program, because it does not compile. A cast could force the child type. A wrong cast fails at run time. That failure is a later chapter. Put the method on the parent when every pass must answer it.
:::
