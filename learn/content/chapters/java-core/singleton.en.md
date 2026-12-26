---
title: "Eager Singleton"
slug: singleton
section: java-core
description: "An eager singleton creates one shared instance via a static field at class load time; be careful with shared mutable state in tests."
tags: ["singleton", "static", "test"]
code: java
template: concept
---

## Why it matters

Sometimes you want only one shared instance of a class across the whole program. Sounds tidy—until you write unit tests. If Test A mutates a field on that one global object, Test B runs right after it and sees Test A's leftover data, failing for no obvious reason.

Understanding how an eager singleton works at the JVM level—and why global mutable state bites you in tests—explains why modern backends like Spring prefer passing dependencies into constructors instead of reaching for `static` globals.

## Definition

An **eager singleton** creates one shared instance the moment the JVM loads and initializes the class.

Three pieces lock it down: a `private static final` field (`ONE = new Desk()`) that builds the object eagerly at class-load time, a **`private` constructor** so no outside code can write `new Desk()`, and a `static get()` method that always hands back that exact `ONE` reference.

## How it works

### How class-load initialization guarantees one instance

The very first time any code touches `Desk`, the JVM runs its static initializers before `get()` returns. Because `ONE` is initialized once when the class loads, every thread and every caller gets the exact same object without extra locking:

```text
class Desk {
    private static final Desk ONE = new Desk(); // created at class load
    private Desk() {}                           // blocks external "new Desk()"
    static Desk get() { return ONE; }
}
```

No matter how many times you call `Desk.get()`, Java never runs `new Desk()` again—it just hands you the `ONE` reference.

### The real trade-off: global mutable state

| | Eager singleton | Fresh object via parameter (DI) |
| --- | --- | --- |
| What it is | One global `static` instance | New instance passed per caller/test |
| Test isolation | Test A's mutations leak into Test B | Every test gets isolated state |
| Memory / Speed | One object saves minor memory; `get()` isn't faster | Clean boundaries, easy mocking |
| Common pitfall | Shared mutable state breaking tests | Accidentally keeping `static` fields |

In testable code, pass objects through constructor parameters (dependency injection) so each test can spin up a fresh, isolated instance. Only reach for a singleton when the domain truly demands one global instance and its state is immutable or cleanly reset.

## Example

First, see how mutating `Desk.get()` in one line immediately shows up on the next `Desk.get()` call because both point to `ONE`.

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

`Desk.get().setLabel("desk")` writes to `ONE`, so the second `Desk.get().label()` call prints `desk` instead of `""`.

Next, `DeskId` calls `id()` twice on `Desk.get()` and gets `desk` both times.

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

Both calls hit the same `ONE` instance and return the deterministic string `"desk"`.

### Try it yourself

If there were two separate `new Desk()` instances and the first set `label` to `"desk"`, what would the second instance's `label()` return, and why won't `new Desk()` compile outside `Desk` here?

:::answer
A second `Desk` instance would have its own `label` field and return `""`. Calling `new Desk()` outside `Desk` fails to compile because the constructor is `private`.
:::

## Common mistakes

- Treating Singleton as a default pattern for every service or helper—global mutable state leaks between unit tests and makes mocking painful.
- Leaving the constructor `public`, which lets callers bypass `get()` with `new Desk()`.
- Writing `return new Desk();` inside `get()`, which creates a fresh object on every call instead of returning `ONE`.
- Justifying a singleton by claiming it is "faster" or "saves memory"—saving one small object is negligible, and returning a `static` field does not speed up execution.

## Summary

- An eager singleton instantiates `private static final Desk ONE = new Desk()` when the class loads.
- A `private` constructor prevents external classes from creating a second instance.
- `Desk.get()` always returns `ONE`, so `setLabel("desk")` in one call is visible on subsequent calls.
- `DeskId` prints `desk` twice deterministically from that single shared instance.
- Prefer passing dependencies as parameters in testable backend code unless a single global instance is truly required.

Next, `Observer` shows how one event (`drop`) notifies multiple subscribers (`mail` and `sms`).

## Practice

1. What does `SharedDesk` print, and why doesn't the second `Desk.get().label()` call return `""`?

:::answer
It prints `desk`. Both `Desk.get()` calls return the exact same `ONE` instance, so the `"desk"` label set in the first call is read by the second.
:::

2. What does `DeskId` print, and why isn't "saving memory" a good reason to use a singleton?

:::answer
It prints `desk` twice. Saving one object's memory is negligible and doesn't make `get()` faster, whereas global mutable state hurts test isolation.
:::

## Interview Q&A

:::qa
When is an eager singleton created, and what does get() do?
---
The JVM creates `ONE = new Desk()` when the class is first initialized (before `get()` returns). `get()` returns that existing `ONE` reference, and the `private` constructor blocks external `new` calls.
:::

:::qa
How can an eager singleton hurt unit tests?
---
Because it acts as global mutable state: if Test A mutates a field on the singleton, Test B sees that dirty state unless explicitly reset. Passing fresh instances via constructor parameters keeps tests isolated.
:::

:::qa
Why does DeskId print desk twice instead of an identity hash?
---
`id()` returns the fixed string `"desk"` so output is deterministic across runs, while `SharedDesk` proves both calls share the same instance via `setLabel`/`label`.
:::

:::qa
Why is saving memory not a good reason to choose a singleton?
---
The memory saved by one instance is minor and `get()` isn't faster. The real consequence is shared global state coupling callers and tests together.
:::
