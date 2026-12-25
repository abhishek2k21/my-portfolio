---
title: Lists
slug: lists
section: java-core
description: ArrayList O(1) index reads ke liye dynamically grow hoti hai, jabki LinkedList end operations ke liye nodes ki chain rakhti hai.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

Fixed-size arrays tab fail ho jaate hain jab aapko pehle se pata na ho ki API request ya batch job se kitne records aayenge. `ArrayList` `add` par apne aap grow hoti hai aur `get(index)` ko O(1) constant time mein rakhti hai.

Asli job mein yeh yahan dikhega: paginated query results collect karna, ordered response payloads banana, ya flush karne se pehle events buffer karna.

## Definition

**`List<E>`** ek ordered collection hai jo duplicate elements aur index-based access allow karti hai.
- `ArrayList` elements ko resizable array mein rakhti hai—tez `get(index)`, slow middle inserts.
- `LinkedList` elements ko doubly-linked nodes ki chain mein rakhti hai—tez `addFirst`/`addLast`, slow `get(index)`.
- `size()` stored elements ki ginti batata hai, chhupi hui internal capacity nahi.

## How it works

### 1. Type Safety aur Core Operations

Hamesha angle brackets mein element type likhein (`ArrayList<String>` ya `ArrayList<Integer>`) taaki compiler galat types compile time par hi rok de. Bina type parameters ke raw `ArrayList` kabhi mat likhein.

- `add(x)` end mein O(1) amortized time mein element jodta hai.
- `get(i)` aur `set(i, x)` `ArrayList` mein slot `i` ko O(1) mein read ya replace karte hain.
- `remove(i)` slot `i` ko hatata hai aur baaki saare aage ke elements ko ek step left shift karta hai.

### 2. Capacity Growth vs. Node Chains

Default constructor ke saath `ArrayList` 10 elements ki capacity se shuru hoti hai. Bharne par woh `old + (old >> 1)` (~`1.5x`) size ka naya array banakar elements copy karti hai—taaki appends saste rahein.

`LinkedList` nodes ko aage-peeche link karke array copies se bachti hai. Lekin `get(i)` ko nazdeek wale end se node-by-node chalna padta hai, jisse random reads O(n) ho jaate hain.

| | ArrayList | LinkedList |
| --- | --- | --- |
| Kya hai | Resizable array | Doubly-linked node chain |
| Syntax | `new ArrayList<String>()` | `new LinkedList<String>()` |
| Random read `get(i)` | O(1) seedha jump | O(n) node walk |
| End `add` / `remove` | O(1) amortized | O(1) |
| Common pitfall | Loop mein `add(0, x)` (O(n) shifts) | Index-heavy reads ke liye use karna |

Kaun sa chunein? Lagbhag har workload ke liye `ArrayList` default rakhein, jab tak aapke paas measured end-only queue use case na ho.

### 3. Safe Iteration aur `Arrays.asList`

For-each loop ke andar `list.remove(...)` call karne par `ConcurrentModificationException` aata hai kyunki chhupa hua `Iterator` bahar se hue structural change ko pakad leta hai. Iske bajaye explicit `Iterator` aur `it.remove()` use karein:

```text
Iterator<String> it = names.iterator();
while (it.hasNext()) {
    if (it.next().equals("skip")) {
        it.remove(); // safe: iterator cursor ko sync mein rakhta hai
    }
}
```

`Arrays.asList(array)` kisi array par **fixed-size** `List` view banata hai: `set` seedha array mein likhta hai, jabki `add` ya `remove` `UnsupportedOperationException` throw karta hai. Growable list ke liye `new ArrayList<>(Arrays.asList(array))` use karein.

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

## Common mistakes

- **Raw `ArrayList` use karna:** `<Type>` chhodne se compile-time type checks band ho jaate hain.
- **Off-by-one `get(size)`:** Valid indexes `0` se `size() - 1` tak hote hain; `get(size)` `IndexOutOfBoundsException` deta hai.
- **For-each loop mein remove karna:** `for (String s : list)` mein `list.remove(...)` chalane se `ConcurrentModificationException` aata hai. `Iterator.remove()` use karein.
- **`Arrays.asList` ko resize karna:** Is par `add` ya `remove` call karne se `UnsupportedOperationException` aata hai. Pehle `new ArrayList<>(...)` mein copy karein.
- **`LinkedList` ko default maan lena:** Index-heavy reads ke liye isse chunne par har `get(i)` par O(n) traversal hota hai.

## Summary

- `ArrayList` ek resizable array hai jisme O(1) `get(index)` aur bharne par ~`1.5x` capacity growth milti hai.
- `LinkedList` doubly-linked nodes ki chain hai jo sirf end-only operations ke liye sahi hai, kyunki middle lookups O(n) hote hain.
- Compile-time type safety ke liye hamesha parameterized lists (`ArrayList<String>`, `ArrayList<Integer>`) likhein.
- Iteration ke dauran items delete karne ke liye `Iterator.remove()` use karein taaki `ConcurrentModificationException` na aaye.
- `Arrays.asList` original array par ek fixed-size view deta hai jahan `set` dono ko mutate karta hai.

Aage `Sets` dikhayega ki Java uniqueness kaise enforce karta hai aur `equals` tatha `hashCode` saath kaise kaam karte hain.

## Practice

1. Ek list mein `"Meera"`, `"Rahul"`, aur `"Aman"` add hote hain, phir `set(1, "Ravi")` aur `remove(2)` chalta hai. List print karne par kya output aayega?

:::answer
`[Meera, Ravi]`. `set(1, "Ravi")` ne `"Rahul"` ko usi jagah replace kiya, aur `remove(2)` ne `"Aman"` ko hataya.
:::

2. Ek for-each loop list par chalta hai aur body mein `names.remove(...)` call karta hai. Kaun sa exception throw hoga, aur isse kaise fix karein?

:::answer
`ConcurrentModificationException`. Fix karne ke liye `Iterator<String> it = names.iterator()` lein aur `it.next()` ke turant baad `it.remove()` call karein.
:::

## Interview Q&A

:::qa
ArrayList ek slot ke bajaye lagbhag 1.5x se kyun grow hoti hai?
---
Ek-ek slot badhane par har `add` par poora array allocate aur copy karna padega, jisse appends O(n) ho jayenge. `old + (old >> 1)` (~`1.5x`) se grow karne par resize copies O(1) amortized rehti hain aur extra memory waste bhi kam rehta hai.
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
For-each loop andar se `Iterator` use karta hai. `list.remove` iterator ke bahar se list ka structure badalta hai, jisse agle step par `ConcurrentModificationException` aata hai. `Iterator.remove()` ya `removeIf(...)` use karein.
:::