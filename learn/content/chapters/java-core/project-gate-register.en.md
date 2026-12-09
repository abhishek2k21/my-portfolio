---
title: Project: Gate register
slug: project-gate-register
section: java-core
description: The gate register turns a list of swipes, unique names, and a fee map into a sorted receipt and a total.
tags: [project, list, map, set]
template: concept
---

## Why it matters

A gate that adds every swipe charges Rahul twice when he waves the card twice. A gate that keeps only a set can forget the receipt order, and it will not store the fee. The register needs all three. The raw swipes. The unique names. The amount for each name. An interviewer likes this because you pick the holder for the question. You do not use one list for everything. Where you'll see this in a real job: the desk prints one line per person and a total, and it does not bill the second swipe.

## Definition

This project turns a list of swipes into a sorted receipt. A `HashSet` keeps each name once. An `ArrayList` holds those unique names so they can be sorted. A `HashMap` holds the fee for each name. The total is the sum of `get` over the sorted names.

Tiny example: the swipes Rahul, Meera, Rahul, Aman become three names and a total of 130.

## How it works

Read the swipes into an `ArrayList`. The order here is arrival, including the duplicate Rahul. That list has `size` 4. Do not sort this list if you still need to see that the second Rahul happened. The log and the receipt are different questions.

Walk the log once. `seen.add(name)` returns true the first time and false the second time. Only the true case is appended to `unique`. That is the sets chapter. The boolean from `add` answers "was this new". After the walk, `unique.size()` is 3. Rahul is in the unique list once, in the place of his first swipe.

`Collections.sort(unique)` makes the receipt order. Strings sort by their letters, so Aman, then Meera, then Rahul. Sort the unique list, not the raw log. Sorting the log leaves two Rahuls until you delete one. The set already did that.

The fee map is a `HashMap<String, Integer>`. Before the print, put Aman 40, Meera 50, and Rahul 40. Otherwise `get` is null and unboxing throws. Unboxing means taking an `int` out of an `Integer` object. The name you print must be a key. `get` returns an `Integer`. Assign it to an `int`. The unbox is safe because you put the value. Add it into `total`. `total` is an `int` that starts at 0. Print `name + " " + amount` so the line is stable. Print `total` at the end.

| | list of swipes | set of names | map of fees |
| --- | --- | --- | --- |
| What it is | Every wave, duplicates included | Each person once | Amount for a name |
| Syntax | `swipes.add(name)` | `seen.add(name)` | `fee.put(name, 40)` |
| When to use | You must not lose a second swipe | You must not bill twice | You look up a price |
| Performance or memory | Grows like an ArrayList | Hash lookup | Hash lookup |
| Common pitfall | Sorting it and still billing twice | Losing arrival if you needed it | `get` of a name you never put |

Which one should you pick? Keep all three. The log is a list. "Already seen" is a set. The price is a map. `Collections.sort` is only for the receipt list.

No file, no thread, and no custom comparison. The names are strings. The fees are `Integer` because a map stores objects. The total is an `int` so the sum cannot be null.

## Example

Four swipes, three people. Guess the sizes, the three lines, and the total.

```java GateRegister.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;

public class GateRegister {
    public static void main(String[] args) {
        // the second Rahul is in the log and not on the receipt
        ArrayList<String> swipes = new ArrayList<String>();
        swipes.add("Rahul");
        swipes.add("Meera");
        swipes.add("Rahul");
        swipes.add("Aman");
        HashSet<String> seen = new HashSet<String>();
        ArrayList<String> unique = new ArrayList<String>();
        for (String name : swipes) {
            if (seen.add(name)) {
                unique.add(name);
            }
        }
        System.out.println(swipes.size());
        System.out.println(unique.size());
        Collections.sort(unique);
        HashMap<String, Integer> fee = new HashMap<String, Integer>();
        fee.put("Aman", 40);
        fee.put("Meera", 50);
        fee.put("Rahul", 40);
        int total = 0;
        for (String name : unique) {
            int amount = fee.get(name);
            total = total + amount;
            System.out.println(name + " " + amount);
        }
        System.out.println(total);
    }
}
```

**Expected output**

```output
4
3
Aman 40
Meera 50
Rahul 40
130
```

The log has four swipes. The set takes Rahul once, so the unique list has three names. The sort prints Aman, Meera, Rahul, not arrival order. Meera's fee is 50. The others are 40. 40 + 50 + 40 = 130. The second Rahul did not add another 40. `fee.get` is safe because every printed name was already put.

The boolean from `add` is the whole gate decision. Guess both lines.

```java SecondSwipe.java run
import java.util.HashSet;

public class SecondSwipe {
    public static void main(String[] args) {
        // false means this person is already in the set
        HashSet<String> seen = new HashSet<String>();
        System.out.println(seen.add("Rahul"));
        System.out.println(seen.add("Rahul"));
    }
}
```

**Expected output**

```output
true
false
```

The first swipe is new. The second is not. `GateRegister` skips `unique.add` on that false. Printing the boolean here shows the rule, without the rest of the receipt. `add` on a list returns true both times and keeps both Rahuls.

Try it yourself. The fees stay 40, 50, and 40, and the unique sorted names are Aman, Meera, Rahul. What is the total if Meera's fee is put as 60 instead of 50?

:::answer
140. Aman 40 plus Meera 60 plus Rahul 40. The second Rahul still does not add a fourth line. The log size stays 4 and the unique list size stays 3. Only the map value changed. get returns the latest put for that key.
:::

## Common mistakes

- Summing the raw swipe list, so Rahul's 40 is added twice.
- Sorting the log and deciding the duplicate is gone. Sort does not make a list unique.
- `get` of a name that was never put, then unboxing null.
- Printing a `HashSet` as the receipt and expecting A to Z. Sort an `ArrayList`.
- Using `==` on the names. The set uses `equals`, which is right for strings.
- Forgetting `Collections.sort` and treating arrival as the receipt order. This receipt is sorted on purpose.

## Summary

- **The log.** An `ArrayList` keeps every swipe, including the second Rahul. The size is 4.
- **Once.** `HashSet.add` is false the second time, so the unique list has size 3.
- **The price.** A `HashMap` from name to `Integer`. The same key replaces the fee.
- **The receipt.** `Collections.sort`, then a walk that adds `get` into an `int` total.
- **130.** 40 + 50 + 40. A duplicate swipe is not a second bill.

Next, a type can write its own sort order. That is `Comparable` and `Comparator`. This register sorted strings, which already know their order.

## Practice

1. The swipes are Rahul, Meera, Rahul, Aman. What are the two sizes, and why is the total 130 instead of 170?

:::answer
The log size is 4. The unique size is 3. 170 would be 40 + 50 + 40 + 40, with Rahul twice. The set's second add returns false, so the unique list has one Rahul. 40 + 50 + 40 = 130. The sorted lines are Aman 40, Meera 50, Rahul 40.
:::

2. `seen.add("Rahul")` runs twice on an empty `HashSet`. What are the two booleans?

:::answer
true, then false. The first add inserts Rahul. The second finds an equal string and does not insert. GateRegister skips unique.add on that false. add on a list returns true both times. The set is the tool that does not create the second swipe.
:::

## Interview Q&A

:::qa
Why not keep the swipes only in a set?
---
A set keeps each name once, which is right for the bill, and it forgets that Rahul swiped twice. The log is an ArrayList so size 4 is visible. The set is a second holder used during the walk. One collection cannot answer both "how many swipes" and "how many people" until you choose what to count. This project keeps both numbers and prints them.
:::

:::qa
Why sort the unique list, not the log?
---
The receipt is one line per person. Sorting the log orders four swipes and leaves two Rahuls. The set removes the duplicate first. Collections.sort then orders the three names. Arrival order is still in the original swipes list when you need it. The printed receipt is alphabetical on purpose, so a reader can check Aman, Meera, Rahul without searching.
:::

:::qa
Why is the total an int and the fee an Integer?
---
A map stores objects, so the fee is an Integer. get returns that object. Assigning it to an int is unboxing. The total starts at 0 and adds only real amounts, so it does not need to be null. The unbox is safe here because every name was put before get. A missing key makes get return null and the unbox throws. That is why the puts happen before the loop.
:::

:::qa
What does a second put of Rahul's fee do?
---
put of the same key replaces the value. If Rahul is put as 40 and later as 70, get returns 70 and the total uses 70 once. It does not add 40 and 70. That is the map rule from the earlier chapter. A duplicate swipe is a different question. The set handles it, not a second put of the fee.
:::

:::qa
Where do the chapters show up in this file?
---
ArrayList holds the log and the unique names. HashSet.add says the swipe is new. HashMap holds the fee. Collections.sort orders the receipt. The for-each walks are the iterator you have already used, written as for (String name : unique). An iterator is the object that walks a list one element at a time. No file, no thread, and no custom compareTo. Strings sort themselves. The total 130 is the check that the second Rahul was not billed.
:::
