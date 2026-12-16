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

The board is a map, not a long chain of separate `if`s. A square either jumps to another square, or it stays where it is. The token adds the roll, refuses to pass the last square, then asks the board where that square actually lands. An interviewer asks why the snake and the ladder are not different classes. Where you'll see this in a real job: the direction of a link is the stored number, not a separate type.

## Definition

A board is a map from a square to its next square. The English term for this link is a jump. When the entry exists, the token goes there. When the entry does not exist, the token stays on that square. When a roll would pass the last square, the token does not move at all.

Tiny example: the jump from `14` is `7`. `8` has no entry, so it stays `8`. A roll of `5` from `18` totals `23`, which is greater than `20`, so the token stays on `18`.

## How it works

### One map, two directions

`SnakeBoard` holds a `HashMap`, from head to tail. `snake(14, 7)` does `put`. `land` calls `jump.get(square)`. When that is `null`, it returns the square itself. When there is an entry, it returns the tail. `land(14)` is `7`. `land(8)` is `8`. `8` is not an error. A square with no entry is a normal land.

A snake and a ladder are the same `put`. `14` to `7` is down. `3` to `11` is up. The class has no sign. The direction is the number you stored. Two classes, one snake and one ladder, force the token to know which type it hit. The map only gives the token the next number. A second `put` on the same head replaces the first entry. The sample keeps one link on one head.

`HashMap` iteration order is not fixed. This program does not print the whole map. It asks for one square with `get`. The output stays deterministic. Printing the whole map could change order between runs. That is why the lines are `14 -> 7` and `8 -> 8`, not a dump of the map.

### The end check comes before the jump

`JumpPath.step` first sets `raw = token + roll`. When `raw > 20`, the method returns `token`. The jump map is not consulted on that branch. `20` is the last square. `23` is not on the board. If you `get(23)` first, you apply a jump for a square the token never reached. The check comes first for that reason.

`raw > 20` is strict. `raw == 20` goes inside. `18 + 2` would be `20`, and a jump would apply if `20` had an entry. The sample does not roll that. `18 + 5` is `23`, so `step(18, 5)` returns `18`. The token stays. The roll is lost. It does not move backward, and it does not move forward.

`10 + 4` is `14`. `14` is not greater than `20`. `get(14)` is `7`. The print is `token 7`. `1 + 2` is `3`. `get(3)` is `11`. The print is `token 11`. The ladder and the snake both join through one `link` method. `link(14, 7)` and `link(3, 11)`.

### One hop, not a second

`land` and `step` call `get` once. `14` returns `7`. If `7` also had an entry, this code would not follow it. The return is `7`, not `get(7)`. A chain would be a different rule. This file is one hop. In an interview, say one lookup, then stop. A second jump happens only if the method calls `land` again on its own return. That call is not here.

`SnakeSlide` does not roll. It only shows `land`. `TokenMove` adds the roll, checks the end, then takes one hop. Both maps are `HashMap`s. The first file names the method `snake`. The second file names it `link`, because that same method also stores the ladder. The work is still `put`.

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
