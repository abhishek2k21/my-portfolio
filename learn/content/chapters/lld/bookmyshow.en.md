---
title: "Booking one seat"
slug: bookmyshow
section: lld
description: "A1 is booked in Neha's name. Ravi hears taken. A2 stays free, and B9 is not a seat at all."
tags: ["booking", "seat", "hall"]
code: java
template: concept
---

## Why it matters

A theatre seat follows the same rule as a parking spot: it is either free or holds a single booking. The extra constraint here is that an invalid seat code must never be created on the fly just by trying to book it. Interviewers often ask why the second caller gets `taken`, why the neighboring seat stays unchanged, and why `B9` returns `no seat`. In real systems, the hall owns the seat map and an unknown code never inserts a new seat.

## Definition

Each seat is either free or booked under one person's name—the seat invariant. A second booking on the same seat returns `taken` without overwriting the existing holder, while any code missing from the hall map returns `no seat`.

As a quick example, Neha books `A1`, Ravi receives `A1 taken`, `A2` stays `free`, and `B9` returns `no seat B9`.

## How it works

### A boolean only refuses, it does not store the name

`MovieSeat` holds a `code` and a `booked` boolean initialized to `false`. Calling `book(user)` checks `booked` first: if true, it returns `code + " taken"`; if false, it sets `booked = true` and returns `code + " booked for " + user`. Notice that the user's name is never stored as a field—it only appears in that first return string.

In `main`, `book("Neha")` prints `A1 booked for Neha`, and the subsequent `book("Ravi")` sees `booked == true` and prints `A1 taken`. Neither Ravi's nor Neha's name is saved on the object, because `booked` only tracks whether a second booking must be refused, not who owns the seat. Because this class has no unbook method to reset `booked` to `false`, any later booking on `A1` will continue to be refused.

### The map keeps free or a name in one value

`SmallHall` stores seats in a `LinkedHashMap` initialized with `"A1" -> "free"` and `"A2" -> "free"` (and no `"B9"`). Inside `book(code, user)`, it checks `containsKey(code)` first: if missing, it returns `"no seat " + code` without modifying the map; if present and the value is not `"free"`, it returns `code + " taken"`; otherwise it calls `seats.put(code, user)` and returns `code + " " + user`.

Tracing `main`: `book("A1", "Neha")` updates `A1` to `"Neha"` and prints `A1 Neha`, so `row()` prints `A1=Neha A2=free`. Next, `book("B9", "Ravi")` hits the missing-key check and prints `no seat B9` without adding `B9` to the map, while `A2` remains `free`.

Using a single string value (`"free"` or the holder's name) avoids split state: separate `booked` and `name` fields can drift out of sync (`booked == true` with `name == null`), whereas one map entry is always either `"free"` or a person's name. `LinkedHashMap` preserves insertion order, and `row()` reads `"A1"` and `"A2"` directly by key so the output order is deterministic.

### An unknown code is not a new seat

Checking `containsKey` first keeps `no seat` and `taken` cleanly separated. `B9` is not `taken`—`taken` means a valid seat already has a booking, whereas `B9` never existed in the hall. Calling `put` on an unknown code would silently invent new seats, violating the invariant that the hall's seat list is fixed by the constructor.

Trying to book `A1` a second time on `SmallHall` would return `A1 taken` because `"free".equals("Neha")` is false. Together, `MovieSeat` isolates the boolean refusal while `SmallHall` models the neighbor seat and unknown-code check—in an interview, state both clearly: an already-booked seat returns `taken`, and an unknown code returns `no seat`.

| | Boolean flag | Map value |
| --- | --- | --- |
| What it is | Booked or not, the name is not stored | `free` or the person's name |
| Syntax | `booked = true` | `seats.put(code, user)` |
| When to use | One seat only refuses a second book | The hall must show the name and the neighbour |
| Speed or memory | One boolean | One lookup, one string |
| Common pitfall | You cannot print the name later | A missing key gets a new seat `put` |

Pick the boolean when one seat only needs a refusal. Pick the map when the hall needs the name, the neighbour, and `no seat`. Do not `put` `B9`.

## Example

Neha books `A1`. What will Ravi hear on that same seat? Guess both lines before the output.

```java BookSeat.java run
class MovieSeat {
    final String code;
    boolean booked;

    MovieSeat(String code) {
        this.code = code;
    }

    String book(String user) {
        if (booked) {
            return code + " taken";
        }
        booked = true;
        return code + " booked for " + user;
    }
}

public class BookSeat {
    public static void main(String[] args) {
        // Book seat A1 for Neha. A second book on A1 is refused.
        MovieSeat seat = new MovieSeat("A1");
        System.out.println(seat.book("Neha"));
        System.out.println(seat.book("Ravi"));
    }
}
```

**Expected output**

```output
A1 booked for Neha
A1 taken
```

The first call finds the flag false, sets it true, and the name Neha exists only in this string. The second call finds the flag true. The line is `A1 taken`. Ravi is not stored. The flag does not go back to false.

The hall has `A1` and `A2`. It does not have `B9`. What are the three lines? Guess them before the output.

```java OneSeat.java run
class SmallHall {
    private final java.util.Map<String, String> seats = new java.util.LinkedHashMap<>();

    SmallHall() {
        seats.put("A1", "free");
        seats.put("A2", "free");
    }

    String book(String code, String user) {
        if (!seats.containsKey(code)) {
            return "no seat " + code;
        }
        if (!"free".equals(seats.get(code))) {
            return code + " taken";
        }
        seats.put(code, user);
        return code + " " + user;
    }

    String row() {
        return "A1=" + seats.get("A1") + " A2=" + seats.get("A2");
    }
}

public class OneSeat {
    public static void main(String[] args) {
        // One seat is booked. The neighbour stays free. An unknown code is refused.
        SmallHall hall = new SmallHall();
        System.out.println(hall.book("A1", "Neha"));
        System.out.println(hall.row());
        System.out.println(hall.book("B9", "Ravi"));
    }
}
```

**Expected output**

```output
A1 Neha
A1=Neha A2=free
no seat B9
```

The value of `A1` was `free`, and now it is `Neha`. The return is `A1 Neha`. `row` does not touch `A2`, so it stays `free`. `B9` is not a key. The method does not put it. The line is `no seat B9`. The map size is still `2`.

Try it yourself. On the hall, `A1` is already Neha's. What does `book("A1", "Ravi")` return?

:::answer
`A1 taken`. The value is `Neha`, not `"free"`. There is no `put`. Ravi does not become the holder of `A1`. `A2` does not change from this call. `no seat` happens when the key is missing. `A1` is not missing.
:::

## Common mistakes

- Replacing the name on the second book. `taken` leaves the old holder in place.
- Calling `put` when `B9` is missing. A bad code becomes a new seat.
- Keeping both a boolean and a name, which can drift apart. The map keeps one value.
- Making `taken` and `no seat` the same word. One seat existed. The other never did.
- Showing only the booked seat in `row`. The sample also says `A2=free`.

## Summary

- **One seat.** On `MovieSeat` the first book sets the flag true. The second line is `A1 taken`.
- **Name.** Neha exists only in the first return string. The boolean does not keep it later.
- **Hall.** `A1` becomes `Neha`. `A2` stays `free`. The row is `A1=Neha A2=free`.
- **Missing.** `B9` is `no seat B9`. `book` does not insert a new key.
- **One value.** The map holds `free` or a name, so a flag and a name cannot drift apart.

The next chapter is One lift, where a press outside the floor range is rejected.

## Practice

1. After Neha on a `MovieSeat`, how would you read the name back from the object? Why can you not?

:::answer
You cannot. `booked` is only true. `Neha` was never written into a field. It was in the first return string, and that string was not stored. The second call returns `A1 taken`, with no name. When you need the name, use the hall map, where the value of `A1` stays `Neha`.
:::

2. On `SmallHall`, after `A1` is Neha, what does `book("A2", "Ravi")` do, and what is `row`?

:::answer
The return is `A2 Ravi`. The value of `A2` was `free`, so `put` sets it to `Ravi`. `A1` stays `Neha`. `row` is `A1=Neha A2=Ravi`. This is not a missing code like `B9`. `A2` was in the constructor.
:::

## Interview Q&A

:::qa
Why is the second book taken?
---
`MovieSeat`'s `booked` becomes true on the first call. The second call, Ravi's, finds the flag true and returns `A1 taken`. `booked = true` is not on that branch. The name is not replaced, because there is no name field. On the hall the rule is the same: if the value is not `free`, the result is `taken`, and there is no `put`.
:::

:::qa
Why is B9 not taken?
---
`taken` means the seat existed and someone already holds it. `B9` was never put in the constructor. `containsKey` is false, so the line is `no seat B9`. `book` does not `put` on that branch. Calling a missing code taken would turn a bad code into a real seat. The two refusals are different.
:::

:::qa
What is the difference between a boolean and a map value?
---
A boolean only says booked or not. Neha's name is gone after the first string. The map value starts as `free` and becomes the person's name on book. `row` can print `A1=Neha A2=free`. Separate boolean and name fields can be true while the name is null. One value does not make that split.
:::

:::qa
Why does A2 stay free when A1 is booked?
---
`book` puts only the key that arrived as the argument. `A1` becomes `Neha`. The value of `A2` stays `free`, because no call used that key. `row` reads the two keys separately. Booking one seat does not touch the neighbour. `B9` is not on this row, because that key was never created.
:::
