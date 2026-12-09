---
title: Nested Classes
slug: nested-classes
section: java-core
description: A class can live inside another. An inner class sees the outer fields. A static nested class does not. An anonymous class is one object with no name.
tags: [nested, inner, anonymous]
template: concept
---

## Why it matters

A counter that only makes sense on one desk does not deserve a top-level file. If it is a separate class in the same package, it can be constructed with no desk, and the cup count is gone. An inner class is tied to one outer object. An anonymous class is the one-off behaviour you will soon write as a lambda. Interviewers want inner versus static nested, and why the anonymous form still creates a class. Where you'll see this in a real job: a slip helper that reads the desk's private cups and is not a type the rest of the campus names.

## Definition

A nested class is a class declared inside another class. An inner class is the non-static form. It holds a hidden reference to one outer object. A static nested class does not. An anonymous class is an inner class with no name, written at the `new`.

Think of the desk and the clicker bolted to it. The clicker reads the desk's cups. You do not hand someone a clicker with no desk. A printed slip form in the drawer is static: you can pick it up without standing at that desk.

Tiny example: a desk built with 3 cups, and `counter().value()` prints 3.

## How it works

### Inner

`class Counter` inside `Desk` is an inner class when it is not `static`. `value` returns `cups`. `cups` is private on `Desk`, and the inner class may read it. That is the point. The inner object is created with `desk.new` in the long form, or from a method on the desk, which is what `counter()` does. There is no `Counter` without a `Desk`. The compiler inserts the outer reference. That is why an inner object can outlive a method and still see the desk, and why it keeps the desk from being collected.

Use an inner class when the helper is meaningless alone. Do not use it for a type other packages should construct on their own.

### Static nested

`static class Slip` inside `Desk` has no outer reference. `new Desk.Slip("Meera")` works with no `Desk` instance. It cannot read `cups` unless you pass a desk in. Use this when the nested type is a helper name, grouped under `Desk`, but does not belong to one desk. The static nested class is just a class with a longer name.

### Anonymous

`new Greeting() { public String hello(String name) { ... } }` creates one object and one unnamed class. The methods you write are the body. There is no second `Greeting` you can construct with the same body unless you paste it. The variable type is `Greeting`, the interface. This is the shape a lambda will shorten. The anonymous class can use a local variable only when that variable is never reassigned. The lambda chapter names that rule effectively final. Here the sample does not capture a local.

Anonymous classes are a tool, not the default. A named class is easier to test. Reach for anonymous when the behaviour is one expression at one call.

| | inner | static nested | anonymous |
| --- | --- | --- | --- |
| What it is | A class tied to one outer object | A class grouped by name only | One object, no type name |
| Syntax | `class Counter` inside `Desk` | `static class Slip` | `new Greeting() { ... }` |
| When to use | The helper reads the outer fields | The helper stands alone | One behaviour at one call |
| Performance or memory | Hidden reference to the outer object | No hidden reference | A class the compiler still generates |
| Common pitfall | Constructing it with no desk | Expecting it to see `cups` | A long body that should be a named class |

Which one should you pick? If it needs the desk, inner. If it is only a name under the desk, static nested. If it is one method at one spot, anonymous, and the next chapter will make that a lambda.

## Example

The counter sees the cups. Guess the line.

```java OuterRead.java run
public class OuterRead {
    public static void main(String[] args) {
        // the inner object sees the outer field
        Desk desk = new Desk(3);
        System.out.println(desk.counter().value());
    }
}

class Desk {
    private int cups;

    Desk(int cups) {
        this.cups = cups;
    }

    Counter counter() {
        return new Counter();
    }

    class Counter {
        int value() {
            return cups;
        }
    }
}
```

**Expected output**

```output
3
```

`counter()` runs on `desk`, so the `Counter` it returns is tied to that desk. `value` reads `cups`, which is private and still visible. A second desk with 1 cup would not change this counter. The hidden reference is the link.

A slip needs no desk. Guess the line.

```java StaticNest.java run
public class StaticNest {
    public static void main(String[] args) {
        // a static nested class does not need an outer object
        Desk.Slip slip = new Desk.Slip("Meera");
        System.out.println(slip.name());
    }
}

class Desk {
    static class Slip {
        private final String name;

        Slip(String name) {
            this.name = name;
        }

        String name() {
            return name;
        }
    }
}
```

**Expected output**

```output
Meera
```

`Desk.Slip` is the name. `new Desk.Slip` does not construct a `Desk`. `Slip` cannot mention `cups`, because there is no outer object. That is the difference from `Counter`.

One greeting, no class name. Guess the line.

```java AnonGreet.java run
public class AnonGreet {
    public static void main(String[] args) {
        // one object, no class name
        Greeting greet = new Greeting() {
            public String hello(String name) {
                return "Hello, " + name;
            }
        };
        System.out.println(greet.hello("Meera"));
    }
}

interface Greeting {
    String hello(String name);
}
```

**Expected output**

```output
Hello, Meera
```

The braces after `new Greeting()` are the class body. `hello` is the only method. The variable is a `Greeting`. You cannot write `new` of that same anonymous class again by name, because it has none. A lambda will replace this block when the interface has one method. That is the next chapter.

Try it yourself. A `Desk` is constructed with 3, and `counter().value()` is printed. What is the line, and whose field is `cups`?

:::answer
3. cups is private on Desk. Counter is an inner class, so value may read it. The counter was created from that desk, so it is not a free-floating counter. A static nested class could not read cups this way.
:::

## Common mistakes

- A non-static inner class constructed as if it were a top-level type, with no outer object.
- A static nested class that tries to read the outer instance field.
- An anonymous class so long that a named class would be clearer.
- Expecting the anonymous class to have a name you can reuse.
- Capturing a local and then assigning it again. The next chapter's rule already applies in spirit.
- Making every helper inner. A slip that stands alone should be static nested.

## Summary

- **Inner.** Non-static. One outer object. It may read the outer private fields.
- **The link.** The compiler keeps a hidden reference. No desk, no counter.
- **Static nested.** A longer name, no outer instance. `new Desk.Slip` is enough.
- **Anonymous.** `new Greeting() { ... }` is one object and one unnamed class.
- **Next shape.** One method on that object is what a lambda will write in less space.

Next, the greeting becomes `name -> "Hello, " + name`. The interface stays. The class body goes.

## Practice

1. `new Desk(3).counter().value()` uses the inner `Counter`. What is printed, and why can `value` see `cups`?

:::answer
3. cups is a private field of that desk. The inner class is tied to the desk that created it, so value reads that field. A Counter with no Desk does not compile in this shape. The number is the constructor argument, not a static default.
:::

2. `new Desk.Slip("Meera")` uses a static nested class. What does `name()` return, and can `Slip` read an instance field of `Desk`?

:::answer
Meera. The static nested class does not hold an outer Desk, so new Desk.Slip does not need a desk first. It cannot read cups unless you pass a desk in. That is why Slip is static and Counter is not.
:::

## Interview Q&A

:::qa
What is the difference between an inner class and a static nested class?
---
An inner class is not static. Each instance has a hidden reference to one outer object and may read that object's fields, including private ones. Counter.value returns cups from the Desk that created it. A static nested class has no such reference. Desk.Slip is constructed with new Desk.Slip and cannot see cups. Use inner when the helper belongs to one outer object. Use static nested when you only want the name grouped under the outer type.
:::

:::qa
Why can the inner class read a private field?
---
The nested class is part of the outer class's implementation. private stops other top-level types, not the outer class's own nested types. cups stays private to the rest of the program. Counter is allowed to read it because it is inside Desk. That does not make cups public. A class in another file still cannot touch cups.
:::

:::qa
What does an anonymous class compile to?
---
The compiler still generates a class. The source gives it no name. new Greeting() { ... } is one instance of that class. You cannot construct a second copy by naming the class. The variable's type is the interface or parent you wrote after new. A long anonymous body is harder to test than a named class. Keep it short. A lambda replaces the anonymous class when there is a single method.
:::

:::qa
When is the hidden outer reference a problem?
---
The inner object keeps the outer object alive. A Counter stored in a long-lived list keeps its Desk as well. If that is not what you want, use a static nested class and pass the values in. The reference is also why you cannot construct the inner class without an outer instance. The compiler error is the reminder. Do not make every helper inner by habit.
:::

:::qa
How is this related to a lambda?
---
AnonGreet's Greeting has one method, hello. The anonymous class exists only to provide that method. A lambda is that method written without the class boilerplate. The interface stays. The effectively-final rule for captured locals is the same idea. The next chapter writes the greeting as name -> "Hello, " + name. Use a named or anonymous class when you need fields or more than one method.
:::
