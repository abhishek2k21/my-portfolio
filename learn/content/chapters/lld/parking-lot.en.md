---
title: "Parking lot"
slug: parking-lot
section: lld
description: "A spot holds no plate, or exactly one plate. The next plate hears full."
tags: ["parking", "spot", "invariant"]
code: java
template: concept
---

## Why it matters

If two cars ever end up assigned to the same spot, nobody can tell which car is supposed to leave. The spot itself must enforce that rule rather than relying on a separate status string on the lot. Interviewers often ask whether a second plate overwrites the first or gets rejected, and whether a mismatched `leave` clears the spot or leaves it intact. In real systems, each `Spot` owns its `car` field, the lot simply looks up spots by code, and an occupied spot consistently reports `full`.

## Definition

A parking spot holds either no plate or at most one plate—a rule known as an invariant, meaning a condition that stays true after every method call. Here, `park` stores a plate only when the field is empty and returns `full` otherwise, while `leave` clears the field only when the provided plate `equals` the stored one.

As a quick example, `KA01AB1234` gets `parked` at spot `A1`, the next car receives `full`, and the spot keeps the first plate.

## How it works

### One field, one fact

`Spot` holds a `code` and a `car` field that starts as `null` because the constructor leaves it unset, representing an empty spot. Calling `park` checks `car != null` first: if a car is already parked, it returns `"full"` without touching `car`; otherwise it assigns `car = plate` and returns `"parked " + plate + " at " + code`.

In `main`, parking `KA01AB1234` first prints `parked KA01AB1234 at A1`, and then trying to park `KA02CD5678` sees `car != null` and prints `full` without overwriting `car`, so `A1` still holds `KA01AB1234`. Rejecting overwrites prevents `leave` from losing track of which car is actually in the bay, and the single `car` field guarantees only two states exist (`null` or one plate)—never a list of two plates.

Notice that `"full"` is a single status word without the spot code appended. Using consistent wording across both `Spot` and `Bay` (rather than mixing `"full A1"` and `"busy"`) ensures callers never have to guess between multiple refusal strings: the spot code `A1` appears on success (`parked KA01AB1234 at A1`), while refusal is simply `full`.

### Leave clears the field only when the plate matches

`Bay` adds the `leave` rule while keeping the exact same `park` behaviour and `"full"` response. Inside `leave`, one guard checks `car == null || !car.equals(plate)`: if the spot is empty or the plate does not match, it returns `"missing"` and leaves `car` untouched; if it matches, it sets `car = null` and returns `"left " + plate`. Because plates are strings, matching uses `equals` to compare characters rather than `==`, which only checks object identity.

In `main`, `B2` first parks `MH12XY1001`, then receives `leave("MH99ZZ0000")` and prints `missing` while keeping `MH12XY1001`. Trying to park `MH12XY1002` next prints `full` because the spot is still occupied. Once the matching plate leaves (`left MH12XY1001`), `car` resets to `null`, allowing `MH12XY1002` to park (`parked MH12XY1002 at B2`).

Notice how the invariant holds after every single call: after `park` there is one plate; after a mismatched `leave` or a `full` refusal that same plate remains; and after a valid `leave` the spot is empty again, ready for the next car. No sequence of calls can ever create two plates in one spot or let the wrong plate clear it.

### The spot owns the plate, not the lot

If the lot maintained a separate string like `"A1 free"` while `Spot.car` held a plate, the two sources of truth could easily drift out of sync. Keeping the state directly inside each spot's `car` field avoids that split—even when a larger `ParkingLot` later indexes spots in a `Map<String, Spot>` by code, the map only locates the spot while each `Spot` still enforces its own invariant.

Even parking the exact same plate string twice returns `full`, because `park` only checks `car != null` rather than `equals`. Only a matching `leave` resets `car` to `null`, making `full` a strict refusal rather than an overwrite.

| | Empty spot | Taken spot |
| --- | --- | --- |
| What it is | `car` is `null` | `car` is exactly one plate |
| Syntax | `car = plate` and `parked` | `full`, no assignment |
| When to use | The first car arrives | A second car arrives on the same spot |
| Speed or memory | One null check | The same one check, no list |
| Common pitfall | Forgetting null after leave | Replacing the old plate with the second plate |

Write `park` when the spot is empty, and return `full` when it is taken, because the spot holds no plate or exactly one plate.

## Example

What will the first plate and the second plate hear on `A1`? Guess both lines before the output.

```java ParkCar.java run
class Spot {
    final String code;
    String car;

    Spot(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full";
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }
}

public class ParkCar {
    public static void main(String[] args) {
        // The second plate does not replace the first. The status word is full.
        Spot spot = new Spot("A1");
        System.out.println(spot.park("KA01AB1234"));
        System.out.println(spot.park("KA02CD5678"));
    }
}
```

**Expected output**

```output
parked KA01AB1234 at A1
full
```

The first call finds the field empty. `car` becomes `KA01AB1234`. The line also says the code. The second call finds `car != null`. There is no assignment. The line is `full`. `KA02CD5678` is not in the field. The rule is still one plate.

Now leave. A wrong plate, a taken park, the right leave, then a new plate. Guess the five lines before the output.

```java LeaveSpot.java run
class Bay {
    final String code;
    String car;

    Bay(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full";
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }

    String leave(String plate) {
        if (car == null || !car.equals(plate)) {
            return "missing";
        }
        car = null;
        return "left " + plate;
    }
}

public class LeaveSpot {
    public static void main(String[] args) {
        // A wrong plate stays. full means the spot still holds one plate.
        Bay bay = new Bay("B2");
        System.out.println(bay.park("MH12XY1001"));
        System.out.println(bay.leave("MH99ZZ0000"));
        System.out.println(bay.park("MH12XY1002"));
        System.out.println(bay.leave("MH12XY1001"));
        System.out.println(bay.park("MH12XY1002"));
    }
}
```

**Expected output**

```output
parked MH12XY1001 at B2
missing
full
left MH12XY1001
parked MH12XY1002 at B2
```

The first line is the park. The second is `missing`, because `MH99ZZ0000` does not `equals` the stored plate. The field is not removed. The third line is `full`, because the second plate does not assign. The fourth line is the right plate, and `car` becomes `null`. The fifth line is the new plate, because the spot was empty again. `full` is the taken status in both programs.

Try it yourself. `MH12XY1001` is parked on `Bay` and you call `park("MH12XY1002")` before `leave("MH12XY1001")`. What does that park return?

:::answer
`full`. The field is still `MH12XY1001`, not `null`. `park` does not assign. `MH12XY1002` does not enter. Only after the right `leave` does the next `park` hear `parked`. After that call the rule is still exactly one plate.
:::

## Common mistakes

- Overwriting `car` with the second plate. The sample says `full` and the old plate stays.
- Setting `car = null` on the wrong plate. `missing` does not touch the field.
- Comparing plates with `==`. Letters use `equals`.
- Writing free or full in a separate string on the lot, while the fact lives in the spot's `car`.
- Keeping two words, `full` and `busy`, for a taken spot. Both programs use the one word `full`.

## Summary

- **Invariant.** After every method the spot holds no plate, or it holds exactly one plate.
- **Park.** `KA01AB1234` is `parked`. `KA02CD5678` hears `full` and the field does not change.
- **Wrong leave.** `MH99ZZ0000` is `missing`. `MH12XY1001` stays in the field.
- **Right leave.** `left MH12XY1001` sets the field to `null`. Then `MH12XY1002` can park.
- **One word.** A taken spot says `full`. `full A1` and `busy` are not the answers in this chapter.

The next chapter is Ek seat book karna, where a seat stays empty or stays booked for one name.

## Practice

1. After `KA01AB1234` is on `Spot` `A1`, what does `park("KA01AB1234")` return the second time? What stays in the field?

:::answer
`full`. After the first call `car` is not null, even when the plate has the same letters. The method does not assign the second time. The field stays `KA01AB1234`. The same letters are not a second booking. The empty check does not look at `equals`. It only looks at `null`.
:::

2. What does `leave("MH12XY1001")` return on an empty `Bay`, and why does the field not change?

:::answer
`missing`. The condition `car == null` is true, so the method returns before it reaches `equals`. The line `car = null` never runs, and the field was already null. Leave says `left` only when the stored plate `equals` the argument.
:::

## Interview Q&A

:::qa
What is the invariant of this spot?
---
An invariant is a rule that is still true after every method. Here the spot holds no plate, or exactly one plate. `park` writes only when the field is null. The second call returns `full`, and the old plate stays. A list of two plates does not exist in this class. `leave` sets null only when the letters match.
:::

:::qa
Why is a wrong leave missing, and why does the field stay?
---
`leave` returns `missing` when `car == null` or `!car.equals(plate)`. `MH99ZZ0000` does not match `MH12XY1001` in the letters. The assignment `car = null` is not in that branch. The right plate returns `left MH12XY1001` and clears the field. After that, `MH12XY1002` can park. After a wrong leave, the next park is `full`.
:::

:::qa
Why equals, and not ==?
---
A plate is a `String`. `==` checks whether both variables are one object. `equals` checks the letters. Two different string objects can hold the same plate text. Leave needs the text, not the identity. `MH12XY1001` is `left` only when the letters match. The wrong letters are `missing`.
:::

:::qa
Why does the spot own the plate, and not the lot?
---
The fact lives in one field, `car`. If the lot writes free in a separate string while the spot still holds a plate, the two disagree. The code is the spot's name. A map of many spots can later find a spot by code. The rule stays in each spot's `park` and `leave`. The taken answer in both programs is `full`, so a second word does not grow a second meaning.
:::
