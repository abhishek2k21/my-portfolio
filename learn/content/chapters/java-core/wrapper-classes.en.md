---
title: Wrapper Classes
slug: wrapper-classes
section: java-core
description: Integer wraps a primitive int in an object. Autoboxing hides the conversion, and Integer.valueOf caches -128 through 127—so always compare with equals.
tags: [integer, autoboxing, cache]
template: concept
---

## Why it matters

A primitive `int` cannot be `null`, making "missing" and `0` indistinguishable. Using `Integer` allows `null`, but comparing two `Integer`s with `==` creates a subtle trap: `127 == 127` is `true` (cached), while `128 == 128` is `false` (two distinct objects).

Where you'll see this in a real job: nullable DTO fields, `Map<String, Integer>` lookups, and JSON deserialization where unboxing a `null` throws `NullPointerException`.

## Definition

A **wrapper class** (`Integer`, `Long`, `Double`, `Boolean`) wraps a primitive value in an object.
- **Autoboxing / unboxing:** The compiler automatically converts `int` <-> `Integer` via `Integer.valueOf(...)` and `.intValue()`.
- **Nullable:** Wrappers can be `null`, unlike primitives—unboxing `null` throws `NullPointerException`.
- **Integer cache (`-128` to `127`):** `Integer.valueOf()` reuses cached instances in this range, so `==` compares references, not values.

## How it works

### 1. Autoboxing, Cache, and `==` vs `equals`

`Integer a = 127;` compiles to `Integer.valueOf(127)`. Values in `-128`..`127` return the same cached object; values outside allocate a new `Integer` every time:

```text
Integer a = 127, b = 127;  // a == b is true (same cached object)
Integer c = 128, d = 128;  // c == d is false (two separate objects)
c.equals(d);               // true (compares numeric value)
```

- **Unboxing `null` crashes:** `int sum = marks + 2;` throws `NullPointerException` if `marks` is `null`. Always check `marks != null` first, or use primitive `int` when absence isn't possible.

### 2. `Integer.parseInt` vs `Integer.valueOf`

| | `Integer.parseInt("86")` | `Integer.valueOf("86")` |
| --- | --- | --- |
| Return type | Primitive `int` | `Integer` object (cached for `-128`..`127`) |
| When to use | Math/comparisons with no `null` | Collections, generics, or nullable fields |
| Invalid input (`"8a"`) | Throws `NumberFormatException` | Throws `NumberFormatException` |
| Common pitfall | Passing `null` (throws `NumberFormatException`) | Comparing result with `==` outside cache range |

Which one should you pick? Use `int` and `parseInt` by default for arithmetic; use `Integer` and `valueOf` only when you need an object or `null`, and always compare wrappers with `equals()`.

## Example

First, `127` hits the `Integer` cache (`==` is `true`), while `128` allocates separate objects (`==` is `false`).

```java CacheCheck.java run
public class CacheCheck {
    public static void main(String[] args) {
        // valueOf caches -128 through 127; 128 is a new object each time
        Integer a = 127;
        Integer b = 127;
        Integer c = 128;
        Integer d = 128;
        System.out.println(a == b);
        System.out.println(c == d);
        System.out.println(a.equals(b));
        System.out.println(c.equals(d));
    }
}
```

**Expected output**

```output
true
false
true
true
```

- Always use `.equals()` for wrapper value comparisons so tests don't pass at `127` and break at `128`.

Next, `+` automatically unboxes `Integer marks` into a primitive `int`.

```java UnboxSum.java run
public class UnboxSum {
    public static void main(String[] args) {
        // + unboxes, then the result is a primitive
        Integer marks = 40;
        int total = marks + 2;
        System.out.println(total);
    }
}
```

**Expected output**

```output
42
```

- If `marks` were `null`, `marks + 2` would throw `NullPointerException` during unboxing.

Finally, `parseInt` returns a primitive `int`, whereas `valueOf` returns an `Integer` object.

```java ParseCheck.java run
public class ParseCheck {
    public static void main(String[] args) {
        // parseInt is the primitive; valueOf is the object
        int plain = Integer.parseInt("86");
        Integer box = Integer.valueOf("86");
        System.out.println(plain);
        System.out.println(box);
    }
}
```

**Expected output**

```output
86
86
```

- Both throw `NumberFormatException` on non-numeric input like `"8a"`.

### Try it yourself

Given `Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200;`, what do `a == b`, `c == d`, and `c.equals(d)` print?

:::answer
`a == b` prints `true` (`100` is cached), `c == d` prints `false` (`200` allocates distinct objects), and `c.equals(d)` prints `true` (numeric values match).
:::

## Common mistakes

- **Comparing wrappers with `==`:** Works for `-128`..`127` and silently fails for larger numbers.
- **Unboxing `null`:** Expressions like `marks + 1` or `int x = map.get("missing")` throw `NullPointerException`.
- **Using `Integer` everywhere:** Use primitive `int` for counters, indices, and non-null math to avoid allocations and `NPE`s.
- **Confusing `parseInt` and `valueOf`:** `parseInt` returns `int`; `valueOf` returns `Integer`.

## Summary

- Wrapper classes (`Integer`, `Long`, `Double`) wrap primitives as nullable objects for generics and collections.
- `Integer.valueOf()` caches `-128` through `127`; numbers outside that range create new objects.
- Always compare wrapper values with `.equals()`, never `==`.
- Arithmetic on a `null` wrapper throws `NullPointerException` when Java unboxes it; check for `null` first.
- Use `Integer.parseInt` for primitive `int` and `Integer.valueOf` when you need an `Integer` object.

Next, `Exceptions` shows how Java handles runtime failures like `NumberFormatException` and `NullPointerException` cleanly.

## Practice

1. Given `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;`, what do `a == b`, `c == d`, and `c.equals(d)` print?

:::answer
`true`, `false`, and `true`. `127` is cached (`==` is `true`), `128` allocates separate objects (`==` is `false`), and `equals` compares values (`true`).
:::

2. Suppose `Integer marks = null;` and the next line is `int total = marks + 2;`. What happens at runtime, and how do you prevent it?

:::answer
It throws `NullPointerException` while unboxing `marks`. Check `if (marks != null)` first, or use a primitive `int` if absence isn't valid.
:::

## Interview Q&A

:::qa
Why is `==` `true` for `Integer` `127` and `false` for `128`?
---
`Integer a = 127` compiles to `Integer.valueOf(127)`, which returns a cached object for values in `-128`..`127`. Above `127`, `valueOf` allocates a new `Integer` each time, so `==` compares different references and returns `false`.
:::

:::qa
What are autoboxing and unboxing, and what is the main pitfall?
---
Autoboxing converts a primitive to its wrapper (`int` -> `Integer`), and unboxing converts it back (`Integer` -> `int`). The main pitfall is unboxing a `null` wrapper, which throws `NullPointerException`.
:::

:::qa
When should you use `Integer.parseInt` vs `Integer.valueOf`?
---
Use `parseInt` when you need a primitive `int` for math; use `valueOf` when you need an `Integer` object (e.g., for collections or nullable fields).
:::

:::qa
Why keep local counters as `int` instead of `Integer`?
---
Primitive `int` uses less memory, avoids boxing allocations, cannot throw `NullPointerException` on unboxing, and compares directly with `==`.
:::
