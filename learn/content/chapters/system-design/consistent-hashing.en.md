---
title: Consistent hashing
slug: consistent-hashing
section: system-design
description: Keys 0 through 9 move 7 times when the node count drops from 4 to 3, while a ring moves only the 2 keys of the removed node.
tags: [hash, ring]
template: concept
code: java
---

## Why it matters

A fee key that changes machine whenever you add or remove a desk forces almost every student to move. An interviewer wants how many keys move, not only the name of the ring. Where you will see this in a real job: four counters hold fee slips, and one counter closes for the day. This lesson uses keys 0 through 9. Modulo 4, then modulo 3, moves 7 of them. A ring of 100 with stations at 0, 25, 50, and 75 moves only the 2 keys that pointed at 75. These counts are assumptions. They are not a measured move from a college app, and they are not a company's traffic.

## Definition

Modulo places a key by the remainder of the key divided by the node count. Change the count and most remainders change. A hash ring places each key on the next station clockwise. Remove a station and only the keys that pointed at that station walk to the next one.

Think of a train. Modulo is renumbering every seat when one coach is taken off, so most passengers change coach. A ring is a circle of stations. Passengers whose next stop is still open stay seated. Only the passengers of the closed station walk on.

A tiny example: `ModuloMove` prints 7. `RingMove` prints 2.

## How it works

### Modulo

`ModuloMove` loops keys 0 through 9. A key moves when `key % 4` differs from `key % 3`. Keys 0, 1, and 2 keep the same remainder, because both divisors are larger than the key. Keys 3, 4, 5, 6, 7, 8, and 9 change. That is 7 moves out of 10. Key 3 is the clearest: 3 modulo 4 is 3, and 3 modulo 3 is 0, so it leaves its old node. The program does not move real slips. It counts how many of these ten keys would change desk.

Four nodes and then three nodes are the lesson. If you drop from 5 nodes to 4, you must run the remainders again. The print 7 belongs only to 4 then 3, on keys 0 through 9. A listener who memorizes 7 and then changes the node count will mis-count the move.

### The ring

`RingMove` puts ten keys on a circle of 100: 0, 10, 20, 30, 40, 50, 60, 70, 80, and 90. The stations are 0, 25, 50, and 75. The next station is the one with the smallest clockwise distance. If the station is at or ahead of the key, the distance is station minus key. If the station is behind, the distance wraps: station plus 100 minus key. A distance of 0 means the key sits on that station.

Before the removal, keys 60 and 70 point at 75. Key 60 is 15 steps from 75, and 40 steps from 0 the long way around, so 75 wins. Key 70 is 5 steps from 75. Key 80 is already closer to 0, a wrap of 20, than to 75. After 75 leaves, the stations are 0, 25, and 50. Keys 60 and 70 now take station 0. Every other key keeps its station. The program counts those differences and prints 2.

The ring's saving is that narrow move. The cost is the two keys that do move: they leave a full station and land on the next one, which gets busier. This lesson does not add extra points per station. One point each is enough to see the 2. A shard chapter can pick a desk from an id. This chapter only asks what happens when a desk leaves.

:::diagram
title: Keys of the closed station move
caption: Keys 60 and 70 pointed at station 75. When that station leaves, only those two keys walk onward to station 0.
lane: key 60 | station 75 | station 0
:::

| | modulo | hash ring |
| --- | --- | --- |
| What it is | Remainder of the key divided by the node count | The next station clockwise on a circle |
| Syntax | key % 4, then key % 3 | smallest wrap distance on a circle of 100 |
| When to use | The node count stays fixed | A node can leave |
| Performance or memory | 7 of 10 keys move | 2 of 10 keys move |
| Common pitfall | Treating modulo as stable when a node leaves | Thinking every key moves when one station closes |

Which placement should you pick? Modulo when the four counters stay four. The ring when a counter can close, because only its keys should walk. Say the inputs with the print. Seven is keys 0 through 9, from 4 nodes to 3. Two is keys 60 and 70, the ones that pointed at station 75. The other eight ring keys stay.

## Example

Guess the prints: 7, then 2.

```java ModuloMove.java run
public class ModuloMove {
    public static void main(String[] args) {
        // keys 0..9 move when the node count drops from 4 to 3
        int moved = 0;
        for (int key = 0; key < 10; key++) {
            if (key % 4 != key % 3) moved++;
        }
        System.out.println(moved);
    }
}
```

**Expected output**

```output
7
```

```java RingMove.java run
public class RingMove {
    public static void main(String[] args) {
        // only keys that pointed at the removed node 75 move
        int[] keys = {0, 10, 20, 30, 40, 50, 60, 70, 80, 90};
        int[] nodes = {0, 25, 50, 75};
        int moved = 0;
        for (int key : keys) {
            int before = next(key, nodes);
            int after = next(key, new int[] {0, 25, 50});
            if (before != after) moved++;
        }
        System.out.println(moved);
    }
    static int next(int key, int[] nodes) {
        int best = nodes[0];
        int bestDist = 1000;
        for (int node : nodes) {
            int dist = node >= key ? node - key : node + 100 - key;
            if (dist < bestDist) {
                bestDist = dist;
                best = node;
            }
        }
        return best;
    }
}
```

**Expected output**

```output
2
```

Keys 0, 1, and 2 stay under modulo. The other seven change desk. On the ring, list the owners before the close: 0 and 10 and 20 sit toward 0 or 25, 30 through 50 sit toward 50, 60 and 70 sit on 75, and 80 and 90 already wrap to 0. Remove 75 and only 60 and 70 change, both to station 0. That is the whole print.

Try it yourself. If the modulo keys were only 0, 1, and 2, how many would move from 4 nodes to 3?

:::answer
0. Each of those keys has the same remainder under 4 and under 3. The file still prints 7, because it loops keys 0 through 9. The ring's 2 does not change in this question.
:::

## Common mistakes

- Memorizing 7 without the keys 0 through 9 and the drop from 4 nodes to 3.
- Saying a removed node moves every key. On this ring only the 2 keys of station 75 move.
- Treating key 80 as a move. It already pointed at station 0.
- Calling 7 or 2 a measured migration from a college desk.
- Adding many points per station and still expecting this file to print 2.

## Summary

- **Modulo.** Keys 0 through 9, from 4 nodes to 3, move 7 keys.
- **Stay put.** Keys 0, 1, and 2 keep the same remainder, and the other seven move.
- **Ring.** Stations 0, 25, 50, and 75 sit on a circle of 100.
- **Two keys.** Only 60 and 70 pointed at 75, so only those two walk to station 0.
- **Assumption.** Change the keys or the stations and the prints change. 7 and 2 belong to this input.

## Practice

1. Which modulo keys move, and what does `ModuloMove` print?

:::answer
Keys 3, 4, 5, 6, 7, 8, and 9 move, because their remainder under 4 differs from the remainder under 3. Keys 0, 1, and 2 stay. The program prints 7. The inputs are keys 0 through 9 and a drop from 4 nodes to 3.
:::

2. Why do ring keys 80 and 90 stay when station 75 leaves?

:::answer
Their clockwise next station is already 0. Key 80 wraps by 20 to station 0, which is closer than station 75. Key 90 wraps by 10. Removing 75 does not change that choice, so they are not part of the 2.
:::

## Interview Q&A

:::qa
Why does modulo move 7 keys?
---
`ModuloMove` compares `key % 4` with `key % 3` for keys 0 through 9. Keys 0, 1, and 2 keep the same remainder. Keys 3 through 9 do not. Key 3 goes from remainder 3 to remainder 0. The count of changes is 7. The print belongs to this drop, from 4 nodes to 3. A different node count needs a new loop.
:::

:::qa
Which ring keys move when station 75 leaves?
---
Only keys 60 and 70. Before the close, 60 is 15 steps from 75 and 70 is 5 steps from 75, and both are closer to 75 than to station 0. After the close the stations are 0, 25, and 50, so those two keys take station 0. Key 80 already wrapped to 0. `RingMove` counts the differences and prints 2.
:::

:::qa
What does the distance formula do?
---
It measures clockwise steps on a circle of 100. If the station is at or ahead of the key, the distance is station minus key. If the station is behind, the distance is station plus 100 minus key. The smallest distance wins. A tie keeps the earlier station in the array, though these keys do not tie. This is the lesson ring, not a trace from a product.
:::

:::qa
When is modulo enough?
---
When the node count stays fixed. Four counters that remain four can keep `key % 4`, and nothing in this lesson moves. The ring earns its place when a counter can close, because then only that counter's keys walk. Here that is 2 keys instead of 7. Say the cost too: station 0 receives keys 60 and 70 and becomes busier.
:::
