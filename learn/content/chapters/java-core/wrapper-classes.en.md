---
title: Wrapper Classes
slug: wrapper-classes
section: java-core
description: Integer wraps a primitive int in an object. Autoboxing hides the conversion, and Integer.valueOf caches -128 through 127—so always compare with equals.
tags: [integer, autoboxing, cache]
template: concept
---

## Why it matters

A primitive `int` holds raw bits directly (a local `int` variable typically lives in the method's stack frame, while an `int` field lives inside its object on the heap), so it can never be `null`—if a student's score is missing, `0` looks identical to a zero mark. Wrapping that `int` inside an `Integer` object lets you store `null` and put numbers inside generics like `ArrayList<Integer>` (covered in the Lists chapter, chapter 29).

Here is the catch that trips up almost every Java developer in an interview: write `Integer a = 127, b = 127;` and `a == b` prints `true`, then change `127` to `128` and `c == d` suddenly prints `false` (on default JVM settings). Once you trace what `Integer.valueOf()` does on the heap behind autoboxing, that mystery disappears.

## Definition

A **wrapper class** (`Integer`, `Long`, `Double`, `Boolean`) wraps a primitive value inside an immutable heap object so it can be `null` or used with generics and collections. The compiler automatically converts between `int` and `Integer`—**autoboxing** inserts `Integer.valueOf(...)` to box a primitive into an object, and **unboxing** inserts `.intValue()` to pull the primitive back out.

## How it works

### Autoboxing, the `-128`..`127` cache, and why `==` lies

When you write `Integer a = 127;`, the compiler rewrites it to `Integer.valueOf(127)`. Inside `Integer.valueOf`, Java keeps a pre-built cache of `Integer` objects for every value from `-128` through `127`. So `a` and `b` both receive a reference to the **exact same** cached object on the heap, and `a == b` checks whether the two references point to the same address—`true`.

Now change the number to `128`. That sits outside `-128`..`127`, so `Integer.valueOf(128)` is *not* guaranteed to be cached (by default it allocates a new `Integer` each time, though a JVM flag like `-XX:AutoBoxCacheMax` can cache more). Now `c` and `d` hold two different heap addresses, so on a default JVM `c == d` returns `false` even though both hold `128`:

```java
Integer a = 127, b = 127;  // both point to cached Integer(127) -> a == b is true
Integer c = 128, d = 128;  // outside guaranteed -128..127 cache (false with default JVM settings)
c.equals(d);               // compares the inner int values -> true
```

And watch out for unboxing `null`: when you write `int total = marks + 2;`, Java compiles it to `marks.intValue() + 2`. If `marks` is `null`, calling `.intValue()` crashes immediately with `NullPointerException`. Always guard with `marks != null` first, or stick to primitive `int` whenever "missing" is not a valid state.

The same trap hits `.equals()`: `a.equals(b)` throws `NullPointerException` when `a` itself is `null`, because you are calling a method on a `null` reference. When either side may be `null`, use `java.util.Objects.equals(a, b)`, which returns `true` for two `null`s, `false` for one `null`, and otherwise calls `a.equals(b)`.

### `Integer.parseInt` vs `Integer.valueOf`

Both parse a `String` like `"86"` and both throw `NumberFormatException` on bad text like `"8a"`, but they hand back different types:

| | `Integer.parseInt("86")` | `Integer.valueOf("86")` |
| --- | --- | --- |
| Return type | Primitive `int` | `Integer` object (cached for `-128`..`127`) |
| When to use | Math/comparisons with no `null` | Collections, generics, or nullable fields |
| Invalid input (`"8a"`) | Throws `NumberFormatException` | Throws `NumberFormatException` |
| Common pitfall | Passing `null` (throws `NumberFormatException`) | Comparing result with `==` outside cache range |

If you are doing arithmetic or loop counters, stay with primitive `int` and `parseInt`—you avoid heap allocations and `NullPointerException` altogether. Reach for `Integer` and `valueOf` only when you genuinely need `null` or a generic collection, and always compare wrapper objects with `.equals()`.

## Example

First, `127` hits the guaranteed `Integer` cache (`==` is `true`), while `128` gets separate objects on default JVM settings (`==` is `false`, but this result is not guaranteed by the spec).

```java CacheCheck.java run
public class CacheCheck {
    public static void main(String[] args) {
        // valueOf caches -128 through 127; 128 is outside the guaranteed -128..127 cache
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
`a == b` prints `true` (`100` is cached), `c == d` prints `false` on default JVM settings (`200` is outside the guaranteed cache, so it usually gets distinct objects; a larger `-XX:AutoBoxCacheMax` could make it `true`), and `c.equals(d)` prints `true` (numeric values match).
:::

## Common mistakes

- Comparing two `Integer` objects with `==` instead of `.equals()`: only `-128`..`127` is guaranteed to be cached, so `==` can fail on larger IDs on default JVM settings (and even if `-XX:AutoBoxCacheMax` caches a larger range and makes `==` return `true`, you must never rely on it).
- Unboxing a `null` wrapper in an expression like `marks + 1` or `int x = map.get("missing")` (maps are covered in chapter 31; `get` returns `null` for a missing key), which throws `NullPointerException`.
- Calling `a.equals(b)` when `a` may be `null`, which throws `NullPointerException`; use `Objects.equals(a, b)` instead.
- Using `Integer` everywhere for loop counters and local math instead of primitive `int`, paying unnecessary heap allocations and risking `NullPointerException`.
- Mixing up `Integer.parseInt` (returns primitive `int`) and `Integer.valueOf` (returns `Integer` object).

## Summary

- Wrapper classes (`Integer`, `Long`, `Double`) wrap primitives as nullable objects for generics and collections.
- `Integer.valueOf()` caches `-128` through `127`; outside that range caching is JVM-dependent (do not rely on `==`).
- Always compare wrapper values with `.equals()` (or `Objects.equals(a, b)` when `a` may be `null`), never `==`.
- Arithmetic on a `null` wrapper throws `NullPointerException` when Java unboxes it; check for `null` first.
- Use `Integer.parseInt` for primitive `int` and `Integer.valueOf` when you need an `Integer` object.

## Practice

1. Given `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;`, what do `a == b`, `c == d`, and `c.equals(d)` print?

:::answer
`true`, `false`, and `true` on default JVM settings. `127` is in the guaranteed cache (`==` is `true`), `128` is outside it so a default JVM creates separate objects (`==` is `false`, but not guaranteed), and `equals` compares values (`true`).
:::

2. Suppose `Integer marks = null;` and the next line is `int total = marks + 2;`. What happens at runtime, and how do you prevent it?

:::answer
It throws `NullPointerException` while unboxing `marks`. Check `if (marks != null)` first, or use a primitive `int` if absence isn't valid.
:::

## Interview Q&A

:::qa
Why is `==` `true` for `Integer` `127` and `false` for `128`?
---
`Integer a = 127` compiles to `Integer.valueOf(127)`, which returns a cached object for values in `-128`..`127`. The JLS only guarantees caching for `-128`..`127`; above `127` a default JVM allocates new objects so `==` is `false` (and caching may vary with JVM flags).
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

### Say this in the interview:

- "Generics and collections work with object references, so wrapper types like `Integer` and `Double` box primitive values."
- "`Integer.valueOf` is guaranteed by the JLS to cache `-128` to `127`, so `==` is only guaranteed inside `-128`..`127` (a JVM may cache more)—always compare wrappers with `.equals()`."
- "Unboxing a `null` wrapper into a primitive like `int x = count;` throws `NullPointerException`."
