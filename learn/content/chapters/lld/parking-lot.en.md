---
title: "Parking lot"
slug: parking-lot
section: lld
description: "Spot A1 takes one plate and the next plate hears full. The right plate leaves, and the wrong plate hears missing."
tags: ["parking", "spot", "invariant"]
code: java
template: concept
---

## Why it matters

You should be able to say the parking-lot rule in one breath: a spot is empty, or it holds one plate. Two cars on one code make the rest of the drawing useless. An interviewer asks whether a second park overwrites the field or refuses, and whether a wrong leave clears the plate or leaves it. Where you'll see this in a real job: the spot itself owns the plate. The lot only reaches that spot from a code.

## Definition

One parking spot holds one plate, or it holds nothing. The English term for this rule is an invariant. `park` writes the plate only when the field is empty. `leave` clears the field only when the argument `equals` the stored plate.

Tiny example: `KA01AB1234` is `parked` at spot `A1`. The next plate hears `full A1`. The field stays on the first plate. The second plate is not written over the first.

## How it works

### One field, one fact

`ParkSpot` has a `code` and a `car`. `car` starts as `null`, because the constructor does not set it. `park` first checks `car != null`. If a plate is already there, the method returns `"full "` plus the code. There is no assignment. If the field is empty, `car = plate` runs and the return is `"parked "` plus the plate plus `" at "` plus the code.

`main` first parks `KA01AB1234`. The line is `parked KA01AB1234 at A1`. Then it parks `KA02CD5678`. The field is not null, so the line is `full A1`. The second plate never entered the field. `A1` is still `KA01AB1234`. Overwrite is refused because two plates on one spot leave you unable to say which car drives out. The invariant stays one string: `null` or one plate. A third state, such as a list of two plates, does not exist in this class.

### Leave clears only when the plate matches

`LeaveBay` is a separate class, so the leave rule shows in its own file. `park` here returns `"busy"` on an occupied spot, not `"full "` plus the code. On an empty spot the return is `"parked "` plus the plate, without `at` and without the code. The first line of the sample is `parked MH12XY1001`.

`leave` puts two checks in one condition: `car == null` or `!car.equals(plate)`. Both return `"missing"`. The field does not change. The matching plate does `car = null` and returns `"left "` plus the plate. `equals` looks at the letters. `==` looks at two string objects. Plates are text, so the check is `equals`.

`main` first parks `MH12XY1001`. Then it leaves with `MH99ZZ0000`. The letters do not match, so the line is `missing`. The field is still `MH12XY1001`. Then it leaves with the right plate. The line is `left MH12XY1001`. The field is `null`. Then `MH12XY1002` parks, because the empty check passes. The line is `parked MH12XY1002`. After a wrong leave the next park would be `busy`, because the old plate is still there. The sample does not show that line. It shows the park that follows the correct leave.

### The spot is the owner, not the lot

If the lot writes "A1 free" in a separate string while the spot's `car` still holds a plate, the two facts can drift. In this chapter the fact lives in the spot's field. The code is the spot's name, not the plate. Many spots can later be a map from code to spot. The rule does not climb onto that map. Each spot checks its own `car`. The map only finds the spot. That is later growth. One spot is enough here, because the invariant shows on one object.

The messages in the two classes differ on purpose. `ParkSpot` says the code when full, `full A1`. `LeaveBay` says only `busy` when full. Both say the second plate did not enter. In an interview, pick one word and let every spot use it. These files are separate so the park-only rule and the leave rule can be read apart.

| | Empty spot | Occupied spot |
| --- | --- | --- |
| What it is | `car` is `null` | `car` is one plate |
| Syntax | `car = plate` and `parked` | `full` or `busy`, no assignment |
| When to use | The first car arrives | A second car arrives on the same code |
| Speed or memory | One null check | The same one check, no list |
| Common pitfall | Forgetting to set null after leave | The second plate replaces the first |

When it is empty, write `park`. When it is occupied, refuse and keep the old plate. Do not write the second plate into the field.

## Example

What will the first plate and the second plate hear at `A1`? Guess both lines before the output.

```java ParkCar.java run
class ParkSpot {
    final String code;
    String car;

    ParkSpot(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full " + code;
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }
}

public class ParkCar {
    public static void main(String[] args) {
        // Park one car in spot A1. A second car on the same spot is refused.
        ParkSpot spot = new ParkSpot("A1");
        System.out.println(spot.park("KA01AB1234"));
        System.out.println(spot.park("KA02CD5678"));
    }
}
```

**Expected output**

```output
parked KA01AB1234 at A1
full A1
```

The first call finds the field empty. `car` becomes `KA01AB1234`. The line also says the code. The second call finds `car != null`. There is no assignment. The line is `full A1`. `KA02CD5678` is not in the field.

Now leave. A wrong plate, the right plate, then a new plate. Guess the four lines before the output.

```java LeaveSpot.java run
class LeaveBay {
    final String code;
    String car;

    LeaveBay(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "busy";
        }
        car = plate;
        return "parked " + plate;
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
        // Leave frees the bay so the next car can park. A wrong plate does not.
        LeaveBay bay = new LeaveBay("B2");
        System.out.println(bay.park("MH12XY1001"));
        System.out.println(bay.leave("MH99ZZ0000"));
        System.out.println(bay.leave("MH12XY1001"));
        System.out.println(bay.park("MH12XY1002"));
    }
}
```

**Expected output**

```output
parked MH12XY1001
missing
left MH12XY1001
parked MH12XY1002
```

The first line is the park. The second is `missing`, because `MH99ZZ0000` does not `equals` the stored plate. The field was not cleared. The third line is the right plate, and `car` becomes `null`. The fourth line is the new plate, because the spot was empty again. `busy` does not appear in this run.

Try it yourself. `MH12XY1001` is parked on a `LeaveBay`, and you call `park("MH12XY1002")` before `leave("MH12XY1001")`. What does that park return?

:::answer
`busy`. The field is still `MH12XY1001`, not `null`. `park` does not assign. `MH12XY1002` does not enter. Only after the correct `leave` does the next `park` hear `parked`.
:::

## Common mistakes

- Overwriting `car` with the second plate. The sample says `full A1` and the old plate stays.
- Setting `car = null` on the wrong plate. `missing` does not touch the field.
- Comparing plates with `==`. Letters use `equals`.
- Writing free or full in a separate lot string, when the fact is the spot's `car`.
- Treating `full A1` and `busy` as two messages of one class. These are two files, and the messages differ.

## Summary

- **One plate.** A spot is `null` or one `car`. A second plate does not assign.
- **A1.** `KA01AB1234` is `parked`. `KA02CD5678` hears `full A1`.
- **Wrong leave.** `MH99ZZ0000` is `missing`. `MH12XY1001` stays in the field.
- **Right leave.** `left MH12XY1001` sets the field to `null`. Then `MH12XY1002` can park.
- **Owner.** The plate is the spot's field. The code is only the spot's name.

The next chapter is Booking one seat, where a seat is free or booked in one person's name.

## Practice

1. After `KA01AB1234` on `ParkSpot` `A1`, what does a second `park("KA01AB1234")` return? What does the field hold?

:::answer
`full A1`. After the first call `car` is not null, even when the plate has the same letters. The method does not assign the second time. The field stays `KA01AB1234`. The same letters are still not a second booking. The empty check does not look at `equals`. It only looks at `null`.
:::

2. What does `leave("MH12XY1001")` return on an empty `LeaveBay`, and why does the field not change?

:::answer
`missing`. The condition `car == null` is true, so the method returns before `equals` matters. The line `car = null` does not run, and the field was already null. `leave` says `left` only when the stored plate `equals` the argument.
:::

## Interview Q&A

:::qa
What is the invariant of this spot?
---
`car` is either `null` or one plate. `park` writes only when the field is null. A second call on `ParkSpot` returns `full` plus the code, such as `full A1`, and the old plate stays. A list of plates does not exist in this class. Two cars on one code would leave you unable to say which car should leave.
:::

:::qa
Why is a wrong leave missing, and why does the field stay?
---
`leave` returns `missing` when `car == null` or `!car.equals(plate)`. `MH99ZZ0000` does not match the letters of `MH12XY1001`. The assignment `car = null` is not on that branch. The right plate returns `left MH12XY1001` and clears the field. After that, `MH12XY1002` can park. After a wrong leave the next park is `busy`.
:::

:::qa
Why equals, and not ==?
---
A plate is a `String`. `==` asks whether two variables are one object. `equals` asks about the letters. Two different string objects can hold the same plate text. Leave needs the text, not the identity. `MH12XY1001` is `left` only when the letters match. The wrong letters are `missing`.
:::

:::qa
Why does the spot own the plate, and not the lot?
---
The fact lives in one field, `car`. If the lot writes free in a separate string while the spot still holds a plate, the two drift apart. The code is the name of the spot. A map of many spots can later find a spot from a code. The rule stays in each spot's `park` and `leave`. The map does not overwrite the plate.
:::
