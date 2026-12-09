---
title: Project: Order book
slug: project-order-book
section: java-core
description: An order book sorts a list of orders by id, prints a total, and answers one id from a map.
tags: [project, orders, comparable]
template: concept
---

## Why it matters

A list that keeps orders in the order people called them out cannot be read by id. A second list that copies every line by hand drifts apart. One `ArrayList` of `Order`, `compareTo` on the id, and `Collections.sort` are the book. A `HashMap` answers "what was the price of B?" without sorting again. An interviewer wants this shape. A small type. A generic list. One natural order. A total that counts each order once. Natural order means the type's own sort. Where you'll see this in a real job: a slip of ids A, B, and C, with the total underneath.

## Definition

An order book is a list of `Order`. Each order has an id and a number of rupees. The natural order is the id. After the sort, the program prints each line and the total.

Tiny example: B 40, A 25, and C 15 print as A 25, B 40, C 15. The total is 80.

## How it works

`Order` is a class whose id is `final` and whose rupees are `final`. `implements Comparable<Order>` brings the generics chapter and the comparable chapter together. `compareTo` returns `id.compareTo(other.id)`. Do not sort by rupees here. Two orders can have the same price and still have different ids. `equals` is not required for a list sort. A `compareTo` that returns 0 only when the ids match will agree with the `equals` you add later. This project sorts a list. It does not put the orders in a `TreeSet`.

`ArrayList<Order>` is the book. Add the three orders. `Collections.sort` edits that list. The for-each then prints `id` and `rupees` and adds the rupees into an `int total`. The total starts at 0. It is an `int`, not an `Integer`, so the sum cannot be null. Each order appears once. A duplicate id before `add` is your mistake. This sample has three different ids.

The map is the second question. A `HashMap<String, Integer>` stores the amount under the id. `get("B")` is 40. `getOrDefault("Z", 0)` is 0 when Z was never an order. Do not unbox a missing `get`. Unboxing means taking an `int` out of an `Integer`. The list stays the filed order. The map is the lookup. You do not need both for the printed total. The second program shows the lookup alone so the two tools stay separate.

A `LinkedList` walks for every index, and this book does not use `get` here. A for-each is enough. `asList` freezes the size. A fourth order must be able to `add`, so the book is an `ArrayList`. `Hashtable` and `ConcurrentHashMap` are the wrong maps. One thread files the book. The maps chapter said the lock should wait for real threads.

| | ArrayList of orders | HashMap of id to rupees |
| --- | --- | --- |
| What it is | The filed book, in id order after sort | One amount per id |
| Syntax | `book.add` and `Collections.sort` | `book.put(id, rupees)` and `get` |
| When to use | Print every line | Answer one id |
| Performance or memory | Sort is the list chapter's cost | Expected constant get |
| Common pitfall | Forgetting sort and printing shout order | `get` of a missing id, then unbox |

Which one should you pick? Print from the list. Look up from the map. After you have the map, do not walk the list for every question. When you must show every line, do not throw the list away.

## Example

B, then A, then C. Guess the three lines and the total.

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

The adds were B, A, C. The sort uses `compareTo` on the id, so A is first. 25 + 40 + 15 = 80. Each order was added once. The call-out order is no longer on the list. When the desk still needs that, keep the original list and sort a copy.

One id, with no walk. Guess both lines.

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

`B` was put, so `get` is 40. `Z` was not, so the default is 0. `get("Z")` would be null, and adding that null as an int throws. `getOrDefault` is the fix when a missing order means zero rupees. The map does not print in id order. The list does, after the sort.

Try it yourself. The three amounts are 25, 40, and 15, and no id repeats. What is the total if you forget `sort`?

:::answer
Still 80. The total does not depend on order. The printed lines would be B 40, A 25, C 15, the call-out order. Sort changes the lines, not the sum, as long as each order appears once. A repeated id would raise the total, and this sample does not have one.
:::

## Common mistakes

- Printing before `sort` and calling that the filed book.
- Walking twice to add, or adding the ids.
- Putting `compareTo` on the rupees, so a later tree keeps one of two equal bills.
- Assigning `get` of a missing id to an `int`.
- An `ArrayList` with no `<Order>`, the raw type the generics chapter refused.
- A `ConcurrentHashMap` for a book with one thread.

## Summary

- **The type.** `Order` has an id and rupees. `compareTo` is the id.
- **The list.** `ArrayList<Order>` holds every line. `sort` files them.
- **The total.** One walk, an `int` that starts at 0. 25 + 40 + 15 = 80.
- **The map.** `get` answers one id. `getOrDefault` turns a missing id into 0.
- **One thread.** `HashMap` is enough. Locked maps can wait.

Next is an enum. A fixed set of names, such as lunch and dinner, with a price on each constant.

## Practice

1. The orders are B 40, A 25, and C 15. What are the printed lines after `Collections.sort`, and what is the total?

:::answer
A 25, B 40, C 15, then 80. compareTo orders the ids. The amounts are added once each. The call-out order was B, A, C. The filed book is A, B, C. Forgetting the sort changes the lines, not the total.
:::

2. The map has A 25 and B 40. What do `get("B")` and `getOrDefault("Z", 0)` print?

:::answer
40 and 0. B is a key. Z is not. get of Z would be null. getOrDefault returns 0 so the caller can treat a missing order as zero rupees without an unbox crash. The map is the lookup. The sorted list is the receipt.
:::

## Interview Q&A

:::qa
Why is the book an ArrayList, not only a map?
---
The receipt has to print every order. A map answers one id and does not fix a print order. The list, after Collections.sort, prints A then B then C. FindOrder's map answers B in one get. Keep the list for the slip and the map for the question. TreeMap sorts keys, and this project uses a list so Order's compareTo is the practice.
:::

:::qa
What does compareTo use, and why not the rupees?
---
The id. Two orders can cost 40 and still be different tickets. compareTo on the rupees returns 0 for both, and a TreeSet keeps one. equals, if you add it later, should use the id. Integer.compare is not needed because the id is a String and String.compareTo already gives the sign.
:::

:::qa
Why is the total an int?
---
The sum is always present. It starts at 0 and adds the rupees of each order. An Integer total could have been null and the next add would throw on unbox. Map values are Integer because a map stores objects. Assigning get to an int unboxes the value you put. getOrDefault saves you from that on a missing key. 25 + 40 + 15 = 80, and each order is in the loop once.
:::

:::qa
What are the generics in this file?
---
ArrayList<Order>, HashMap<String, Integer>, and Comparable<Order>. The type arguments are the check from the generics chapter. A raw ArrayList would accept a String next to an Order and then fail where the cast is needed. compareTo takes an Order, not an Object. That is why the interface is Comparable<Order>.
:::

:::qa
What does a duplicate id do to the total?
---
The list keeps two orders and the loop adds both amounts. sort places them next to each other and does not merge them. A set of ids, as in the gate register, shows the second add. This sample uses A, B, and C once. When the desk must refuse a repeated id, check a HashSet before add. The total 80 assumes three different orders.
:::
