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

Pehle `HashMap` mein Meera ke marks update karke dekhte hain. Chaar output lines guess karein (map khud print nahi kiya gaya hai).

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

Meera ki pehli value `86` hai, aur teesra `put` usi `"Meera"` key par `86` ko `90` se badal deta hai, isliye `size()` `2` hi rehta hai (Meera aur Rahul ke liye). Kyunki `"Aman"` kabhi put nahi hua, `containsKey("Aman")` `false` deta hai aur `getOrDefault("Aman", 0)` safe tareeke se `0` return karta hai. Seedha `get("Aman")` call karne par `null` milta, jise `int` mein unbox karne par `NullPointerException` aata—isliye jab missing key ke liye default number chahiye ho toh `getOrDefault` sahi tareeka hai.

Agla example `LinkedHashMap` ka hai, jo insertion order banaye rakhta hai. Output line guess karein.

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

Kyunki `"bus"` pehle put hua tha, isliye woh pehle print hota hai. `HashMap` inhe kisi bhi order mein print kar sakta tha, isliye predictable output line ke liye yeh program `LinkedHashMap` use karta hai.

Iske ulta, `TreeMap` keys ko sort karke rakhta hai, bhale hi `"lab"` pehle put kiya gaya ho. Output line guess karein.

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

`"bus"` alphabetically `"lab"` se pehle aata hai, chahe put order kuch bhi ho. `String` keys pehle se compare karna jaanti hain, jabki bina comparison rule wali custom key class ko `TreeMap` mein nahi rakha ja sakta.

Aakhir mein purani `Hashtable` ka ek example dekhein. Output line guess karein.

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

`get("bus")` `2000` deta hai aur iske methods `HashMap` jaise hi dikhte hain, bas farak yeh hai ki `Hashtable` har call par lock lagata hai aur `null` key mana karta hai (`fee.put(null, 1)` exception throw karega). Single thread par us lock ka koi fayda nahi hota, isliye naye single-threaded code mein hamesha `HashMap` use karein.

Khud try karo: `"Meera"` `86` put karein, phir `"Meera"` `91`, aur `"Rahul"` kabhi put na karein. `get("Meera")`, `size()`, aur `getOrDefault("Rahul", 0)` kya return karenge?

:::answer
`get("Meera")` `91` return karega kyunki doosre `put` ne `86` ko replace kar diya. `size()` `1` hoga kyunki sirf ek key hai, aur `getOrDefault("Rahul", 0)` `0` return karega kyunki `"Rahul"` maujood nahi hai (`get("Rahul")` `null` deta).
:::

## Common mistakes

- `HashMap` print karke insertion order ki ummeed karna.
- Yeh samajhna ki same key par doosra `put` nayi row jodta hai—woh purani value ko replace karta hai.
- Gayab key ke `get` ko seedha `int` mein unbox karna, jabki `containsKey` ya `getOrDefault` use karna chahiye.
- `put` karne ke baad key object ko badalna, jisse woh galat hash bucket mein phans jata hai.
- Sirf naam safe lagne ki wajah se `Hashtable` chunna—single thread par iska lock time kharab karta hai, aur multi-threaded code ke liye `ConcurrentHashMap` behtar hai.
- Bina comparison rule wali key type ko `TreeMap` mein daalna.

## Summary

- **Key se value:** `put` entry store karta hai, same key purani value replace karti hai, aur `size()` unique keys ginta hai.
- **HashMap:** `hashCode` se bucket chunta hai, collision par `equals` se alag karta hai, `0.75` load factor par resize hota hai, aur lambi chain ko balanced tree bana deta hai.
- **Order:** `LinkedHashMap` insertion order rakhta hai, `TreeMap` sorted keys rakhta hai, aur `HashMap` kisi order ki guarantee nahi deta.
- **Gayab keys:** `getOrDefault` `null` unbox karne se bachata hai, jabki `containsKey` gayab key aur stored `null` mein farak batata hai.
- **Purane vs. concurrent maps:** `Hashtable` har method par lock lagata hai aur `null` mana karta hai; `ConcurrentHashMap` multi-threaded sharing ke liye bana hai.

Aage `Collections` class pehle se bani `List` ko sort, reverse, aur search karne ke static helpers deti hai.

## Practice

1. Aap `"Meera"` `86`, `"Rahul"` `71`, aur phir `"Meera"` `90` put karte hain. `get("Meera")` aur `size()` kya return karenge?

:::answer
`get("Meera")` `90` return karega kyunki teesre `put` ne `"Meera"` key ki purani value `86` ko overwrite kar diya. `size()` `2` hoga (`"Meera"` aur `"Rahul"` ke liye). Pairs ki list ke ulta, map har key ke liye sirf ek value rakhta hai.
:::

2. Ek `TreeMap` mein pehle `"lab"` aur phir `"bus"` put hota hai. Keys ka printed order kya hoga, aur yeh put order se alag kyun hai?

:::answer
`"bus"` `"lab"` se pehle print hoga (`{bus=2000, lab=500}` agar wahi amounts hon) kyunki `TreeMap` keys ko unke sorted natural order mein rakhta hai, aur dictionary order mein `"bus"` `"lab"` se pehle aata hai. `LinkedHashMap` `"lab"` ko pehle print karta, jabki `HashMap` kisi bhi order ki guarantee nahi deta.
:::

## Interview Q&A

:::qa
Same key do baar put karne par kya hota hai?
---
Nayi value purani value ko replace kar deti hai aur `size()` wahi rehta hai. `MarkBook` mein `"Meera"` `86` aur baad mein `"Meera"` `90` put karne par value `90` ho jaati hai, jabki `size()` `2` sirf `"Rahul"` ke doosri key hone ki wajah se hai. `put` purani value return bhi karta hai (ya `null` agar key nayi ho), aur `get` ko sirf latest value dikhti hai.
:::

:::qa
Bucket, collision, aur load factor kya hain?
---
`HashMap` buckets ka ek internal array rakhta hai aur har key ke `hashCode` se uska bucket chunta hai. Jab do alag keys ek hi bucket mein gir jayein toh use collision kehte hain; `equals` unhe alag karta hai, aur modern Java mein lambi collision chain balanced tree mein badal jaati hai taaki lookup tez rahe. Default `0.75` load factor ka matlab hai ki jab `size()` capacity ke lagbhag teen-chauthai se upar jata hai, toh map bada array banakar keys ko rehash karta hai—yeh resize kam hota hai isliye aam `put` tez rehta hai.
:::

:::qa
HashMap print karke entries verify kyun nahi karni chahiye?
---
Iteration order `HashMap` ke contract ka hissa nahi hai, isliye alag runs ya alag JDK versions `"bus"` ko `"lab"` se pehle ya baad mein print kar sakte hain. Koi bhi test jo fixed `HashMap` print line expect kare woh bharose layak nahi hota. Insertion order ke liye `LinkedHashMap` use karein, sorted keys ke liye `TreeMap`, ya `HashMap` par `get` aur `containsKey` print karein.
:::

:::qa
Hashtable HashMap se kaise alag hai?
---
`Hashtable` har method call ko synchronize karta hai aur `null` keys tatha `null` values dono ko mana karta hai, jabki `HashMap` unsynchronized hai aur `null` values tatha ek `null` key allow karta hai. Single thread par locking bekar overhead badhati hai, isliye `OldTable` sirf comparison ke liye hai—naye single-threaded code mein `HashMap` aur multi-threaded code mein `ConcurrentHashMap` use karein.
:::

:::qa
Missing key par get call karna khatarnak kyun ho sakta hai?
---
`get` tab bhi `null` return karta hai jab key kabhi put na hui ho aur tab bhi jab stored value `null` ho, aur us `null` ko primitive `int` mein unbox karne par `NullPointerException` aata hai. Jab missing key ke liye default number chahiye ho toh `getOrDefault("Aman", 0)` use karein, aur jab missing key aur stored `null` mein farak karna ho toh `containsKey` use karein.
:::
