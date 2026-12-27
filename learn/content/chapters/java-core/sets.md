---
title: Sets
slug: sets
section: java-core
description: Set bina duplicates ke unique values store karta hai, jabki HashSet, LinkedHashSet, aur TreeSet ordering mein alag hote hain.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

Maan lo aap incoming webhook IDs ya active user tokens collect kar rahe ho, aur aapne unhe `ArrayList` mein daal diya. Ab har naya ID aane par yeh check karne ke liye ki yeh pehle aaya hai ya nahi, poori list scan karni padegi—har insert par O(n), jo bade data par bahut slow ho jaata hai. `Set` duplicates ko O(1) ya O(log n) mein apne aap rok deta hai.

Lekin yahan ek bug lagbhag har Java learner ko hairan karta hai: aap apni class par `equals()` override karte ho, do equal objects `HashSet` mein daalte ho, aur phir bhi `size()` `1` ke bajay `2` aata hai! Ek baar aap dekh lo ki `HashSet` `equals()` call karne se pehle `hashCode()` se bucket par kaise jump karta hai, to yeh poori kahani clear ho jayegi.

## Definition

**`Set<E>`** ek collection hai jo unique elements store karta hai aur ismein index access (`get(index)`) nahi hota. `HashSet` aur `LinkedHashSet` do objects ko tab duplicate maante hain jab `equals()` `true` ho (matching `hashCode()` ke saath), jabki `TreeSet` `compareTo` / `Comparator.compare(...) == 0` se duplicates tay karta hai. `HashSet` bina kisi order guarantee ke O(1) average lookup ke liye hash buckets use karta hai, `LinkedHashSet` pehle insertion ka order rakhne ke liye upar se doubly-linked list jodta hai, aur `TreeSet` red-black tree mein elements ko O(log n) mein sorted rakhta hai.

## How it works

### Bina index access ke deduplication

Jab aap `set.add(x)` call karte ho, to agar `x` sach mein naya hai to woh `true` return karta hai, aur agar equal element pehle se hai to `false`—bina kisi exception ke. Kyunki `Set` mein row numbers nahi hote (`get(0)` exist nahi karta), isse "kya maine yeh pehle dekha hai?" puchhne ke liye use karo, "position 3 par kya hai?" ke liye nahi.

### `HashSet` ke andar `hashCode()` aur `equals()` ko trace karna

`HashSet` ko numbered buckets ka ek array samjho. Jab aap `add(obj)` ya `contains(obj)` call karte ho:
1. Pehle `HashSet` `obj.hashCode()` call karke nikalta hai ki kis bucket number par jump karna hai.
2. Phir woh sirf usi bucket ke andar pade entries ke saath `equals()` check karta hai.

Ab dekho kya hota hai agar aap `Card` par `equals()` override karo par `hashCode()` bhool jao:

```java
// Broken: hashCode() ke bina equals() -> dono "L18" objects ko aam taur par alag Object hashCodes milte hain -> alag buckets -> aam taur par size 2 (unless identity hashes collide)
// Fixed:  equals() aur hashCode() dono `id` use karte hain -> same bucket, phir equals() match -> size 1
```

Isi liye Java ka contract kehta hai: agar `a.equals(b)` `true` hai, to `a.hashCode() == b.hashCode()` `true` hona **zaroori** hai. Aur `Set` mein daalne ke baad `hashCode()` mein use hone wali field ko kabhi mutate mat karna—field badalte hi uska hash code badal jayega, aur `contains()` naye bucket mein dhoondhega jabki object purane bucket mein pada rahega. Hash-key fields ko `final` rakho.

### `HashSet` vs `LinkedHashSet` vs `TreeSet`

| | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| Kya hai | Hash table | Hash table + linked list | Red-black tree |
| Order | Fixed nahi | First-insertion order | Sorted order |
| Null elements | 1 `null` allowed | 1 `null` allowed | Natural order par mana (`null`-allowing `Comparator` 1 `null` leta hai) |
| Lookup / Add | O(1) average | O(1) average | O(log n) |
| Common pitfall | Print order pe bharosa | Bina zaroorat link overhead | Unsortable custom types daalna |

Tez membership checks ke liye default `HashSet` rakho, jab aane ka order bachana ho tab `LinkedHashSet` lo, aur jab elements sorted chahiye ya range queries karni hon tab `TreeSet` use karo (dhyan rahe `TreeSet` ko `Comparable` ya `Comparator`—chapter 35 mein detail aayegi—chahiye; natural ordering par woh `null` reject karta hai, par `Comparator.nullsFirst(...)` jaisa `null`-allowing `Comparator` ek `null` accept karta hai).

## Example

Pehle dekhein `HashSet` duplicate IDs ko kaise ignore karta hai.

```java IdSet.java run
import java.util.HashSet;

public class IdSet {
    public static void main(String[] args) {
        // the second L18 does not grow the set
        HashSet<String> ids = new HashSet<String>();
        ids.add("L18");
        ids.add("L18");
        ids.add("L19");
        System.out.println(ids.size());
        System.out.println(ids.contains("L18"));
    }
}
```

**Expected output**

```output
2
true
```

Agla, `LinkedHashSet` duplicates ko move kiye bina pehle aane ka order yaad rakhta hai.

```java Arrival.java run
import java.util.LinkedHashSet;

public class Arrival {
    public static void main(String[] args) {
        // first insertion wins; the duplicate does not move
        LinkedHashSet<String> line = new LinkedHashSet<String>();
        line.add("Meera");
        line.add("Rahul");
        line.add("Meera");
        System.out.println(line);
    }
}
```

**Expected output**

```output
[Meera, Rahul]
```

Iske ulta, `TreeSet` elements ko apne aap sort karta hai.

```java SortedNames.java run
import java.util.TreeSet;

public class SortedNames {
    public static void main(String[] args) {
        // strings sort by their letters
        TreeSet<String> names = new TreeSet<String>();
        names.add("Rahul");
        names.add("Aman");
        names.add("Meera");
        System.out.println(names);
    }
}
```

**Expected output**

```output
[Aman, Meera, Rahul]
```

Ek important interview trap yaad rakho: **`TreeSet` duplicates `equals()` se nahi, balki `compareTo` / `Comparator.compare(...) == 0` se tay karta hai**. `BigDecimal` mein `1.0` aur `1.00` ka `equals()` `false` hota hai (scale alag hai), lekin `compareTo()` `0` aata hai—isliye `HashSet` dono rakhta hai jabki `TreeSet` ek ko duplicate maan kar chhod deta hai:

```java BigDecimalTreeSet.java run
import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;
import java.util.TreeSet;

public class BigDecimalTreeSet {
    public static void main(String[] args) {
        // BigDecimal: equals checks scale, compareTo checks numeric value
        BigDecimal a = new BigDecimal("1.0");
        BigDecimal b = new BigDecimal("1.00");
        System.out.println("equals=" + a.equals(b) + " compareTo=" + a.compareTo(b));
        Set<BigDecimal> hash = new HashSet<>(Set.of(a, b));
        Set<BigDecimal> tree = new TreeSet<>(Set.of(a, b));
        System.out.println("hash=" + hash.size() + " tree=" + tree.size());
    }
}
```

**Expected output**

```output
equals=false compareTo=0
hash=2 tree=1
```

Aakhir mein, `Card` (`hashCode` ke bina `equals`) aur `Good` (dono `id` par overridden) ki tulna karein.

```java CardSet.java run
import java.util.HashSet;

public class CardSet {
    public static void main(String[] args) {
        // equals without hashCode usually yields size 2 (unless identity hashes collide -> 1)
        HashSet<Card> broken = new HashSet<Card>();
        broken.add(new Card("L18"));
        broken.add(new Card("L18"));
        System.out.println(broken.size());
        HashSet<Good> fixed = new HashSet<Good>();
        fixed.add(new Good("L18"));
        fixed.add(new Good("L18"));
        System.out.println(fixed.size());
    }
}

class Card {
    private final String id;

    Card(String id) {
        this.id = id;
    }

    public boolean equals(Object other) {
        return other instanceof Card && id.equals(((Card) other).id);
    }
}

class Good {
    private final String id;

    Good(String id) {
        this.id = id;
    }

    public boolean equals(Object other) {
        return other instanceof Good && id.equals(((Good) other).id);
    }

    public int hashCode() {
        return id.hashCode();
    }
}
```

**Expected output** (typical run; identity hash collision par `Card` `1` bhi de sakta hai)

```output
2
1
```

- `Card` `Object` ka identity-based default `hashCode()` use karta hai, jisse dono `"L18"` aam taur par alag buckets mein jaate hain (`size` `2`), halanki identity hash codes kabhi-kabhi collide bhi kar sakte hain. `Good` `id` ko hash karta hai, isliye `size` hamesha `1` rehta hai.

### Khud try karo

Ek `LinkedHashSet` mein `"Aman"`, phir `"Meera"`, aur phir `"Aman"` add hota hai. Yeh kya print karega?

:::answer
`[Aman, Meera]`. `"Aman"` pehli jagah par rehta hai; duplicate `"Aman"` ignore ho jata hai aur end par nahi khisakta.
:::

## Common mistakes

- `HashSet` se insertion order mein print ya iterate hone ki ummeed karna; order chahiye ho to `LinkedHashSet` ya `TreeSet` use karein.
- Custom class par `equals()` override karna par `hashCode()` bhool jaana, jisse equal objects alag buckets mein chale jaate hain aur `HashSet` mein duplicate ban jaate hain.
- `HashSet` mein daalne ke baad `hashCode()` mein use hone wali field ko mutate karna, jisse object galat bucket mein phans jaata hai aur `contains()` / `remove()` use nahi dhoondh paate.
- Natural ordering wale `TreeSet` mein `null` ya bina `Comparable` / `Comparator` (chapter 35) wale objects daalna, jo `NullPointerException` ya `ClassCastException` throw karta hai (ek `null` sirf tab allowed hai jab `null`-allowing `Comparator` pass ho).
- `TreeSet` ko `equals()` ke hisaab se deduplicate karne wala samajhna; woh `compareTo` / `Comparator.compare(...) == 0` use karta hai (jaise `BigDecimal("1.0")` aur `"1.00"`).

## Summary

- `Set<E>` unique values store karta hai; duplicate `add` calls `false` return karte hain aur `size()` nahi badhta.
- `HashSet` bina kisi guaranteed iteration order ke O(1) average lookup deta hai, aur `LinkedHashSet` pehla insertion order preserve karta hai; dono `hashCode()` + `equals()` se deduplicate karte hain.
- `TreeSet` elements ko O(log n) time mein sorted rakhta hai aur `compare == 0` se duplicates pakadta hai.
- Natural ordering par `TreeSet` `null` reject karta hai, par `null`-allowing `Comparator` ek `null` accept karta hai.
- Equal objects ka `hashCode()` barabar hona chahiye, aur hash-key fields immutable rehni chahiye.

## Practice

1. Ek `HashSet` mein `"L18"`, `"L18"`, aur `"L19"` add hota hai. `size()` aur `contains("L18")` kya honge?

:::answer
`size()` `2` aur `contains("L18")` `true` hoga. Doosra `"L18"` duplicate hone ke kaaran ignore ho jata hai.
:::

2. `"L18"` ID wale do `Good` cards vs do `Card` instances (`hashCode` ke bina) `HashSet` mein daale jaate hain. Dono ke sizes kya honge?

:::answer
`1` `Good` ke liye (dono `equals` aur `hashCode` match karte hain) aur `Card` ke liye aam taur par `2` (`Object` ka identity-based `hashCode()` unhe aam taur par alag buckets mein daalta hai, halanki identity hashes collide ho sakte hain).
:::

## Interview Q&A

:::qa
hashCode ko equals se match karna kyun zaroori hai?
---
`HashSet` bucket dhundhne ke liye `hashCode()` aur sirf us bucket ke andar `equals()` use karta hai. Agar do equal objects ke hash codes alag hon, to woh alag buckets mein jaate hain aur `HashSet` unhe alag entries maanta hai.
:::

:::qa
HashSet, LinkedHashSet, aur TreeSet mein kya farak hai?
---
`HashSet` bina order guarantee ke O(1) average lookup deta hai aur `hashCode()` + `equals()` se deduplicate karta hai. `LinkedHashSet` pehle insertion ka order rakhne ke liye doubly-linked list jodta hai. `TreeSet` elements ko O(log n) time mein sorted rakhne ke liye red-black tree use karta hai, `compareTo` / `compare == 0` se duplicates tay karta hai, aur natural ordering par `null` reject karta hai (`null`-allowing `Comparator` ek `null` accept karta hai).
:::

:::qa
Jab value pehle se set mein ho to add kya return karta hai?
---
Woh `false` return karta hai aur bina exception throw kiye set ko wahi rakhta hai. Pehli baar aane wali entries detect karne ke liye aap seedha is boolean ko check kar sakte hain.
:::

:::qa
Kya HashSet mein daalne ke baad object ki ID mutate kar sakte hain?
---
Nahi. `hashCode()` mein use hone wali field badalne se object ka expected bucket badal jata hai, jisse `contains()` aur `remove()` naye bucket mein check karte hain aur object nahi milta. Hash fields ko `final` rakhein.
:::

### Interview me ye bolo:

- "`HashSet` duplicates rokne ke liye pehle `hashCode()` se bucket nikalta hai aur phir `equals()` se match confirm karta hai (`O(1)` average)."
- "`LinkedHashSet` insertion order yaad rakhta hai, jabki `TreeSet` `O(log n)` mein sort karta hai aur duplicates `compare == 0` se pakadta hai."
- "`HashSet` mein daalne ke baad key field mutate nahi karni chahiye warna object galat bucket mein kho jaata hai."
