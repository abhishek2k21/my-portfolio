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

Two objects. Meera's marks change after Rahul exists. Guess both lines.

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

`meera` and `rahul` are two objects because there are two `new` calls. `line` reads the fields of the object before the dot. Setting `meera.marks` to `90` does not touch `rahul`. If both variables came from one `new`, both lines would say Meera. The fix for a shared object is a second `new`.

One object that nobody filled. Guess the three lines, including the word a blank name becomes.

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

`marks` is an `int`, so the default is `0`, not an error. `name` is a reference, so the default is `null`. The third line is concatenation. Java turns a `null` reference into the letters n-u-l-l and joins a space and `0`. The object exists. The name field is empty. Calling `length` on that `null` is the crash this program does not make.

The object changes its own field through a method. The parameter is not named `name`.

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

`rename` runs on `card`, so `name = incoming` writes that object's field. `incoming` is a copy of `"Aman"` and is dropped when the call returns. `marks` was never set, so it stays `0`. The fix for the empty marks slot is an assignment, `card.marks = 86`, or a method that sets it. The next chapter sets both at `new`.

Try it yourself. You write `Student a = new Student(); a.name = "Meera"; Student b = a; b.name = "Rahul";` and print `a.name`. What is the line?

:::answer
The line is Rahul. b = a copies the reference, so both variables point at one object. b.name = "Rahul" writes that one field, and a.name reads it. A second new Student() would keep Meera. Two variables are not two objects.
:::

## Common mistakes

- One pair of variables in `main` for every student, so the second name replaces the first.
- Writing `Student b = a` and believing a second object was made.
- Expecting `""` in a new object's `String` field. Until you assign it, the field is `null`.
- Calling an instance method from `main` with no object before the dot.
- Naming the parameter `name` and writing `name = name`, which does not set the field. This chapter uses `incoming` on purpose.
- Treating the class as if Meera's marks lived in it. The object holds them. The class describes the slots.

## Summary

- **Blueprint and object.** The class describes fields and methods. `new` makes one object that holds the values.
- **Two objects.** Two `new` calls mean two sets of fields. Writing one does not write the other.
- **Defaults.** A number field starts at `0`. A reference field starts at `null`.
- **Field and local.** A field lives with the object. A parameter lives for the call, and you copy it into the field when the object should keep it.
- **Call on the object.** `meera.line()` reads Meera's fields. `main` has no fields of its own.

The next chapter is Constructors. There you will fill the object at `new`, instead of assigning the fields afterwards.

## Practice

1. `Student a = new Student(); a.marks = 70; Student b = new Student();` What does `b.marks` print, and what prints if the second line is `Student b = a`?

:::answer
With the second new, b.marks prints 0, the default, because b is a different object and nobody assigned its marks. If the line is Student b = a, both names point at one object, so b.marks prints 70. The assignment copies the reference. It does not copy the fields into a new object.
:::

2. A blank `Student` has `name == null`. What does `card.line()` print when `line` returns `name + " " + marks`, and which call throws?

:::answer
It prints null 0. Concatenation turns the null reference into the word null and joins the default marks, which is 0. The object itself is not null. card.name.length() throws, because a method call on a null reference throws. The programs print the field and do not call a method on it.
:::

## Interview Q&A

:::qa
What is the difference between a class and an object?
---
A class is the blueprint: the field names, their types, and the methods. An object is one real thing made with new, and it holds the values. The class does not store Meera's marks. Meera's object does. A second new makes a second set of fields. Assigning one variable to another copies the reference and does not make that second set.
:::

:::qa
Why do two Student objects not share a name?
---
Each new makes its own fields. meera.name and rahul.name are different slots whose declaration on the class is the same. Setting meera.marks to 90 leaves rahul.marks at 71. They share a name only when both variables point at one object, which is what Student b = a does. The method code is shared. The field values are not.
:::

:::qa
What is in a field before you assign it?
---
A number field is 0, a boolean is false, and a reference is null. new Student() is enough for these defaults because this chapter uses the empty constructor the compiler writes. null is not an empty string. Printing it shows the word null, and a method call on it throws. That call is not run here.
:::

:::qa
What is the difference between a field and a parameter?
---
A field is declared on the class and lives with the object. A parameter is a local copy that lives during the call. rename copies incoming into the field so the object still has the name after the call returns. This chapter names the parameter incoming so the assignment is clearly the field. The keyword this, when the names match, is the topic of the this-keyword chapter.
:::

:::qa
Why can main not call line with no object?
---
line is an instance method. It reads fields, and main is static, so main has no fields. The call needs an object before the dot: meera.line(). A call with no object does not compile. The fix is new, then the call. static on main is still the word from the Methods chapter. Static fields come in the Static Members chapter, and this chapter adds no static field.
:::
