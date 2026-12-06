---
title: Collections Map
slug: collections-map
section: java-core
description: HashMap keys and values, overwrite, and a small word count.
tags: [hashmap, map, collections]
---

## Introduction

Abhishek, picture two names in your phone. Riya's number is 80000. Your number was 90000, and then it became 91111. You do not have Aman's number at all. You could write this problem with a list, and every lookup would count the whole line. A map pulls the number straight from the name. The name is the key. The number is the value.

This chapter asks three questions. Why are a key and a value different from a list? What happens to the old value when the same key is put into a HashMap again? How do you walk the inside of a map when the print order is not firm?

The examples stay small. The phone book calls `put` three times and two keys remain. The word count counts `java` twice inside a small list. Both programs are complete files, with `main`. The output is written below. Write the three lines yourself first, then run them.

The same table shows up every day in a backend job. A user id to a profile, an item code to a price, a word to its count. A database also often finds a row from one key. The habit here is direct. Think of the key first, then think of the value. A new `put` on the same key stores a new value. A new entry appears when the key itself is new.

## 1. Key and value

:::company
name: Swiggy
hi: Swiggy restaurant id se kitchen dhoondh sake. Id key hai, kitchen value hai. Yeh khule mein dikhta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai.
en: Swiggy looks up a kitchen from a restaurant id. That is the same idea as a map. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Id to kitchen
subtitle: Like Swiggy finding a kitchen from a restaurant id
nodes: Id | Map | Kitchen
captions: key | lookup | value
pill: ok | one pair
step: 1. The id is the key | The customer chooses a restaurant | focus: 0
step: 2. The kitchen is the value | One id keeps one kitchen | focus: 1
step: 3. Kitchen | In "Id to kitchen", Kitchen is the last stop, after Map. The note "value" is what you check on this stop: Kitchen means value at this moment. | focus: 2
:::

### 1.1 Not a list

:::steps
title: Not a list
subtitle: Like a worked trace of Not a list
nodes: get(0) | "Abhishek" | "91111" | "rice"
captions: start | check | result | edge
pill: ok | trace
step: 1. get(0) | The place has a number: 0, then 1, then 2. | focus: 0
step: 2. "Abhishek" | When you say get(0), you receive the first item. | focus: 1
step: 3. "91111" | If Riya's number sits somewhere in that line and you forgot the index, you have to look at every item. | focus: 2
step: 4. "rice" | The same value does not stay twice in a set, and "what is Riya's number" is not its question. | focus: 3
:::

A list is a line. The place has a number: 0, then 1, then 2. When you say `get(0)`, you receive the first item. If Riya's number sits somewhere in that line and you forgot the index, you have to look at every item. A set is different. The same value does not stay twice in a set, and "what is Riya's number" is not its question. A set stores only the value.

A map stores a thing made of two parts. The key is the part you search with. The value is the part that sits with that key. In the phone book, `"Abhishek"` is the key and `"91111"` is the value. In a grocery list, `"rice"` can be the key and the price can be the value. One key holds one value at a time. Two different keys can hold the same value. Riya and Aman can both have the number 80000, because the keys differ. Two Abhishek keys cannot exist together.

| | List | Map |
| --- | --- | --- |
| Name used to look up | index, from 0 | key, such as a name |
| The same thing again | a list can hold it twice | the same key keeps one value |
| Order | the order of indexes | HashMap makes no firm promise |

`Map` is an interface. `HashMap` is a class that implements that interface. You keep the variable's type as `Map` and you build the object with `new HashMap<>()`. If sorted keys are needed tomorrow, the object can be a `TreeMap` and the variable's type can stay `Map`. The programs in this chapter use `HashMap`, because they want a value from a key, and they do not want a sorted walk.

String keys care about case. `"Abhishek"` and `"abhishek"` are two keys. Java does not treat them as one. The spelling you write in `put` is the spelling `get` needs.

### 1.2 put and get

`put(key, value)` stores a pair. `get(key)` returns the value of that pair. Both methods understand the map by key, and they understand it by index only on a list. You write the key type and the value type with generics. The phone book is `Map<String, String>`: the name is text, and the number is text. The word count is `Map<String, Integer>`: the word is text, and the count is a number. The integer wrapper is there because a generic type asks for an object. `int` does not become a type parameter directly. That is a small reminder from the wrapper chapter.

A `HashMap` uses `hashCode` to find a key, then confirms with `equals`. `String` already keeps both methods correct, so `"java"` and `"java"` are one key. If you later make your own class a key, you will have to write both `equals` and `hashCode`, and the two will have to agree. In this chapter the keys are `String`, so `String` already does that work.

One more habit: do not change a key after it is in the map. A string does not change, so it is safe. If the key is an object whose field you change after `put`, the map keeps looking in the old place and `get` can come back empty-handed. The programs here do not have that scene. Remember the rule when your own class becomes a key.

`size()` counts keys, and it does not count `put` calls. Three `put` calls and two keys mean the size is 2. That is the phone book of the next section. First, keep the method names in your hands: `put`, `get`, `size`.

## 2. HashMap habits

:::company
name: Netflix
hi: Netflix restaurant id se kitchen dhoondh sake. Id key hai, kitchen value hai. Yeh khule mein dikhta hai: viewer play dabata hai aur woh title stream hona shuru hota hai.
en: Netflix looks up a kitchen from a restaurant id. That is the same idea as a map. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Same id, new note
subtitle: Like Netflix writing a new kitchen note on the same restaurant id
nodes: Id | Put | Kitchen
captions: key | overwrite | last
pill: ok | replace
step: 1. The first put stores a note | The id sits with the old kitchen | focus: 0
step: 2. The second put replaces it | The size stays put and the value is new | focus: 1
step: 3. Kitchen | In "Same id, new note", Kitchen is the last stop, after Put. The note "last" is what you check on this stop: Kitchen means last at this moment. | focus: 2
:::

### 2.1 Same key overwrites

:::steps
title: Same key overwrites
subtitle: Like a worked trace of Same key overwrites
nodes: put | String | ArrayList.add | size()
captions: start | check | result | edge
pill: ok | trace
step: 1. put | A second on the same key removes the old value. | focus: 0
step: 2. String | A new row is not created. | focus: 1
step: 3. ArrayList.add | In the phone book the first gives Abhishek 90000. | focus: 2
step: 4. size() | The third writes 91111 on that same key. | focus: 3
:::

A second `put` on the same key removes the old value. A new row is not created. In the phone book the first `put` gives Abhishek 90000. The third `put` writes 91111 on that same key. In between, Riya's 80000 stays in its place. Abhishek appears once in the map. He has the new number. The old number was not saved anywhere. If both numbers are required, the value should be a list, or there should be two different keys. The value in this program is one `String`, so one number wins: the one from the last `put`.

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

The first line is 2 because there are two keys: Abhishek and Riya. Three `put` calls do not build three rows. The second line is 91111, and it is 90000 only in the earlier put, because the later number arrived on the same key. The third line is `missing` because Aman was never `put`. Riya's value 80000 sits in the map. We do not print it, so Riya's number does not appear in the output. She did not vanish.

```bash
javac PhoneBook.java
java PhoneBook
```

Do not pass `book` straight to `println`. There is no promise that a `HashMap` keeps the same order on every run. That is why this program prints the size and known keys. The order of those three lines will always stay the same.

### 2.2 getOrDefault and null

`get` returns `null` for a missing key. `System.out.println` turns that `null` into the word `null` and shows it. The crash arrives when you call a method on that result, such as length. In the phone book Aman is missing. `book.get("Aman")` is null. `getOrDefault("Aman", "missing")` gives you the text you wrote in the second argument, in place of that null. The program writes `missing` on the third line for that reason, and it writes `null` only if you call `get` alone.

The default arrives only when the key is absent. If the key is present and its value was stored as `null` on purpose, `getOrDefault` will also return `null`. It will not return the default. The rule inside is this: look at the value first, and if the value is null ask `containsKey` whether the key exists. The key exists and the value is null, so the result is null. The key does not exist, so the result is the default. The values in this phone book are not null. Aman's key itself is absent. That is why the default appears.

`containsKey` is a direct question: is this key in the map? What the value is, that is a separate question. When the value can be null, `get` alone is not enough. `containsKey` tells you the key exists. Then you read the value. When you are sure the value is never stored as null, `getOrDefault` handles a missing key in a clean way.

The word count stands on this habit. The first time a new word arrives, its count is absent from the map. `get` returns null. Add `1` to null and the program crashes, because null is not a number. `getOrDefault(word, 0)` treats a missing word as 0. Then `+ 1` turns that into 1. The second time the same word arrives, the old count is found, 1 is added to it, and `put` writes the new number. The same key overwrites, and here the overwrite is what grows the count.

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

The first `java`: default 0, put 1. Then `sql`: default 0, put 1. Then `java` again: the map returns 1, put 2. At the end `get("java")` is 2 and `get("sql")` is 1. The array had three words. The map has two keys. We do not print the whole map. We print the keys we know by name, so the output is these two lines on every run.

Read and write a `HashMap` from one thread, as far as this chapter goes. If two threads `put` at the same time, this class does not protect that shared map. The chapter on threads comes later. One `main` is enough here.

> Remember: a new put on the same key removes the old value, and do not print a HashMap directly, because its order is not firm.

## 3. Walking the map

:::company
name: IRCTC
hi: IRCTC restaurant id se kitchen dhoondh sake. Id key hai, kitchen value hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC looks up a kitchen from a restaurant id. That is the same idea as a map. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Walk every pair
subtitle: Like IRCTC looking at every id and kitchen together
nodes: Entry | Id | Kitchen
captions: entrySet | key | value
pill: ok | walk
step: 1. An entry is a pair | The id and the kitchen arrive together | focus: 0
step: 2. A sorted walk is another map | Choose TreeMap when key order matters | focus: 1
step: 3. Kitchen | In "Walk every pair", Kitchen is the last stop, after Id. The note "value" is what you check on this stop: Kitchen means value at this moment. | focus: 2
:::

### 3.1 entrySet

:::steps
title: entrySet
subtitle: Like a worked trace of entrySet
nodes: entrySet | getKey() | getValue() | main
captions: start | check | result | edge
pill: ok | trace
step: 1. entrySet | Sometimes you must see every pair, and the pair is not one known key. | focus: 0
step: 2. getKey() | It is a set in which every item is an entry. | focus: 1
step: 3. getValue() | On an entry, gives the name and gives the value that sits with it. | focus: 2
step: 4. main | In a phone book the key is a friend's name and the value is the number. | focus: 3
:::

Sometimes you must see every pair, and the pair is not one known key. `entrySet` is for that. It is a set in which every item is an entry. On an entry, `getKey()` gives the name and `getValue()` gives the value that sits with it. In a phone book the key is a friend's name and the value is the number. In a word count the key is the word and the value is the count.

The shape of the loop is this. It is not a complete file. It is the piece you write inside `main` when the pairs must be read. No runnable program in this chapter prints this loop.

```text
for (Map.Entry<String, String> row : book.entrySet()) {
    String name = row.getKey();
    String phone = row.getValue();
}
```

`book.entrySet()` gives the pairs. Each `row` is one pair. `name` is the key. `phone` is the value. You can keep them in separate variables and do your own work: build a line, add a total, or skip one key. `keySet()` gives only the keys, and then you pull the value with `get`. `entrySet` gives both together, so it is the direct walk.

If you attach `println` inside this loop and the map is a `HashMap`, the order of the lines can be one thing today and another thing tomorrow. The JDK makes no promise about that order. That is why this chapter has no expected output for that print. The numbers we need, we pull with `get`, one key at a time. We captured that order from the lines of `println`, and we captured it from the inside order of the map only when the map type promises an order.

`values()` gives only the values, without the keys. It is useful when you want a list of phone numbers and you do not want the names. When you want to see a count or a pair, `entrySet` is more useful, because the key tells you what the number belongs to.

### 3.2 TreeMap is sorted keys

:::steps
title: TreeMap is sorted keys
subtitle: Like a worked trace of TreeMap is sorted keys
nodes: TreeMap | Map | put | get
captions: start | check | result | edge
pill: ok | trace
step: 1. TreeMap | The difference is that the keys stay sorted. | focus: 0
step: 2. Map | With string keys, a walk moves from A toward Z. | focus: 1
step: 3. put | With integer keys, the smaller number comes first. | focus: 2
step: 4. get | If the phone book were a and the keys were Abhishek and Riya, the walk would give Abhishek first and then Riya, in spelling order. | focus: 3
:::

`TreeMap` is also a `Map`. `put` and `get` exist on it too. The difference is that the keys stay sorted. With string keys, a walk moves from A toward Z. With integer keys, the smaller number comes first. If the phone book were a `TreeMap` and the keys were Abhishek and Riya, the walk would give Abhishek first and then Riya, in spelling order. `HashMap` does not follow that order.

Take a `TreeMap` when sorted keys are part of the identity of that collection. A screen that always shows names from A to Z. A table where you always ask for the smallest key or the largest key. `firstKey` and `lastKey` give those, when the map is not empty. If you need to print once and then forget the order, sorting a list is enough. If you only need lookup, and you do not need order, `HashMap` is enough. Finding a phone number is `HashMap` work. Keeping names sorted all the time can be `TreeMap` work.

Insertion order is a different thing. It is not sorted order. The first `put` appears first: that is what `LinkedHashMap` does. The programs in this chapter do not use it. Remember the name so you do not force an order out of a `HashMap`. Three options are direct. Order does not matter: `HashMap`. The order of insertion is the order you want: `LinkedHashMap`. Sorted keys: `TreeMap`.

A `TreeMap` key must be comparable, or you pass a comparator to the constructor. `String` and `Integer` are comparable. A `TreeMap` does not accept a null key. `put(null, "90000")` throws `NullPointerException` on it. A `HashMap` keeps one null key. This phone book has no null key. Do not treat the two classes as the same thing when the key is null rather than merely missing.

A `TreeMap` keeps placing keys on every `put`, so it does a little more work than a plain lookup. Stay on `HashMap` until you need a sorted walk. When you need it, choose `TreeMap` because the keys must stay sorted.

## Summary

- **1. Key and value.** The place has a number: 0, then 1, then 2.
- **2. HashMap habits.** A second `put` on the same key removes the old value.
- **3. Walking the map.** Sometimes you must see every pair, and the pair is not one known key.
- a new put on the same key removes the old value, and do not print a HashMap directly, because its order is not firm.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. In the phone book, `put` happens three times and `size` is 2. Why?

:::answer
**Answer:** After three `put` calls the size is `2` because a map counts keys, not calls. The first `put` creates the key `Abhishek`. The second creates the key `Riya`. The third `put` changes the value on that same `Abhishek` key. No new row appears, so the size stays put.

`put` is not an always-add operation the way a list `add` is. A new key adds. An old key replaces.

1. `put("Abhishek", "90000")` makes the size `1`.
2. `put("Riya", "80000")` makes the size `2`.
3. `put("Abhishek", "91111")` leaves the size at `2`. The first line is `2`.
4. `containsKey("Abhishek")` is true. The key stayed. The value changed.
5. `containsKey("Riya")` is true. The middle key is still there.

`size()` is how you see the split. An add grows the size. A replace leaves the size where it was.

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

**Edges:** An empty map has size `0`. One `put` makes the size `1`. A second `put` of the exact same key and the same value still does not grow the size. `HashMap` can keep one null key. A second null key is a replace, not a new row. `TreeMap` rejects a null key.
:::

2. Why does `get("Abhishek")` refuse to return 90000? Does Riya's value stay in the map, or does it leave?

:::answer
**Answer:** `get("Abhishek")` does not return `90000` because the third `put` already wrote `91111` on that key. The old number is not saved anywhere. Riya's value stays in the map. Her key is different, so the replace on Abhishek does not touch it.

1. The first `put` gives Abhishek `90000`.
2. Riya receives `80000`. That is a second key.
3. The third `put` sets Abhishek's value to `91111`. `90000` is gone.
4. `get("Abhishek")` returns whatever was written last. The first line is `91111`.
5. `get("Riya")` is `80000`. The second line is `80000`. The size is still `2`, which is the third line.

If both numbers are required, the value has to be a list, or the keys have to differ. This program's value is one `String`, so the last `put` wins.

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

**Edges:** A missing key, such as Aman, makes `get` return null. That is a different problem from the overwritten `90000`. After a single put, `get` returns that first value. An empty-string key `""` is its own key and does not match `Abhishek`. Writing `91111` a second time leaves `get` at `91111`.
:::

3. Why does `getOrDefault` write `missing` for Aman? What does a direct `get("Aman")` return?

:::answer
**Answer:** `getOrDefault` writes `missing` for Aman because that key was never `put`. The method returns the second argument when the key is absent. A direct `get("Aman")` returns null. `println` shows that null as the word `null`. The crash comes when the next step calls a method on that result.

1. The book holds only `Abhishek` and `Riya`. There is no row for Aman.
2. `getOrDefault("Aman", "missing")` looks inside: the key is absent. It returns `"missing"`. The first line is `missing`.
3. `get("Aman")` finds no value and returns null.
4. `String.valueOf` turns that null into the text `null`. The second line is `null`.
5. `null.length()` would throw `NullPointerException`. The print itself is safe. The next method call is not.

The default appears when the key is absent. A value stored on purpose as null is the next question.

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

**Edges:** On an empty map every name is missing, so the default is what comes back. If Aman is the one key and the value is `"90000"`, `getOrDefault` returns that value and skips the default. `containsKey("Aman")` is false in the program above. `HashMap` can keep a null key as one key. `get` alone cannot separate a missing key from a null value.
:::

4. If the key is present and the value is `null`, why does `getOrDefault` withhold the default?

:::answer
**Answer:** When the key is present and the value is `null`, `getOrDefault` withholds the default. It returns that `null`. The rule is: look at the mapping first. If a mapping exists, even with a null value, the result is that value. The default arrives only when the key is absent.

1. `put("Aman", null)` puts the key in the book. The value is null on purpose.
2. `getOrDefault("Aman", "missing")` finds the key. It never moves on to `"missing"`. The first line is `null`.
3. `containsKey("Aman")` is true. The second line is `true`. Whether the key exists is a separate question from `get`.
4. `remove("Aman")` deletes the mapping.
5. The key is now absent. `getOrDefault` returns `"missing"`. The third line is `missing`.

`get` alone cannot say, from a null, whether the key was there. `containsKey` asks that question.

```java NullValueAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class NullValueAnswer {
    public static void main(String[] args) {
        // a stored null is a real mapping, so the default stays unused
        Map<String, String> book = new HashMap<>();
        book.put("Aman", null);
        System.out.println(String.valueOf(book.getOrDefault("Aman", "missing")));
        System.out.println(book.containsKey("Aman"));
        book.remove("Aman");
        System.out.println(book.getOrDefault("Aman", "missing"));
    }
}
```

**Expected output**

```output
null
true
missing
```

**Edges:** On an empty map, `getOrDefault` returns the default immediately and `containsKey` is false. One non-null value prints as itself. A later `put("Aman", null)` builds the null mapping again. `TreeMap` throws on a null key. `HashMap` can store a null value on a key.
:::

5. In the word count, why is the count 1 after the first `java`, and 2 after the second `java`?

:::answer
**Answer:** After the first `java` the count is `1` because the key was absent, `getOrDefault` supplied `0`, and `put` wrote `0 + 1`. After the second `java` the count is `2` because the map now returns `1`, `1 + 1` makes `2`, and a new `put` on the same key replaces the old number with `2`.

1. The array is `java`, `sql`, `java`. Three words, three loop passes.
2. First `java`: no key, default `0`, `put` writes `1`. The first line is `java 1`.
3. `sql`: no key, default `0`, `put` writes `1`. The second line is `sql 1`.
4. Second `java`: `getOrDefault` skips the default and returns the stored `1`. `1 + 1` is `2`.
5. `put("java", 2)` is a replace. The size does not grow. The third line is `java 2`.

A bare `get` would return null the first time, and `null + 1` fails when the unbox throws. The default `0` is what blocks that crash.

```java MapCountAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class MapCountAnswer {
    public static void main(String[] args) {
        // an absent word starts at 0, then each repeat adds one
        String[] words = {"java", "sql", "java"};
        Map<String, Integer> counts = new HashMap<>();
        for (String word : words) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
            System.out.println(word + " " + counts.get(word));
        }
    }
}
```

**Expected output**

```output
java 1
sql 1
java 2
```

**Edges:** On an empty array the loop never runs and no line is printed. One word, `java`, produces only `java 1`. A second spelling such as `Java` with a capital J is a new key, because `String` match is case-sensitive. A null word can become a `HashMap` key, so check that array entry before `getOrDefault`.
:::

6. Why does this chapter's runnable program avoid printing a `HashMap` directly? Which map do you take when you want sorted keys?

:::answer
**Answer:** This chapter's runnable program avoids printing a `HashMap` directly because a `HashMap` walk has no promised order. Today's line can be a different line tomorrow. The programs print the size and known keys through `get`. When you want sorted keys, take a `TreeMap`. `String` keys walk from A toward Z.

1. `entrySet` makes each item a pair. `getKey()` is the name and `getValue()` is the number.
2. On a `HashMap`, that loop cannot be a fixed expected output, because the order is not fixed.
3. Here the map is a `TreeMap`. `put("Riya", "80000")` happens first, then Abhishek.
4. The walk does not follow insertion order. It follows key sort. `Abhishek` comes before `Riya`.
5. The first line is `Abhishek 91111`. The second line is `Riya 80000`.

`LinkedHashMap` is the third path: the order of `put`. Sorted order and insertion order are different jobs.

```java SortedKeysAnswer.java run
import java.util.Map;
import java.util.TreeMap;

public class SortedKeysAnswer {
    public static void main(String[] args) {
        // TreeMap walks keys in sorted order even if Riya was put first
        TreeMap<String, String> book = new TreeMap<>();
        book.put("Riya", "80000");
        book.put("Abhishek", "91111");
        for (Map.Entry<String, String> row : book.entrySet()) {
            System.out.println(row.getKey() + " " + row.getValue());
        }
    }
}
```

**Expected output**

```output
Abhishek 91111
Riya 80000
```

**Edges:** On an empty `TreeMap`, `firstKey()` throws `NoSuchElementException`. One key prints as one line. `put(null, "90000")` throws `NullPointerException` on a `TreeMap`. `HashMap` can keep one null key. A second put of the same key replaces the value, and the sort does not show that key twice.
:::

## Assignment

Build a small grocery list, in a file named after you. Put three items into a `HashMap`: flour, rice, and oil. Choose the prices yourself, and keep the value as `Integer`. Then change the price of flour with a second `put`. Print three things, in this order: the size of the map, the new price of flour, and `getOrDefault` for an item that is absent from the map, with a clear default such as `not stocked`. Do not `println` the whole map.

In a second file, take an array of three words. Let one word appear twice, the way `java` appeared twice in the revision list. Grow the count with `getOrDefault`. At the end, print only the two words you know by name, using `get`. Write on paper what the count will be after every `put`, then run the program and match the lines.

The name of both files must match the public class. Keep the shape of `main` that the earlier chapters use. Keep the keys as `String`. Do not turn a price or a count into a `String`. Bonus: print true from `containsKey` for flour, and false for a missing key. Do not print the whole map and guess the order.

## Q&A

:::qa
What is the difference between HashMap and ArrayList?
---
An ArrayList moves by index. The first place is 0, and the next is 1. The same value can occupy two places, and `add` always attaches a new item. A HashMap moves by key. The key is the name, and the value is the data that sits with it. The same key does not stay twice.

One line is enough in an interview: a list keeps a position, and a map keeps a pair. Finding a phone number is map work. A line of bills whose order is the index is list work. Keep the two `get` methods apart. A list's `get` asks for an index. A map's `get` asks for a key.
:::

:::qa
What happens when put is called again on the same key?
---
The old value leaves and the new value sits on that same key. The size does not grow. In the phone book Abhishek is 90000 first, then 91111. `size` stays 2 because Riya is a different key and Abhishek is one key.

If you also need the old number, do not keep the value as one `String`. The value can be a list that holds both numbers. The program in this chapter keeps one value, so the last `put` wins. Treat `put` as add on a new key. Treat `put` as replace on an old key.
:::

:::qa
What is the difference between get and getOrDefault?
---
`get` returns `null` for a missing key. `getOrDefault` returns the value you call the default, for a missing key. In the phone book the default for Aman is `missing`, so the third line is that word. If the key is present, both methods return the stored value.

The care is that the stored value itself can be `null`. In that case `getOrDefault` returns `null`, and it withholds the default, because the key is not absent. When the value is never null, such as the number in the word count, `getOrDefault(word, 0)` turns a missing word into 0 and `+ 1` stays safe.
:::

:::qa
Why is printing a HashMap directly a weak idea?
---
A `HashMap` keeps keys in an internal structure whose walk order is neither A to Z nor insertion order. Today `println(book)` can show one order. Another machine or another run can show another order. The expected output of a lesson then stops being firm.

Take the value you need with `get`. When you must see every pair, walk with `entrySet`, and print when you have chosen a map that owns an order. `TreeMap` is for sorted keys. `LinkedHashMap` is for the order of insertion. `HashMap` is for the moment when order does not matter.
:::

:::qa
How do you walk a map with entrySet?
---
`entrySet` turns every pair into an entry. In the loop, `getKey` gives the key and `getValue` gives the value. In a phone book the name and the number arrive together. `keySet` gives only the keys, and then a separate `get` is required. When you need both the key and the value, `entrySet` is the direct path.

Do not treat the walk order on a `HashMap` as fixed the way a lesson's output is fixed. The loop is correct. Do not turn the lines of its print into expected output until the map is a `TreeMap` or a `LinkedHashMap`. The runnable programs in this chapter print known keys with `get`.
:::

:::qa
When would you choose TreeMap, and when HashMap?
---
Choose `HashMap` when the work is this: what is the value of this key. A phone lookup, a word count, a name from an id. Order is unnecessary. Choose `TreeMap` when sorted keys are part of the collection. Names always from A to Z, or number keys from small to large. `firstKey` and `lastKey` make sense on that sorted map.

A `TreeMap` does not accept a null key. A `HashMap` can keep one null key. When the keys are `String`, a `TreeMap` keeps them by spelling. Sorting a list once does not require turning the whole map into a `TreeMap`. When the order is required after every `put`, `TreeMap` is the right choice.
:::
