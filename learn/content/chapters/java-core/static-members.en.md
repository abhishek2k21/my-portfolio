---
title: Static Members
slug: static-members
section: java-core
description: A static field is one slot on the class. A static method has no object, so it cannot read a field of this.
tags: [static, class, fields]
template: concept
---

## Why it matters

A gate that stores the current student in one `static` name forgets Meera the moment Rahul arrives. Both visitors share that single slot. The second write replaces the first. The log shows only Rahul. A count of people inside is the opposite case. One number for the whole gate is what you want. Interviewers ask which data belongs on the class, and why a `static` method cannot see `this`. Where you'll see this in a real job: a counter of open requests, not the name of the user who sent one.

## Definition

A `static` member belongs to the class, not to one object. There is one `static` field, however many objects `new` makes. A `static` method runs without an object, so it has no `this`. The English term is `static`.

Tiny example: after three `enter` calls, `Visitor.inside` is `3`, and `b.name` is still `Rahul`.

## How it works

### One slot

`static int inside` is created when the class loads. That means Java remembers the class for the first time, before any `new`. Its default is `0`, the same default an instance `int` has on a new object. `static String current` starts as `null`. Every object reads and writes that one slot. `a.enter()` does `inside = inside + 1`. `b.enter()` adds to the same `inside`. Three enters print `3` whether you ask `Visitor.inside` or `a.inside`.

`a.inside` compiles and is the usual trap. It looks like a field of `a`. It is not. Rahul's object does not have its own `inside`. Prefer `Visitor.inside` so the code says the class. The instance field `name` is different. `a.name` is Meera and `b.name` is Rahul because each `new` allocated a `name`.

The methods chapter put `static` on helpers because `main` had no object. That word now has the real meaning. `main` is `static` because the JVM calls it with no object in hand. The JVM is the program that runs your class file. A helper that only needs its arguments can stay `static`. A helper that needs an object's fields should be an instance method, or a `static` method that receives the object.

### No this

A `static` method has no `this`. `return name;` inside `shout` does not compile, because `name` is an instance field and the method does not know which visitor you mean. The fix is to pass the object: `static String shout(Visitor card) { return card.name; }`. The call is `Visitor.shout(card)`. An instance method can read `static` fields, which is what `enter` does. A `static` method cannot read instance fields unless you hand it an object.

Do not store the current user in a `static` field. `Desk.current = "Meera"` then `Desk.current = "Rahul"` leaves only Rahul. The first name is gone. That program is the bug, printed on purpose. The fix is the `name` field on `Visitor`, one per object, which `GateCount` already uses. A `static` field is for data there is only one of: the count, a limit, a constant. `final` means the value cannot change. That was the variables chapter. `static final` together is the usual shape of a shared constant. The count in this chapter stays mutable because it changes. Mutable means it can change.

| | static field | instance field |
| --- | --- | --- |
| What it is | One slot on the class | One slot on each object |
| Syntax | `static int inside;` and `Visitor.inside` | `String name;` and `a.name` |
| When to use | A count or a limit there is only one of | The name or marks of this card |
| Performance or memory | One slot, however many objects | A slot per `new` |
| Common pitfall | The current user's name, which the next user overwrites | Reading `a.inside` and believing `a` owns that number |

Which one should you pick? If two objects should be allowed to differ, the data is an instance field. If the whole class shares one number, it is `static`. A user, an order, or a student name is never that shared slot.

## Example

Three enters, two visitors. Guess the count and the name.

```java GateCount.java run
public class GateCount {
    public static void main(String[] args) {
        // inside is one slot on the class, not one per visitor
        Visitor a = new Visitor("Meera");
        Visitor b = new Visitor("Rahul");
        a.enter();
        b.enter();
        a.enter();
        System.out.println(Visitor.inside);
        System.out.println(a.inside);
        System.out.println(b.name);
    }
}

class Visitor {
    static int inside;
    String name;

    Visitor(String name) {
        this.name = name;
    }

    void enter() {
        inside = inside + 1;
    }
}
```

**Expected output**

```output
3
3
Rahul
```

`inside` started at `0`. Three `enter` calls each add one, on the same slot, so `Visitor.inside` and `a.inside` both print `3`. `b.name` is Rahul because `name` is not `static`. `this.name = name` in the constructor is `this` from the last chapter. It sets only that object's field. The count is the thing that is shared. The name is the thing that is not.

The desk keeps one current name. Guess the single line.

```java SharedName.java run
public class SharedName {
    public static void main(String[] args) {
        // one static slot, so the second write replaces the first
        Desk.current = "Meera";
        Desk.current = "Rahul";
        System.out.println(Desk.current);
    }
}

class Desk {
    static String current;
}
```

**Expected output**

```output
Rahul
```

`current` is one slot. The second assignment replaces Meera. There is no exception. The output is the bug. The fix is a `name` field on each object, as `GateCount` does, so Meera's object still says Meera after Rahul exists.

A `static` method has to receive the object. Guess the line.

```java StaticRead.java run
public class StaticRead {
    public static void main(String[] args) {
        // a static method receives the object; it has no this
        Visitor card = new Visitor("Meera");
        System.out.println(Visitor.shout(card));
    }
}

class Visitor {
    String name;

    Visitor(String name) {
        this.name = name;
    }

    static String shout(Visitor card) {
        return card.name;
    }
}
```

**Expected output**

```output
Meera
```

`shout` cannot say `name` or `this.name`. It reads `card.name`, the object the caller passed. `Visitor.shout(card)` is the call. `card.shout()` would not compile for this signature, because `shout` does not take zero arguments. A broken `static` method that reads a bare `name` is not run.

Try it yourself. Two `Visitor` objects each call `enter` once, and `inside` started at `0`. What does `Visitor.inside` print, and what does each `name` hold if they were built as Meera and Rahul?

:::answer
Visitor.inside prints 2. Each enter adds one to the same static slot. Meera's name stays Meera and Rahul's stays Rahul, because name is an instance field the constructor set. a.inside also prints 2. It is the same slot.
:::

## Common mistakes

- Storing the current user in a `static` field so the next request replaces it.
- Reading `a.inside` and calling it A's own count.
- Writing `name` inside a `static` method and expecting the compiler to pick an object.
- Making every field `static` because `main` is `static`. Then every object shares one name.
- Forgetting that a `static int` starts at `0` even if you never call `new`.
- Calling an instance method from `main` with no object, which still does not compile. `static` did not change that rule.

## Summary

- **One slot.** A `static` field exists once on the class. Every object sees the same value.
- **Each object.** A name or a score stays an instance field so two objects can differ.
- **No this.** A `static` method takes the object as an argument if it needs a field.
- **The trap.** `a.inside` is legal and is still `Visitor.inside`.
- **The user.** Do not keep the current student in a `static` slot. The second write wins.

The next chapter is Encapsulation. There you will hide the fields so `main` cannot assign a negative balance. `private` is the tool.

## Practice

1. `Desk.current` is `static`. The program sets it to `Meera` and then to `Rahul`. What is printed, and where should both names live?

:::answer
The print is Rahul. One static slot holds one string, so the second assignment replaces the first. The names should be instance fields on two objects, each set in that object's constructor. A static field is right for a count of how many people came in, not for who they are.
:::

2. `static String shout()` tries `return name;` and `name` is an instance field. What does the compiler do, and what is the fix that lets `shout` stay `static`?

:::answer
It does not compile. A static method has no this, so a bare name does not pick an object. The fix is static String shout(Visitor card) that returns card.name, called as Visitor.shout(card). The other plain shape is an instance method when the object is always before the dot.
:::

## Interview Q&A

:::qa
What does static mean on a field?
---
One slot on the class, created when the class loads, shared by every object. Class load means Java remembers the class for the first time. static int inside starts at 0. Three enter calls, on any visitor, make that one slot 3. a.inside and Visitor.inside print the same number. The instance field name is created on each new, so two visitors can have two names. A static field is the wrong place for the current user.
:::

:::qa
Why can a static method not read an instance field?
---
The method runs without an object, so there is no this and no chosen name field. return name does not compile. Pass the object: shout(Visitor card) returns card.name. An instance method can read static fields, which is how enter changes inside. The methods chapter used static only so main could call a helper. This chapter is the reason for that word.
:::

:::qa
When is a static field the right design?
---
When there really is one value for the whole class: the gate count, a limit, a shared constant. It is the wrong design when each object has its own data. SharedName shows the failure. Meera is stored, then Rahul replaces her, and the print is Rahul, with no exception. The fix is a field on the object, set with this.name in the constructor.
:::

:::qa
Does a.inside mean the object has its own inside?
---
No. The compiler accepts a.inside as another way to write Visitor.inside. After three enters both print 3. The form with the class name tells the truth. People read a.inside as A's count and then expect b.inside to differ. It does not. name is the field that differs.
:::

:::qa
Why is main static?
---
The JVM starts the program by calling main when no object has been made yet. The JVM is the program that runs the class file. A static method can run in that situation. From main you new the objects and then call instance methods on them. Do not make the students' fields static so main can see them without a variable. That drops every student into one slot.
:::
