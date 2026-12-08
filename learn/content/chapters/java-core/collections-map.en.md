---
title: Collections Map
slug: collections-map
section: java-core
description: HashMap keys and values, overwrite, and a small word count.
tags: [hashmap, map, collections]
---

## Why it matters

Abhishek, picture two names in your phone. Riya's number is 80000. Your number was 90000, and then it became 91111. You do not have Aman's number at all. You could write this problem with a list, and every lookup would count the whole line. A map pulls the number straight from the name. The name is the key. The number is the value.

This chapter asks three questions. Why are a key and a value different from a list? What happens to the old value when the same key is put into a HashMap again? How do you walk the inside of a map when the print order is not firm?

The examples stay small. The phone book calls `put` three times and two keys remain. The word count counts `java` twice inside a small list. Both programs are complete files, with `main`. The output is written below. Write the three lines yourself first, then run them.

## Definition

A map stores a value under a key. HashMap answers get and containsKey from the key's hashCode and equals. A missing key returns null from get, which is also a stored null value, so containsKey is the test for presence. Keys are unique. A second put of the same key replaces the value.

:::diagram
title: A teaching bin for HashMap
caption: This is a small bin picture, not data from a product. A teaching hash picks the bin. java and jar share one bin as a chain. map is in a different bin.
lane: bin 0 empty
lane: bin 1 | map
lane: bin 2 | java | jar
lane: bin 3 empty
:::

## Example

Brute force scans a list of pairs for the key. The better and optimal structure for that lookup is the map: one put, then get by key. Building the map is the setup cost. Each later lookup is expected constant time. Printing the whole map and trusting its order is the brute mistake. The order of a HashMap is not part of the answer.

#### 1.1 Not a list

String keys care about case. `"Abhishek"` and `"abhishek"` are two keys. Java does not treat them as one. The spelling you write in `put` is the spelling `get` needs.

#### 1.2 put and get

`size()` counts keys, and it does not count `put` calls. Three `put` calls and two keys mean the size is 2. That is the phone book of the next section. First, keep the method names in your hands: `put`, `get`, `size`.

#### 2.1 Same key overwrites

This is a place where people hide a bug. They think `put` always adds, the way `ArrayList.add` does. A map both adds and replaces. The difference sits on the key. A new key is an add. An old key is a replace. You can see the difference with `size()`. On an add, the size grows. On a replace, the size stays the same.

The file below is the whole phone book. Three `put` calls, then the size, then Abhishek's value, then a name that is absent from the book.

```java PhoneBook.java run
import java.util.HashMap;
import java.util.Map;

public class PhoneBook {
    public static void main(String[] args) {
        Map<String, String> book = new HashMap<>();
        book.put("Abhishek", "90000");
        book.put("Riya", "80000");
        // Same key again: old number is replaced
        book.put("Abhishek", "91111");
        System.out.println(book.size());
        System.out.println(book.get("Abhishek"));
        System.out.println(book.getOrDefault("Aman", "missing"));
    }
}
```

**Expected output**

```output
2
91111
missing
```

```bash
javac PhoneBook.java
java PhoneBook
```

Do not pass `book` straight to `println`. There is no promise that a `HashMap` keeps the same order on every run. That is why this program prints the size and known keys. The order of those three lines will always stay the same.

#### 2.2 getOrDefault and null

`containsKey` is a direct question: is this key in the map? What the value is, that is a separate question. When the value can be null, `get` alone is not enough. `containsKey` tells you the key exists. Then you read the value. When you are sure the value is never stored as null, `getOrDefault` handles a missing key in a clean way.

```java WordCount.java run
import java.util.HashMap;
import java.util.Map;

public class WordCount {
    public static void main(String[] args) {
        String[] words = {"java", "sql", "java"};
        Map<String, Integer> counts = new HashMap<>();
        for (String word : words) {
            // Absent word counts as 0, then we add one
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }
        System.out.println(counts.get("java"));
        System.out.println(counts.get("sql"));
    }
}
```

**Expected output**

```output
2
1
```

Read and write a `HashMap` from one thread, as far as this chapter goes. If two threads `put` at the same time, this class does not protect that shared map. The chapter on threads comes later. One `main` is enough here.

> Remember: a new put on the same key removes the old value, and do not print a HashMap directly, because its order is not firm.

#### 3.1 entrySet

The shape of the loop is this. It is not a complete file. It is the piece you write inside `main` when the pairs must be read. No runnable program in this chapter prints this loop.

```text
for (Map.Entry<String, String> row : book.entrySet()) {
    String name = row.getKey();
    String phone = row.getValue();
}
```

`book.entrySet()` gives the pairs. Each `row` is one pair. `name` is the key. `phone` is the value. You can keep them in separate variables and do your own work: build a line, add a total, or skip one key. `keySet()` gives only the keys, and then you pull the value with `get`. `entrySet` gives both together, so it is the direct walk.

`values()` gives only the values, without the keys. It is useful when you want a list of phone numbers and you do not want the names. When you want to see a count or a pair, `entrySet` is more useful, because the key tells you what the number belongs to.

#### 3.2 TreeMap is sorted keys

A `TreeMap` keeps placing keys on every `put`, so it does a little more work than a plain lookup. Stay on `HashMap` until you need a sorted walk. When you need it, choose `TreeMap` because the keys must stay sorted.

## Dry run

PhoneBook prints 2. That is a count of entries, or a value stored under one name. Find the put calls and the get that feeds the print. WordCount prints 2. Two words shared a count, or two distinct words were counted, and the printed number is the value the code selected. Do not sort the map to explain the number. Read the counter.

## Common mistakes

- get returning null, and not knowing whether the key is missing or the value is null.
- A mutable object as a key, then changing it. The map cannot find it again.
- Relying on HashMap iteration order in a test.
- Using == on the value from get when the value is text. Use equals.

## Summary

- **1. Key and value.** The place has a number: 0, then 1, then 2.
- **2. HashMap habits.** A second `put` on the same key removes the old value.
- **3. Walking the map.** Sometimes you must see every pair, and the pair is not one known key.
- a new put on the same key removes the old value, and do not print a HashMap directly, because its order is not firm.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. In the phone book, `put` happens three times and `size` is 2. Why?

:::answer
**Answer:** After three `put` calls the size is `2` because a map counts keys, not calls. The first `put` creates the key `Abhishek`. The second creates the key `Riya`. The third `put` changes the value on that same `Abhishek` key.

```java PhoneSizeAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class PhoneSizeAnswer {
    public static void main(String[] args) {
        // the third put replaces a key, so size stays 2
        Map<String, String> book = new HashMap<>();
        book.put("Abhishek", "90000");
        book.put("Riya", "80000");
        book.put("Abhishek", "91111");
        System.out.println(book.size());
        System.out.println(book.containsKey("Abhishek"));
        System.out.println(book.containsKey("Riya"));
    }
}
```

**Expected output**

```output
2
true
true
```
:::

2. Why does `get("Abhishek")` refuse to return 90000? Does Riya's value stay in the map, or does it leave?

:::answer
**Answer:** `get("Abhishek")` does not return `90000` because the third `put` already wrote `91111` on that key. The old number is not saved anywhere. Riya's value stays in the map. Her key is different, so the replace on Abhishek does not touch it. 1.

```java KeyReplaceAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class KeyReplaceAnswer {
    public static void main(String[] args) {
        // the later number on Abhishek wins; Riya stays
        Map<String, String> book = new HashMap<>();
        book.put("Abhishek", "90000");
        book.put("Riya", "80000");
        book.put("Abhishek", "91111");
        System.out.println(book.get("Abhishek"));
        System.out.println(book.get("Riya"));
        System.out.println(book.size());
    }
}
```

**Expected output**

```output
91111
80000
2
```
:::

3. Why does `getOrDefault` write `missing` for Aman? What does a direct `get("Aman")` return?

:::answer
**Answer:** `getOrDefault` writes `missing` for Aman because that key was never `put`. The method returns the second argument when the key is absent. A direct `get("Aman")` returns null. `println` shows that null as the word `null`.

```java MissingKeyAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class MissingKeyAnswer {
    public static void main(String[] args) {
        // Aman was never put, so the default stands in for null
        Map<String, String> book = new HashMap<>();
        book.put("Abhishek", "91111");
        book.put("Riya", "80000");
        System.out.println(book.getOrDefault("Aman", "missing"));
        System.out.println(String.valueOf(book.get("Aman")));
    }
}
```

**Expected output**

```output
missing
null
```
:::

## Interview Q&A

:::qa
What is the difference between HashMap and ArrayList?
---
An ArrayList moves by index. The first place is 0, and the next is 1. The same value can occupy two places, and `add` always attaches a new item. A HashMap moves by key. The key is the name, and the value is the data that sits with it. The same key does not stay twice.
:::

:::qa
What happens when put is called again on the same key?
---
The old value leaves and the new value sits on that same key. The size does not grow. In the phone book Abhishek is 90000 first, then 91111. `size` stays 2 because Riya is a different key and Abhishek is one key. If you also need the old number, do not keep the value as one `String`.
:::

:::qa
What is the difference between get and getOrDefault?
---
`get` returns `null` for a missing key. `getOrDefault` returns the value you call the default, for a missing key. In the phone book the default for Aman is `missing`, so the third line is that word. If the key is present, both methods return the stored value.
:::

:::qa
Why is printing a HashMap directly a weak idea?
---
A `HashMap` keeps keys in an internal structure whose walk order is neither A to Z nor insertion order. Today `println(book)` can show one order. Another machine or another run can show another order. The expected output of a lesson then stops being firm. Take the value you need with `get`.
:::

:::qa
How do you walk a map with entrySet?
---
`entrySet` turns every pair into an entry. In the loop, `getKey` gives the key and `getValue` gives the value. In a phone book the name and the number arrive together. `keySet` gives only the keys, and then a separate `get` is required. When you need both the key and the value, `entrySet` is the direct path.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [The Map interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
2. [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html)
3. [Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
4. [Object as a key](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
5. [Map implementations](https://docs.oracle.com/javase/tutorial/collections/implementations/map.html)
6. [The Set interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/set.html)
