---
title: "Eager Singleton"
slug: singleton
section: java-core
description: "An eager singleton creates one instance at class initialization while lazy double-checked locking requires volatile; watch out for shared mutable state in tests."
tags: ["singleton", "static", "volatile", "test"]
code: java
template: concept
---

## Why it matters

Sometimes you want only one shared instance of a class across the whole program. Sounds tidy—until you write unit tests. If Test A mutates a field on that one global object, Test B runs right after it and sees Test A's leftover data, failing for no obvious reason.

Understanding how an eager singleton works at the JVM level—and why global mutable state bites you in tests—explains why modern backends like Spring prefer passing dependencies into constructors instead of reaching for `static` globals.

## Definition

An **eager singleton** creates one shared instance the moment the JVM initializes the class.

Three pieces lock it down: a `private static final` field (`ONE = new Desk()`) that builds the object eagerly at class initialization, a **`private` constructor** so no outside code can write `new Desk()`, and a `static get()` method that always hands back that exact `ONE` reference. When creation must wait until first use, a **lazy double-checked locking singleton** uses `private static volatile ConfigDesk instance;` and checks for `null` both outside and inside a `synchronized` block.

## How it works

### How class initialization guarantees one instance

The very first time any code touches `Desk`, the JVM runs its static initializers before `get()` returns. Because `ONE` is initialized once during class initialization, every thread and every caller gets the exact same object without extra locking:

```java
class Desk {
    private static final Desk ONE = new Desk(); // created at class initialization
    private Desk() {}                           // blocks external "new Desk()"
    static Desk get() { return ONE; }
}
```

No matter how many times you call `Desk.get()`, Java never runs `new Desk()` again—it just hands you the `ONE` reference.

### Lazy singleton with double-checked locking (and why `volatile` is mandatory)

Sometimes constructing the singleton is expensive (loading configuration or warming a cache) and you want **lazy initialization**—creating it only on the first `getInstance()` call. Marking the whole `getInstance()` method `synchronized` works, yet it forces every future read to pay lock overhead even after the object exists.

**Double-checked locking** avoids locking once the instance is built:

```java
class ConfigDesk {
    private static volatile ConfigDesk instance;
    private ConfigDesk() {}

    static ConfigDesk getInstance() {
        if (instance == null) {                  // 1st check (no lock)
            synchronized (ConfigDesk.class) {
                if (instance == null) {          // 2nd check (with lock)
                    instance = new ConfigDesk();
                }
            }
        }
        return instance;
    }
}
```

Why is **`volatile` mandatory** on `private static volatile ConfigDesk instance;`? Under the hood, `instance = new ConfigDesk()` is three steps: (1) allocate memory, (2) run the `ConfigDesk()` constructor to initialize fields, and (3) assign the new memory reference to `instance`. Without `volatile`, the JIT compiler or CPU is allowed to **reorder steps 2 and 3**—writing a non-`null` address into `instance` *before* the constructor finishes initializing fields! If Thread B hits the outer `if (instance == null)` at that exact moment, it sees `instance != null` and uses a **half-initialized object** with `null` or default fields.

Marking `instance` `volatile` forbids that instruction reordering and establishes a **happens-before** edge from constructor completion + the `volatile` write to every thread's `volatile` read, guaranteeing callers only ever see a fully constructed `ConfigDesk`.

### The real trade-off: global mutable state

| | Eager singleton | Lazy DCL singleton | Fresh object via parameter (DI) |
| --- | --- | --- | --- |
| What it is | Global `static final` built at class initialization | Built on first call via `volatile` + lock | New instance passed per caller/test |
| Test isolation | Test A's mutations leak into Test B | Same global-state leak across tests | Every test gets isolated state |
| Thread safety | Safe via JVM class initialization | Safe only when `instance` is `volatile` | Isolated per caller by default |
| Common pitfall | Shared mutable state breaking tests | Omitting `volatile` (half-initialized read) | Accidentally keeping `static` fields |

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

In Java, an `enum` Singleton (`enum AppConfig { INSTANCE; }`) is the safest option because, in general, a classic `private` constructor can still be broken by reflection (`setAccessible(true)`), or—if the singleton class implements `Serializable` (without `readResolve()`) or `Cloneable`—by deserialization or `clone()`, whereas the JVM protects `enum` singletons against all three.

```java EnumSingletonDemo.java run
public class EnumSingletonDemo {
    enum AppConfig {
        INSTANCE;
        String env() { return "prod"; }
    }

    public static void main(String[] args) {
        // JVM guarantees a single enum constant per classloader
        System.out.println(AppConfig.INSTANCE == AppConfig.INSTANCE);
        System.out.println(AppConfig.INSTANCE.env());
    }
}
```

**Expected output**

```output
true
prod
```

Finally, `LazyDeskDemo` uses double-checked locking with `private static volatile ConfigDesk instance;` across two concurrent threads.

```java LazyDeskDemo.java run
public class LazyDeskDemo {
    public static void main(String[] args) throws Exception {
        // two threads call getInstance(); volatile + double-checked locking creates one ConfigDesk
        ConfigDesk[] seen = new ConfigDesk[2];
        Thread a = new Thread(() -> seen[0] = ConfigDesk.getInstance());
        Thread b = new Thread(() -> seen[1] = ConfigDesk.getInstance());
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(seen[0] == seen[1]);
        System.out.println(seen[0].mode());
    }
}

class ConfigDesk {
    private static volatile ConfigDesk instance;
    private final String mode;

    private ConfigDesk() {
        this.mode = "prod";
    }

    static ConfigDesk getInstance() {
        if (instance == null) {
            synchronized (ConfigDesk.class) {
                if (instance == null) {
                    instance = new ConfigDesk();
                }
            }
        }
        return instance;
    }

    String mode() {
        return mode;
    }
}
```

**Expected output**

```output
true
prod
```

Both threads receive the exact same `ConfigDesk` reference (`true`), and `volatile` guarantees `mode()` is observed as `"prod"` rather than an uninitialized `null`.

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
- Omitting `volatile` on the static field in double-checked locking, allowing instruction reordering to expose a half-initialized object to another thread.

## Summary

- An eager singleton instantiates `private static final Desk ONE = new Desk()` safely during class initialization.
- A `private` constructor prevents external classes from creating a second instance with `new`.
- `Desk.get()` always returns `ONE`, so state mutated in one call (`setLabel("desk")`) is visible on subsequent calls.
- Lazy double-checked locking requires `private static volatile ConfigDesk instance;` so reordering cannot expose a half-initialized object before the constructor finishes.
- Prefer passing dependencies as parameters in testable backend code unless a single global instance is truly required.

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

:::qa
Why is volatile mandatory in a double-checked locking lazy Singleton?
---
Without `volatile`, the compiler or CPU can reorder `instance = new ConfigDesk()` so the non-null reference is written to `instance` before the constructor finishes initializing fields. Another thread performing the outer `if (instance == null)` check could see a non-null reference and read a half-initialized object. `volatile` prevents that reordering and establishes a *happens-before* guarantee from construction to every subsequent read.
:::

### Say this in the interview:

- "An `enum` Singleton (`enum Desk { INSTANCE; }`) is the safest Java singleton because the JVM guards it against reflection and serialization duplicates out of the box."
- "In lazy double-checked locking, the instance field MUST be `volatile` so instruction reordering never exposes a half-initialized object to another thread."
- "In general, a `private` constructor alone does not stop reflection (`setAccessible(true)`), or—if `Serializable`/`Cloneable`—deserialization or cloning; dependency-injected singletons (like Spring beans) also keep code far easier to unit-test."
