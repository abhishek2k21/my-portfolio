---
title: Project: Gate register
slug: project-gate-register
section: java-core
description: The gate register turns a list of swipes, unique names, and a fee map into a sorted receipt and a total.
tags: [project, list, map, set]
template: concept
---

## Why it matters

Suppose a campus gate records card swipes all morning: Rahul, Meera, Rahul, Aman. If you store those swipes in a single `List` and bill every entry, Rahul gets charged twice just for waving his card twice. On the other hand, if you throw everything into a `HashSet`, you lose the fact that four swipes actually happened, you lose alphabetical receipt order, and you still have nowhere to store each person's fee.

Building this gate register teaches you one of the most practical habits in Java: instead of forcing one collection to do everything, you pick the right container for each question—a list for the raw log, a set to catch duplicates, and a map for prices.

## Definition

This mini-project turns a raw log of card swipes into an alphabetical receipt and a total bill. An `ArrayList` keeps every swipe in arrival order, a `HashSet` filters out repeat swipes so each person appears only once in a `unique` list, `Collections.sort` orders that list alphabetically, and a `HashMap` supplies the fee for each name so we can sum the total.

With the swipes `Rahul`, `Meera`, `Rahul`, `Aman`, the register records 4 total swipes, 3 unique people, and a total of `130`.

## How it works

### Separating the raw log from the unique receipt

Start by reading all four swipes into an `ArrayList<String>` named `swipes`. Because a list preserves arrival order and allows duplicates, `swipes.size()` is `4`—including the second `"Rahul"`. Never sort or deduplicate this raw log directly if you still need to audit how many times the gate opened.

Next, walk through `swipes` once with a `HashSet<String>` named `seen`. Remember how `HashSet.add(name)` works: it returns `true` the very first time it sees `"Rahul"`, and `false` on the second `"Rahul"`. By appending to `unique` only when `seen.add(name)` returns `true`, you build a 3-element `ArrayList` (`unique.size()` is `3`) without altering the original `swipes` log.

### Sorting the receipt and looking up fees safely

Now call `Collections.sort(unique)`. Because `String` implements `Comparable` (covered in chapter 35), `unique` sorts alphabetically into `Aman`, `Meera`, `Rahul`. Notice why we sort `unique` rather than `swipes`: sorting `swipes` would just put both `"Rahul"` entries next to each other and still bill him twice.

Finally, build a `HashMap<String, Integer>` for `fee` with `Aman -> 40`, `Meera -> 50`, and `Rahul -> 40`. Inside the receipt loop, `fee.get(name)` returns an `Integer` object, which Java unboxes into a primitive `int` `amount` and adds to `total` (starting at `0`). That unboxing is safe only because every name in `unique` was put into `fee` beforehand—if a key were missing, `get` would return `null` and unboxing it into `int` would throw a `NullPointerException`.

| | list of swipes | set of names | map of fees |
| --- | --- | --- | --- |
| What it is | Every wave, duplicates included | Each person once | Amount for a name |
| Syntax | `swipes.add(name)` | `seen.add(name)` | `fee.put(name, 40)` |
| When to use | You must not lose a second swipe | You must not bill twice | You look up a price |
| Performance or memory | Grows like an ArrayList | Hash lookup | Hash lookup |
| Common pitfall | Sorting it and still billing twice | Losing arrival if you needed it | `get` of a name you never put |

Each structure handles its own job cleanly: `swipes` answers "how many entries happened?", `seen` answers "have we billed this person yet?", and `fee` answers "how much do they owe?".

## Example

First, run the complete gate register on four swipes and trace both sizes, the sorted receipt lines, and the final total.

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

`swipes` kept all 4 events, `seen` filtered `"Rahul"` down to one entry in `unique` (size `3`), and `Collections.sort` ordered the receipt `Aman`, `Meera`, `Rahul`. Adding `40 + 50 + 40` gives `130`, confirming the second swipe was not billed.

Next, isolate the exact `HashSet.add` boolean check that drives the deduplication step.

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

The first `add` inserts `"Rahul"` and returns `true`; the second `add` sees an equal string already in the set and returns `false`. `GateRegister` relies on that `false` to skip adding `"Rahul"` to `unique` again.

### Try it yourself

The fees stay 40, 50, and 40, and the unique sorted names are Aman, Meera, Rahul. What is the total if Meera's fee is put as 60 instead of 50?

:::answer
140. Aman 40 plus Meera 60 plus Rahul 40. The second Rahul still does not add a fourth line. The log size stays 4 and the unique list size stays 3. Only the map value changed. get returns the latest put for that key.
:::

## Common mistakes

- Summing fees directly over the raw `swipes` list, which bills Rahul's `40` twice.
- Sorting `swipes` and assuming the duplicate vanished; sorting only reorders elements, it never removes duplicates.
- Calling `fee.get(name)` for a name that was never `put` into the map, then unboxing `null` into an `int` and crashing.
- Printing `seen` (`HashSet`) directly as the receipt and expecting alphabetical order instead of sorting an `ArrayList`.
- Comparing names with `==` instead of relying on `equals` (which `HashSet` and `HashMap` use properly for `String`s).
- Skipping `Collections.sort(unique)` and assuming arrival order is alphabetical.

## Summary

- `ArrayList` (`swipes`) preserves every gate event in arrival order, keeping `size()` at `4`.
- `HashSet.add(name)` returns `false` on repeat swipes, so `unique` holds only `3` names.
- `HashMap<String, Integer>` maps each name to its fee, replacing the old fee if the same key is `put` again.
- `Collections.sort(unique)` orders the receipt alphabetically before the loop sums `fee.get(name)` into `total`.
- The final total is `130` (`40 + 50 + 40`), proving a duplicate swipe does not trigger a second charge.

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

### Say this in the interview:

- "`HashSet.add(item)` returns `true` only the first time an element is seen, letting you deduplicate a list in one `O(n)` pass."
- "Use `map.getOrDefault(key, 0)` when summing fees so missing keys fall back cleanly instead of throwing `NullPointerException` on unboxing."
- "Sort the deduplicated list before printing receipts so output order is deterministic."
