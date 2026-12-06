---
title: "A snake sends the token back"
slug: snake-ladder
section: lld
description: "A token on square 14 returns to 7, square 8 has no jump, and a roll past 20 leaves the token where it was."
tags: [snake-ladder, board, lld]
---

## Introduction

Version one of the board game is one token and one board whose last square is 20. A snake sends square 14 back to 7. The token does not stay forward. A ladder sends square 3 forward to 11. Square 8 has no jump and stays 8. If the raw square after a roll is greater than 20, the token does not move, as with 18 + 5. This is not a live board from a game server at WhatsApp. The numbers belong to the lesson. Two players and a dice animation are version two. Right now there is one token and one map of jumps.

The board class keeps a map from a square to the next square. land only looks at the square where the token already stands. step adds the roll first, checks 20, then looks at the map. One edge is moving past the last square. A second edge is two jumps on one square, both a snake and a ladder. Version one allows one jump per square, and a later put replaces the earlier one. There is no random dice here. The rolls are fixed so the output stays the same.

## 1. The board

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: The board
subtitle: Like WhatsApp showing a last square of 20
nodes: From | To | Only
captions: 14 | 7 | one map
pill: ok | focus
step: 1. From | The head is 14. | focus: 0
step: 2. To | The tail is 7. | focus: 1
step: 3. Only | That square has one next. | focus: 2
:::

The requirement: a token moves by a roll, a snake sends it back, and it cannot pass the last square. The class is board, and the methods are snake or link, plus land or step. The last square 20 belongs to the lesson. This is not a level design from WhatsApp. A classic board of 100 squares is not here, so the trace stays small. The rule can stay the same if the last square changes later.

### 1.1 One jump

:::steps
title: One jump
subtitle: Like WhatsApp and One jump
nodes: From | To | Only
captions: 14 | 7 | one map
pill: ok | focus
step: 1. From | The head is 14. | focus: 0
step: 2. To | The tail is 7. | focus: 1
step: 3. Only | That square has one next. | focus: 2
:::

Dry run the map: key 14, value 7. land(14) returns 7. land(8) finds no key and returns 8. The edge is a second put from 14 to 20. Then the snake disappears and 14 becomes a ladder. Version one lets the last write win. It does not chain both. In an interview, say one square, one destination. A chat game like one on WhatsApp might change rules. The lesson locks one destination until you put again.

A chain would be a different rule. The dry run goes from 14 to 7 and stops at 7. It does not continue past 7. The edge is another jump on 7 that you run automatically. Version one does one lookup. Say extra jumps are version two. Otherwise one roll can walk the token around the whole board and the trace will not be readable. A real board from WhatsApp is not here. One lookup is enough.

### 1.2 There is one token

:::steps
title: There is one token
subtitle: Like WhatsApp and There is one token
nodes: One | Two | Later
captions: single | not yet | version two
pill: ok | focus
step: 1. One | One token has a square. | focus: 0
step: 2. Two | A second player is version two. | focus: 1
step: 3. Later | Turn order is not here yet. | focus: 2
:::

There is no two-player dry run yet. One token sits at 10, the roll is 4, and the snake runs. The edge is putting a second token on the same square and sending both to 7. Version two might have a rule about whether the same square is allowed. Version one does not ask, because there is one token. A group game like one on WhatsApp can keep many people. The lesson keeps the jump clear with one token.

A dice animation is version two. The dry run passes the roll number straight into the method. It is not random. The edge is drawing 1 to 6 from Math.random. The output will change every run and will not match the expected lines. Say the roll is an argument. Animation comes later. The fixed rolls in this chapter are 4, 2, and 5.

## 2. The snake

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: The snake
subtitle: Like WhatsApp showing 14 back to 7
nodes: Head | Tail | Plain
captions: 14 | 7 | 8 stays
pill: ok | focus
step: 1. Head | There is a snake on 14. | focus: 0
step: 2. Tail | It returns 7. | focus: 1
step: 3. Plain | Nothing is on 8, so it stays 8. | focus: 2
:::

SnakeSlide prints two lines: 14 arrow 7, and 8 arrow 8. Only one snake is in the map. This is not a sticker board from WhatsApp, because the numbers belong to the lesson. The two lines prove that a jump happens only when the key exists. Otherwise the square keeps its own number. A missing key must not crash.

### 2.1 14 and 8

:::steps
title: 14 and 8
subtitle: Like WhatsApp and 14 and 8
nodes: Head | Tail | Plain
captions: 14 | 7 | 8 stays
pill: ok | focus
step: 1. Head | There is a snake on 14. | focus: 0
step: 2. Tail | It returns 7. | focus: 1
step: 3. Plain | Nothing is on 8, so it stays 8. | focus: 2
:::

Dry run: snake(14, 7) puts into the map. land(14) prints 7, and the line is 14 arrow 7. land(8) sees a null next and prints 8. The edge is leaving 14 as 14, which means you forgot the put. Then both lines look like same-square and the snake is gone. The program does the put. In an interview, call the first line a move back, because 7 is less than 14. A game like one on WhatsApp might show direction with animation. The lesson shows direction with the number.

The arrow text is 14 -> 7. The dry run keeps that string exact. The edge is changing the spaces. The expected result will not match. The numbers matter, and the arrow matters too because it is part of the output. 8 -> 8 says the method does not crash when the key is missing. Returning null and leaving it to the caller can be version two. Version one returns the square's own number, which is safe for the token.

This program sends the token from snake 14 back to 7 and leaves square 8 where it is.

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

### 2.2 Backward

:::steps
title: Backward
subtitle: Like WhatsApp and Backward
nodes: Big | Small | Name
captions: 14 | 7 | snake
pill: ok | focus
step: 1. Big | The head is the larger number. | focus: 0
step: 2. Small | The tail is the smaller number. | focus: 1
step: 3. Name | That is why it is called a snake. | focus: 2
:::

The name comes from the direction, not from the class name. The dry run from 14 to 7 is backward, a snake. If it is 3 to 11, that is forward, a ladder. The same map can hold both. The edge is the wrong name: calling 14 to 20 a snake. That is forward. In an interview, compare the numbers, then say the name. There is no icon from WhatsApp here. Going back to a smaller number is the snake in this lesson.

For a snake, the tail should not be ahead of the head. The dry run has 7 < 14. The edge is writing tail 14 and head 7, then the token runs from 7 to 14 if you put them backwards. The program puts head to tail, snake(14, 7). Say the first argument is where the token stands and the second is where it goes. A reversed argument becomes a ladder. A check can be version two: if to >= from, refuse a snake.

## 3. The roll

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: The roll
subtitle: Like WhatsApp showing the jump after the roll
nodes: Snake | Ladder | Stop
captions: to 7 | to 11 | stay 18
pill: ok | focus
step: 1. Snake | 10+4=14, then 7. | focus: 0
step: 2. Ladder | 1+2=3, then 11. | focus: 1
step: 3. Stop | 18+5=23, and the token stays at 18. | focus: 2
:::

TokenMove prints three lines: token 7, token 11, and token 18. The first roll is 10+4=14, then the snake to 7. The second is 1+2=3, then the ladder to 11. The third is 18+5=23, which is past 20, so the token stays at 18. This is not a dice service from WhatsApp. The three lines are three rules: snake, ladder, and the last square.

### 3.1 Three rolls

:::steps
title: Three rolls
subtitle: Like WhatsApp and Three rolls
nodes: Snake | Ladder | Stop
captions: to 7 | to 11 | stay 18
pill: ok | focus
step: 1. Snake | 10+4=14, then 7. | focus: 0
step: 2. Ladder | 1+2=3, then 11. | focus: 1
step: 3. Stop | 18+5=23, and the token stays at 18. | focus: 2
:::

Dry run in order. step(10, 4): raw 14, map 14 to 7, return 7. step(1, 2): raw 3, map 3 to 11, return 11. step(18, 5): raw 23, 23 > 20, return 18, and the map is not consulted. The edge is consulting the map at 23. If someone links 23 to 2, the token jumps from outside the board. The program checks the range first. In an interview, say overshoot stays, it does not wrap. A game like one on WhatsApp might have a wrap rule. The lesson does not wrap.

Exactly 20 is allowed. The dry run does not end on 20. It stays at 18. The edge is rejecting 20 as well, such as raw > 19. The last square is a win, not a reject. On paper, token 16 and roll 4: raw 20, 20 > 20 is false, and if 20 is not in the map the result is 20. The program does not make that call. Say 20 is in and 21 is not. The off-by-one sits there.

This program applies a jump after the roll, and a roll past 20 leaves the token in place.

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

### 3.2 The ladder

:::steps
title: The ladder
subtitle: Like WhatsApp and The ladder
nodes: Low | High | Land
captions: 3 | 11 | forward
pill: ok | focus
step: 1. Low | The token at 1 rolls 2. | focus: 0
step: 2. High | The ladder runs from 3 to 11. | focus: 1
step: 3. Land | The result is 11, not 3. | focus: 2
:::

The ladder dry run is token 11. Raw 3 is in the map, so 3 does not print. The edge is ignoring the ladder and leaving 3. Then the line would be token 3 and the rule is unfinished. The program does link(3, 11). 11 is greater than 3, so the name is ladder. A game like one on WhatsApp might keep both icons. The lesson keeps one map and takes the name from the compare.

A roll of 0 on paper is the same square, and the jump runs only if that square is in the map, because we look up the raw square. The dry run does not use roll 0. The edge is also running the jump of the square you left when the roll is 0. That is wrong. The jump belongs to the square you land on, not the square you left. In an interview, say the jump is on the destination of the roll. A snake on the start square runs on roll 0 only if that raw square is the key. Version one treats roll 0 as a destination, which is the same square.

## 4. The win

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: The win
subtitle: Like WhatsApp showing not past 20
nodes: Raw | Past | Same
captions: 23 | greater than 20 | 18
pill: ok | focus
step: 1. Raw | 18+5=23. | focus: 0
step: 2. Past | 23 is past the last square. | focus: 1
step: 3. Same | The token stays at 18. | focus: 2
:::

A win is the exact last square, not a bounce. The dry run of 18 + 5 keeps the token at 18. It does not carry it to 20, and it does not reduce it to 15. This is not a win screen from WhatsApp. Overshoot means stay. Some boards bounce. The lesson does not bounce.

### 4.1 Stay, not bounce

:::steps
title: Stay, not bounce
subtitle: Like WhatsApp and Stay, not bounce
nodes: Raw | Past | Same
captions: 23 | greater than 20 | 18
pill: ok | focus
step: 1. Raw | 18+5=23. | focus: 0
step: 2. Past | 23 is past the last square. | focus: 1
step: 3. Same | The token stays at 18. | focus: 2
:::

A bounce would be 23 - 20 = 3, and the token would go to 20 - 3 = 17. The dry run does not do that. It returns 18. The edge is quietly adding a bounce. The output would become token 17 and the expected result would break. Say version one stays. Bounce is version two and must be written separately. A game like one on WhatsApp might show a rule card. The lesson rule card is this line: if raw > 20, return token.

Exactly 20 is the win, and there is no extra turn. The dry run never lands on 20, so a win line does not print. The edge is allowing another roll after 20. Then win means nothing. Say the game stops at 20. Version one the method only returns the next square. It does not return a winner flag. A flag is version two when you write a loop. Three calls are enough for now.

### 4.2 Close

:::steps
title: Close
subtitle: Like WhatsApp and Close
nodes: Back | Forward | Stop
captions: 7 | 11 | 18
pill: ok | focus
step: 1. Back | 14 to 7 is the snake. | focus: 0
step: 2. Forward | 3 to 11 is the ladder. | focus: 1
step: 3. Stop | At 23 the token stays at 18. | focus: 2
:::

Close with this script. 14 arrow 7. 8 arrow 8. token 7. token 11. token 18. That is the dry run. The edges are the last write on one square, a bounce, and a random dice. Do not describe a board from WhatsApp. One map, one token, fixed rolls. Two players come later.

The next chapter is a machine, not a board. Do not turn square 14 into a coin, because here 14 is a board square. A jump does not mean a refund. Each problem keeps its own move. The expected lines are not roughly the same. Do not call 7 a refund. A new machine needs a new trace, and these token lines end here.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Square 14 sends the token back to 7. Square 8 stays 8. | A jump only when the key exists.
line: From 10, a roll of 4 lands on 14 and the snake returns 7. | Add, then look up.
line: From 1, a roll of 2 lands on 3 and the ladder returns 11. | Forward means ladder.
line: 18 plus 5 is 23, so the token stays at 18. | No bounce.
line: Exactly 20 is allowed. 21 is not. | The last square is a win, not a reject.
line: The roll is an argument. I will not call a random dice. | The trace must match every run.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The board.** Dry run the map: key 14, value 7. land(14) returns 7. land(8) finds no key and returns 8. The edge is a second put from 14 to 20. Then the snake disappears and 14 becomes a ladder. Version one lets the last write win. It does not chain both. In an interview, say one square, one destination. A chat game like one on WhatsApp might change rules. The lesson locks one destination until you put again.
- **2. The snake.** Dry run: snake(14, 7) puts into the map. land(14) prints 7, and the line is 14 arrow 7. land(8) sees a null next and prints 8. The edge is leaving 14 as 14, which means you forgot the put. Then both lines look like same-square and the snake is gone. The program does the put. In an interview, call the first line a move back, because 7 is less than 14. A game like one on WhatsApp might show direction with animation. The lesson shows direction with the number.
- **3. The roll.** Dry run in order. step(10, 4): raw 14, map 14 to 7, return 7. step(1, 2): raw 3, map 3 to 11, return 11. step(18, 5): raw 23, 23 > 20, return 18, and the map is not consulted. The edge is consulting the map at 23. If someone links 23 to 2, the token jumps from outside the board. The program checks the range first. In an interview, say overshoot stays, it does not wrap. A game like one on WhatsApp might have a wrap rule. The lesson does not wrap.
- **4. The win.** A bounce would be 23 - 20 = 3, and the token would go to 20 - 3 = 17. The dry run does not do that. It returns 18. The edge is quietly adding a bounce. The output would become token 17 and the expected result would break. Say version one stays. Bounce is version two and must be written separately. A game like one on WhatsApp might show a rule card. The lesson rule card is this line: if raw > 20, return token.

## Practice Questions

1. What does the token do on squares 14 and 8?

:::answer
**Answer:** 14 goes to 7. 8 stays 8.

1. Link 14 to 7.
2. Take 7 from land 14.
3. Take 8 from land 8.
4. Do not crash on a missing key.

**Edges:** If you forget the put, 14 stays 14 too.
:::

2. Where does a roll of 4 from 10 land?

:::answer
**Answer:** Raw 14, then the snake, token 7.

1. Write 10+4=14.
2. Take 7 from map 14.
3. Write token 7.
4. Do not continue automatically past 7.

**Edges:** A second jump in one roll spins the trace.
:::

3. Where does a roll of 2 from 1 land?

:::answer
**Answer:** Raw 3, ladder to 11. token 11.

1. Write 1+2=3.
2. 3 links to 11.
3. 11 is greater than 3, so it is a ladder.
4. Do not leave token 3.

**Edges:** If you ignore the ladder, the rule is unfinished.
:::

4. Why does a roll of 5 from 18 not move?

:::answer
**Answer:** 18+5=23, 23 is greater than 20, so the token stays at 18.

1. Write raw 23.
2. Compare with 20.
3. Do not consult the map.
4. Write token 18.

**Edges:** A bounce would make 17. The lesson stays.
:::

5. Is exactly 20 allowed?

:::answer
**Answer:** Yes. 21 is not. 20 is the last square, not a reject.

1. Think 16+4=20.
2. 20 > 20 is false.
3. If the map has no entry, keep 20.
4. Keep 21 outside.

**Edges:** raw > 19 would reject the last square.
:::

6. Why is there no random dice in this trace?

:::answer
**Answer:** The output would change every run. The roll is an argument: 4, 2, and 5.

1. Pass the roll into the method.
2. Do not call Math.random.
3. Match the three lines.
4. Animation is version two.

**Edges:** Random will break the expected string.
:::

## Assignment

Write a board with a snake from 14 to 7 and no jump on 8. Then write a roll method: a roll of 4 from 10 returns token 7, a roll of 2 from 1 returns token 11, and a roll of 5 from 18 keeps token 18. Do not bounce past 20. Do not use a random dice. Do not read from the keyboard. Keep the public class name the same as the file name. This is not a WhatsApp board.

## Q&A

:::qa
What is the snake trace?
---
14 goes to 7. 8 stays 8, because there is no key. The method does not crash. If you forget the put, 14 becomes a same-square like 8.

7 is smaller than 14, so the name is snake. This is not an icon from WhatsApp.
:::

:::qa
When does the jump apply after a roll?
---
After you compute the raw square, and only when raw is not greater than 20. 10+4=14, then 7. 1+2=3, then 11. 18+5=23 does not consult the map.

The jump belongs to the destination, not the square you left. One lookup, no chain.
:::

:::qa
Why does the token stay when the roll passes 20?
---
23 is past the last square. Version one does not bounce. It returns 18, not 17. A bounce would be 23-20=3 and then 20-3=17.

Exactly 20 is allowed. 21 is not. An off-by-one comes from raw > 19.
:::

:::qa
Why not two jumps on one square?
---
The map keeps one value for one key. A second put removes the first. Square 14 cannot be both a snake and a ladder in version one.

There is no chain either. 14 goes to 7, and it does not continue automatically from 7. One roll, one jump, in the trace.
:::

:::qa
How does a random dice break the trace?
---
Every run would produce a different square. The expected token 7, token 11, and token 18 would not match. The roll is an argument.

Animation is version two. The fixed rolls in this chapter are 4, 2, and 5. Math.random is not here.
:::

:::qa
Why are two players absent from this version?
---
One token makes the jump clear. A second token asks for a same-square rule, which is not written yet.

A group game like one on WhatsApp can keep many people. The lesson first proves 14 to 7. Turn order is version two.
:::

