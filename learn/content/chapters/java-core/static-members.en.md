---
title: Static Members
slug: static-members
section: java-core
description: A static field is one slot on the class. A static method has no object, so it cannot read a field of this.
tags: [static, class, fields]
template: concept
---

## Why it matters

A gate that stores the current student in a single `static` name forgets Meera the moment Rahul arrives, because both visitors share that one slot and the second write overwrites the first. A count of people inside is the exact opposite case, where you actually want one shared number for the entire gate. Interviewers often ask which data belongs on the class versus the object, and why a `static` method cannot access `this`. Where you'll see this in a real job: a shared counter of open requests, never the name of the specific user who sent one.

## Definition

A `static` member belongs to the class itself rather than to any individual object. There is only one copy of a `static` field no matter how many objects `new` creates, and a `static` method runs without an object, so it has no `this`. The English term is `static`.

For example, after three `enter` calls, `Visitor.inside` becomes `3`, while `b.name` remains `"Rahul"`.

## How it works

### One slot

A `static` field like `static int inside` is created when Java loads the class for the first time, before any `new` is called. Its default value is `0` (just like an instance `int`), while `static String current` starts as `null`. Every object reads and writes that single shared slot: `a.enter()` increments `inside`, and `b.enter()` adds to the exact same `inside`, so three enters print `3` whether you check `Visitor.inside` or `a.inside`.

Although `a.inside` compiles, it is a common trap because it looks like `inside` belongs to `a`, when Rahul's object does not actually own its own `inside`. Always prefer `Visitor.inside` so the code clearly shows it belongs to the class. By contrast, the instance field `name` is allocated separately on each `new`, so `a.name` stays `"Meera"` and `b.name` stays `"Rahul"`.

In the Methods chapter, we put `static` on helper methods simply because `main` had no object, and now you can see why: `main` is `static` because the JVM (the program that runs your class file) calls it before any object exists. A helper that only depends on its arguments can stay `static`, whereas one that needs an object's fields should either be an instance method or a `static` method that takes the object as a parameter.

### No this

Because a `static` method has no `this`, writing `return name;` inside `shout` will not compile—`name` is an instance field and the method has no idea which visitor you mean. The fix is to pass the object explicitly: `static String shout(Visitor card) { return card.name; }`, called as `Visitor.shout(card)`. While an instance method like `enter` can freely read and update `static` fields, a `static` method cannot touch instance fields unless you hand it an object reference.

Never store the current user in a `static` field. Setting `Desk.current = "Meera"` and then `Desk.current = "Rahul"` erases Meera completely—our second program prints that bug on purpose. The fix is an instance field `name` on `Visitor` (one per object), as `GateCount` does. Reserve `static` fields for values that truly have only one copy across the class, such as a count, a limit, or a shared constant (`static final`, where `final` means the value cannot change). Our `inside` counter stays mutable (meaning it can change) because it updates as visitors enter.

| | static field | instance field |
| --- | --- | --- |
| What it is | One slot on the class | One slot on each object |
| Syntax | `static int inside;` and `Visitor.inside` | `String name;` and `a.name` |
| When to use | A count or a limit there is only one of | The name or marks of this card |
| Performance or memory | One slot, however many objects | A slot per `new` |
| Common pitfall | The current user's name, which the next user overwrites | Reading `a.inside` and believing `a` owns that number |

Which one should you pick? Whenever two objects need to hold different values, use an instance field; whenever the entire class shares a single value, make it `static`. A user, an order, or a student's name should never live in a shared `static` slot.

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
