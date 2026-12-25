---
title: Collections class
slug: collections-class
section: java-core
description: Collections utility class List instances ko sort, reverse, search, aur protect karne ke liye static methods deti hai.
tags: [collections, sort, binarysearch]
template: concept
---

## Why it matters

Har service method mein custom sort ya search loop likhne se time waste hota hai aur off-by-one bugs aate hain. `Collections` aapko battle-tested static helpers (`sort`, `binarySearch`, `reverse`, `min`, `max`, `unmodifiableList`) deti hai jo seedha `List` aur `Collection` types par kaam karte hain.

Asli job mein yeh yahan dikhega: pagination se pehle query results sort karna, sorted lookup tables par `binarySearch` chalana, ya service APIs se read-only list views return karna.

## Definition

**`java.util.Collections`** static methods ki ek utility class hai—yeh khud koi container nahi hai, aur aap iska object nahi banate.
- `sort(list)` aur `reverse(list)` di hui `List` ko in-place mutate karte hain.
- `binarySearch(list, key)` O(log n) mein element dhoondhta hai, **sirf tab jab `list` ascending sorted ho**.
- `min`, `max`, aur `frequency` bina sorted order ke saare elements ko O(n) mein scan karte hain.

## How it works

### 1. `binarySearch` se Pehle Sort Karein

`Collections.sort(list)` elements ko unke natural order (`Comparable`—jaise `String` ya `Integer`) ke hisaab se in-place sort karta hai. Ascending sort hone ke baad, `binarySearch(list, key)` matching index return karta hai, ya na milne par negative insertion-point value deta hai.

Unsorted ya reversed list par kabhi `binarySearch` mat chalayein: yeh exception nahi deta, balki chupchaap galat result de deta hai. Negative `binarySearch` result ko kabhi `list.get(i)` mein pass na karein.

```text
Collections.sort(names);                    // ascending: [Aman, Meera, Rahul]
int idx = Collections.binarySearch(names, "Meera"); // 1
Collections.reverse(names);                 // ab descending hai; yahan binarySearch mat chalao
```

### 2. Full-Scan Helpers aur Read-Only Views

- `min(coll)` aur `max(coll)` har element ko scan karte hain, isliye unsorted collections par bhi chalte hain—par empty collection par `NoSuchElementException` dete hain.
- `frequency(coll, target)` `equals()` se match hone wale elements ginta hai.
- `unmodifiableList(list)` ek read-only view deta hai jo `add`/`remove` par `UnsupportedOperationException` throw karta hai, halanki backing list mein kiye gaye changes ismein dikhte rehte hain.

### 3. `Collections.sort` vs. `Arrays.sort`

| | Collections.sort | Arrays.sort |
| --- | --- | --- |
| Kya sort karta hai | `List<T>` ko in place | `T[]` ya primitive arrays ko in place |
| Syntax | `Collections.sort(names)` | `Arrays.sort(row)` |
| Kab use karo | Data pehle se `List` mein ho | Data array (`String[]`, `int[]`) mein ho |
| Common pitfall | `reverse` ke baad `binarySearch` | Sirf sort karne ke liye `List` ko array mein copy karna |

Kaun sa chunein? Apne container ke hisaab se utility class chunein: `List` ke liye `Collections`, arrays ke liye `Arrays`.

## Example

Pehle naam ki list par sort, `binarySearch`, `reverse`, `frequency`, `min`, aur `max` dekhein.

```java SortNames.java run
import java.util.ArrayList;
import java.util.Collections;

public class SortNames {
    public static void main(String[] args) {
        // binarySearch is valid only while the list stays sorted
        ArrayList<String> names = new ArrayList<String>();
        names.add("Rahul");
        names.add("Aman");
        names.add("Meera");
        Collections.sort(names);
        System.out.println(names);
        System.out.println(Collections.binarySearch(names, "Meera"));
        Collections.reverse(names);
        System.out.println(names);
        System.out.println(Collections.frequency(names, "Aman"));
        System.out.println(Collections.min(names));
        System.out.println(Collections.max(names));
    }
}
```

**Expected output**

```output
[Aman, Meera, Rahul]
1
[Rahul, Meera, Aman]
1
Aman
Rahul
```

- `binarySearch` tab chala jab `names` ascending sorted tha (`1`), `reverse` se pehle. `min` aur `max` ne phir bhi `"Aman"` aur `"Rahul"` diya kyunki woh poori list scan karte hain.

Agla, integer marks par `max`, `min`, `frequency`, aur `reverse` chalayein.

```java MarkStats.java run
import java.util.ArrayList;
import java.util.Collections;

public class MarkStats {
    public static void main(String[] args) {
        // min and max walk; they do not need a prior sort
        ArrayList<Integer> marks = new ArrayList<Integer>();
        marks.add(71);
        marks.add(90);
        marks.add(40);
        System.out.println(Collections.max(marks));
        System.out.println(Collections.min(marks));
        System.out.println(Collections.frequency(marks, 71));
        Collections.reverse(marks);
        System.out.println(marks);
    }
}
```

**Expected output**

```output
90
40
1
[40, 90, 71]
```

### Khud try karo

Sorted list `[Aman, Meera, Rahul]` par aap `Collections.binarySearch(names, "Zara")` chalate hain. Kya return value ko `names.get(...)` mein pass kar sakte hain?

:::answer
Nahi. `"Zara"` list mein nahi hai, isliye `binarySearch` negative number (`-(insertionPoint) - 1`) return karta hai. Sirf non-negative return values ko hi valid index maanein.
:::

## Common mistakes

- **Unsorted/reversed list par `binarySearch`:** Yeh error throw karne ke bajaye chupchaap galat index return karta hai.
- **Negative `binarySearch` result `get()` mein pass karna:** `IndexOutOfBoundsException` throw hota hai.
- **Empty collection par `min`/`max` call karna:** `NoSuchElementException` aata hai; pehle `isEmpty()` check karein.
- **`Collections` aur `Collection` mein confuse hona:** `Collection` root interface hai; `Collections` ek static utility class hai.

## Summary

- `Collections` ek static utility class hai (container nahi) jo `List` aur `Collection` objects par kaam karti hai.
- `sort` aur `reverse` di hui `List` ko in-place mutate karte hain.
- `binarySearch` O(log n) mein chalta hai par list ka ascending order mein sorted hona zaroori hai.
- `min`, `max`, aur `frequency` bina pehle sort kiye saare elements ko O(n) mein scan karte hain.
- `List` ke liye `Collections.sort` aur arrays ke liye `Arrays.sort` use karein; read-only views ke liye `unmodifiableList` lein.

Aage `Comparable & Comparator` dikhayega ki apne custom domain objects ke liye sorting rules kaise define karein.

## Practice

1. Ek list mein `Rahul`, `Aman`, `Meera` hain. `Collections.sort` ke baad kya print hoga, aur `"Meera"` ke liye `binarySearch` kya return karega?

:::answer
`[Aman, Meera, Rahul]`, aur `binarySearch` `1` return karega.
:::

2. Marks `71`, `90`, aur `40` hain. `max` aur `min` kya honge, aur `reverse` ke baad list kya banegi?

:::answer
`max` `90`, `min` `40`, aur `reverse` list ko `[40, 90, 71]` bana deta hai.
:::

## Interview Q&A

:::qa
binarySearch se pehle list ka sorted hona kyun zaroori hai?
---
`binarySearch` har step par midpoint se compare karke search space aadha karta hai, yeh maante hue ki chhoti values left mein aur badi values right mein hain. Unsorted ya reversed list par yeh assumption fail ho jaati hai aur galat result milta hai.
:::

:::qa
Kya min aur max ko sorted list chahiye?
---
Nahi. Dono O(n) time mein har element ko linearly scan karte hain, isliye unsorted collections par bhi chalte hain. Lekin empty collection par `NoSuchElementException` throw karte hain.
:::

:::qa
Collections.sort aur Arrays.sort mein kya farak hai?
---
`Collections.sort` ek `List` ko in-place sort karta hai, jabki `Arrays.sort` ek array (`int[]`, `String[]`, etc.) ko in-place sort karta hai. Sirf sort karne ke liye ek se doosre mein copy kiye bina apne data structure ke hisaab se sahi method use karein.
:::

:::qa
Collection aur Collections mein kya antar hai?
---
`Collection` ek root interface hai jise `List`, `Set`, aur `Queue` implement karte hain. `Collections` ek utility class hai jisme collections par kaam karne wale static helper methods (`sort`, `reverse`, `binarySearch`, `unmodifiableList`) hote hain.
:::