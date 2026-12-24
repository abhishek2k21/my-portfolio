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

Wahi id do baar. Dono lines guess karo. Order guess mat karo.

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

Pehla `L18` naya hai. Doosra pehle ke `equals` hai. Isliye `add` `size` nahi badhata. `L19` naya hai. `size` 2 hai. `contains` true hai. Set do ids kisi bhi order mein print kar sakta hai. Yeh program set print nahi karta.

Arrival order `LinkedHashSet` ka pakka rule hai. Line guess karo.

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

Meera pehli rehti hai. Rahul doosra hai. Doosri Meera ignore hoti hai. Woh end par nahi jaati. Yahi unique roll hai, us order mein jis mein log aaye.

Sort `TreeSet` ka pakka rule hai. Line guess karo.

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

Add ka order Rahul, Aman, Meera tha. Print A, phir M, phir R hai. `String` pehle se compare karti hai. Aapne sort nahi likha. Card type bina comparison ke is set mein daalne par throw hota hai. Woh call yahan nahi chalti. Yahan strings rakho, ya comparable chapter ka intezaar karo.

`equals` bina `hashCode` do cards rakhta hai. Dono methods ek card rakhti hain. Dono sizes guess karo.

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

`instanceof` poochta hai kya doosra object us class ka hai. Isliye `equals` ajnabi object ko cast nahi karta. `Card` kehta hai ids milti hain. `hashCode` ko object ki identity par chhod deta hai. Do cards ek doosre se alag bucket mein chale jaate hain. `size` 2 hai. `Good` id ko dono methods mein use karta hai. Doosra add pehle card ko paata hai. `size` 1 hai. Fix jodi hai. Wahi fields `equals` mein hon, aur wahi `hashCode` mein.

Khud try karo. `LinkedHashSet` Aman, phir Meera, phir Aman add karta hai. Woh kya print karta hai?

:::answer
[Aman, Meera]. Aman pehli jagah rehta hai. Doosra Aman pehle ke barabar hai, isliye add nahi hota aur end par nahi jaata. LinkedHashSet un values ka pehli insertion ka order rakhta hai jinhe usne rakha.
:::

## Common mistakes

- `HashSet` print karke order assert karna. Woh order pakka nahi karta.
- Id par `equals` likhna aur `hashCode` chhod dena. Set duplicates rakh sakta hai.
- Card set mein aane ke baad id badalna. Bucket phir galat hai.
- Index 2 chahiye ho to set use karna. Set ke paas `get(index)` nahi.
- Bina comparison wala card `TreeSet` mein daalna. Yahan strings use karo, ya baad ki comparison.
- Duplicate ke `add` se throw ki ummeed. Woh false return karta hai. Set rehta hai.

## Summary

- **Ek baar.** Equal value ka `add` `size` nahi badhata. `contains` `equals` use karta hai.
- **HashSet.** Tez hai, aur print ka order pakka nahi hota.
- **LinkedHashSet.** Unique values, pehli arrival ke order mein.
- **TreeSet.** Unique values, sort order mein. Strings pehle se sort hoti hain.
- **Jodi.** `equals` true ho to `hashCode` milna chahiye. `CardSet` size 2 se 1 dikhata hai.

Aage map naam se marks tak jaata hai. Key ka `equals` aur `hashCode` wahi rule hai. Value badal sakti hai. Key nahi badalni chahiye.

## Practice

1. `HashSet` `L18`, phir `L18`, phir `L19` add karta hai. `size` aur `contains("L18")` kya hain?

:::answer
size 2 hai. contains true hai. Doosra L18 pehle ke barabar hai, isliye set nahi badhta. L19 nayi value hai. Program set print nahi karta, kyunki HashSet yeh nahi batata ki kaun si id pehle dikhegi.
:::

2. Do `Good` cards id `L18` ke saath `HashSet` mein add hote hain, aur `hashCode` `id.hashCode()` return karta hai. `size` kya hai? `Card` ka `size` kya hai, jo `equals` likhe aur `hashCode` na likhe?

:::answer
Good ke set ka size 1 hai. Hashes milte hain aur equals true hai, isliye doosra add duplicate hai. Card ke set ka size 2 hai. Default hashCode har object par alag hai, isliye set unhe equals se compare hi na kare. Fix wahi id hash karna hai jo equals use kare.
:::

## Interview Q&A

:::qa
hashCode equals se kyun milna chahiye?
---
HashSet bucket hashCode se chunta hai. Phir us bucket ke andar equals call karta hai. Agar do objects equals hon aur unke hash codes alag hon, woh alag buckets mein reh sakte hain. Dono set mein rehte hain. Card size 2 dikhata hai. Good id.hashCode() return karta hai aur usi id par equals, isliye size 1 hai. Rule yeh hai: equals true ka matlab wahi hashCode. Ulta zaroori nahi. Milta hua hash aur equals false collision hai. Set phir equals check karta hai.
:::

:::qa
HashSet, LinkedHashSet, aur TreeSet kaise alag hain?
---
Teenon equal value ki ek copy rakhte hain. HashSet print order ka pakka rule nahi deta, isliye size aur contains print karo, set nahi, jab order jhoot ho. LinkedHashSet pehli insertion ke order mein chalta hai. Duplicate end par nahi jaata. TreeSet sort order mein chalta hai. Strings apne letters se sort hoti hain, extra code ke bina. Custom type ko TreeSet mein comparison chahiye. Woh aage ka chapter hai. contains ke liye HashSet, arrival roll ke liye LinkedHashSet, A se Z ke liye TreeSet.
:::

:::qa
add kya return karta hai jab value pehle se ho?
---
false, aur size wahi rehta hai. Throw nahi hota. IdSet L18 do baar add karta hai. size 2 sirf isliye hai kyunki L19 bhi add hua. Jise yeh jaanna ho ki swipe nayi thi, woh false use kar sakta hai. List doosra L18 store karti hai. Set use mana karta hai. contains baad ka sawal hai. add ka boolean us pal ka sawal hai.
:::

:::qa
Set list kyun nahi hai?
---
List ke indexes hote hain aur do equal elements allowed hain. Set ke paas get(index) nahi hai. Har equals value ki ek copy hai. Jo roll row 3 dikhaye, woh list hai. Jo gate yeh jaanne de ki L18 pehle aa chuka, woh set hai. List par contains kaam karta hai, seedhe tareeke se slow hota hai, aur check chhoot jaaye to id do baar add ho sakti hai. Set doosre add ko no-op bana deta hai. No-op ka matlab kaam hua, par set waisa hi raha.
:::

:::qa
Kya card set mein aane ke baad id badal sakte ho?
---
Mat badlo. Set ne card ko purane hashCode ke bucket mein rakha. Id badle to hash badalta hai. contains naye bucket mein dhoondhta hai aur card chhoot sakta hai. Card aur Good ke id fields final hain taaki construction ke baad value na badle. Jo field equals ya hashCode ka hissa ho, woh tab tak fixed rahe jab object set mein baitha ho.
:::
