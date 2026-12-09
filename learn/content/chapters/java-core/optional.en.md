---
title: Optional
slug: optional
section: java-core
description: Optional is a box that may hold a value. orElse and orElseGet give a fallback. get on an empty box throws.
tags: [optional, null, orelse]
template: concept
---

## Why it matters

A missing name used to be `null`, and the next line called a method on it. The crash arrived far from the place that lost the name. `Optional` makes the absence a value you have to open. Interviewers ask why `get` is a bad habit and why `orElseGet` waits. Where you'll see this in a real job: a gate slip with no student name, and the printer must say guest instead of throwing.

## Definition

`Optional<T>` is a small holder. It is either empty or it contains one value. `Optional.of` refuses null. `Optional.empty` is the missing case. You read it with `orElse` or `orElseGet`, not by hoping the value is there.

Think of a closed envelope on the mess counter. It may hold a name card. You do not reach inside with your eyes shut. You ask for the name, and you already decided the word to print when the envelope is empty.

Tiny example: `Optional.of("Meera").orElse("guest")` prints Meera. An empty optional prints guest.

## How it works

### Present and missing

`Optional.of("Meera")` holds Meera. `orElse("guest")` sees a value and returns it. The fallback string is still built, because you passed it as an argument before `orElse` ran. For a word that is cheap, that is fine. For a database lookup, it is waste. That is the next method.

`Optional.empty()` holds nothing. `orElse("guest")` returns the fallback. `orElseGet(() -> "guest")` calls the supplier only when the box is empty. A present value never runs the lambda. The supplier is the `Supplier` from the functional-interfaces chapter. Here both paths print guest, because this box is empty.

`get` on an empty optional throws `NoSuchElementException`. The sample does not call `get`. If you already checked `isPresent`, `get` works, and you have written the null check again with extra steps. Prefer `orElse` when the fallback is a value, and `orElseGet` when the fallback is work.

### What Optional is not

`Optional` is a return type for "maybe a name." It is a poor field, because every class then carries a box, and a null field can still sneak in. It is a poor method argument, because the caller can pass null instead of `Optional.empty`, and you have two ways to say missing. Return it. Do not store it. Do not take it unless a library forces you.

`Optional.of(null)` throws `NullPointerException` immediately. That is useful. The bug is at the call, not ten lines later. `Optional.ofNullable(null)` becomes empty. Use `of` when null is a bug. Use `ofNullable` when null is a real missing value from older code. The sample uses `of` for a known name and `empty` for a known gap.

An optional of optional is a mess. Flatten at the boundary. A stream's `findFirst` returns `Optional` and belongs with streams. This chapter is the box itself. Do not print a stream's optional and then call `get` in a test that might be empty.

| | orElse | orElseGet | get |
| --- | --- | --- | --- |
| What it is | A fallback value | A fallback you compute | The value, or a throw |
| Syntax | `orElse("guest")` | `orElseGet(() -> "guest")` | `get()` |
| When to use | A cheap constant | A lookup you can skip | Almost never in new code |
| Performance or memory | The argument is built first | The supplier runs only if empty | Throws if empty |
| Common pitfall | Building an expensive fallback always | Using it for a constant you already have | Calling it on empty |

Which one should you pick? A word you already have is `orElse`. Work you might skip is `orElseGet`. Leave `get` out of the happy path.

`map` on an optional changes the value if it is present and stays empty if it is not. `filter` can turn a present value into empty. They are the same words as streams, on one element. The sample only needs `orElse` and `orElseGet`.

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

The first line has a value, so the guest fallback is ignored. The second line is empty, so `orElse` returns guest. The third line is the same empty box. The supplier runs and returns guest. If the box had held Meera, `orElseGet` would not have called the lambda. `get` is not in this program, because an empty box would throw and the build would fail.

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

The box holds Meera, so the lambda is not called and guest is not printed. An empty box would make `orElseGet` return guest. `get` is still not in this program.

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
The caller can forget the null check, and the crash happens on the next method call, far from the lookup. Optional makes absence a value. The caller writes orElse or orElseGet at the point they decide the fallback. of(null) throws immediately, so a real null bug is not stored and forgotten. The type of the method tells you the name might be missing before you read the body.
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
