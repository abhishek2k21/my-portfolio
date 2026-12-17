---
title: "Pattern instanceof"
slug: pattern-instanceof
section: java-core
description: "instanceof String name tests the type and binds name. A String prints Meera."
tags: ["instanceof", "pattern", "java-16"]
code: java
template: concept
---

## Why it matters

The old `instanceof` tests the type, and a separate cast writes that type again. If the test and the cast disagree, the cast can throw `ClassCastException`. A pattern tests and binds the name in one step. A Java 17 job expects this Java 16 feature, because 17 is the LTS after that release. Where you'll see this in a real job: an `Object` field is sometimes a `String` and sometimes not, and the name exists only inside the successful test.

## Definition

A pattern `instanceof` tests the type and binds a variable when the test succeeds. The English name is pattern matching for `instanceof`. It became final in Java 16, March 2021. Java 17, September 2021, is an LTS and includes this feature. The feature was not born in Java 17. The binding is the new part of the old test. Tiny example: when the value is `"Meera"`, `instanceof String name` binds `name` and the print is `Meera`.

## How it works

### The test and the cast are one step

Old code writes `instanceof String` first and then casts with `(String) value`. The cast writes the type a second time. If the test says `Integer` and the cast stays `String`, the program can compile and throw `ClassCastException` at run time. The pattern `instanceof String name` does the test and the binding together. When the test succeeds, `name` is that `String`. When the test fails, the `if` body does not run. There is no second cast, so the fight between the test and the cast ends.

The first program holds the value `"Meera"`. That is a `String`, so `name` is bound and the print is `Meera`. The second program holds `Integer.valueOf(4)`. That is not a `String`, so `else` runs and the print is `other`. `name` is not in scope in that `else`. The compiler rejects it there, because the test did not prove a `String`. Scope is what makes the binding safe. You cannot use a name the test did not give you.

### null does not bind

`null instanceof String name` is false. The test does not throw `NullPointerException`. The binding never happens, so a call on `name` is never reached. In the old cast, treating `null` as a `String` is a different question, because a cast allows `null` and a later call falls over. On the pattern, null is a straight failure branch. The second program on this page is not null. It is an `Integer`, so `other` comes from a real object.

This type test is the same test the old `instanceof` did. The pattern does not make it faster, and it does not make it cheaper. It removes the second cast, which could disagree with the test. The reason is safety, not speed. Giving an `Integer` a `String` name would be wrong. `else` blocks that wrong binding.

When you replace an old cast with a pattern, the test has to be the type the cast was. If old code checked for `Integer` and then cast to `String`, that was a bug. The pattern does not let you write that second cast, so the disagreement stops at compile time. New code can bind a different name in the `else`. The second program on this page prints `other` directly, so the failed branch shows up without a second name. The number `4` does not print in that branch.

A Java 17 job recognizes this syntax because Java 17 contains the final tools from Java 16. In an interview, say the date Java 16. Do not call Java 17 the birth date of this feature. Java 17 is the LTS, so a job on that JDK runs this code.

| | Pattern `instanceof` | `instanceof` plus a separate cast |
| --- | --- | --- |
| What it is | Test and binding in one step | The test on one line, the cast on the next |
| Syntax | `instanceof String name` | `instanceof String` then `(String) value` |
| When you use it | The name is needed only inside the successful test | Old code that has not moved to the pattern yet |
| Speed or memory | The same type test. Not faster or cheaper. No second cast | The same type test, plus a cast that can disagree |
| Common pitfall | Using `name` in the `else` | A test for `Integer` and a cast to `String` |

Which one should you pick? Pick the pattern in new code, because the name exists only when the test succeeds. Leave the old cast only where the test and the cast can still drift apart.

## Example

The value is `"Meera"`. Before you look at the output, guess whether the print is `Meera` or the `else` runs.

```java NameBind.java run
public class NameBind {
    public static void main(String[] args) {
        // instanceof binds the name when the value is a String
        Object value = "Meera";
        if (value instanceof String name) {
            System.out.println(name);
        }
    }
}
```

**Expected output**

```output
Meera
```

`value` is a `String`, so the pattern succeeds. `name` is bound to that string. The print is `Meera`. There is no separate cast. `name` exists only in the `if` body.

The second program holds an `Integer`. Before you look at the output, guess whether the line is `Meera` or `other`.

```java OtherBind.java run
public class OtherBind {
    public static void main(String[] args) {
        // an Integer is not a String, so the else prints other
        Object value = Integer.valueOf(4);
        if (value instanceof String name) {
            System.out.println(name);
        } else {
            System.out.println("other");
        }
    }
}
```

**Expected output**

```output
other
```

`Integer.valueOf(4)` is an `Integer` object. It is not a `String`, so the pattern fails. `else` prints `other`. `name` does not exist in the `else`. The compiler does not let that name run there. The number `4` does not print, because this program shows the type difference, not a calculation on the value.

Try it yourself. If `value` is null, is the pattern true or false, and why can you not write `name` in the `else`?

:::answer
`null instanceof String name` is false. The test does not throw `NullPointerException`, and the binding never happens. In the `else`, `name` is out of scope, because the test did not prove a `String`. `OtherBind` is not null. It is an `Integer` and it prints `other`.
:::

## Common mistakes

- Calling this feature a Java 17 birth. It became final in Java 16, and Java 17 includes it.
- Using `name` in the `else`. The test has already failed there.
- Writing a separate cast after the test, which can disagree with the pattern.
- Expecting `NullPointerException` on `null`. The pattern is false for null.
- Calling this test faster than the old `instanceof`. The reason is removing the second cast.

## Summary

- **One step.** `instanceof String name` tests the type and binds `name` when it succeeds.
- **Meera.** When the value is `"Meera"`, the print is `Meera`, with no separate cast.
- **other.** When the value is an `Integer`, the pattern fails and the print is `other`.
- **Scope.** `name` exists only where the compiler knows there is a `String`. The `else` has no name.
- **Java 16.** The feature became final in March 2021. A Java 17 job expects it because that LTS comes after.

The next chapter is Virtual threads, where `join` follows `startVirtualThread` and `main` prints `done`.

## Practice

1. What does `NameBind` print, and where did the separate cast go?

:::answer
The print is `Meera`. The value is a `String`, so the pattern binds `name` and the body prints it. There is no separate `(String)` cast. The test and the binding are one step, so a cast cannot disagree with the test and throw `ClassCastException`.
:::

2. Why does `OtherBind` print `other`, and why will `name` not run in the `else`?

:::answer
`Integer.valueOf(4)` is not a `String`, so the pattern fails and `else` prints `other`. `name` is out of scope in that branch. The compiler rejects it, because the test did not prove a `String`. The number `4` is not this program's output.
:::

## Interview Q&A

:::qa
What does a pattern instanceof do that the old cast does not?
---
Old code writes a separate cast after instanceof. If the test and the cast disagree, ClassCastException can arrive at run time. instanceof String name does the test and the binding in one step. On Meera, name is bound and the print is Meera. On an Integer, else prints other. There is no second cast.
:::

:::qa
Why is name not available in the else?
---
name is in scope only where the compiler knows the test succeeded. else means the test failed, so a String was not proved. The compiler rejects name in that branch. That scope is what keeps the binding safe. You cannot read a name the test never gave you.
:::

:::qa
Is this a Java 16 feature or a Java 17 feature?
---
Pattern matching for instanceof became final in Java 16, March 2021. Java 17, September 2021, is an LTS and includes the feature, because 17 comes after that release. The feature was not born in 17. A Java 17 job expects this syntax. In an interview, say the final date is Java 16.
:::

:::qa
What is accurate to say about null and about speed?
---
null instanceof String name is false. The test does not throw NullPointerException, and the binding never happens. This is the same type test the old instanceof did. The pattern does not make it faster or cheaper. It removes the second cast. The reason is that the test and the name stay together, not speed.
:::
