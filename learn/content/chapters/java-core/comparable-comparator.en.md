---
title: Comparable and Comparator
slug: comparable-comparator
section: java-core
description: Natural order with Comparable, and other orders with Comparator.
tags: [comparable, comparator, sort]
---

## Why it matters

Abhishek, three things sit on the table. A pen costs 20, an apple costs 30, and a book costs 10. One time you arrange them from cheap toward expensive. Another time the same things start from the name, with apple first. The goods are the same. The orders are two. In Java the first order can be written inside the class. The second order comes from outside, without disturbing the class.

This chapter asks three questions. Why is the number from `compareTo` negative, zero, or positive? How does a `Comparator` apply a second order? How does a `TreeSet` recognize a duplicate when it uses order in place of `equals`?

The examples stay small. One program sorts by price first, then by name. The second program builds a set of scores in which 40 arrives twice and stays once. Both have `main`. The output is below. First think about which name will come first, then run.

A backend job sorts on every list. Products by price, users by name, tickets by date. A class has one natural order. The other orders are a `Comparator`, so the class does not change for every screen. That difference is what you learn here.

## Definition

Comparable is the type's own order. compareTo returns a negative number, zero, or a positive number. Comparator is a separate order you pass to a sort. A sorted set uses the order to decide uniqueness as well as sequence. If compareTo says zero, a sorted set treats the values as duplicates.

## Example

Brute force sorts by hand with nested swaps and a hard-coded field. The better step implements Comparable for the natural order, such as name. The optimal extra order, such as price, is a Comparator that does not change the class. compareTo and equals should agree, or a sorted set will surprise you by dropping a value equals would have kept.

#### 1.1 compareTo contract

`Comparable<Product>` means: this class has one natural order, and that order is written in `compareTo`. The method takes another `Product` and returns an `int`. The sign of the number tells the order.

- A negative number: this one comes first, and the other comes later.
- Zero: in this order the two are the same. Neither comes first.
- A positive number: this one comes later.

The third part is that the same objects, until their fields change, give the same result. In this sample both `name` and `price` are `final`. After the constructor the price does not change. The order does not wobble. If the price could change later, a sorted list would start telling a lie.

#### 1.2 Sort by price

Natural order does the work when you write `Collections.sort(items)` and you pass no second rule. Sort calls `compareTo`. The smaller price comes first because `Integer.compare` places the smaller number first.

#### 2.2 comparing helper

`Comparator.comparing(item -> item.name)` builds a comparator that pulls the name from each item and compares those names with the order of `String`. `apple`, `book`, `pen`. The first name is `apple`. The program prints that name on the second line.

`comparingInt` is used when the field is an `int`, such as price. It compares the number without building an extra box. In this program `compareTo` handles the price and `comparing` handles the name. Seeing both together is the point of this file.

```java SortProducts.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class Product implements Comparable<Product> {
    final String name;
    final int price;

    Product(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public int compareTo(Product other) {
        // Smaller price comes first
        return Integer.compare(this.price, other.price);
    }
}

public class SortProducts {
    public static void main(String[] args) {
        List<Product> items = new ArrayList<>();
        items.add(new Product("pen", 20));
        items.add(new Product("apple", 30));
        items.add(new Product("book", 10));
        Collections.sort(items);
        System.out.println(items.get(0).name);
        // Second order is by name, class stays the same
        items.sort(Comparator.comparing(item -> item.name));
        System.out.println(items.get(0).name);
    }
}
```

**Expected output**

```output
book
apple
```

```bash
javac SortProducts.java
java SortProducts
```

If you change the apple's price to 5, the first line can become apple. Compile and see. The second line will still be apple, because the name order does not look at the price. That one change shows the difference between the two orders.

#### 3.1 TreeSet

A `TreeSet` is a set that keeps items sorted. A `HashSet` keeps items unique, and it makes no promise about order. A `TreeSet` keeps them unique and also keeps an order. Uniqueness comes from its compare. If `compareTo` or the comparator returns zero, the second item does not enter the set.

The natural order of `Integer` is the number line. 10 is smaller, and 40 is larger. The first `add(40)` keeps 40 in the set. `add(10)` keeps 10. `add(40)` again returns a zero compare, because `Integer` treats 40 and 40 as the same. The size stays 2. `first()` is the smallest value, 10. `last()` is the largest, 40.

```java ScoreSet.java run
import java.util.TreeSet;

public class ScoreSet {
    public static void main(String[] args) {
        TreeSet<Integer> scores = new TreeSet<>();
        scores.add(40);
        scores.add(10);
        // 40 is already in the set
        scores.add(40);
        System.out.println(scores.size());
        System.out.println(scores.first());
        System.out.println(scores.last());
    }
}
```

**Expected output**

```output
2
10
40
```

If you need a list of scores in which 40 appears twice, a `TreeSet` is the wrong box. Take a list. Take a set when the second 40 has no meaning. If you must pull the highest and the lowest of an exam, and a duplicate roll should not exist, a `TreeSet` gives `first` and `last` directly.

#### 3.2 The comparator must agree with equals

> Remember: Comparable is one natural order inside the class. Comparator is a second order from outside. TreeSet treats a zero compare as a duplicate.

## Dry run

SortProducts prints book. That word is the first item after the sort, or the field the comparator selected. Write the list before the sort and the rule, then check that book is where the rule puts it. ScoreSet prints 2. The sorted set kept two scores. A third score that compared equal to one of them would not increase the size.

## Common mistakes

- compareTo that only returns -1 or 1 and never 0 for equal values.
- A Comparator that sorts by price and a sorted set that then drops two different products with the same price.
- Subtracting two ints to compare them. The subtraction can overflow. Use Integer.compare or Comparator.comparingInt.
- Sorting a list and expecting the original list variable to be a different object. The sort is in place.

## Summary

- **1. Comparable.** `Comparable<Product>` means: this class has one natural order, and that order is written in `compareTo`.
- **2. Comparator.** The name order does not live inside the class.
- **3. Sorted sets.** A `TreeSet` is a set that keeps items sorted.
- Comparable is one natural order inside the class. Comparator is a second order from outside. TreeSet treats a zero compare as a duplicate.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. What do a negative, a zero, and a positive `compareTo` mean? What sign appears on the prices of the book and the pen?

:::answer
**Answer:** A negative `compareTo` means the left value is smaller, zero means the two values are equal in this order, and a positive result means the left value is greater. The book costs `10` and the pen costs `20`.

```java CompareSignAnswer.java run
class Priced implements Comparable<Priced> {
    final String name;
    final int price;

    Priced(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public int compareTo(Priced other) {
        return Integer.compare(this.price, other.price);
    }
}

public class CompareSignAnswer {
    public static void main(String[] args) {
        // book at 10 versus pen at 20 is negative
        Priced book = new Priced("book", 10);
        Priced pen = new Priced("pen", 20);
        System.out.println(book.compareTo(pen));
        System.out.println(pen.compareTo(book));
        System.out.println(book.compareTo(new Priced("pen", 10)));
    }
}
```

**Expected output**

```output
-1
1
0
```
:::

2. Why was `Integer.compare` treated as better than a minus, even when the sample prices are small?

:::answer
**Answer:** `Integer.compare` was treated as better than a minus because `this.price - other.price` can flip the sign when the subtraction overflows. The sample prices are small, so `10 - 20` gives a correct negative `-10` and the bug stays hidden. On large values that same minus lies.

```java CompareOverflowAnswer.java run
public class CompareOverflowAnswer {
    public static void main(String[] args) {
        // subtraction overflows; Integer.compare keeps the true sign
        int sample = 10 - 20;
        int overflow = Integer.MAX_VALUE - (-1);
        System.out.println(sample);
        System.out.println(Integer.compare(10, 20));
        System.out.println(overflow);
        System.out.println(Integer.compare(Integer.MAX_VALUE, -1));
    }
}
```

**Expected output**

```output
-10
-1
-2147483648
1
```
:::

3. Why is the first output line `book`? Why is the second line `apple`? Is a new list built, or is the same list reordered?

:::answer
**Answer:** The first output line is `book` because the natural order is price and `10` is the smallest price. The book costs `10`, the pen costs `20`, and the apple costs `30`.

```java PriceThenNameAnswer.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class ShelfItem implements Comparable<ShelfItem> {
    final String name;
    final int price;

    ShelfItem(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public int compareTo(ShelfItem other) {
        return Integer.compare(this.price, other.price);
    }
}

public class PriceThenNameAnswer {
    public static void main(String[] args) {
        // one list, price order first, then name order
        List<ShelfItem> items = new ArrayList<>();
        items.add(new ShelfItem("pen", 20));
        items.add(new ShelfItem("apple", 30));
        items.add(new ShelfItem("book", 10));
        System.out.println(items.size());
        Collections.sort(items);
        System.out.println(items.get(0).name);
        items.sort(Comparator.comparing(item -> item.name));
        System.out.println(items.get(0).name);
        System.out.println(items.size());
    }
}
```

**Expected output**

```output
3
book
apple
3
```
:::

## Interview Q&A

:::qa
What is the difference between Comparable and Comparator?
---
`Comparable` lives inside the class. `compareTo` is the natural order of that class. One class keeps one `compareTo`. `Collections.sort` uses it when no extra rule is passed. The price of a product is that order. `Comparator` lives outside. A second order attaches without editing the class, such as the name. You can keep many comparators.
:::

:::qa
What is the compareTo contract in simple words?
---
A negative return means this object comes first. Zero means the two are the same in this order. A positive return means this object comes later. The sign should flip when you swap the two objects. The order is transitive: A before B, B before C, so A before C. `Integer.compare` gives this sign without overflow.
:::

:::qa
Why are the two lines of SortProducts book and apple?
---
The first sort is the natural order, by price. 10, 20, 30. The book costs 10, so the name at index 0 is book. The second sort is from a comparator, by name. apple, book, pen. Index 0 is apple. The same list is reordered. A new list is not built. The middle names are not printed.
:::

:::qa
What does Comparator.comparing do?
---
It builds a comparator that pulls one key from each item and sorts by the natural order of that key. `item -> item.name` pulls the name. The order of `String` is spelling, so apple comes first. You do not have to write the `compare` method yourself when one field is enough.
:::

:::qa
How does a TreeSet remove a duplicate?
---
It does not ask `equals` first. It compares. If the result is zero, the new item does not enter. In `Integer`, 40 and 40 are zero, and `equals` is also true, so the size is 2: 10 and 40.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Object ordering](https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html)
2. [Comparable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Comparable.html)
3. [Comparator](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html)
4. [Sorted set](https://docs.oracle.com/javase/tutorial/collections/interfaces/sorted-set.html)
5. [Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
6. [The List interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html)
