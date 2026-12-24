---
title: Maps
slug: maps
section: java-core
description: Map key se value tak jaata hai, aur same key par doosra put purani value badal deta hai.
tags: [hashmap, treemap, buckets]
template: concept
---

## Why it matters

Agar aap `"Meera 86"` jaisi list rakhein, to Meera ko dhoondhne ke liye poori list chalni padti hai. Map mein `get("Meera")` seedha key se jawab de deta hai, aur doosri baar `put("Meera", 90)` karne se nayi row nahi banti balki `86` ki jagah `90` update ho jata hai. Interview mein aapse buckets (array ke slots jahan hash ke hisaab se key rakhi jati hai), collision (jab do alag keys ek hi bucket mein gir jayein), load factor `0.75` (map kab resize hota hai), aur order rakhne wale maps ke baare mein poocha jata hai. Asli job mein ek fee table hoti hai jo code ko amount se map karti hai; wahi code dubara daalne par amount update hona chahiye, duplicate entry nahi banni chahiye.

## Definition

Map ek key ke neeche ek value store karta hai, aur `get(key)` us key ki value return karta hai (ya key na hone par `null`). Agar aap pehle se maujood key par dubara `put` karte ho, to nayi row nahi judti balki purani value badal jati hai.

Chhota example: Meera ke liye `86` put karo aur phir `90` put karo. `get("Meera")` `90` dega aur `size` `1` hi rahega; Rahul ko jodne par `size` `2` ho jayega.

## How it works

### Key aur value

`HashMap<String, Integer>` ek `String` key aur `Integer` value rakhta hai, jaisa angle brackets mein likha hota hai. `put("Meera", 86)` likhne par `86` apne aap `Integer` object mein box ho jata hai, aur `get` wahi `Integer` return karta hai. Replace ke baad print karne par `90` milta hai. Key maujood hai ya nahi, yeh check karne ke liye `containsKey` use hota hai, aur `getOrDefault("Aman", 0)` tab `0` deta hai jab Aman kabhi put hi na hua ho—is se aap `null` ko `int` mein unbox karne (jisse `NullPointerException` aata hai) se bach jate ho. `size()` sirf unique keys ginta hai, yeh nahi ki `put` kitni baar chala.

Map ki keys bhi set wala hi rule follow karti hain: `equals` aur `hashCode` aapas mein match hone chahiye. Map pehle `hashCode` se bucket dhoondhta hai aur phir `equals` se key check karta hai, isliye map mein daalne ke baad key ke fields kabhi mat badlo. Value zaroor badal sakti hai—bas usi key par dubara `put` kar do. `HashMap` mein `null` value rakh sakte hain, lekin gayab key aur stored `null` dono par `get` `null` hi deta hai; in dono mein farak `containsKey` batata hai (halanki in programs mein hum `null` store nahi karte).

### Buckets, load, aur trees

Andar se `HashMap` buckets ka ek array rakhta hai, aur key ka `hashCode` chunta hai ki woh kis bucket mein jayegi. Jab do alag keys ek hi bucket mein aa jayein to use collision kehte hain; bucket dono entries rakhta hai aur `get` `equals` ki madad se sahi entry nikalta hai. Modern Java mein agar kisi bucket ki chain bahut lambi ho jaaye, to woh ek tree mein badal jati hai taaki lookup har colliding key ko scan karne jitna slow na ho. Aapko woh tree dikhta nahi, bas `get` fast aur sahi rehta hai.

Default load factor `0.75` hota hai. Jab `size()` bucket array ki capacity ke lagbhag teen-chauthai (three-quarters) se aage badhta hai, to map ek bada array banata hai aur purani keys ko naye buckets mein rehash karta hai—bilkul waise hi jaise `ArrayList` apna array badhata hai. Yeh copy bahut kam baar hoti hai, isliye aam `put` fast rehta hai. `0.75` library ka chuna hua balance hai khali buckets aur lambi chains ke beech; in programs mein aap ise set nahi karte, par interview ke liye yeh number yaad rakhna zaroori hai.

### Kaun sa map

`HashMap` print order ki koi guarantee nahi deta, isliye poora `HashMap` print karke kisi fixed order ki ummeed mat rakho. `LinkedHashMap` insertion order mein chalta hai, aur `TreeMap` sorted key order mein. `Hashtable` ek purana map hai jo har call par lock lagata hai—single thread mein yeh lock sirf extra cost hai—aur yeh `null` keys ya values ko bhi mana karta hai. `ConcurrentHashMap` multiple threads ke liye bana hai, jise hum aage threads wale chapter mein padhenge; table mein iska naam isliye diya hai taaki aap purani aadat se `Hashtable` na chun lein.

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

Meera ki pehli value 86 hai. Teesra `put` wahi key use karta hai. Value 90 ho jati hai. `size` 3 nahi banta. Rahul doosri key hai. Aman kabhi put nahi hua. Isliye `containsKey` false hai. Default 0 hai. `get("Aman")` null hota. Us null ko int ki tarah jodna throw karta hai. `getOrDefault` fix hai jab gayab hona number hona chahiye.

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

`get` 2000 deta hai. Methods `HashMap` jaisi dikhti hain. Farak har call par lock hai, aur null key ka inkaar. Is program mein ek thread hai, isliye lock kuch nahi kharidta. Naya code `HashMap` use karta hai. `fee.put(null, 1)` throw karta hai. Woh call yahan nahi chalti.

Khud try karo. Meera 86 put karo, phir Meera 91, aur Rahul kabhi mat put karo. `get("Meera")`, `size`, aur `getOrDefault("Rahul", 0)` kya return karte hain?

:::answer
get 91 return karta hai, kyunki doosre put ne 86 badla. size 1 hai, kyunki ek key hai. getOrDefault 0 return karta hai, kyunki Rahul gayab hai aur 0 woh value hai jo aapne us case ke liye di. get("Rahul") null hota.
:::

## Common mistakes

- `HashMap` print karke put order ki ummeed.
- Same key ka doosra `put` row jodta hai, yeh galat hai. Woh value badalta hai.
- Gayab key ka `get` unbox karna. `containsKey` ya `getOrDefault` use karo.
- `put` ke baad key object badalna. Bucket phir galat hai.
- `Hashtable` isliye chunna kyunki naam safe lage. Ek thread par lock woh safety nahi jo chahiye.
- Aisi key type ke liye `TreeMap` jo abhi sort na ho sake.

## Summary

- **Key se value.** `put` rakhta hai. Same key value badalti hai. `size` keys ginta hai.
- **HashMap.** `hashCode` se buckets, collision ke andar `equals`, load factor 0.75, lambi chain tree ban sakti hai.
- **Order.** `LinkedHashMap` insertion hai. `TreeMap` sorted keys hai. `HashMap` dono ka pakka rule nahi deta.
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
bus phir lab, {bus=2000, lab=500} jab woh amounts hon. TreeMap keys ko unke sort se order karta hai, aur bus lab se pehle aata hai dictionary order mein. LinkedHashMap lab pehle print karta, kyunki wahi pehla put tha. HashMap dono lines ka pakka rule nahi deta.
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
HashMap buckets ka array rakhta hai. hashCode bucket chunta hai. Wahi bucket wali do keys collision hain, aur equals unme se chunta hai. Ek bucket ki lambi chain tree ban jati hai taaki lookup har colliding key na chale. Load factor 0.75 ka matlab map bucket array tab badhata hai jab size us array ka lagbhag teen chauthai ho, phir rehash. Woh copy kam hai, isliye aam put sasta rehta hai. Is chapter mein 0.75 tune nahi karte. Number bolna aana chahiye.
:::

:::qa
HashMap print karke entries kyun na dikhayein?
---
Print order contract ka hissa nahi. Contract yahan pakka rule hai. Do runs, ya do JDK, bus ko lab se pehle ya ulta print kar sakte hain. Jo test unme se ek line expect kare, woh galat hai chahe aaj pass ho. LinkedHashMap insertion order print karta hai. TreeMap key order print karta hai. Unhe tab use karo jab line hi point ho. HashMap tab jab sirf get aur containsKey maayne rakhein, aur wahi print karo.
:::

:::qa
Hashtable HashMap se alag kaise hai?
---
Hashtable har call synchronize karta hai aur null keys aur null values mana karta hai. HashMap lock nahi karta aur ek null key allow karta hai. Ek thread par lock sirf cost hai, isliye OldTable namuna hai, copy karne wali type nahi. ConcurrentHashMap baad ka map hai un threads ke liye jo use sach mein share karein. Naya code jo ek thread ho HashMap use karta hai, ya LinkedHashMap ya TreeMap jab order maayne rakhe.
:::

:::qa
Gayab key ka get khatarnak kyun ho sakta hai?
---
get null deta hai jab key kabhi put na hui ho, aur tab bhi jab stored value null ho. Us null ko int total mein unbox karna NullPointerException throw karta hai. containsKey batata hai key maujood hai. getOrDefault("Aman", 0) bina null ke 0 deta hai. MarkBook Aman ke liye false aur 0 print karta hai. Default tab use karo jab gayab hona number banna chahiye. containsKey tab jab null asli stored value ho jise gayab se milana galat ho.
:::
