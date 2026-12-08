---
title: Comparable & Comparator
slug: comparable-comparator
section: java-core
description: Natural order with Comparable, and other orders with Comparator.
tags: [comparable, comparator, sort]
---

## Why it matters

Abhishek, table pe teen cheezein hain. Pen 20 ka hai, apple 30 ka, book 10 ki. Ek baar aap unhe saste se mehenge ki taraf rakhte ho. Doosri baar wahi cheezein naam se, apple se shuru. Saman wahi hai. Order do hain. Java mein pehla order class ke andar likha ja sakta hai. Doosra order bahar se, class ko chhede bina.

Is chapter mein teen sawal hain. `compareTo` ka number negative, zero, ya positive kyun hota hai? `Comparator` doosra order kaise lagata hai? `TreeSet` duplicate ko kaise pehchanta hai jab woh `equals` ki jagah order use karta hai?

Main examples chhote rakhunga. Ek program pehle price se sort karta hai, phir naam se. Doosra program scores ka set banata hai jisme 40 do baar aata hai aur ek hi baar rehta hai. Dono mein `main` hai. Output neeche hai. Pehle socho kaun sa naam pehle aayega, phir chalao.

Backend job mein sort har list pe aata hai. Products price se, users naam se, tickets date se. Ek class ka ek natural order hota hai. Baaki orders `Comparator` hain, taaki class har screen ke liye na badle. Yahan wahi farak seekhna hai.

## Definition

Comparable type ka apna order hai. compareTo negative number, zero, ya positive number lautaata hai. Comparator alag order hai jo aap sort ko dete ho. Sorted set order ko sequence ke saath uniqueness ke liye bhi use karta hai. Agar compareTo zero kahe, sorted set values ko duplicates maanta hai.

## Example

Brute force nested swaps aur hard-coded field se haath se sort karta hai. Better step natural order ke liye Comparable implement karta hai, jaise naam. Optimal extra order, jaise price, Comparator hai jo class ko nahi badalta. compareTo aur equals agree karne chahiye, warna sorted set aisi value gira dega jise equals rakhta.

#### 1.1 compareTo contract

`Comparable<Product>` ka matlab hai: is class ka ek natural order hai, aur woh `compareTo` mein likha hai. Method doosra `Product` leta hai aur ek `int` deta hai. Number ka sign order batata hai.

- Negative number: yeh wala pehle aaye, doosra baad mein.
- Zero: is order mein dono ek jaise hain. Na yeh pehle, na woh.
- Positive number: yeh wala baad mein aaye.

Teesra hissa yeh hai ki same objects, jab tak unke fields na badle, same result den. Is sample mein `name` aur `price` dono `final` hain. Constructor ke baad price nahi badalti. Order hilta nahi. Agar price baad mein change ho sakti, to sort kiya hua list jhoot bolne lagta hai.

#### 1.2 Sort by price

Natural order tab kaam aata hai jab aap `Collections.sort(items)` likhte ho aur koi doosra rule nahi dete. Sort `compareTo` ko call karta hai. Chhoti price pehle aati hai kyunki `Integer.compare` chhoti sankhya ko pehle rakhta hai.

#### 2.1 Another order without changing the class

Price wala order class ke andar hai. Naam wala order class ke andar nahi hai. `Product` ko chhedne ki zaroorat nahi. `Comparator` bahar ka rule hai. Aap use sort ke waqt dete ho. Kal teesra screen weight se sort maange, to teesra comparator likhoge. `compareTo` ek hi rehta hai.

#### 2.2 comparing helper

`Comparator.comparing(item -> item.name)` ek comparator banata hai jo har item se naam nikalta hai aur un naam ko `String` ke order se compare karta hai. `apple`, `book`, `pen`. Pehla naam `apple` hai. Program doosri line mein wahi print karta hai.

`comparingInt` tab use hota hai jab field `int` ho, jaise price. Woh extra box banaye bina number compare karta hai. Is program mein price `compareTo` sambhalta hai aur naam `comparing` sambhalta hai. Dono ko ek saath dekhna hi is file ka point hai.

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

Agar aap price badal kar 5 kar do apple ki, to pehli line apple ho sakti hai. Phir compile karke dekho. Doosri line tab bhi apple rahegi, kyunki naam order price nahi dekhta. Yeh ek badlav dono orders ka farak dikha deta hai.

#### 3.1 TreeSet

`TreeSet` ek set hai jo items ko sorted rakhta hai. `HashSet` unique rakhta hai, order ka wada nahi karta. `TreeSet` unique bhi rakhta hai aur order bhi. Uniqueness uske compare se aati hai. `compareTo` ya comparator zero de, to doosra item set mein nahi jaata.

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

Scores ki list chahiye ho jisme 40 do baar dikhe, to `TreeSet` galat dabba hai. List lo. Set tab lo jab doosri 40 ka koi matlab nahi. Exam ka highest aur lowest nikalna ho, aur duplicate roll na ho, to `TreeSet` seedha `first` aur `last` de deta hai.

#### 3.2 The comparator must agree with equals

> Yaad rakho: Comparable class ke andar ek natural order hai. Comparator bahar se doosra order hai. TreeSet zero compare ko duplicate maanta hai.

## Dry run

SortProducts book print karta hai. Woh word sort ke baad pehla item hai, ya woh field jo comparator ne chuna. Sort se pehle ki list aur rule likho, phir check karo ki book wahi hai jahan rule use rakhta hai. ScoreSet 2 print karta hai. Sorted set ne do scores rakhe. Teesra score jo unme se ek ke barabar compare ho, size nahi badhayega.

## Common mistakes

- compareTo jo sirf -1 ya 1 lautaaye aur equal values pe kabhi 0 na de.
- Price se sort karne wala Comparator aur phir sorted set jo same price wale do alag products gira de.
- Do ints ko compare karne ke liye unhe ghatana. Subtraction overflow ho sakti hai. Integer.compare ya Comparator.comparingInt use karo.
- List sort karke yeh expect karna ki original list variable koi aur object ho. Sort in place hota hai.

## Summary

- **1. Comparable.** `Comparable<Product>` ka matlab hai: is class ka ek natural order hai, aur woh `compareTo` mein likha hai.
- **2. Comparator.** Kal teesra screen weight se sort maange, to teesra comparator likhoge.
- **3. Sorted sets.** `TreeSet` ek set hai jo items ko sorted rakhta hai.
- Comparable class ke andar ek natural order hai. Comparator bahar se doosra order hai. TreeSet zero compare ko duplicate maanta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `compareTo` negative, zero, aur positive hone ka matlab kya hai? Book aur pen ki price pe sign kya hoga?

:::answer
**Jawab:** `compareTo` negative hota hai jab baayi value chhoti ho, zero jab dono barabar hon, aur positive jab baayi value badi ho. Book ki price `10` hai aur pen ki `20`. Book se pen ki taraf sign negative hai, kyunki `10` `20` se chhota hai.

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

2. `Integer.compare` ko minus se better kyun maana gaya, jab sample ki prices chhoti hain?

:::answer
**Jawab:** `Integer.compare` minus se behtar isliye maana gaya kyunki `this.price - other.price` overflow pe sign ulta kar sakta hai. Sample ki prices chhoti hain, `10 - 20` sahi negative `-10` deta hai, isliye bug chhupta hai. Badi values pe wahi minus jhoot bolta hai. 1.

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

3. Pehli output line `book` kyun hai? Doosri line `apple` kyun hai? List nayi banti hai ya wahi reorder hoti hai?

:::answer
**Jawab:** Pehli output line `book` hai kyunki natural order price hai aur `10` sabse chhoti price hai. `book` ki price `10`, `pen` ki `20`, `apple` ki `30`.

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
Comparable aur Comparator mein farak kya hai?
---
`Comparable` class ke andar hota hai. `compareTo` us class ka natural order hai. Ek class ek hi `compareTo` rakhti hai. `Collections.sort` bina extra rule ke usi ko use karta hai. Product ki price yahi order hai. `Comparator` bahar hota hai. Class ko edit kiye bina doosra order lagta hai, jaise naam. Aap kai comparators rakh sakte ho.
:::

:::qa
compareTo ka contract simple words mein kya hai?
---
Return negative ho to yeh object pehle aaye. Zero ho to is order mein dono same hon. Positive ho to yeh object baad mein aaye. Sign ulta hona chahiye jab aap dono objects ki jagah badlo. Order transitive ho: A pehle B, B pehle C, to A pehle C. `Integer.compare` yeh sign overflow ke bina deta hai.
:::

:::qa
SortProducts ki do lines book aur apple kyun hain?
---
Pehla sort natural order hai, price se. 10, 20, 30. Book 10 ki hai, isliye index 0 ka naam book hai. Doosra sort comparator se hai, naam se. apple, book, pen. Index 0 apple hai. Wahi list reorder hoti hai. Nayi list nahi banti. Beech ke naam print nahi hote.
:::

:::qa
Comparator.comparing kya karta hai?
---
Woh ek comparator banata hai jo har item se ek key nikalta hai aur us key ke natural order se sort karta hai. `item -> item.name` naam nikalta hai. `String` ka order spelling hai, isliye apple pehle aata hai. Aapko `compare` method khud likhne ki zaroorat nahi jab ek field kaafi ho.
:::

:::qa
TreeSet duplicate ko kaise hataata hai?
---
Woh `equals` ko pehle nahi poochta. Woh compare karta hai. Result zero ho to naya item nahi jaata. `Integer` mein 40 aur 40 zero hain, aur `equals` bhi true hai, isliye size 2 hai: 10 aur 40. `first` chhoti value hai, `last` badi, daalne ke order se nahi. Khaali set pe `first` aur `last` exception dete hain.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Object ordering](https://docs.oracle.com/javase/tutorial/collections/interfaces/order.html)
2. [Comparable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Comparable.html)
3. [Comparator](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html)
4. [Sorted set](https://docs.oracle.com/javase/tutorial/collections/interfaces/sorted-set.html)
5. [Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
6. [The List interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html)
