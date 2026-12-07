---
title: "LRU cache"
slug: lru-cache
section: lld
description: "Capacity 2: get makes key 1 recent, so put 3 evicts 2. A miss does not insert."
tags: ["lru","cache","evict"]
code: java
---

## Why it matters

A cache that forgets at random will drop the key the caller just read. Least recently used means a get counts as a use. The order is the design. The map is just the storage that can remember that order.

## Definition

RecentBox uses a LinkedHashMap in access order. Capacity is 2. put adds. When size passes the cap, the first key in iteration order is the least recently used, and it is removed. get of a present key moves it to the recent end because the map is built with access order. get of a missing key returns miss and does not insert. LruMiss shows that on capacity 1: get 9 miss, put 4, put 5 evicts 4.

Read a low-level design as classes, not as a drawing of servers. A class is a noun with data it is allowed to change. A method is a verb that either changes that data or answers a question about it. If two verbs live on one class and they change for different reasons, split them. If a caller must know the concrete class, depend on an interface and pass the concrete class in. The build compiles each file for Java 21 and checks the printed lines. Those lines are the dry run. A second run prints the same lines, because the input is fixed in main. Say the invariant before you say the class name. A spot holds one plate or none. A seat is free or booked. A cache of size 2 forgets the least recent key. If you cannot point at the field that stores that fact, the design is still a sentence.

## Example

Brute force is one class that parks, charges, prints, and remembers every rule. The better step names the nouns and gives each noun one job. The optimal step is the small program the build runs: the class holds the rule, and the printed lines are the rule applied to one input.

Capacity 2. put 1, put 2, get 1, put 3 evicts 2.

```java LruTrace.java run
class RecentBox {
    private final int cap;
    private final java.util.LinkedHashMap<Integer, String> map;

    RecentBox(int cap) {
        this.cap = cap;
        this.map = new java.util.LinkedHashMap<>(16, 0.75f, true);
    }

    String get(int key) {
        String value = map.get(key);
        if (value == null) {
            return "miss";
        }
        return value;
    }

    String put(int key, String value) {
        map.put(key, value);
        if (map.size() <= cap) {
            return "put " + key;
        }
        Integer oldest = map.keySet().iterator().next();
        map.remove(oldest);
        return "put " + key + " evict " + oldest;
    }
}

public class LruTrace {
    public static void main(String[] args) {
        // Capacity 2. get(1) makes key 1 recent, so put(3) evicts key 2.
        RecentBox cache = new RecentBox(2);
        System.out.println(cache.put(1, "A"));
        System.out.println(cache.put(2, "B"));
        System.out.println("get 1 " + cache.get(1));
        System.out.println(cache.put(3, "C"));
        System.out.println("get 2 " + cache.get(2));
        System.out.println("get 3 " + cache.get(3));
    }
}
```

**Expected output**

```output
put 1
put 2
get 1 A
put 3 evict 2
get 2 miss
get 3 C
```

get 9 is a miss and does not create a key. Capacity 1 then evicts 4 when 5 arrives.

```java LruMiss.java run
class TinyRecent {
    private final int cap;
    private final java.util.LinkedHashMap<Integer, String> map;

    TinyRecent(int cap) {
        this.cap = cap;
        this.map = new java.util.LinkedHashMap<>(16, 0.75f, true);
    }

    String get(int key) {
        String value = map.get(key);
        if (value == null) {
            return "miss";
        }
        return value;
    }

    String put(int key, String value) {
        map.put(key, value);
        if (map.size() <= cap) {
            return "put " + key;
        }
        Integer oldest = map.keySet().iterator().next();
        map.remove(oldest);
        return "put " + key + " evict " + oldest;
    }
}

public class LruMiss {
    public static void main(String[] args) {
        // A miss does not insert. Capacity 1 evicts the older key on the next put.
        TinyRecent cache = new TinyRecent(1);
        System.out.println("get 9 " + cache.get(9));
        System.out.println(cache.put(4, "D"));
        System.out.println(cache.put(5, "E"));
        System.out.println("get 4 " + cache.get(4));
        System.out.println("get 5 " + cache.get(5));
    }
}
```

**Expected output**

```output
get 9 miss
put 4
put 5 evict 4
get 4 miss
get 5 E
```

put 1, put 2. The older key is 1. get 1 returns A and makes 1 recent, so 2 is now older. put 3 must evict 2. get 2 is miss. get 3 is C. Separately, get 9 on an empty cache is miss and the size stays 0. put 4 fills it. put 5 evicts 4. get 4 is miss. get 5 is E.

An interview design is finished when someone else can implement the class from your sentences. Name the field that stores the fact. Name the method that is allowed to change it. Name the line the method returns when the change is refused. If you skip the refusal, the happy path is a demo and not a rule. The programs in this course fix the input in main so the build can check that refusal. A spot that already holds a plate prints full. A seat that is already booked prints taken. A floor outside the shaft prints reject. A bill that does not divide prints a remainder. A cache get that finds nothing prints miss and does not invent a key. A roll that would pass the last square leaves the token where it was. A second cancel refunds nothing because the coins already left. Those lines are the design. The class name is the label you add after you can recompute the line. When two classes appear, ask which one owns the field. The parking spot owns the plate. The hall owns the map of seats. The checkout desk owns no payment vendor. It owns a port. The factory owns the mapping from a name to a meal. The trip owns no fare number. The plan does. If both classes think they own the same field, the next edit will break one of them and the print will drift. Draw the box only after you can say the field, the method, and the refusal. A box with only a name is a noun you have not cut out of the sentence yet. Adverbs such as quickly are not classes. Numbers such as a price often are fields, even though they look small. Keep the method small enough that the printed line is one decision. A method that parks, charges, and emails is three reasons to change wearing one name. Split them until each print belongs to one class. Then read the output fence from the top and match each line to that decision. If a line has no decision, delete it. If a decision has no line, the build is not checking the rule you care about. Trace one object, not the whole system. Pick the spot, the seat, the lift, the cache, or the coin box. Write its fields on one line. Apply one method. Write the fields again. If a field changed and the print does not mention it, the caller cannot see the rule. If the print mentions a change and no field moved, the method is lying. Do this on paper before you trust the class name. A second object appears only when the first object would have to change for a new reason. The receipt does not belong in the amount gate. The banner does not belong inside publish. The sauce does not force a new burger class. Pass the collaborator in, or wrap it, or notify it. Then the build's second line is the proof: full, taken, reject, remainder, miss, or refund 0. Match that word to the field you wrote down. That match is the whole of low-level design in this course.

## Dry run

Order after get 1: key 2 then key 1. put 3 drops 2. Miss on 9 inserts nothing. Capacity 1: 4 then 5, and 4 is gone. Read each printed line again and name the field that changed, or the field that stayed, before you leave the sample.

## Common mistakes

- Evicting the key you just got.
- Treating a miss as a put of a null value.
- Using a HashMap and hoping the iteration order is recency.
- Forgetting that access order is a constructor flag. The default map does not move keys on get.

## Summary

- Least recently used is an order. get updates that order.
- Capacity 2: put 1, put 2, get 1, put 3 evicts 2.
- get 2 is then a miss. get 3 returns C.
- A miss does not insert. get 9 on an empty box stays a miss.
- LinkedHashMap in access order is what makes get move the key.

## Practice

1. Why does put 3 evict 2 and not 1?

:::answer
get 1 ran after put 2, so 1 is newer than 2.
:::

2. What does get 9 print?

:::answer
get 9 miss. The cache does not gain a key.
:::

3. What does capacity 1 evict?

:::answer
4, when 5 is put. get 4 is then a miss and get 5 is E.
:::

## Interview Q&A

:::qa
What does access order mean?
---
A get of an existing key moves it to the most recent end. The other end is the one put evicts.
:::

:::qa
Why not HashMap?
---
HashMap does not promise that the first key is the least recently used. This design needs that order.
:::

:::qa
Does a miss count as use?
---
No. There is no key to move. The method returns miss and leaves the map alone. The printed line is the rule on one input.
:::

:::qa
Where is the capacity checked?
---
After put. If size is above the cap, remove the current eldest key. The printed line is the rule on one input.
:::

:::qa
What is a later limit?
---
Time to live. This cache has no clock. Age is only uses. The printed line is the rule on one input.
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
