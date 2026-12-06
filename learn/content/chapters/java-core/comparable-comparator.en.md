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
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: hle price se sort kare, phir wahi items naam se.
en: IRCTC sorts items by price, then by name. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Cheapest first
subtitle: Like IRCTC arranging items from the cheap price toward the costly one
nodes: Book | Pen | Apple
captions: 10 | 20 | 30
pill: ok | compareTo
step: 1. Natural order is price | The smaller price comes first | focus: 0
step: 1. Book sits at index zero | 10 is the smallest price | focus: 0
step: 2. Pen | In "Cheapest first", Pen sits between Book and Apple. The note "20" is what you check on this stop: Pen means 20 at this moment. | focus: 1
step: 3. Apple | In "Cheapest first", Apple is the last stop, after Pen. The note "30" is what you check on this stop: Apple means 30 at this moment. | focus: 2
:::

### 1.1 compareTo contract

:::steps
title: compareTo contract
subtitle: Like a worked trace of compareTo contract
nodes: Comparable<Product> | compareTo | Product | int
captions: start | check | result | edge
pill: ok | trace
step: 1. Comparable<Product> | Comparable<Product> means: this class has one natural order, and that order is written in compareTo. | focus: 0
step: 2. compareTo | The method takes another Product and returns an int. | focus: 1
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
name: Uber
hi: Uber yeh khule mein karta hai: rider trip maangta hai aur paas ka driver accept karta hai. Diagram yahi dikhata hai: hle price se sort kare, phir wahi items naam se.
en: Uber sorts items by price, then by name. In public, a rider requests a trip and a nearby driver accepts it.
:::

:::steps
title: Then by name
subtitle: Like Uber arranging the same items again by name
nodes: Apple | Book | Pen
captions: name | a | order
pill: ok | comparator
step: 1. The class stays as it is | compareTo still looks at price | focus: 0
step: 1. The outside rule is the name | Apple comes first | focus: 0
step: 2. Book | In "Then by name", Book sits between Apple and Pen. The note "a" is what you check on this stop: Book means a at this moment. | focus: 1
step: 3. Pen | In "Then by name", Pen is the last stop, after Book. The note "order" is what you check on this stop: Pen means order at this moment. | focus: 2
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
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: hle price se sort kare, phir wahi items naam se.
en: Google Maps sorts items by price, then by name. In public, a person searches a place and the map draws a route.
:::

:::steps
title: One copy when equal
subtitle: Like Google Maps counting a second copy of the same price only once
nodes: Price | Compare | Shelf
captions: 40 | zero | once
pill: ok | TreeSet
step: 1. Zero means a duplicate | The second same value stays out of the set | focus: 0
step: 2. First and last | The small value is first and the large value is last | focus: 1
step: 3. Shelf | In "One copy when equal", Shelf is the last stop, after Compare. The note "once" is what you check on this stop: Shelf means once at this moment. | focus: 2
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
**Answer:** A negative `compareTo` means the left value is smaller, zero means the two values are equal in this order, and a positive result means the left value is greater. The book costs `10` and the pen costs `20`. The sign from the book toward the pen is negative, because `10` is below `20`.

`Integer.compare` reports that sign as `-1`, `0`, or `1`.

1. `book.compareTo(pen)` is `Integer.compare(10, 20)` inside. `10 < 20`, so the result is `-1`. The first line is `-1`.
2. `pen.compareTo(book)` is the reverse: `Integer.compare(20, 10)` is `1`. The second line is `1`.
3. Names never enter this compare. Only the price does.
4. Equal prices `10` and `10` produce `0`, even though the names `book` and `pen` differ. The third line is `0`.
5. A sort uses this sign to put the smaller price first. Zero means the two items are the same in this order.

A compare result of zero, even when the names differ, can still look like a duplicate to a `TreeSet`. That is the last question.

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

**Edges:** Two prices of `0` still produce a zero sign. One object compared with itself is zero too. A null `other` crashes `compareTo`, because reading `other.price` cannot run on null. An empty name does not change this order.
:::

2. Why was `Integer.compare` treated as better than a minus, even when the sample prices are small?

:::answer
**Answer:** `Integer.compare` was treated as better than a minus because `this.price - other.price` can flip the sign when the subtraction overflows. The sample prices are small, so `10 - 20` gives a correct negative `-10` and the bug stays hidden. On large values that same minus lies.

1. The book is `10` and the pen is `20`. `10 - 20` is `-10`. The first line is `-10`. The sign is right: the left value is smaller.
2. `Integer.compare(10, 20)` is negative too, `-1`. The second line is `-1`. On these small prices both paths make the same decision.
3. `Integer.MAX_VALUE` is `2147483647`. Subtracting `-1` wants the real total `2147483648`, which does not fit in an `int`.
4. The `int` wraps to `-2147483648`. The third line is that negative number. The left value was greater, and the minus reported it as smaller.
5. `Integer.compare(Integer.MAX_VALUE, -1)` returns `1`. The fourth line is `1`. The sign stays true, with no subtraction.

A sample that works while the prices are small does not make minus safe for every price.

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

**Edges:** Equal prices make the minus return `0`, and `Integer.compare` returns `0` too. One price of `10` is fine under minus. Subtracting `1` from `Integer.MIN_VALUE` wraps as well. The overflow case is not a duplicate item. It is one subtraction telling a lie. In a sort, that flipped sign pulls the wrong item forward.
:::

3. Why is the first output line `book`? Why is the second line `apple`? Is a new list built, or is the same list reordered?

:::answer
**Answer:** The first output line is `book` because the natural order is price and `10` is the smallest price. The book costs `10`, the pen costs `20`, and the apple costs `30`. The second line is `apple` because the second sort is by name, and `apple` comes before `book` and `pen` in spelling. No new list is built. The same `items` list is reordered.

1. After three adds the size is `3`. The first line is `3`. The objects are `pen`, `apple`, and `book`.
2. `Collections.sort(items)` reads `compareTo`. The prices `20`, `30`, and `10` become `10`, `20`, `30`.
3. Index `0` is now `book`. The second line is `book`.
4. `items.sort` applies the name comparator. The names run `apple`, `book`, `pen`. Index `0` is `apple`. The third line is `apple`.
5. The size is `3` again. The fourth line is `3`. No new `ArrayList` was built. The second sort erases the earlier order.

The middle name, `pen` in price order, stays off the output because only index `0` is printed.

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

**Edges:** On an empty list, `sort` changes nothing and `get(0)` throws. With one item, both orders keep that same first name and the size is `1`. Two items with the same price both stay in the list. Change the apple's price to `5` and the first line can become `apple`, while the name line is still `apple`.
:::

4. Why does `Collections.sort(items)` ask for no comparator, and why does `items.sort(...)` ask for one?

:::answer
**Answer:** `Collections.sort(items)` asks for no comparator because that one-argument overload uses the natural order, `Comparable.compareTo`. `Product` wrote `compareTo` on price, so this call sorts by price. `items.sort(...)` asks for a `Comparator` because the signature of `List.sort` takes an outside rule. A class cannot grow a second `compareTo`.

1. The items are `pen` at `20`, `apple` at `30`, and `book` at `10`.
2. `Collections.sort(items)` runs `compareTo` on the pairs. The smallest price, `10`, moves to the front.
3. The name at index `0` is `book`. The first line is `book`. Its price is `10`. The second line is `10`.
4. `items.sort(Comparator.comparing(item -> item.name))` pulls the name out and compares it with `String` order.
5. `apple` comes first. The third line is `apple`. `compareTo` on `Tagged` did not change.

When a third order shows up later, write a third comparator. The natural order stays one.

```java SortOverloadAnswer.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class Tagged implements Comparable<Tagged> {
    final String name;
    final int price;

    Tagged(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public int compareTo(Tagged other) {
        return Integer.compare(this.price, other.price);
    }
}

public class SortOverloadAnswer {
    public static void main(String[] args) {
        // Collections.sort uses compareTo; List.sort takes a comparator
        List<Tagged> items = new ArrayList<>();
        items.add(new Tagged("pen", 20));
        items.add(new Tagged("apple", 30));
        items.add(new Tagged("book", 10));
        Collections.sort(items);
        System.out.println(items.get(0).name);
        System.out.println(items.get(0).price);
        items.sort(Comparator.comparing(item -> item.name));
        System.out.println(items.get(0).name);
    }
}
```

**Expected output**

```output
book
10
apple
```

**Edges:** On an empty list both calls succeed, and `get(0)` does not. With one item, the first name stays whether a comparator is present or not. Pass a null comparator and `items.sort` can throw `NullPointerException`. `Collections.sort(list, comparator)` is a second overload that does take a comparator. The call with no comparator is the other one.
:::

5. In `ScoreSet`, `add(40)` happens twice and `size` is 2. Why? Why is `first` equal to 10 when 40 was added first?

:::answer
**Answer:** The size is `2` when `add(40)` happens twice because a `TreeSet` treats a duplicate through compare. The second `40` makes `Integer.compareTo` return zero, so no new item enters. `first` is `10` even though `40` was added first, because a `TreeSet` does not keep insertion order. It keeps sorted order. `10` is below `40`, so `first` is the smaller value.

1. The first `add(40)` stores `40`. The size is `1`.
2. `add(10)` stores `10`. `10` is smaller, so it sits earlier in sorted order. The size is `2`.
3. The second `add(40)` compares as zero. The size stays `2`. The first line is `2`.
4. `first()` is the smallest value, `10`. The second line is `10`. The add order is not what you see.
5. `last()` is the greatest value, `40`. The third line is `40`.
6. A set with only `40` has size `1`, and `first` is `40` too.

On `Integer`, a zero compare and `equals` say the same thing. The size is truthful: two different scores, one duplicate removed.

```java ScoreTreeAnswer.java run
import java.util.TreeSet;

public class ScoreTreeAnswer {
    public static void main(String[] args) {
        // compare says the second 40 is already present, so size stays 2
        TreeSet<Integer> scores = new TreeSet<>();
        scores.add(40);
        scores.add(10);
        scores.add(40);
        System.out.println(scores.size());
        System.out.println(scores.first());
        System.out.println(scores.last());
        TreeSet<Integer> one = new TreeSet<>();
        one.add(40);
        System.out.println(one.size());
        System.out.println(one.first());
    }
}
```

**Expected output**

```output
2
10
40
1
40
```

**Edges:** On an empty `TreeSet`, `first()` and `last()` throw `NoSuchElementException`. This program adds before those calls, so both are safe. Adding null throws on a `TreeSet`. Two different numbers, `10` and `40`, keep the size at `2`. If the screen needs `40` twice, a `TreeSet` is the wrong container.
:::

6. If two products share a price and the names differ, why do a list sort and a `TreeSet` behave differently?

:::answer
**Answer:** When two products share a price and the names differ, a list sort and a `TreeSet` behave differently because a list is comfortable with duplicates and a `TreeSet` treats a zero compare as a duplicate. `compareTo` looks only at price. `pen` and `book` at `10` make `compareTo` return zero. `equals` was not overridden, so the default equals treats them as different objects. The set decides from compare, not from equals.

1. The list receives two adds. A list does not shrink its size from compare. The first line is `2`.
2. The `TreeSet` stores the first `pen` at `10`.
3. `book` at `10` compares as zero. The set does not take it. The second line is `1`.
4. The item that remains is the earlier `pen`. The third line is `pen`.
5. Prices `10` and `20` do not compare as zero. Both stay in the set. The fourth line is `2`.

The list will show both products. The set will already have dropped one, and the bug stays quiet until you read the size.

```java PriceTieAnswer.java run
import java.util.ArrayList;
import java.util.List;
import java.util.TreeSet;

class TieProduct implements Comparable<TieProduct> {
    final String name;
    final int price;

    TieProduct(String name, int price) {
        this.name = name;
        this.price = price;
    }

    public int compareTo(TieProduct other) {
        return Integer.compare(this.price, other.price);
    }
}

public class PriceTieAnswer {
    public static void main(String[] args) {
        // compareTo is 0 on price, so the set keeps one and the list keeps both
        List<TieProduct> items = new ArrayList<>();
        items.add(new TieProduct("pen", 10));
        items.add(new TieProduct("book", 10));
        TreeSet<TieProduct> shelf = new TreeSet<>();
        shelf.add(new TieProduct("pen", 10));
        shelf.add(new TieProduct("book", 10));
        TreeSet<TieProduct> varied = new TreeSet<>();
        varied.add(new TieProduct("pen", 10));
        varied.add(new TieProduct("book", 20));
        System.out.println(items.size());
        System.out.println(shelf.size());
        System.out.println(shelf.first().name);
        System.out.println(varied.size());
    }
}
```

**Expected output**

```output
2
1
pen
2
```

**Edges:** On an empty set, `first()` throws. One product keeps size `1` in both the list and the set. The same name with different prices stays as two items in the set, because compare is on price. Write `equals` and `hashCode` from the same fields as compare, or the sorted set's idea of "same" and yours stay apart.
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
