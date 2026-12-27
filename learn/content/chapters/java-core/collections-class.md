---
title: Collections class
slug: collections-class
section: java-core
description: Collections utility class List instances ko sort, reverse, search, aur protect karne ke liye static methods deti hai.
tags: [collections, sort, binarysearch]
template: concept
---

## Why it matters

Har baar jab aapko koi list sort karni ho, sabse bada number nikaalna ho, ya fast search chalani ho, tab khud ka loop likhne mein time bhi kharab hota hai aur off-by-one bugs bhi aa jaate hain. Java ki `java.util.Collections` class aapko `sort`, `binarySearch`, `reverse`, `min`, `max`, aur `unmodifiableList` jaise tested static helpers deti hai jo seedha `List` aur `Collection` par kaam karte hain.

Aur utna hi zaroori yeh samajhna bhi hai ki yeh methods andar se kaise chalte hain—jaise unsorted list par `binarySearch` bina error diye chupchaap undefined result kyun de deta hai.

## Definition

**`java.util.Collections`** static helper methods ki ek utility class hai—yeh khud koi container nahi hai, aur aap kabhi `new Collections()` karke iska object nahi banate.

`sort(list)` aur `reverse(list)` nayi list nahi banate, balki jo `List` aap pass karte ho usi ko in-place badal dete hain. `binarySearch(list, key)` sorted `RandomAccess` list (jaise `ArrayList`) par O(log n) mein element dhoondhta hai (`LinkedList` jaisi non-`RandomAccess` list par O(n) lagta hai), **aur yeh sirf tab sahi kaam karta hai jab `list` ascending order mein sorted ho** (unsorted list par result undefined hota hai). Wahin `min`, `max`, aur `frequency` O(n) mein poori collection scan karte hain, isliye inhe sorted list ki zaroorat nahi hoti.

## How it works

### `binarySearch` ko sorted list hi kyun chahiye

`Collections.sort(list)` elements ko unke natural order (`Comparable`—jo `String` aur `Integer` mein pehle se hota hai; detail chapter 35 mein aayegi) ke hisaab se in-place sort karta hai. Ek baar list ascending sort ho gayi, to `Collections.binarySearch(list, key)` beech wale element par jaata hai, check karta hai ki aapki key chhoti hai ya badi, aur har step par aadhi list chhod deta hai. Yeh `O(log n)` speed sirf tab milti hai jab list `RandomAccess` marker interface implement karti ho (jaise `ArrayList`). `LinkedList` jaisi non-`RandomAccess` list par `binarySearch` sahi result to deta hai (agar sorted ho), par `O(n)` iterator walk par gir jaata hai—isliye `RandomAccess` speed ke liye hai, correctness ke liye nahi.

Ab dekho galti kahan hoti hai: agar aap pehle sort karna bhool jaao, ya `Collections.reverse(names)` chalane ke baad `binarySearch` call kar do, to yeh halving logic toot jaata hai kyunki woh maan kar chalta hai ki chhoti values left mein aur badi values right mein hain. Aisi haalat mein `binarySearch` exception nahi fekta—woh chupchaap undefined result de deta hai. Aur jab key list mein na mile, tab `binarySearch` ek negative number (`-(insertionPoint) - 1`) deta hai, isliye bina `idx >= 0` check kiye use kabhi `list.get(i)` mein mat daalna.

```java
Collections.sort(names);                    // ascending: [Aman, Meera, Rahul]
int idx = Collections.binarySearch(names, "Meera"); // 1
Collections.reverse(names);                 // ab descending hai; yahan binarySearch mat chalao
```

### Poori collection scan karne wale helpers aur read-only views

`binarySearch` ke ulta, `min(coll)` aur `max(coll)` ek-ek karke har element dekhte hain, isliye inhe order se koi matlab nahi—bas khali collection dene par `NoSuchElementException` aata hai. `frequency(coll, target)` poori collection ghoom kar ginta hai ki `equals()` se `target` kitni baar match hua.

Agar aap apni list kisi doosre code ko dena chahte ho par yeh nahi chahte ki woh usme kuch `add` ya `remove` kare, to `Collections.unmodifiableList(list)` use ek read-only view mein wrap kar deta hai. Us par `add`/`remove` karne se `UnsupportedOperationException` aayega. Bas ek baat yaad rakhna: yeh ek *view* hai, alag copy nahi—to agar aap original list mein kuch badloge, to is view mein bhi woh change dikhega.

### `Collections.sort` vs. `Arrays.sort`

| | Collections.sort | Arrays.sort |
| --- | --- | --- |
| Kya sort karta hai | `List<T>` ko in place | `T[]` ya primitive arrays ko in place |
| Syntax | `Collections.sort(names)` | `Arrays.sort(row)` |
| Kab use karo | Data pehle se `List` mein ho | Data array (`String[]`, `int[]`) mein ho |
| Common pitfall | `reverse` ke baad `binarySearch` | Sirf sort karne ke liye `List` ko array mein copy karna |

Jo container aapke paas pehle se hai, usi ki utility class chuno: `List` ke liye `Collections`, aur array ke liye `Arrays`. Sirf sort karne ke liye `List` ko array mein copy karna memory aur time dono ki barbaadi hai.

## Example

Pehle names ki list par sort, `binarySearch`, `reverse`, `frequency`, `min`, aur `max` chalakar dekho.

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

`binarySearch` tab chala jab `names` ascending sorted tha aur usne `1` diya, `reverse` karne se pehle. `reverse` ke baad bhi `min` aur `max` ne `"Aman"` aur `"Rahul"` sahi diya kyunki woh poori list scan karte hain.

Agla, integer marks par `max`, `min`, `frequency`, aur `reverse` dekho.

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

Ab `Collections.unmodifiableList` dekho—yeh copy **nahi** banata, balki ek **read-only view** deta hai, isliye original backing list ke changes view mein bhi dikhte hain.

```java ReadOnlyView.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class ReadOnlyView {
    public static void main(String[] args) {
        // unmodifiableList blocks add() on the view but reflects backing changes
        List<String> backing = new ArrayList<>();
        backing.add("Java");
        List<String> view = Collections.unmodifiableList(backing);
        try {
            view.add("SQL");
        } catch (UnsupportedOperationException e) {
            System.out.println("Blocked write on view");
        }
        backing.add("DSA");
        System.out.println(view);
    }
}
```

**Expected output**

```output
Blocked write on view
[Java, DSA]
```

### Khud try karo

Sorted list `[Aman, Meera, Rahul]` par aap `Collections.binarySearch(names, "Zara")` chalate hain. Kya return value ko `names.get(...)` mein pass kar sakte hain?

:::answer
Nahi. `"Zara"` list mein nahi hai, isliye `binarySearch` negative number (`-(insertionPoint) - 1`) return karta hai. Sirf non-negative return values ko hi valid index maanein.
:::

## Common mistakes

- Unsorted ya reversed list par `binarySearch` chalana, jo exception dene ke bajaye chupchaap undefined result lauta deta hai.
- `binarySearch` se aaye negative result ko seedha `list.get()` mein pass karna, jisse `IndexOutOfBoundsException` aata hai.
- Khali collection par bina `isEmpty()` check kiye `min` ya `max` call karna, jisse `NoSuchElementException` throw hota hai.
- `Collection` (jo `List`, `Set`, `Queue` ka root interface hai) aur `Collections` (jo static utility class hai) ko ek hi samajh lena.

## Summary

- `Collections` ek static utility class hai—container nahi—jo `List` aur `Collection` objects par helper methods deti hai.
- `sort` aur `reverse` pass ki gayi `List` ko seedha in-place mutate karte hain.
- `binarySearch` sorted `RandomAccess` list par O(log n) mein chalta hai (`LinkedList` jaisi non-`RandomAccess` list par O(n)), aur unsorted list par result undefined hota hai.
- `min`, `max`, aur `frequency` O(n) mein har element scan karte hain aur inhe pehle se sorted list nahi chahiye.
- `List` ke liye `Collections.sort` aur arrays ke liye `Arrays.sort` use karo; read-only view ke liye `unmodifiableList` lagao.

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
`binarySearch` har step par midpoint se compare karke search space aadha karta hai, yeh maante hue ki chhoti values left mein aur badi values right mein hain. Unsorted ya reversed list par yeh assumption fail ho jaati hai aur result undefined hota hai.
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

### Interview me ye bolo:

- "`Collection` root interface hai, jabki `Collections` (ant mein `s`) static helper methods wali utility class hai."
- "`Collections.binarySearch` sorted `RandomAccess` list par `O(log n)` deta hai; `LinkedList` jaisi non-`RandomAccess` list par bhi sahi chalta hai par `O(n)` ho jaata hai, aur unsorted list par result undefined hota hai."
- "`Collections.unmodifiableList` copy nahi banata balki original list ke upar read-only wrapper lagata hai."
