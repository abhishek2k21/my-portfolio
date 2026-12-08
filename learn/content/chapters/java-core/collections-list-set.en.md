---
title: Collections List and Set
slug: collections-list-set
section: java-core
description: ArrayList, a little LinkedList, HashSet, and why duplicates disappear.
tags: [arraylist, hashset, collections]
---

## Why it matters

A collection is an object that holds many values together. The length of an array is fixed. A collection can grow. A `List` keeps order and allows a duplicate. A `Set` removes a duplicate. Abhishek, the same song can appear twice in a playlist, so that playlist is a `List`. Writing `java` twice among tags has no purpose, so those tags are a `Set`.

This chapter has three parts. First the idea of `List` and `Set`, without a long class. Then `ArrayList`: `add`, `get`, `remove`, and the reason `LinkedList` is the wrong default for an everyday list. Last, `HashSet` and `LinkedHashSet`. Order matters there when a user will see tags in the same sequence in which they were added the first time.

`equals` and `hashCode` are the real rule behind a set's decision. `String` already keeps these methods correct, so a second `"java"` disappears. Your own class, such as a UPI handle, does not become one item in a set until you write both methods from the same field. That example lives in the prose. There is no separate Java file for it.

## Definition

A List keeps order and allows duplicates. ArrayList is a growable array. LinkedList is a chain. A Set rejects duplicates by equals and hashCode. HashSet does not promise order. You choose the interface, List or Set, in the variable, and the class, ArrayList or HashSet, at new.

## Example

Brute force uses an array and a manual search for 'is this already here'. The better step is a List when order matters and duplicates are allowed. The optimal 'already here' test, when order does not matter, is a Set: add returns false for a duplicate. Scanning a list for every membership test is the brute cost, about the length of the list each time.

#### 1.1 List keeps order and duplicates

`get` on a bad index throws `IndexOutOfBoundsException`. `get(0)` on an empty list does the same. Check against the size first, or write the catch from the exception chapter only when you know the message for that case. Do not swallow this exception with an empty catch. An index mistake would hide, and the next line would read the wrong item.

#### 1.2 Set keeps unique items

A `Set` does not keep a duplicate. Add the same value a second time and the set stays as it was, and `add` returns false. The size does not grow. In `Tags`, `"java"` arrives twice and the size is 2, because the second `"java"` never became a new item. `"sql"` is different, so it stays.

`HashSet` keeps uniqueness, and it makes no promise about order. `LinkedHashSet` keeps uniqueness and, when you walk it, gives the order of the first `add`. `TreeSet` keeps a sorted order. The program in this chapter needs a stable print, so it uses `LinkedHashSet`. Understand `HashSet` in the prose, so the join line `java,sql` has something to trust.

#### 2.1 ArrayList add get remove

```java Playlist.java run
import java.util.ArrayList;
import java.util.List;

public class Playlist {
    public static void main(String[] args) {
        // remove(0) shifts the later items left
        List<String> songs = new ArrayList<>();
        songs.add("Asha");
        songs.add("Raga");
        songs.add("Asha");
        System.out.println(songs.size());
        System.out.println(songs.get(1));
        songs.remove(0);
        System.out.println(songs.get(0));
    }
}
```

**Expected output**

```output
3
Raga
Raga
```

`ArrayList<>` is the diamond, the same idea as the generics chapter. The left side, `List<String>`, states the type. A duplicate `String` is allowed because this is a list, and `equals` does not remove the duplicate here. Two `"Asha"` values are two slots. `contains("Asha")` would be true, and the size would still be 3 until a remove.

The imports are `java.util.List` and `java.util.ArrayList`. `List` is the interface, `ArrayList` is the class. Import one and forget the other, and the compiler will name that exact miss. A star import `java.util.*` is unnecessary here. Two lines stay easy to see.

#### 2.2 When LinkedList is the wrong default

A `LinkedList` is a chain of nodes. Each node keeps a value and a link to the next and the previous. Inserting in the middle becomes cheap when you already hold that node. In `get(i)` of `List`, a `LinkedList` walks `i` steps from the start. Reading index 500 is 500 steps. `get(500)` on an `ArrayList` is one direct index.

#### 3.1 HashSet

A `HashSet` allows one `null`. A second `null` does not become a new item. A `List` can hold many `null` values. The `Tags` program has no null. Putting a null payment id into a set is often a bug. Check before you add.

#### 3.2 LinkedHashSet order

A `LinkedHashSet` keeps a hash table together with a chain that remembers insertion order. First `"java"`, then `"sql"`. The second `"java"` does not join the chain, because it is a duplicate. `String.join` walks that chain, so the print is `java,sql`. There is no space after the comma, because the join separator is `","`.

```java Tags.java run
import java.util.LinkedHashSet;
import java.util.Set;

public class Tags {
    public static void main(String[] args) {
        // a repeated java tag does not grow the set
        Set<String> tags = new LinkedHashSet<>();
        tags.add("java");
        tags.add("sql");
        tags.add("java");
        System.out.println(tags.size());
        System.out.println(tags.contains("sql"));
        System.out.println(String.join(",", tags));
    }
}
```

**Expected output**

```output
2
true
java,sql
```

`String.join(",", tags)` is a static method. It walks the set and places a comma between items. The set itself does not know about a comma. Join receives its order from the collection you give it. `LinkedHashSet` gives that order from insertion. Give it a list and the list's order would arrive, duplicates included. Here the duplicates were already cut.

> Remember: a list keeps order and a duplicate. A set removes a duplicate. HashSet makes no promise about order. LinkedHashSet keeps the order of the first add. A set of your own object runs on identity until equals and hashCode exist.

## Dry run

Playlist prints 3. That is the size after the adds, or the value at one index. Count the adds in the file, including any duplicate the list kept, and match 3. Tags prints 2. A set would drop a repeated tag, so 2 means two unique tags survived. If you added the same word twice, the second add did not grow the set.

## Common mistakes

- Expecting HashSet to print in insertion order. It does not promise that.
- A List when the next question is only 'have I seen this'. That question wants a Set.
- Forgetting equals and hashCode on your own type, so a Set treats two equal values as different.
- Removing from a list while a for-each walks it. That throws ConcurrentModificationException.

## Summary

- **1. The collection idea.** Whatever was `add`ed first stays at the smaller index, until you remove or insert in the middle.
- **2. List.** An `ArrayList` keeps an array inside, and when that array fills it is copied into a larger array.
- **3. Set.** `add` picks a bucket from the value's `hashCode`, then uses `equals` inside that bucket to see whether the same value is already there.
- a list keeps order and a duplicate. A set removes a duplicate. HashSet makes no promise about order. LinkedHashSet keeps the order of the first add. A set of your own object runs on identity until equals and hashCode exist.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Why is the `Playlist` size 3 when `"Asha"` appears twice? Why does a `List` leave a duplicate in place?

:::answer
**Answer:** The `Playlist` size is `3` even though `"Asha"` appears twice, because a `List` leaves duplicates in place. A list keeps order and gives every `add` its own slot. `equals` does not shrink the size here. The two `"Asha"` values occupy two positions. 1.

```java PlaylistSizeAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class PlaylistSizeAnswer {
    public static void main(String[] args) {
        // a list keeps both Asha entries
        List<String> songs = new ArrayList<>();
        songs.add("Asha");
        songs.add("Raga");
        songs.add("Asha");
        System.out.println(songs.size());
        System.out.println(songs.get(0));
        System.out.println(songs.get(2));
    }
}
```

**Expected output**

```output
3
Asha
Asha
```
:::

2. Why is `get(1)` equal to `Raga`? After `remove(0)`, why is `get(0)` `Raga` again, and why is it the second `Asha` only at the next index?

:::answer
**Answer:** `get(1)` is `Raga` because the add order is `Asha` at `0`, `Raga` at `1`, and the second `Asha` at `2`. After `remove(0)`, `get(0)` is `Raga` again because the first `Asha` leaves and the later items shift one index left. The second `Asha` does not vanish.

```java RemoveShiftAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class RemoveShiftAnswer {
    public static void main(String[] args) {
        // remove(0) shifts Raga into index 0 and the second Asha into index 1
        List<String> songs = new ArrayList<>();
        songs.add("Asha");
        songs.add("Raga");
        songs.add("Asha");
        System.out.println(songs.size());
        System.out.println(songs.get(1));
        songs.remove(0);
        System.out.println(songs.get(0));
        System.out.println(songs.get(1));
    }
}
```

**Expected output**

```output
3
Raga
Raga
Asha
```
:::

3. Does `remove(0)` remove an index or the value `"0"`? Why is this difference larger on a `List<Integer>`?

:::answer
**Answer:** `remove(0)` removes an index, not the value `"0"`. The argument is an `int`, so the overload is the index one. On a `List<Integer>` the difference is larger because `0` can be a stored number and an index at the same time.

```java RemoveIndexAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class RemoveIndexAnswer {
    public static void main(String[] args) {
        // remove(0) deletes index 0; valueOf(0) deletes the number 0
        List<Integer> nums = new ArrayList<>();
        nums.add(10);
        nums.add(0);
        nums.add(30);
        nums.remove(0);
        System.out.println(nums.get(0));
        nums.remove(Integer.valueOf(0));
        System.out.println(nums.get(0));
    }
}
```

**Expected output**

```output
0
30
```
:::

## Interview Q&A

:::qa
What is the difference between List and Set?
---
A `List` keeps order and allows a duplicate. In `Playlist`, `Asha` appears twice, the size is 3, and `get(1)` is `Raga`. The index starts at 0. `remove(0)` removes the first place, and it does not look for the name `"0"`. A `Set` removes a duplicate.
:::

:::qa
Why is ArrayList the everyday list, and why is LinkedList the wrong default?
---
An `ArrayList` keeps an array inside. Adding at the end is usually cheap, and `get` by index is direct. A playlist calls `get` and adds a song at the end, so `ArrayList` fits. `remove(0)` shifts the later items. On a small list that is fine.
:::

:::qa
Why is the third line of Playlist equal to Raga?
---
After the adds, the list is `Asha`, `Raga`, `Asha`. Size prints as 3. `get(1)` prints the middle value, `Raga`. `remove(0)` removes the `Asha` at index 0. The remaining list is `Raga`, `Asha`. The new index 0 is `Raga`, so the third line is `Raga` again. This print is the song now sitting at the front.
:::

:::qa
What is the difference between HashSet and LinkedHashSet?
---
Both remove a duplicate, using `equals` and `hashCode`. The size 2 of `Tags` and `contains("sql")` being true would remain on a `HashSet` as well. `HashSet` does not announce the order of a walk. The join might come out as `sql,java`. `LinkedHashSet` keeps the order of the first add in a chain.
:::

:::qa
Why do equals and hashCode matter in a set?
---
A `HashSet` picks a bucket from `hashCode` and makes the final identification with `equals`. If `equals` is true, `hashCode` must be the same. `String` fulfills this contract, so two `"java"` values are one item.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
2. [The List interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html)
3. [The Set interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/set.html)
4. [ArrayList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html)
5. [HashSet](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashSet.html)
6. [The Collection interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/collection.html)
