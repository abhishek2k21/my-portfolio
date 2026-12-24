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

With the older `instanceof`, you test the type on one line and write a separate cast on the next. If the test and the cast ever disagree, the cast can throw `ClassCastException` at runtime. Pattern matching tests the type and binds the variable in a single step, eliminating that mismatch. Java 17 jobs expect you to know this Java 16 feature because 17 is the LTS release that followed it. Where you'll see this in a real job: an `Object` field may or may not hold a `String`, and you want the typed variable to exist only inside the branch where the check succeeds.

## Definition

A pattern `instanceof` checks an object's type and binds a local variable if the check succeeds. The official English name is pattern matching for `instanceof`. It became final in Java 16 (March 2021) and is included in Java 17 (September 2021), which is an LTS release—so it originated in 16, not 17. Tiny example: when `value` is `"Meera"`, `value instanceof String name` binds `name` and prints `Meera`.

## How it works

### The test and the cast are one step

Older code writes `instanceof String` first and then casts with `(String) value`, repeating the type name a second time. If someone accidentally checks for `Integer` and still casts to `String`, the code compiles but throws `ClassCastException` at runtime. The pattern `instanceof String name` performs the type check and the binding together: when the check succeeds, `name` is already typed as `String`, and when it fails, the `if` body does not run. Because there is no second cast, the test and the cast can never disagree.

In the first program below, `value` holds `"Meera"`. Because that is a `String`, `name` is bound and `Meera` is printed. In the second program, `value` holds `Integer.valueOf(4)`, which is not a `String`, so the `else` branch runs and prints `other`. `name` is not in scope inside that `else` block—the compiler rejects it there because the test did not prove `value` is a `String`. Scoping keeps the binding safe so you cannot use a variable the check never produced.

### null does not bind

`null instanceof String name` evaluates to `false` without throwing `NullPointerException`, and the binding never happens. With a manual cast, `(String) null` succeeds and can cause a `NullPointerException` on a later method call, whereas with a pattern, `null` simply takes the failure branch. In the second program on this page, `value` is an `Integer` rather than `null`, so `other` comes from a real non-String object.

Under the hood, this performs the exact same type check as the older `instanceof`. The pattern does not make the check faster or cheaper; its benefit is safety, because it removes the manual cast that could drift out of sync with the test.

When refactoring an old cast to a pattern, the type in the pattern must match what the cast expected. If old code checked `Integer` and cast to `String`, that was already a bug, and the pattern prevents that mistake at compile time. In the `else` branch, you can test and bind a different type if needed, though our second program simply prints `other` so the failed branch is easy to see.

Java 17 teams expect this syntax because Java 17 includes all features finalized in Java 16. In an interview, state clearly that it was finalized in Java 16 and carried forward into the Java 17 LTS.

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
