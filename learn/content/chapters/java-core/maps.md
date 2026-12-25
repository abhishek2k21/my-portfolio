---
title: Maps
slug: maps
section: java-core
description: Map key-value pairs ko O(1) lookup ke liye store karta hai, aur same key par dubara put purani value replace kar deta hai.
tags: [hashmap, treemap, buckets]
template: concept
---

## Why it matters

Agar aap `"ORD-102"` ko ek `List` mein dhoondhte ho, to poori list scan karni padti hai (O(n)). `Map` seedha key se O(1) average time mein value nikaal deta hai, aur `"ORD-102"` ko dubara `put` karne par duplicate row nahi banti—bas purani value update ho jaati hai.

Asli job mein yeh yahan dikhega: user sessions cache karna (`userId -> Session`), per-endpoint rate limits track karna, ya status codes ko handlers se map karna.

## Definition

**`Map<K, V>`** unique keys ko values ke saath store karta hai.
- `put(key, value)` naya pair daalta hai—ya agar `key` pehle se hai, to purani value **replace** kar deta hai.
- `get(key)` O(1) average time mein value lautaata hai, ya key na milne par `null`.
- `size()` **unique keys** ginta hai, kul `put` calls nahi.

## How it works

### 1. Safe Reads aur Updates

Missing key par `get("ORD-999")` `null` deta hai. Agar aap us `null` ko primitive `int` mein unbox karoge, to `NullPointerException` aa jayega. Isliye `getOrDefault` ya `containsKey` use karo:

```text
Map<String, Integer> retries = new HashMap<>();
retries.put("ORD-101", 1);
retries.put("ORD-101", 2); // 1 ko 2 se replace karta hai; size() 1 rehta hai

int count = retries.getOrDefault("ORD-999", 0); // safe: 0 lautaata hai
boolean exists = retries.containsKey("ORD-999"); // missing vs stored null alag karta hai
```

### 2. `HashMap` Andar Se Kaise Kaam Karta Hai

- **Buckets:** Andar `HashMap` buckets ka ek array rakhta hai. `key.hashCode()` decide karta hai ki entry kis bucket index mein jayegi.
- **Collisions aur Trees:** Agar do alag keys ek hi bucket mein aa jayein (ise **collision** kehte hain), to `HashMap` unhein list mein rakhta hai aur `equals()` se sahi key chunta hai. Java 8+ mein agar ek bucket mein 8 se zyada entries ho jayein (aur capacity >= 64 ho), to woh chain **balanced red-black tree** ban jaati hai taaki lookup O(n) se O(log n) rahe.
- **Load Factor (`0.75`):** Jab `size()` capacity ke `75%` se upar jaata hai, `HashMap` bucket array ko double karta hai aur saari keys ko **rehash** karta hai.
- **Key Immutability:** `put` ke baad key ke fields kabhi mat badlo—`hashCode()` badalne par key galat bucket mein kho jaati hai.

:::diagram
title: HashMap key kaise dhoondhta hai
caption: hashCode() bucket index chunta hai, equals() collision chain mein sahi key match karta hai, aur 8 se badi chain tree ban jaati hai.
lane: key "ORD-101" | hashCode() -> bucket[3] | equals() match | value "SHIPPED"
:::

### 3. Sahi `Map` Kaise Chunein

| | HashMap | LinkedHashMap | TreeMap | ConcurrentHashMap |
| --- | --- | --- | --- | --- |
| Kya hai | Hash table | Hash table + doubly-linked list | Red-black tree (sorted) | Thread-safe hash table |
| Order | Fixed nahi | Insertion order | Key se sorted (`Comparable`/`Comparator`) | Fixed nahi |
| Null keys | 1 `null` key allowed | 1 `null` key allowed | `null` keys mana | `null` keys & values mana |
| Lookup | O(1) average | O(1) average | O(log n) | O(1) average |
| Common pitfall | Iteration order pe bharosa | Links ke liye extra memory | Unsortable key type | Iski jagah `Hashtable` lena |

Kaun sa chunein? Default mein `HashMap`, insertion order chahiye (jaise LRU cache) to `LinkedHashMap`, sorted keys ya range queries ke liye `TreeMap`, aur multi-threaded access ke liye `ConcurrentHashMap` use karo.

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

- `"ORD-101"` usi key par update hua, isliye `size()` `2` hi raha.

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

- `LinkedHashMap` ne `{lab=500, bus=2000}` insertion order mein rakha, jabki `TreeMap` ne keys ko alphabetically sort kar diya (`bus`, phir `lab`).

### Khud try karo

Agar aap `statusMap.put("ORD-103", null)` karo aur phir `statusMap.get("ORD-103")` dekho, to kaise pata chalega ki `"ORD-103"` map mein hai ya missing hai?

:::answer
`statusMap.containsKey("ORD-103")` use karo. Jab `"ORD-103"` `null` value ke saath store hota hai tab yeh `true` deta hai, aur key na hone par `false`—jabki `get("ORD-103")` dono cases mein `null` deta hai.
:::

## Common mistakes

- **Missing key ka `get()` unbox karna:** `null` `Integer` ko primitive `int` mein rakhne par `NullPointerException` aata hai. `getOrDefault` use karo.
- **`HashMap` se fixed order ki ummeed:** `HashMap` ka iteration order guaranteed nahi hai; order chahiye to `LinkedHashMap` ya `TreeMap` lo.
- **`put` ke baad key mutate karna:** `hashCode()`/`equals()` wale fields badalne se key lookup mein nahi milti.
- **`Hashtable` use karna:** Yeh har call par poora map lock karta hai. Single thread mein `HashMap` aur multi-thread mein `ConcurrentHashMap` use karo.

## Summary

- `Map<K, V>` unique keys ko values se map karta hai; existing key par `put` purani value overwrite karta hai.
- `HashMap` `hashCode()` se bucket chunta hai, `equals()` se collision solve karta hai, aur Java 8+ mein 8 se lambi chain ko tree bana deta hai.
- Default load factor `0.75` hai (75% bharne par array double aur rehash hota hai).
- Insertion order ke liye `LinkedHashMap`, sorted keys ke liye `TreeMap`, aur concurrency ke liye `ConcurrentHashMap` chuno.
- `put` ke baad key ko immutable rakho taaki uska `hashCode()` galat bucket mein na chala jaaye.

Aage `Collections` chapter aapko lists aur collections par `sort`, `reverse`, aur `unmodifiableList` jaise utility methods dikhayega.

## Practice

1. Aap `HashMap` mein `"api-v1" -> 10`, `"api-v2" -> 20`, aur `"api-v1" -> 35` daalte ho. `get("api-v1")` aur `size()` kya return karenge?

:::answer
`get("api-v1")` `35` return karega (teesre `put` ne `10` ko replace kar diya), aur `size()` `2` hoga (`"api-v1"` aur `"api-v2"`).
:::

## Interview Q&A

:::qa
Java 8+ mein HashMap internally kaise kaam karta hai?
---
`HashMap` entries ko buckets ke ek array mein rakhta hai. `key.hashCode()` se bucket index nikalta hai. Agar ek hi bucket mein multiple keys collide hon, to `HashMap` `equals()` se exact key match karta hai. Jab ek bucket ki chain 8 entries se badi ho jaaye (aur array capacity kam se kam 64 ho), to lookup O(n) ki jagah O(log n) rakhne ke liye woh chain balanced red-black tree mein convert ho jaati hai.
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
