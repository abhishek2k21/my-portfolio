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

When two tests expect independent objects, a field modified by the first test should never leak into the second test. An eager singleton creates a single shared object and returns that same reference on every call, so if Test A sets the label to `desk`, Test B reads that same `desk`. Where you'll see this in a real job: a shared singleton makes sense only when the domain genuinely requires one instance and your tests know how to reset its state cleanly.

## Definition

An eager singleton is a single shared object created as soon as its class is initialized. The English name is eager singleton. It uses a `static` field that calls `new` when the class loads, and a `get()` method that always returns that same instance without calling `new` again. Its constructor is `private` so external code cannot create a second instance. Tiny example: two calls to `id()` both return `desk` because both calls hit the same object.

## How it works

### The field calls new when the class loads

The JVM initializes a class the first time the program uses it, and at that moment the `static` field initializer runs before `get()` ever returns. That is what "eager" means: the object is created during class initialization rather than waiting inside `get()` for the first call. Here, the field is `private static final Desk ONE = new Desk()`, and `get()` simply returns `ONE`.

If the program never references `Desk`, the class is not initialized. As soon as any test touches `Desk`, that single instance stays alive for the rest of the JVM process and every later test sees it. (A lazy singleton, which creates the object inside `get()` on first call, is a different variant not shown here.)

### A private constructor blocks a second new

Making the constructor `private` prevents any other class from writing `new Desk()`, which would create a second object and break the single-instance guarantee. Because `get()` is the only entry point, both programs on this page go through it: the first program writes a label and reads it back, while the second reads `id()` twice.

`id()` always returns the fixed word `"desk"` rather than an identity hash, because an identity hash changes on every run while `"desk"` keeps the output predictable. The real proof of sharing is in the first program: calling `Desk.get().setLabel("desk")` and then `Desk.get().label()` prints `desk`, whereas a separate object would have returned an empty string.

### Tests share state

A hidden global instance means any method can modify the object without taking it as a parameter. If Test A changes a field, Test B sees that change even if Test B never set it, breaking test isolation. Passing a `Desk` instance as a parameter is cleaner because each test brings its own object. Use an eager singleton only when one shared instance is genuinely required and tests reset it—never just because the pattern name sounds impressive.

While one object uses less memory than multiple copies, that saving is not a reason to choose a singleton, nor does `get()` become faster just because the object already exists. The real trade-off is shared mutable state, so in new code, pass objects as parameters whenever tests need isolated state.

| | Eager singleton | A new object per caller |
| --- | --- | --- |
| What it is | One shared object, in a `static` field at class initialization | Each call does `new` and keeps its own field |
| Syntax | `private static final` field and `get` | An object that arrived as a parameter |
| When you use it | There really is one instance, and tests know how to reset | Each test needs its own label |
| Speed or memory | One object uses less memory. That is not the reason. `get` does not become faster | One object per test. The state stays separate |
| Common pitfall | Test A's field shows up in test B | Leaving a static field in by mistake |

Which one should you pick? When tests need separate state, give each caller a new object, because a shared field leaks into the next test. Pick the eager singleton when one instance is really required and the reset is written down.

## Example

The first program writes a label through `Desk.get()` and reads it back on the next call. Predict whether the second call reads `desk` or an empty string.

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

`setLabel("desk")` updates the single `Desk` instance created by the `static` field when the class loaded. Because `Desk.get()` always returns that same `ONE` reference—never calling `new` again, and with a `private` constructor—the second call reads `desk` rather than an empty string.

The second program calls `id()` twice on `Desk.get()`. Predict which word both lines print.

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

Both lines print `desk` because `id()` returns the fixed string `"desk"` and both calls hit the same `ONE` instance. Using a fixed word instead of an identity hash keeps the output deterministic across runs.

Try it yourself: if there were two separate `new Desk()` calls and the first set the label to `desk`, what would the second instance's `label()` return, and why won't `new Desk()` compile outside `Desk` here?

:::answer
A separate `Desk` instance would have its own empty `label` field and return `""`. Calling `new Desk()` from another class fails to compile here because the constructor is `private`, forcing all callers through `Desk.get()`, which always returns `ONE`. That is why `SharedDesk` prints `desk`.
:::

## Common mistakes

- Introducing an eager singleton just for the pattern name, causing tests to leak shared state into one another.
- Assuming a singleton is faster because the object already exists; lower memory from a single copy is not a reason to share mutable global state.
- Leaving the constructor `public` so external code can still instantiate a second object with `new`.
- Calling `new` inside `get()` instead of returning the `static` field, creating a new object on every call.
- Printing an identity hash in examples or tests, which changes on every run unlike the fixed `"desk"` word here.

## Summary

- **Eager creation.** The `static` field calls `new` when the class loads, and `get()` always returns that single `ONE` instance.
- **Same instance.** Calling `id()` twice prints `desk` both times from the same shared object.
- **Shared test state.** Setting `label` to `desk` on one call is visible on subsequent calls, breaking test isolation unless reset.
- **Private constructor.** Marking `Desk()` `private` prevents external code from compiling `new Desk()`.
- **Trade-off, not speed.** A single instance saves a bit of memory, but the real design concern is shared mutable state across tests.

The next chapter is Observer, where one drop tells two subscribers `mail` and `sms`.

## Practice

1. What does `SharedDesk` print, and why doesn't the second `Desk.get().label()` call return an empty string?

:::answer
It prints `desk`. The first `Desk.get()` call sets `label` on `ONE`, and the second `Desk.get()` returns that exact same `ONE` instance rather than creating a new object with an empty `label` field.
:::

2. What are the two lines printed by `DeskId`, and why doesn't sharing one instance make `get()` faster?

:::answer
Both lines are `desk`, because `id()` returns `"desk"` on the same `ONE` instance each time. While keeping one instance uses less memory than allocating many copies, returning a `static` reference does not speed up execution—the real consequence is that tests share mutable state.
:::

## Interview Q&A

:::qa
When is an eager singleton created, and what does get() do?
---
The JVM initializes the `static` field (`ONE = new Desk()`) the first time the class is used, before `get()` returns. `get()` simply returns `ONE` without calling `new`, and the `private` constructor prevents external classes from creating additional instances.
:::

:::qa
How can an eager singleton hurt unit tests?
---
If Test A calls `setLabel("desk")`, Test B reads `"desk"` even if Test B never set it, because both tests share the same hidden global instance. Whenever tests need independent state, pass a fresh object as a parameter instead of using a singleton, or reset the singleton explicitly between tests.
:::

:::qa
Why does DeskId print desk twice instead of an identity hash?
---
`id()` returns the fixed string `"desk"` on the single `ONE` instance, keeping the output deterministic across every run (whereas an identity hash changes every run). `SharedDesk` provides the behavioral proof of sharing, because writing `"desk"` in one call is visible on the next call.
:::

:::qa
Why is saving memory not a good reason to choose a singleton?
---
While one object uses less memory than multiple copies, that saving is minor and `get()` does not become faster just because the object already exists. The real trade-off is global mutable state leaking across callers and tests, so prefer passing objects as parameters unless the domain genuinely requires a single instance.
:::
