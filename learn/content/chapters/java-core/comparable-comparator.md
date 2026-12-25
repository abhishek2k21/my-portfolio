---
title: Comparable aur Comparator
slug: comparable-comparator
section: java-core
description: Comparable class ka natural sort order define karta hai, jabki Comparator class ko badle bina alternate sort rules deta hai.
tags: [comparable, comparator, sort]
template: concept
---

## Why it matters

`Collections.sort` `String` aur `Integer` par apne aap chalta hai, lekin custom `Card` ya `Order` class par fail ho jata hai jab tak aap comparison rule na batayein. `Comparable` type ko uska single **natural order** deta hai, jabki `Comparator` alag-alag APIs ya screens ko bina class badle alag fields se sort karne deta hai.

Asli job mein yeh yahan dikhega: `Order` entities ko default `id` se sort karna (`Comparable`), jabki specific endpoints par `amount` ya `createdAt` se sort karna (`Comparator`).

## Definition

- **`Comparable<T>`** class ke andar `int compareTo(T other)` ke zariye uska natural order define karta hai.
- **`Comparator<T>`** ek alag class ya lambda mein `int compare(T a, T b)` ke zariye external order deta hai, bina target class ko chhede.
- Dono **negative** (`a < b`), **`0`** (`a == b`), ya **positive** (`a > b`) return karte hain.

## How it works

### 1. `Comparable<T>` Implement Karna

`Comparable<Card>` implement karne se `Collections.sort(cards)` aur `TreeSet<Card>` cards ko apne aap sort kar paate hain. `compareTo` ko `equals` ke saath consistent rakhein: agar `a.equals(b)` `true` hai, to `a.compareTo(b)` ko `0` return karna chahiye.

Warna `TreeSet` (jo duplicates pakadne ke liye `compareTo == 0` use karta hai) aur `HashSet` (jo `equals` aur `hashCode` use karta hai) aapas mein alag behavior dikhayenge.

### 2. `Comparator<T>` se External Rules

Jab kisi doosre endpoint ko alag order chahiye ho—jaise `id` ke bajaye `marks` se sort karna—to `compareTo` mein boolean flags daalne ke bajaye ek `Comparator<Card>` banayein:

```text
cards.sort(new ByMarks());                  // explicit Comparator
cards.sort(Comparator.comparingInt(Card::marks)); // concise Java 8+ style
```

Integers ko hamesha `Integer.compare(a, b)` se compare karein, `a - b` se nahi—bade positive aur negative `int` values ko minus karne par overflow ho kar sign palat jata hai.

### 3. Dono Mein Se Kaise Chunein

| | Comparable | Comparator |
| --- | --- | --- |
| Kahan rehta hai | Class ke andar (`compareTo`) | External class ya lambda (`compare`) |
| Syntax | `implements Comparable<Card>` | `implements Comparator<Card>` |
| Kab use karo | Ek natural default order (e.g., `id`) | Multiple/screen-specific orders (`marks`, `date`) |
| Common pitfall | `compareTo` ka `equals` se match na hona | `a - b` se `int` overflow hona |

Kaun sa chunein? Single natural filing order `Comparable` mein rakhein, aur baaki har sort order `Comparator` mein.

## Example

Pehle `Comparable<Card>` implement karein taaki `Collections.sort` cards ko `id` se order kare.

```java SortById.java run
import java.util.ArrayList;
import java.util.Collections;

public class SortById {
    public static void main(String[] args) {
        // natural order is the id
        ArrayList<Card> cards = new ArrayList<Card>();
        cards.add(new Card("L20", 70));
        cards.add(new Card("L18", 90));
        Collections.sort(cards);
        System.out.println(cards.get(0).id());
        System.out.println(cards.get(1).id());
    }
}

class Card implements Comparable<Card> {
    private final String id;
    private final int marks;

    Card(String id, int marks) {
        this.id = id;
        this.marks = marks;
    }

    String id() {
        return id;
    }

    int marks() {
        return marks;
    }

    public int compareTo(Card other) {
        return id.compareTo(other.id);
    }
}
```

**Expected output**

```output
L18
L20
```

Agla, `Card` ko badle bina `marks` se sort karne ke liye ek alag `Comparator<Card>` (`ByMarks`) use karein.

```java SortByMarks.java run
import java.util.ArrayList;
import java.util.Comparator;

public class SortByMarks {
    public static void main(String[] args) {
        // Comparator does not change Card
        ArrayList<Card> cards = new ArrayList<Card>();
        cards.add(new Card("L20", 70));
        cards.add(new Card("L18", 90));
        cards.sort(new ByMarks());
        System.out.println(cards.get(0).marks());
        System.out.println(cards.get(1).marks());
    }
}

class Card {
    private final String id;
    private final int marks;

    Card(String id, int marks) {
        this.id = id;
        this.marks = marks;
    }

    int marks() {
        return marks;
    }
}

class ByMarks implements Comparator<Card> {
    public int compare(Card a, Card b) {
        return Integer.compare(a.marks(), b.marks());
    }
}
```

**Expected output**

```output
70
90
```

- `Integer.compare(a.marks(), b.marks())` bina integer overflow ke risk ke `70` ko `90` se pehle rakhta hai.

### Khud try karo

`compareTo` `id` se compare karta hai, aur cards `L20` (marks `70`) aur `L18` (marks `90`) hain. `Collections.sort` ke baad index `0` par kaun si `id` hogi?

:::answer
`"L18"`. `String.compareTo` `"L18"` ko `"L20"` se pehle rakhta hai aur `marks` ko ignore karta hai.
:::

## Common mistakes

- **`compare` mein `a - b` minus karna:** Bade `int` values par overflow hokar sort order ulat jata hai. `Integer.compare(a, b)` use karein.
- **`compareTo` aur `equals` ka mismatch:** Agar `compareTo` equal `marks` par `0` de jabki `equals` `id` check kare, to `TreeSet` alag cards ko bhi drop kar dega.
- **`compareTo` ke andar rules toggle karna:** `compareTo` ko ek fixed natural order rakhein; alternate rules ke liye `Comparator` use karein.
- **`sort` se nayi list ki ummeed karna:** `Collections.sort` aur `List.sort` list ko in-place mutate karte hain.

## Summary

- `Comparable<T>` `compareTo(T other)` ke zariye type ka natural order define karta hai.
- `Comparator<T>` target class ko badle bina `compare(T a, T b)` se alternate sort orders deta hai.
- Relative order batane ke liye negative (`< 0`), `0` (equal), ya positive (`> 0`) return karein.
- `compareTo(b) == 0` ko `equals(b) == true` ke saath consistent rakhein taaki sorted collections sahi chalein.
- Integer overflow se bachne ke liye `a - b` ke bajaye `Integer.compare(a, b)` use karein.

Aage `Lambdas` aapko bina boilerplate classes likhe single-method `Comparator`s aur callbacks likhne dega.

## Practice

1. Cards `L20` (`70`) aur `L18` (`90`) `id` par `compareTo` implement karte hain. `Collections.sort` ke baad index `0` par kaun sa card hoga?

:::answer
`L18`, kyunki `"L18".compareTo("L20")` negative hai aur `Collections.sort` list ko in-place sort karta hai.
:::

2. Wahi do cards `ByMarks` se sort kiye jaate hain. Index `0` par kaun sa mark hoga, aur kya `Card` class badli?

:::answer
`70` (`L20`), aur `Card` bilkul nahi badli kyunki `ByMarks` ek external `Comparator` hai.
:::

## Interview Q&A

:::qa
Comparable aur Comparator mein kya farak hai?
---
`Comparable` class khud implement karti hai (`compareTo`) taaki uska ek natural order tay ho. `Comparator` ek external object hai (`compare`) jo original class ko badle bina multiple sort orders define karne deta hai.
:::

:::qa
compareTo ka equals se match hona kyun zaroori hai?
---
`TreeSet` aur `TreeMap` jaise sorted structures equality/uniqueness check karne ke liye `compareTo == 0` use karte hain. Agar `compareTo` do aise objects ke liye `0` return kare jahan `equals` `false` hai, to `TreeSet` unhe duplicate maankar ek ko drop kar dega.
:::

:::qa
a - b ke bajaye Integer.compare(a, b) kyun use karna chahiye?
---
Bade positive `int` mein se bada negative `int` ghatane par 32-bit `int` range overflow ho jaati hai aur sign palat jata hai, jisse chupchaap sort order bigad jata hai. `Integer.compare` overflow se bachata hai.
:::

:::qa
Kya Collections.sort ya List.sort nayi list return karte hain?
---
Nahi. Dono existing list ko in-place mutate karte hain. Agar aapko original order bachana hai to pehle list ki copy banayein.
:::