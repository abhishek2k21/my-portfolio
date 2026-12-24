---
title: "Parallel Runs"
slug: parallel-runs
section: test-frameworks
description: "junit.jupiter.execution.parallel.enabled=true can run tests together. Each test stores its own result. A shared counter races."
tags: ["parallel", "junit", "result"]
code: none
template: concept
---

## Why it matters

A large test suite takes too long when tests run one after another, so teams turn on parallel execution. But if two parallel tests increment a shared counter, both can read the same value and overwrite each other—producing `2` on one run and `1` on the next. Interviewers ask where you configure parallel mode and why shared state breaks it, because on a real team each test keeps its own local result so another test can never corrupt it.

## Definition

Parallel execution allows JUnit to run multiple test methods concurrently instead of sequentially. Setting `junit.jupiter.execution.parallel.enabled=true` in `junit-platform.properties` enables this mode, while each test stores its own isolated result so a shared counter never introduces a race condition.

For example, `cardA` keeps `"a"` and `cardB` keeps `"b"` in local variables—neither touches the other even when both execute at the exact same time.

## How it works

### The property opens the mode

By default JUnit runs tests one after another. Parallel runs only when you ask for it. The request is one line in `src/test/resources/junit-platform.properties`.

```
junit.jupiter.execution.parallel.enabled=true
```

`true` enables parallel support, and pairing it with `junit.jupiter.execution.parallel.mode.default=concurrent` lets test methods actually execute concurrently—without that second line, `enabled=true` still runs methods sequentially because the default mode is `same_thread`. Place this file under `src/test/resources/` so it stays out of your production JAR and JUnit actually loads it; putting it in the wrong directory silently leaves tests sequential.

### A shared counter races

Imagine both tests increment a shared `static int counter`: on a single thread, the first write produces `1` and the second produces `2`. On two threads running together, both can read `0` at the same time and both write `1`—making the test pass or fail unpredictably with zero code changes, which is a classic race condition.

A shared counter fails because it sits in shared memory touched simultaneously by parallel threads. Even though JUnit creates a fresh class instance per test, `static` fields live outside the instance, so a new instance doesn't protect them. The simplest rule is to keep each test's result in a local variable inside that method, and reserve `@Execution(ExecutionMode.SAME_THREAD)` only for tests that genuinely must serialize around a shared resource.

### Each test keeps its own result

Inside `cardA`, `String result = "a"` is a local variable that `cardB` can never see or overwrite, and `assertEquals("a", result)` verifies that local value directly. Never pass a result from one test to another—in parallel mode, the second test may run before the first has even finished. Keeping results independent first is what makes parallel execution both fast and trustworthy.

| | Local result | Shared counter |
| --- | --- | --- |
| What it is | A variable inside the method | A `static int` that both tests change |
| Syntax | `String result = "a"` | `counter++` |
| When to use | Parallel mode is on | Not when two tests run together |
| Speed or memory | One small string, no lock | Two writes on one number |
| Common pitfall | Making the result static | Assuming the final number is always 2 |

Choose a local result, because in parallel mode that value stays safe from the other test. A shared counter sometimes shows 2 and sometimes shows 1.

`enabled=true` can make a suite faster, because the wait is no longer one line. Faster is real only when the tests do not touch each other's memory. A suite with a race is fast and also false. Keep the results apart first, then turn the property on.

## Example

The properties file and the test are below. The test starts no thread. It stores a result.

```
junit.jupiter.execution.parallel.enabled=true
junit.jupiter.execution.parallel.mode.default=concurrent
```

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class OwnResult {
    @Test
    void cardA() {
        String result = "a";
        assertEquals("a", result);
    }

    @Test
    void cardB() {
        String result = "b";
        assertEquals("b", result);
    }
}
```

`cardA` keeps only `"a"`. `cardB` keeps only `"b"`. Both are local. There is no static counter.

The lines below are a lesson sample. Guess which name is first.

```output
cardB: pass
cardA: pass
```

In the sample, `cardB` is first. Both pass, because each one looked at its own result. The next run can reverse the order. The results `"a"` and `"b"` do not reverse, because they are not shared. This is not a timing report from a company.

Try it yourself. Both methods will `++` one `static int counter` and expect a final value of 2. Why is that expect not solid in parallel mode?

:::answer
Two threads can read the old 0 and both can write 1. The final value can be 2 or 1. The test sometimes passes and sometimes fails, with no change to the rule in the body. A local string does not race, because the other method never sees it.
:::

## Common mistakes

- Changing a `static int counter` from two tests and always expecting 2.
- Turning parallel on and treating the order of `System.out` as proof.
- Putting the properties file in `src/main/resources`.
- Writing only `enabled=true` and forgetting `mode.default=concurrent`.
- Returning one test's result and handing it to the other test.

## Summary

- **Property.** `junit.jupiter.execution.parallel.enabled=true` opens parallel mode.
- **Mode.** `mode.default=concurrent` lets the methods run together.
- **Local result.** `cardA` keeps `"a"` and `cardB` keeps `"b"`.
- **Race.** A shared `counter++` is sometimes 2 and sometimes 1.
- **No print order.** Nothing here prints from a thread, because print order races.

The next chapter is TestNG. There `@Test(priority = 1, groups = "smoke")` sits on a method, and the difference from a JUnit tag shows up.

## Practice

1. Why do you write `mode.default` as `concurrent` after `enabled=true`?

:::answer
enabled true gives the runner permission for parallel. If the default mode is same_thread, the methods can still run one after another. concurrent lets the methods run together. Both lines live in junit-platform.properties under test resources. In the wrong folder the runner never sees the file.
:::

2. Why can the result in `cardA` not be changed by `cardB`?

:::answer
result is a local string. cardB cannot see that variable. assertEquals compares the string from that same method. A static counter breaks this protection, because static stays shared even when a new instance is built. This test has no static field.
:::

## Interview Q&A

:::qa
How do you turn parallel execution on in JUnit 5?
---
In src/test/resources/junit-platform.properties you write junit.jupiter.execution.parallel.enabled=true. To let methods run together you also write mode.default=concurrent. Without the second line the default can stay same_thread. The file lives in test resources, not in main resources. The runner reads that file when the tests run.
:::

:::qa
Why does a shared counter break in parallel mode?
---
Two tests increment one static int. Two threads can read the old value and both can write the same new value. The final number can be 2 or 1. The test sometimes passes and sometimes fails. JUnit builds a new instance for each test, but static sits outside that instance. The counter stays shared.
:::

:::qa
How do cardA and cardB keep their results apart?
---
Each method stores its own local string. cardA keeps "a" and assertEquals("a", result) compares that same string. cardB keeps "b". The other method cannot see the first string. Running together still does not turn "a" into "b". No Thread is started, and a print order is not the proof.
:::

:::qa
Why do you not return a test result to the other test?
---
If the other test stands on that return, parallel mode may not have produced the return yet. The order is something you can trust even less. The earlier rule still holds: one test does not read another test's result. A local assert stands on the value that method stored. A shared return is the same race the counter had.
:::
