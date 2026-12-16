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

A seat follows the same rule as a parking spot: it is free, or it holds one booking. The extra rule is that a code which was never a seat cannot be created by booking it. An interviewer asks why the second name hears taken, why the neighbour does not change, and why B9 hears no seat. Where you'll see this in a real job: the hall owns the map. An unknown code does not insert a new seat.

## Definition

One seat is either free, or booked in one person's name. The English term for this rule is a seat invariant. A second book on the same code says `taken` and does not replace the name. A code that is not in the map at all is `no seat`.

Tiny example: Neha books seat `A1`. Ravi hears `A1 taken`. In the hall, `A2` stays `free`. `B9` hears `no seat B9`.

## How it works

### A boolean only refuses, it does not store the name

`MovieSeat` has a `code` and a `booked` boolean. The boolean starts `false`. `book` looks at `booked` first. When it is true, the return is `code + " taken"`. When it is false, `booked = true` and the return is `code + " booked for " + user`. The user's name is not a field. It exists only in the first return string.

`main` first calls `book("Neha")`. The line is `A1 booked for Neha`. Then `book("Ravi")`. The flag is true, so the line is `A1 taken`. Ravi's name was not stored. Neha's name is also nowhere to read a second time, because the first string was printed and dropped. The boolean only says the second book is refused. It does not say who made the first book. For one seat, that refusal is the whole rule. The hall's question, the neighbour and the name, is not in this class.

Without something setting the flag back to false, a later book never passes. This file has no unbook. Taken stays until some other method drops the flag. No such method is here.

### The map keeps free or a name in one value

`SmallHall` holds a `LinkedHashMap`. The constructor puts `A1` and `A2` as `"free"`. It does not put `B9`. `book` checks `containsKey` first. If the key is missing, the return is `"no seat "` plus the code. There is no put. If the key exists and the value is not `"free"`, the return is `code + " taken"`. If the value is free, `put(code, user)` runs and the return is `code + " " + user`.

`main` calls `book("A1", "Neha")`. The line is `A1 Neha`. `row` joins `A1=` plus the value plus ` A2=` plus the value. The print is `A1=Neha A2=free`. Then `book("B9", "Ravi")`. The key is missing. The line is `no seat B9`. `B9` was never created in the map. `A2` is still `free`, because the booking of `A1` did not touch the other key.

One value is enough because `"free"` and the name share one slot. A separate boolean and a separate name can drift: the flag can be true while the name is null, or a name can sit there while the flag is false. The map does not make that split. The value is either `free` or a person's name. `row` prints that value directly. `LinkedHashMap` keeps insertion order. `row` asks for the keys by name, not by a loop, so the line is `A1` then `A2` and it is fixed.

### An unknown code is not a new seat

`containsKey` comes first because missing and taken are different answers. `B9` is not taken. Taken means the seat existed and someone already has it. `B9` never existed. If you `put` on the missing branch, the hall grows and a bad code becomes a real seat. The invariant is that the seats are the ones the constructor inserted. `book` does not grow the size.

A second book on `A1` would be `taken`, because the value is `Neha` and `"free".equals` is false. The sample does not run that second book on the hall. The first file shows that refusal with a boolean. The hall file shows the neighbour and the missing code. In an interview, say both lines: the same seat is `taken`, and an unknown code is `no seat`.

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
