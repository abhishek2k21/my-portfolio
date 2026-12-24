---
title: Sets
slug: sets
section: java-core
description: Set har value ek baar rakhta hai, aur HashSet, LinkedHashSet, aur TreeSet order alag tarah se rakhte hain.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

Agar Meera do baar book borrow kare, toh ek list mein uska naam do baar aa sakta hai, lekin member IDs ke set mein aisa nahi hona chahiye: wahi ID dubara `add` karne par kuch nahi badalta aur `size` wahi rehta hai. Yahan asli phanda tab aata hai jab kisi card ka `equals` kahe "same ID" lekin uska `hashCode` ab bhi kahe "alag object." Kyunki `HashSet` jagah chunne ke liye `hashCode` ka istemal karta hai, isliye set mein ek hi member ke do cards jama ho sakte hain. Interview mein aapse yeh contract zaroor poocha jata hai, aur saath mein yeh bhi ki kaun sa set insertion order rakhta hai, kaun sorted order rakhta hai, aur kis mein koi fixed order nahi hota. Asli job mein aap gate par pehle se dekhe gaye IDs ko track karenge taaki doosri swipe galti se doosre insaan ke roop mein count na ho.

## Definition

Set ek aisa collection hota hai jo har unique value ko sirf ek baar rakhta hai, aur do values ko tab barabar maanta hai jab `equals` `true` de. `HashSet` `hashCode` ke hisaab se jagah chunta hai, `LinkedHashSet` pehle aane ka order bhi yaad rakhta hai, aur `TreeSet` values ko sorted order mein rakhta hai.

Chhota example: `L18` add karein, dubara `L18` add karein, phir `L19` add karein—`size` `2` hota hai aur `contains("L18")` `true` aata hai.

## How it works

### Ek baar, equals se

Jab value pehle se set mein na ho toh `add` `true` return karta hai, aur agar wahi value pehle se maujood ho toh `add` `false` deta hai, isliye doosri baar `L18` dalne par `size` nahi badhta. `contains` `==` ke bajaye `equals` check karta hai, isliye do alag `new String("L18")` objects bhi set mein ek hi entry maane jaate hain kyunki `String.equals` aksharon ko compare karta hai.

Set mein `get(index)` nahi hota kyunki yeh list nahi hai. Agar aapko "row 3" chahiye toh list use karein, aur agar yeh check karna ho ki "kya maine yeh ID pehle dekhi hai," toh set use karein.

### Hash ka contract

`HashSet` har value ko uske `hashCode()` ke basis par ek bucket (array ka ek slot jahan same hash wali values jaati hain) mein rakhta hai, aur `equals` sirf usi bucket ke andar wali values par call hota hai. Agar do cards `equals` ke hisaab se barabar hon lekin unke `hashCode()` alag hon, toh woh alag-alag buckets mein chale jaate hain aur set ko kabhi pata hi nahi chalta ki woh duplicate hain. Neeche `Card` class `id` par `equals` likhti hai par `hashCode` bhool jaati hai, isliye do `new Card("L18")` se `size` `2` ho jata hai; jabki `Good` class dono methods mein `id` aur `id.hashCode()` use karti hai, isliye doosra `add` pehle card ko dhoondh leta hai aur `size` `1` rehta hai.

Yeh rule ek hi disha mein chalta hai: agar `equals` `true` hai toh `hashCode` bhi barabar hona hi chahiye; lekin agar `hashCode` barabar ho toh `equals` `false` ho sakta hai (ise hash collision kehte hain, jahan do alag values ek hi bucket mein gir jaati hain aur `equals` unhe alag karta hai). `equals` mein kabhi aisi field mat rakhein jise `hashCode` ignore kare, aur object ko set mein daalne ke baad uski hash wali field ko kabhi mat badlein—yahi wajah hai ki yahan `id` `final` hai.

### Teen orders

`HashSet` kisi fixed print order ki guarantee nahi deta, isliye use print karke kisi tay sequence ki ummeed mat karein; uske bajaye `size` aur `contains` check karein. `LinkedHashSet` pehli insertion ke order mein chalta hai, aur Meera ko dubara add karne par woh end mein nahi khisakti. `TreeSet` sorted order mein chalta hai—`String` ke liye alphabetical order, kyunki `String` pehle se compare karna jaanti hai—jabki aapki apni custom card class ko `TreeSet` mein rakhne ke liye comparison rule dena hoga (jo `Comparable` chapter mein aayega). Dhyaan rahe ki `TreeSet` `null` element mana karta hai, jabki `HashSet` ek `null` allow karta hai, halanki hamare examples `null` nahi daalte.

| | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| Kya hai | Hash se uniqueness | Uniqueness, aur arrival order | Uniqueness, aur sort |
| Syntax | `new HashSet<String>()` | `new LinkedHashSet<String>()` | `new TreeSet<String>()` |
| Kab use karo | Dekhe hue ids, jab order maayne na rakhe | Unique roll jis order mein log aaye | Unique list jo A se Z padhni ho |
| Speed ya memory | Add aur contains expected constant | Thoda zyada, links ke liye | Size ka log, tree ke liye |
| Common pitfall | Print karke order ki ummeed | Jab order kabhi na padho tab use karna | Type jo sort na ho sake |

Aapko kaun sa chunna chahiye? Jab sirf `contains` puchhna ho toh `HashSet` lein, jab unique roll arrival order mein chahiye ho toh `LinkedHashSet` lein, aur jab unique values sorted chahiye hon toh `TreeSet` chunein. Teenon hi duplicate values ko mana karte hain.

## Example

Pehle dekhte hain ki `HashSet` duplicate ID ko kaise handle karta hai. Dono output lines guess karein, lekin set ka print order guess mat karein.

```java IdSet.java run
import java.util.HashSet;

public class IdSet {
    public static void main(String[] args) {
        // the second L18 does not grow the set
        HashSet<String> ids = new HashSet<String>();
        ids.add("L18");
        ids.add("L18");
        ids.add("L19");
        System.out.println(ids.size());
        System.out.println(ids.contains("L18"));
    }
}
```

**Expected output**

```output
2
true
```

Pehla `"L18"` add hota hai, jabki doosra pehle ke barabar hone ki wajah se ignore ho jata hai aur `size` nahi badhta. `"L19"` naya hai, isliye `size()` `2` aur `contains("L18")` `true` aata hai. Kyunki `HashSet` kisi fixed order ki guarantee nahi deta, yeh program set print karne ke bajaye sirf `size` aur `contains` print karta hai.

Agle example mein `LinkedHashSet` pehle aane ka order yaad rakhta hai. Output line guess karein.

```java Arrival.java run
import java.util.LinkedHashSet;

public class Arrival {
    public static void main(String[] args) {
        // first insertion wins; the duplicate does not move
        LinkedHashSet<String> line = new LinkedHashSet<String>();
        line.add("Meera");
        line.add("Rahul");
        line.add("Meera");
        System.out.println(line);
    }
}
```

**Expected output**

```output
[Meera, Rahul]
```

`"Meera"` pehli jagah par rehti hai aur `"Rahul"` doosre par; doosri baar `"Meera"` dalne par woh ignore ho jaati hai aur end par nahi khisakti. Is tarah aapko logon ke aane ke order mein ek unique list milti hai.

Iske ulta, `TreeSet` values ko sorted rakhta hai. Output line guess karein.

```java SortedNames.java run
import java.util.TreeSet;

public class SortedNames {
    public static void main(String[] args) {
        // strings sort by their letters
        TreeSet<String> names = new TreeSet<String>();
        names.add("Rahul");
        names.add("Aman");
        names.add("Meera");
        System.out.println(names);
    }
}
```

**Expected output**

```output
[Aman, Meera, Rahul]
```

Bhale hi naam Rahul, Aman, Meera ke order mein add kiye gaye the, print `[Aman, Meera, Rahul]` hota hai kyunki `String` pehle se alphabetical comparison jaanti hai. Agar aap bina comparison rule wali custom class `TreeSet` mein dalein toh runtime par exception aayegi; yahan hum strings use kar rahe hain aur custom sorting `Comparable` chapter mein dekhenge.

Aakhir mein dekhein ki `hashCode` ke bina sirf `equals` likhne (`Card`) aur dono saath likhne (`Good`) mein kya farak padta hai. Dono sizes guess karein.

```java CardSet.java run
import java.util.HashSet;

public class CardSet {
    public static void main(String[] args) {
        // equals without hashCode does not collapse the set
        HashSet<Card> broken = new HashSet<Card>();
        broken.add(new Card("L18"));
        broken.add(new Card("L18"));
        System.out.println(broken.size());
        HashSet<Good> fixed = new HashSet<Good>();
        fixed.add(new Good("L18"));
        fixed.add(new Good("L18"));
        System.out.println(fixed.size());
    }
}

class Card {
    private final String id;

    Card(String id) {
        this.id = id;
    }

    public boolean equals(Object other) {
        return other instanceof Card && id.equals(((Card) other).id);
    }
}

class Good {
    private final String id;

    Good(String id) {
        this.id = id;
    }

    public boolean equals(Object other) {
        return other instanceof Good && id.equals(((Good) other).id);
    }

    public int hashCode() {
        return id.hashCode();
    }
}
```

**Expected output**

```output
2
1
```

`equals` ke andar `instanceof` pehle type check karta hai taaki kisi galat type ke object par cast karne se `ClassCastException` na aaye. `Card` `equals` mein `id` check karta hai par `hashCode` `Object` ke default par chhod deta hai, isliye dono `"L18"` cards alag buckets mein chale jaate hain aur `broken.size()` `2` rehta hai. `Good` dono methods mein `id` use karta hai, isliye doosra card usi bucket mein jakar pehle card se match ho jata hai aur `fixed.size()` `1` rehta hai. Hamesha dono methods mein wahi same fields rakhein.

Khud try karo: ek `LinkedHashSet` mein `"Aman"`, phir `"Meera"`, aur phir `"Aman"` add kiya jata hai. Yeh kya print karega?

:::answer
`[Aman, Meera]`. `"Aman"` pehli jagah par hi rehta hai; doosra `"Aman"` pehle ke barabar hone ke kaaran ignore ho jata hai aur end par nahi jaata. `LinkedHashSet` har unique element ka pehla insertion order banaye rakhta hai.
:::

## Common mistakes

- `HashSet` print karke kisi fixed order ki ummeed karna—`HashSet` order ki koi guarantee nahi deta.
- ID par `equals` likhkar `hashCode` bhool jaana, jisse duplicate objects alag buckets mein reh jaate hain.
- Object ko set mein daalne ke baad `hashCode` mein use hone wali field ko badalna, jisse object galat bucket mein phans jata hai.
- `get(2)` jaise index lookup ke liye `Set` use karna—sets mein index-based `get` nahi hota.
- Bina comparison rule wali custom class ko `TreeSet` mein daalna (pehle `String` use karein ya `Comparable` implement karein).
- Duplicate `add` karne par exception ki ummeed karna—woh bas `false` return karta hai aur set wahi rehta hai.

## Summary

- **Uniqueness:** Equal value ko dubara `add` karne par `false` milta hai aur `size` nahi badhta; `contains` `equals` se check karta hai.
- **HashSet:** Tez lookup, lekin iteration order ki koi guarantee nahi.
- **LinkedHashSet:** Unique elements pehle aane ke order mein rehte hain.
- **TreeSet:** Unique elements sorted order mein rehte hain (`String` apne aap alphabetically sort hoti hai).
- **Hash contract:** `equals` objects ka `hashCode` bhi barabar hona chahiye, jaisa `CardSet` mein `Card` (`2`) aur `Good` (`1`) se dikhta hai.

Aage `Map` key ko value se jodta hai, jahan keys par yahi `equals` aur `hashCode` rule lagta hai jabki values badli ja sakti hain.

## Practice

1. Ek `HashSet` mein `"L18"`, phir `"L18"`, phir `"L19"` add kiya jata hai. `size()` aur `contains("L18")` kya honge?

:::answer
`size()` `2` hoga aur `contains("L18")` `true` hoga. Doosra `"L18"` pehle ke barabar hone ke kaaran ignore ho jata hai, jabki `"L19"` naya hai. `HashSet` par print order assert nahi karna chahiye kyunki yeh guarantee nahi deta ki kaun si ID pehle dikhegi.
:::

2. `"L18"` ID wale do `Good` cards `HashSet` mein add kiye jaate hain, jahan `Good.hashCode` `id.hashCode()` return karta hai. `size()` kya hoga? Aur `Card` ka `size()` kya hoga jo sirf `equals` likhta hai par `hashCode` nahi?

:::answer
`Good` set ka `size()` `1` hoga kyunki dono cards ka hash code barabar hai aur `equals` `true` deta hai, isliye doosra duplicate maana jata hai. `Card` set ka `size()` `2` hoga kyunki `Object` ka default `hashCode` har instance ke liye alag hota hai, jisse woh alag buckets mein jaate hain aur `equals` call hi nahi hota.
:::

## Interview Q&A

:::qa
hashCode ko equals se match karna kyun zaroori hai?
---
`HashSet` pehle `hashCode()` se bucket chunta hai aur phir sirf usi bucket ke andar `equals()` call karta hai. Agar do objects `equals` hon lekin unke hash codes alag hon, toh woh alag buckets mein ja sakte hain aur dono set mein reh jayenge—yahi wajah hai ki `Card` `size` `2` deta hai jabki `Good` (jo dono mein `id` use karta hai) `1` deta hai. Contract kehta hai ki agar `equals` `true` hai toh `hashCode` barabar hona hi chahiye; ulta zaroori nahi hai, kyunki do alag objects ek hi bucket mein collide ho sakte hain aur `equals` unhe alag kar deta hai.
:::

:::qa
HashSet, LinkedHashSet, aur TreeSet mein kya farak hai?
---
Teenon har unique value ki sirf ek copy rakhte hain, lekin order alag rakhte hain. `HashSet` bina kisi fixed order ke tez expected constant-time operations deta hai (isliye print order ke bajaye `size` aur `contains` check karein). `LinkedHashSet` pehli insertion ke order mein chalta hai aur duplicate aane par use end mein nahi bhejta. `TreeSet` `O(log n)` cost par sorted order mein rakhta hai (`String` ke liye alphabetical, ya custom types ke liye comparison rule se).
:::

:::qa
Jab value pehle se set mein ho toh add kya return karta hai?
---
Woh `false` return karta hai aur bina koi exception throw kiye `size` ko wahi rakhta hai. `IdSet` mein doosri baar `"L18"` add karna koi badlav nahi karta, aur `size` sirf `"L19"` add hone par `2` hota hai. Agar code ko jaanna ho ki entry pehli baar aayi hai ya nahi, toh woh pehle `contains` chalane ke bajaye seedha `add` ka boolean check kar sakta hai.
:::

:::qa
Set ek list kyun nahi hai?
---
List index-based hoti hai—usmein duplicates aa sakte hain aur `get(index)` chalta hai—jabki set mein `get(index)` nahi hota aur har equal value ki zyada se zyada ek copy rehti hai. Jab row 3 chahiye ho toh list use karein, aur jab bina har baar `contains` check kiye yeh track karna ho ki koi ID pehle aa chuki hai ya nahi, toh set use karein.
:::

:::qa
Kya card ko HashSet mein daalne ke baad uski ID badal sakte hain?
---
Nahi. Set ne insert karte samay card ko uske purane `hashCode` ke hisaab se bucket mein rakha tha. Agar baad mein ID badal di jaaye toh uska `hashCode` bhi badal jayega, jisse `contains` naye bucket mein dhoondhega aur card ko nahi pa sakega. `Card` aur `Good` mein `id` ko `final` rakhna is galti ko rokta hai.
:::
