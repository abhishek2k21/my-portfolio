---
title: Constructors
slug: constructors
section: java-core
description: A constructor runs on new and sets the fields. It has no return type, and writing one removes the empty default.
tags: [constructor, new, overloading]
template: concept
---

## Why it matters

A card filled after `new` can leave the window half done. One path sets the name and forgets the marks, and the gate reads `0` as a real score. A constructor is the one place that runs as the object is born, so a card does not exist without its starting values. Interviewers want no return type, the death of the default constructor, and why two constructors are an overload. Where you'll see this in a real job: an order that must have an id at the moment it is created, not a later patch.

## Definition

A constructor is a block that runs when `new` makes an object. Its name matches the class, and it has no return type. Its job is to put starting values into the fields.

Think of the library desk that will not hand you a blank card. You say the name, and the card you receive already has it. You do not walk away and write the name in the corridor.

Tiny example: `new Student("Meera", 86)` runs the constructor, then `main` prints the line. The word `ready` appears first because the constructor prints before `new` returns.

## How it works

### Not a method

A constructor looks like a method and is not one. There is no `void`, no `int`, no `String` in front of the name. `Student(String studentName, int studentMarks)` is a constructor. `void Student(...)` is an ordinary method that happens to share the class name, and `new` will not call it. That mistake does not compile into a working `new`, and this chapter does not run it. The fix is to delete the return type.

The compiler writes a public empty constructor only when you write none. The classes chapter relied on that. The moment you write any constructor, that empty one is gone. `new Student()` no longer compiles, because there is no zero-argument constructor left. The fix is to pass the arguments your constructor asks for, or to write a second constructor that needs none. You do not get both unless you write both.

The constructor finishes before `new` hands the reference back. In the first program the print `ready` happens inside the constructor, and `Meera 86` happens after `new` returns. Field assignments in the constructor are the values `line` sees. There is no window where `main` holds the object and the constructor is still waiting.

### Overloading, still without this

Constructors overload the same way methods do. `Student(String)` and `Student(String, int)` are two constructors. `new Student("Meera")` matches the first and stores year `1`. `new Student("Rahul", 3)` matches the second. The compiler picks from the arguments. A boolean flag inside one constructor is the same smell as a flag inside `fee`.

The two bodies in this chapter both assign `name` and `year`. That repetition is deliberate. The next chapter's `this(...)` calls one constructor from the other so the assignments live in one place. You will learn `this` there. This chapter does not write `this`, and the parameter names stay `studentName` and `studentYear` so they do not hide the fields.

| | Constructor | Method |
| --- | --- | --- |
| What it is | The block `new` runs to start the fields | A block you call later by name |
| Syntax | `Student(String studentName, int studentMarks)` with no return type | `String line()` or `void rename(String incoming)` |
| When to use | Values the object must have at birth | Work that happens after the object exists |
| Performance or memory | Once per `new` | Every call |
| Common pitfall | `void` in front turns it into a method the `new` ignores, and your own constructor deletes the empty default | Expecting a method to run just because you wrote `new` |

Which one should you pick? Starting values belong in the constructor so a half-built card cannot escape. Later edits, such as a rename, stay methods. Do not use the constructor as a place to print a report the caller did not ask for, except the one `ready` line in the first program that shows the order.

A constructor can call methods, but those methods run while the object is still being built. This chapter keeps the body to assignments and one print, so nothing runs on a half-set card. Fields you do not assign still have the defaults from the classes chapter: `0`, `false`, or `null`.

## Example

One constructor sets both fields and prints before `main` continues. Guess the order of the two lines.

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

`new` enters the constructor first. The assignments store the arguments in the fields. The print is the last line of the constructor, so `ready` appears before `new` returns. Then `line` reads those fields. `new Student()` would not compile now, because the empty default is gone. The fix is the two arguments this constructor requires.

Two constructors, no `this`. Guess the years.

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

The one-argument constructor hard-codes year `1`. The two-argument constructor stores the year you passed. Both assign `name`. The duplication is the thing the next chapter removes with `this(...)`. Today the overload is enough: the argument count picks the constructor, the same way `fee` picked a method.

Try it yourself. You add `Student(String studentName, int studentMarks)` and then write `new Student()`. What happens, and what is the smallest fix that still sets a name?

:::answer
new Student() does not compile. Writing a constructor removed the empty one the compiler used to provide. The smallest fix that still sets a name is to call new Student("Meera", 0), or to add a second constructor that takes only the name and assigns a default for marks. You do not get the old empty new back unless you delete every constructor you wrote.
:::

## Common mistakes

- Putting `void` or `int` in front of the constructor, which makes a method `new` does not run.
- Assuming `new Student()` still works after you wrote a constructor that needs arguments.
- Setting fields in `main` after `new` and calling that a constructor. The constructor is the block whose name matches the class.
- Copying the assignments into two constructors and then letting them drift. The next chapter's `this(...)` is the fix, and it is not used yet.
- Naming the parameters `name` and `marks` and writing `name = name`. This chapter uses `studentName` so the field is the left side.
- Doing heavy work, or calling methods that expect every field to be set, in the middle of the constructor.

## Summary

- **Runs on new.** The constructor sets starting fields and finishes before the caller receives the object.
- **No return type.** A type in front of the name makes a method. `new` does not call that method.
- **Default is gone.** The compiler's empty constructor exists only when you write none.
- **Overload.** Two constructors with different parameter lists. The arguments pick which one runs.
- **Names.** Parameter names in this chapter do not match the fields, so the assignment is obvious.

Next, `this` will mean the object under construction, and `this(...)` will call one constructor from another. That call has to be the first line.

## Practice

1. The class has only `Student(String studentName, int studentMarks)`. What does `new Student("Meera", 86)` print if the constructor prints `ready` and then `main` prints `line()`, and why is `ready` first?

:::answer
The output is ready, then Meera 86. new runs the constructor to the end before it returns the reference, so the print inside the constructor happens first. line reads the fields the constructor stored. new Student() does not compile against this class, because the empty constructor is no longer there.
:::

2. `Student(String studentName)` sets `year` to `1`, and `Student(String studentName, int studentYear)` stores the year. What do `new Student("Meera")` and `new Student("Rahul", 3)` put in `year`?

:::answer
Meera's year is 1, from the one-argument constructor. Rahul's year is 3, from the two-argument constructor. The name is assigned in both bodies, which is the duplication this(...) will remove in the next chapter. The compiler chooses from the argument count. A boolean flag is not required.
:::

## Interview Q&A

:::qa
How is a constructor different from a method?
---
A constructor has the class name and no return type, and new runs it to set the starting fields. A method has a return type, including void, and you call it later by name. void Student(...) is a method, so new does not run it. The constructor finishes before new returns the reference, which is why a print inside it appears before the caller uses the object.
:::

:::qa
When does the default constructor disappear?
---
The compiler writes a public empty constructor only if you write none. The first constructor you write, even a one-argument one, removes that default. new Student() then fails to compile. The fix is to pass the arguments you declared, or to write the zero-argument constructor yourself if a blank start is still honest. You do not get the compiler's version back while any constructor of yours exists.
:::

:::qa
Can you overload constructors, and what picks one?
---
Yes. Two constructors with different parameter lists are an overload, the same rule as fee(int) and fee(int, int). new Student("Meera") runs the one-argument body and can store year 1. new Student("Rahul", 3) runs the other. The compiler picks from the arguments at the new. Differing only by a return type is impossible here, because a constructor has no return type.
:::

:::qa
Why does this chapter avoid the parameter name name?
---
If the parameter and the field share a name, name = name assigns the parameter to itself and the field stays at its default. This chapter calls the parameter studentName so the left side is clearly the field. The keyword this.name is the fix when the names match, and that is the next chapter. The programs here compile and set the fields without it.
:::

:::qa
Why not set the fields in main after an empty new?
---
An empty new lets the object escape with defaults: marks 0 and name null. A later line in main can forget the marks, and 0 looks like a real score. The constructor runs every time new runs, so the starting values are not optional. Later changes, such as a rename, are methods. Birth values are the constructor.
:::
