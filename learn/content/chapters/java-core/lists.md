---
title: Lists
slug: lists
section: java-core
description: ArrayList O(1) index reads ke liye dynamically grow hoti hai, jabki LinkedList end operations ke liye nodes ki chain rakhti hai.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

Fixed-size arrays tab turant atak jaate hain jab aapko pehle se pata na ho ki database query ya user form se kitne items aayenge. `ArrayList` `add` karne par apne aap grow hoti hai aur `get(index)` ko ab bhi O(1) direct jump par rakhti hai.

Lekin arrays se `List` par aate waqt do cheezein lagbhag sabko surprise karti hain: for-each loop ke andar `list.remove(...)` chalane par aam taur par `ConcurrentModificationException` aata hai (aur kabhi-kabhi bina error ke elements skip ho jaate hain), aur `Arrays.asList(...)` dikhne mein normal list lagti hai par `add` karte hi `UnsupportedOperationException` phenk deti hai. Ek baar aap `ArrayList` aur `LinkedList` ka memory layout aur `Iterator` ka tracking samajh lo, to dono bilkul clear ho jayenge.

## Definition

**`List<E>`** ek ordered collection hai jo insertion order yaad rakhti hai, duplicate elements allow karti hai, aur 0-based index access deti hai. `ArrayList` elements ko resizable backing array mein rakhti hai jahan `get(index)` O(1) hai, jabki `LinkedList` elements ko doubly-linked nodes ki chain mein rakhti hai jahan end operations (`addFirst`, `addLast`) O(1) par index reads O(n) hote hain; `size()` hamesha stored elements ki ginti batata hai, internal array capacity nahi.

## How it works

### Type safety aur `ArrayList` andar se kaise grow hoti hai

Angle brackets mein hamesha element type likho (`ArrayList<String>` ya `ArrayList<Integer>`) taaki compiler galat type compile time par hi pakad le—raw `ArrayList` kabhi mat likhna.

Andar se (yeh OpenJDK ka implementation hai, `List` specification ki guarantee nahi) `new ArrayList<>()` ek shared empty backing array se shuru hoti hai aur **pehle `add`** par default capacity `10` allocate karti hai. Jab aap `add(x)` karte ho, elements agle khaali slot mein O(1) mein jaate hain. Array bharne par `ArrayList` sirf 1 slot nahi badhati (warna har `add` par poora array copy karna padta); woh `old + (old >> 1)` (~`1.5x`) size ka naya array banakar elements ek baar copy karti hai, jisse `add` O(1) amortized rehta hai. Exact numbers (`10`, ~`1.5x`) JDK vendor ya version ke hisaab se badal sakte hain; documented promise sirf amortized O(1) `add` ka hai. `remove(i)` slot `i` hatakar uske right wale saare elements ko ek step left shift karta hai. (Agar `removeIf` mein lambda dikhe—ye ch40 me detail me hai, abhi sirf naam yaad rakho.)

### Memory mein `ArrayList` vs. `LinkedList`

`LinkedList` array resize karne ke bajay har element ke liye ek node object banati hai jisme `prev` aur `next` pointers hote hain. Isse `addFirst` aur `addLast` O(1) ho jaate hain, par `get(i)` ko nazdeek wale end se node-by-node chalna padta hai (O(n)):

| | ArrayList | LinkedList |
| --- | --- | --- |
| Kya hai | Resizable array | Doubly-linked node chain |
| Syntax | `new ArrayList<String>()` | `new LinkedList<String>()` |
| Random read `get(i)` | O(1) seedha jump | O(n) node walk |
| End `add` / `remove` | O(1) amortized | O(1) |
| Common pitfall | Loop mein `add(0, x)` (O(n) shifts) | Index-heavy reads ke liye use karna |

Jab tak aapke paas sirf dono ends par kaam karne wala queue/deque use case na ho, `ArrayList` hi best default hai—kam memory leti hai aur CPU cache ke saath tez chalti hai.

### `remove(int)` vs. `remove(Object)` aur `List.of`

`List` mein `remove` ke do overloads hain: `remove(int index)` aur `remove(Object o)`. `List<Integer>` par `nums.remove(1)` `int` wala version chunta hai aur **index 1** hatata hai; **value 1** hatani ho to object pass karo: `nums.remove(Integer.valueOf(1))`. Saath hi `List.of(...)` **unmodifiable** list deta hai: `add`, `remove`, aur `set` `UnsupportedOperationException` dete hain, aur `null` element par `NullPointerException` aata hai. Badalna ho to `new ArrayList<>(List.of(...))` se copy banao.

### `Iterator` se safe removal aur `Arrays.asList` ka trap

For-each loop (`for (String s : names)`) peeche ek `Iterator` banata hai jo list ke modification count par nazar rakhta hai. Agar aap loop ke andar seedhe `names.remove(...)` call karoge, to iterator ke peeche list badal jaati hai aur agle step par aam taur par `ConcurrentModificationException` aata hai (dhyaan rahe: fail-fast check **best-effort** hota hai, deterministic guarantee nahi—second-last element hatane par loop kabhi bina exception khatm bhi ho sakta hai). Iske bajay explicit `Iterator` lekar `it.remove()` call karo (neeche `SilentSkip` program crash aur silent skip dono dikhata hai):

```java
Iterator<String> it = names.iterator();
while (it.hasNext()) {
    if (it.next().equals("skip")) {
        it.remove(); // safe: iterator cursor ko sync mein rakhta hai
    }
}
```

`Arrays.asList(array)` se bhi savdhan rehna: yeh array ko growable `ArrayList` mein copy **nahi** karta. Yeh usi purane array par ek fixed-size `List` view bana deta hai—`set` seedha array ko badalta hai, jabki `add` ya `remove` `UnsupportedOperationException` throw karta hai. Growable list chahiye to `new ArrayList<>(Arrays.asList(array))` mein wrap karo.

## Example

Pehle dekhein `ArrayList` `add`, `set`, `contains`, `indexOf`, aur `remove` kaise handle karti hai.

```java RollCall.java run
import java.util.ArrayList;

public class RollCall {
    public static void main(String[] args) {
        // set replaces; remove shifts the tail
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("Rahul");
        names.add("Aman");
        names.set(1, "Ravi");
        System.out.println(names.size());
        System.out.println(names.get(0));
        System.out.println(names.contains("Aman"));
        System.out.println(names.indexOf("Aman"));
        names.remove(2);
        System.out.println(names);
    }
}
```

**Expected output**

```output
3
Meera
true
2
[Meera, Ravi]
```

- `set(1, "Ravi")` ne `"Rahul"` ko usi jagah replace kiya aur `size()` nahi badla. `remove(2)` ne `"Aman"` ko hataya, jisse `[Meera, Ravi]` bacha.

Ab `LinkedList` ke end operations (`addFirst`, `addLast`) dekhein.

```java LineUp.java run
import java.util.LinkedList;

public class LineUp {
    public static void main(String[] args) {
        // the ends are the cheap operations
        LinkedList<String> line = new LinkedList<String>();
        line.add("idli");
        line.addFirst("chai");
        line.addLast("vada");
        System.out.println(line.get(0));
        System.out.println(line.get(2));
        System.out.println(line);
    }
}
```

**Expected output**

```output
chai
vada
[chai, idli, vada]
```

Ab dekhein iteration ke dauran `Iterator.remove()` se safe deletion kaise karte hain.

```java DropSkip.java run
import java.util.ArrayList;
import java.util.Iterator;

public class DropSkip {
    public static void main(String[] args) {
        // iterator.remove is the delete the walk understands
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("skip");
        names.add("Aman");
        Iterator<String> it = names.iterator();
        while (it.hasNext()) {
            if (it.next().equals("skip")) {
                it.remove();
            }
        }
        System.out.println(names);
    }
}
```

**Expected output**

```output
[Meera, Aman]
```

Aakhir mein dekhein `Arrays.asList` backing array ke saath storage kaise share karta hai.

```java FixedRow.java run
import java.util.Arrays;
import java.util.List;

public class FixedRow {
    public static void main(String[] args) {
        // set writes the array; the size stays the array length
        String[] row = {"Java", "SQL"};
        List<String> fixed = Arrays.asList(row);
        fixed.set(1, "DSA");
        System.out.println(fixed.get(0));
        System.out.println(row[1]);
        System.out.println(fixed.size());
    }
}
```

**Expected output**

```output
Java
DSA
2
```

### Khud try karo

Ek `ArrayList` mein `"Meera"`, phir `"Rahul"` add hota hai, aur phir `remove(0)` call hota hai. `size()` kya hoga aur `get(0)` kya return karega?

:::answer
`size()` `1` hoga aur `get(0)` `"Rahul"` return karega. Index `0` hatane se `"Meera"` delete ho jaati hai aur `"Rahul"` left shift hokar index `0` par aa jata hai.
:::

Do aur roz ke traps yaad rakho: `List<Integer>` par `remove(1)` **index 1** udata hai jabki `remove(Integer.valueOf(1))` **value 1** hatata hai; aur `List.of(...)` immutable list deta hai jo `null` aur `add`/`set` reject karti hai.

```java ListRemoveTrap.java run
import java.util.ArrayList;
import java.util.List;

public class ListRemoveTrap {
    public static void main(String[] args) {
        // remove(1) hits index 1; remove(Integer.valueOf(1)) hits value 1
        List<Integer> byIndex = new ArrayList<>(List.of(1, 5, 20));
        byIndex.remove(1);
        System.out.println(byIndex);
        List<Integer> byValue = new ArrayList<>(List.of(1, 5, 20));
        byValue.remove(Integer.valueOf(1));
        System.out.println(byValue);
        List<String> fixed = List.of("Java", "SQL");
        try {
            fixed.add("DSA");
        } catch (UnsupportedOperationException e) {
            System.out.println("List.of is unmodifiable");
        }
    }
}
```

**Expected output**

```output
[1, 20]
[5, 20]
List.of is unmodifiable
```

Aakhir mein dekho for-each ke andar remove do tarah se khatarnak kyun hai. Teen mein se pehla element hatane par exception aata hai; second-last element hatane par loop **bina exception** ke jaldi khatam ho jaata hai aur aakhiri element chupchap skip ho jaata hai. (Yeh exact behavior OpenJDK ke `ArrayList` iterator ka hai; fail-fast check best-effort hai, uspar bharosa mat karo.)

```java SilentSkip.java run
import java.util.ArrayList;
import java.util.ConcurrentModificationException;
import java.util.List;

public class SilentSkip {
    public static void main(String[] args) {
        // removing inside for-each: sometimes a crash, sometimes a silent skip
        List<String> a = new ArrayList<>(List.of("A", "B", "C"));
        try {
            for (String s : a) {
                if (s.equals("A")) a.remove(s);
            }
        } catch (ConcurrentModificationException e) {
            System.out.println("CME thrown");
        }
        List<String> b = new ArrayList<>(List.of("A", "B", "C"));
        for (String s : b) {
            System.out.println("visit " + s);
            if (s.equals("B")) b.remove(s);
        }
        System.out.println(b);
    }
}
```

**Expected output**

```output
CME thrown
visit A
visit B
[A, C]
```

- Doosre loop ne `"C"` kabhi visit nahi kiya aur koi exception bhi nahi aaya: remove ke baad `size()` `2` ho gaya, isliye `hasNext()` ek step pehle hi `false` de gaya.

## Common mistakes

- `<Type>` chhod kar raw `ArrayList` use karna, jisse compile-time type safety khatam ho jaati hai aur galtiyan runtime par aati hain.
- `list.size() - 1` ke bajay `list.get(list.size())` call karna, jisse `IndexOutOfBoundsException` throw hota hai.
- `Iterator.remove()` ke bajay `for (String s : list)` loop ke andar `list.remove(...)` call karna, jo aam taur par `ConcurrentModificationException` deta hai—aur jab nahi deta (jaise second-last element hatane par), tab baaki element chupchap skip ho jaata hai.
- `List<Integer>` par value `1` hatane ke liye `nums.remove(1)` likhna; yeh index `1` hatata hai. `remove(Integer.valueOf(1))` use karo.
- `Arrays.asList(...)` se mile view par `add` ya `remove` call karna, jo `UnsupportedOperationException` throw karta hai kyunki woh fixed-size array par tika hota hai.
- Index-heavy reads ke liye bhi bina soche `LinkedList` chun lena aur har `get(i)` par O(n) traversal ki keemat chukana.

## Summary

- `ArrayList` ek resizable array hai jisme O(1) `get(index)` aur amortized O(1) `add` milta hai (OpenJDK bharne par ~`1.5x` grow karta hai; yeh factor implementation detail hai).
- `LinkedList` doubly-linked nodes ki chain hai jo sirf end-only operations ke liye sahi hai, kyunki middle lookups O(n) hote hain.
- Compile-time type safety ke liye hamesha parameterized lists (`ArrayList<String>`, `ArrayList<Integer>`) likhein.
- Iteration ke dauran delete karne ke liye `Iterator.remove()` use karein; for-each removal aam taur par `ConcurrentModificationException` deta hai, par check best-effort hai aur kabhi elements chupchap skip bhi ho jaate hain.
- `Arrays.asList` original array par ek fixed-size view deta hai jahan `set` dono ko mutate karta hai.

## Practice

1. Ek list mein `"Meera"`, `"Rahul"`, aur `"Aman"` add hote hain, phir `set(1, "Ravi")` aur `remove(2)` chalta hai. List print karne par kya output aayega?

:::answer
`[Meera, Ravi]`. `set(1, "Ravi")` ne `"Rahul"` ko usi jagah replace kiya, aur `remove(2)` ne `"Aman"` ko hataya.
:::

2. Ek for-each loop `[A, B, C]` par chalta hai aur body mein `names.remove("A")` call karta hai. Kya hoga, kya `"B"` hatane par bhi same hoga, aur isse kaise fix karein?

:::answer
`"A"` hatane par agle step mein `ConcurrentModificationException` aata hai. `"B"` (second-last element) hatane par OpenJDK par exception nahi aata: loop jaldi khatam hota hai aur `"C"` chupchap skip ho jaata hai, kyunki fail-fast check best-effort hai. Dono ka fix: `Iterator<String> it = names.iterator()` lein aur `it.next()` ke turant baad `it.remove()` call karein, ya `names.removeIf(...)` use karein.
:::

## Interview Q&A

:::qa
ArrayList ek slot ke bajaye lagbhag 1.5x se kyun grow hoti hai?
---
Ek-ek slot badhane par har `add` par poora array allocate aur copy karna padega, jisse appends O(n) ho jayenge. OpenJDK `old + (old >> 1)` (~`1.5x`) se grow karta hai, jisse resize copies O(1) amortized rehti hain aur extra memory waste bhi kam rehta hai. `1.5x` factor aur default capacity `10` OpenJDK ke implementation details hain, `List` specification ki guarantee nahi.
:::

:::qa
LinkedList kab galat default choice hoti hai?
---
Jab bhi aap index se read (`get(i)`) karte hain, kyunki `LinkedList` ko nazdeek wale end se O(n) time mein nodes walk karne padte hain aur har node extra pointer memory leta hai. Default `ArrayList` rakhein jab tak end-only queue workload measure na kiya ho.
:::

:::qa
Arrays.asList asal mein kya return karta hai?
---
Yeh ek fixed-size `List` view return karta hai jo seedha original array par tika hota hai. `set` array mein likhta hai, jabki `add` aur `remove` `UnsupportedOperationException` throw karte hain. Agar resizable list chahiye toh `new ArrayList<>(Arrays.asList(arr))` use karein.
:::

:::qa
for-each loop ke andar remove call karna kyun fail hota hai?
---
For-each loop andar se `Iterator` use karta hai. `list.remove` iterator ke bahar se list ka structure badalta hai, jisse aam taur par `ConcurrentModificationException` aata hai (fail-fast check best-effort hai, guaranteed nahi—second-last element hatane par loop chupchap khatam hokar aakhiri element skip kar sakta hai). `Iterator.remove()` ya `removeIf(...)` use karein.
:::

### Interview me ye bolo:

- "OpenJDK mein `new ArrayList<>()` shuru mein empty array rakhta hai aur pehle `add` par capacity `10` banata hai (yeh implementation detail hai, spec guarantee nahi); index read `O(1)` hota hai."
- "`List<Integer>` mein `remove(1)` index `1` udata hai, jabki value `1` hatane ke liye `remove(Integer.valueOf(1))` likhna padta hai."
- "`List.of(...)` immutable list banata hai jismein `null` allowed nahi hota aur `add`/`set` karne par `UnsupportedOperationException` aata hai."
