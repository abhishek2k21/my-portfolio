---
title: Project: Order Book
slug: project-order-book
section: java-core
description: Three orders sit in a list, sort by id, and print a total. A map answers one id without a second walk.
tags: [project, orders, comparable]
template: concept
---

## Why it matters

A canteen that keeps orders in the order people shouted them cannot read the book back by id. A second list that copies every line by hand drifts. One `ArrayList` of `Order`, a `compareTo` on the id, and `Collections.sort` is the book. A `HashMap` answers "what did B cost?" without sorting again. Interviewers want this shape: a small type, a generic list, one natural order, and a total that counts each order once. Where you'll see this in a real job: a slip of ids A, B, and C with a total at the bottom.

## Definition

The order book is a list of `Order`. Each order has an id and a rupee amount. The natural order is the id. After the sort, the program prints each line and the total.

Think of the counter's carbon book. Shouts arrive as B, then A, then C. The filed copy is A, B, C. The total is the sum of the amounts, not the sum of the ids.

Tiny example: B 40, A 25, and C 15 print as A 25, B 40, C 15, and the total is 80.

## How it works

`Order` is a class with a `final` id and a `final` rupee count. `implements Comparable<Order>` is the generics chapter and the comparable chapter together. `compareTo` returns `id.compareTo(other.id)`. Do not sort by rupees here. Two orders can cost the same and still be different ids. `equals` is not required for `Collections.sort` on a list, but a `compareTo` that returns 0 only when the ids match will agree with an `equals` you might add later. This project sorts a list. It does not put orders in a `TreeSet`.

`ArrayList<Order>` is the book. `add` three orders. `Collections.sort` edits that list. A for-each then prints `id` and `rupees` and adds the rupees into an `int total`. The total starts at 0. It is an `int`, not an `Integer`, so the sum cannot be null. Each order is visited once, so a duplicate id is your bug to avoid before `add`. This sample has three different ids.

The map is the second question. `HashMap<String, Integer>` stores the amount under the id. `get("B")` is 40. `getOrDefault("Z", 0)` is 0 when Z was never an order. Do not unbox a missing `get`. The list remains the filed order. The map is the lookup. You do not need both for the printed total. The second program shows the lookup on its own so the two tools stay distinct.

`LinkedList` would walk for every index and this book uses `get` only in the comparable demos, not here. The for-each is enough. `asList` would freeze the size. `add` of a fourth order should work, so the book is an `ArrayList`. `Hashtable` and `ConcurrentHashMap` are the wrong map: one thread files the book, and the maps chapter already said the lock waits for real threads.

| | ArrayList of orders | HashMap of id to rupees |
| --- | --- | --- |
| What it is | The filed book, in id order after sort | One amount per id |
| Syntax | `book.add` and `Collections.sort` | `book.put(id, rupees)` and `get` |
| When to use | Print every line | Answer one id |
| Performance or memory | Sort is the list chapter's cost | Expected constant get |
| Common pitfall | Forgetting sort and printing shout order | `get` of a missing id, then unbox |

Which one should you pick? Print with the list. Look up with the map. Do not walk the list for every question once the map exists, and do not throw away the list if the receipt must show every line.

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

The adds were B, A, C. Sort uses `compareTo` on the id, so A is first. 25 + 40 + 15 is 80. Each order is added once. The list no longer has the shout order. If the desk still needs that, keep the original list and sort a copy.

One id, no walk. Guess both lines.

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

`B` was put, so `get` is 40. `Z` was not, so the default is 0. `get("Z")` would be null, and adding that null as an int would throw. `getOrDefault` is the fix when a missing order means zero rupees. The map does not print in id order. The list does, after sort.

Try it yourself. The three amounts are 25, 40, and 15, and no id repeats. What is the total if you forget `sort`?

:::answer
Still 80. The total does not depend on order. The printed lines would be B 40, A 25, C 15, the shout order. Sort changes the lines, not the sum, as long as each order is visited once. A repeated id would inflate the total, and this sample does not have one.
:::

## Common mistakes

- Printing before `sort` and calling that the filed book.
- Summing by walking twice, or summing the ids.
- `compareTo` on the rupees, so two equal bills collapse in a tree later.
- `get` of a missing id assigned to an `int`.
- An `ArrayList` with no `<Order>`, the raw type the generics chapter refused.
- `ConcurrentHashMap` for a book one thread writes.

## Summary

- **The type.** `Order` has an id and rupees. `compareTo` is the id.
- **The list.** `ArrayList<Order>` holds every line. `sort` files them.
- **The total.** One walk, an `int` that starts at 0. 25 + 40 + 15 is 80.
- **The map.** `get` answers one id. `getOrDefault` turns a missing id into 0.
- **One thread.** `HashMap` is enough. The locked maps wait.

Next is an enum: a fixed set of names, such as lunch and dinner, with a price on each constant.

## Practice

1. Orders are B 40, A 25, and C 15. What are the printed lines after `Collections.sort`, and what is the total?

:::answer
A 25, B 40, C 15, then 80. compareTo orders the ids. The amounts are summed once each. Shout order was B, A, C. The filed book is A, B, C. Forgetting sort changes the lines and not the total.
:::

2. The map has A 25 and B 40. What do `get("B")` and `getOrDefault("Z", 0)` print?

:::answer
40 and 0. B is a key. Z is not. get of Z would be null. getOrDefault supplies 0 so the caller can treat a missing order as zero rupees without an unbox crash. The map is the lookup. The sorted list is the receipt.
:::

## Interview Q&A

:::qa
Why is the book an ArrayList and not only a map?
---
The receipt must print every order. A map answers one id and does not promise print order. The list, after Collections.sort, prints A then B then C. The map in FindOrder answers B in one get. Keep the list for the slip and the map for the question. A TreeMap would sort keys, and this project uses the list so compareTo on Order is the thing being practiced.
:::

:::qa
What does compareTo use, and why not the rupees?
---
It uses the id. Two orders can cost 40 and still be different tickets. A compareTo on rupees would return 0 for those two, and a TreeSet would keep only one. equals, if you add it later, should use the id as well. Integer.compare is unnecessary because the id is a String and String.compareTo already returns the sign.
:::

:::qa
Why is the total an int?
---
The sum always exists. It starts at 0 and adds each order's rupees. An Integer total could be null and the next add would throw on unbox. The map values are Integer because a map stores objects. Assigning get to an int unboxes a value you put. getOrDefault avoids that for a missing key. 25 + 40 + 15 is 80, and each order is in the loop once.
:::

:::qa
What generics are in this file?
---
ArrayList<Order> and HashMap<String, Integer> and Comparable<Order>. The type arguments are the check from the generics chapter. A raw ArrayList would accept a String beside an Order and fail at the cast you would then need. compareTo takes Order, not Object. That is why the interface is Comparable<Order>.
:::

:::qa
What would a duplicate id do to the total?
---
The list would hold two orders and the loop would add both amounts. sort would place them next to each other and would not merge them. A set of ids, as in the gate register, is how you notice the second add. This sample uses A, B, and C once. If the desk must reject a repeated id, check a HashSet before add. The total 80 assumes three distinct orders.
:::
