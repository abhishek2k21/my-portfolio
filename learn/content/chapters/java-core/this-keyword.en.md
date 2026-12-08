---
title: The this Keyword
slug: this-keyword
section: java-core
description: this is the object the method or constructor is running on. this() must be the first line of a constructor.
tags: [this, constructor, shadowing]
template: concept
---

## Why it matters

A constructor written as `name = name` looks finished and leaves the field `null`. The parameter hid the field, the assignment copied the parameter onto itself, and the card still has no name. `this.name` is the field on the object `new` is building. Interviewers want that shadow, and the rule that `this(...)` is the first line. Where you'll see this in a real job: a constructor parameter that uses the same word as the column, which is the usual name, not `studentName`.

## Definition

`this` is the object the current method or constructor is running on. `this.name` is that object's field. `this(...)` is a call to another constructor of the same class.

Think of the desk clerk pointing at the card in their hand. "This card's name" is the field. The word the student just spoke is the parameter. Without the point, both words are "name" and the clerk writes on the spoken word, not on the card.

Tiny example: `this.name = name;` stores the parameter into the field. The next line can print `Meera`.

## How it works

### The field and the parameter

When a parameter or a local uses the same name as a field, the bare name means the parameter. `name = name` reads the parameter and writes the parameter. The field stays at its default, `null` or `0`. The classes chapter avoided this by calling the parameter `incoming`. The constructors chapter used `studentName`. Real code usually keeps one word. `this.name` means the field, because `this` is the object. The right side `name`, with no `this`, is still the parameter. That is the whole fix.

Inside an instance method, a bare field name also means `this.field` when nothing hides it. `line` can say `this.name` or `name` and both read the field. The keyword matters when a parameter steals the name. It is not required on every read.

`this` is not the class. It is one object. `meera.print()` runs with `this` equal to `meera`. A second object would run the same method with a different `this`. You cannot use `this` in a `static` method, because a `static` method has no object. `label` in the third program is `static` and receives the card as an argument. The instance method `print` passes `this` into that argument. You will learn `static` in the next chapter. The point here is that `this` is a reference you can pass.

### this() is the first line

`this(name, 1)` calls another constructor of the same class. It must be the first statement. A print, or any other statement, before `this(...)` does not compile. The reason is order: the other constructor should set the fields before this constructor does anything else. The one-argument constructor's only job is to choose the default year and hand off. The two-argument constructor assigns `this.name` and `this.year`. The duplicated assignments from the constructors chapter now live in one body.

You do not write `this()` and `super()` together. `super` belongs to inheritance, a later chapter. This chapter only calls `this(...)`. A constructor calls `this(...)` once, on the first line, or not at all. It does not call it after a field assignment. The fix for a compiler error on that line is to move the call up, not to assign first and chain later.

| | this.name | the parameter name |
| --- | --- | --- |
| What it is | The field on the object `this` points at | The local copy passed into this call |
| Syntax | `this.name = name;` | `name` on the right, or as the argument |
| When to use | The parameter hides the field | Reading the value the caller passed |
| Performance or memory | One field write | No extra object |
| Common pitfall | Forgetting `this` and assigning the parameter to itself | Believing the bare name still means the field |

Which one should you pick? When the names match, the left side is `this.name` and the right side is the parameter. When the names differ, `this` is optional. Use `this(...)` when a second constructor would only pick a default and forward. Do not copy the assignments into both bodies again.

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

`this.name = name` writes the field and reads the parameter. Without `this` on the left, the field would stay `null` and `line` would print `null 0`. That broken assignment is not run. `line` uses `this` too, which is optional there because nothing hides the fields, and it documents which object the read uses.

One constructor forwards to the other. Guess the years.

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

`new Student("Meera")` enters the one-argument constructor, whose first and only statement is `this(name, 1)`. That runs the two-argument constructor, which stores the name and year `1`. `new Student("Rahul", 3)` enters the two-argument constructor directly. The assignments exist once. A `System.out.println` before `this(name, 1)` would not compile. The fix is to keep `this(...)` on line one.

`print` hands the current object to a method. Guess the line.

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

`meera.print()` sets `this` to `meera`. `label(this)` passes that reference. `label` is `static`, so it has no `this` of its own and must receive the card. It reads `card.name`, which is Meera's field. Passing `this` is how an instance method talks about the whole object, not only one field.

Try it yourself. The constructor is `Student(String name) { name = name; }` and you `new Student("Meera")` then print the field. What is the name, and what is the one-token fix?

:::answer
The field stays null. The bare name on both sides is the parameter, so the assignment does nothing to the field. The one-token fix is this.name = name. The right side stays the parameter. The card then holds Meera.
:::

## Common mistakes

- Writing `name = name` and believing the field changed.
- Putting any statement before `this(...)`. It must be the first line.
- Using `this` in a `static` method. There is no object, so it does not compile.
- Calling `this(...)` and also assigning the same fields in the constructor that forwards. The forward is the whole body.
- Thinking `this` means the class, so every object shares one name. `this` is the one object the method was called on.
- Chaining to `super` in this chapter. Parent constructors are the inheritance chapter.

## Summary

- **The object.** `this` is the object the method or constructor is running on.
- **The field.** `this.name = name` stores the parameter in the field when the names match.
- **A bare name.** With a parameter of the same name, the bare word is the parameter, not the field.
- **First line.** `this(...)` calls another constructor and must be the first statement.
- **A reference.** You can pass `this` to a method. A `static` method receives it as an argument because it has no `this`.

Next, `static` means one slot on the class, shared by every object, which is the opposite of `this`.

## Practice

1. `Student(String name, int marks)` does `this.name = name` and `this.marks = marks`. What does `line()` print for `new Student("Meera", 86)`?

:::answer
It prints Meera 86. this.name is the field and name is the parameter, so the field receives Meera. The same split sets marks to 86. line can read this.name or the bare name, because no parameter hides it there. name = name, with no this, would have left the field null.
:::

2. `Student(String name)` has `this(name, 1)` as its first line, and the other constructor stores both fields. What is Meera's year from `new Student("Meera")`, and what goes wrong if a print is written above `this(name, 1)`?

:::answer
Meera's year is 1, because the one-argument constructor forwards to the two-argument constructor with 1. The assignments run once, in the second constructor. A print above this(name, 1) does not compile. this(...) has to be the first statement so the other constructor sets the fields before any other work. Move the print, or delete it.
:::

## Interview Q&A

:::qa
What does this point at?
---
this is the object the current constructor or instance method is running on. meera.print() runs with this equal to the Meera object. A second object gets a different this in the same method body. this is not the class, and it is not shared storage. A static method has no this, which is why label takes a Student argument and print passes this in.
:::

:::qa
Why does name = name leave the field null?
---
The parameter hides the field, so both sides of the assignment are the parameter. The field stays at its default, null for a String. this.name = name writes the field and reads the parameter. The constructors chapter avoided the clash with the name studentName. this is the fix when you keep one word on purpose.
:::

:::qa
Why must this() be the first line?
---
this(...) runs another constructor of the same class, and that constructor is supposed to set the fields before the rest of this constructor does anything. A statement above it does not compile. The one-argument constructor in ChainStart is only this(name, 1). The two-argument constructor does the assignments. You do not assign first and chain second.
:::

:::qa
When is this optional?
---
When no parameter or local hides the field, the bare name already means the field, which is this.field. line can print name or this.name and the output matches. this is required on the left of the assignment when the parameter uses the same word. It is also how you pass the whole object to another method.
:::

:::qa
How does this(...) remove the duplicated assignments?
---
The constructors chapter wrote name = studentName in two bodies. Here the one-argument constructor calls this(name, 1) and does not assign. The two-argument constructor assigns this.name and this.year once. Both new Student("Meera") and new Student("Rahul", 3) end in that one body. The year 1 is the default the forwarding constructor chooses.
:::
