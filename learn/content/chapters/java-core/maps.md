---
title: Maps
slug: maps
section: java-core
description: Map key-value pairs ko fast lookup (HashMap mein O(1) average) ke liye store karta hai, aur same key par dubara put purani value replace kar deta hai.
tags: [hashmap, treemap, buckets]
template: concept
---

## Why it matters

Socho aapke paas ek `List` mein 50,000 orders hain aur aapko `"ORD-102"` ka status chahiye. List mein aapko shuru se ek-ek item check karna padega, jo O(n) time leta hai. Aur agar `"ORD-102"` update hone par aapne use dubara `add` kar diya, to list mein ek hi order ke do alag records aa jayenge.

`Map` yeh dono problems ek saath solve karta hai. Yeh position se nahi, seedha key se O(1) average time mein value nikaal deta hai, aur `"ORD-102"` ko dubara `put` karne par duplicate banane ke bajaye purani value ko replace kar deta hai.

## Definition

**`Map<K, V>`** key-value pairs ka collection hai jahan har key unique hoti hai. Ise ek dictionary ki tarah samjho: aap key dete ho, aur woh usse judi value lauta deta hai.

`put(key, value)` nayi key hone par pair insert karta hai, aur agar key pehle se hai to purani value ko overwrite kar deta hai. `HashMap` aur `LinkedHashMap` mein `get(key)` O(1) average time mein value deta hai (jabki sorted `TreeMap` mein O(log n) lagta hai), ya key na milne par `null`. Kyunki keys repeat nahi hotin, `size()` unique keys ginta hai, yeh nahi ki aapne `put` kitni baar call kiya.

## How it works

### Safe reads aur `null` unbox karne par crash kyun hota hai

Jab key map mein nahi hoti, tab `get("ORD-999")` chupchaap `null` lauta deta hai. Yeh tab tak harmless lagta hai jab tak aap us `Integer` result ko primitive `int` mein assign na kar dein—jaise hi aap aisa karte ho, Java `null` ko `int` mein unbox karne ki koshish karta hai aur `NullPointerException` phat jaata hai.

Isse bachne ke liye fallback value chahiye ho to `getOrDefault` use karo, aur agar yeh check karna ho ki key map mein hai bhi ya nahi (chahe uski value `null` hi kyun na ho), to `containsKey` lagao.

```java
Map<String, Integer> retries = new HashMap<>();
retries.put("ORD-101", 1);
retries.put("ORD-101", 2); // 1 ko 2 se replace karta hai; size() 1 rehta hai

int count = retries.getOrDefault("ORD-999", 0); // safe: 0 lautaata hai
boolean exists = retries.containsKey("ORD-999"); // missing vs stored null alag karta hai
```

### `entrySet()` se loop aur roz ke `Map` helpers

Jab map ki har key aur value dono chahiye hon, tab `keySet()` par loop chala kar baar-baar `map.get(key)` karne ke bajay **`entrySet()`** (`for (Map.Entry<K, V> entry : map.entrySet())`) par loop chalao. `entrySet()` ek hi pass mein `entry.getKey()` aur `entry.getValue()` dono de deta hai, bina extra hash lookup ke.

Modern `Map` code mein lambe `if (!map.containsKey(k))` blocks ki jagah chaar saaf methods kaam aate hain:
- **`putIfAbsent(k, v)`**: sirf tab `v` daalta hai jab `k` missing ho (ya uski value `null` ho); purani non-null value ko nahi chhedta.
- **`computeIfAbsent(k, key -> new ArrayList<>())`**: key pehli baar aane par lazily list banakar map mein rakhta hai aur return karta hai—grouping (`Map<String, List<String>>`) ke liye best hai. (`k -> ...` aur `Integer::sum` chhote function helpers hain jo aap Lambdas aur Method References chapters mein detail se padhoge.)
- **`merge(k, 1, Integer::sum)`**: key pehli baar dikhe to `1` rakhta hai, aur dubara dikhe to purane count mein `1` jod deta hai—frequency counter ek line mein ban jaata hai.
- **`Map.of("HTTP", 80, "HTTPS", 443)`**: ek chhota **unmodifiable** map banata hai. Is par `put` ya `remove` karne se `UnsupportedOperationException`, koi bhi `null` key ya `null` value dene se `NullPointerException`, aur duplicate keys dene se `IllegalArgumentException` aata hai.

### Memory mein `HashMap` kaise chalta hai: buckets, collisions, aur trees

Chalo whiteboard par trace karte hain ki `map.put("ORD-101", "SHIPPED")` karne par andar kya hota hai. `HashMap` andar **buckets** ka ek array rakhta hai. Sabse pehle woh `"ORD-101".hashCode()` call karta hai, bits ko mix karta hai, aur us number se array ka ek bucket index nikaalta hai—maan lo `bucket[3]`. Entry seedha wahan jaakar baith jaati hai.

Ab maan lo ek aur key `"ORD-205"` ka hash bhi `bucket[3]` par aa gaya. Ise **collision** kehte hain. `HashMap` purani key ko delete nahi karta; woh `"ORD-205"` ko `bucket[3]` ke andar hi ek linked list chain mein jod deta hai, aur lookup ke waqt `equals()` se dono ko pehchanta hai. Java 8+ mein kisi bucket mein **8th node** aane par (agar table capacity kam se kam `64` ho, warna table pehle resize hota hai), `HashMap` us list ko **balanced red-black tree** mein badal deta hai taaki worst-case lookup O(n) na gir kar O(log n) rahe.

Jaise-jaise map bharta hai, collisions badhne lagti hain. Isliye `HashMap` `0.75` ka **load factor** rakhta hai: jab `size()` capacity ke 75% se upar jaata hai, `HashMap` double size ka naya array banata hai aur saari keys ko naye buckets mein **rehash** karta hai. Yahin se ek zaroori rule nikalta hai: `put` karne ke baad key ke fields kabhi mat badlo. Agar key ka `hashCode()` badal gaya, to `get()` naye hash se galat bucket mein dhoondhega aur entry kabhi nahi milegi.

:::diagram
title: HashMap key kaise dhoondhta hai
caption: hashCode() bucket index chunta hai, equals() collision chain mein sahi key match karta hai, aur 8th node par (capacity >= 64, warna resize) chain tree ban jaati hai.
lane: key "ORD-101" | hashCode() -> bucket[3] | equals() match | value "SHIPPED"
:::

### `HashMap`, `LinkedHashMap`, `TreeMap`, aur `ConcurrentHashMap`

| | HashMap | LinkedHashMap | TreeMap | ConcurrentHashMap |
| --- | --- | --- | --- | --- |
| Kya hai | Hash table | Hash table + doubly-linked list | Red-black tree (sorted) | Thread-safe hash table |
| Order | Fixed nahi | Insertion order | Key se sorted (`Comparable`/`Comparator`) | Fixed nahi |
| Null keys | 1 `null` key allowed | 1 `null` key allowed | Natural order par mana (`null`-allowing `Comparator` 1 `null` leta hai) | `null` keys & values mana |
| Lookup | O(1) average | O(1) average | O(log n) | O(1) average |
| Common pitfall | Iteration order pe bharosa | Links ke liye extra memory | Unsortable key type | Iski jagah `Hashtable` lena |

Roz ke kaam mein jab sirf fast lookup chahiye ho to `HashMap` lo. Agar **insertion order** chahiye to `LinkedHashMap` use karo. Default `LinkedHashMap` insertion order rakhta hai; **LRU cache** banane ke liye constructor mein `accessOrder = true` pass karke `removeEldestEntry` override karo:

```java
Map<String, Integer> lru = new LinkedHashMap<>(16, 0.75f, true) {
    protected boolean removeEldestEntry(Map.Entry<String, Integer> eldest) {
        return size() > 2; // 2 se zyada hote hi sabse purani entry hatao
    }
};
```

Agar keys sorted rakhni hon ya range queries karni hon to `TreeMap` O(log n) mein sorted rakhta hai. Aur jab multiple threads ek saath map par read-write karein, to purane `Hashtable` ke bajaye `ConcurrentHashMap` lagao.

## Example

Pehle `HashMap` mein order status update karna aur missing key ko safely read karna dekho.

```java OrderCache.java run
import java.util.HashMap;
import java.util.Map;

public class OrderCache {
    public static void main(String[] args) {
        Map<String, String> statusMap = new HashMap<>();
        statusMap.put("ORD-101", "CREATED");
        statusMap.put("ORD-102", "PAID");
        statusMap.put("ORD-101", "SHIPPED"); // CREATED ko overwrite karta hai

        System.out.println(statusMap.get("ORD-101"));
        System.out.println(statusMap.size());
        System.out.println(statusMap.getOrDefault("ORD-999", "NOT_FOUND"));
    }
}
```

**Expected output**

```output
SHIPPED
2
NOT_FOUND
```

`"ORD-101"` usi key par update hua isliye `size()` `2` hi raha, aur `getOrDefault` ne `"ORD-999"` par `null` aane se bacha liya.

Ab `LinkedHashMap` (insertion order) aur `TreeMap` (sorted keys) ka farak dekho.

```java MapOrder.java run
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.TreeMap;

public class MapOrder {
    public static void main(String[] args) {
        // LinkedHashMap keeps insertion order; TreeMap sorts by key
        Map<String, Integer> ordered = new LinkedHashMap<>();
        ordered.put("lab", 500);
        ordered.put("bus", 2000);
        System.out.println(ordered);

        Map<String, Integer> sorted = new TreeMap<>(ordered);
        System.out.println(sorted);
    }
}
```

**Expected output**

```output
{lab=500, bus=2000}
{bus=2000, lab=500}
```

`LinkedHashMap` ne `{lab=500, bus=2000}` ko insertion order mein rakha, jabki `TreeMap` ne keys ko alphabetically sort kar diya (`bus` pehle, `lab` baad mein).

Aakhiri program mein `putIfAbsent`, `entrySet()` loop, `computeIfAbsent`, `merge`, aur `Map.of` ko ek saath dekho.

```java MapHelpers.java run
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class MapHelpers {
    public static void main(String[] args) {
        // putIfAbsent keeps existing value; entrySet iterates key-value pairs
        Map<String, String> roles = new LinkedHashMap<>();
        roles.put("meera", "EDITOR");
        roles.putIfAbsent("meera", "VIEWER");
        roles.putIfAbsent("aman", "VIEWER");
        for (Map.Entry<String, String> entry : roles.entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }

        // computeIfAbsent creates the list lazily on first key visit
        Map<String, List<String>> byDept = new TreeMap<>();
        byDept.computeIfAbsent("eng", k -> new ArrayList<>()).add("Meera");
        byDept.computeIfAbsent("eng", k -> new ArrayList<>()).add("Rahul");
        byDept.computeIfAbsent("ops", k -> new ArrayList<>()).add("Aman");
        System.out.println(byDept);

        // merge counts frequencies cleanly without manual null checks
        String[] tags = {"java", "map", "java", "code", "map", "java"};
        Map<String, Integer> counts = new TreeMap<>();
        for (String tag : tags) {
            counts.merge(tag, 1, Integer::sum);
        }
        System.out.println(counts);

        // Map.of creates a compact immutable map
        Map<String, Integer> ports = Map.of("HTTP", 80, "HTTPS", 443);
        System.out.println(ports.get("HTTPS"));
    }
}
```

**Expected output**

```output
meera -> EDITOR
aman -> VIEWER
{eng=[Meera, Rahul], ops=[Aman]}
{code=1, java=3, map=2}
443
```

`putIfAbsent` ne `"meera"` ka `"EDITOR"` role safe rakha, `computeIfAbsent` ne har department ki `ArrayList` zaroorat padne par banayi, `merge` ne sorted `TreeMap` mein words gine, aur `Map.of` ne read-only port lookup diya.

### Khud try karo

Agar aap `statusMap.put("ORD-103", null)` karo aur phir `statusMap.get("ORD-103")` dekho, to kaise pata chalega ki `"ORD-103"` map mein hai ya missing hai?

:::answer
`statusMap.containsKey("ORD-103")` use karo. Jab `"ORD-103"` `null` value ke saath store hota hai tab yeh `true` deta hai, aur key na hone par `false`—jabki `get("ORD-103")` dono cases mein `null` deta hai.
:::

## Common mistakes

- Missing key ke `get()` ko seedha primitive `int` ya `long` mein rakhna, jisse `null` unbox hote hi `NullPointerException` aata hai; iski jagah `getOrDefault` use karo.
- `HashMap` se insertion order ya fixed sequence ki ummeed rakhna; order ke liye `LinkedHashMap` ya `TreeMap` chuno.
- `put` karne ke baad key object ke fields badal dena, jisse uska `hashCode()` badal jaata hai aur entry galat bucket mein kho jaati hai.
- Multi-threaded code mein `Hashtable` lagana, jo har call par poora map lock kar deta hai; wahan `ConcurrentHashMap` use karo.
- `Map.of(...)` se bane map mein `put` karna ya `Map.of(...)` ko `null` ya duplicate keys dena, jisse `UnsupportedOperationException`, `NullPointerException`, ya `IllegalArgumentException` aata hai.

## Summary

- `Map<K, V>` unique keys ko values se map karta hai, aur existing key par dubara `put` purani value replace kar deta hai.
- `HashMap` `hashCode()` se bucket chunta hai, `equals()` se collision solve karta hai, aur Java 8+ mein capacity `>= 64` hone par **8th node** par chain ko red-black tree bana deta hai (warna resize karta hai).
- Jab `size()` `0.75` load factor cross karta hai, tab `HashMap` bucket array double karke saari entries rehash karta hai.
- Pairs par loop ke liye `entrySet()` lagao, grouping aur counting ke liye `putIfAbsent`, `computeIfAbsent`, aur `merge` chuno, aur fixed read-only maps ke liye `Map.of` use karo.
- Speed ke liye `HashMap`, insertion order ke liye `LinkedHashMap`, sorted keys ke liye `TreeMap`, aur thread safety ke liye `ConcurrentHashMap` chuno, aur `put` ke baad keys ko immutable rakho.

## Practice

1. Aap `HashMap` mein `"api-v1" -> 10`, `"api-v2" -> 20`, aur `"api-v1" -> 35` daalte ho. `get("api-v1")` aur `size()` kya return karenge?

:::answer
`get("api-v1")` `35` return karega (teesre `put` ne `10` ko replace kar diya), aur `size()` `2` hoga (`"api-v1"` aur `"api-v2"`).
:::

## Interview Q&A

:::qa
Java 8+ mein HashMap internally kaise kaam karta hai?
---
`HashMap` entries ko buckets ke ek array mein rakhta hai. `key.hashCode()` se bucket index nikalta hai. Agar ek hi bucket mein multiple keys collide hon, to `HashMap` `equals()` se exact key match karta hai. Jab ek bucket mein **8th node** aaye (aur table capacity kam se kam `64` ho; warna table pehle resize hota hai), to lookup O(n) ki jagah O(log n) rakhne ke liye woh chain balanced red-black tree mein convert ho jaati hai.
:::

:::qa
Default load factor 0.75 kyun hota hai, aur cross hone par kya hota hai?
---
`0.75` memory usage aur hash collisions ke beech sahi balance rakhta hai. Jab `size > capacity * 0.75` hota hai, `HashMap` bucket array ka size double karta hai aur saari existing entries ko naye buckets mein rehash karta hai.
:::

:::qa
Map keys ko equals() aur hashCode() contract kyun follow karna zaroori hai?
---
`HashMap` pehle `hashCode()` se bucket dhoondhta hai aur phir `equals()` se us bucket ke andar sahi key match karta hai. Agar do equal objects ke hash codes alag hon, to `get()` galat bucket check karega aur `null` dega.
:::

:::qa
Hashtable ki jagah ConcurrentHashMap kab aur kyun use karein?
---
Multi-threaded code mein hamesha `ConcurrentHashMap` use karein. `Hashtable` har call par poora map lock kar deta hai aur `null` allow nahi karta, jabki `ConcurrentHashMap` bucket-level locking (CAS + per-bin `synchronized`) se bahut zyada throughput deta hai.
:::

:::qa
keySet() ke bajay entrySet() se loop kyun lagayein, aur putIfAbsent, computeIfAbsent, merge, wa Map.of kab kaam aate hain?
---
`entrySet()` seedha har `Map.Entry<K, V>` deta hai jisse har step par extra `map.get(key)` lookup bachta hai. Existing value ko bina overwrite kiye default rakhne ke liye `putIfAbsent`, grouping lists ke lazy initialization ke liye `computeIfAbsent`, frequency counters ke liye `merge(k, 1, Integer::sum)`, aur bina `null` ya duplicate keys wale chhote immutable maps ke liye `Map.of` use karein.
:::

### Interview me ye bolo:

- "`HashMap` `hashCode()` ko spread karke bucket nikalta hai, `equals()` se key milata hai, aur capacity `>= 64` hone par 8th node aate hi bucket ko Red-Black Tree bana deta hai."
- "Map iterate karne ke liye `entrySet()` best hai, aur grouping ya counting ke liye `computeIfAbsent` aur `merge` clean rehte hain."
- "`LinkedHashMap` default insertion order rakhta hai, aur `accessOrder = true` + `removeEldestEntry` se LRU cache ban jaata hai."
