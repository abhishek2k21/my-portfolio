---
title: The this Keyword
slug: this-keyword
section: java-core
description: this means the object the method or constructor is running on. this() must be the first line of a constructor.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

A constructor written with `name = name` looks complete at first glance, yet it leaves the field `null` because the parameter hides (or shadows) the field. The assignment ends up copying the parameter onto itself, leaving the object with no name at all. Writing `this.name` explicitly targets the field on the object that `new` is building. Interviewers frequently ask about shadowing and the rule that `this(...)` must be the first statement in a constructor. Where you'll see this in a real job: constructor parameters that match the exact database or model field names, rather than artificial names like `studentName`.

## Definition

`this` refers to the current object—the specific instance on which a method or constructor is currently executing. `this.name` accesses that object's field, while `this(...)` calls another constructor in the same class. The English term is `this`.

For example, `this.name = name;` stores the incoming parameter into the object's field so the next line can print `Meera`.

## How it works

### The field and the parameter

Whenever a parameter or local variable shares the same name as a field, writing the bare name refers to the parameter. As a result, `name = name` reads from the parameter and writes right back to the parameter, leaving the field at its default (`null` or `0`). The Classes chapter avoided this by naming the parameter `incoming`, and Constructors used `studentName`, but real-world Java code usually keeps the same name for both. Writing `this.name` tells Java you mean the field on the current object, while the bare `name` on the right side still refers to the parameter.

Inside an instance method, a bare field name automatically means `this.field` as long as no parameter or local variable hides it. In `line()`, `this.name` and `name` both read the field, so `this` is only needed when a parameter shadows the name, not on every read.

Remember that `this` is a reference to one specific object, not to the class itself. Calling `meera.print()` runs with `this` pointing to `meera`, whereas a second object runs the same method with a different `this`. You cannot use `this` inside a `static` method because a `static` method has no object. In our third program, `label` is `static` and receives the card as an argument, while the instance method `print` passes `this` into it. You will learn more about `static` in the next chapter (Static Members); the key takeaway here is that `this` is an object reference you can pass around.

### this() is the first line

Calling `this(name, 1)` invokes another constructor in the same class, and it must be the very first statement in the constructor. Putting a print statement or anything else before `this(...)` will not compile, because Java requires the delegated constructor to initialize the fields before the current constructor does any other work. Here, the one-argument constructor's only job is to pick the default year (`1`) and forward to the two-argument constructor, which assigns `this.name` and `this.year` in one place instead of duplicating assignments.

You also cannot write `this()` and `super()` together in the same constructor—`super` belongs to the Inheritance chapter, and this chapter uses only `this(...)`. A constructor can call `this(...)` at most once on its first line, never after a field assignment. If the compiler rejects your `this(...)` call, move it to line one rather than assigning fields first and chaining later.

| | this.name | the parameter name |
| --- | --- | --- |
| What it is | The field on the object `this` points at | The local copy passed into this call |
| Syntax | `this.name = name;` | `name` on the right, or as the argument |
| When to use | The parameter hides the field | Reading the value the caller passed |
| Performance or memory | One field write | No extra object |
| Common pitfall | Forgetting `this` and assigning the parameter to itself | Believing the bare name still means the field |

Which one should you pick? When a parameter and field share a name, put `this.name` on the left side and the bare parameter on the right; when the names differ, `this` is optional. Use `this(...)` whenever a second constructor only needs to supply a default and forward to a fuller constructor, rather than duplicating field assignments across both bodies.

## Example

The parameter and the field share a name. The fix is `this`. Guess the line.

```java ShadowFix.java run
public class ShadowFix {
    public static void main(String[] args) {
        // this.name is the field; name is the parameter
        Student meera = new Student("Meera", 86);
        System.out.println(meera.line());
    }
}

class Student {
    String name;
    int marks;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    String line() {
        return this.name + " " + this.marks;
    }
}
```

**Expected output**

```output
Meera 86
```

`this.name = name` writes the field and reads the parameter. Without `this` on the left, the field stays `null` and `line` prints `null 0`. That broken assignment is not run. `line` also uses `this`, which is optional there because nothing hides the fields, and it shows which object the read belongs to.

One constructor hands off to the other. Guess the years.

```java ChainStart.java run
public class ChainStart {
    public static void main(String[] args) {
        // the one-argument constructor calls the other one first
        Student meera = new Student("Meera");
        Student rahul = new Student("Rahul", 3);
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int year;

    Student(String name) {
        this(name, 1);
    }

    Student(String name, int year) {
        this.name = name;
        this.year = year;
    }

    String line() {
        return name + " " + year;
    }
}
```

**Expected output**

```output
Meera 1
Rahul 3
```

`new Student("Meera")` enters the one-argument constructor. Its first and only statement is `this(name, 1)`. That runs the two-argument constructor, which stores the name and year `1`. `new Student("Rahul", 3)` goes straight into the two-argument constructor. The assignments live in one place. A `System.out.println` before `this(name, 1)` does not compile. The fix is to keep `this(...)` on line one.

`print` passes the current object to a method. Guess the line.

```java HandCard.java run
public class HandCard {
    public static void main(String[] args) {
        // this is the object print is running on
        Student meera = new Student("Meera");
        meera.print();
    }
}

class Student {
    String name;

    Student(String name) {
        this.name = name;
    }

    void print() {
        System.out.println(label(this));
    }

    static String label(Student card) {
        return card.name;
    }
}
```

**Expected output**

```output
Meera
```

`meera.print()` makes `this` equal to `meera`. `label(this)` passes that reference. `label` is `static`, so it has no `this` of its own and must receive the card. It reads `card.name`, which is Meera's field. Passing `this` is how an instance method talks about the whole object, not only one field.

Try it yourself. The constructor is `Student(String name) { name = name; }` and you print the field after `new Student("Meera")`. What is the name, and what is the one-token fix?

:::answer
The field stays null. The bare name on both sides is the parameter, so the assignment does nothing to the field. The one-token fix is this.name = name. The right side stays the parameter. The object then holds Meera.
:::

## Common mistakes

- Writing `name = name` and believing the field changed.
- Any statement before `this(...)`. It has to be the first line.
- `this` inside a `static` method. There is no object there, so it does not compile.
- Calling `this(...)` and then assigning the same fields again in the constructor that forwards. The forward is the whole body.
- Believing `this` is the class, so every object shares one name. `this` is the one object the method was called on.
- Chaining `super` in this chapter. Parent constructors belong to the Inheritance chapter.

## Summary

- **The object.** `this` is the object the method or constructor is running on.
- **The field.** `this.name = name` stores the parameter in the field when the names match.
- **The bare name.** When a parameter has the same name, the bare word is the parameter, not the field.
- **The first line.** `this(...)` calls another constructor and must be the first statement.
- **A reference.** You can pass `this` to a method. A `static` method receives it as an argument because it has no `this`.

The next chapter is `static`. `static` means one slot on the class, shared by every object, which is the opposite of `this`.

## Practice

1. `Student(String name, int marks)` does `this.name = name` and `this.marks = marks`. What does `line()` print for `new Student("Meera", 86)`?

:::answer
It prints Meera 86. this.name is the field and name is the parameter, so the field receives Meera. The same split gives marks the value 86. line can read this.name or the bare name, because no parameter hides it there. name = name, without this, leaves the field null.
:::

2. The first line of `Student(String name)` is `this(name, 1)`, and the other constructor stores both fields. What is Meera's year from `new Student("Meera")`, and what breaks if a print is written above `this(name, 1)`?

:::answer
Meera's year is 1, because the one-argument constructor forwards to the two-argument constructor with 1. The assignments run once, in the second constructor. A print above this(name, 1) does not compile. this(...) must be the first statement so the other constructor sets the fields before any other work. Move the print below, or delete it.
:::

## Interview Q&A

:::qa
What does this point at?
---
this is the object the constructor or instance method is running on right now. meera.print() runs with this equal to Meera's object. A second object gets a different this inside the same method body. this is not the class, and it is not shared storage. A static method has no this, so label takes a Student argument and print passes this.
:::

:::qa
Why does name = name leave the field null?
---
The parameter hides the field, so both sides of the assignment are the parameter. The field stays at its default, which is null for a String. this.name = name writes the field and reads the parameter. The constructors chapter avoided this clash by naming the parameter studentName. this is the fix when you deliberately keep one word.
:::

:::qa
Why must this() be the first line?
---
this(...) runs another constructor of the same class, and that constructor should set the fields before this constructor does anything else. A statement above it does not compile. ChainStart's one-argument constructor is only this(name, 1). The two-argument constructor does the assignments. You do not assign first and chain later.
:::

:::qa
When is this optional?
---
When no parameter or local hides the field, the bare name already means the field, which is this.field. line can print name or this.name and the output matches. this is required on the left of an assignment when the parameter uses the same word. The same keyword is how you pass the whole object to another method.
:::

:::qa
How does this(...) remove the duplicated assignments?
---
The constructors chapter wrote name = studentName in two bodies. Here the one-argument constructor calls this(name, 1) and does not assign. The two-argument constructor assigns this.name and this.year once. new Student("Meera") and new Student("Rahul", 3) both finish in that one body. Year 1 is the default the forwarding constructor chooses.
:::
