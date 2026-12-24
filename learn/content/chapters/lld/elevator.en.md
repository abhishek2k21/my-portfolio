---
title: "One lift"
slug: elevator
section: lld
description: "Press 3 moves the floor from 0 to 3. Press 9 is a reject and the floor does not move. Direction is up, down, or stay."
tags: ["elevator", "shaft", "direction"]
code: java
template: concept
---

## Why it matters

Elevator interviews often jump straight into multi-lift scheduling before a single shaft even enforces its floor, legal range, and direction. If `press` sets the floor to `9` in a building that stops at `5`, every later scheduling decision runs on corrupted state. Interviewers specifically check where the floor sits after a rejected request. In real systems, the range check always runs before the assignment, and direction is derived on the fly rather than stored as a separate field that can go stale.

## Definition

A lift shaft only moves to floors within its valid bounds—known as the shaft range. In this program, the range is `0` through `5` inclusive; any target outside that range returns `reject` and leaves `floor` untouched.

As a quick example, `press(3)` returns `from 0 to 3`, `press(9)` returns `reject 9` while leaving the floor at `3`, and `call(1)` when already on floor `1` returns `stay 1 1` rather than an error.

## How it works

### The default floor is 0, and the check comes first

`ShaftLift.floor` is an `int` instance field that the constructor leaves unset. In Java, an instance `int` defaults to `0` (unlike a local variable, which must be assigned before use), so the first call starts from `0` without writing `floor = 0`.

Inside `press`, the guard `target < 0 || target > 5` runs first: if true, it returns `"reject " + target` immediately without touching `floor`; if false, it saves the current floor in `from`, updates `floor = target`, and returns `"from " + from + " to " + floor`. Running the check before the assignment guarantees an out-of-range target never corrupts `floor`—if you assigned first and checked afterward, `press(9)` would move the cabin to a nonexistent floor `9` while claiming to reject it.

In `main`, `press(3)` passes the range check and prints `from 0 to 3`, updating `floor` to `3`. Next, `press(9)` hits the reject branch and returns `reject 9` without modifying `floor`, so the cabin remains at `3`. Because the boundary check uses `< 0` and `> 5`, both `0` and `5` are legal, whereas `-1`, `6`, and `9` are rejected.

### Direction comes from the two numbers

`CallLift.call` runs the exact same range check first, then computes `dir` as a local string rather than a field: `"up"` when `target > floor`, `"down"` when `target < floor`, and `"stay"` when they are equal. After saving `from` and setting `floor = target`, it returns `dir + " " + from + " " + floor`.

Tracing `main`: starting at `0`, `call(4)` sees `4 > 0` and returns `up 0 4`; next, `call(1)` sees `1 < 4` and returns `down 4 1`; finally, `call(1)` sees `1 == 1` and returns `stay 1 1`. Pressing the floor the cabin is already on is not an error—`stay` simply reports a zero-floor move inside the legal range, whereas `reject` means the target is outside `0..5`.

Keeping direction as a local variable prevents it from becoming a second source of truth. If direction were stored as a field, a reject branch that forgot to clear it could leave `"up"` sitting in memory even though the cabin never moved. Computing it from `target` and `floor` on each call guarantees it can never disagree with `floor`.

### One shaft first, a scheduler later

Adding multiple lifts, request queues, or nearest-car dispatch only makes sense once a single shaft cannot jump to an invalid floor. This chapter focuses on that single-shaft invariant: `floor` is the sole stored state, valid targets are `0` through `5`, and direction is computed strictly for output.

`PressFloor` omits direction and prints `from ... to ...`, while `LiftCall` adds `up`, `down`, and `stay`. Both share the exact same range check and start at floor `0`, separated into two classes so the first example isolates rejection and the second isolates direction.

| | Inside the range | Outside the shaft |
| --- | --- | --- |
| What it is | The floor becomes the new target | The floor stays as it was |
| Syntax | `floor = target`, then from and to | `"reject "` plus the target |
| When to use | `0` through `5`, including `3` and `4` | `9`, or below `0` |
| Speed or memory | One compare, one assign | One compare, no assign |
| Common pitfall | Treating `stay` as an error | Assign first, then check, and the floor becomes `9` |

Assign when the check passes. Return `reject` and leave the floor when the check fails. Do not make direction a field.

## Example

The shaft starts at `0`. What will `press(3)` and `press(9)` say? Guess both lines before the output.

```java PressFloor.java run
class ShaftLift {
    int floor;

    String press(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        int from = floor;
        floor = target;
        return "from " + from + " to " + floor;
    }
}

public class PressFloor {
    public static void main(String[] args) {
        // Press floor 3 from the ground. Floor 9 is outside this shaft.
        ShaftLift lift = new ShaftLift();
        System.out.println(lift.press(3));
        System.out.println(lift.press(9));
    }
}
```

**Expected output**

```output
from 0 to 3
reject 9
```

`3` is inside the range. `from` is `0`, then the floor becomes `3`. `9` is `> 5`. The method returns. `floor = target` does not run. The floor stays `3`, even though the second line only says `reject 9`.

Now direction. `4`, then `1`, then `1` again. Guess the three lines before the output.

```java LiftCall.java run
class CallLift {
    int floor;

    String call(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        String dir = target > floor ? "up" : target < floor ? "down" : "stay";
        int from = floor;
        floor = target;
        return dir + " " + from + " " + floor;
    }
}

public class LiftCall {
    public static void main(String[] args) {
        // Up to 4, then down to 1. The same floor is a stay.
        CallLift lift = new CallLift();
        System.out.println(lift.call(4));
        System.out.println(lift.call(1));
        System.out.println(lift.call(1));
    }
}
```

**Expected output**

```output
up 0 4
down 4 1
stay 1 1
```

`4 > 0`, so `up`, then the floor is `4`. `1 < 4`, so `down`, then the floor is `1`. The third call is the same number. Neither up nor down. The line is `stay 1 1`. That is not a reject. `1` is inside the range.

Try it yourself. The floor is `3` and you `press(5)`. What is the line, and what floor does a later `press(9)` leave behind?

:::answer
`from 3 to 5`. `5` is not `> 5`, so the assign runs. After that, `press(9)` is `reject 9`. The assignment does not run. The floor stays `5`. It does not become `9`. `5` is the top and it is legal. `6` would be a reject.
:::

## Common mistakes

- Writing `floor = target` before the check, so `9` becomes the floor even though the line says reject.
- Keeping direction as a field and forgetting to update it on the reject path.
- Treating `stay` as an error. The same floor is inside the range.
- Treating `5` as outside. The check is `> 5`, not `>= 5`.
- Writing a scheduler for two lifts while one shaft still fails to stop `9`.

## Summary

- **Range.** Floors are `0` through `5`. An instance `int` starts at `0`.
- **Press 3.** `from 0 to 3` sets the floor to `3`. `press(9)` is `reject 9` and the floor stays `3`.
- **Check first.** The illegal branch never runs `floor = target`.
- **Direction.** `up`, `down`, and `stay` come from the two numbers. They are not fields.
- **Stay.** `call(1)` when the floor is `1` is `stay 1 1`. That is not a reject.

The next chapter is Splitwise, where a bill prints both the share and the remainder.

## Practice

1. What does `press(0)` return on a new `ShaftLift`? The floor is already `0`.

:::answer
`from 0 to 0`. `0` is not `< 0` and not `> 5`, so this is not a reject. `from` is `0` and the assign writes `0` again. This is the same floor, like stay, but `PressFloor` does not say the word `stay`. It says from and to. `LiftCall` says `stay 0 0` for this same case.
:::

2. What does `call(6)` do when the floor is `1`, and why is no direction computed?

:::answer
`reject 6`. `6 > 5`, so the method returns. The line that sets `dir` is after that, and it does not run. The floor stays `1`. Up, down, or stay are built only when the target is inside the range. A number outside is not a direction question.
:::

## Interview Q&A

:::qa
Why does the floor stay at 3 after a reject?
---
`press(3)` sets the floor to `3`, because `3` is inside the range. `press(9)` finds `target > 5` and returns `"reject 9"`. `floor = target` is not inside that if. If the assign came first, the floor would become `9` and the reject would be a lie. The building ends at `5`. An illegal target does not touch the field.
:::

:::qa
Why is direction not a field?
---
The word is built from the two numbers of this call. `target > floor` is up, `target < floor` is down, otherwise stay. That string is local. After the method, only `floor` remains. If direction were a field, the reject path could forget to update it and the word `up` could remain when the floor never moved. One fact, the floor, does not disagree with itself.
:::

:::qa
What is the difference between stay and reject?
---
`stay 1 1` means the target is inside the range and equal to the floor. The assign runs, and the number stays the same. That is not an error. `reject 9` means the target is outside `0` through `5`. The assign does not run at all. The user pressed the floor the cabin is already on, so stay. The user pressed a floor outside the building, so reject.
:::

:::qa
Why are 0 and 5 legal, and 9 is not?
---
The check is `target < 0 || target > 5`. Both comparisons are false for `0` and for `5`, so those values go inside. `5` is the top floor, not outside. `9` is `> 5`, so it is a reject. `-1` is also a reject, because it is less than `0`. The sample shows `9`. The end values are included because the operator is `>`, not `>=`.
:::
