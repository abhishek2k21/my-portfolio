---
title: Constructors
slug: constructors
section: java-core
description: A constructor runs on new and sets the fields. It has no return type, and writing one removes the empty default.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

An object whose fields are filled only after `new` can easily be left half-initialized if one code path sets the name and forgets the marks, making `0` look like a real score. A constructor prevents this by running automatically at the moment the object is born, ensuring a card never exists without its starting values. Interviewers commonly ask why constructors have no return type, when the default constructor disappears, and how constructor overloading works. Where you'll see this in a real job: an order object that must receive its order ID at creation time rather than through a patch later.

## Definition

A constructor is a special block of code that runs automatically when `new` creates an object, sharing the exact same name as the class and having no return type. Its job is to place starting values into the object's fields. The English term is constructor.

For example, `new Student("Meera", 86)` runs the constructor first and then `main` prints the line, so the word `ready` appears first because the constructor finishes printing before `new` returns.

## How it works

### Not a method

Although a constructor looks similar to a method, it is not one—there is no `void`, `int`, or `String` before its name. `Student(String studentName, int studentMarks)` is a constructor, whereas `void Student(...)` is just an ordinary method that happens to share the class name, so `new` will not call it. To fix a broken constructor declaration, simply remove the return type.

The compiler automatically generates a public empty constructor only when you have not written any constructor at all, which is what the previous chapter relied on. The moment you write any constructor of your own, that empty default disappears, so `new Student()` no longer compiles because no zero-argument constructor remains. You must either pass the arguments your constructor expects or explicitly write a second constructor that takes none.

A constructor always finishes running before `new` hands the object reference back to the caller. In our first program, `"ready"` is printed inside the constructor, while `"Meera 86"` is printed after `new` returns, ensuring `main` never holds a half-built object while the constructor is still waiting.

### Overloading, still without this

Constructors can be overloaded in the exact same way as methods. Having both `Student(String)` and `Student(String, int)` gives you two constructors: `new Student("Meera")` matches the first and stores year `1`, while `new Student("Rahul", 3)` matches the second, with the compiler choosing based on the arguments passed. Using a boolean flag inside a single constructor to switch behavior would be the same mistake as putting a flag inside `fee`.

Notice that both constructor bodies in this chapter assign `name` and `year`. That repetition is intentional for now; in the next chapter (The this Keyword), you will learn how `this(...)` lets one constructor call another so assignments live in one place. We also keep parameter names as `studentName` and `studentYear` here so they do not shadow the fields.

| | Constructor | Method |
| --- | --- | --- |
| What it is | The block `new` runs to start the fields | A block you call later by name |
| Syntax | `Student(String studentName, int studentMarks)` with no return type | `String line()` or `void rename(String incoming)` |
| When to use | Values the object must have at birth | Work that happens after the object exists |
| Performance or memory | Once per `new` | Every call |
| Common pitfall | `void` in front turns it into a method the `new` ignores, and your own constructor deletes the empty default | Expecting a method to run just because you wrote `new` |

Which one should you pick? Starting values belong in the constructor so an incomplete object cannot escape into the program, while later updates like `rename` belong in methods. Avoid using a constructor to print reports the caller did not ask for, aside from the single `ready` line in our first example that demonstrates execution order.

While a constructor can call other methods, those methods run before the object is fully constructed. Keeping the constructor body limited to field assignments ensures nothing runs on a half-initialized object, and any fields you leave unassigned keep their normal defaults (`0`, `false`, or `null`).

## Example

One constructor sets both fields and prints before `main` moves on. Guess the order of the two lines.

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

`new` goes into the constructor first. The assignments store the arguments in the fields. The print is the last line of the constructor, so `ready` appears before `new` returns. Then `line` reads those fields. `new Student()` will not compile now, because the empty default is gone. The fix is the two arguments this constructor asks for.

Two constructors, and no `this`. Guess the years.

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

The one-argument constructor writes year `1`. The two-argument constructor keeps the year you passed. Both assign `name`. The repetition is what the next chapter removes with `this(...)`. Today the overload is enough. The argument count picks the constructor, the same way `fee` picked a method.

Try it yourself. You add `Student(String studentName, int studentMarks)` and then write `new Student()`. What happens, and what is the smallest fix that still sets a name?

:::answer
new Student() does not compile. Writing a constructor removed the empty one the compiler used to give you. The smallest fix that still sets a name is new Student("Meera", 0), or a second constructor that takes only the name and assigns a default for marks. The old empty new comes back only when you delete every constructor you wrote.
:::

## Common mistakes

- Putting `void` or `int` in front of a constructor, which makes it a method, and `new` does not run it.
- Expecting `new Student()` to keep working after you write a constructor that takes arguments.
- Setting fields in `main` after `new` and calling that a constructor. A constructor is the block whose name matches the class.
- Copying the assignments into two constructors and letting them drift apart. The next chapter's `this(...)` is the fix, and it is not used yet.
- Naming the parameters `name` and `marks` and writing `name = name`. This chapter uses `studentName` so the left side is the field.
- Heavy work in the middle of a constructor, or calling methods that expect every field to be set already.

## Summary

- **Runs on new.** The constructor sets the starting fields and finishes before the caller receives the object.
- **No return type.** A type in front of the name makes it a method. `new` does not call that method.
- **The default is gone.** The compiler's empty constructor exists only when you write none.
- **Overload.** Two constructors with different parameter lists. The arguments pick which one runs.
- **Names.** In this chapter the parameter names do not match the fields, so the assignment is clear.

Next, `this` will mean the object that is being built, and `this(...)` will call one constructor from the other. That call has to be the first line.

## Practice

1. The class has only `Student(String studentName, int studentMarks)`. What does `new Student("Meera", 86)` print if the constructor prints `ready` and then `main` prints `line()`, and why is `ready` first?

:::answer
The output is ready, then Meera 86. new runs the constructor to the end before it returns the reference, so the print inside the constructor happens first. line reads the fields the constructor stored. new Student() does not compile on this class, because the empty constructor is gone.
:::

2. `Student(String studentName)` sets `year` to `1`, and `Student(String studentName, int studentYear)` stores the year. What do `new Student("Meera")` and `new Student("Rahul", 3)` keep in `year`?

:::answer
Meera's year is 1, from the one-argument constructor. Rahul's year is 3, from the two-argument constructor. The name is assigned in both bodies, the same repetition the next chapter removes with this(...). The compiler picks from the argument count. A boolean flag is not required.
:::

## Interview Q&A

:::qa
How is a constructor different from a method?
---
A constructor has the same name as the class and has no return type, and new runs it to set the starting fields. A method has a return type, including void, and you call it later by name. void Student(...) is a method, so new does not run it. The constructor finishes before new returns the reference, so a print inside it shows up before the caller uses the object.
:::

:::qa
When does the default constructor disappear?
---
The compiler writes a public empty constructor only when you write none. The first constructor you write, even a one-argument one, removes that default. new Student() then does not compile. The fix is to pass the arguments you declared, or to write a zero-argument constructor yourself if an empty start is still honest. While any constructor of yours exists, the compiler's version does not come back.
:::

:::qa
Can constructors be overloaded, and who picks?
---
Yes. Two constructors with different parameter lists are an overload, the same rule as fee(int) and fee(int, int). new Student("Meera") runs the one-argument body and can store year 1. new Student("Rahul", 3) runs the other. The compiler picks from the arguments of new. Differing only by a return type is not possible here, because a constructor has no return type.
:::

:::qa
Why does this chapter not name the parameter name?
---
If the parameter and the field share a name, name = name assigns the parameter to itself and the field stays at the default. This chapter calls the parameter studentName so the left side is clearly the field. The keyword this.name is the fix when the names match, and that is the next chapter. The programs here compile without it and still set the fields.
:::

:::qa
Why not set the fields in main after an empty new?
---
An empty new lets the object out with the defaults: marks 0 and name null. A later line in main can forget the marks, and 0 looks like a real score. The constructor runs every time new runs, so the starting values are not optional. Later changes, such as a rename, are methods. The values at birth are the constructor.
:::
