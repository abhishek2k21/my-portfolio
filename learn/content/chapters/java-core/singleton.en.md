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

Singletons give every caller the exact same instance, which makes it trivial for one unit test to mutate shared state and silently break the next test.

Where you'll see this in a real job: understanding why frameworks like Spring manage singleton-scoped beans via dependency injection (constructor parameters) instead of `static` global singletons that hurt testability.

## Definition

An **eager singleton** creates a single shared instance when the JVM initializes its class.
- A `private static final` field (`ONE = new Desk()`) instantiates the object eagerly at class-load time.
- The constructor is **`private`** so external classes cannot call `new Desk()`.
- A `static get()` method always returns that same `ONE` reference.

## How it works

### 1. Class-Load Initialization & Private Constructor

The first time any code references `Desk`, the JVM initializes the `static` field `ONE = new Desk()` before `get()` returns:

```text
class Desk {
    private static final Desk ONE = new Desk(); // created at class load
    private Desk() {}                           // blocks external "new Desk()"
    static Desk get() { return ONE; }
}
```

- Calling `Desk.get()` never creates a second instance—it returns the same `ONE` reference every time.

### 2. The Real Trade-Off: Global Mutable State

| | Eager singleton | Fresh object via parameter (DI) |
| --- | --- | --- |
| What it is | One global `static` instance | New instance passed per caller/test |
| Test isolation | Test A's mutations leak into Test B | Every test gets isolated state |
| Memory / Speed | One object saves minor memory; `get()` isn't faster | Clean boundaries, easy mocking |
| Common pitfall | Shared mutable state breaking tests | Accidentally keeping `static` fields |

Which one should you pick? Prefer passing instances as parameters (dependency injection) so tests stay isolated. Only use a singleton when the domain strictly requires one global instance and state is immutable or reset between tests.

## Example

First, mutating `Desk.get()` in one call is immediately visible on the next call because both hit `ONE`.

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

- `Desk.get().setLabel("desk")` mutates `ONE`, so the second `Desk.get().label()` call prints `desk` instead of `""`.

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

- Both calls hit the same `ONE` instance and return the deterministic string `"desk"`.

### Try it yourself

If there were two separate `new Desk()` instances and the first set `label` to `"desk"`, what would the second instance's `label()` return, and why won't `new Desk()` compile outside `Desk` here?

:::answer
A second `Desk` instance would have its own `label` field and return `""`. Calling `new Desk()` outside `Desk` fails to compile because the constructor is `private`.
:::

## Common mistakes

- **Using singletons by default:** Global mutable state leaks across unit tests and makes mocking hard.
- **Leaving the constructor `public`:** Allows callers to bypass `get()` with `new Desk()`.
- **Calling `new` inside `get()`:** Creates a new object on every call instead of returning `ONE`.
- **Claiming singletons are "faster":** Returning a `static` field doesn't speed up execution; the real design impact is shared global state.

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
