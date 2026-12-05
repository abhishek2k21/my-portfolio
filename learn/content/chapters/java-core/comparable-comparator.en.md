---
title: Comparable and Comparator
slug: comparable-comparator
section: java-core
description: Natural order with Comparable, and other orders with Comparator.
tags: [comparable, comparator, sort]
---

## Introduction

Abhishek, three things sit on the table. A pen costs 20, an apple costs 30, and a book costs 10. One time you arrange them from cheap toward expensive. Another time the same things start from the name, with apple first. The goods are the same. The orders are two. In Java the first order can be written inside the class. The second order comes from outside, without disturbing the class.

This chapter asks three questions. Why is the number from `compareTo` negative, zero, or positive? How does a `Comparator` apply a second order? How does a `TreeSet` recognize a duplicate when it uses order in place of `equals`?

The examples stay small. One program sorts by price first, then by name. The second program builds a set of scores in which 40 arrives twice and stays once. Both have `main`. The output is below. First think about which name will come first, then run.

A backend job sorts on every list. Products by price, users by name, tickets by date. A class has one natural order. The other orders are a `Comparator`, so the class does not change for every screen. That difference is what you learn here.

## 1. Comparable

:::company
name: Myntra
hi: Ek system jaise Myntra pehle price se sort kare, phir wahi items naam se. Yeh Myntra ka internal code nahi hai.
en: A system like Myntra's could sort items by price, then by name. This is an analogy, not Myntra's source.
:::

:::steps
title: Cheapest first
subtitle: Like Myntra arranging items from the cheap price toward the costly one
nodes: Book | Pen | Apple
captions: 10 | 20 | 30
pill: ok | compareTo
step: 1. Natural order is price | The smaller price comes first | focus: 0
step: 2. Book sits at index zero | 10 is the smallest price | focus: 0
step: 3. Pen | This node is Pen. Its role in the picture is 20. | focus: 1
step: 4. Apple | This node is Apple. Its role in the picture is 30. | focus: 2
:::

### 1.1 compareTo contract

:::steps
title: compareTo contract
subtitle: Like a worked trace of compareTo contract
nodes: Comparable<Product> | compareTo | Product | int
captions: start | check | result | edge
pill: ok | trace
step: 1. Comparable<Product> | means: this class has one natural order, and that order is written in . | focus: 0
step: 2. compareTo | The method takes another and returns an . | focus: 1
step: 3. Product | The sign of the number tells the order. | focus: 2
step: 4. int | - A negative number: this one comes first, and the other comes later. | focus: 3
:::

`Comparable<Product>` means: this class has one natural order, and that order is written in `compareTo`. The method takes another `Product` and returns an `int`. The sign of the number tells the order.

- A negative number: this one comes first, and the other comes later.
- Zero: in this order the two are the same. Neither comes first.
- A positive number: this one comes later.

In the price order, the book is 10 and the pen is 20. Compare the pen from the book and a negative number should arrive, because 10 is smaller. Compare the book from the pen and a positive number arrives. The sign flips. That is the first part of the contract. If A comes before B, then B comes after A. Both cannot be true together.

The second part is the chain. If A comes before B and B comes before C, then A comes before C. On prices 10, 20, and 30 this is direct. Book, then pen, then apple. Do not mix the method so that today `compareTo` looks at price and some other day it looks at the name. One method holds one order.

The third part is that the same objects, until their fields change, give the same result. In this sample both `name` and `price` are `final`. After the constructor the price does not change. The order does not wobble. If the price could change later, a sorted list would start telling a lie.

`Integer.compare(this.price, other.price)` gives this sign correctly. `this.price - other.price` often works on small prices, and on a large `int` the subtraction can overflow and the sign can flip. That is why the sample does not write a minus. `Integer.compare` does not spoil the sign with overflow. The prices 10, 20, and 30 are small, and the habit is still the one that stays correct on a large number.

The contract also has a piece of advice. If `compareTo` returns zero, `equals` should also be true, and if `equals` is true, `compareTo` should return zero. Read it lightly: the "same" of order and the "same" of the object should be one fact. The sample's `compareTo` looks only at price. If two products have different names and the price is 10, `compareTo` is zero. We never wrote `equals`, so it is the identity default: two `new Product` calls are different objects. A list sort quietly accepts this gap. A `TreeSet` does not. That point lives in section 3. The prices in this list are 10, 20, and 30, all different, so the sample output does not depend on this gap.

### 1.2 Sort by price

Natural order does the work when you write `Collections.sort(items)` and you pass no second rule. Sort calls `compareTo`. The smaller price comes first because `Integer.compare` places the smaller number first.

The list, in the order of insertion, is pen 20, apple 30, book 10. After the sort the price order is book 10, pen 20, apple 30. Book sits at index 0. The program prints that name. The apple is expensive, so it sits at the end. We do not print the whole list. The first name is enough, and on every run that name is book.

`Collections.sort` reorders the list in the same place. A new list is not built. The pen stays the same object, and its place changes. The sort is stable: if two items are zero on `compareTo`, their old order relative to each other stays. The prices in this list differ, so stability does not change the output. Remember the name of that property when two products share a price.

The class is not `public`, and the public type of the file is `SortProducts`. `Product` is a helper in the same file. That is a Java rule: the name of a public class matches the file. A helper class can live in the same file without `public`. You can also build `Product.java` separately. In this lesson one file is enough.

## 2. Comparator

:::company
name: Myntra
hi: Ek system jaise Myntra pehle price se sort kare, phir wahi items naam se. Yeh Myntra ka internal code nahi hai.
en: A system like Myntra's could sort items by price, then by name. This is an analogy, not Myntra's source.
:::

:::steps
title: Then by name
subtitle: Like Myntra arranging the same items again by name
nodes: Apple | Book | Pen
captions: name | a | order
pill: ok | comparator
step: 1. The class stays as it is | compareTo still looks at price | focus: 0
step: 2. The outside rule is the name | Apple comes first | focus: 0
step: 3. Book | This node is Book. Its role in the picture is a. | focus: 1
step: 4. Pen | This node is Pen. Its role in the picture is order. | focus: 2
:::

### 2.1 Another order without changing the class

:::steps
title: Another order without changing the class
subtitle: Like a worked trace of Another order without changing the class
nodes: Product | Comparator | compareTo | items.sort(...)
captions: start | check | result | edge
pill: ok | trace
step: 1. Product | The price order lives inside the class. | focus: 0
step: 2. Comparator | The name order does not live inside the class. | focus: 1
step: 3. compareTo | does not need to be disturbed. | focus: 2
step: 4. items.sort(...) | A is a rule from outside. | focus: 3
:::

The price order lives inside the class. The name order does not live inside the class. `Product` does not need to be disturbed. A `Comparator` is a rule from outside. You hand it over at sort time. If a third screen tomorrow asks for a sort by weight, you will write a third comparator. `compareTo` stays one.

`items.sort(...)` is a method of the list. It asks for a `Comparator`. `Collections.sort(items)` without a comparator asks for the natural order, so `Product` had to be `Comparable`. Both sorts are in this program. First the natural order, then the name. Both run on the same `items` list. The second sort erases the order from the first. The objects stay the same.

If the class is not yours, you cannot change `compareTo` at all. The natural order of `String` is spelling. If you want to sort it in reverse, the comparator attaches from outside. Even when the class is yours, keep the second order outside. A class has one `compareTo`. Two `compareTo` methods cannot exist. The second, third, and fourth orders are comparators.

### 2.2 comparing helper

`Comparator.comparing(item -> item.name)` builds a comparator that pulls the name from each item and compares those names with the order of `String`. `apple`, `book`, `pen`. The first name is `apple`. The program prints that name on the second line.

For now, `item -> item.name` means this much: take the item, give its `name`. The arrow opens in the next chapter. Here, learn that `comparing` turns that extracting work into an order. You can write the `compare` method yourself. The helper is enough when the order is the natural order of one field. The name is a `String`, and `String` is comparable, so `comparing` is enough.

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

The first line is the first name of the price order. 10 is the smallest price, and its name is book. The second line is the first name of the name order. `apple` comes before `book` and `pen` in spelling. The pen costs 20, and the apple costs 30. In the price order the pen sits in the middle. In the name order the pen sits at the end. We print index 0, so the middle name does not appear in the output.

```bash
javac SortProducts.java
java SortProducts
```

If you change the apple's price to 5, the first line can become apple. Compile and see. The second line will still be apple, because the name order does not look at the price. That one change shows the difference between the two orders.

## 3. Sorted sets

:::company
name: Myntra
hi: Ek system jaise Myntra pehle price se sort kare, phir wahi items naam se. Yeh Myntra ka internal code nahi hai.
en: A system like Myntra's could sort items by price, then by name. This is an analogy, not Myntra's source.
:::

:::steps
title: One copy when equal
subtitle: Like Myntra counting a second copy of the same price only once
nodes: Price | Compare | Shelf
captions: 40 | zero | once
pill: ok | TreeSet
step: 1. Zero means a duplicate | The second same value stays out of the set | focus: 0
step: 2. First and last | The small value is first and the large value is last | focus: 1
step: 3. Shelf | This node is Shelf. Its role in the picture is once. | focus: 2
:::

### 3.1 TreeSet

:::steps
title: TreeSet
subtitle: Like a worked trace of TreeSet
nodes: TreeSet | HashSet | compareTo | Integer
captions: start | check | result | edge
pill: ok | trace
step: 1. TreeSet | A is a set that keeps items sorted. | focus: 0
step: 2. HashSet | A keeps items unique, and it makes no promise about order. | focus: 1
step: 3. compareTo | A keeps them unique and also keeps an order. | focus: 2
step: 4. Integer | Uniqueness comes from its compare. | focus: 3
:::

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

The insertion order was 40, then 10, then 40. The set does not print itself in that order. It keeps a sorted order, so `first` is 10 and `last` is 40. The second 40 is not new. The `compareTo` of `Integer` is zero and `equals` is also true. This set is sound. On an empty set, `first()` and `last()` throw `NoSuchElementException`. In this program the set is not empty after two adds, so both calls are safe.

If you need a list of scores in which 40 appears twice, a `TreeSet` is the wrong box. Take a list. Take a set when the second 40 has no meaning. If you must pull the highest and the lowest of an exam, and a duplicate roll should not exist, a `TreeSet` gives `first` and `last` directly.

### 3.2 The comparator must agree with equals

:::steps
title: The comparator must agree with equals
subtitle: Like a worked trace of The comparator must agree with equals
nodes: equals | compare | compareTo | Product
captions: start | check | result | edge
pill: ok | trace
step: 1. equals | Keep this point light, and still know it. | focus: 0
step: 2. compare | A sorted set decides "same" by compare, and it decides "same" by only when the two agree. | focus: 1
step: 3. compareTo | If or returns zero and returns false, the set treats an object you consider different as a duplicate. | focus: 2
step: 4. Product | The reverse is also bad: if is true and compare is not zero, the set can keep two copies that you consider one. | focus: 3
:::

Keep this point light, and still know it. A sorted set decides "same" by compare, and it decides "same" by `equals` only when the two agree. If `compare` or `compareTo` returns zero and `equals` returns false, the set treats an object you consider different as a duplicate. The reverse is also bad: if `equals` is true and compare is not zero, the set can keep two copies that you consider one.

Remember the sample `Product`. Only the price is compared. If the pen and the book both cost 10, `compareTo` is zero. The names differ. `equals` is the default, so it does not call the two objects equal. The list from `Collections.sort` will keep both, because a list is not afraid of a duplicate. A `TreeSet<Product>` will drop one of them. You will think both products were saved. The set will already have removed one. The output will look small and the bug will stay quiet.

`Integer` escapes this problem. 40 and 40 are zero on compare and they are also the same on `equals`. That is why the size of `ScoreSet` is 2, and that size is true: two different scores, one duplicate removed. Before you put your own class into a `TreeSet`, ask this question. Is compare zero only when `equals` is true? If it is not, either write `equals` and `hashCode` on the same field that compare uses, or skip the set and sort a list.

The same advice sits with a comparator. The comparator you pass to the `TreeSet` constructor should also agree with `equals`. Compare by name while `equals` uses an id, and one of two different products with the same name can fall out. When the screen only needs to show a sort, a list and a comparator are enough. Use a set when uniqueness is truly required, and when the meaning of "same" is clear.

> Remember: Comparable is one natural order inside the class. Comparator is a second order from outside. TreeSet treats a zero compare as a duplicate.

## Summary

- **1. Comparable.** `Comparable<Product>` means: this class has one natural order, and that order is written in `compareTo`.
- **2. Comparator.** The name order does not live inside the class.
- **3. Sorted sets.** A `TreeSet` is a set that keeps items sorted.
- Comparable is one natural order inside the class. Comparator is a second order from outside. TreeSet treats a zero compare as a duplicate.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. What do a negative, a zero, and a positive `compareTo` mean? What sign appears on the prices of the book and the pen?

:::answer
Start from `compareTo`. Why is the number from `compareTo` negative, zero, or positive? How does a `Comparator` apply a second order? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. Why was `Integer.compare` treated as better than a minus, even when the sample prices are small?

:::answer
Start from `Integer.compare`. `Integer.compare(this.price, other.price)` gives this sign correctly. `this.price - other.price` often works on small prices, and on a large `int` the subtraction can overflow and the sign can flip. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why is the first output line `book`? Why is the second line `apple`? Is a new list built, or is the same list reordered?

:::answer
Start from `book`, `apple`. The first line is the first name of the price order. 10 is the smallest price, and its name is book. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does `Collections.sort(items)` ask for no comparator, and why does `items.sort(...)` ask for one?

:::answer
Start from `Collections.sort(items)`, `items.sort(...)`. Natural order does the work when you write `Collections.sort(items)` and you pass no second rule. The smaller price comes first because `Integer.compare` places the smaller number first. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. In `ScoreSet`, `add(40)` happens twice and `size` is 2. Why? Why is `first` equal to 10 when 40 was added first?

:::answer
Start from `ScoreSet`, `add(40)`, `size`, `first`. public class ScoreSet { public static void main(String[] args) { TreeSet<Integer> scores = new TreeSet<>(); scores.add(40); scores.add(10); // 40 is already in the set scores.add(40); System.out.println(scores.size()); System.out.println(scores.first()); System.out.println(scores.last()); } } ``` Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. If two products share a price and the names differ, why do a list sort and a `TreeSet` behave differently?

:::answer
Start from `TreeSet`. If the pen and the book both cost 10, `compareTo` is zero. `equals` is the default, so it does not call the two objects equal. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Build a class `RankCard`. If you keep the sort `main` in a second file, keep the public class matched to that file. The simple path is this: a helper class without `public`, and the public class is the one that holds `main`, the way `SortProducts` does. The card has two fields: a `subject` name and a `marks` number. Keep both `final`. The natural order is by marks, from small toward large, with `Integer.compare`.

In `main`, add three cards, and keep the marks different so the first name is clear. After `Collections.sort`, print the subject at index 0. Then sort by the subject name with `Comparator.comparing`, and print index 0 again. Write both names on paper first, then match them to the output.

In a second file, build a `TreeSet` of `Integer`. Make three `add` calls in which one number arrives twice. Print `size`, `first`, and `last`. Do not call `first` on an empty set. Bonus: in a comment, write one sentence about what a `TreeSet` will do when the marks are the same, even if you do not run that case. Remember, by writing it, that the class's `compareTo` looks only at marks.

## Q&A

:::qa
What is the difference between Comparable and Comparator?
---
`Comparable` lives inside the class. `compareTo` is the natural order of that class. One class keeps one `compareTo`. `Collections.sort` uses it when no extra rule is passed. The price of a product is that order.

`Comparator` lives outside. A second order attaches without editing the class, such as the name. You can keep many comparators. When the class is not yours, you cannot change its `compareTo`, and you can change the comparator. The interview line: one natural order inside, and the other orders outside.
:::

:::qa
What is the compareTo contract in simple words?
---
A negative return means this object comes first. Zero means the two are the same in this order. A positive return means this object comes later. The sign should flip when you swap the two objects. The order is transitive: A before B, B before C, so A before C.

`Integer.compare` gives this sign without overflow. Do not change the fields during the sort. The advice is that zero and `equals` should show the same "same." The sample becomes zero from price alone. A list still runs. A sorted set can drop an item. That difference sits at the end of the section.
:::

:::qa
Why are the two lines of SortProducts book and apple?
---
The first sort is the natural order, by price. 10, 20, 30. The book costs 10, so the name at index 0 is book. The second sort is from a comparator, by name. apple, book, pen. Index 0 is apple. The same list is reordered. A new list is not built.

The middle names are not printed. The pen exists in both orders, sometimes in the middle, sometimes at the end. The output asks only for the first name, so two lines are enough. Change the price and the first line can change. The name sort does not look at the price.
:::

:::qa
What does Comparator.comparing do?
---
It builds a comparator that pulls one key from each item and sorts by the natural order of that key. `item -> item.name` pulls the name. The order of `String` is spelling, so apple comes first. You do not have to write the `compare` method yourself when one field is enough.

`comparingInt` is for a field that is an `int`. In this program the price is already inside `compareTo`, so the helper is attached to the name. The arrow opens in the next chapter. The meaning here is this much: give the item, take the name, and build the order from that name.
:::

:::qa
How does a TreeSet remove a duplicate?
---
It does not ask `equals` first. It compares. If the result is zero, the new item does not enter. In `Integer`, 40 and 40 are zero, and `equals` is also true, so the size is 2: 10 and 40. `first` is the smaller value, and `last` is the larger value, and the insertion order is a different story.

On an empty set, `first` and `last` throw. If you need a list of duplicate scores, skip the set. Take a set when the second copy has no meaning, and when you want the sorted `first` or `last`.
:::

:::qa
Why should a Comparator or compareTo agree with equals?
---
A `TreeSet` treats zero as a duplicate. If two products share a price and the names differ, and `compareTo` looks only at the price, the set will remove one. `equals` will keep calling them different if you never wrote `equals`. You will lose an item without pausing to understand that `add` returned false.

A list sort does not fall over from this. It keeps both. When uniqueness is required, the "same" of compare and the "same" of `equals` should be one. `Integer` does this, so the score set is safe. Do not fill a `TreeSet` with your own class before this check.
:::
