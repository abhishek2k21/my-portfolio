---
title: "Snake and ladder"
slug: snake-ladder
section: lld
description: "Square 14 sends the token to 7. A roll past 20 does not move. Square 3 climbs to 11."
tags: ["snake","ladder","board"]
code: java
---

## Why it matters

The board is a map, not a chain of ifs. A square either jumps or it does not. The token adds the roll, refuses to pass the last square, then asks the board where that square actually lands. The snake and the ladder are the same kind of jump with different directions.

## Definition

SnakeBoard stores head to tail. land returns the tail when the square is a key, otherwise the square itself. 14 goes to 7. 8 stays 8. JumpPath.step adds the roll. If the sum is greater than 20, the token does not move. Otherwise it applies the jump map. 10 plus 4 is 14, and 14 maps to 7. 1 plus 2 is 3, and 3 maps to 11. 18 plus 5 is 23, which is past 20, so the result is still 18.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

A snake from 14 to 7. Square 8 has no jump.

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

From 10, roll 4 hits 14 and slides to 7. From 1, roll 2 hits the ladder to 11. From 18, roll 5 would pass 20, so the token stays.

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

The snake file only lands. It does not roll. 14 becomes 7. 8 becomes 8. The move file rolls. token 7, token 11, token 18. The ladder and the snake share link. The direction is just the number you stored, lower or higher.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

14 maps to 7. 8 maps to itself. 10+4 lands on 14 then 7. 1+2 lands on 3 then 11. 18+5 is 23, rejected, token stays 18. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Special-casing snakes and ladders as two classes that the token must know.
- Moving past 20 and then bouncing back in a second rule.
- Applying the jump before you check the last square.
- Forgetting that a square with no entry is a normal land.

## Summary

- A jump is a map from square to square. A snake and a ladder are both entries.
- 14 lands on 7. 8 lands on 8.
- 10 plus 4 becomes 7 because 14 is a snake.
- 1 plus 2 becomes 11 because 3 is a ladder.
- A roll past 20 leaves the token where it was. The print is token 18.

## Practice

1. Where does 14 land?

:::answer
7. That is the snake.
:::

2. Where does a roll of 4 from 10 finish?

:::answer
7. The raw square is 14, then the jump.
:::

3. What happens to a roll of 5 from 18?

:::answer
The token stays at 18. 23 is past 20.
:::

## Interview Q&A

:::qa
Why one map?
---
The token asks one question: where does this square send me? The reason it sends you down or up is the value, not a second type.
:::

:::qa
When is the overshoot checked?
---
Before the jump. A roll that would pass 20 does not look up a snake on a square you never reached.
:::

:::qa
What is a square with no entry?
---
You stay there. 8 returns 8. The printed line is the rule on one input. The printed line is the rule on one input.
:::

:::qa
Could a jump chain?
---
This map returns the stored square and does not look that square up again. A snake into another snake would need a loop you have not written.
:::

:::qa
What is the board's job versus the token's job?
---
The board owns the map. The token owns the current square and the rule about 20. The printed line is the rule on one input.
:::

## Problems

Read these next. They are the Java tutorial and API pages for classes, interfaces, and maps.

1. [Java concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
2. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
3. [Subclasses](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
4. [Polymorphism](https://docs.oracle.com/javase/tutorial/java/javaOO/polymorphism.html)
5. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
6. [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)
7. [Map](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
8. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
