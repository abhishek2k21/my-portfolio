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

127 is cached. 128 is not. Guess four lines.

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

`a` and `b` are both `valueOf(127)`, one cached object, so `==` is true. `c` and `d` are two objects that each hold 128, so `==` is false. `equals` is true both times because the numbers match. The fix for a mark check is `equals`. Changing the test from 127 to 128 without changing `==` to `equals` is how a green test becomes a red one.

Adding unboxes. Guess the line.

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

`marks + 2` takes the number out of the object, adds 2, and stores an `int`. The printed value is 42, a primitive, so there is no cache question on `total`. If `marks` were null, this line would throw. The fix is the null test before the plus. This program's `marks` is 40, so it does not throw.

Text to a number, two ways. Guess both lines.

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

Both lines look the same because printing an `Integer` prints the number. The types differ. `plain` is an `int`. `box` is an object, and 86 is inside the cache. `"8a"` would throw `NumberFormatException` from either call. That text is not run. Catch it when a person typed the string.

Try it yourself. `Integer a = 100; Integer b = 100; Integer c = 200; Integer d = 200;` What do `a == b`, `c == d`, and `c.equals(d)` print?

:::answer
a == b is true because 100 is inside -128 to 127 and both variables share the cached object. c == d is false because 200 is outside the cache and each valueOf allocates. c.equals(d) is true because the numbers match. Use equals when the question is the number.
:::

## Common mistakes

- Using `==` on two `Integer` variables because it worked for 127.
- Unboxing a null `Integer` in `marks + 1` and not expecting `NullPointerException`.
- Treating `parseInt` and `valueOf` as the same type. One is `int`, one is `Integer`.
- Using a wrapper for every local that is never null. An `int` is simpler and cannot surprise you with the cache.
- Catching the format error and continuing with 0, which hides a bad string the way an empty catch hides a fee.
- Assuming `Double` has the same cache trick. Compare wrappers with `equals`.

## Summary

- **The object.** `Integer` holds an `int` and can be null. An `int` cannot.
- **The cache.** `valueOf` reuses one object from -128 through 127. 128 is a new object every time.
- **equals.** It compares the number. `==` compares the object, which the cache makes look like a number check until it does not.
- **Unbox.** Arithmetic takes the number out. A null object throws.
- **Text.** `parseInt` returns an `int`. `valueOf` returns an `Integer`.

Next, a list that grows. The shelf on the library card was a fixed array. `ArrayList` is the type that adds a slot when you need one. The element type will be written in angle brackets.

## Practice

1. `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;` What do `a == b` and `c == d` print? What does `c.equals(d)` print?

:::answer
a == b prints true. Both are the cached object for 127. c == d prints false. 128 is outside the cache, so each assignment creates a new Integer. c.equals(d) prints true because both objects hold 128. A check that used == for marks would pass the 127 case and fail the 128 case with no exception.
:::

2. `Integer marks = null;` and the next line is `int total = marks + 2;` What happens? What is the fix if a missing mark should not crash?

:::answer
The line throws NullPointerException. The plus unboxes marks, and there is no int inside null. The fix is to test marks == null before the arithmetic and skip the add, or to keep an int when a mark is always present. Printing marks == null is safe and does not throw. The unbox is the crash.
:::

## Interview Q&A

:::qa
Why is == true for two Integer values of 127 and false for 128?
---
Integer a = 127 is compiled as Integer.valueOf(127). valueOf returns one cached object for every value from -128 through 127, so both variables point at that object and == is true. valueOf(128) allocates a new object on each call, so == is false even though both hold 128. equals is true in both cases because it compares the number. The cache is a memory choice. It is not a numeric comparison.
:::

:::qa
What is autoboxing?
---
The compiler inserts valueOf when you assign an int to an Integer, and it inserts the unbox when you use an Integer as an int. Integer marks = 40 and int total = marks + 2 are the two directions. You do not write the conversion. You are still responsible for null. Unboxing null throws NullPointerException. A primitive int cannot be null, which is why the crash appears only on the wrapper.
:::

:::qa
When do you choose parseInt instead of valueOf?
---
parseInt returns an int. Use it when you will do arithmetic and the text is required. valueOf returns an Integer, using the cache when the number is inside -128 to 127. Use it when the next variable is an object, including a value you might later set to null. Both throw NumberFormatException on text that is not a number. That exception is unchecked. Catch it when a person typed the text. Do not catch it and pretend the number was 0 unless 0 is an honest fallback you show the user.
:::

:::qa
Why can an Integer be null and an int cannot?
---
int is the bits of the number. There is no extra state for "missing". Integer is a reference. The reference can point at no object, which is null. That is why a missing mark is an Integer and a mark that is always present can stay an int. The cost of the object is the null you must test before you unbox. Adding a null Integer is the crash. Comparing it with == against another Integer is the cache trap. equals is the number check, after you know it is not null.
:::

:::qa
Should every number be an Integer so null is available?
---
No. A loop index, a count, and a total that always exists should be int. You cannot forget to unbox them, and == means numeric equality. Use Integer at the boundary where absence is real: a form field the student left blank, a column that allows null. Inside the calculation, unbox once after the null check and keep an int. The cache surprise lives only on the wrapper.
:::
