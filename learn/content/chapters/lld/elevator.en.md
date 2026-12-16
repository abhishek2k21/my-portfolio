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

An elevator interview turns into a scheduler too fast, before one shaft has a floor, a legal range, and a direction for this call. If press sets the floor to `9` when the building ends at `5`, every later schedule runs on a lie. An interviewer asks where the floor is after a reject. Where you'll see this in a real job: the range check happens before the assignment. Direction is not a separate field that an update can forget.

## Definition

A shaft moves only to floors inside its range. The English term for this bound is the shaft range. In this program the range is `0` through `5`, and both ends count. A target outside that range is `reject`, and `floor` is not assigned.

Tiny example: `press(3)` returns `from 0 to 3`. `press(9)` returns `reject 9`. The floor stays at `3`. `call(1)` when the floor is already `1` is `stay 1 1`, not an error.

## How it works

### The default floor is 0, and the check comes first

`ShaftLift.floor` is an `int` field. The constructor does not set it. An instance `int` starts at `0`. A local variable does not. A local demands an assignment. That is why the `from` on the first line is `0`, with no written `floor = 0`.

`press` first checks `target < 0 || target > 5`. When that is true, it returns `"reject "` plus the target. `floor = target` is not on that branch. When it is false, `from` captures the old floor, then `floor = target`, then `"from "` plus from plus `" to "` plus floor. The order exists so an illegal target never touches the floor. If you assign first and check after, `press(9)` sets the floor to `9` and the `reject` is a lie. The building ends at `5`. Floor `9` is a place where the cabin does not exist.

`main` calls `press(3)`. `3` is inside the range. The line is `from 0 to 3`. The floor is now `3`. `press(9)` is a reject. The assignment does not run. The floor stays `3`. The sample does not print the floor after the second line. The rule is this: the reject branch does not write the field. `0` and `5` are legal, because the check is `< 0` and `> 5`, not equality. `6` and `-1` are rejects. The sample shows `9`.

### Direction comes from the two numbers

`CallLift.call` does the same range check first. For a legal target the direction is a local string, not a field. `target > floor` means `up`. `target < floor` means `down`. Otherwise `stay`. Then `from` is saved, `floor = target` runs, and the return is `dir + " " + from + " " + floor`.

`call(4)` from floor `0`: `4 > 0`, so `up 0 4`. The floor is now `4`. `call(1)`: `1 < 4`, so `down 4 1`. The floor is now `1`. `call(1)`: `1` is neither greater nor smaller, so `stay 1 1`. The assign `floor = 1` runs again. The number stays the same. Stay is not an error. The user pressed the floor the cabin is already on. The print says the move has length zero. Reject is different. Reject is outside the range. Stay is the same floor inside the range.

Direction is not a field because it would become a second fact. The reject path can forget to update it, and the word `up` can remain when the floor never moved. The local string is built from the two numbers of this call and disappears after the method. What remains is only `floor`. The next call computes the word again. There are not two sources that can disagree.

### One shaft first, a scheduler later

Two lifts, a queue, and a nearest-car choice matter only after one shaft cannot go to a false floor. This chapter keeps one object. `floor` is its fact. The range is `0` through `5`. Direction is part of the print, not stored state. If you make direction a field, every return path, including reject, must write it. One missed path makes the print a lie. Computing it keeps that bug from existing outside the method.

`PressFloor` does not say a direction. It says from and to. `LiftCall` adds the word. The range check is the same in both. They are separate classes so the first file only shows reject, and the second file shows up, down, and stay. The floor starts at `0` in both.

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
