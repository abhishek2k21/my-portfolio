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

When two cars share one spot, nobody can tell which car should leave. The spot itself keeps that rule, not a separate string on the lot. An interviewer asks whether the second plate replaces the first or is refused, and whether a wrong leave clears the plate or leaves it. Where you'll see this in a real job, the spot owns the plate. The lot only reaches that spot by its code, and the status word for a taken spot is `full`.

## Definition

A parking spot holds one plate, or it holds nothing. In English this rule is called an invariant. An invariant is a rule that is still true after every method. Here the rule is: the spot holds no plate, or exactly one plate. `park` writes a plate only when the field is empty. A taken spot returns `full`. `leave` clears the field only when the argument `equals` the stored plate.

A small example: `KA01AB1234` is `parked` on spot `A1`. The next plate hears `full`. The field stays on the first plate.

## How it works

### One field, one fact

`Spot` has a `code` and a `car`. `car` starts as `null`, because the constructor does not set it. `null` means no plate. `park` checks `car != null` first. If a plate is already there, the method returns `"full"`. There is no assignment. If the field is empty, `car = plate` runs and the return is `"parked "` + plate + `" at "` + code.

`main` parks `KA01AB1234` first. The line is `parked KA01AB1234 at A1`. Then it parks `KA02CD5678`. The field is not null, so the line is `full`. The second plate never entered the field. `A1` still holds `KA01AB1234`. Overwrite is refused because two plates on one spot leave `leave` unable to say which car is outside. The invariant lives in one field: `null`, or one plate. A third state, such as a list of two plates, does not exist in this class.

`full` is one status word. The code is not joined to that word. `full A1` and `busy` are two different phrases, and that split is not in this chapter. Both programs say `full` for a taken spot. One word exists so a caller does not hunt for a second meaning in the other file. `A1` appears on the successful park line, `parked KA01AB1234 at A1`. The refusal line is only `full`.

### Leave clears the field only when the plate matches

`Bay` shows the leave rule, and `park` returns the same `full`. On an empty spot the return is `"parked "` + plate + `" at "` + code. The taken answer of both classes is one answer. `leave` makes two checks in one condition: `car == null` or `!car.equals(plate)`. Both return `"missing"`. The field does not change. On the right plate, `car = null` runs and the return is `"left "` + plate. `equals` looks at the letters. `==` looks at whether two string objects are the same object. Plates are text, so the check is `equals`.

`main` first parks `MH12XY1001` on spot `B2`. Then it leaves with `MH99ZZ0000`. The letters do not match, so the line is `missing`. The field is still `MH12XY1001`. Then `MH12XY1002` parks. The field is not null, so the line is `full`. The second plate did not enter. Then the right plate leaves. The line is `left MH12XY1001`. The field is `null`. Then `MH12XY1002` parks, because the empty check passes. The line is `parked MH12XY1002 at B2`.

After every call the rule is still true. After park there is one plate. After the wrong leave that same one plate remains. After `full` that same one plate remains, because there was no assignment. After the right leave there is no plate. The next park holds exactly one plate again. No call builds two plates, and no call sets a wrong plate to `null`.

### The spot owns the plate, not the lot

If the lot writes a separate string "A1 free" while the spot's `car` holds a plate, the two facts can disagree. In this chapter the fact lives in the spot's field. The code is the spot's name, not the plate. Many spots can later be a map from code to spot. The rule does not move onto that map. Each spot checks its own `car`. The map only finds the spot. That growth comes later. One spot is enough here, because the invariant shows up on one object.

Parking the same letters again is also `full`. The second `park` does not look at `equals`. It only looks at `null`. The first plate is still in the field, even when the second call has the same text. Only `leave` sets the field to `null`, and only when the letters match. That is why `full` is not an overwrite. It is a refusal.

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
