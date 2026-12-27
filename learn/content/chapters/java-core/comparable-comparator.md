---
title: Comparable aur Comparator
slug: comparable-comparator
section: java-core
description: Comparable class ka natural sort order define karta hai, jabki Comparator class ko badle bina alternate sort rules deta hai.
tags: [comparable, comparator, sort]
template: concept
---

## Why it matters

Jab aap `ArrayList<String>` ya `ArrayList<Integer>` ko `Collections.sort` mein daalte ho, Java use turant sort kar deta hai. Lekin yahi cheez apni custom `Card` ya `Order` class par try karo, to compiler wahi rok deta hai—kyunki Java ko kaise pata chalega ki aap cards ko `id` se sort karna chahte ho, `marks` se, ya kisi aur field se?

Java iska solution do interfaces se deta hai: `Comparable` class ko uska ek natural default order deta hai, aur `Comparator` aapko bina original class ko chhede jitne chahe utne alag sort rules lagane deta hai.

## Definition

- **`Comparable<T>`** class ke andar hi rehta hai aur `int compareTo(T other)` ke zariye uska ek natural order define karta hai.
- **`Comparator<T>`** class ke bahar—ek alag class ya lambda mein—rehta hai aur `int compare(T a, T b)` se alternate sorting rule deta hai.

Dono methods returned `int` ke sign se order batate hain: negative matlab pehla item doosre se pehle aayega, `0` matlab dono barabar hain, aur positive matlab pehla item doosre ke baad aayega.

## How it works

### `Comparable<T>` se natural order define karna

Jab `Card` `Comparable<Card>` implement karta hai, tab `Collections.sort(cards)` aur `TreeSet<Card>` jaise sorted structures `a.compareTo(b)` call karke cards ko apne aap order kar lete hain. Yahan `id.compareTo(other.id)` `String` ke apne `compareTo` ko call karta hai, jo `"L18"` ko `"L20"` se pehle rakhta hai.

Ek baat ka dhyan rakho: `compareTo` ko `equals` ke saath dono directions mein consistent rakho (`a.compareTo(b) == 0` <-> `a.equals(b)`). Aisa kyun? Kyunki `TreeSet` aur `TreeMap` duplicates pakadne ke liye `equals()` nahi, balki `compareTo == 0` check karte hain: agar `compareTo == 0` par `equals` `false` ho to `TreeSet` alag item drop kar dega, aur agar `equals` `true` ho par `compareTo != 0` ho to `TreeSet` duplicates rakh lega.

### `Comparator<T>` se alag sort rules lagana

Ab socho ek screen par cards `id` se sort chahiye, aur doosri par `marks` se. `compareTo` ke andar boolean flags ya if-else mat bharo. Iske bajaye `Card` ko bilkul mat chhedo aur ek alag `Comparator<Card>` likho—ya Java 8+ mein ek chhota sa method reference use karo.

```java
cards.sort(new ByMarks());                  // explicit Comparator
cards.sort(Comparator.comparingInt(Card::marks)); // concise Java 8+ style (lambdas ch40 aur method refs ch42 mein detail mein hain, abhi sirf naam yaad rakho)
cards.sort(Comparator.comparingInt(Card::marks).thenComparing(Card::id)); // tie-breaker
cards.sort(Comparator.comparingInt(Card::marks).reversed()); // descending order
```

`.thenComparing(...)` tie-breaker jodne ke kaam aata hai (pehle `marks`, barabar hone par `id`), aur `.reversed()` kisi bhi comparator ka order ulat deta hai. `compare` ke andar `int` fields ko compare karte waqt hamesha `Integer.compare(a, b)` use karo, `a - b` nahi. Bade positive `int` mein se bada negative `int` ghatane par 32-bit range overflow ho jaati hai aur sign palat kar sort order ulta ho jaata hai.

### `Comparable` vs. `Comparator`

| | Comparable | Comparator |
| --- | --- | --- |
| Kahan rehta hai | Class ke andar (`compareTo`) | External class ya lambda (`compare`) |
| Syntax | `implements Comparable<Card>` | `implements Comparator<Card>` |
| Kab use karo | Ek natural default order (e.g., `id`) | Multiple/screen-specific orders (`marks`, `date`) |
| Common pitfall | `compareTo` ka `equals` se match na hona | `a - b` se `int` overflow hona |

Ek single natural order—jaise `Card` ko `id` se sort karna—`Comparable` mein rakho, aur baaki har alag ya screen-specific sort order `Comparator` mein likho.

## Example

Pehle `Comparable<Card>` implement karo taaki `Collections.sort` cards ko `id` se order kare.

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

    @Override
    public int compareTo(Card other) {
        return id.compareTo(other.id);
    }

    @Override
    public boolean equals(Object other) {
        return other instanceof Card && id.equals(((Card) other).id);
    }

    @Override
    public int hashCode() {
        return id.hashCode();
    }
}
```

**Expected output**

```output
L18
L20
```

Dhyan do `Card` `id` par `equals` aur `hashCode` bhi override karta hai taaki `compareTo == 0` aur `equals == true` match karein—warna do `"L18"` cards par `compareTo == 0` aur `equals == false` hone se `TreeSet` unme se ek ko drop kar deta.

Agla, `Card` ko badle bina `marks` se sort karne ke liye ek alag `Comparator<Card>` (`ByMarks`) use karo.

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
    @Override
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

`Integer.compare(a.marks(), b.marks())` bina integer overflow ke risk ke `70` ko `90` se pehle rakhta hai, aur `Card` ko `Comparable` implement karne ki zaroorat bhi nahi padi.

### Khud try karo

`compareTo` `id` se compare karta hai, aur cards `L20` (marks `70`) aur `L18` (marks `90`) hain. `Collections.sort` ke baad index `0` par kaun si `id` hogi?

:::answer
`"L18"`. `String.compareTo` `"L18"` ko `"L20"` se pehle rakhta hai aur `marks` ko ignore karta hai.
:::

## Common mistakes

- `compare` mein `Integer.compare(a, b)` ke bajaye `a - b` likhna, jo bade `int` values par overflow hokar sort order ulat deta hai.
- `compareTo` ko `equals` se alag rakhna (jaise `compareTo` mein `marks` aur `equals` mein `id` check karna), jisse `TreeSet` alag cards ko bhi drop kar deta hai.
- `compareTo` ke andar flags laga kar sort order badalna, jabki uske liye alag `Comparator` banana chahiye.
- `Collections.sort` ya `List.sort` se nayi sorted list milne ki ummeed rakhna, jabki dono existing list ko hi in-place mutate karte hain.

## Summary

- `Comparable<T>` class ke andar `compareTo(T other)` ke zariye uska natural sort order define karta hai.
- `Comparator<T>` target class ko badle bina `compare(T a, T b)` se alag-alag sort rules deta hai.
- Dono negative (`< 0`), `0` (barabar), ya positive (`> 0`) return karke batate hain ki kaun sa element pehle aayega.
- `compareTo(b) == 0` aur `equals(b)` ko dono directions mein consistent rakho (`a.compareTo(b) == 0` <-> `a.equals(b)`) taaki `TreeSet` aur `TreeMap` sahi chalein.
- Integer overflow bugs se bachne ke liye `a - b` ke bajaye hamesha `Integer.compare(a, b)` use karo.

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
`TreeSet` aur `TreeMap` jaise sorted structures equality/uniqueness check karne ke liye `compareTo == 0` use karte hain. Agar `compareTo` do aise objects ke liye `0` return kare jahan `equals` `false` hai, to `TreeSet` unhe duplicate maankar ek ko drop kar dega; aur agar `equals` `true` ho par `compareTo != 0` ho, to `TreeSet` duplicates rakh lega—isliye `a.compareTo(b) == 0` <-> `a.equals(b)` rakhein.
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

### Interview me ye bolo:

- "Class ke natural order ke liye `Comparable` (`compareTo`) implement karte hain, aur alag-alag custom sort rules ke liye bahar se `Comparator` dete hain."
- "Comparator mein `a - b` likhne se integer overflow ho sakta hai, isliye hamesha `Integer.compare(a, b)` ya `Comparator.comparingInt` use karo."
- "Tie break karne ke liye `Comparator.comparingInt(...).thenComparing(...)` sabse readable tareeka hai."
