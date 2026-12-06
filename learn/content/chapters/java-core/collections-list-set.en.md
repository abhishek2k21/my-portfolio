---
title: Collections List and Set
slug: collections-list-set
section: java-core
description: ArrayList, a little LinkedList, HashSet, and why duplicates disappear.
tags: [arraylist, hashset, collections]
---

## Introduction

A collection is an object that holds many values together. The length of an array is fixed. A collection can grow. A `List` keeps order and allows a duplicate. A `Set` removes a duplicate. Abhishek, the same song can appear twice in a playlist, so that playlist is a `List`. Writing `java` twice among tags has no purpose, so those tags are a `Set`.

This chapter has three parts. First the idea of `List` and `Set`, without a long class. Then `ArrayList`: `add`, `get`, `remove`, and the reason `LinkedList` is the wrong default for an everyday list. Last, `HashSet` and `LinkedHashSet`. Order matters there when a user will see tags in the same sequence in which they were added the first time.

`equals` and `hashCode` are the real rule behind a set's decision. `String` already keeps these methods correct, so a second `"java"` disappears. Your own class, such as a UPI handle, does not become one item in a set until you write both methods from the same field. That example lives in the prose. There is no separate Java file for it.

The programs come from `java.util`, so the import is written. This package is not automatic the way `java.lang` is. Keep the variable's type as the interface, `List` or `Set`. Keep the object as `ArrayList` or `LinkedHashSet`. If the implementation changes tomorrow, the caller's type stays. That is the same idea as a `Payment` variable that can hold UPI or Card.

## 1. The collection idea

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: cart ek list ho jisme wahi shirt do baar reh sake, aur tags ki set duplicate hata de.
en: Google Maps keeps a cart as a list and unique style tags as a set. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Cart list, tag set
subtitle: Like Google Maps keeping two shirts in a cart and a tag only once
nodes: Cart | Shirt | Tag
captions: List | order | Set
pill: ok | choose
step: 1. The cart is a list | The same shirt can sit in the cart twice | focus: 0
step: 2. The tag is a set | A second copy never becomes a chip | focus: 1
step: 3. Tag | In "Cart list, tag set", Tag is the last stop, after Shirt. The note "Set" is what you check on this stop: Tag means Set at this moment. | focus: 2
:::

### 1.1 List keeps order and duplicates

:::steps
title: List keeps order and duplicates
subtitle: Like a worked trace of List keeps order and duplicates
nodes: List | add | "Asha" | new List
captions: start | check | result | edge
pill: ok | trace
step: 1. List | A is an ordered collection. | focus: 0
step: 2. add | Whatever was ed first stays at the smaller index, until you remove or insert in the middle. | focus: 1
step: 3. "Asha" | The second place is index 1. | focus: 2
step: 4. new List | Add the same value twice and the list keeps it twice. | focus: 3
:::

A `List` is an ordered collection. Whatever was `add`ed first stays at the smaller index, until you remove or insert in the middle. The index starts at 0. The second place is index 1. Add the same value twice and the list keeps it twice. In the playlist, `"Asha"` appears twice, so the size is 3, and the size is 2 only after a removal.

`List` is an interface. You cannot write `new List`. `ArrayList` is the common class of that interface. `LinkedList` is another class. Both give the methods of `List`: `add`, `get`, `remove`, `size`, `contains`. The program keeps the variable as `List<String>` and builds the object as `ArrayList`. `get` returns the value at an index. `remove(0)` removes index 0, and it does not look for the value `"0"`.

Choose a list when order is part of the work, or when a duplicate is true. The items of an order, the line of songs, the rows of a response. UPI and Card can both be saved methods of one user, and the order can be the order in which the user attached them. A duplicate can still stay in a list when the business allows it, such as the same song twice. A set would remove that second Asha. For a playlist, that removal would be the wrong tool.

`get` on a bad index throws `IndexOutOfBoundsException`. `get(0)` on an empty list does the same. Check against the size first, or write the catch from the exception chapter only when you know the message for that case. Do not swallow this exception with an empty catch. An index mistake would hide, and the next line would read the wrong item.

### 1.2 Set keeps unique items

A `Set` does not keep a duplicate. Add the same value a second time and the set stays as it was, and `add` returns false. The size does not grow. In `Tags`, `"java"` arrives twice and the size is 2, because the second `"java"` never became a new item. `"sql"` is different, so it stays.

A set has no index-based `get`. "The third tag" is not a question, unless you chose a set that keeps order and you turn it into a list. `contains` asks whether the value is inside. In `Tags`, `contains("sql")` is true. That is a different question from `get` on a list. A list asks for a position. A set asks for membership.

`HashSet` keeps uniqueness, and it makes no promise about order. `LinkedHashSet` keeps uniqueness and, when you walk it, gives the order of the first `add`. `TreeSet` keeps a sorted order. The program in this chapter needs a stable print, so it uses `LinkedHashSet`. Understand `HashSet` in the prose, so the join line `java,sql` has something to trust.

Choose a set when a second copy has no meaning. Tags, unique user ids, payment ids that have already been processed once. A set is the wrong tool for a playlist. A list is the wrong tool for a tag when a second `"java"` would become two chips on the screen. Choose the tool from the question, and choose it from the sound of the name only after the question is clear.

## 2. List

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: cart ek list ho jisme wahi shirt do baar reh sake, aur tags ki set duplicate hata de.
en: Zomato keeps a cart as a list and unique style tags as a set. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Cart index
subtitle: Like Zomato removing the first cart item and shifting the rest
nodes: First | Middle | Shift
captions: remove 0 | get | left
pill: ok | ArrayList
step: 1. Three items are added | Order and a duplicate both stay | focus: 0
step: 2. Remove index 0 | The later items move one place forward | focus: 1
step: 3. Shift | In "Cart index", Shift is the last stop, after Middle. The note "left" is what you check on this stop: Shift means left at this moment. | focus: 2
:::

### 2.1 ArrayList add get remove

:::steps
title: ArrayList add get remove
subtitle: Like a worked trace of ArrayList add get remove
nodes: ArrayList | get | remove(0) | add
captions: start | check | result | edge
pill: ok | trace
step: 1. ArrayList | An keeps an array inside, and when that array fills it is copied into a larger array. | focus: 0
step: 2. get | You do not have to announce the length in advance. | focus: 1
step: 3. remove(0) | Adding at the end is usually cheap. | focus: 2
step: 4. add | by index is direct, so reading a value in the middle is fast. | focus: 3
:::

An `ArrayList` keeps an array inside, and when that array fills it is copied into a larger array. You do not have to announce the length in advance. Adding at the end is usually cheap. `get` by index is direct, so reading a value in the middle is fast. `remove(0)` removes the value at the start and shifts every later item one index forward. On a long list, removing from the start is expensive. Removing from the end is cheap.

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

At first the list is empty. After three `add` calls the inside is `Asha`, `Raga`, `Asha`. `size` is 3. `get(1)` is the middle value, `Raga`. `remove(0)` removes the first `Asha`. The list is now `Raga`, `Asha`. `get(0)` is now `Raga`. The third line is also `Raga`. That is the first remaining song, and it is the second `Asha` only after you move one index further. People get stuck thinking the remove did nothing, because `Raga` shows again. A new owner arrived at index 0.

`remove` has two forms. `remove(0)` is an int, so it is an index. `remove("Asha")` is an object, so the first matching value is removed. `songs.remove(0)` does not search for a song named `"0"`. The clash between an integer and an index bites harder when the list is `List<Integer>`. `remove(0)` removes index 0. To remove the value 0, write `remove(Integer.valueOf(0))`. The list in this program is a list of `String`, so `remove(0)` is clearly an index.

`ArrayList<>` is the diamond, the same idea as the generics chapter. The left side, `List<String>`, states the type. A duplicate `String` is allowed because this is a list, and `equals` does not remove the duplicate here. Two `"Asha"` values are two slots. `contains("Asha")` would be true, and the size would still be 3 until a remove.

The imports are `java.util.List` and `java.util.ArrayList`. `List` is the interface, `ArrayList` is the class. Import one and forget the other, and the compiler will name that exact miss. A star import `java.util.*` is unnecessary here. Two lines stay easy to see.

### 2.2 When LinkedList is the wrong default

A `LinkedList` is a chain of nodes. Each node keeps a value and a link to the next and the previous. Inserting in the middle becomes cheap when you already hold that node. In `get(i)` of `List`, a `LinkedList` walks `i` steps from the start. Reading index 500 is 500 steps. `get(500)` on an `ArrayList` is one direct index.

A playlist, the rows of an API, the items of an order, saved UPI and Card methods: in all of these you read by index and add at the end. `ArrayList` does that work well. `LinkedList` is the wrong default here because the name "link" sounds modern, while index work is slow and every node spends extra memory. Two links on every item. On a small list the difference stays hidden. On a large list the loop inside `get` shows up.

`ArrayDeque` is often the more direct choice than `LinkedList` for add and remove at both ends. This chapter does not build a program for it. The name is enough so that the first answer to "I need a queue" is something other than `LinkedList`. The everyday list is `ArrayList`. Measure, then change. Choosing `LinkedList` without a measurement is a habit that becomes a question in code review.

`LinkedList` is both a `List` and a deque. You can keep it in a `List` variable, the way the playlist keeps an `ArrayList`. The methods will look the same. The time will not. The same interface does not mean the same cost. `Playlist` chose `ArrayList` because its work is `get` and `add` at the end. `remove(0)` is fine on that small list. If you must remove from the start again and again across a thousand songs, think about a different design, and do not reach for `LinkedList` with your eyes closed.

## 3. Set

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: cart ek list ho jisme wahi shirt do baar reh sake, aur tags ki set duplicate hata de.
en: Swiggy keeps a cart as a list and unique style tags as a set. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Unique style tags
subtitle: Like Swiggy showing a style tag only once
nodes: Tag | Equals | Chip
captions: java | hashCode | once
pill: ok | unique
step: 1. java arrives twice | The set size stays the same | focus: 0
step: 2. First-add order | LinkedHashSet keeps the chip sequence | focus: 1
step: 3. Chip | In "Unique style tags", Chip is the last stop, after Equals. The note "once" is what you check on this stop: Chip means once at this moment. | focus: 2
:::

### 3.1 HashSet

:::steps
title: HashSet
subtitle: Like a worked trace of HashSet
nodes: HashSet | add | hashCode | equals
captions: start | check | result | edge
pill: ok | trace
step: 1. HashSet | A keeps a hash table inside. | focus: 0
step: 2. add | add picks a bucket from the value's hashCode, then uses equals inside that bucket to see whether the same value is already there. | focus: 1
step: 3. hashCode | The two methods must agree with each other. | focus: 2
step: 4. equals | If is true, must be the same. | focus: 3
:::

A `HashSet` keeps a hash table inside. `add` picks a bucket from the value's `hashCode`, then uses `equals` inside that bucket to see whether the same value is already there. The two methods must agree with each other. If `equals` is true, `hashCode` must be the same. The same `hashCode` with `equals` false means two different values can share a bucket. `equals` true with a different `hashCode` means the set will never find the second copy, and the duplicate will remain.

`String` already fulfills this contract. Two `"java"` literals are the same text, `equals` is true, `hashCode` is the same, so the set keeps one. `Tags` reports size 2 for that reason, even though it chose `LinkedHashSet`. A `HashSet` would also report size 2. The difference is order. `HashSet` does not announce the order of a walk. The print might be `sql,java` and it might be `java,sql`. On a line that must be stable, do not write down the order of a `HashSet`.

Your own class runs on identity until it has this contract. Picture a `UpiHandle` that holds only a `String value`, and you never write `equals` and `hashCode`. Put `new UpiHandle("abhi@upi")` into the set twice. The two objects are different, even when the text is the same. The set will keep size 2. You think one user appears once. The set sees two users. Write `equals` from the text, and write `hashCode` from that same text. Then the second `add` does not grow the size. On `String` tags this work is already done, so `Tags` did not have to write extra methods.

Do not leave `hashCode` without `equals`, or the other way around. Change one, and change the other from the same fields. If you build `hashCode` on a mutable field and change that field after the object is in the set, the object gets stuck in the wrong bucket. `contains` will not find it. Put a value into a set that does not change after `add`, such as a `String`, or a handle whose fields are `final`.

A `HashSet` allows one `null`. A second `null` does not become a new item. A `List` can hold many `null` values. The `Tags` program has no null. Putting a null payment id into a set is often a bug. Check before you add.

### 3.2 LinkedHashSet order

:::steps
title: LinkedHashSet order
subtitle: Like a worked trace of LinkedHashSet order
nodes: LinkedHashSet | "java" | "sql" | String.join
captions: start | check | result | edge
pill: ok | trace
step: 1. LinkedHashSet | A keeps a hash table together with a chain that remembers insertion order. | focus: 0
step: 2. "java" | The second does not join the chain, because it is a duplicate. | focus: 1
step: 3. "sql" | String.join walks that chain, so the print is java,sql. | focus: 2
step: 4. String.join | There is no space after the comma, because the join separator is ",". | focus: 3
:::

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

`size` is 2. `contains("sql")` is true. The third line shows the order: `java` first, then `sql`. With a `HashSet` the first two lines would stay the same, and the order of the third line would have no promise. The program chose `LinkedHashSet` because the third line of the output is a fixed order. When the tag a user creates first should appear first on the screen, this set is the right one.

`String.join(",", tags)` is a static method. It walks the set and places a comma between items. The set itself does not know about a comma. Join receives its order from the collection you give it. `LinkedHashSet` gives that order from insertion. Give it a list and the list's order would arrive, duplicates included. Here the duplicates were already cut.

Memory is a little higher than `HashSet`, because the links of the chain are extra. A tag screen, saved payment labels, the unique chips of a form: the extra cost is fine there. When nobody sees the order and you only need `contains`, `HashSet` is enough. When you need a sorted order, `TreeSet` is a different choice. This program does not need a sort. It needs the order of the first add.

The variable is `Set<String>`. `main` does not depend on methods that belong only to `LinkedHashSet`. It uses `add`, `size`, `contains`, and one walk. The order of the walk is a promise of the implementation. Keeping the type as `Set` means you cannot write a wrong method such as an index-based `get`. The compiler will stop you. That stop keeps the idea of a set inside the code.

> Remember: a list keeps order and a duplicate. A set removes a duplicate. HashSet makes no promise about order. LinkedHashSet keeps the order of the first add. A set of your own object runs on identity until equals and hashCode exist.

## Summary

- **1. The collection idea.** Whatever was `add`ed first stays at the smaller index, until you remove or insert in the middle.
- **2. List.** An `ArrayList` keeps an array inside, and when that array fills it is copied into a larger array.
- **3. Set.** `add` picks a bucket from the value's `hashCode`, then uses `equals` inside that bucket to see whether the same value is already there.
- a list keeps order and a duplicate. A set removes a duplicate. HashSet makes no promise about order. LinkedHashSet keeps the order of the first add. A set of your own object runs on identity until equals and hashCode exist.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why is the `Playlist` size 3 when `"Asha"` appears twice? Why does a `List` leave a duplicate in place?

:::answer
**Answer:** The `Playlist` size is `3` even though `"Asha"` appears twice, because a `List` leaves duplicates in place. A list keeps order and gives every `add` its own slot. `equals` does not shrink the size here. The two `"Asha"` values occupy two positions.

1. The first `add("Asha")` fills index `0`.
2. `add("Raga")` fills index `1`.
3. The second `add("Asha")` fills index `2`. The earlier `Asha` stays.
4. `size()` counts three slots. The first line is `3`.
5. `get(0)` is the first `Asha`. `get(2)` is the second `Asha`. Both lines are `Asha`, at different indexes.

A set would refuse to grow on the second `Asha`. This container is a list, so the third add counts.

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

**Edges:** An empty list has size `0`, and `get(0)` throws on it. One `add("Asha")` makes the size `1`. A third copy of the same name would make the size `4`. `null` can take a slot too, and two nulls are two slots. Removing a duplicate is the set's job.
:::

2. Why is `get(1)` equal to `Raga`? After `remove(0)`, why is `get(0)` `Raga` again, and why is it the second `Asha` only at the next index?

:::answer
**Answer:** `get(1)` is `Raga` because the add order is `Asha` at `0`, `Raga` at `1`, and the second `Asha` at `2`. After `remove(0)`, `get(0)` is `Raga` again because the first `Asha` leaves and the later items shift one index left. The second `Asha` does not vanish. It moves to the next index, `1`.

1. After three adds the size is `3`. The first line is `3`.
2. Index `1` is the middle value. The second line is `Raga`.
3. `remove(0)` deletes the `Asha` at index `0`. It does not search for the text `"0"`.
4. After the shift the list is `Raga`, then `Asha`. The new index `0` is `Raga`. The third line is `Raga`.
5. The second `Asha` is now at index `1`. The fourth line is `Asha`.

It is easy to think the remove did nothing, because `Raga` shows up again. What happened is that index `0` has a new owner.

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

**Edges:** On an empty list, `remove(0)` throws `IndexOutOfBoundsException`. With one item, `remove(0)` leaves the list empty, and the next `get(0)` throws. If two copies share a name and the middle item leaves, the two ends shift into their new indexes. `remove("Asha")` is not an index delete. It removes the first matching value.
:::

3. Does `remove(0)` remove an index or the value `"0"`? Why is this difference larger on a `List<Integer>`?

:::answer
**Answer:** `remove(0)` removes an index, not the value `"0"`. The argument is an `int`, so the overload is the index one. On a `List<Integer>` the difference is larger because `0` can be a stored number and an index at the same time. `remove(0)` does not search for the number `0`. It deletes slot `0`.

1. The list starts as `10`, `0`, `30`. Index `0` holds `10`. Index `1` holds the number `0`.
2. `nums.remove(0)` is an int literal. It pulls `10` out of index `0`. The list is now `0`, `30`.
3. `get(0)` is now the number `0`. The first line is `0`. That zero used to sit at index `1`.
4. To delete the value `0`, write `remove(Integer.valueOf(0))`. That is the `Object` overload.
5. The number `0` leaves, and `30` moves to index `0`. The second line is `30`.

The `Playlist` list held `String`, so `remove(0)` was clearly an index. On an integer list that same call can fool you.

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

**Edges:** An index remove on an empty list throws. If the only item is `0`, `remove(0)` deletes it as an index, even when the caller meant the value. `remove(Integer.valueOf(0))` on an empty list removes nothing and returns false. With duplicate zeros, the value overload removes the first match and leaves the rest.
:::

4. Why should `LinkedList` stay off the default path for an everyday playlist or an order list?

:::answer
**Answer:** `LinkedList` should stay off the default path for an everyday playlist or an order list, because that work is index reads plus add at the end. `ArrayList.get(i)` is a direct slot. `LinkedList.get(i)` walks `i` steps from the first node. The result can match. The work does not.

1. Both lists hold the same three names: `Asha`, `Raga`, `Asha`. The size is `3`.
2. `ArrayList.get(1)` reads index `1` directly. The first line is `Raga`.
3. `LinkedList.get(1)` follows one link from the head and then reads `Raga`. The second line is `Raga` too.
4. On a tiny list the gap is invisible. At index `500`, `ArrayList` is one jump and `LinkedList` walks `500` nodes.
5. Each linked node stores the value plus two links. That is extra memory too. Add at the end is usually cheap on `ArrayList`.

When the work is a queue at both ends, reach for `ArrayDeque` before `LinkedList`. The same `List` interface does not mean the same cost.

```java ArrayListPickAnswer.java run
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class ArrayListPickAnswer {
    public static void main(String[] args) {
        // both lists return Raga; the cost of get is what differs
        List<String> songs = new ArrayList<>();
        songs.add("Asha");
        songs.add("Raga");
        songs.add("Asha");
        List<String> chain = new LinkedList<>();
        chain.add("Asha");
        chain.add("Raga");
        chain.add("Asha");
        System.out.println(songs.get(1));
        System.out.println(chain.get(1));
        System.out.println(songs.size());
    }
}
```

**Expected output**

```output
Raga
Raga
3
```

**Edges:** `get(0)` on an empty `LinkedList` throws, the same way it throws on an empty `ArrayList`. With one item, both `get(0)` calls return that item, and the linked walk is zero steps. A duplicate `Asha` stays in both, because both are lists. If the need is a set, do not swap the list implementation. Swap the container.
:::

5. In `Tags`, `add("java")` happens twice and the size is 2. Why? What does `contains("sql")` ask?

:::answer
**Answer:** The size stays `2` when `add("java")` happens twice because a `Set` does not keep a duplicate. The second `"java"` matches the value already stored, through `equals`, so no new item is added. `contains("sql")` asks whether that value is in the set. It does not ask for an index.

1. The first `"java"` enters the set. The size is `1`.
2. `"sql"` is a new value. The size is `2`.
3. The second `"java"` matches. The size stays `2`. The first line is `2`.
4. `contains("sql")` is true. The second line is `true`. `"sql"` has been present since its add.
5. `LinkedHashSet` keeps the order of the first add: `java`, then `sql`. `String.join` puts a comma between them and no space. The third line is `java,sql`.
6. `"mongo"` was never added. The fourth line is `false`.

`String` already ties `equals` and `hashCode` to the text. That is why the second copy is dropped.

```java TagSetAnswer.java run
import java.util.LinkedHashSet;
import java.util.Set;

public class TagSetAnswer {
    public static void main(String[] args) {
        // the second java is a duplicate, so the size stays 2
        Set<String> tags = new LinkedHashSet<>();
        tags.add("java");
        tags.add("sql");
        tags.add("java");
        System.out.println(tags.size());
        System.out.println(tags.contains("sql"));
        System.out.println(String.join(",", tags));
        System.out.println(tags.contains("mongo"));
    }
}
```

**Expected output**

```output
2
true
java,sql
false
```

**Edges:** An empty set has size `0` and `contains` is false. One `"java"` keeps the size at `1`, and the join line is only `java`, with no comma. A second `null` is not a new item in `HashSet` or `LinkedHashSet`. The first `null` is one item. `contains` on a missing value is false, not an exception.
:::

6. If this were a `HashSet`, what would stay the same for size and `contains`, and why would the order of the `String.join` line have no promise?

:::answer
**Answer:** With a `HashSet`, size and `contains` stay as they are. The size is `2`, `contains("sql")` is true, and `contains("java")` is true. The order of a `String.join` line has no promise. A `HashSet` is a hash table. Its walk is not insertion order, and it does not promise the same order on every run. That is why this program does not print a join.

1. The first `"java"` lands in a bucket.
2. `"sql"` picks a bucket from its hash. The size is `2`.
3. The second `"java"` finds the same hash and `equals` true. The size does not grow. The first line is `2`.
4. `contains` searches with that same hash and `equals`. `"sql"` is found. The second line is `true`.
5. `"java"` is found too. The third line is `true`.
6. A join might come out as `java,sql` or as `sql,java`. If a line must be stable, do not write that order down.

Choose `LinkedHashSet` when the screen needs the order of the first add.

```java HashSetOrderAnswer.java run
import java.util.HashSet;
import java.util.Set;

public class HashSetOrderAnswer {
    public static void main(String[] args) {
        // size and contains stay stable; join order would not
        Set<String> tags = new HashSet<>();
        tags.add("java");
        tags.add("sql");
        tags.add("java");
        System.out.println(tags.size());
        System.out.println(tags.contains("sql"));
        System.out.println(tags.contains("java"));
    }
}
```

**Expected output**

```output
2
true
true
```

**Edges:** On an empty `HashSet`, `contains` is false and the size is `0`. One tag keeps the size at `1`. A second `null` does not grow the size. The first `null` is one item. A missing `"mongo"` is false. Do not print an order edge, because that is the part with no promise.
:::

7. Why would a `UpiHandle` without `equals` and `hashCode` keep size 2 for the same text?

:::answer
**Answer:** A `UpiHandle` without `equals` and `hashCode` keeps size `2` for the same text, because the default is identity. Two `new` calls are two objects. The set never learns that the text matches. If `equals` is true, `hashCode` has to match too. Write both from the text, and the second `add` does not grow the size.

1. `PlainHandle` overrides neither method. The first `abhi@upi` is one object. The second `new` is another object.
2. The identities differ, so the set keeps both. The first line is `2`.
3. `KeyedHandle` writes `equals` from `value` and `hashCode` from that same `value`.
4. The second `abhi@upi` matches the first. The size stays `1`. The second line is `1`.
5. Add the same `PlainHandle` reference twice and identity matches. The third line is `1`. Even without `equals`, the same object is not a second item.

The trap is same text with a new object.

```java HandleEqualsAnswer.java run
import java.util.HashSet;
import java.util.Set;

class PlainHandle {
    final String value;

    PlainHandle(String value) {
        this.value = value;
    }
}

class KeyedHandle {
    final String value;

    KeyedHandle(String value) {
        this.value = value;
    }

    public boolean equals(Object other) {
        if (!(other instanceof KeyedHandle)) {
            return false;
        }
        return value.equals(((KeyedHandle) other).value);
    }

    public int hashCode() {
        return value.hashCode();
    }
}

public class HandleEqualsAnswer {
    public static void main(String[] args) {
        // identity keeps two objects; text equality keeps one
        Set<PlainHandle> plain = new HashSet<>();
        plain.add(new PlainHandle("abhi@upi"));
        plain.add(new PlainHandle("abhi@upi"));
        Set<KeyedHandle> keyed = new HashSet<>();
        keyed.add(new KeyedHandle("abhi@upi"));
        keyed.add(new KeyedHandle("abhi@upi"));
        Set<PlainHandle> same = new HashSet<>();
        PlainHandle one = new PlainHandle("abhi@upi");
        same.add(one);
        same.add(one);
        System.out.println(plain.size());
        System.out.println(keyed.size());
        System.out.println(same.size());
    }
}
```

**Expected output**

```output
2
1
1
```

**Edges:** Two different texts, `abhi@upi` and `riya@upi`, stay at size `2` even on `KeyedHandle`. An empty set has size `0`. If `value` can be null, both `hashCode` and `equals` have to handle null, or `add` can throw. Do not change `value` after the object is in the set, or the object sticks in the wrong bucket.
:::

## Assignment

Write `Labels.java`. Build a `List<String>` and put these labels in this order: `"upi"`, `"card"`, `"upi"`, `"card"`, `"upi"`. Print the size. It should be 5, because a list keeps a duplicate.

Then build a `LinkedHashSet<String>` and `add` every value from the list into it. Print the size of the set. It should be 2. Print `String.join(",", set)`. The line should be `upi,card`, because the first time `upi` arrived before `card`, and the later copies do not enter the set.

Rules:

- Keep the variable types as `List` and `Set`. On `new`, use `ArrayList` and `LinkedHashSet`.
- Do not run this assignment with `HashSet`. The order line is produced by the set that remembers insertion.
- Leave index `remove` out of this assignment. The work is removing a duplicate, and the work is keeping the first value.
- Put your own class into a set only after you have written `equals` and `hashCode`. The labels in this assignment are `String`, so `String` already does that work.
- The full solution is not here. The input order and the expected lines are above. The program should compile, and three prints should tell this story: the list is long, the set is short, and the order is the order of the first add.

Bonus: put the same unique labels into a `HashSet`, run join twice, and see whether the order stays firmly `upi,card`. Whatever you see, do not turn it into the expected output. The promise belongs to `LinkedHashSet`.

## Q&A

:::qa
What is the difference between List and Set?
---
A `List` keeps order and allows a duplicate. In `Playlist`, `Asha` appears twice, the size is 3, and `get(1)` is `Raga`. The index starts at 0. `remove(0)` removes the first place, and it does not look for the name `"0"`.

A `Set` removes a duplicate. In `Tags` the second `java` does not grow the size, the size stays 2, and `contains("sql")` is true. A set has no index-based `get`. A line of songs is a list. Unique tags are a set. A saved list of UPI and Card is a list when you must show the order in which the user attached them.
:::

:::qa
Why is ArrayList the everyday list, and why is LinkedList the wrong default?
---
An `ArrayList` keeps an array inside. Adding at the end is usually cheap, and `get` by index is direct. A playlist calls `get` and adds a song at the end, so `ArrayList` fits. `remove(0)` shifts the later items. On a small list that is fine. On a large list, removing from the start again and again is expensive.

A `LinkedList` counts steps while it walks to an index. `get(500)` is a journey of five hundred nodes. Every node keeps extra links. A modern-sounding name is a weak reason to make it the default. For a queue at both ends, `ArrayDeque` is often the more direct tool. Start with `ArrayList`. Change only after you measure.
:::

:::qa
Why is the third line of Playlist equal to Raga?
---
After the adds, the list is `Asha`, `Raga`, `Asha`. Size prints as 3. `get(1)` prints the middle value, `Raga`. `remove(0)` removes the `Asha` at index 0. The remaining list is `Raga`, `Asha`. The new index 0 is `Raga`, so the third line is `Raga` again.

This print is the song now sitting at the front. It is the second `Asha` only if you read the next index. After a remove, the indexes change. `remove(0)` removes by place, and it removes by value when you pass the value instead. `remove("Asha")` would remove the first matching value. On a `List<Integer>`, `remove(0)` is still the index. To remove the value 0 you must pass `Integer.valueOf(0)`.
:::

:::qa
What is the difference between HashSet and LinkedHashSet?
---
Both remove a duplicate, using `equals` and `hashCode`. The size 2 of `Tags` and `contains("sql")` being true would remain on a `HashSet` as well. `HashSet` does not announce the order of a walk. The join might come out as `sql,java`.

`LinkedHashSet` keeps the order of the first add in a chain. The second `java` does not enter the chain. `String.join(",", tags)` therefore prints `java,sql`, with no space after the comma. Choose `LinkedHashSet` when the user should see tags in that same sequence. When you only need membership, `HashSet` is enough. When you need a sorted order, `TreeSet` is a different tool.
:::

:::qa
Why do equals and hashCode matter in a set?
---
A `HashSet` picks a bucket from `hashCode` and makes the final identification with `equals`. If `equals` is true, `hashCode` must be the same. `String` fulfills this contract, so two `"java"` values are one item. Write only `equals` and leave `hashCode` out, and the same text can sit in two buckets, and the duplicate can survive inside the set.

Picture a `UpiHandle` with only one text field and neither method. Two `new UpiHandle("abhi@upi")` calls will give the set a size of 2, because the identity differs. Write `equals` and `hashCode` from that text and the size becomes 1. After the value is in the set, do not change that field. The bucket would go stale and `contains` would miss it.
:::

:::qa
Why keep a List variable and an ArrayList object apart?
---
`List<String> songs = new ArrayList<>()` keeps the type on the interface and the object on the class. `main` uses `add`, `get`, `remove`, and `size`. All of those live on `List`. If the implementation changes tomorrow, the variable's type stays. The same pattern sits on `Set` and `LinkedHashSet`, and it matches keeping UPI or Card behind a `Payment`.

`new List` does not compile, because `List` is an interface. `ArrayList` is a concrete class. The diamond reads `String` from the left side. `LinkedList` is absent here because the `get` work is direct on `ArrayList`. The interface is the same. The cost is different.
:::
