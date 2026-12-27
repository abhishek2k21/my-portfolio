---
title: Project: Order book
slug: project-order-book
section: java-core
description: An order book sorts a list of orders by id, prints a total, and answers one id from a map.
tags: [project, orders, comparable]
template: concept
---

## Why it matters

Picture a busy counter where orders are shouted out as `B 40`, `A 25`, `C 15`. If you just append them to a list, you cannot print a clean receipt ordered by ID (`A`, `B`, `C`). Keeping a second list by hand drifts out of sync, and scanning the list every time someone asks "Wait, how much was `B`?" wastes work.

This mini-project brings generics, `Comparable`, `ArrayList`, and `HashMap` together into one clean pattern: a small immutable `Order` type, one sorted list for the receipt, and one map for instant ID lookups.

## Definition

An **order book** here combines an `ArrayList<Order>` that stores every order and sorts them by their natural order (`id`), with a `HashMap<String, Integer>` that answers single-ID price lookups without scanning the list.

Each `Order` holds a `final String id` and a `final int rupees`. Given `B 40`, `A 25`, and `C 15`, sorting orders them as `A 25`, `B 40`, `C 15`, and one pass totals `80`.

## How it works

### Designing `Order` and why `compareTo` uses `id`, not `rupees`

`Order` implements `Comparable<Order>` with `final` fields for `id` and `rupees`. Notice we write `Comparable<Order>` (not raw `Comparable`), so `compareTo(Order other)` takes an `Order` directly without casting from `Object`.

Why does `compareTo` return `id.compareTo(other.id)` instead of comparing `rupees`? Think about what happens if two different tickets both cost `40` rupees. If `compareTo` compared `rupees`, it would return `0` for two distinct orders—and if you ever put those orders into a `TreeSet`, the second order would silently disappear as a "duplicate." Comparing `id` matches the natural identity of the ticket, and because `id` is a `String`, `String.compareTo` already returns the negative, zero, or positive integer we need.

### Sorting the `ArrayList<Order>` and summing with `int`

We store the orders in an `ArrayList<Order>`, add `B`, `A`, and `C`, and call `Collections.sort(book)`. That sorts the list in place using `Order.compareTo`. One `for-each` loop then prints each line and adds `order.rupees()` into `int total = 0`.

Why `int total` instead of `Integer total`? Because the total is always a number starting at `0`—using `Integer` invites accidental `null` unboxing crashes. Also notice why `ArrayList` fits better than `Arrays.asList` (which freezes the list size so you cannot `add` a fourth order) or `LinkedList` (extra node overhead with no benefit here).

### Fast lookup with `HashMap<String, Integer>` and the `getOrDefault` trap

When someone asks "what was the price of `B`?", walking the list takes linear time. A `HashMap<String, Integer>` stores `id -> rupees` so `book.get("B")` returns `40` in expected constant time.

Here is the catch: what if someone asks for `"Z"`, which was never ordered? `book.get("Z")` returns `null`. If you assign that directly to a primitive `int`, Java tries to unbox `null` and throws `NullPointerException`. Using `book.getOrDefault("Z", 0)` turns a missing ID into `0` safely. And since a single thread owns this book, `HashMap` is all you need—save `ConcurrentHashMap` for real multi-threaded workloads.

| | `ArrayList<Order>` | `HashMap<String, Integer>` |
| --- | --- | --- |
| What it stores | Every order, sorted by `id` | One rupee amount per `id` |
| Core operations | `book.add(...)` and `Collections.sort(book)` | `book.put(id, rupees)` and `getOrDefault` |
| Best used for | Printing the full receipt and total | Answering a single `id` in `O(1)` expected time |
| Common pitfall | Printing before calling `Collections.sort` | Unboxing `book.get("Z")` when `"Z"` is missing |

Print the receipt from the sorted list, and answer single-ID lookups from the map.

## Example

### How both programs fit together

Think of this chapter as one mini order desk with two jobs:
1. **`OrderBook` (the ledger):** stores every `Order` in an `ArrayList`, sorts them by `id` using `Comparable`, and totals the rupees once in a single pass.
2. **The lookup index (`HashMap`):** takes those exact same orders and maps `id -> rupees` so answering *"what did order Z cost?"* takes `O(1)` time with `getOrDefault("Z", 0)` instead of scanning the list.

First, add `B`, `A`, and `C`, sort by `id`, and total the rupees in one pass. Trace the output before running.

```java OrderBook.java run
import java.util.ArrayList;
import java.util.Collections;

public class OrderBook {
    public static void main(String[] args) {
        // sort by id, then total the rupees once each
        ArrayList<Order> book = new ArrayList<Order>();
        book.add(new Order("B", 40));
        book.add(new Order("A", 25));
        book.add(new Order("C", 15));
        Collections.sort(book);
        int total = 0;
        for (Order order : book) {
            total = total + order.rupees();
            System.out.println(order.id() + " " + order.rupees());
        }
        System.out.println(total);
    }
}

class Order implements Comparable<Order> {
    private final String id;
    private final int rupees;

    Order(String id, int rupees) {
        this.id = id;
        this.rupees = rupees;
    }

    String id() {
        return id;
    }

    int rupees() {
        return rupees;
    }

    public int compareTo(Order other) {
        return id.compareTo(other.id);
    }
}
```

**Expected output**

```output
A 25
B 40
C 15
80
```

Even though `B` was added first, `Collections.sort(book)` uses `Order.compareTo` to place `A` first, then `B`, then `C`, and `25 + 40 + 15 = 80`. Note that sorting mutates `book` in place—if you also need the original call-out order, sort a copy.

Next, look up a single ID without scanning the list.

```java FindOrder.java run
import java.util.HashMap;

public class FindOrder {
    public static void main(String[] args) {
        // a missing id is 0, not a crash
        HashMap<String, Integer> book = new HashMap<String, Integer>();
        book.put("A", 25);
        book.put("B", 40);
        System.out.println(book.get("B"));
        System.out.println(book.getOrDefault("Z", 0));
    }
}
```

**Expected output**

```output
40
0
```

`B` is in the map so `get("B")` returns `40`, while `"Z"` is absent so `getOrDefault("Z", 0)` returns `0` instead of `null`.

### Try it yourself

The three amounts are `25`, `40`, and `15`, and no ID repeats. What is the total if you forget `Collections.sort(book)`?

:::answer
Still `80`. Addition does not depend on order, so only the printed lines change (`B 40`, `A 25`, `C 15` instead of `A 25`, `B 40`, `C 15`). A duplicate ID would inflate the total, which is why real order desks check a `HashSet` before `add` if IDs must be unique.
:::

## Common mistakes

- Printing the `ArrayList` before calling `Collections.sort(book)`, which leaves the receipt in call-out order.
- Implementing `compareTo` on `rupees` instead of `id`, causing two different orders with the same price to compare as equal.
- Assigning `map.get("Z")` straight to a primitive `int` without checking for `null` or using `getOrDefault`.
- Dropping `<Order>` and using a raw `ArrayList`, which disables compile-time type safety.
- Reaching for `ConcurrentHashMap` or `Hashtable` when only one thread touches the order book.

## Summary

- `Order` holds `final` `id` and `rupees` fields and implements `Comparable<Order>` on `id`.
- `ArrayList<Order>` plus `Collections.sort(book)` files every order in `id` order for printing.
- Summing into a primitive `int total = 0` in one loop avoids `null` unboxing bugs and computes `80`.
- `HashMap<String, Integer>` answers single-ID lookups with `get`, and `getOrDefault` safely handles missing keys.
- Use plain `HashMap` for single-threaded code and save concurrent maps for multi-threaded access.

## Practice

1. The orders are B 40, A 25, and C 15. What are the printed lines after `Collections.sort`, and what is the total?

:::answer
A 25, B 40, C 15, then 80. `compareTo` orders the ids, and the amounts are added once each. Forgetting the sort changes the line order, not the total.
:::

2. The map has A 25 and B 40. What do `get("B")` and `getOrDefault("Z", 0)` print?

:::answer
40 and 0. `B` is present, while `Z` is missing—`get("Z")` would return `null`, whereas `getOrDefault` returns `0` without risking an unboxing crash.
:::

## Interview Q&A

:::qa
Why is the book an `ArrayList`, not only a map?
---
The receipt has to print every order in sorted `id` order. A `HashMap` answers one `id` quickly but does not keep sorted order. Keeping the `ArrayList` lets `Collections.sort` order `A`, `B`, `C` using `Order.compareTo`, while the map handles fast single-key lookups.
:::

:::qa
What does `compareTo` use, and why not the rupees?
---
It compares `id`. Two distinct orders can both cost `40` rupees—if `compareTo` used `rupees`, it would return `0` for both, which disagrees with `equals` and causes a `TreeSet` to drop one of them. Since `id` is a `String`, `id.compareTo(other.id)` handles the comparison directly.
:::

:::qa
Why is `total` an `int` instead of `Integer`?
---
The sum starts at `0` and is never `null`. Using `Integer` risks a `NullPointerException` on unboxing if it is ever `null` (for example, an `Integer` field before assignment; an uninitialized local variable won't even compile). Map values are `Integer` because generics require objects, which is why `getOrDefault` is safer than unboxing `get` on a missing key.
:::

:::qa
What are the generics in this file?
---
`ArrayList<Order>`, `HashMap<String, Integer>`, and `Comparable<Order>`. Each type argument lets the compiler catch mismatches at compile time and eliminates manual casts.
:::

:::qa
What does a duplicate id do to the total?
---
`ArrayList` allows duplicates, so `Collections.sort` places both orders side by side and the loop adds both amounts. If duplicate IDs should be rejected, check a `HashSet<String>` of seen IDs before calling `add`.
:::

### Say this in the interview:

- "Model line items with strongly typed generics like `List<Order>` and `Map<String, Integer>` so type mismatches are caught at compile time (raw types or unchecked casts can still cause `ClassCastException` at runtime)."
- "Aggregate per-key totals concisely with `totals.merge(item, qty, Integer::sum)` or `getOrDefault`."
- "Sort a copy of the list when producing a ranked view so the original arrival log stays intact."
