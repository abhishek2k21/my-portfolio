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

A long suite takes a long time one test after another, and people turn parallel mode on. A shared counter in that mode can keep two increments on one number, and the result is sometimes 2 and sometimes 1. An interviewer asks where you write the parallel property and why shared state breaks. Where you'll see this in a real job: each test keeps its own result variable, so another test does not change it, and this page does not start these tests.

## Definition

Parallel execution means JUnit can run several tests at the same time. The English name is parallel execution. In `junit-platform.properties`, `junit.jupiter.execution.parallel.enabled=true` opens this mode. Each test stores its own result. A shared counter changes one number between two tests, so it races. Tiny example: `cardA` keeps the string `"a"` and `cardB` keeps the string `"b"`. Neither one touches the other. A local string stays with the method that stored it, even when the runner calls both methods together.

## How it works

### The property opens the mode

By default JUnit runs tests one after another. Parallel runs only when you ask for it. The request is one line in `src/test/resources/junit-platform.properties`.

```
junit.jupiter.execution.parallel.enabled=true
```

`true` means the runner may offer tests in concurrent mode. A second line, `junit.jupiter.execution.parallel.mode.default=concurrent`, lets the methods actually run together. Without that second line, `enabled` can be `true` and the methods can still run one after another, because the default mode is `same_thread`. You read both lines together. A class-level mode is a different property. The question in this chapter is at method level: two `@Test` methods should not read each other's data.

This file lives in test resources so the production jar does not carry it. Put it in the wrong folder and the runner never sees it, and the suite keeps the old order. You think parallel is on, but the property never loaded.

### A shared counter races

One `static int counter` is changed by both tests. `cardA` does `counter++` and `cardB` does `counter++` too. On one thread the first write makes 1 and the second makes 2. On two threads both can read the old 0 and both can write 1. The final number can be 2 or 1. The test sometimes passes and sometimes fails, with no change to the code. That is a race. The order of prints races too. That is why the example does not call `new Thread` and does not write `System.out`. A print order is not proof, because the next run can swap the lines.

The counter is a poor store because it is joint memory for two tests. Parallel mode touches that memory at the same time. JUnit builds a new instance for each test, but `static` sits outside the instance. A new instance does not save the static counter. An instance field is safe only when the other test never reads it. The plain rule is this: keep the result in a local variable of that method.

### Each test keeps its own result

Inside `cardA`, `String result = "a"`. That is a local variable. `cardB` cannot see it. `assertEquals("a", result)` compares the string from that same method. `cardB` keeps its own `"b"`. If both run together, `"a"` still does not become `"b"`, because there is no shared place. The assert keeps expected first, as in the previous chapter. Here the expected value is the same value the method stored, so the test shows that the result is its own.

Do not return the result and hand it to the other test. If the other test stands on that return, parallel mode may not have produced the return yet. The rule from the earlier chapter still holds: one test does not read another test's result. Parallel makes that rule stricter, because the order is even less something you can trust.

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
