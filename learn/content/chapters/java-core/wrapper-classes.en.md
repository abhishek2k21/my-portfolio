---
title: Wrapper Classes
slug: wrapper-classes
section: java-core
description: Integer is an object that holds an int. Autoboxing hides the conversion. == is true for 127 and false for 128 because of a cache. Use equals.
tags: [integer, autoboxing, cache]
template: concept
---

## Why it matters

A primitive `int` cannot be `null`, so a missing mark and a mark of `0` look identical. Whenever a fee service needs to represent "no amount yet," it needs an object, and `Integer` fills that role. The trap is comparing two `Integer` variables with `==`: two variables holding `127` point to the same cached object, while two holding `128` do not, and Java throws no exception to warn you. Interviewers ask about the cache, autoboxing, `parseInt` versus `valueOf`, and what happens when you unbox a `null`. Where you'll see this in a real job: an absent mark is stored as `null` and later added as if it were a number, crashing the request.

## Definition

A wrapper is an object that holds one primitive value, such as `Integer` holding an `int`. Autoboxing is the compiler automatically converting a bare `int` into an `Integer`, and unboxing is converting it back. Unlike an `int`, an `Integer` can be `null`.

Tiny example: with `Integer a = 127` and `Integer b = 127`, `a == b` is `true`, whereas the exact same code with `128` gives `false`.

## How it works

### Boxing and the cache

Writing `Integer a = 127` does not store a primitive; the compiler turns it into `Integer.valueOf(127)`. For values from `-128` through `127` inclusive, `valueOf` returns a pre-cached object instead of allocating a new one, so every `valueOf(127)` points to the same instance and `==` is `true`. Once you pass `128`, `valueOf(128)` allocates a fresh object each time, making `==` `false` even though `equals` is `true` for both pairs.

This cache exists purely as a performance optimization so tiny, frequently used numbers do not allocate objects on every line. It is not a guarantee that `==` compares numeric values. Never rely on the cache range in your logic, because changing a test value from `127` to `128` will silently flip a `==` check from `true` to `false` with no stack trace.

Unboxing works in the opposite direction: `int sum = a + 1` pulls the `int` out of the `Integer` object, adds `1`, and stores a primitive. If `a` is `null`, unboxing throws `NullPointerException` (not run here). To prevent that crash, check `a == null` before doing arithmetic, or stick to a primitive `int` whenever absence is impossible. Note that `null == null` is `true` and never throws—the crash happens during unboxing, not during the null check.

### parseInt and valueOf

`Integer.parseInt("86")` returns the primitive `86` without boxing, while `Integer.valueOf("86")` returns an `Integer` (cached here since `86` is within `-128` to `127`). Use `parseInt` when you need an `int` for math and the text is required, and use `valueOf` when you need an object. Both throw `NumberFormatException` on invalid text like `"8a"`, which is an unchecked failure that you should catch whenever the input comes from a user, as covered in the exceptions chapter.

On wrapper objects, `equals` compares the underlying numbers while `==` compares object references. Always compare two marks with `equals`—the same lesson as `String`, except here the cache tricks you into thinking `==` works until a number leaves `-128` to `127`.

| | int | Integer |
| --- | --- | --- |
| What it is | The primitive number | An object that holds that number |
| Syntax | `int n = 86;` | `Integer n = 86;` or `Integer.valueOf(86)` |
| When to use | Arithmetic, when a value is always present | Absence (null), or an API that wants an object |
| Performance or memory | The bits, no object | An object, cached from -128 to 127 |
| Common pitfall | Cannot represent "missing" | `==` is true for 127 and false for 128 |

Which one should you pick? Use `int` unless you need `null` or an object type, and whenever you hold an `Integer`, compare numbers with `equals` instead of `==`.

| | parseInt | valueOf |
| --- | --- | --- |
| What it is | Text to a primitive | Text or an int to an Integer |
| Syntax | `Integer.parseInt("86")` | `Integer.valueOf("86")` |
| When to use | You will add or compare as an int | You need the object, including null later |
| Performance or memory | No object | Cached inside -128 to 127 |
| Common pitfall | Unboxing a missing value later if you box the result yourself | `==` on the result outside the cache |

Which one should you pick? Choose `parseInt` for a number you plan to add or compare as a primitive, and `valueOf` when the target variable is an `Integer`. Neither method accepts a `null` string, so check for `null` before calling them.

Other wrapper classes such as `Long`, `Double`, and `Boolean` follow the same pattern, though `Double` has no small-value cache that makes `==` appear to work. Prefer `equals` for every wrapper type; our examples focus on `Integer` because its cache is the one interviewers ask about most.

## Example

`127` is cached by `Integer.valueOf`, while `128` is not. Predict the four boolean lines printed.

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

`a` and `b` both compile to `Integer.valueOf(127)`, which returns the same cached object, so `a == b` is `true`. By contrast, `128` is outside the `-128` to `127` cache, so `c` and `d` are two separate objects and `c == d` is `false`. Because `equals` compares the underlying `int` values, both `a.equals(b)` and `c.equals(d)` print `true`. Always use `equals` for comparing `Integer` values so a test doesn't pass on `127` and silently break on `128`.

In the next example, addition automatically unboxes `Integer` to `int`. Predict the output.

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

`marks + 2` unboxes `40` from the `Integer` object, adds `2`, and stores `42` in the primitive `int total`. If `marks` were `null`, unboxing would throw a `NullPointerException`, so always check `marks == null` before performing arithmetic on a nullable wrapper.

In the third example, `"86"` is parsed into both a primitive `int` and an `Integer` object. Predict both lines.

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

Both print `86`, though their types differ: `plain` is a primitive `int`, while `box` is an `Integer` (from the cache, since `86` is within `-128` to `127`). Passing invalid text such as `"8a"` to either method throws `NumberFormatException`, which should be caught when parsing user input.

Try it yourself. Given `Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200;`, what do `a == b`, `c == d`, and `c.equals(d)` print?

:::answer
`a == b` prints `true` because `100` is within `-128` to `127` and both variables point to the same cached `Integer` object. `c == d` prints `false` because `200` is outside the cache, so each assignment allocates a distinct object. `c.equals(d)` prints `true` because both objects hold the same numeric value (`200`).
:::

## Common mistakes

- Comparing two `Integer` objects with `==` because it happened to work for small numbers like `127`.
- Unboxing a `null` `Integer` in expressions like `marks + 1` without checking for `null` first, causing `NullPointerException`.
- Confusing the return types of `parseInt` (`int`) and `valueOf` (`Integer`).
- Using `Integer` for every local variable even when `null` is impossible; primitive `int` is simpler and avoids cache or null traps.
- Catching `NumberFormatException` and silently substituting `0`, which hides invalid user input.
- Assuming `Double` has the same small-value cache as `Integer`; always compare wrapper objects with `equals`.

## Summary

- **Object wrapper:** `Integer` wraps an `int` in an object that can also be `null`, whereas `int` cannot.
- **Integer cache:** `Integer.valueOf` caches values from `-128` through `127`; values outside that range allocate new objects.
- **Use `equals` for values:** `equals` compares numeric values reliably, whereas `==` compares object references.
- **Unboxing:** Arithmetic automatically extracts the primitive `int`, throwing `NullPointerException` if the wrapper is `null`.
- **Parsing strings:** `Integer.parseInt` returns a primitive `int`, while `Integer.valueOf` returns an `Integer`.

Next, you will learn how Exceptions handle runtime failures like invalid numbers (`NumberFormatException`) or `null` references cleanly instead of crashing the program.

## Practice

1. Given `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;`, what do `a == b`, `c == d`, and `c.equals(d)` print?

:::answer
`a == b` prints `true` because both share the cached `127` object. `c == d` prints `false` because `128` is outside the `-128` to `127` cache, so `c` and `d` are separate objects. `c.equals(d)` prints `true` because `equals` compares their numeric values (`128`).
:::

2. Suppose `Integer marks = null;` and the next line is `int total = marks + 2;`. What happens at runtime, and how do you prevent a crash when a mark is missing?

:::answer
It throws `NullPointerException` because `+` attempts to unbox `marks` into an `int`, and there is no value inside `null`. To prevent the crash, check `if (marks == null)` before doing arithmetic (or use a primitive `int` if a mark is always present).
:::

## Interview Q&A

:::qa
Why is `==` `true` for two `Integer` values of `127` and `false` for `128`?
---
`Integer a = 127;` compiles to `Integer.valueOf(127)`. Java caches `Integer` instances for values from `-128` through `127`, so `a` and `b` point to the exact same object and `a == b` is `true`. For `128`, `valueOf(128)` allocates a new `Integer` object each time, so `c == d` is `false`. Calling `equals` returns `true` in both cases because it compares the numeric values.
:::

:::qa
What are autoboxing and unboxing?
---
Autoboxing is the compiler automatically converting a primitive to its wrapper (`Integer marks = 40;` via `Integer.valueOf(40)`), and unboxing is converting a wrapper back to a primitive (`int total = marks + 2;`). Even though the syntax is automatic, you are still responsible for guarding against `null` before unboxing.
:::

:::qa
When should you use `Integer.parseInt` instead of `Integer.valueOf`?
---
Use `parseInt` when you need a primitive `int` for arithmetic and no `null` is involved. Use `valueOf` when you need an `Integer` object (for example, to store in a collection or represent a nullable value). Both throw `NumberFormatException` on non-numeric strings.
:::

:::qa
Why can an `Integer` be `null` while an `int` cannot?
---
An `int` stores raw numeric bits directly and has no extra state to represent "missing." An `Integer` is an object reference, which can point to `null` to indicate an absent value—at the cost of needing a `null` check before unboxing and `equals` for comparisons.
:::

:::qa
Should every numeric variable be an `Integer` just in case it is `null`?
---
No. Loop counters, array indices, and totals that always exist should stay primitive `int`s—they are lighter, cannot throw `NullPointerException` on unboxing, and compare directly with `==`. Reserve `Integer` for boundaries where absence is meaningful (like optional form fields or generics), and unbox once after a `null` check.
:::
