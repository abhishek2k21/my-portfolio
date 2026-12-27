---
title: Project: Order book
slug: project-order-book
section: java-core
description: Order book orders ki list ko id se sort karta hai, total print karta hai, aur map se ek id ka amount deta hai.
tags: [project, orders, comparable]
template: concept
---

## Why it matters

Socho ek busy counter hai jahan log orders bolte ja rahe hain: `B 40`, `A 25`, `C 15`. Agar aap inhe bas ek list mein daalte raho, to receipt `id` ke order (`A`, `B`, `C`) mein print nahi hogi. Haath se doosri list maintain karna error-prone hai, aur har baar jab koi pooche "Bhai, `B` kitne ka tha?" to poori list scan karna time waste hai.

Yeh mini-project generics, `Comparable`, `ArrayList`, aur `HashMap` ko ek saath laata hai: ek chhoti immutable `Order` class, receipt ke liye ek sorted list, aur turant lookup ke liye ek map.

## Definition

Yahan **order book** do cheezon ka combo hai: ek `ArrayList<Order>` jo saare orders rakhti hai aur unhe natural order (`id`) se sort karti hai, aur ek `HashMap<String, Integer>` jo bina list scan kiye ek `id` ka price turant deta hai.

Har `Order` mein ek `final String id` aur ek `final int rupees` hota hai. `B 40`, `A 25`, aur `C 15` dene par sort unhe `A 25`, `B 40`, `C 15` banata hai, aur ek loop total `80` nikal deta hai.

## How it works

### `Order` design karna aur `compareTo` `id` par kyun hai, `rupees` par kyun nahi

`Order` `Comparable<Order>` implement karta hai aur iske `id` wa `rupees` dono `final` hain. Dhyan do humne `Comparable<Order>` likha hai (raw `Comparable` nahi), taaki `compareTo(Order other)` seedha `Order` le, `Object` se cast na karna pade.

Par `compareTo` `rupees` ke bajay `id.compareTo(other.id)` kyun return karta hai? Socho agar do alag-alag tickets dono `40` rupaye ke hon. Agar `compareTo` `rupees` compare karega, to woh dono alag orders ke liye `0` de dega—aur agar aapne kabhi inhe `TreeSet` mein daala, to doosra order "duplicate" maan kar gayab ho jayega! `id` par compare karna har ticket ki asli pehchan se match karta hai, aur kyunki `id` ek `String` hai, `String.compareTo` humein sahi negative, zero, ya positive value de deta hai.

### `ArrayList<Order>` sort karna aur `int` mein total jodna

Hum orders ko `ArrayList<Order>` mein daalte hain (`B`, `A`, `C`) aur `Collections.sort(book)` call karte hain. Yeh usi list ko `Order.compareTo` ke hisab se `A, B, C` mein sort kar deta hai. Phir ek `for-each` loop har line print karta hai aur `order.rupees()` ko `int total = 0` mein jodta hai.

`Integer` ke bajay primitive `int total` kyun? Kyunki total hamesha `0` se shuru hota hai aur kabhi `null` nahi hota—`Integer` rakhne par unboxing mein `NullPointerException` ka khatra rehta hai. Saath hi `ArrayList` yahan `Arrays.asList` (jo size lock kar deta hai taaki chautha order `add` na ho sake) aur `LinkedList` (bina fayde ke extra node memory) dono se behtar hai.

### `HashMap<String, Integer>` se fast lookup aur `getOrDefault` ka jaal

Jab koi pooche "`B` ka price kya tha?", to list par loop chalana slow hai. `HashMap<String, Integer>` `id -> rupees` store karta hai taaki `book.get("B")` expected constant time mein `40` de de.

Ab yahan ek catch hai: agar koi `"Z"` pooch le jo kabhi order hi nahi hua, to `book.get("Z")` `null` dega. Agar aapne us `null` ko seedha primitive `int` mein daala, to Java unbox karte hi `NullPointerException` se crash ho jayega. `book.getOrDefault("Z", 0)` missing ID ko safely `0` bana deta hai. Aur kyunki is book par sirf ek thread kaam kar raha hai, plain `HashMap` kaafi hai—`ConcurrentHashMap` multi-threaded code ke liye bachao.

| | `ArrayList<Order>` | `HashMap<String, Integer>` |
| --- | --- | --- |
| Kya rakhta hai | Saare orders, `id` ke order mein | Har `id` ka ek rupee amount |
| Core operations | `book.add(...)` aur `Collections.sort(book)` | `book.put(id, rupees)` aur `getOrDefault` |
| Kab kaam aata hai | Poori receipt aur total print karne ke liye | Ek `id` ka turant `O(1)` lookup |
| Common pitfall | `Collections.sort` se pehle print karna | Missing `"Z"` par `get` ko seedha unbox karna |

Receipt ke liye sorted list use karo, aur single-ID lookup ke liye map.

## Example

### Sab mila kar order book kaise banta hai

Is chapter ko ek chhoti order desk ke do kaam samjho:
1. **`OrderBook` (receipt ledger):** har `Order` ko `ArrayList` mein rakhta hai, `Comparable` se `id` order mein sort karta hai, aur ek pass mein total nikalta hai.
2. **Lookup index (`HashMap`):** unhi orders ko `id -> rupees` map mein daalta hai taaki *"order Z kitne ka tha?"* `getOrDefault("Z", 0)` se seedha `O(1)` mein mile bina list scan kiye.

Pehle `B`, `A`, aur `C` add karo, `id` se sort karo, aur ek hi pass mein total nikalo. Run karne se pehle output guess karo.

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

Bhale hi `B` pehle add hua tha, `Collections.sort(book)` `Order.compareTo` chala kar `A`, `B`, `C` order mein laga deta hai, aur `25 + 40 + 15 = 80`. Dhyan rahe ki sort original list ko hi badal deta hai—agar bolne wala order bhi chahiye, to copy sort karo.

Agle program mein bina list scan kiye ek ID ka price dekhte hain.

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

`B` map mein hai isliye `get("B")` `40` deta hai, jabki `"Z"` nahi hai isliye `getOrDefault("Z", 0)` `null` ke bajay `0` deta hai.

### Khud try karo

Teen amounts `25`, `40`, aur `15` hain, aur koi ID repeat nahi hui. Agar aap `Collections.sort(book)` bhool jao to total kya aayega?

:::answer
Phir bhi `80`. Jod order par depend nahi karta, bas printed lines badal kar `B 40`, `A 25`, `C 15` ho jayengi. Duplicate ID hone par total badh jaata, isliye real counters par unique IDs ke liye `add` se pehle `HashSet` check karte hain.
:::

## Common mistakes

- `Collections.sort(book)` call karne se pehle print kar dena, jisse receipt bolne wale order mein print hoti hai.
- `id` ke bajay `rupees` par `compareTo` likh dena, jisse same price wale do alag orders barabar maan liye jaate hain.
- Missing key par `map.get("Z")` ko bina `null` check ya `getOrDefault` ke seedha `int` mein assign karna.
- `<Order>` hata kar raw `ArrayList` likhna, jisse compile-time type safety band ho jaati hai.
- Single-threaded order book ke liye `ConcurrentHashMap` ya `Hashtable` laga dena.

## Summary

- `Order` mein `final` `id` aur `rupees` hote hain aur yeh `id` par `Comparable<Order>` implement karta hai.
- `ArrayList<Order>` aur `Collections.sort(book)` saare orders ko `id` order mein file karte hain.
- Ek loop mein primitive `int total = 0` mein jodna `null` unboxing bugs se bachata hai aur `80` deta hai.
- `HashMap<String, Integer>` `get` se ek `id` ka jawab deta hai aur `getOrDefault` missing key par `0` deta hai.
- Single-threaded code ke liye plain `HashMap` kaafi hai; concurrent maps multi-threaded access ke liye rakho.

## Practice

1. Orders B 40, A 25, aur C 15 hain. `Collections.sort` ke baad printed lines kya hain, aur total kya hai?

:::answer
A 25, B 40, C 15, phir 80. `compareTo` ids order karta hai aur amounts ek-ek baar judte hain. Sort bhoolne se lines ka order badalta hai, total nahi.
:::

2. Map mein A 25 aur B 40 hain. `get("B")` aur `getOrDefault("Z", 0)` kya print karte hain?

:::answer
40 aur 0. `B` maujood hai, jabki `Z` missing hai—`get("Z")` `null` deta, jabki `getOrDefault` bina unboxing crash ke `0` return karta hai.
:::

## Interview Q&A

:::qa
Book sirf map kyun nahi, `ArrayList` kyun hai?
---
Receipt ko har order sorted `id` order mein print karna hai. `HashMap` ek `id` jaldi dhoondh leta hai par sorted print order guarantee nahi karta. `ArrayList` rakhne se `Collections.sort` `Order.compareTo` use karke `A`, `B`, `C` order mein laga deta hai, aur map fast lookup sambhalta hai.
:::

:::qa
`compareTo` kya use karta hai, rupaye kyun nahi?
---
Yeh `id` compare karta hai. Do alag orders ki keemat `40` ho sakti hai—agar `compareTo` `rupees` use karega, to dono ke liye `0` dega, jo `equals` se match nahi karega aur `TreeSet` mein ek order gayab ho jayega. Kyunki `id` `String` hai, `id.compareTo(other.id)` seedha kaam karta hai.
:::

:::qa
Total `Integer` ke bajay `int` kyun hai?
---
Jod `0` se shuru hota hai aur kabhi `null` nahi hota. `Integer` rakhne par agar woh kabhi `null` ho (jaise kisi `Integer` field ki default value) to unboxing mein `NullPointerException` aa sakta hai (uninitialized local variable to compile hi nahi hota). Map values `Integer` isliye hain kyunki generics sirf objects lete hain, aur missing key par `getOrDefault` unbox crash se bachata hai.
:::

:::qa
Is file mein generics kya hain?
---
`ArrayList<Order>`, `HashMap<String, Integer>`, aur `Comparable<Order>`. Har type argument compiler ko compile time par galti pakadne deta hai aur manual casts hatata hai.
:::

:::qa
Duplicate id total par kya asar daalti hai?
---
`ArrayList` duplicates allow karti hai, isliye `Collections.sort` dono ko bagal mein rakhta hai aur loop dono amounts jod deta hai. Agar duplicate IDs rokni hon, to `add` se pehle seen IDs ka `HashSet<String>` check karo.
:::

### Interview me ye bolo:

- "Raw collections ke bajay `List<Order>` aur `Map<String, Integer>` jaise typed generics rakhne se type mismatches compile time par hi pakde jaate hain (raw types ya unchecked casts se runtime par `ClassCastException` ab bhi aa sakta hai)."
- "Per-customer ya per-item totals jodne ke liye `getOrDefault` ya `merge` code ko chhota aur bug-free banata hai."
- "Original order history bachane ke liye sort hamesha copy list par chalana chahiye."
