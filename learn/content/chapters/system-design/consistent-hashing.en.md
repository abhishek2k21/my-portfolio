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

A key that changes machine whenever you add or remove a machine forces almost every key to move. An interviewer wants how many keys move. Where you'll see this in a real job: one machine leaves a pool, and you need to know which keys must be copied. This lesson uses keys 0 through 9. Modulo 4, then modulo 3, moves 7 of them. A ring of 100 with stations at 0, 25, 50, and 75 moves only the 2 keys that pointed at 75. These counts are assumptions you can rerun.

## Definition

Consistent hashing is a way to pick which machine holds a key so adding one machine moves only a small slice. The same idea shows up when one machine leaves: only the keys that pointed at that machine walk to the next one. Modulo places a key by the remainder of the key divided by the machine count. Change the count and most remainders change.

A tiny example: `ModuloMove` prints 7. `RingMove` prints 2.

## How it works

### Modulo

`ModuloMove` loops keys 0 through 9. A key moves when `key % 4` differs from `key % 3`. Keys 0, 1, and 2 keep the same remainder, because both divisors are larger than the key. Keys 3, 4, 5, 6, 7, 8, and 9 change. That is 7 moves out of 10. Key 3 is the clearest: 3 modulo 4 is 3, and 3 modulo 3 is 0, so it leaves its old machine. The program counts how many of these ten keys would change machine.

Four machines and then three machines are the lesson. If you drop from 5 machines to 4, you run the remainders again. The print 7 belongs only to 4 then 3, on keys 0 through 9. Adding one machine is the mirror of this drop. The slice that moves is the keys whose remainder changes. In this counted drop, that slice is 7 keys, and 0, 1, and 2 stay.

### The ring

`RingMove` puts ten keys on a circle of 100: 0, 10, 20, 30, 40, 50, 60, 70, 80, and 90. The stations are 0, 25, 50, and 75. The next station is the one with the smallest clockwise distance. If the station is at or ahead of the key, the distance is station minus key. If the station is behind, the distance wraps: station plus 100 minus key. A distance of 0 means the key sits on that station.

Before the removal, keys 60 and 70 point at 75. Key 60 is 15 steps from 75, and 40 steps from 0 the long way around, so 75 wins. Key 70 is 5 steps from 75. Key 80 is already closer to 0, a wrap of 20, than to 75. Key 90 wraps by 10 to station 0. After 75 leaves, the stations are 0, 25, and 50. Keys 60 and 70 now take station 0. Every other key keeps its station. The program counts those differences and prints 2.

List the owners before the close. Keys 0, 10, and 20 sit toward 0 or 25. Keys 30, 40, and 50 sit toward 50. Keys 60 and 70 sit on 75. Keys 80 and 90 already wrap to 0. Remove 75 and only 60 and 70 change. Adding one station on this same circle would move only the keys that now find the new station closer. This lesson counts the removal, and that count is 2 out of 10. The two keys that move land on station 0, which gets busier. This lesson uses one point per station. One point each is enough to see the 2.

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

Which placement should you pick? Modulo when the machine count stays fixed. The ring when a machine can leave or arrive, because only a small slice should move. Say the inputs with the print. Seven is keys 0 through 9, from 4 machines to 3. Two is keys 60 and 70, the ones that pointed at station 75. The other eight ring keys stay.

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

Keys 0, 1, and 2 stay under modulo. The other seven change machine: 3, 4, 5, 6, 7, 8, and 9. On the ring, remove station 75 and only keys 60 and 70 change, both to station 0. Key 60 was 15 steps from 75. Key 70 was 5 steps from 75. Key 80 already wrapped by 20 to station 0. Key 90 wrapped by 10. That is the whole print of 2.

Try it yourself. If the modulo keys were only 0, 1, and 2, how many would move from 4 machines to 3?

:::answer
0. Each of those keys has the same remainder under 4 and under 3. The file still prints 7, because it loops keys 0 through 9. The ring's 2 does not change in this question. Keys 60 and 70 are still the only ring keys that move.
:::

## Common mistakes

- Memorizing 7 without the keys 0 through 9 and the drop from 4 machines to 3.
- Saying a removed machine moves every key. On this ring only the 2 keys of station 75 move.
- Treating key 80 as a move. It already pointed at station 0, a wrap of 20. Key 90 wraps by 10 and also stays.
- Calling 7 or 2 a measured migration. They are the counts for this input. Key 3 goes from remainder 3 to remainder 0.
- Adding many points per station and still expecting this file to print 2.

## Summary

- **Modulo.** Keys 0 through 9, from 4 machines to 3, move 7 keys. Adding or removing a machine changes most remainders.
- **Stay put.** Keys 0, 1, and 2 keep the same remainder, and keys 3 through 9 move.
- **Ring.** Stations 0, 25, 50, and 75 sit on a circle of 100. Keys sit at 0, 10, 20, 30, 40, 50, 60, 70, 80, and 90.
- **Two keys.** Only 60 and 70 pointed at 75. Key 60 is 15 steps away and key 70 is 5 steps away, so only those two walk to station 0.
- **Assumption.** Change the keys or the stations and the prints change. 7 and 2 belong to this input. Key 80 wraps by 20 and stays.

The next chapter is the load balancer: a front door that spreads requests across machines.

## Practice

1. Which modulo keys move, and what does `ModuloMove` print?

:::answer
Keys 3, 4, 5, 6, 7, 8, and 9 move, because their remainder under 4 differs from the remainder under 3. Keys 0, 1, and 2 stay. The program prints 7. The inputs are keys 0 through 9 and a drop from 4 machines to 3. Key 3 goes from remainder 3 to remainder 0.
:::

2. Why do ring keys 80 and 90 stay when station 75 leaves?

:::answer
Their clockwise next station is already 0. Key 80 wraps by 20 to station 0, which is closer than station 75. Key 90 wraps by 10. Removing 75 does not change that choice, so they are not part of the 2. Keys 60 and 70 do move, because 60 is 15 steps from 75 and 70 is 5 steps from 75.
:::

## Interview Q&A

:::qa
Why does modulo move 7 keys?
---
`ModuloMove` compares `key % 4` with `key % 3` for keys 0 through 9. Keys 0, 1, and 2 keep the same remainder. Keys 3, 4, 5, 6, 7, 8, and 9 do not. Key 3 goes from remainder 3 to remainder 0. The count of changes is 7 out of 10. The print belongs to this drop, from 4 machines to 3. A drop from 5 machines to 4 needs a new loop. Adding one machine is the same kind of remainder change.
:::

:::qa
Which ring keys move when station 75 leaves?
---
Only keys 60 and 70. Before the close, 60 is 15 steps from 75 and 70 is 5 steps from 75, and both are closer to 75 than to station 0. The long way from 60 to 0 is 40 steps, so 75 wins before the removal. After the close the stations are 0, 25, and 50, so those two keys take station 0. Key 80 already wrapped by 20 to 0. `RingMove` counts the differences and prints 2.
:::

:::qa
What does the distance formula do?
---
It measures clockwise steps on a circle of 100. If the station is at or ahead of the key, the distance is station minus key. If the station is behind, the distance is station plus 100 minus key. The smallest distance wins. A tie keeps the earlier station in the array, though these keys do not tie. Key 70 is 5 steps from 75. Key 90 wraps by 10 to station 0. This is the lesson ring, and you can rerun it.
:::

:::qa
When is modulo enough?
---
When the machine count stays fixed. Four machines that remain four can keep `key % 4`, and nothing in this lesson moves under that fixed count. The ring earns its place when a machine can leave or when you add one, because then only a small slice walks. Here the removal moves 2 keys instead of 7. Station 0 receives keys 60 and 70 and becomes busier. The other eight keys stay, including 80 with a wrap of 20 and 90 with a wrap of 10.
:::
