---
title: "Flaky Tests"
slug: flaky-tests
section: ui-automation
description: "A flaky test passes and fails with no product change. The usual causes are a fixed sleep, an animation, or shared data. Read the failure first."
tags: ["flaky", "shared-data", "sleep"]
code: java
template: concept
---

## Why it matters

When the same build passes once and fails once, the product did not change and the check did. A fixed sleep, an animation, and shared data are three usual causes. An interviewer asks why a green rerun does not prove the product is fine. Where you'll see this in a real job, two checks add to one shared counter and the second check fails. No browser starts in this chapter, and you read the failure before you rerun.

## Definition

A flaky test is a check that passes and fails with no product change. That wobble is what English calls flaky. The product stays the same. Whatever moves outside the check is what changes the result.

A small example is a shared counter. Two checks each add one, the total becomes 2, and the print is `fail` because the expected value was 1. When each check keeps its own number, the print is `pass` then `pass`. No browser starts.

## How it works

### The product did not change

The first test of a flake is this: the build is the same, the code is the same, and the result is different. If the product had changed, both runs would show the new bug, or the check would pass every time after the fix. Here one run fails and the next passes, with no commit in between. That means the check trusted something else. That something was not the product. No browser starts in this chapter. The numbers are in the source. There is no command output. The print is fixed, so the model itself is not flaky.

There are three usual causes. A fixed sleep is sometimes long enough and sometimes not. In an animation the element is visible but still moving, so the click lands on the old spot. In shared data two checks use one number, one row, or one coupon. The first check changes it. The second still expects the old value and fails. In all three the product can stay the same.

### Why the shared counter fails

The first program starts `shared` at 0. The first check adds 1. The second check adds 1 again. The total is 2. The check wanted the number to be 1 after the add, the way a single check would. `shared == 1` is false, so the print is `fail`. The product changed nothing. The second add changed the data. That is the flake, without a clock, so you can count it.

If you rerun at once and the counter happens to reset, the print can be pass. That green does not prove the product is fine. It shows that the data was clean on this run. The earlier fail was still true. It said two checks were sharing one number. A green rerun does not erase that sentence. Say it this way: a rerun that goes green does not prove the product is fine.

### Read the failure first

Read the fail line before you rerun. Here the line is `fail` and the reason is a total of 2. If you clear the print and run again, the 2 is gone. The log only has the new pass. The ticket gets closed. The same share comes back the next day. Reading is cheap. A rerun is expensive when the reason was never written down.

The second program shows a value of its own. Inside `check`, `own` starts at 0, adds 1, and matches 1. Each call has a new local. The first call is `pass`. The second call is `pass` too, because it does not see the first value. The two checks no longer share. The product is still the same. The difference is the scope of the data. The shared field lived outside the method. The own field lives inside the method.

### Sleep and animation are flakes too

A fixed sleep is a flake because the machine's speed is not the same on every run. Sometimes the element arrives during the sleep and the check passes. Sometimes it arrives later and the check fails. The product did not change. In an animation the button is visible but still sliding. The click hits a box that is now empty. Sometimes the animation has already finished and the click lands. Then it is green. Again, green does not prove the product is fine.

This lesson's program does not show those two with a clock, because a clock can move on every run. The shared counter shows the same point with fixed numbers. Write the cause: sleep, animation, or shared data. Then remove that cause. Look at a rerun after that, not before. No browser starts. There is no sleep call here.

| | Shared counter | Own value |
| --- | --- | --- |
| What it is | Two checks add to one int | Each check keeps a local |
| Syntax | `shared = shared + 1` twice | `own = 0` inside the method |
| When to use | To show the fail in this lesson | When each check should stand alone |
| Speed or memory | One int, but the total is 2 and it fails | One int per call, and both pass |
| Common pitfall | Treating a green rerun as proof about the product | Leaving the field outside the method |

Pick an own value when two checks must not change each other's data. The shared counter fails in this lesson. A rerun that goes green does not prove the product is fine.

## Example

The first program adds twice on one counter. Guess the print before you read it.

```java SharedCount.java run
public class SharedCount {
    public static void main(String[] args) {
        // two checks add to one shared counter, so the expected 1 fails
        int shared = 0;
        shared = shared + 1;
        shared = shared + 1;
        if (shared == 1) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
fail
```

After two adds, `shared` is 2. The expected value was 1, so the print is `fail`. The product did not change. The data was shared. No browser started. This is not command output.

The second program gives each check its own number. Guess both lines before you read them.

```java OwnCount.java run
public class OwnCount {
    static String check() {
        int own = 0;
        own = own + 1;
        if (own == 1) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // each check keeps its own value, so both pass
        System.out.println(check());
        System.out.println(check());
    }
}
```

**Expected output**

```output
pass
pass
```

Each call starts `own` at 0 and takes it to 1. Both lines are `pass`. The first call does not touch the second. No browser starts. This is the fix for the shared counter, not a rerun.

Try it yourself. Add three checks on the shared counter, and keep the expected value at 1. What prints?

:::answer
`fail`. Three adds make a total of 3, and 3 is never 1. More checks push the share further away. The fix is that each check keeps its own number. One green rerun does not prove that total is fine.
:::

## Common mistakes

- Rerunning at once without reading the failure.
- Treating a green rerun as proof that the product is fine.
- Treating a fixed sleep as the cure for a flake. It is a cause.
- Leaving two checks on one counter, one row, or one coupon.
- Clicking during an animation and calling the motion a product bug.

## Summary

- **Flaky.** The check passes and fails with no product change.
- **Three causes.** A fixed sleep, an animation, and shared data. The program shows shared data.
- **Fail.** Two checks add to one counter, the total is 2, and the print is `fail`.
- **Own value.** Each check keeps its own 1, so the print is `pass` then `pass`.
- **Rerun.** A rerun that goes green does not prove the product is fine. Read the failure first.

The next chapter is Cross-Browser Checks. There the same case is written against several browser names.

## Practice

1. Two checks each add one to a shared counter, and the expected value is 1. What is the result, and why is the product not at fault?

:::answer
The print is `fail`, because the total is 2. The product did not change. The second check added one more on top of the first value. A green rerun can show pass when the counter resets. That does not prove the product is fine.
:::

2. Each check starts its own `own` at 0. What do two calls print?

:::answer
`pass` then `pass`. Each call's local reaches 1 and matches 1. The second call does not see the first number. That is the fix for the share. No browser starts.
:::

## Interview Q&A

:::qa
What is a flaky test?
---
A flaky test is a check that passes and fails with no product change. The build and the code stay the same. The result changes because the check trusted a sleep, an animation, or shared data. The product is at fault when every run shows the same fail. One wobble is still only a suspect flake.
:::

:::qa
Why does the shared counter fail?
---
Two checks each add one to the same int. After the first, the number is 1. The second makes it 2. The check wanted 1, so the print is fail. When each check keeps its own local, both pass. The product is the same in both programs. The difference is the scope of the data.
:::

:::qa
Why does a green rerun not prove the product is fine?
---
A green rerun only says the check passed on this run. It does not erase the earlier fail. The counter may have reset, the animation may have stopped this time, or the sleep may have been long enough this time. Read the fail line first and write the cause. Look at a rerun after that. Do not treat it as proof.
:::

:::qa
Why are a fixed sleep and an animation flakes?
---
The machine's speed is not the same on every run, so a fixed sleep sometimes catches the element and sometimes does not. In an animation the button is visible but still moving, and the click lands on the old spot. Sometimes the click lands. In both, the product can stay the same. This lesson's program does not run a clock. The shared counter shows the same point with fixed numbers.
:::
