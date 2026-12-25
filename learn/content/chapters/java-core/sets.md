---
title: Sets
slug: sets
section: java-core
description: Set bina duplicates ke unique values store karta hai, jabki HashSet, LinkedHashSet, aur TreeSet ordering mein alag hote hain.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

Incoming webhook IDs ko deduplicate karte waqt ya active user tokens track karte waqt, `List` mein duplicates aa jaate hain jab tak aap har insert par scan na karein. `Set` duplicates ko O(1) ya O(log n) time mein apne aap rok deta hai.

Asli job mein yeh yahan dikhega: consumer mein message IDs deduplicate karna, unique visitor IPs track karna, ya active feature flags ka sorted set rakhna.

## Definition

**`Set<E>`** unique elements store karta hai—do values tab duplicate maani jaati hain jab `equals()` `true` return kare.
- `HashSet` values ko hash buckets mein rakhta hai (O(1) average, koi guaranteed order nahi).
- `LinkedHashSet` pehle insertion ka order preserve karta hai.
- `TreeSet` elements ko sorted rakhta hai (`Comparable` ya `Comparator`, O(log n)).

## How it works

### 1. Deduplication aur No Index Access

`add(x)` `true` return karta hai agar `x` insert hua ho, aur `false` agar equal element pehle se maujood ho—bina koi exception throw kiye. `Set` mein `get(index)` nahi hota; isse "kya maine yeh pehle dekha hai?" ke liye use karein, "row 3 par kya hai?" ke liye nahi.

### 2. `equals()` aur `hashCode()` Contract

`HashSet` bucket chunne ke liye `hashCode()` use karta hai, aur phir sirf usi bucket ke andar `equals()` call karta hai. Agar do objects `equals` hon par unke `hashCode()` alag hon, to woh alag buckets mein jaate hain aur `HashSet` dono ko alag entries maan leta hai:

```text
// Broken: hashCode() ke bina equals() -> size 2 ho jata hai
// Fixed:  equals() aur hashCode() dono `id` use karte hain -> size 1 rehta hai
```

- Agar `a.equals(b)` `true` hai, to `a.hashCode() == b.hashCode()` `true` hona **zaroori** hai.
- `Set` mein daalne ke baad `hashCode()` mein use hone wali field ko kabhi mutate na karein (`final` fields rakhein).

### 3. Sahi `Set` Kaise Chunein

| | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| Kya hai | Hash table | Hash table + linked list | Red-black tree |
| Order | Fixed nahi | First-insertion order | Sorted order |
| Null elements | 1 `null` allowed | 1 `null` allowed | `null` mana |
| Lookup / Add | O(1) average | O(1) average | O(log n) |
| Common pitfall | Print order pe bharosa | Bina zaroorat link overhead | Unsortable custom types daalna |

Kaun sa chunein? Fast membership checks ke liye default `HashSet`, arrival order ke liye `LinkedHashSet`, aur sorted elements ya range queries ke liye `TreeSet` use karein.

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

Aakhir mein, `Card` (`hashCode` ke bina `equals`) aur `Good` (dono `id` par overridden) ki tulna karein.

```java CardSet.java run
import java.util.HashSet;

public class CardSet {
    public static void main(String[] args) {
        // equals without hashCode does not collapse the set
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

**Expected output**

```output
2
1
```

- `Card` `Object` ka default `hashCode()` use karta hai, jisse dono `"L18"` alag buckets mein jaate hain (`size` `2`). `Good` `id` ko hash karta hai, isliye `size` `1` rehta hai.

### Khud try karo

Ek `LinkedHashSet` mein `"Aman"`, phir `"Meera"`, aur phir `"Aman"` add hota hai. Yeh kya print karega?

:::answer
`[Aman, Meera]`. `"Aman"` pehli jagah par rehta hai; duplicate `"Aman"` ignore ho jata hai aur end par nahi khisakta.
:::

## Common mistakes

- **`HashSet` se order ki ummeed karna:** `HashSet` ka iteration order fixed nahi hota; order chahiye to `LinkedHashSet` ya `TreeSet` lein.
- **`hashCode` ke bina `equals` override karna:** Duplicates alag buckets mein chale jaate hain aur `HashSet` dono ko rakh leta hai.
- **Insert ke baad hash fields mutate karna:** `hashCode()` mein use hone wali field badalne se element galat bucket mein phans jata hai.
- **`TreeSet` mein `null` ya unsortable objects daalna:** `TreeSet` `null` mana karta hai aur `Comparable` ya `Comparator` maangta hai.

## Summary

- `Set<E>` unique values store karta hai; duplicate `add` calls `false` return karte hain aur `size()` nahi badhta.
- `HashSet` bina kisi guaranteed iteration order ke O(1) average lookup deta hai.
- `LinkedHashSet` unique elements ka pehla insertion order preserve karta hai.
- `TreeSet` elements ko O(log n) time mein sorted rakhta hai aur `null` reject karta hai.
- Equal objects ka `hashCode()` barabar hona chahiye, aur hash-key fields immutable rehni chahiye.

Aage `Maps` isi hashing aur tree structure ka use karke unique keys ko updatable values ke saath pair karta hai.

## Practice

1. Ek `HashSet` mein `"L18"`, `"L18"`, aur `"L19"` add hota hai. `size()` aur `contains("L18")` kya honge?

:::answer
`size()` `2` aur `contains("L18")` `true` hoga. Doosra `"L18"` duplicate hone ke kaaran ignore ho jata hai.
:::

2. `"L18"` ID wale do `Good` cards vs do `Card` instances (`hashCode` ke bina) `HashSet` mein daale jaate hain. Dono ke sizes kya honge?

:::answer
`Good` ke liye `1` (dono `equals` aur `hashCode` match karte hain) aur `Card` ke liye `2` (default `hashCode` unhe alag buckets mein daalta hai).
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
`HashSet` bina order guarantee ke O(1) average lookup deta hai. `LinkedHashSet` pehle insertion ka order rakhne ke liye doubly-linked list jodta hai. `TreeSet` elements ko O(log n) time mein sorted rakhne ke liye red-black tree use karta hai aur `null` reject karta hai.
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