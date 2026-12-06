---
title: "LRU cache"
slug: lru-cache
section: lld
description: "Capacity 2 pe get 1 key ko recent banata hai, isliye put 3 key 2 ko nikalta hai. Miss insert nahi karta."
tags: [lru, cache, lld]
---

## Introduction

LRU ka matlab least recently used hai. Jo key sabse purani use hui, woh pehle nikalti hai jab capacity full ho. Is lesson ki capacity 2 hai. put 1 A, put 2 B, get 1 A, phir put 3 C key 2 ko evict karta hai kyunki get ne 1 ko recent bana diya. get 2 miss hai. get 3 C hai. Doosra program capacity 1 pe dikhata hai ki get 9 miss insert nahi karta, aur put 5 key 4 ko nikalta hai. Yeh Uber ka live cache nahi hai. Keys lesson ke hain.

Structure LinkedHashMap hai access order true ke saath, taaki get aur put key ko end pe le jayein. Oldest iterator ki pehli key hai. Size cap se bada ho to us key ko hatao. Edge miss hai jo map mein row nahi banata. Edge doosra existing key ka refresh hai: put 1 dubara 1 ko recent karta hai, isliye agla naya key 2 ko nikalega, 1 ko nahi. Program woh refresh alag file mein nahi chalata. Paper pe woh trace likho. Null value ko miss se alag rakho, kyunki miss ka shabd tab bhi aata hai jab key absent ho.

## 1. Recent kya hai

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Recent kya hai
subtitle: Jaise Uber jo key abhi chhui dikhaye
nodes: Old | Touch | New
captions: front | get | end
pill: ok | focus
step: 1. Old | Front sabse purani key hai. | focus: 0
step: 2. Touch | get us key ko end pe le jata hai. | focus: 1
step: 3. New | put bhi nayi key ko end pe rakhta hai. | focus: 2
:::

Cache chhoti memory hai jo baar baar wahi key jaldi de. Capacity fixed hai, list nahi badhti. LRU nikalne ka rule hai, random nahi. Yeh Uber ke trip cache ka size nahi hai. Capacity 2 isliye hai taaki teesra put kisi ko nikale. Capacity 100 pe eviction dry run mein nahi dikhegi.

### 1.1 Order

:::steps
title: Order
subtitle: Jaise Uber aur Order
nodes: Old | Touch | New
captions: front | get | end
pill: ok | focus
step: 1. Old | Front sabse purani key hai. | focus: 0
step: 2. Touch | get us key ko end pe le jata hai. | focus: 1
step: 3. New | put bhi nayi key ko end pe rakhta hai. | focus: 2
:::

Dry run order: put 1 ke baad list sirf 1 hai. put 2 ke baad list 1, 2 hai, 1 older hai. get 1 list ko 2, 1 bana deta hai, 2 older ho gayi. put 3 list 2, 1, 3 banati hai phir size 3 hai, cap 2 hai, front 2 nikalta hai. Bacha 1, 3. Edge get ke bina put 3. Tab order 1, 2 rehta, front 1 nikalta, 2 bacha. Program get karta hai isliye 2 nikalta hai, 1 nahi. Uber jaisi app recent trip rakhna chahegi. Lesson keys 1, 2, 3 hain.

Front aur end ko ulta mat socho. Dry run evict 2 isliye hai kyunki 2 front pe thi get ke baad. Edge end ko oldest maan lena. Phir aap 1 ya 3 ko nikaloge aur output evict 2 se match nahi karega. Interview mein line draw karo: left oldest, right newest. get aur put right side pe le jaate hain. Remove left side se hota hai. Uber ka real cache left-right na ho, idea wahi hai.

### 1.2 Cap

:::steps
title: Cap
subtitle: Jaise Uber aur Cap
nodes: Size | Cap | Drop
captions: 3 | 2 | evict
pill: ok | focus
step: 1. Size | put ke baad size dekho. | focus: 0
step: 2. Cap | Cap 2 hai. | focus: 1
step: 3. Drop | Size bada ho to ek key hatao. | focus: 2
:::

Evict put ke baad hota hai, get pe nahi. Dry run get 1 size nahi badhata. put 3 size 3 karta hai, phir ek hata kar 2 karta hai. Edge get pe evict kar dena. Get sirf order badalta hai. Capacity check put ka kaam hai. Uber jaisi app memory limit put pe sochti hai. Lesson bhi wahi karta hai. Line put 3 evict 2 isi order ko kehti hai: pehle put, phir evict.

Cap 0 ya negative version one mein nahi hai. Dry run cap 2 aur cap 1 positive hain. Edge cap 0. Har put turant evict karega aur cache hamesha khali rahegi. Bolo reject a non-positive cap before any put. Program assume karta hai cap kam se kam 1 hai. Uber ka real cap yahan guess nahi hai. 2 lesson ka choice hai taaki teesra put dikhe.

## 2. Get aur put

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Get aur put
subtitle: Jaise Uber evict 2 after get 1 dikhaye
nodes: Put | Get | Evict
captions: 1 and 2 | touch 1 | drop 2
pill: ok | focus
step: 1. Put | 1 aur 2 andar aate hain. | focus: 0
step: 2. Get | get 1 value A deta hai aur 1 ko recent karta hai. | focus: 1
step: 3. Evict | put 3 key 2 ko nikalta hai. | focus: 2
:::

LruTrace chhe lines print karta hai: put 1, put 2, get 1 A, put 3 evict 2, get 2 miss, get 3 C. Capacity 2 hai. Yeh Uber ka metric dashboard nahi hai, kyunki keys lesson ke hain. Chhe lines poora LRU story hain: insert, touch, evict, miss, hit. Isse chhota trace eviction chhupa deta hai.

### 2.1 Chhe lines

:::steps
title: Chhe lines
subtitle: Jaise Uber aur Chhe lines
nodes: Put | Get | Evict
captions: 1 and 2 | touch 1 | drop 2
pill: ok | focus
step: 1. Put | 1 aur 2 andar aate hain. | focus: 0
step: 2. Get | get 1 value A deta hai aur 1 ko recent karta hai. | focus: 1
step: 3. Evict | put 3 key 2 ko nikalta hai. | focus: 2
:::

Dry run output ke saath order likho. put 1: list 1. put 2: list 1, 2. get 1 A: value A, list 2, 1. put 3 evict 2: list 1, 3. get 2 miss: 2 gayab. get 3 C: 3 ab bhi hai. Edge get 1 ko hata dena. Tab put 3 evict 1 hoga, kyunki 1 front pe hogi. Program get karta hai, isliye expected evict 2 hai. Line change karoge to galat rule prove hoga. Uber jaisi app hit rate alag metric hai. Lesson hit ko value A se dikhata hai.

Value string hai, key int hai. Dry run A, B, C values hain, keys 1, 2, 3. Edge key aur value ko ulta print karna, jaise put A evict B. Expected keys pe hai. Interview mein bolo key decides order, value is what get returns. Dono ko ek number mat banao. Uber ka real id string ho sakta hai. Lesson int keys isliye hain taaki order chhota dikhe.

Yeh LRU cache capacity 2 pe get 1 ke baad put 3 se key 2 nikalta hai.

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

### 2.2 Refresh

:::steps
title: Refresh
subtitle: Jaise Uber aur Refresh
nodes: Again | Front | Who
captions: put 1 | key 2 | not 1
pill: ok | focus
step: 1. Again | put 1 dubara 1 ko end pe le jata hai. | focus: 0
step: 2. Front | 2 front pe reh jati hai. | focus: 1
step: 3. Who | Agla naya key 2 ko nikalega. | focus: 2
:::

Paper refresh: capacity 2. put 1, put 2, put 1 again. List 2, 1 hoti hai, size ab bhi 2 hai, evict nahi, kyunki key nayi nahi thi. Phir put 3 evict 2. Dry run program yeh put 1 again nahi karta. Woh get 1 se refresh dikhata hai, jo same move hai. Edge refresh ko naya insert samajhna aur size 3 gina dena. Existing key size nahi badhati. Uber jaisi app same trip id dubara aane pe naya row nahi banati. Lesson bhi update hai, duplicate nahi.

get missing key ko end pe nahi le jata, kyunki key hai hi nahi. Dry run get 2 miss ke baad list 1, 3 rehti hai, 2 wapas nahi aati. Edge miss pe key insert kar dena value null ke saath. Phir agla put us null ko evict karega aur asli data reh jayega ya nahi, confusion. Miss means absent. Insert sirf put karta hai. Interview mein yeh do verbs alag rakho.

## 3. Miss

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Miss
subtitle: Jaise Uber get 9 insert nahi karta dikhaye
nodes: Ask | Miss | Same
captions: key 9 | no row | size 0
pill: ok | focus
step: 1. Ask | get 9 tab hai jab map khali hai. | focus: 0
step: 2. Miss | Value null hai, shabd miss hai. | focus: 1
step: 3. Same | Size 0 rehta hai. | focus: 2
:::

LruMiss paanch lines print karta hai: get 9 miss, put 4, put 5 evict 4, get 4 miss, get 5 E. Capacity 1 hai. Yeh Uber ka negative test nahi hai. Paanch lines yeh dikhati hain ki miss khali hai aur cap 1 pe doosra put pehle key ko hata deta hai.

### 3.1 Khaali get

:::steps
title: Khaali get
subtitle: Jaise Uber aur Khaali get
nodes: Ask | Miss | Same
captions: key 9 | no row | size 0
pill: ok | focus
step: 1. Ask | get 9 tab hai jab map khali hai. | focus: 0
step: 2. Miss | Value null hai, shabd miss hai. | focus: 1
step: 3. Same | Size 0 rehta hai. | focus: 2
:::

Dry run ki pehli line get 9 miss hai. Map khali thi, get ne put nahi kiya. Phir put 4 size 1 karta hai, koi evict nahi kyunki size cap ke barabar hai, bada nahi. put 5 size 2 karta hai, cap 1, evict 4. get 4 miss. get 5 E. Edge pehli miss ke baad size 1 gina dena. Galat. Miss size nahi badalti. Uber jaisi app absent trip ko cache mein nahi likhti. Lesson bhi nahi.

Cap 1 ka matlab ek hi key zinda rehti hai. Dry run put 4 ke baad sirf 4 hai, put 5 ke baad sirf 5. Edge dono ko rakh lena. Phir capacity jhoot hai. Line put 5 evict 4 is jhoot ko rokne ke liye hai. get 4 miss confirm karta hai 4 gayab hai. Sirf evict line kaafi nahi, kyunki print jhoot bol sakta hai aur map mein 4 reh sakti hai. Doosra get proof hai.

Yeh program dikhata hai ki miss insert nahi karta aur capacity 1 pe doosra put pehli key nikalta hai.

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

### 3.2 Null value

:::steps
title: Null value
subtitle: Jaise Uber aur Null value
nodes: Absent | Stored | Word
captions: miss | not used | separate
pill: ok | focus
step: 1. Absent | Key na ho to miss. | focus: 0
step: 2. Stored | Is lesson mein value null store nahi hoti. | focus: 1
step: 3. Word | Miss sirf absent ke liye hai. | focus: 2
:::

Java map get missing pe null deta hai, stored null pe bhi null de sakta hai. Dry run miss tab print hota hai jab get null de. Edge yeh hai ki hum null value allow kar dein. Phir stored null aur absent ek jaise dikhenge. Version one values A, B, C, D, E hain, null nahi. Bolo this cache does not store null. Agar null value chahiye to containsKey alag se use karo. Uber ka payload null ho sakta hai. Lesson strings non-null hain.

D aur E names hain, capacity se related nahi. Dry run put 4 D aur put 5 E. Edge value ko capacity samajh lena. Capacity field hai, value nahi. Interview mein alag bolo. Uber jaisi app value ko object rakhegi. Lesson ek letter rakhta hai taaki line chhoti rahe. Letter badloge to expected badlega.

## 4. TTL nahi

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: TTL nahi
subtitle: Jaise Uber time version two dikhaye
nodes: Touch | Clock | Wait
captions: get | not here | version two
pill: ok | focus
step: 1. Touch | get aur put touch hain. | focus: 0
step: 2. Clock | Wall clock is trace mein nahi. | focus: 1
step: 3. Wait | TTL ka naam baad mein. | focus: 2
:::

Time based expiry version two hai. Dry run mein koi clock nahi, isliye koi second count nahi hai. Evict sirf capacity se hota hai jab size cap se badi ho. Uber jaisi app TTL rakh sakti hai. Lesson clock guess nahi karta. Pehle order sahi hai: oldest by touch, not oldest by wall clock. Touch get aur put se aata hai.

### 4.1 Touch, clock nahi

:::steps
title: Touch, clock nahi
subtitle: Jaise Uber aur Touch, clock nahi
nodes: Touch | Clock | Wait
captions: get | not here | version two
pill: ok | focus
step: 1. Touch | get aur put touch hain. | focus: 0
step: 2. Clock | Wall clock is trace mein nahi. | focus: 1
step: 3. Wait | TTL ka naam baad mein. | focus: 2
:::

Paper pe socho key 1 paanch minute purani hai aur abhi get hui. LRU use newest maanta hai, time purani hone ke bawajood. Dry run get 1 isi liye 1 ko bachata hai. Edge time se nikal dena kyunki insert purana tha. Woh LRU nahi, FIFO hai. FIFO get se order nahi badalta. Interview mein bolo if get does not change who leaves, it is not LRU. Uber ki real policy mix ho sakti hai. Lesson pure LRU hai.

Thread safety version two hai. Dry run ek thread hai. Edge do threads ek saath put karein. LinkedHashMap akela safe nahi. Bolo a concurrent cache is a later chapter. Abhi order ki lines match karo. Lock laga kar trace ko complicate mat karo. Uber jaisi app concurrent hai. Lesson sequential hai taaki evict 2 saaf dikhe.

### 4.2 Close

:::steps
title: Close
subtitle: Jaise Uber aur Close
nodes: Trace | Miss | Later
captions: evict 2 | get 9 | no clock
pill: ok | focus
step: 1. Trace | get 1 ke baad evict 2 bolo. | focus: 0
step: 2. Miss | get 9 miss size nahi badalta. | focus: 1
step: 3. Later | TTL aur threads version two hain. | focus: 2
:::

Close script. put 1, put 2, get 1 A, put 3 evict 2, get 2 miss, get 3 C. Phir get 9 miss, put 4, put 5 evict 4, get 4 miss, get 5 E. Dry run yahi hai. Edge refresh existing key, aur FIFO jahan get order na badle. Uber ka cache size mat guess karo. Capacity 2 aur 1 lesson ke hain.

Agla chapter board game hai, cache nahi. Key 2 ko square mat bana dena, kyunki yahan 2 ek cache key hai. Evict ka matlab wahan jump nahi hai. Har problem apna verb rakhti hai. Expected lines roughly same nahi hoti. Miss ko snake mat kehna. Naya board, naya trace, purani lines yahan khatam.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: After get 1, put 3 evicts key 2, not key 1. | get 1 ke baad put 3 key 2 nikalta hai.
line: get 2 is a miss, and get 3 still returns C. | get 2 miss hai, get 3 C hai.
line: A miss does not insert. get 9 leaves the size at 0. | Miss insert nahi karta. get 9 size 0.
line: At capacity 1, put 5 evicts 4, and get 4 is a miss. | Cap 1 pe put 5 key 4 nikalta hai.
line: Putting an existing key again updates order and does not grow size. | Dobara put size nahi badhata.
line: If get does not change who leaves, the cache is not LRU. | get se order na badle to LRU nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Recent kya hai.** Dry run order: put 1 ke baad list sirf 1 hai. put 2 ke baad list 1, 2 hai, 1 older hai. get 1 list ko 2, 1 bana deta hai, 2 older ho gayi. put 3 list 2, 1, 3 banati hai phir size 3 hai, cap 2 hai, front 2 nikalta hai. Bacha 1, 3. Edge get ke bina put 3. Tab order 1, 2 rehta, front 1 nikalta, 2 bacha. Program get karta hai isliye 2 nikalta hai, 1 nahi. Uber jaisi app recent trip rakhna chahegi. Lesson keys 1, 2, 3 hain.
- **2. Get aur put.** Dry run output ke saath order likho. put 1: list 1. put 2: list 1, 2. get 1 A: value A, list 2, 1. put 3 evict 2: list 1, 3. get 2 miss: 2 gayab. get 3 C: 3 ab bhi hai. Edge get 1 ko hata dena. Tab put 3 evict 1 hoga, kyunki 1 front pe hogi. Program get karta hai, isliye expected evict 2 hai. Line change karoge to galat rule prove hoga. Uber jaisi app hit rate alag metric hai. Lesson hit ko value A se dikhata hai.
- **3. Miss.** Dry run ki pehli line get 9 miss hai. Map khali thi, get ne put nahi kiya. Phir put 4 size 1 karta hai, koi evict nahi kyunki size cap ke barabar hai, bada nahi. put 5 size 2 karta hai, cap 1, evict 4. get 4 miss. get 5 E. Edge pehli miss ke baad size 1 gina dena. Galat. Miss size nahi badalti. Uber jaisi app absent trip ko cache mein nahi likhti. Lesson bhi nahi.
- **4. TTL nahi.** Paper pe socho key 1 paanch minute purani hai aur abhi get hui. LRU use newest maanta hai, time purani hone ke bawajood. Dry run get 1 isi liye 1 ko bachata hai. Edge time se nikal dena kyunki insert purana tha. Woh LRU nahi, FIFO hai. FIFO get se order nahi badalta. Interview mein bolo if get does not change who leaves, it is not LRU. Uber ki real policy mix ho sakti hai. Lesson pure LRU hai.

## Practice Questions

1. Capacity 2 pe put 3 kisko nikalta hai?

:::answer
**Jawab:** Key 2, kyunki get 1 ne 1 ko recent bana diya.

1. put 1, put 2 likho.
2. get 1 se order 2, 1 karo.
3. put 3 pe front 2 hatao.
4. get 2 miss aur get 3 C likho.

**Edges:** Bina get ke evict 1 hota.
:::

2. get 9 miss size ko kya karta hai?

:::answer
**Jawab:** Kuch nahi. Size 0 rehta hai. Insert sirf put karta hai.

1. Khali map pe get 9 karo.
2. miss likho.
3. Size 0 rakho.
4. put 4 se pehli entry banao.

**Edges:** Miss pe null value insert karoge to absent aur stored ek ho jayenge.
:::

3. Cap 1 pe doosra put kya karta hai?

:::answer
**Jawab:** put 5 evict 4. get 4 miss. get 5 E.

1. put 4 ke baad size 1.
2. put 5 size 2 karta hai.
3. Front 4 hatao.
4. get 4 se proof lo.

**Edges:** Sirf evict print kaafi nahi, get se gayab confirm karo.
:::

4. Existing key dubara put pe size kyun nahi badhti?

:::answer
**Jawab:** Woh update hai. List mein jagah badalti hai, naya row nahi.

1. put 1, put 2 karo.
2. put 1 again se order 2, 1 karo.
3. Size 2 rakho.
4. put 3 se 2 nikalega.

**Edges:** Refresh ko naya insert ginnoge to galat evict hoga.
:::

5. LRU aur FIFO ka farq kya hai?

:::answer
**Jawab:** LRU get se order badalta hai. FIFO nahi badalta.

1. get 1 ke baad 2 ko older kaho.
2. Agar 1 older rahe to woh FIFO hai.
3. Evict usi hisaab se bolo.
4. Clock ko TTL version two rakho.

**Edges:** Insert time se nikalna LRU nahi hai.
:::

6. Cap 0 kyun nahi chalate?

:::answer
**Jawab:** Har put turant nikal jayega. Cache khali rahegi. Cap kam se kam 1 hai.

1. Cap 2 aur 1 positive hain.
2. 0 ko reject bolo.
3. Put se pehle check karo.
4. Lesson cap guess mat karo.

**Edges:** Non-positive cap eviction ko bekaar bana deta hai.
:::

## Assignment

Capacity 2 ki cache likho. put 1, put 2, get 1, put 3 pe evict 2 aaye, get 2 miss ho aur get 3 value de. Alag capacity 1 pe get 9 miss size na badle, aur put 5 key 4 ko nikale. Miss pe insert mat karo. TTL mat lagana. Keyboard se mat padho. Public class file jaisi ho. Yeh Uber ka cache nahi hai.

## Q&A

:::qa
LRU trace capacity 2 pe kya hai?
---
put 1, put 2, get 1 A, put 3 evict 2, get 2 miss, get 3 C. get ne 1 ko recent banaya, isliye 2 oldest bani.

Bina get ke evict 1 hota. Yeh Uber ka dashboard nahi hai. Keys lesson ke hain.
:::

:::qa
Miss insert kyun nahi karta?
---
get 9 khali map pe miss hai aur size 0 rehti hai. Insert put ka kaam hai. Miss pe null value daaloge to absent aur stored ek dikhenge.

Version one null value store nahi karta. Values A se E tak hain.
:::

:::qa
Cap 1 ka trace kya hai?
---
get 9 miss, put 4, put 5 evict 4, get 4 miss, get 5 E. Doosra get proof hai ki 4 sach mein gayab hai.

Sirf evict line jhoot ho sakti hai agar map mein key reh jaye. get se confirm karo.
:::

:::qa
Existing key dubara put karne se kya hota hai?
---
Size nahi badhti. Key end pe chali jati hai. put 1, put 2, put 1 again ke baad list 2, 1 hai. put 3 evict 2 karega.

Program yeh refresh get se dikhata hai. Paper wala put same move hai. Duplicate row mat banao.
:::

:::qa
FIFO se LRU kaise alag hai?
---
FIFO get se order nahi badalta. LRU badalta hai. get 1 ke baad 2 oldest honi chahiye, 1 nahi.

Agar get ke baad bhi 1 nikle to woh FIFO hai. TTL clock version two hai. Lesson touch se oldest nikalta hai.
:::

:::qa
Concurrency is chapter mein kyun nahi?
---
Do threads put karein to LinkedHashMap akela safe nahi. Dry run ek thread hai taaki evict 2 saaf dikhe.

Lock laga kar trace mat bigado. Concurrent cache baad ka chapter hai. Uber real mein concurrent hai. Lesson sequential hai.
:::

