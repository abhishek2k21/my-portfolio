---
title: Constructors
slug: constructors
section: java-core
description: A constructor runs automatically on new to initialize fields—it has the class name, no return type, and removes the empty default once written.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

Imagine creating a `Student` object with `new Student()` and telling yourself you will set `meera.name = "Meera"` and `meera.marks = 86` on the next two lines. What happens when someone forgets line 2, or passes the half-built object to a method? `marks` silently stays `0`—which looks like a real zero score—and `name` stays `null` until it crashes with a `NullPointerException` somewhere far away.

You need a way to guarantee that an object cannot even be born without its required starting values. That is exactly why constructors exist.

## Definition

A **constructor** is a special initialization block inside a class that Java runs automatically the moment `new` allocates an object in memory.

Think of it as the setup gatekeeper for `new`: it must have the **exact same name as the class**, it has **no return type** (not even `void`), and it finishes running before `new` hands the object's reference back to your variable.

## How it works

### What happens in memory on `new` and why `void` breaks it

When you write `Student meera = new Student("Meera", 86);`, a strict initialization order runs:

1. If `Student` has not been initialized yet, the JVM runs its `static` field initializers and `static` blocks once (at class initialization).
2. On each `new`, Java allocates heap space for the `Student` object with default zero/`null` values (`null` for `name`, `0` for `marks`), runs `super(...)` (the parent constructor), runs any instance field initializers and instance initializer blocks in order, and then runs the matching `Student(...)` constructor body.
3. Once the constructor finishes, `new` returns the heap address into `meera`.

Now here is a classic trap: if you accidentally put `void` in front of it—`void Student(String studentName, int studentMarks)`—Java does not throw an error. Instead, it treats it as an ordinary method that just happens to share the class name, and `new` completely ignores it.

### When the compiler's free constructor disappears

If you write a class with zero constructors, the Java compiler quietly generates a zero-argument default constructor for you behind the scenes so `new Student()` still works. This default constructor gets the same access modifier as the class: a `public class` gets a `public` one, while a package-private class gets a package-private one.

The moment you write **even one** constructor of your own, that free default vanishes. From that point on, `new Student()` fails to compile unless you explicitly write a zero-argument `Student()` constructor yourself.

| | Constructor | Regular Method |
| --- | --- | --- |
| Purpose | Initialize fields when `new` runs | Perform an action after the object exists |
| Return type | None (not even `void`) | Required (`void`, `int`, `String`, etc.) |
| Name | Must match the class name | Any valid method name |
| When it runs | Automatically on `new` | Only when you call it explicitly |

### Overloading constructors for flexible creation

Sometimes you want to create a `Student` with just a name (defaulting `year` to `1`), and other times you want to pass both `name` and `year`. Just like methods, you can write multiple constructors in the same class as long as their parameter lists differ. The compiler looks at the arguments inside `new Student(...)` and picks the matching constructor at compile time. (In the next chapter, you will see how one constructor can call another using `this(...)` so you do not have to repeat assignments.)

## Example

First, run a constructor that initializes both fields and prints `"ready"` before `new` returns.

```java NewStudent.java run
public class NewStudent {
    public static void main(String[] args) {
        // the constructor finishes before main uses the object
        Student meera = new Student("Meera", 86);
        System.out.println(meera.line());
    }
}

class Student {
    String name;
    int marks;

    Student(String studentName, int studentMarks) {
        name = studentName;
        marks = studentMarks;
        System.out.println("ready");
    }

    String line() {
        return name + " " + marks;
    }
}
```

**Expected output**

```output
ready
Meera 86
```

Notice `"ready"` prints before `"Meera 86"` because the constructor finishes its entire body before `new` hands the object back to `main`.

Next, overload constructors so 1 argument defaults `year` to `1` while 2 arguments set `year` explicitly.

```java TwoGates.java run
public class TwoGates {
    public static void main(String[] args) {
        // one name sets year 1; two arguments set the year you pass
        Student meera = new Student("Meera");
        Student rahul = new Student("Rahul", 3);
        System.out.println(meera.line());
        System.out.println(rahul.line());
    }
}

class Student {
    String name;
    int year;

    Student(String studentName) {
        name = studentName;
        year = 1;
    }

    Student(String studentName, int studentYear) {
        name = studentName;
        year = studentYear;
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

Passing `"Meera"` routes to `Student(String)`, whereas passing `"Rahul", 3` routes to `Student(String, int)`—resolved at compile time.

Next, see a **copy constructor**—a clean way to copy an object's fields into a brand-new instance so changing a primitive or reassigning a field on the copy does not affect the original.

```java CopyStudent.java run
public class CopyStudent {
    public static void main(String[] args) {
        // copy constructor creates an independent object with the same initial state
        Member original = new Member("Meera", 2);
        Member copy = new Member(original);
        copy.year = 3;
        System.out.println(original.name + " " + original.year);
        System.out.println(copy.name + " " + copy.year);
    }
}

class Member {
    String name;
    int year;

    Member(String studentName, int studentYear) {
        name = studentName;
        year = studentYear;
    }

    Member(Member other) {
        name = other.name;
        year = other.year;
    }
}
```

**Expected output**

```output
Meera 2
Meera 3
```

Caution: a copy constructor like this is a **shallow copy**. Here `name` is an immutable `String` and `year` is a primitive, so the copy is safe. But if `Member` had a mutable field such as an `int[]` array or a `List`, `copy.list = other.list` copies only the reference, so both objects would share the same array or list. To make them truly independent, deep-copy those fields, for example `scores = other.scores.clone();` or `tags = new ArrayList<>(other.tags);`.

### Try it yourself

You add `Student(String studentName, int studentMarks)` and then write `new Student()`. What happens, and how do you fix it?

:::answer
`new Student()` fails to compile because adding your own constructor removed the compiler's automatic zero-arg constructor. Either pass the required arguments (`new Student("Meera", 0)`) or explicitly add a `Student()` constructor.
:::

## Common mistakes

- Putting `void` in front of a constructor—Java treats it as a regular method, so `new` skips it and your fields stay at `0` or `null`.
- Calling `new Student()` after adding a parameterized constructor and wondering why it stopped compiling; once you define any constructor, the compiler stops generating the empty default.
- Writing `name = name;` when the parameter has the same name as the field, which assigns the parameter to itself and leaves the object's field untouched. Use distinct parameter names like `studentName` until you learn `this`.
- Calling overridable methods or doing heavy I/O inside a constructor while the object is still half-built.
- Assuming a copy constructor deep-copies everything; assigning a mutable field like an array or `List` copies only the reference, so both objects share it unless you deep-copy.

## Summary

- A constructor runs automatically on `new` and finishes initializing the object before returning its reference.
- It must match the class name exactly and have no return type—not even `void`.
- The compiler's free zero-argument constructor disappears as soon as you write any constructor of your own.
- You can overload constructors with different parameter lists, and the compiler picks the right one from your `new` arguments.
- Keep parameter names distinct from field names (until you learn `this`) so you do not accidentally shadow your own fields.

## Practice

1. A class defines `Student(String studentName)` (`year = 1`) and `Student(String studentName, int studentYear)`. What does `new Student("Meera")` set `year` to?

:::answer
It sets `year` to `1` by matching the one-argument constructor `Student(String)` at compile time.
:::

## Interview Q&A

:::qa
How is a constructor different from a method?
---
A constructor has the exact class name, has no return type (not even `void`), and runs automatically on `new` to initialize fields. A method has a return type and is called explicitly later.
:::

:::qa
When does the default constructor disappear?
---
The compiler generates a zero-arg default constructor, with the same access modifier as the class, only when you write no constructors at all. Defining any constructor removes it, so `new ClassName()` fails unless you write a zero-arg constructor yourself.
:::

:::qa
Can constructors be overloaded?
---
Yes. A class can define multiple constructors with different parameter lists, and the compiler selects the matching one based on the arguments passed to `new`.
:::

:::qa
Why shouldn't you write name = name in a constructor without this?
---
If the parameter and field share the same name `name`, `name = name;` assigns the parameter to itself and leaves the object's field at `null`. Use `this.name = name;` or a distinct parameter name like `studentName`.
:::

### Say this in the interview:

- "A constructor has the exact class name and no return type—writing `void` turns it into an ordinary method instead of a constructor."
- "Java supplies a default no-arg constructor, with the same access modifier as the class, only when you declare zero constructors of your own."
- "Overloaded constructors let callers create valid objects with full arguments or sensible defaults."
