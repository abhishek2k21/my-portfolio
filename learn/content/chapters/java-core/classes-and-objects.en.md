---
title: Classes and Objects
slug: classes-and-objects
section: java-core
description: A class is the blueprint, and an object is one real thing made from it with its own fields.
tags: [class, object, fields]
template: concept
---

## Why it matters

Two students cannot share a single pair of variables, because the second assignment overwrites the first and the list forgets whoever came earlier. A class solves this by acting as a blueprint, letting you create separate objects where each one holds its own name and marks. In interviews, you will often be asked the difference between a class and an object, and why two objects do not share their fields. Where you'll see this in a real job: one order class definition, with a separate object created for every order ID that comes in.

## Definition

A class is a blueprint that describes what fields and methods an item has, while an object is a real instance created from that blueprint using `new` to hold actual values. The English terms are class and object.

For a quick example, `Student meera = new Student();` followed by `meera.name = "Meera";` creates and fills one object, while a second `new Student()` creates a completely separate object.

## How it works

### What new does

When you write `new Student()`, Java allocates a new object in memory and runs the empty constructor that the compiler provides whenever you have not written one yourself. You will learn how to write your own constructors in the next chapter (Constructors), so for now we rely on the compiler's empty one to keep `new Student()` legal. Every field on a new object starts at its default value: numbers start at `0`, `boolean` fields start at `false`, and reference fields like `String` start at `null`, just like array slots do.

Keep in mind that the variable `meera` holds a reference to the object, not the object itself. Writing `Student rahul = meera;` would make both variables point to the exact same object. The programs in this chapter use two separate `new` calls so the objects remain independent—assigning `meera.marks = 90` updates only Meera's field, leaving `rahul.marks` at `71`.

### Fields and locals

A field is declared directly on the class and lives for as long as the object exists, whereas a local variable is declared inside a method and lasts only for that single call. In `rename`, `String incoming` is a local parameter that starts as a copy of the passed argument (following the rule from the Methods chapter), while `name` on `Student` is a field. The method body copies that parameter into the field with `name = incoming`. Notice that the parameter is deliberately named `incoming` instead of `name` so we do not need the `this` keyword yet—you will learn `this` two chapters from now in The this Keyword.

An instance method such as `line` or `rename` always runs on a specific object. Calling `meera.line()` reads Meera's fields, while `rahul.line()` reads Rahul's. The method's code itself lives on the class and is not duplicated per object, but the fields it accesses belong to whichever object is before the dot. Because `main` is `static`, it has no object of its own, so calling `line()` directly from `main` without an object will not compile. You must create an object with `new` first and then call the method on it.

| | Field | Local variable |
| --- | --- | --- |
| What it is | A slot on each object | A slot inside one method call |
| Syntax | `String name;` on the class | `String incoming` on the method |
| When to use | Data the card must still hold after the call | A scratch value for this call only |
| Performance or memory | Kept with the object | Dropped when the call returns |
| Common pitfall | Expecting two objects to share one name | Expecting `incoming` to still exist in `main` |

Which one should you pick? Any value the object needs to remember after a method finishes belongs in a field, whereas a temporary value used only while `rename` runs belongs in a local variable. Storing two students requires two separate objects, not two overwrites on one pair of local variables in `main`.

### What this chapter leaves alone

In this chapter, fields are left visible to `main` so the early programs can set them directly. Hiding fields behind methods with `private` is covered later in the Encapsulation chapter. We also do not write a constructor yet, and the `rename` method serves as an early preview of a setter where the object updates its own field when called.

Printing a `null` field does not throw an error on its own: `System.out.println(card.name)` simply prints the word `null`. String concatenation behaves the same way, turning `name + " " + marks` on a blank object into `"null 0"`. Calling a method on that `null` reference, such as `card.name.length()`, would throw an exception, which is why our examples avoid doing that.

## Example

Here we create two `Student` objects and update Meera's marks after Rahul is created. Guess both output lines.

```java SeatCard.java run
public class SeatCard {
    public static void main(String[] args) {
        // two objects keep their own fields
        Student meera = new Student();
        meera.name = "Meera";
        meera.marks = 86;
        Student rahul = new Student();
        rahul.name = "Rahul";
        rahul.marks = 71;
        meera.marks = 90;
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Meera 90
Rahul 71
```

`meera` and `rahul` are separate objects because `new Student()` ran twice, so updating `meera.marks` to `90` leaves `rahul.marks` untouched at `71`. If you had written `Student rahul = meera;`, both variables would point to the same object and both lines would print `Meera 90`.

Next, a newly created `Student` object has no fields assigned yet. Guess all three lines, including what a `null` name turns into during concatenation.

```java BlankCard.java run
public class BlankCard {
    public static void main(String[] args) {
        // a new object starts from the field defaults
        Student card = new Student();
        System.out.println(card.marks);
        System.out.println(card.name);
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
0
null
null 0
```

`marks` defaults to `0` and `name` defaults to `null`. When `line()` concatenates `name + " " + marks`, Java converts the `null` reference into the text `"null"`, producing `"null 0"`. (Calling a method on that `null` field, such as `card.name.length()`, would throw a `NullPointerException`.)

In this third example, an instance method `rename` updates the object's own `name` field. Notice the parameter is named `incoming` so it doesn't shadow `name`.

```java RenameCard.java run
public class RenameCard {
    public static void main(String[] args) {
        // the method runs on the object, so it can write the field
        Student card = new Student();
        card.rename("Aman");
        System.out.println(card.line());
    }
}

class Student {
    String name;
    int marks;

    void rename(String incoming) {
        name = incoming;
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
Aman 0
```

`card.rename("Aman")` sets `card.name` to `"Aman"`, while `marks` stays at its default `0` until assigned. In the next chapter, you will set both fields right when `new` runs using constructors.

### Try it yourself

You write `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` and print `a.name`. What prints?

:::answer
`Rahul` prints. `b = a` copies the reference rather than creating a second object, so both `a` and `b` point to the exact same `Student`. Changing `b.name` overwrites that shared object's field, which `a.name` then reads.
:::

## Common mistakes

- Using one pair of variables in `main` for every student, overwriting the previous student's data.
- Writing `Student b = a;` and thinking it creates a separate copy of the object.
- Expecting `""` in a new object's `String` field before assigning it—unassigned reference fields default to `null`.
- Calling an instance method directly from `main` without an object reference before the dot.
- Naming the parameter `name` and writing `name = name;`, which assigns the parameter to itself instead of the field.
- Thinking the class itself holds Meera's marks—the class only defines the blueprint, while each object holds its own values.

## Summary

- **Blueprint and object:** A class defines fields and methods; `new` creates an object instance that holds actual values.
- **Independent objects:** Each `new` call allocates its own set of fields, so editing one object never affects another.
- **Defaults:** Unassigned numeric fields start at `0`, `boolean` at `false`, and object references at `null`.
- **Field vs local:** Fields live with the object, whereas parameters and local variables exist only for one method call.
- **Calling on an object:** Instance methods like `meera.line()` run on the object before the dot; `static` `main` has no fields of its own.

Next, you will learn **Constructors**, which let you initialize an object's fields right at creation time inside `new`.

## Practice

1. You write `Student a = new Student(); a.marks = 70; Student b = new Student();`. What does `b.marks` print, and what changes if the second line is `Student b = a;`?

:::answer
With a second `new Student()`, `b.marks` prints `0` (the default) because `b` is a brand-new object. With `Student b = a;`, both variables point to the same object, so `b.marks` prints `70`.
:::

2. A blank `Student` has `name == null`. What does `card.line()` print when `line` returns `name + " " + marks`, and what would throw a `NullPointerException`?

:::answer
`card.line()` prints `null 0` because string concatenation turns `null` into `"null"` and joins it with `0`. Calling a method on the `null` field itself—like `card.name.length()`—would throw a `NullPointerException`.
:::

## Interview Q&A

:::qa
What is the difference between a class and an object?
---
A class is the blueprint that declares field names, types, and methods, while an object is a concrete instance created with `new` that stores actual values in memory. Assigning one variable to another (`b = a`) copies the reference, whereas calling `new` again creates a separate object with its own fields.
:::

:::qa
Why do two Student objects not share a name?
---
Each `new Student()` allocates its own separate field slots in memory—the method code is shared on the class, but field values belong to each instance. Two variables share a name only when they point to the exact same object (`Student b = a;`).
:::

:::qa
What is in a field before you assign it?
---
Java initializes unassigned fields to their defaults: `0` for numeric types, `false` for `boolean`, and `null` for reference types like `String`. `null` is not an empty string `""`—printing it displays `null`, and calling a method on it throws `NullPointerException`.
:::

:::qa
What is the difference between a field and a parameter?
---
A field is declared on the class and lives as long as the object exists, whereas a parameter is a local variable that exists only during a single method call. A method like `rename` copies the incoming parameter into the field so the object retains the value after the call returns.
:::

:::qa
Why can't main call line() directly without an object?
---
`line()` is an instance method that reads an object's fields, whereas `main` is `static` and has no object of its own. You must first create an object with `new` and invoke the method on it (`meera.line()`).
:::
