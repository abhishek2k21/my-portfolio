---
title: Wrapper Classes
slug: wrapper-classes
section: java-core
description: Integer is an object that holds an int. Autoboxing hides the conversion. == is true for 127 and false for 128 because of a cache. Use equals.
tags: [integer, autoboxing, cache]
template: concept
---

## Why it matters

An `int` cannot be null, so a missing mark and a mark of 0 look the same. A fee service that must say "no amount yet" needs an object. `Integer` is that object. The trap is `==`. Two variables that both hold 127 can be the same object, and two that both hold 128 are not, with no exception. Interviewers want the cache, autoboxing, `parseInt` versus `valueOf`, and the null that crashes when you unbox it. Where you'll see this in a real job: a mark that is absent, stored as null, and then added as if it were a number.

## Definition

A wrapper is an object that holds one primitive. `Integer` holds an `int`. Autoboxing is the compiler turning a bare `int` into an `Integer`, and unboxing is the reverse.

Think of a coin in an envelope. The coin is the `int`. The envelope is the `Integer`. You can have no envelope, which is null. You cannot have a coin that is null. Opening a missing envelope to add the coin is the crash.

Tiny example: `Integer a = 127` and `Integer b = 127` make `a == b` true. The same lines with 128 make it false.

## How it works

### Boxing and the cache

`Integer a = 127` is not a primitive slot. The compiler writes `Integer.valueOf(127)`. `valueOf` does not always allocate. For values from -128 through 127 inclusive, it returns a cached object. Every `valueOf(127)` in the program is the same object, so `==` is true. `valueOf(128)` allocates a new object each time, so two variables that both hold 128 are two objects and `==` is false. The numbers are equal either way. `equals` walks the value and is true for both pairs.

The cache exists so tiny numbers, the ones programs use constantly, are not a new object on every line. It is a performance choice, not a promise that `==` compares numbers. The range is part of the language for `Integer`. Do not depend on it. A future reader who changes 127 to 128 will see a test flip from true to false and no stack trace.

Unboxing is the other direction. `int sum = a + 1` opens the envelope, adds 1, and stores a primitive. `a` was 127, so `sum` is 128. If `a` is null, the open throws `NullPointerException`. That program is not run here. The fix is to test `a == null` before the arithmetic, or to keep a primitive when absence is impossible. `null == null` is true and does not throw. The throw is the unbox, not the null check.

### parseInt and valueOf

`Integer.parseInt("86")` returns the primitive `86`. It does not box. `Integer.valueOf("86")` returns an `Integer`, and 86 is inside the cache, so it is a cached object. Use `parseInt` when you need an `int` for arithmetic and the text must be present. Use `valueOf` when you need the object. Both throw `NumberFormatException` on `"8a"`. That failure is unchecked. This chapter does not run the bad text. Catch it when the text comes from a person, which is the exceptions chapter.

`equals` on the objects compares the numbers. `==` compares the envelopes. A login-style check on two marks must use `equals`, the same lesson as `String`, for a different reason: the cache makes `==` look right until the number leaves -128 to 127.

| | int | Integer |
| --- | --- | --- |
| What it is | The primitive number | An object that holds that number |
| Syntax | `int n = 86;` | `Integer n = 86;` or `Integer.valueOf(86)` |
| When to use | Arithmetic, when a value is always present | Absence (null), or an API that wants an object |
| Performance or memory | The bits, no object | An object, cached from -128 to 127 |
| Common pitfall | Cannot represent "missing" | `==` is true for 127 and false for 128 |

Which one should you pick? Use `int` unless you need null or an object. When you do hold an `Integer`, compare with `equals`. Do not use `==` to ask whether the numbers match.

| | parseInt | valueOf |
| --- | --- | --- |
| What it is | Text to a primitive | Text or an int to an Integer |
| Syntax | `Integer.parseInt("86")` | `Integer.valueOf("86")` |
| When to use | You will add or compare as an int | You need the object, including null later |
| Performance or memory | No object | Cached inside -128 to 127 |
| Common pitfall | Unboxing a missing value later if you box the result yourself | `==` on the result outside the cache |

Which one should you pick? `parseInt` for a number you will add. `valueOf` when the next holder is an `Integer`. Neither accepts a null string. Check that before you call.

Other wrappers follow the same shape: `Long`, `Double`, `Boolean`. `Double` has no small-integer cache that makes `==` safe. Prefer `equals` for every wrapper. The programs stay on `Integer` because that is the cache people are asked about.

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

`marks + 2` opens the envelope, adds 2, and stores an `int`. The printed value is 42, a primitive, so there is no cache question on `total`. If `marks` were null, this line would throw. The fix is the null test before the plus. This program's `marks` is 40, so it does not throw.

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

- **The envelope.** `Integer` holds an `int` and can be null. An `int` cannot.
- **The cache.** `valueOf` reuses one object from -128 through 127. 128 is a new object every time.
- **equals.** It compares the number. `==` compares the object, which the cache makes look like a number check until it does not.
- **Unbox.** Arithmetic opens the envelope. A null envelope throws.
- **Text.** `parseInt` returns an `int`. `valueOf` returns an `Integer`.

Next, a list that grows. The shelf on the library card was a fixed array. `ArrayList` is the type that adds a slot when you need one, and the element type will be written in angle brackets.

## Practice

1. `Integer a = 127; Integer b = 127; Integer c = 128; Integer d = 128;` What do `a == b` and `c == d` print, and what does `c.equals(d)` print?

:::answer
a == b prints true. Both are the cached object for 127. c == d prints false. 128 is outside the cache, so each assignment creates a new Integer. c.equals(d) prints true because both objects hold 128. A check that used == for marks would pass the 127 case and fail the 128 case with no exception.
:::

2. `Integer marks = null;` and the next line is `int total = marks + 2;` What happens, and what is the fix if a missing mark should not crash?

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
