---
title: Project: Order book
slug: project-order-book
section: java-core
description: Teen orders list mein hain, id se sort hote hain, aur total print hota hai. Map ek id ka jawab bina doosri walk ke deta hai.
tags: [project, orders, comparable]
template: concept
---

## Why it matters

Canteen jo orders us order mein rakhe jis mein log chillaayein, kitaab id se nahi padh sakti. Doosri list jo har line haath se copy kare, alag ho jati hai. Ek `ArrayList` of `Order`, id pe `compareTo`, aur `Collections.sort` hi kitaab hai. `HashMap` "B ki keemat kya thi?" ka jawab bina dubara sort kiye deta hai. Interviewer yeh shape chahta hai: chhoti type, generic list, ek natural order, aur total jo har order ek baar gine. Asli job mein ids A, B, aur C ki slip hai, neeche total.

## Definition

Order book `Order` ki list hai. Har order ki id aur rupaye hain. Natural order id hai. Sort ke baad program har line aur total print karta hai.

Counter ki carbon book socho. Chillane ka order B, phir A, phir C hai. File ki copy A, B, C hai. Total amounts ka jod hai, ids ka jod nahi.

Chhota example: B 40, A 25, aur C 15 print hote hain A 25, B 40, C 15, aur total 80 hai.

## How it works

`Order` class hai jiski id `final` hai aur rupaye `final` hain. `implements Comparable<Order>` generics chapter aur comparable chapter saath hain. `compareTo` `id.compareTo(other.id)` return karta hai. Yahan rupaye se sort mat karo. Do orders ki keemat same ho sakti hai aur ids phir bhi alag. List sort ke liye `equals` zaroori nahi, lekin `compareTo` jo sirf ids milne pe 0 de, baad mein jo `equals` aap jodoge usse milega. Yeh project list sort karta hai. Orders `TreeSet` mein nahi daalta.

`ArrayList<Order>` kitaab hai. Teen orders `add` karo. `Collections.sort` us list ko edit karta hai. for-each phir `id` aur `rupees` print karta hai aur rupaye `int total` mein jodta hai. Total 0 se shuru hota hai. Woh `int` hai, `Integer` nahi, isliye jod null nahi ho sakta. Har order ek baar aata hai, isliye duplicate id `add` se pehle aapki galti hai. Is sample mein teen alag ids hain.

Map doosra sawal hai. `HashMap<String, Integer>` amount ko id ke neeche rakhta hai. `get("B")` 40 hai. `getOrDefault("Z", 0)` 0 hai jab Z kabhi order na tha. Missing `get` ko unbox mat karo. List filed order rehti hai. Map lookup hai. Printed total ke liye dono zaroori nahi. Doosra program lookup akela dikhata hai taaki do tools alag rahein.

`LinkedList` har index ke liye chalti, aur yeh kitaab yahan `get` use nahi karti. for-each kaafi hai. `asList` size jam deta. Chautha order `add` hona chahiye, isliye kitaab `ArrayList` hai. `Hashtable` aur `ConcurrentHashMap` galat map hain: ek thread kitaab file karta hai, aur maps wale chapter ne kaha lock asli threads ka intezaar kare.

| | orders ki ArrayList | id se rupaye ka HashMap |
| --- | --- | --- |
| Kya hai | Filed book, sort ke baad id order | Har id ki ek amount |
| Syntax | `book.add` aur `Collections.sort` | `book.put(id, rupees)` aur `get` |
| Kab use karo | Har line print | Ek id ka jawab |
| Speed ya memory | Sort list wale chapter ka daam | Expected constant get |
| Common pitfall | Sort bhool kar shout order print karna | Missing id ka `get`, phir unbox |

Kaun sa chunoon? List se print karo. Map se dhoondo. Map hone ke baad har sawal ke liye list mat chalo, aur har line dikhani ho to list mat phenko.

## Example

B, phir A, phir C. Teen lines aur total guess karo.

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

Adds B, A, C the. Sort id pe `compareTo` use karta hai, isliye A pehle hai. 25 + 40 + 15 = 80. Har order ek baar joda gaya. List pe shout order nahi raha. Desk ko woh chahiye to original list rakho aur copy sort karo.

Ek id, bina walk. Dono lines guess karo.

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

`B` put hua, isliye `get` 40 hai. `Z` nahi hua, isliye default 0 hai. `get("Z")` null hota, aur us null ko int ki tarah jodna throw karta. `getOrDefault` fix hai jab missing order ka matlab zero rupaye ho. Map id order mein print nahi hota. List hoti hai, sort ke baad.

Khud try karo. Teen amounts 25, 40, aur 15 hain, aur koi id repeat nahi. `sort` bhool jao to total kya hai?

:::answer
Phir bhi 80. Total order pe depend nahi karta. Printed lines B 40, A 25, C 15 hoti, shout order. Sort lines badalta hai, jod nahi, jab tak har order ek baar aaye. Repeat id total badha deti, aur is sample mein woh nahi hai.
:::

## Common mistakes

- `sort` se pehle print karke use filed book kehna.
- Do baar walk karke jodna, ya ids ka jod.
- `compareTo` rupaye pe, taaki baad mein tree mein do barabar bills ek reh jaayein.
- Missing id ka `get` `int` mein assign karna.
- Bina `<Order>` ki `ArrayList`, raw type jise generics chapter ne mana kiya.
- Ek thread ki kitaab ke liye `ConcurrentHashMap`.

## Summary

- **Type.** `Order` ki id aur rupaye hain. `compareTo` id hai.
- **List.** `ArrayList<Order>` har line rakhti hai. `sort` unhe file karta hai.
- **Total.** Ek walk, 0 se shuru `int`. 25 + 40 + 15 = 80.
- **Map.** `get` ek id ka jawab hai. `getOrDefault` missing id ko 0 banata hai.
- **Ek thread.** `HashMap` kaafi hai. Locked maps intezaar karein.

Aage enum hai: naam ka fixed set, jaise lunch aur dinner, har constant pe keemat.

## Practice

1. Orders B 40, A 25, aur C 15 hain. `Collections.sort` ke baad printed lines kya hain, aur total kya hai?

:::answer
A 25, B 40, C 15, phir 80. compareTo ids order karta hai. Amounts ek ek baar judte hain. Shout order B, A, C tha. Filed book A, B, C hai. Sort bhoolna lines badalta hai, total nahi.
:::

2. Map mein A 25 aur B 40 hain. `get("B")` aur `getOrDefault("Z", 0)` kya print karte hain?

:::answer
40 aur 0. B key hai. Z nahi hai. Z ka get null hota. getOrDefault 0 deta hai taaki caller missing order ko zero rupaye maane bina unbox crash ke. Map lookup hai. Sorted list receipt hai.
:::

## Interview Q&A

:::qa
Kitaab sirf map kyun nahi, ArrayList kyun hai?
---
Receipt ko har order print karna hai. Map ek id ka jawab deta hai aur print order ka vaada nahi karta. List, Collections.sort ke baad, A phir B phir C print karti hai. FindOrder ka map B ka jawab ek get mein deta hai. Slip ke liye list rakho aur sawal ke liye map. TreeMap keys sort karta, aur yeh project list use karta hai taaki Order ka compareTo hi practice ho.
:::

:::qa
compareTo kya use karta hai, rupaye kyun nahi?
---
Id. Do orders ki keemat 40 ho sakti hai aur tickets phir bhi alag. Rupaye pe compareTo un dono ke liye 0 deta, aur TreeSet ek rakhta. equals, agar baad mein jodo, id use kare. Integer.compare zaroori nahi kyunki id String hai aur String.compareTo sign de chuka hai.
:::

:::qa
Total int kyun hai?
---
Jod hamesha maujood hai. Woh 0 se shuru hota hai aur har order ke rupaye jodta hai. Integer total null ho sakta tha aur agla add unbox pe throw karta. Map values Integer hain kyunki map objects rakhta hai. get ko int mein assign karna us value ko unbox karta hai jo aapne put ki. getOrDefault missing key ke liye yeh bachata hai. 25 + 40 + 15 = 80, aur har order loop mein ek baar hai.
:::

:::qa
Is file mein generics kya hain?
---
ArrayList<Order> aur HashMap<String, Integer> aur Comparable<Order>. Type arguments generics chapter ka check hain. Raw ArrayList Order ke saath String le leti aur phir jo cast chahiye wahan fail hoti. compareTo Order leta hai, Object nahi. Isliye interface Comparable<Order> hai.
:::

:::qa
Duplicate id total ka kya karti?
---
List do orders rakhti aur loop dono amounts jodta. sort unhe bagal mein rakhta aur milata nahi. Ids ka set, jaise gate register, doosra add dikhata hai. Yeh sample A, B, aur C ek baar use karta hai. Desk ko repeat id mana karni ho to add se pehle HashSet check karo. Total 80 teen alag orders maanta hai.
:::
