---
title: "LRU cache"
slug: lru-cache
section: lld
description: "Capacity 2 pe get 1 key ko recent banata hai, isliye put 3 key 2 nikalta hai. Miss nayi key insert nahi karta."
tags: ["lru", "cache", "evict"]
code: java
template: concept
---

## Why it matters

Jo cache kisi bhi key ko nikaale, woh us key ko gira dega jise caller ne abhi padha. Least recently used ka matlab get bhi use hai, sirf put nahi. Order hi design hai, aur map us order ko yaad rakhta hai. Interviewer yeh poochta hai ki get ke baad kaun si key niklegi. Asli job mein bhara cache sabse purani key hataata hai, aur missing get box ko bada nahi karta.

## Definition

LRU cache fixed capacity ka box hai jo sabse kam recently use hui key nikalta hai. English term least recently used hai. `get` jo key mile use recent end pe le jaata hai. `get` jo key na mile `miss` kehta hai aur insert nahi karta.

Chhota example: capacity `2` pe `put 1`, `put 2`, `get 1`, phir `put 3` key `2` nikalta hai. Capacity `1` pe `get 9` `miss` hai aur size `0` rehta hai.

## How it works

### Access order get ko use maanta hai

`RecentBox` `LinkedHashMap` banata hai: `new LinkedHashMap<>(16, 0.75f, true)`. Pehla number shuru ki capacity hai, size ki hadd nahi. `0.75f` load factor hai, jab map grow kare. Teesra `true` access order hai. Default `false` insertion order hota. Access order mein `get` aur `put` entry ko end pe shift karte hain. End most recent hai. Iteration ki pehli key least recent hai.

`put` pehle `map.put` karta hai. Size `cap` se chhota ya barabar ho to return `"put "` + key hai. Size bada ho to `keySet().iterator().next()` eldest key hai. `remove` use hataata hai. Return `"put "` + key + `" evict "` + eldest hai. Nayi key abhi put hui hai, isliye woh end pe hai, eldest nahi. Check put ke baad isliye hai taaki naya key pehle andar aaye aur purana bahar jaaye. Pehle nikaloge to aap us key ko nikaal sakte ho jise aap refresh kar rahe ho.

Capacity `2`. `put(1, "A")` size `1`. `put(2, "B")` size `2`. Order `1` phir `2` hai. `get(1)` value `A` deta hai aur key `1` ko end pe le jaata hai. Order ab `2` phir `1` hai. `put(3, "C")` size `3` karta hai, jo `2` se bada hai. Eldest `2` hai. Line `put 3 evict 2` hai. `get(2)` `miss` hai. `get(3)` `C` hai.

Agar teesra argument `false` hota, `get(1)` order nahi badalta. Order `1` phir `2` rehta. `put 3` key `1` nikalta, wahi key jise abhi padha gaya. Sample key `2` nikalta hai. Yahi proof hai ki get use hai. Insertion order LRU nahi hai.

### Miss insert nahi karta

`get` `map.get` karta hai. Value `null` ho to `"miss"` return hota hai. `put` us branch mein nahi hai. Is sample ki values `A` se `E` hain, `null` nahi, isliye `null` ka matlab missing hai, stored null nahi. `LruMiss` capacity `1` hai. `get(9)` khaali map pe `miss` hai. Size `0` rehta hai. Typo key box ko bhari nahi karti.

`put(4, "D")` size `1` hai, cap ke barabar, evict nahi. `put(5, "E")` size `2` karta hai. Eldest `4` hai. Line `put 5 evict 4` hai. `get(4)` `miss` hai. `get(5)` `E` hai. Capacity `1` ka matlab box mein ek hi key zinda rehti hai. Nayi key purani ko hataati hai, chahe purani ko get na kiya gaya ho.

Library mein `removeEldestEntry` naam ka hook hai jo `true` pe eldest hataata hai. Yeh file use override nahi karti. `put` khud `oldest` nikalta hai taaki return string mein evict ka number ho. Hook boolean deta hai, key ka print nahi. Is chapter ko woh number line pe chahiye.

### Update size nahi badhata

Maujud key pe `put` value badalta hai aur access order mein use end pe le jaata hai. Size nahi badhta. Evict tab hi hai jab size `cap` se aage jaaye. Sample sirf nayi keys daalta hai, isliye har extra put ek eviction hai. Interview mein yeh farak bolo: naya key bhara box se ek purana nikalta hai. Purane key ka dubara `put` sirf use recent banata hai.

`16` aur `0.75f` LRU ka rule nahi hain. Woh map ke grow ke numbers hain. Rule `cap` field hai, jo `2` ya `1` hai. Map ki inner capacity `16` hone se box `16` keys nahi rakhta. `put` khud size check karta hai.

| | Access order | Insertion order |
| --- | --- | --- |
| Kya hai | `get` key ko recent end pe le jaata hai | `get` order nahi badalta |
| Syntax | `LinkedHashMap<>(16, 0.75f, true)` | `new LinkedHashMap<>()` default |
| Kab use karo | Padhi hui key bachani ho | Sirf insert ka order chahiye |
| Speed ya memory | `get` expected constant, plus ek relink | `get` relink nahi karta |
| Common pitfall | Sirf `put` ko use maan lena | Hot key evict ho jaaye kyunki woh pehle insert hui |

LRU ke liye access order chuno, kyunki `get(1)` key `1` bachata hai aur `put 3` key `2` nikalta hai. Insertion order us hot key ko hi gira deta.

## Example

Capacity `2`. `put 1`, `put 2`, `get 1`, `put 3`. Kaun si key niklegi? Lines output se pehle guess karo.

```java LruTrace.java run
class RecentBox {
    private final int cap;
    private final java.util.LinkedHashMap<Integer, String> map;

    RecentBox(int cap) {
        this.cap = cap;
        this.map = new java.util.LinkedHashMap<>(16, 0.75f, true);
    }

    String get(int key) {
        String value = map.get(key);
        if (value == null) {
            return "miss";
        }
        return value;
    }

    String put(int key, String value) {
        map.put(key, value);
        if (map.size() <= cap) {
            return "put " + key;
        }
        Integer oldest = map.keySet().iterator().next();
        map.remove(oldest);
        return "put " + key + " evict " + oldest;
    }
}

public class LruTrace {
    public static void main(String[] args) {
        // Capacity 2. get(1) makes key 1 recent, so put(3) evicts key 2.
        RecentBox cache = new RecentBox(2);
        System.out.println(cache.put(1, "A"));
        System.out.println(cache.put(2, "B"));
        System.out.println("get 1 " + cache.get(1));
        System.out.println(cache.put(3, "C"));
        System.out.println("get 2 " + cache.get(2));
        System.out.println("get 3 " + cache.get(3));
    }
}
```

**Expected output**

```output
put 1
put 2
get 1 A
put 3 evict 2
get 2 miss
get 3 C
```

`get 1` value `A` hai aur key `1` recent ho gayi. Eldest ab `2` hai. `put 3` use nikalta hai. `get 2` `miss` hai, kyunki key gayi. `get 3` `C` hai. `1` is run mein nahi nikli.

Ab capacity `1`. Pehle missing get, phir do puts. Lines output se pehle guess karo.

```java LruMiss.java run
class TinyRecent {
    private final int cap;
    private final java.util.LinkedHashMap<Integer, String> map;

    TinyRecent(int cap) {
        this.cap = cap;
        this.map = new java.util.LinkedHashMap<>(16, 0.75f, true);
    }

    String get(int key) {
        String value = map.get(key);
        if (value == null) {
            return "miss";
        }
        return value;
    }

    String put(int key, String value) {
        map.put(key, value);
        if (map.size() <= cap) {
            return "put " + key;
        }
        Integer oldest = map.keySet().iterator().next();
        map.remove(oldest);
        return "put " + key + " evict " + oldest;
    }
}

public class LruMiss {
    public static void main(String[] args) {
        // A miss does not insert. Capacity 1 evicts the older key on the next put.
        TinyRecent cache = new TinyRecent(1);
        System.out.println("get 9 " + cache.get(9));
        System.out.println(cache.put(4, "D"));
        System.out.println(cache.put(5, "E"));
        System.out.println("get 4 " + cache.get(4));
        System.out.println("get 5 " + cache.get(5));
    }
}
```

**Expected output**

```output
get 9 miss
put 4
put 5 evict 4
get 4 miss
get 5 E
```

`get 9` `put` nahi karta. Size `0` rehta hai. `put 4` box bharta hai. `put 5` size `2` karta hai aur `4` nikalta hai. `get 4` `miss` hai. `get 5` `E` hai. Ek slot mein nayi key purani ko hataati hai.

Khud try karo. Capacity `2` pe `put 1`, `put 2`, bina `get` ke `put 3`. Kaun evict hoga?

:::answer
Key `1`. `get` nahi hua, isliye order insert ka hai: `1` phir `2`. `put 3` eldest `1` nikalta hai. Sample mein `get 1` isliye key `2` nikalti hai. Bina us get ke hot key nahi banti, aur pehli key jaati hai.
:::

## Common mistakes

- Access order `false` chhod dena, phir `get` ke baad bhi pehli insert hui key nikal jaati hai.
- `get` ke miss pe key insert kar dena. `get 9` size `0` chhodta hai.
- `16` ko capacity samajh lena. Haddi `cap` hai, `2` ya `1`.
- Put se pehle eldest nikalna, taaki refresh ho rahi key khud bahar ja sake.
- `null` value ko miss se alag na rakhna. Is sample ki values `A` se `E` hain, `null` nahi.

## Summary

- **Access order.** `LinkedHashMap` ka teesra argument `true` hai. `get` key ko recent end pe le jaata hai.
- **Capacity 2.** `get 1` ke baad `put 3` key `2` nikalta hai. `get 2` `miss` hai. `get 3` `C` hai.
- **Miss.** `get 9` insert nahi karta. Size `0` rehta hai jab tak `put` na ho.
- **Capacity 1.** `put 5` key `4` nikalta hai. `get 4` `miss` hai. `get 5` `E` hai.
- **Eldest.** Put ke baad size `cap` se bada ho to iterator ki pehli key hata di jaati hai.

Agla chapter Snake and ladder hai, jahan square ya to jump karta hai ya wahi rehta hai.

## Practice

1. Capacity `2` pe order `put 1`, `get 1`, `put 2`, `put 3` ho. `put 3` kise nikalega?

:::answer
Key `1`. `put 1` ke baad `get 1` use recent banata hai, phir `put 2` key `2` ko end pe lata hai. Order `1` phir `2` hai. `put 3` eldest `1` nikalta hai. Sample wala order alag tha: wahan `get 1` `put 2` ke baad tha, isliye `2` nikli. Order calls ka order hai.
:::

2. `get` missing key pe `put` kar de to `get 9` ke baad size kya hoga, aur yeh file kya karti hai?

:::answer
Agar miss insert kare, size `1` ho jaayega aur key `9` box mein aa jaayegi, bina value ke faisle ke. Yeh `get` `"miss"` return karta hai aur `map.put` nahi karta. Size `0` rehta hai. `put 4` pehli asli entry hai. Typo key cache nahi bharta.
:::

## Interview Q&A

:::qa
put 3 key 2 kyun nikalta hai, key 1 kyun nahi?
---
Map access order `true` se banta hai. `put 1` aur `put 2` ke baad eldest `1` hai. `get(1)` value `A` deta hai aur key `1` ko recent end pe le jaata hai, isliye order `2` phir `1` hai. `put(3, "C")` size `3` karta hai, aur `iterator().next()` `2` hai. Line `put 3 evict 2` hai. Access order false hota to woh get key `1` ko nahi hilata, aur key `1` nikalti.
:::

:::qa
Miss insert kyun nahi karta?
---
`get` `"miss"` tab return karta hai jab `map.get` `null` ho. Us branch pe `put` nahi hai. Khaali box pe `get 9` size `0` chhodta hai. Typo key cache nahi bharni chahiye. `put 4` pehli entry hai. Is sample ki values letters hain, `null` nahi, isliye map ka null ka matlab key gayab hai.
:::

:::qa
Constructor mein 16 kyun hai jab capacity 2 hai?
---
`16` map ki shuru ki inner capacity hai, aur `0.75f` load factor hai jab map grow kare. Dono LRU ki hadd nahi hain. Hadd `cap` field hai. `put` `map.size()` ko `cap` se compare karta hai aur size bada ho to eldest hataata hai. Inner capacity `16` solah keys nahi rakhti. Pehli file ka box do keys rakhta hai.
:::

:::qa
Eldest ko put ke andar kyun nikalte ho, sirf removeEldestEntry se kyun nahi?
---
`removeEldestEntry` boolean return karta hai aur library eldest hataati hai. Is `put` ko string mein number chahiye, `"evict "` ke saath. `iterator().next()` ko `oldest` mein rakhna, phir `remove`, woh number deta hai. Nayi key abhi put hui hai, isliye recent end pe hai aur woh nahi nikalti. Check `put` ke baad chalta hai, jab size `cap + 1` ho sakta hai.
:::
