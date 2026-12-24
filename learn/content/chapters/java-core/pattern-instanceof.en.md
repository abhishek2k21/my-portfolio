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

Here `value` holds `"Meera"`. Before checking the output, predict whether it prints `Meera` or takes the `else` branch.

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

Because `value` is a `String`, the pattern matches, binds `name` to that string, and prints `Meera`. No separate cast is needed, and `name` is scoped strictly to the `if` body.

The second program stores an `Integer` instead. Before looking at the output, predict whether it prints `Meera` or `other`.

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

Since `Integer.valueOf(4)` is not a `String`, the pattern fails and the `else` branch prints `other`. `name` is not in scope inside `else`, so the compiler rejects any reference to it there. Notice that `4` is not printed because the program only demonstrates type branching rather than using the integer value.

Try it yourself: if `value` is `null`, does the pattern evaluate to `true` or `false`, and why can you not use `name` inside the `else` branch?

:::answer
`null instanceof String name` evaluates to `false` without throwing `NullPointerException`, and no variable binding occurs. Inside the `else` branch, `name` is out of scope because the check did not prove that `value` is a `String`. In `OtherBind`, `value` is an `Integer` rather than `null`, so it prints `other`.
:::

## Common mistakes

- Assuming this feature was introduced in Java 17; it became final in Java 16 and is included in Java 17.
- Referencing `name` inside the `else` block, where the pattern match has already failed and the variable is out of scope.
- Writing a manual cast after a pattern check, which reintroduces the risk of a type mismatch.
- Expecting `null` to throw a `NullPointerException`; `null instanceof String name` simply evaluates to `false`.
- Claiming pattern `instanceof` is faster than the older `instanceof`—the real benefit is safety from removing the duplicate cast, not speed.

## Summary

- **Single-step check and bind.** `instanceof String name` tests the type and binds `name` in one operation when it matches.
- **Matching branch.** When `value` is `"Meera"`, the pattern succeeds and prints `Meera` without a separate cast.
- **Non-matching branch.** When `value` is an `Integer`, the pattern fails and the `else` branch prints `other`.
- **Tight scoping.** `name` is only in scope where the compiler knows `value` is a `String`, so it is unavailable in `else`.
- **Java 16 origin.** Finalized in Java 16 (March 2021) and included in the Java 17 LTS release, which is why Java 17 teams expect it.

The next chapter is Virtual threads, where `join` follows `startVirtualThread` and `main` prints `done`.

## Practice

1. What does `NameBind` print, and why is there no separate cast?

:::answer
It prints `Meera`. Because `value` is a `String`, the pattern binds `name` directly and the `if` body prints it. There is no separate `(String)` cast because the type check and variable binding happen in a single step, preventing any mismatch that could throw `ClassCastException`.
:::

2. Why does `OtherBind` print `other`, and why won't `name` compile inside the `else` branch?

:::answer
`Integer.valueOf(4)` is not a `String`, so the pattern fails and execution enters the `else` branch, printing `other`. `name` is out of scope there—the compiler rejects it because the check did not prove `value` is a `String`. The number `4` is never printed by this program.
:::

## Interview Q&A

:::qa
What does pattern instanceof do that the old cast approach does not?
---
With the older approach, you test the type with `instanceof` and write a separate cast afterward, which can throw `ClassCastException` at runtime if the two types ever disagree. `instanceof String name` combines the type check and variable binding into a single step. On `"Meera"`, `name` is bound and printed; on an `Integer`, the `else` branch prints `other` with no second cast needed.
:::

:::qa
Why is name not available in the else branch?
---
`name` is only in scope where the compiler can guarantee the pattern succeeded. Entering the `else` branch means the check failed and `value` was not proved to be a `String`, so the compiler rejects `name` there to keep the binding type-safe.
:::

:::qa
Is pattern matching for instanceof a Java 16 or Java 17 feature?
---
It was finalized in Java 16 (March 2021) and carried forward into Java 17 (September 2021 LTS). While Java 17 interviews commonly expect you to know it, the feature originated in Java 16 rather than 17.
:::

:::qa
How does pattern instanceof handle null, and is it faster than the old instanceof?
---
`null instanceof String name` evaluates to `false` without throwing `NullPointerException`, and `name` is never bound. Under the hood it performs the exact same type check as the older `instanceof`, so it is neither faster nor cheaper—its advantage is eliminating the redundant cast.
:::
