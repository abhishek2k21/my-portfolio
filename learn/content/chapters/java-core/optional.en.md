---
title: Optional
slug: optional
section: java-core
description: An Optional may hold a value or be empty, and you handle the empty case before you use the value.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

Traditionally, a missing name was represented as `null`, and the next line that called a method on it crashed far away from where the value was lost. `Optional` makes that absence explicit as a wrapper you have to unwrap safely. Interviewers frequently ask why calling `get()` directly is a bad habit and why `orElseGet()` delays work until it is actually needed. Where you'll see this in a real job: handling a missing student name by printing `"guest"` instead of crashing with a `NullPointerException`.

## Definition

An `Optional<T>` is a container that either holds a single non-null value or is empty. You must handle the empty case before using the value inside, using methods like `orElse` or `orElseGet`. `Optional.of` rejects `null` immediately, while `Optional.empty` represents a missing value. Tiny example: `Optional.of("Meera").orElse("guest")` returns `"Meera"`, while an empty `Optional` returns `"guest"`.

## How it works

### Present and missing

`Optional.of("Meera")` wraps `"Meera"`, so `orElse("guest")` sees the value and returns `"Meera"`. However, notice that `"guest"` is still evaluated and passed as an argument before `orElse` runs. That is fine for a cheap string literal, but wasteful if the fallback is a database lookup—which is what `orElseGet` solves.

`Optional.empty()` holds nothing, so `orElse("guest")` returns `"guest"`, and `orElseGet(() -> "guest")` invokes the `Supplier` lambda only because the box is empty. When a value is present, `orElseGet` never runs the lambda at all.

Calling `get()` on an empty `Optional` throws `NoSuchElementException`, so our examples avoid it. Even if you check `isPresent()` before `get()`, you are just rewriting a manual null check with extra steps. Prefer `orElse` for a simple constant fallback and `orElseGet` when computing the fallback does real work.

### What Optional is not

`Optional` is designed as a method return type for "this might be missing," not as a class field or a method parameter. If a field or parameter has type `Optional`, someone can still pass or store `null`, giving you two different ways to represent "missing." Return an `Optional` from lookups, rather than storing it in fields or accepting it as an argument unless a library requires it.

`Optional.of(null)` throws `NullPointerException` right away, catching the bug at the source instead of ten lines later. `Optional.ofNullable(null)` safely turns `null` into `Optional.empty()`, which is useful when wrapping legacy code that still returns `null`.

Avoid nesting `Optional<Optional<String>>`—flatten it at the boundary. Stream operations like `findFirst()` also return an `Optional` (covered in the streams chapter), and the same rule applies: handle the empty case instead of calling `get()` blindly.

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| What it is | A fallback value | A fallback you compute | The value, or a throw |
| Syntax | `orElse("guest")` | `orElseGet(() -> "guest")` | `get()` |
| When to use | A cheap constant | A lookup you can skip | Almost never in new code |
| Performance or memory | The argument is built first | The supplier runs only if empty | Throws if empty |
| Common pitfall | Building an expensive fallback always | Using it for a constant you already have | Calling it on empty |

A word you already have is `orElse`. Work you might skip is `orElseGet`. Leave `get` out of the happy path.

`map` on an optional changes the value if it is present. If it is empty, the result stays empty. `filter` can turn a present value into empty. They are the same words as streams, on one element. The sample only needs `orElse` and `orElseGet`.

## Example

One present name and one empty box. Guess three lines.

```java MissingName.java run
import java.util.Optional;

public class MissingName {
    public static void main(String[] args) {
        // empty stays empty until orElse
        System.out.println(Optional.of("Meera").orElse("guest"));
        Optional<String> missing = Optional.empty();
        System.out.println(missing.orElse("guest"));
        System.out.println(missing.orElseGet(() -> "guest"));
    }
}
```

**Expected output**

```output
Meera
guest
guest
```

The first line has a value. The guest fallback is ignored. The print is Meera. The second line is empty. `orElse` returns guest. The third line is the same empty box. The supplier runs and returns guest. If the box had held Meera, `orElseGet` would not have called the lambda. `get` is not in this program. An empty box would throw, and the build would fail.

A present value does not run the supplier. The result is the name inside.

```java PresentName.java run
import java.util.Optional;

public class PresentName {
    public static void main(String[] args) {
        // the supplier does not run when a value is present
        Optional<String> name = Optional.of("Meera");
        System.out.println(name.orElseGet(() -> "guest"));
    }
}
```

**Expected output**

```output
Meera
```

The box holds Meera. The lambda is not called. Guest is not printed. An empty box would make `orElseGet` return guest. `get` is still not in this program.

Try it yourself. `Optional.empty().orElse("guest")` versus `Optional.of("Meera").orElse("guest")`. Which one prints guest?

:::answer
The empty one prints guest. The one that holds Meera prints Meera. orElse looks inside first. The fallback is the second choice, not a replacement for a real name. of(null) is a different bug: it throws before orElse runs.
:::

## Common mistakes

- Calling `get` on an empty optional and treating the throw as normal control flow.
- Passing an expensive lookup to `orElse`, so it runs even when the value is present.
- Using `Optional` as a field and still allowing a null optional.
- `Optional.of(null)`, which throws at once.
- Returning null from a method whose type is `Optional`.
- A nested `Optional<Optional<String>>` instead of one empty box.

## Summary

- **Box.** `Optional` is present or empty. It is not a silent null.
- **of.** A real name goes in with `of`. Null is rejected there.
- **orElse.** A missing name becomes guest. A present name stays Meera.
- **orElseGet.** The supplier runs only when the box is empty.
- **get.** An empty box throws. Do not use `get` as the way you read.

Next, dates and times are `LocalDate` and `LocalTime`, built with `of`, not with the clock of the machine that runs the test.

## Practice

1. `Optional.of("Meera").orElse("guest")` and `Optional.empty().orElse("guest")`. What are the two results?

:::answer
Meera, then guest. The first box has a value, so the fallback is unused. The second box is empty, so orElse returns guest. Neither call throws. get on the empty box would throw NoSuchElementException, and this question does not call get.
:::

2. The box is empty. You have a supplier `() -> "guest"`. Does `orElseGet` call it, and what is printed?

:::answer
Yes, it calls the supplier, and the print is guest. orElseGet skips the supplier only when a value is already inside. An empty box has no value, so the lambda runs. If the box held Meera, the lambda would not run and the result would be Meera.
:::

## Interview Q&A

:::qa
Why not return null for a missing name?
---
The caller can forget the null check. The crash happens on the next method call, far from the lookup. Optional makes absence a value. The caller writes orElse or orElseGet at the point they decide the fallback. of(null) throws immediately, so a real null bug is not stored and forgotten. The type of the method tells you the name might be missing before you read the body.
:::

:::qa
What is the difference between orElse and orElseGet?
---
orElse takes a value. That value is created before the call, so an expensive fallback runs even when the box already holds Meera. orElseGet takes a Supplier. The lambda runs only when the box is empty. A constant word is fine with orElse. A lookup, a file read, or a new object belongs in orElseGet. Both return guest for an empty box in the sample.
:::

:::qa
Why does get throw?
---
get means "I know a value is here." On Optional.empty it throws NoSuchElementException. That is the same class of bug as calling a method on null, with a clearer type. isPresent followed by get works and repeats a null check. New code uses orElse, orElseGet, or map. The sample never calls get, because the empty box would fail the run.
:::

:::qa
Should a field be Optional?
---
Usually no. Optional is a return type. A field that is Optional can itself be null, so you have two missing states. A method argument that is Optional can also be null, so the caller has two ways to say absent. Return Optional from the lookup. Store the name, or store a plain null only at the edge where old code forces it, and wrap that null with ofNullable when you return.
:::

:::qa
When do you use ofNullable?
---
When an older method returns null for missing and you want an Optional at your boundary. ofNullable(null) is empty. ofNullable("Meera") holds Meera. of(null) throws NullPointerException and is the right call when null would mean a bug, not a missing student. Do not use ofNullable to hide a bug you should fix. Use it to translate a legacy null into the box this chapter teaches.
:::
