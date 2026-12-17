---
title: "Eager Singleton"
slug: singleton
section: java-core
description: "An eager singleton is a static field that creates one shared object when the class loads. Tests see that same state."
tags: ["singleton", "static", "test"]
code: java
template: concept
---

## Why it matters

If two tests want separate objects, a field that the first test changes should not show up in the second test. An eager singleton creates one object and every call returns that reference. Test A writes the label `desk`. Test B reads the same object. Where you'll see this in a real job: a shared desk is useful only when the problem really asks for one instance, and the tests know how to reset that state.

## Definition

An eager singleton is a shared object that is created as soon as the class is initialized. The English name is eager singleton. It is a `static` field whose `new` runs when the class loads. `get` later returns that same object. It does not call `new` again. The constructor stays private, so another class does not create a second object. Tiny example: two calls read `id` and both lines are `desk`, because there is one object.

## How it works

### The field calls new when the class loads

The JVM initializes a class the first time the program uses it. At that moment the `static` field initializer runs, before `get` returns. That is what eager means. The object is not created inside the method while it waits for the first call. It already exists as part of preparing the class. On this page the field is `private static final Desk ONE = new Desk()`. `get` only returns `ONE`.

If the program never mentions `Desk`, the class is not initialized. The moment any test touches `Desk`, that one object stays for the rest of that JVM process. Later tests see it. A lazy form, which would call `new` inside the first `get`, is not on this page. Here the initializer creates the object.

### A private constructor blocks a second new

The constructor is `private`, so another class cannot write `new Desk()`. Without that lock, any `new` makes a second object, and the promise of the `static` field breaks. `get` is the only door. Both programs come through that door. The first program writes a label and the next call reads it. The second program reads `id` twice.

`id` always returns the word `desk`. The two lines are `desk`. This word is not an identity hash. A hash changes every run, so it is not printed here. The word is fixed, so the output fence stays the same. The proof of sharing is in the first program: the first call does `setLabel("desk")`, the second call reads `label`, and the print is `desk`. A separate object would read an empty string, because a new object arrives with its own empty field.

### Tests share state

A hidden global means any method can touch this object without a parameter. Test A changes the field. Test B reads the same field, even if it never asked for a label. The two tests are not independent. An object passed as a parameter is direct, because each test brings its own `Desk` and does not see the other field. Pick an eager singleton when the problem really asks for one instance and the tests know how to reset it. A big name is not the reason.

One object uses less memory than many copies. That saving is not the reason. `get` does not become faster because the object is already there. Speed is not the question here. The question is shared state. In new code, pass the object when each test needs its own label.

| | Eager singleton | A new object per caller |
| --- | --- | --- |
| What it is | One shared object, in a `static` field at class initialization | Each call does `new` and keeps its own field |
| Syntax | `private static final` field and `get` | An object that arrived as a parameter |
| When you use it | There really is one instance, and tests know how to reset | Each test needs its own label |
| Speed or memory | One object uses less memory. That is not the reason. `get` does not become faster | One object per test. The state stays separate |
| Common pitfall | Test A's field shows up in test B | Leaving a static field in by mistake |

Which one should you pick? When tests need separate state, give each caller a new object, because a shared field leaks into the next test. Pick the eager singleton when one instance is really required and the reset is written down.

## Example

The first call writes the label. Before you look at the output, guess whether the second call reads `desk` or an empty string.

```java SharedDesk.java run
public class SharedDesk {
    public static void main(String[] args) {
        // one static object: the write is visible on the next call
        Desk.get().setLabel("desk");
        System.out.println(Desk.get().label());
    }
}

class Desk {
    private static final Desk ONE = new Desk();
    private String label = "";

    private Desk() {
    }

    static Desk get() {
        return ONE;
    }

    void setLabel(String label) {
        this.label = label;
    }

    String label() {
        return label;
    }
}
```

**Expected output**

```output
desk
```

`setLabel("desk")` writes on the object the `static` field created when the class initialized. The second `get` returns that same reference, so `label` is `desk`. An empty string would appear only if there were a second object. There is no second object here. The constructor is `private` and `get` does not call `new`.

The second program asks for the id twice. Before you look at the output, guess which word both lines are.

```java DeskId.java run
public class DeskId {
    public static void main(String[] args) {
        // two calls return the same object, so both lines are the word desk
        System.out.println(Desk.get().id());
        System.out.println(Desk.get().id());
    }
}

class Desk {
    private static final Desk ONE = new Desk();

    private Desk() {
    }

    static Desk get() {
        return ONE;
    }

    String id() {
        return "desk";
    }
}
```

**Expected output**

```output
desk
desk
```

The first line is `desk`. The second line is `desk` too. `id` returns a fixed word, and both calls land on one object because `get` returns `ONE`. This is not a hash. A hash changes every run, so the word `desk` is what prints.

Try it yourself. If there were two separate `new Desk()` calls and the first wrote the label `desk`, what would the second `label` read? Why does that `new` not compile on this page?

:::answer
A separate object's field stays empty, so the second `label` would be an empty string. On this page `new Desk()` does not compile from another class, because the constructor is `private`. `get` returns the same `ONE` the field initializer created. That is why the first program reads `desk`.
:::

## Common mistakes

- Adding an eager singleton because the name sounds large, and then tests share one state.
- Calling it faster. One object can use less memory, and that is not the reason.
- Leaving the constructor public, so someone else calls `new`.
- Writing `new` again inside `get`, so every call returns a different object.
- Printing an identity hash. It changes every run. The word `desk` on this page is fixed.

## Summary

- **Class load.** The `static` field calls `new` when the class initializes, and `get` returns that object.
- **One object.** Two `id` calls both return `desk`, because the reference is the same.
- **Shared state.** The first call writes the label `desk` and the second call reads it. The tests are not separate.
- **Private.** The constructor is `private`, so a second `new Desk()` does not compile.
- **Not speed.** Less memory is not the reason. The question is that tests share state.

The next chapter is Observer, where one drop tells two subscribers `mail` and `sms`.

## Practice

1. What does `SharedDesk` print, and why does the second call not read an empty string?

:::answer
The print is `desk`. The first `get` writes the label. The second `get` returns the same object, because the `static` field created one `Desk`. An empty string appears when a new object arrives with its own field. Here `get` does not call `new`.
:::

2. What are both lines of `DeskId`, and why is that not proof of being faster?

:::answer
Both lines are `desk`. `id` returns a fixed word and both calls land on `ONE`. One object can use less memory, but this program does not measure speed. The question is that the same reference comes back. Tests share state for that reason.
:::

## Interview Q&A

:::qa
When is an eager singleton created, and what does get do?
---
The JVM initializes the class on first use. new on the static field runs then, before get returns. get only returns that object. It does not call new inside. On this page the field is private static final and the constructor is private, so a second object is not created from outside.
:::

:::qa
What harm do two tests take from this object?
---
Test A writes desk through setLabel. Test B reads label and sees that same desk, even if it never wrote it. The two tests share a hidden global, because any method can touch the object without a parameter. When you need separate state, give each test its own object. Write a reset only when one instance is really required.
:::

:::qa
Why do two id calls return desk, and why not a hash?
---
id always returns the word desk, and get returns ONE both times. That is why both lines of DeskId are desk. An identity hash changes every run, so it is not printed. A fixed word keeps the output fence stable. The other proof of sharing is SharedDesk, where the written label is visible on the next call.
:::

:::qa
Why is less memory not a reason to pick it?
---
One object uses less memory than many copies. That is a fact, not a reason. get does not become faster because the object is already sitting there. Tests share state, and that is the harm. In new code, pass the object as a parameter when each test needs its own label. Pick an eager singleton when there really is one instance and the tests know how to reset it.
:::
