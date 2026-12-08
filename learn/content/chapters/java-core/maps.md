---
title: Maps
slug: maps
section: java-core
description: Map key se value tak jaata hai. HashMap key ko hash karta hai. LinkedHashMap insertion rakhta hai. TreeMap keys sort karta hai. Same key ka put value badalta hai.
tags: [hashmap, treemap, buckets]
template: concept
---

## Why it matters

"Meera 86" ki list Meera dhoondhne ke liye walk karti hai. Map `get("Meera")` key se jawab deta hai. Meera ka doosra `put` nayi row nahi jodta. Woh 86 ko 90 se badalta hai. Interviewer buckets chahta hai, collision kya hai, load factor 0.75 kyun hai, aur kaun sa map order rakhta hai. Asli job mein fee table code se amount tak, jahan code dubara likhna amount update kare, duplicate na banaye.

## Definition

Map value ko key ke neeche rakhta hai. `get` us key ki value deta hai, ya null jab key gayab ho. Jo `put` pehle se maujood key pe ho, value badal deta hai.

Hostel ke pigeonhole socho. Room number key hai. Khat value hai. Room 12 ke do khat room 12 dubara nahi banate. Naya khat us hole mein purane ki jagah leta hai.

Chhota example: Meera 86 put karo, phir Meera 90. `get("Meera")` 90 hai, aur agar wahi akeli key ho to `size` 1 rehta hai. Rahul ke saath `size` 2 hai.

## How it works

### Key aur value

`HashMap<String, Integer>` string key aur `Integer` value rakhta hai. Brackets dono ka naam lete hain. `put("Meera", 86)` 86 ko box karta hai. `get` `Integer` return karta hai, aur replace ke baad print 90 dikhata hai. `containsKey` key ke baare mein poochta hai. `getOrDefault("Aman", 0)` 0 deta hai jab Aman kabhi put na hua ho, taaki null unbox na ho. `size` keys ginta hai, yeh nahi ki `put` kitni baar chala. 

Key wahi contract use karti hai jo set ka hai. `equals` aur `hashCode` milne chahiye, kyunki map bucket hash se dhoondhta hai aur phir `equals` check karta hai. Map mein aane ke baad key ke fields mat badlo. Value badal sakti hai. Same key ka `put` use badalta hai. `HashMap` mein null value allowed hai. Gayab key aur stored null dono `get` ko null dete hain. `containsKey` unhe alag karta hai. Yeh programs null store nahi karte.

### Buckets, load, aur trees

`HashMap` buckets ka array rakhta hai. Key ka `hashCode` bucket chunta hai. Do alag keys wahi bucket chun sakti hain. Woh collision hai. Bucket phir dono rakhta hai, aur `get` `equals` se chunta hai. Jab bucket ki chain lambi ho, modern Java us chain ko tree bana deta hai taaki lookup har colliding key ki walk na ban jaaye. Aap tree nahi dekhte. Aap dekhte ho ki `get` imaan daar rehta hai.

Default load factor 0.75 hai. Jab `size` bucket array ka lagbhag teen chhothai paar kare, map bada array banata hai aur rehash karta hai. Yahi idea `ArrayList` ki growth ka hai: copy kam baar, taaki aam `put` sasta rahe. 0.75 woh balance hai jo library ne khali buckets aur lambi chains ke beech chuna. In programs mein aap use set nahi karte. Number jaanna interview ka jawab hai.

### Kaun sa map

`HashMap` iteration order ka vaada nahi karta. Use expected line ki tarah print mat karo. `LinkedHashMap` insertion order mein chalta hai. `TreeMap` key order mein chalta hai. `Hashtable` purana synchronized map hai. Ek thread ko lock nahi chahiye, aur woh null keys aur null values mana karta hai. `ConcurrentHashMap` woh map hai jo do threads share kar sakein. Threads aage ka chapter hai. Table ise isliye naam leti hai taaki aap aadat se `Hashtable` na chuno.

| | HashMap | LinkedHashMap | TreeMap | Hashtable | ConcurrentHashMap |
| --- | --- | --- | --- | --- | --- |
| Kya hai | Hash table | Hash table aur insertion order | Sorted keys | Purana locked map | Concurrent use ka map |
| Syntax | `new HashMap<String, Integer>()` | `new LinkedHashMap<String, Integer>()` | `new TreeMap<String, Integer>()` | `new Hashtable<String, Integer>()` | baad mein, threads ke saath |
| Kab use karo | Key se value, order maayne na rakhe | Pairs put order mein print karoge | Keys A se Z padhoge | Naye code mein lagbhag kabhi nahi | Threads share karein, baad mein |
| Speed ya memory | Expected constant get | Thoda zyada, links ke liye | Size ka log | Constant, aur lock | Concurrent gets ke liye |
| Common pitfall | Print karke order stable maan lena | Jab order na padho tab use karna | Key jo sort na ho | Null key, jo yeh mana kare | Threads se pehle use karna |

Kaun sa chunoon? Lookup ke liye `HashMap`. Jab print order put order ho, `LinkedHashMap`. Jab keys sorted hon, `TreeMap`. `Hashtable` aur `ConcurrentHashMap` tab tak chhodo jab tak asli lock ya asli threads na hon. Ek desk thread `HashMap` use karti hai.

## Example

Meera ke marks badlo. Chaar lines guess karo. Map khud print nahi hota.

```java MarkBook.java run
import java.util.HashMap;

public class MarkBook {
    public static void main(String[] args) {
        // the second put of Meera replaces 86
        HashMap<String, Integer> marks = new HashMap<String, Integer>();
        marks.put("Meera", 86);
        marks.put("Rahul", 71);
        marks.put("Meera", 90);
        System.out.println(marks.get("Meera"));
        System.out.println(marks.size());
        System.out.println(marks.containsKey("Aman"));
        System.out.println(marks.getOrDefault("Aman", 0));
    }
}
```

**Expected output**

```output
90
2
false
0
```

Meera ki pehli value 86 hai. Teesra `put` wahi key use karta hai, isliye value 90 ho jati hai aur `size` 3 nahi banta. Rahul doosri key hai. Aman kabhi put nahi hua, isliye `containsKey` false hai aur default 0 hai. `get("Aman")` null hota. Us null ko int ki tarah jodna throw karta. `getOrDefault` fix hai jab gayab hona number hona chahiye.

Insertion order. Line guess karo.

```java FeeOrder.java run
import java.util.LinkedHashMap;

public class FeeOrder {
    public static void main(String[] args) {
        // iteration follows the first put of each key
        LinkedHashMap<String, Integer> fee = new LinkedHashMap<String, Integer>();
        fee.put("bus", 2000);
        fee.put("lab", 500);
        System.out.println(fee);
    }
}
```

**Expected output**

```output
{bus=2000, lab=500}
```

Bus pehle put hua, isliye pehle print hota hai. `HashMap` ki print unhe ulta kar sakti hai. Yeh program `LinkedHashMap` use karta hai kyunki line expected output ka hissa hai.

Key order. Lab pehle put hua. Line guess karo.

```java FeeSort.java run
import java.util.TreeMap;

public class FeeSort {
    public static void main(String[] args) {
        // keys print in sort order, not put order
        TreeMap<String, Integer> fee = new TreeMap<String, Integer>();
        fee.put("lab", 500);
        fee.put("bus", 2000);
        System.out.println(fee);
    }
}
```

**Expected output**

```output
{bus=2000, lab=500}
```

`bus` `lab` se pehle sort hota hai. Put ka order maayne nahi rakhta. String keys pehle se compare karti hain. Jo key type compare na kar sake, woh abhi yahan nahi.

Ek `Hashtable` get, taaki purani type sirf naam na rahe. Line guess karo.

```java OldTable.java run
import java.util.Hashtable;

public class OldTable {
    public static void main(String[] args) {
        // one thread does not need the lock; get still works
        Hashtable<String, Integer> fee = new Hashtable<String, Integer>();
        fee.put("bus", 2000);
        System.out.println(fee.get("bus"));
    }
}
```

**Expected output**

```output
2000
```

`get` 2000 deta hai. Methods `HashMap` jaisi dikhti hain. Farak har call pe lock hai, aur null key ka inkaar. Is program mein ek thread hai, isliye lock kuch nahi kharidta. Naya code `HashMap` use karta hai. `fee.put(null, 1)` throw karta. Woh call nahi chalti.

Khud try karo. Meera 86 put karo, phir Meera 91, aur Rahul kabhi mat put karo. `get("Meera")`, `size`, aur `getOrDefault("Rahul", 0)` kya return karte hain?

:::answer
get 91 return karta hai, kyunki doosre put ne 86 badla. size 1 hai, kyunki ek key hai. getOrDefault 0 return karta hai, kyunki Rahul gayab hai aur 0 woh value hai jo aapne us case ke liye di. get("Rahul") null hota.
:::

## Common mistakes

- `HashMap` print karke put order ki ummeed.
- Sochna ki same key ka doosra `put` row jodta hai. Woh value badalta hai.
- Gayab key ka `get` unbox karna. `containsKey` ya `getOrDefault` use karo.
- `put` ke baad key object badalna. Bucket phir galat hai.
- `Hashtable` isliye chunna kyunki naam safe lage. Ek thread pe lock woh safety nahi jo chahiye.
- Aisi key type ke liye `TreeMap` jo abhi sort na ho sake.

## Summary

- **Key se value.** `put` rakhta hai. Same key badalti hai. `size` keys ginta hai.
- **HashMap.** `hashCode` se buckets, collision ke andar `equals`, load factor 0.75, lambi chain tree ban sakti hai.
- **Order.** `LinkedHashMap` insertion hai. `TreeMap` sorted keys hai. `HashMap` dono ka vaada nahi karta.
- **Gayab.** `getOrDefault` null unbox se bachata hai. `containsKey` gayab key ko stored null se alag karta hai.
- **Purane maps.** `Hashtable` locked hai aur null mana karta hai. `ConcurrentHashMap` threads ka intezaar karta hai.

Aage `Collections` us list ko sort, reverse, aur search karta hai jo aap pehle se bana chuke ho. Woh list ki jagah nahi leta.

## Practice

1. Meera 86, Rahul 71, phir Meera 90 put karo. `get("Meera")` aur `size` kya return karte hain?

:::answer
get 90 return karta hai. Teesre put ne key Meera use ki aur 86 badla. size 2 hai, Meera aur Rahul. Pairs ki list dono Meera rows rakhti. Map har key ki ek value rakhta hai.
:::

2. `TreeMap` lab phir bus put karta hai. Keys ka printed order kya hai, aur yeh put order kyun nahi?

:::answer
bus phir lab, {bus=2000, lab=500} jab woh amounts hon. TreeMap keys ko unke sort se order karta hai, aur bus lab se pehle aata hai dictionary order mein. LinkedHashMap lab pehle print karta, kyunki wahi pehla put tha. HashMap dono lines ka vaada nahi karta.
:::

## Interview Q&A

:::qa
Same key do baar put karo to kya hota hai?
---
Value badal jati hai aur size wahi rehta hai. MarkBook Meera 86 put karta hai aur baad mein Meera 90. get 90 deta hai. size 2 sirf isliye hai kyunki Rahul doosri key hai. List dono Meera rows rakhti aur aapko dhoondhna padta. Map ka kaam har key ki ek value hai. put purani value return karta hai, jo yeh programs chhod dete hain. Nayi value wahi hai jo get dekhta hai.
:::

:::qa
Bucket, collision, aur load factor kya hain?
---
HashMap buckets ka array rakhta hai. hashCode bucket chunta hai. Wahi bucket wali do keys collision hain, aur equals unme se chunta hai. Ek bucket ki lambi chain tree ban jati hai taaki lookup har colliding key na chale. Load factor 0.75 ka matlab map bucket array tab badhata hai jab size us array ka lagbhag teen chhothai ho, phir rehash. Woh copy kam hai, isliye aam put sasta rehta hai. Is chapter mein 0.75 tune nahi karte. Number bolna aana chahiye.
:::

:::qa
HashMap print karke entries kyun na dikhayein?
---
Iteration order contract ka hissa nahi. Do runs, ya do JDK, bus ko lab se pehle ya ulta print kar sakte hain. Jo test unme se ek line expect kare, woh galat hai chahe aaj pass ho. LinkedHashMap insertion order print karta hai. TreeMap key order print karta hai. Unhe tab use karo jab line hi point ho. HashMap tab jab sirf get aur containsKey maayne rakhein, aur wahi print karo.
:::

:::qa
Hashtable HashMap se alag kaise hai?
---
Hashtable har call synchronize karta hai aur null keys aur null values mana karta hai. HashMap lock nahi karta aur ek null key allow karta hai. Ek thread pe lock sirf cost hai, isliye OldTable namuna hai, copy karne wali type nahi. ConcurrentHashMap baad ka map hai un threads ke liye jo use sach mein share karein. Naya code jo ek thread ho HashMap use karta hai, ya LinkedHashMap ya TreeMap jab order maayne rakhe.
:::

:::qa
Gayab key ka get khatarnak kyun ho sakta hai?
---
get null deta hai jab key kabhi put na hui ho, aur tab bhi jab stored value null ho. Us null ko int total mein unbox karna NullPointerException throw karta hai. containsKey batata hai key maujood hai. getOrDefault("Aman", 0) bina null ke 0 deta hai. MarkBook Aman ke liye false aur 0 print karta hai. Default tab use karo jab gayab hona number banna chahiye. containsKey tab jab null asli stored value ho jise gayab se milana galat ho.
:::
