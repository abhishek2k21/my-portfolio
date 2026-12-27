---
title: "Sequenced collections"
slug: sequenced-collections
section: java-core
description: "Java 21 sequenced collections ko getFirst, getLast, aur zero-copy live view reversed() deta hai."
tags: ["sequenced", "list", "java-21"]
code: java
template: concept
---

## Why it matters

Saalon tak Java mein kisi `List` ka aakhri element lene ke liye `list.get(list.size() - 1)` likhna padta tha. Sirf sabse naya audit event ya log ka tail padhne ke liye itni index math likhna ajeeb lagta tha, aur upar se agar list khaali ho to `size() - 1` `-1` ban kar `IndexOutOfBoundsException` phenk deta tha. Aur alag-alag collections ke apne alag naam the: `Deque` mein `getFirst()`, `SortedSet` mein `first()`, aur `LinkedHashSet` mein to aakhri element nikaalne ka seedha tareeka hi nahi tha.

Java 21 ne ordered collections ko `SequencedCollection` / `SequencedSet` ke neeche laa kar `getFirst()`, `getLast()`, aur `reversed()` diya, aur ordered maps ke liye `SequencedMap` (`firstEntry()`, `lastEntry()`, `putFirst()`, `putLast()`, aur `reversed()`) diya.

## Definition

**`SequencedCollection`** (jo **Java 21** mein aaya) aisa collection hai jisme elements ka ek fixed encounter order hota hai aur dono ends par ek jaise operations milte hain.

`List`, `Deque`, aur `LinkedHashSet` sabhi `SequencedCollection` implement karte hain. `getFirst()` aur `getLast()` pehla aur aakhri element dete hain—ya list khaali hone par `NoSuchElementException` throw karte hain—aur `reversed()` bina koi nayi copy banaye original collection par ek **live reverse-ordered view** deta hai.

## How it works

### Index math ki jagah seedhe naam

Har baar `size() - 1` ginnane ke bajay ab aap seedha `getFirst()` ya `getLast()` call karte ho:

```java
List<String> events = List.of("CREATED", "PAID", "SHIPPED");
String first = events.getFirst(); // "CREATED"
String last = events.getLast();   // "SHIPPED"
```

Andar se har collection apna sabse tez rasta chunta hai. `ArrayList` par `getFirst()` aur `getLast()` O(1) array lookups hain. `LinkedList` (ek doubly-linked list) par `get(size() - 1)` pehle se hi O(1) hai kyunki `get(index)` `index < size / 2` check karke `index >= size / 2` hone par tail se shuru karta hai—phir bhi `getLast()` padhne mein saaf hai aur `size() - 1` ki math se bachata hai. Aur agar collection khaali hai, to `-1` index ki `IndexOutOfBoundsException` ke bajay saaf `NoSuchElementException` milti hai.

### `reversed()` live view hai, copy nahi

Jab aap `names.reversed()` call karte ho, to Java elements ko doosri list mein copy **nahi** karta. Woh `names` se juda ek lightweight view wrapper allocate karta hai jiska front aur back ulta hota hai:

```java
List<String> rev = names.reversed();
String tail = rev.getFirst(); // names.getLast() padhta hai
```

Iska fayda bhi hai aur ek catch bhi. `names.reversed()` par loop chalane se bina extra list banaye O(1) extra space mein peeche se iterate hota hai. Lekin kyunki `rev` ek **live view** hai, agar aapne `rev.add(...)` ya `rev.removeLast()` call kiya, to asli `names` list ulte end par badal jayegi!

| | `getFirst`, `getLast`, `reversed()` | `get(0)`, `get(size() - 1)`, manual copy |
| --- | --- | --- |
| Kya hai | Java 21+ ka uniform endpoint aur reverse-view API | Index arithmetic aur manual list copy |
| Empty behavior | `NoSuchElementException` throw karta hai | `get(-1)` `IndexOutOfBoundsException` deta hai |
| Memory | `reversed()` zero-copy live view hai | Copy karne se doosri list allocate hoti hai |
| `LinkedList` tail | `getLast()` seedha tail node access karta hai (`O(1)`) | `get(size() - 1)` bhi `O(1)` hai (tail se start karta hai) |
| Common pitfall | `reversed()` se likhne par original badalna | Off-by-one bugs ya `IndexOutOfBoundsException` |

Java 21+ par hamesha `getFirst()`, `getLast()`, aur `reversed()` use karein; `get(size() - 1)` sirf tabhi likhna padega jab project Java 11 ya 17 par chal raha ho.

## Example

Pehle ek `List` par pehla element, aakhri element, aur reversed view ka pehla element padho.

```java NameEnds.java run
import java.util.ArrayList;
import java.util.List;

public class NameEnds {
    public static void main(String[] args) {
        // Meera then Asha: first, last, and first of the reversed view
        List<String> names = new ArrayList<>();
        names.add("Meera");
        names.add("Asha");
        System.out.println(names.getFirst());
        System.out.println(names.getLast());
        System.out.println(names.reversed().getFirst());
    }
}
```

**Expected output**

```output
Meera
Asha
Asha
```

`getFirst()` `"Meera"`, `getLast()` `"Asha"`, aur `reversed().getFirst()` bhi `"Asha"` deta hai—bina `names` ka order badle.

Ab reversed view ka aakhri element padho.

```java ReversedLast.java run
import java.util.ArrayList;
import java.util.List;

public class ReversedLast {
    public static void main(String[] args) {
        // the last of the reversed view is the original first name
        List<String> names = new ArrayList<>();
        names.add("Meera");
        names.add("Asha");
        System.out.println(names.reversed().getLast());
    }
}
```

**Expected output**

```output
Meera
```

Reversed view (`["Asha", "Meera"]`) mein `getLast()` `"Meera"` par jaata hai—yani original pehla element—bina nayi list banaye.

### Khud try karo

Khaali `ArrayList` par `getFirst()` kaun si exception throw karta hai, aur `get(0)` kaun si?

:::answer
`getFirst()` `NoSuchElementException` throw karta hai (koi element nahi hai), jabki `get(0)` `IndexOutOfBoundsException` deta hai (galat index).
:::

## Common mistakes

- `reversed()` ko ek alag copy samajh lena; kyunki yeh live view hai, is par `add` ya `remove` karne se original list mutate ho jaati hai.
- Khaali list par `getFirst()` ya `getLast()` se `null` ki ummeed karna—dono `NoSuchElementException` throw karte hain.
- Yeh sochna ki `names.reversed()` original list ko ulta kar deta hai; `names` `["Meera", "Asha"]` hi rehti hai.
- Java 11 ya 17 project mein `getFirst()` ya `reversed()` dhoondhna, jabki `SequencedCollection` Java 21 mein aaya hai.

## Summary

- Java 21 ka `SequencedCollection` `List`, `Deque`, aur `LinkedHashSet` ko `getFirst()`, `getLast()`, aur `reversed()` methods deta hai.
- `["Meera", "Asha"]` par `getFirst()` `Meera`, `getLast()` `Asha`, aur `reversed().getFirst()` `Asha` deta hai.
- `reversed()` zero-copy live view hai; `reversed().getLast()` original pehla element (`Meera`) return karta hai.
- Khaali collection par `getFirst()` `IndexOutOfBoundsException` ke bajay `NoSuchElementException` throw karta hai.
- Har implementation apna fastest path use karti hai (jaise `LinkedList` par direct tail access, `ArrayList` par O(1) index access).

## Practice

1. `NameEnds` ki teen output lines kya hain, aur kya `reversed()` original list ko badalta hai?

:::answer
Yeh `Meera`, `Asha`, aur `Asha` print karta hai. `reversed()` sirf ek reverse-ordered view deta hai; original list `["Meera", "Asha"]` hi rehti hai.
:::

2. `ReversedLast` `Meera` kyun print karta hai, aur `names.reversed()` par `add` karne se kya hoga?

:::answer
Reversed view (`["Asha", "Meera"]`) ka aakhri element `Meera` hai. Kyunki `reversed()` `names` par bana live view hai, is par `add` karne se `names` ke opposite end par element jud jaata hai.
:::

## Interview Q&A

:::qa
getFirst() get(0) aur get(size() - 1) se kya behtar karta hai?
---
`getFirst()` aur `getLast()` bina index math ya off-by-one bug ke seedha intent dikhate hain. Khaali list par yeh `IndexOutOfBoundsException` ke bajay `NoSuchElementException` dete hain, aur `LinkedList` par `getLast()` seedha tail node access kar sakta hai.
:::

:::qa
reversed() copy hai ya live view?
---
`reversed()` original collection par bana ek live view hai, copy nahi. Ise iterate karne mein koi extra list memory nahi lagti, aur view ke zariye likhne par original collection bhi modify hoti hai.
:::

:::qa
SequencedCollection kis Java release mein aaya tha?
---
Java 21 mein. Isne `SequencedCollection` aur `SequencedSet` (`getFirst()`, `getLast()`, `addFirst()`, `addLast()`, `reversed()`) ke saath `SequencedMap` (`firstEntry()`, `lastEntry()`, `putFirst()`, `putLast()`, `reversed()`) introduce kiye.
:::

:::qa
Khaali list par getFirst() call karne se kya hota hai?
---
Yeh `null` return karne ke bajay `NoSuchElementException` throw karta hai, bilkul `Deque.getFirst()` ki tarah.
:::

### Interview me ye bolo:

- "Java 21 ne `SequencedCollection`/`SequencedSet` (`getFirst()`, `getLast()`, `addFirst()`, `addLast()`, `reversed()`) aur `SequencedMap` (`firstEntry()`, `lastEntry()`, `putFirst()`, `putLast()`, `reversed()`) introduce kiye."
- "`reversed()` elements copy kiye bina original collection ke upar ek lightweight live view allocate karta hai."
- "`HashSet` aur `HashMap` unordered hote hain isliye sequenced nahi hain; `LinkedHashSet`, `TreeSet`, aur `LinkedHashMap` sequenced hain."
