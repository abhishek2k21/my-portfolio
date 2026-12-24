---
title: "Snake and ladder"
slug: snake-ladder
section: lld
description: "Square 14 sends the token to 7. Square 8 has no jump. A roll past 20 does not move the token. Square 3 is a ladder to 11."
tags: ["snake", "ladder", "board"]
code: java
template: concept
---

## Why it matters

A Snake and Ladder board is just a map, not a long chain of `if` statements. Every square either jumps to another square or stays put, and on each turn the token adds the roll, refuses to move past the final square, and checks the board for a jump. Interviewers often ask why snakes and ladders are not modeled as separate classes. In real designs, the direction of a link comes from the destination number stored in the map, not from a separate class hierarchy.

## Definition

A board is a map from a starting square to a destination square—called a jump. When a square has an entry in the map, the token moves there; otherwise it stays on that square, and if a roll would push it past the last square, the token does not move at all.

As a quick example, `14` jumps to `7`, `8` has no entry so it stays `8`, and rolling `5` from `18` gives `23` (past `20`), so the token remains on `18`.

## How it works

### One map, two directions

`SnakeBoard` stores head-to-tail jumps in a `HashMap`: `snake(14, 7)` calls `put`, and `land(square)` calls `jump.get(square)`. When `get` returns `null`, `land` returns the square itself; otherwise it returns the destination, so `land(14)` is `7` and `land(8)` is `8` (a plain square, not an error).

Both snakes and ladders use the exact same `put`: `14 -> 7` goes down while `3 -> 11` goes up, with the direction encoded purely in the numbers rather than in separate classes. Creating separate `Snake` and `Ladder` classes would force the token to inspect which type it hit, whereas the map simply hands back the next square. Calling `put` twice on the same starting square overwrites the previous entry, so this board keeps at most one jump per square.

Because `HashMap` does not guarantee iteration order, the program never dumps the whole map; instead it queries individual squares with `get`, keeping the output (`14 -> 7` and `8 -> 8`) deterministic across runs.

### The end check comes before the jump

`JumpPath.step` first computes `raw = token + roll`. If `raw > 20`, it returns `token` immediately without ever querying the jump map, because `20` is the final square and `23` is off the board—calling `get(23)` first would risk looking up a square the token never actually reached.

The `raw > 20` check is strict: `raw == 20` is allowed to land (and would trigger a jump if `20` had one), whereas `18 + 5` equals `23`, so `step(18, 5)` returns `18` and discards the roll without moving forward or backward.

Tracing the other two calls: `10 + 4` is `14`, which is within `20` and jumps via `get(14)` to `7` (`token 7`); `1 + 2` is `3`, which jumps via `get(3)` to `11` (`token 11`). Both the snake (`link(14, 7)`) and the ladder (`link(3, 11)`) use the exact same `link` method.

### One hop, not a second

Both `land` and `step` call `get` at most once. When `14` maps to `7`, the token stops at `7` even if `7` itself had an entry in the map, because the code returns `next` rather than calling `get(next)` in a loop. Chaining multiple hops would require looping or recursing on `land`, which this board intentionally does not do.

`SnakeSlide` demonstrates `land` on its own without dice rolls, while `TokenMove` adds the roll, checks the `20` boundary, and takes one hop. Both use a `HashMap`—the first names its method `snake`, and the second names it `link` because it handles both snakes and ladders via `put`.

| | Jump square | Plain square |
| --- | --- | --- |
| What it is | The map stores the next number | `get` is `null` |
| Syntax | `jump.put(14, 7)` | `return square` |
| When to use | There is a snake or a ladder | The square is a direct land |
| Speed or memory | One entry, one `get` | One `get`, no extra object |
| Common pitfall | Assuming a second hop | Treating `8` as an error |

Pick the next number when the entry exists. Pick the square itself when it does not. Do not consult the map for a roll past `20`.

## Example

Where will `14` and `8` land? Guess both lines before the output.

```java SnakeSlide.java run
class SnakeBoard {
    private final java.util.Map<Integer, Integer> jump = new java.util.HashMap<>();

    void snake(int head, int tail) {
        jump.put(head, tail);
    }

    int land(int square) {
        Integer next = jump.get(square);
        if (next == null) {
            return square;
        }
        return next;
    }
}

public class SnakeSlide {
    public static void main(String[] args) {
        // Snake head 14 sends the token back to 7. Square 8 has no snake.
        SnakeBoard board = new SnakeBoard();
        board.snake(14, 7);
        System.out.println("14 -> " + board.land(14));
        System.out.println("8 -> " + board.land(8));
    }
}
```

**Expected output**

```output
14 -> 7
8 -> 8
```

`get(14)` is `7`, so the first line is `14 -> 7`. `get(8)` is `null`, so the method returns the square itself. `8 -> 8` is not an error. This file does not add a roll.

Now three rolls. `4` from `10`, `2` from `1`, `5` from `18`. Guess the three lines before the output.

```java TokenMove.java run
class JumpPath {
    private final java.util.Map<Integer, Integer> jump = new java.util.HashMap<>();

    void link(int from, int to) {
        jump.put(from, to);
    }

    int step(int token, int roll) {
        int raw = token + roll;
        if (raw > 20) {
            return token;
        }
        Integer next = jump.get(raw);
        if (next == null) {
            return raw;
        }
        return next;
    }
}

public class TokenMove {
    public static void main(String[] args) {
        // Roll 4 from 10 hits snake 14 and goes to 7. A roll past 20 stays put.
        JumpPath path = new JumpPath();
        path.link(14, 7);
        path.link(3, 11);
        System.out.println("token " + path.step(10, 4));
        System.out.println("token " + path.step(1, 2));
        System.out.println("token " + path.step(18, 5));
    }
}
```

**Expected output**

```output
token 7
token 11
token 18
```

`10 + 4` is `14`, and the jump is `7`. `1 + 2` is `3`, and the jump is `11`. `18 + 5` is `23`, which is greater than `20`. The method returns `18`. `get(23)` does not run. The ladder and the snake both came from `link`.

Try it yourself. What is `step(8, 2)` on this path? There is no link on `10`.

:::answer
`10`. `8 + 2` is `10`. `10` is not greater than `20`. `get(10)` is `null`, so the method returns `raw`. This is a plain land, like `8 -> 8`. A jump happens when the token lands on `14` or `3`.
:::

## Common mistakes

- Building two classes, one snake and one ladder, so the token has to ask the type.
- Passing `20` and then applying a jump. `23` is not on the board.
- Calling `get` before the end check. The token never reached that square.
- Treating `8` as a missing error. A square with no entry stays where it is.
- Assuming a second jump on `7`. This code does one `get`, not a chain.

## Summary

- **One map.** A head puts a tail. `14` returns `7`. `8` stays `8`.
- **Direction.** `3` to `11` is up and `14` to `7` is down. Both are `link`s, not separate classes.
- **End first.** When `raw > 20` the token does not move. `18 + 5` is `23`, and the return is `18`.
- **One hop.** `10 + 4` lands on `14` and stops at `7`. There is no `get(7)`.
- **Plain square.** `null` does not mean an error. It means stay here.

The next chapter is Vending machine, where the coin box returns to zero through vend or through cancel.

## Practice

1. What does `step(16, 4)` return when `20` has no link?

:::answer
`20`. `16 + 4` is `20`. `20 > 20` is false, so the token does not stay put. `get(20)` is `null`, so the return is `20`. `>` does not treat equality as outside. `21` would leave the token on `16`, because `21 > 20` is true and the map is not consulted.
:::

2. After `snake(14, 7)`, a second `snake(14, 3)` runs. What is `land(14)`?

:::answer
`3`. The second `put` replaces the first value on that same key. The map keeps one tail for one head. `7` is gone. The sample does not do that second put. One head, one next square. A second entry erases the first.
:::

## Interview Q&A

:::qa
Why are the snake and the ladder not different classes?
---
Both do one job: from this square to that square. `14` to `7` is down. `3` to `11` is up. `JumpPath.link` puts both. The token does not ask the type. It takes the next number from `get`, or it keeps the square. A separate class would force the token to know whether it hit a snake or a ladder. The map keeps that difference in the number.
:::

:::qa
Why does 18 plus 5 leave the token on 18?
---
`raw` is `23`. The check `raw > 20` is true, so the method returns the old `token`. `jump.get(23)` does not run. The token never reached that square, so a jump there would be a lie. The roll is lost. The token does not move backward. An exact `20` would fail the check and land, because the operator is `>`.
:::

:::qa
Why is square 8 not an error?
---
`land` calls `get`. There is no entry on `8`, so `next` is `null` and the method returns the square itself. The print is `8 -> 8`. A missing key means a normal land, not a crash. A jump exists when there was a `put`, such as `14` to `7`. A plain square is part of the board.
:::

:::qa
Why is there no further jump from 7 after 14 goes to 7?
---
`get(14)` happens once and returns `7`. The method does not call `get` again on `7`. If `7` also had an entry, this file would not follow it. The rule is one hop. A chain would mean calling `land` again on the return. That call is not here. `token 7` is the last square of this roll.
:::
