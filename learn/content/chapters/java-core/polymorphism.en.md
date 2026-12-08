---
title: Polymorphism
slug: polymorphism
section: java-core
description: A parent variable can point at a child object. The method that runs is the child's, and a field is not.
tags: [polymorphism, overriding, overloading]
template: concept
---

## Why it matters

The gate keeps one list of passes. Some are staff, some are students. An `if` on a type name in every check rots the moment a third kind of pass appears, because every list has to learn the new name. One parent variable, and a method the child replaces, lets the object decide. Interviewers want that dispatch, and the fact that a field does not do it. Where you'll see this in a real job: one loop over passes that prints the right gate word without asking each object its class.

## Definition

Polymorphism means a parent-type variable can point at a child object, and a call uses the child's method. The variable's type picks what you are allowed to call. The object's type picks which body runs.

Think of the gate clerk holding a pass that says only "pass". They call `gate()`. A staff pass answers "staff". A plain pass answers "student". The clerk did not open a second form.

Tiny example: `Pass staff = new StaffPass();` then `staff.gate()` prints `staff`.

## How it works

### The method follows the object

`StaffPass` extends `Pass` and writes `gate` again, with the same name and the same empty parameter list. That is overriding. `Pass staff = new StaffPass()` is legal because a staff pass is a pass, from the inheritance chapter. The call `staff.gate()` looks up the method on the object, which is a `StaffPass`, so the body that returns `staff` runs. `Pass plain = new Pass()` runs the parent body and returns `student`.

The choice happens when the program runs, from the object `new` made. It is not the choice the compiler made for `fee(int)` and `fee(int, int)`. That was overloading: same name, different parameter lists, picked from the arguments at compile time. A child method `gate(int desk)` does not override `gate()`. It overloads. A `Pass` variable does not see `gate(int)`, because the parent type has no such method. The child variable does. `card.gate()` on that object still runs `Pass.gate` and prints `student`, because nothing replaced the no-argument method.

| | Overloading | Overriding |
| --- | --- | --- |
| What it is | One name, different parameter lists | A child method with the parent's exact signature |
| Syntax | `fee(int)` and `fee(int, int)`, or `gate(int)` beside `gate()` | `String gate()` written again on the child |
| When to use | Two honest ways to call one idea | A child that must change the parent's behaviour |
| Performance or memory | Chosen at compile time from the arguments | Chosen at run time from the object |
| Common pitfall | A different return type alone does not compile | A different parameter list is an overload, so the parent call does not see it |

Which one should you pick? Change the parameter list when the caller is offering different arguments. Write the same signature on the child when a parent variable should run the child's body. A boolean flag inside one `gate` is still the worse third option.

### A field follows the variable

`StaffPass` can declare `String kind = "staff"` while `Pass` has `String kind = "student"`. That is hiding, not overriding. `Pass card = staff` then `card.kind` reads the parent's field and prints `student`. `staff.kind`, with the variable declared as `StaffPass`, prints `staff`. The same object, two answers, because the field is chosen from the variable's type at compile time. `card.gate()` still prints `staff`, because the method is chosen from the object. If you needed the word to follow the object, make it a method. Do not hide a field and expect the gate loop to see the child's word.

The parent variable cannot call a method that exists only on the child. There is no cast in these programs. A cast can fail at run time, and failure handling is a later chapter. Keep the call on a method the parent actually has.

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

Both variables are `Pass`. `plain` is a `Pass` object, so `gate` returns `student`. `staff` is a `StaffPass` object stored in a `Pass` variable, so the child's `gate` runs and returns `staff`. The compiler allowed the call because `Pass` has `gate()`. The body came from the object. That is the fix for an `if` that asks every pass what class it is.

The field and the method disagree. Guess the three lines.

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

`card` and `staff` point at one object. `card.kind` uses the `Pass` field because the variable is `Pass`, so the line is `student`. `staff.kind` uses the `StaffPass` field, so the line is `staff`. `card.gate()` is a method, so the object wins and the line is `staff`. The fix, when the word must follow the object, is the method. Hiding `kind` does not do that job.

`gate(int)` is an extra method, not a replacement. Guess both lines.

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

`StaffPass` did not write `gate()` again, so `card.gate()` runs the parent and prints `student`. `staff.gate(2)` is a different signature, visible on the child variable, and prints `desk 2`. `card.gate(2)` would not compile. The fix, when the parent variable must print `staff`, is a `gate()` on the child with the same empty list, as `GatePass` already shows.

Try it yourself. `Pass card = new StaffPass()` and `StaffPass` overrides `gate()` to return `staff`. There is also `String kind = "staff"` on the child and `String kind = "student"` on the parent. What do `card.gate()` and `card.kind` print?

:::answer
card.gate() prints staff, because the method follows the object. card.kind prints student, because the field follows the variable type, which is Pass. Same object, two rules. If the gate needs the child's word through a Pass variable, use the method.
:::

## Common mistakes

- Writing `gate(int)` and believing you replaced `gate()`. The parent call still runs the parent body.
- Hiding a field and expecting `Pass card` to print the child's value.
- Adding a new `if` for every child class instead of one overridden method.
- Calling a child-only method on a parent variable. It does not compile. The programs do not cast.
- Changing only the return type of `gate`. That does not override and does not compile as a second method.
- Forgetting `super(name)` when the parent has fields to set. These programs use the empty parent constructor on purpose, because `Pass` declares none.

## Summary

- **The object.** A parent variable may point at a child. An overridden method runs the child's body.
- **The variable.** It decides which calls compile. It does not decide the body.
- **Overload is not override.** A different parameter list is a second method. The parent call does not see it.
- **Fields hide.** `card.kind` uses the parent's field. `card.gate()` uses the child's method.
- **One loop.** Call the method the parent has. Do not ask each object for its class name.

Next is abstraction: the caller sees the action and not the steps. An abstract class, the parent you do not construct, comes after that idea and after a short project. This chapter's `Pass` was still a real object you could `new`.

## Practice

1. `Pass staff = new StaffPass()` and `StaffPass` overrides `gate()` to return `staff`. `Pass plain = new Pass()`. What do the two `gate()` calls print?

:::answer
plain.gate() prints student. staff.gate() prints staff. Both variables are Pass. The body comes from the object new created. The compiler only checked that Pass has gate(). Overloading would have needed a different parameter list, and that is not what this override is.
:::

2. `StaffPass` adds `gate(int desk)` and does not write `gate()` again. `Pass card` points at that object. What does `card.gate()` print, and what does `staff.gate(2)` print?

:::answer
card.gate() prints student, the parent body, because the no-argument method was not overridden. staff.gate(2) prints desk 2. That method is an overload visible on the StaffPass variable. card.gate(2) does not compile. To make the Pass variable print staff, write String gate() on the child with the same signature.
:::

## Interview Q&A

:::qa
What runs when a parent variable calls an overridden method?
---
The child's body runs. Pass staff = new StaffPass() is allowed because the child is the parent type. staff.gate() looks at the object, finds StaffPass.gate, and prints staff. A plain Pass object prints student. The variable type only decides that the call is legal. The object decides the body, at run time, which is the opposite of overloading's compile-time choice.
:::

:::qa
Why is a different parameter list not an override?
---
Overriding needs the same name and the same parameter list. gate(int) beside gate() is an overload, the same idea as fee(int) and fee(int, int) from the methods chapter. A Pass variable does not have gate(int), so that call does not compile on the parent type. card.gate() still runs Pass.gate and prints student if the child never replaced the empty signature. The fix is to write that empty signature on the child.
:::

:::qa
Why does a hidden field not follow the object?
---
Field hiding is resolved from the variable's type when the code compiles. Pass card = staff then card.kind reads Pass.kind and prints student, even though the object is a StaffPass. staff.kind prints staff. card.gate() still prints staff, because methods do follow the object. If the word must show up through a parent variable, put it in a method. Do not expect a second field of the same name to do that.
:::

:::qa
How is this different from an if on the class name?
---
An if that asks whether the object is a StaffPass has to grow every time a new pass appears, and every loop copies that if. An overridden gate keeps the new behaviour on the new class. The loop still calls gate() on a Pass. The programs print student and staff from two objects in one pair of calls. They do not ask for the class name.
:::

:::qa
Can the parent variable call a method that only the child has?
---
No. The compiler looks at the variable type. ExtraGate shows staff.gate(2) on a StaffPass variable and card.gate() on a Pass variable. card.gate(2) is not in the program because it does not compile. A cast could force the child type, and a wrong cast fails at run time. That failure is a later chapter. Design the method on the parent when every pass must answer it.
:::
