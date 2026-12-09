---
title: Optional
slug: optional
section: java-core
description: An Optional may hold a value or be empty, and you handle the empty case before you use the value.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

A missing name used to be `null`. The next line called a method on it. The crash arrived far from the place that lost the name. `Optional` makes the absence a value you have to open. Interviewers ask why `get` is a bad habit, and why `orElseGet` waits. Where you'll see this in a real job: a student name is missing, and the print must say guest instead of throwing.

## Definition

An `Optional<T>` may hold one value, or the value may be absent. You must handle the empty case before you use what is inside. `Optional.of` refuses null. `Optional.empty` is the missing case. You read it with `orElse` or `orElseGet`. This holder is called an Optional. Tiny example: `Optional.of("Meera").orElse("guest")` prints Meera. An empty optional prints guest.

## How it works

### Present and missing

`Optional.of("Meera")` holds Meera. `orElse("guest")` sees a value and returns it. The fallback string is still built. You passed it as an argument before `orElse` ran. For a word that is cheap, that is fine. For a database lookup, it is waste. The next method fixes that.

`Optional.empty()` holds nothing. `orElse("guest")` returns the fallback. `orElseGet(() -> "guest")` calls the supplier only when the box is empty. A present value never runs the lambda. The supplier is the `Supplier` from the functional-interfaces chapter. Here both paths print guest. This box is empty.

`get` on an empty optional throws `NoSuchElementException`. The sample does not call `get`. If you already checked `isPresent`, `get` works. You have written the null check again with extra steps. Prefer `orElse` when the fallback is a value. Prefer `orElseGet` when the fallback is work.

### What Optional is not

`Optional` is a return type for "maybe a name." It is a poor field. Every class then carries a box. A null field can still sneak in. It is a poor method argument. The caller can pass null instead of `Optional.empty`. You then have two ways to say missing. Return it. Do not store it. Do not take it unless a library forces you.

`Optional.of(null)` throws `NullPointerException` immediately. That is useful. The bug is at the call, not ten lines later. `Optional.ofNullable(null)` becomes empty. Use `of` when null is a bug. Use `ofNullable` when null is a real missing value from older code. The sample uses `of` for a known name. It uses `empty` for a known gap.

An optional of an optional is a mess. Flatten at the boundary. A stream's `findFirst` returns `Optional`. That belongs with streams. This chapter is the box itself. Do not print a stream's optional and then call `get` in a test that might be empty.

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
