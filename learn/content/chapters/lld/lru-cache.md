---
title: "LRU cache"
slug: lru-cache
section: lld
description: "Capacity 2: get key 1 ko recent banata hai, isliye put 3, 2 ko nikalta hai. Miss insert nahi karta."
tags: ["lru","cache","evict"]
code: java
---

## Why it matters

Jo cache random bhool jaaye woh woh key gira dega jise caller ne abhi padha. Least recently used ka matlab get bhi use hai. Order hi design hai. Map sirf woh storage hai jo us order ko yaad rakh sake.

## Definition

RecentBox access order wala LinkedHashMap use karta hai. Capacity 2 hai. put jodta hai. Jab size cap se aage jaaye, iteration order ki pehli key least recently used hai, aur woh hat ti hai. Present key ka get use recent end pe le jaata hai kyunki map access order se bana hai. Missing key ka get miss return karta hai aur insert nahi karta. LruMiss yeh capacity 1 pe dikhata hai: get 9 miss, put 4, put 5, 4 ko nikalta hai.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Capacity 2. put 1, put 2, get 1, put 3, 2 ko nikalta hai.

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

get 9 miss hai aur key nahi banata. Capacity 1 phir 5 aane pe 4 nikalta hai.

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

put 1, put 2. Purani key 1 hai. get 1 A return karta hai aur 1 ko recent banata hai, isliye 2 ab purani hai. put 3 ko 2 nikalna hai. get 2 miss hai. get 3 C hai. Alag se, khaali cache pe get 9 miss hai aur size 0 rehta hai. put 4 use bharta hai. put 5, 4 nikalta hai. get 4 miss hai. get 5 E hai.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

get 1 ke baad order: key 2 phir key 1. put 3, 2 giraata hai. 9 pe miss kuch insert nahi karta. Capacity 1: 4 phir 5, aur 4 gaya. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Jis key ko aapne abhi get kiya use nikalna.
- Miss ko null value ka put maan na.
- HashMap use karke ummeed karna ki iteration order recency hai.
- Yeh bhoolna ki access order constructor ka flag hai. Default map get pe keys nahi hilata.

## Summary

- Least recently used ek order hai. get us order ko update karta hai.
- Capacity 2: put 1, put 2, get 1, put 3, 2 nikalta hai.
- get 2 phir miss hai. get 3 C return karta hai.
- Miss insert nahi karta. Khaali box pe get 9 miss rehta hai.
- Access order wala LinkedHashMap get se key hilata hai.

## Practice

1. put 3, 2 ko kyun nikalta hai, 1 ko nahi?

:::answer
get 1, put 2 ke baad chala, isliye 1, 2 se naya hai.
:::

2. get 9 kya print karta hai?

:::answer
get 9 miss. Cache ko key nahi milti.
:::

3. Capacity 1 kya nikalta hai?

:::answer
4, jab 5 put ho. get 4 phir miss hai aur get 5 E hai.
:::

## Interview Q&A

:::qa
Access order ka matlab kya hai?
---
Existing key ka get use sabse recent end pe le jaata hai. Doosra end woh hai jise put nikalta hai.
:::

:::qa
HashMap kyun nahi?
---
HashMap yeh promise nahi karta ki pehli key least recently used hai. Is design ko woh order chahiye.
:::

:::qa
Kya miss use ginta hai?
---
Nahi. Hilane ko koi key nahi. Method miss return karta hai aur map ko chhod deta hai. Printed line ek input pe rule hai.
:::

:::qa
Capacity kahan check hoti hai?
---
put ke baad. Agar size cap se upar ho, current eldest key hatao. Printed line ek input pe rule hai.
:::

:::qa
Baad ki seema kya hai?
---
Time to live. Is cache mein ghadi nahi. Umar sirf uses hai. Printed line ek input pe rule hai.
:::

## Problems

Ab yeh padho. Yeh Java tutorial aur API pages hain classes, interfaces, aur maps ke liye.

1. [Java concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
2. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
3. [Subclasses](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
4. [Polymorphism](https://docs.oracle.com/javase/tutorial/java/javaOO/polymorphism.html)
5. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
6. [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)
7. [Map](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
8. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
