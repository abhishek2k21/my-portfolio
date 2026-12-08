---
title: Project: Gate Register
slug: project-gate-register
section: java-core
description: Swipes land in a list. A set keeps each name once. A map holds the fee. Collections.sort orders the receipt, then the total is a walk.
tags: [project, list, map, set]
template: concept
---

## Why it matters

A gate that appends every swipe will charge Rahul twice when he waves the card twice. A gate that only keeps a set will forget the order you might want on a receipt, and it will not store the fee. The register needs all three: the raw swipes, the unique names, and the amount per name. Interviewers like this because it shows you pick the holder for the question, not one list for everything. Where you'll see this in a real job: a desk that prints one line per person and a total, and does not bill a second swipe.

## Definition

This project turns a list of swipes into a sorted receipt. A `HashSet` keeps each name once. An `ArrayList` holds those unique names so they can be sorted. A `HashMap` holds the fee. The total is the sum of `get` on the sorted names.

Think of the mess gate at lunch. The swipe log is every wave. The receipt is one line per student. The price board is the map. You do not add Rahul's 40 twice because the log mentioned him twice.

Tiny example: swipes Rahul, Meera, Rahul, Aman become three names and a total of 130.

## How it works

Read the swipes into an `ArrayList`. Order here is arrival, including the duplicate Rahul. `size` of that list is 4. Do not sort this list if you still want to see that the second Rahul happened. The log and the receipt are different questions.

Walk the log once. `seen.add(name)` returns true the first time and false the second. Only the true case appends to `unique`. That is the set chapter: the boolean from `add` is the "was this new" answer. After the walk, `unique.size()` is 3. Rahul is in the unique list once, in the position of his first swipe.

`Collections.sort(unique)` orders the receipt. Strings sort by letters, so Aman, then Meera, then Rahul. Sort the unique list, not the raw log. Sorting the log would still leave two Rahuls unless you removed one first. The set already did that.

The fee map is `HashMap<String, Integer>`. Put Aman 40, Meera 50, Rahul 40 before the print, or the `get` would be null and the unbox would throw. Every name you print must be a key. `get` returns the `Integer`. Assign it to an `int` and the unbox is safe because you just put a value. Add it into `total`, which is an `int` starting at 0. Print `name + " " + amount` so the line is stable. Print `total` last.

| | list of swipes | set of names | map of fees |
| --- | --- | --- | --- |
| What it is | Every wave, duplicates included | Each person once | Amount for a name |
| Syntax | `swipes.add(name)` | `seen.add(name)` | `fee.put(name, 40)` |
| When to use | You must not lose a second swipe | You must not bill twice | You look up a price |
| Performance or memory | Grows like an ArrayList | Hash lookup | Hash lookup |
| Common pitfall | Sorting it and still billing twice | Losing arrival if you needed it | `get` of a name you never put |

Which one should you pick? Keep all three. The log is the list. The "already seen" test is the set. The price is the map. `Collections.sort` is only for the receipt list.

There is no file, no thread, and no custom comparison. Names are strings. Fees are `Integer` because a map stores objects. The total is an `int` so the sum cannot be null.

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

The log has four swipes. The set accepts Rahul once, so the unique list has three names. Sort prints Aman, Meera, Rahul, not the arrival order. Meera's fee is 50. The others are 40. 40 + 50 + 40 is 130. The second Rahul did not add another 40. `fee.get` is safe because every printed name was put.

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

The first swipe is new. The second is not. `GateRegister` uses that false to skip `unique.add`. Printing the boolean here makes the rule visible without the rest of the receipt. A list's `add` would have returned true both times and kept both Rahuls.

Try it yourself. The fees stay 40, 50, and 40, and the unique sorted names are Aman, Meera, Rahul. What is the total if Meera's fee is put as 60 instead of 50?

:::answer
140. Aman 40 plus Meera 60 plus Rahul 40. The second Rahul still does not add a fourth line. size of the log stays 4 and size of the unique list stays 3. Only the map value changed. get returns whatever was put last for that key.
:::

## Common mistakes

- Summing the raw swipe list, so Rahul's 40 is added twice.
- Sorting the log and thinking the duplicate disappeared. Sort does not unique the list.
- `get` of a name that was never put, then unboxing null.
- Printing a `HashSet` as the receipt and expecting A-to-Z. Sort the `ArrayList`.
- Using `==` on the names. The set uses `equals`, which is what you want for strings.
- Forgetting `Collections.sort` and treating arrival order as the receipt order. This receipt is sorted on purpose.

## Summary

- **The log.** An `ArrayList` keeps every swipe, including the second Rahul. Its size is 4.
- **Once.** `HashSet.add` is false the second time, so the unique list's size is 3.
- **The price.** A `HashMap` from name to `Integer`. The same key would replace the fee.
- **The receipt.** `Collections.sort` then a walk that adds `get` into an `int` total.
- **130.** 40 + 50 + 40. The duplicate swipe is not a second bill.

Next, a type can define its own sort order. That is `Comparable` and `Comparator`. This register sorted strings, which already know their order.

## Practice

1. Swipes are Rahul, Meera, Rahul, Aman. What are the two sizes, and why is the total 130 rather than 170?

:::answer
The log size is 4. The unique size is 3. 170 would be 40 + 50 + 40 + 40, counting Rahul twice. The set's second add returns false, so unique has one Rahul. 40 + 50 + 40 is 130. The sorted lines are Aman 40, Meera 50, Rahul 40.
:::

2. `seen.add("Rahul")` is called twice on an empty `HashSet`. What are the two booleans?

:::answer
true, then false. The first add inserts Rahul. The second finds an equal string and does not insert. GateRegister uses that false to skip unique.add. A list add would return true both times. The set is the tool that makes the second swipe a no.
:::

## Interview Q&A

:::qa
Why not store the swipes only in a set?
---
A set would keep each name once, which is right for the bill, and it would drop the fact that Rahul swiped twice. The log is an ArrayList so size 4 is still visible. The set is a second holder used during the walk. One collection cannot answer "how many waves" and "how many people" without you choosing what to count. This project keeps both numbers and prints them.
:::

:::qa
Why sort the unique list and not the log?
---
The receipt is one line per person. Sorting the log would order four swipes and still contain two Rahuls. The set removes the duplicate first. Collections.sort then orders the three names. Arrival order is still in the original swipes list if you needed it. The printed receipt is alphabetical on purpose, so a reader can check Aman, Meera, Rahul without hunting.
:::

:::qa
Why is the total an int and the fee an Integer?
---
The map stores objects, so the fee is an Integer. get returns that object. Assigning it to an int unboxes it. The total starts at 0 and only adds real amounts, so it never needs to be null. Unboxing is safe here because every name was put before get. A missing key would make get return null and the unbox would throw. That is why the puts happen before the loop.
:::

:::qa
What would a second put of Rahul's fee do?
---
put of the same key replaces the value. If Rahul were put as 40 and later as 70, get would return 70 and the total would use 70 once. It would not add 40 and 70. That is the map rule from the previous chapter. The duplicate swipe is a different question, handled by the set, not by putting the fee twice.
:::

:::qa
Where do the chapters show up in this file?
---
ArrayList holds the log and the unique names. HashSet.add tells you the swipe is new. HashMap holds the fee. Collections.sort orders the receipt. The for-each walks are the iterator you already used, written as for (String name : unique). No file, no thread, and no custom compareTo. Strings sort themselves. The total 130 is the check that the second Rahul was not billed.
:::
