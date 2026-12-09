---
title: Sets
slug: sets
section: java-core
description: Set har value ek baar rakhta hai, aur HashSet, LinkedHashSet, aur TreeSet order alag tarah se rakhte hain.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

Roll Meera ko do baar likh sakti hai agar woh do baar borrow kare. Member ids ka set aisa nahi karta. Wahi id dubara `add` karo to kuch nahi badalta. `size` wahi rehta hai. Phanda woh card hai jiska `equals` kahe "same id" aur `hashCode` ab bhi kahe "alag object". `hashCode` woh number hai jis se set jagah choose karta hai. Set phir do cards rakhta hai jo ek member hone ka daawa karein. Interviewer yeh rule chahta hai. Woh yeh bhi poochta hai kaun sa set insertion order rakhe, kaun sort rakhe, aur kaun order ka koi pakka rule na de. Asli job mein gate par pehle se dekhe hue ids hote hain. Doosri swipe doosra insaan nahi ginti.

## Definition

Set woh collection hai jo har value sirf ek baar rakhta hai. Do values tab same maani jaati hain jab `equals` true ho. `HashSet` `hashCode` se jagah choose karta hai. `LinkedHashSet` yeh bhi yaad rakhta hai kaun pehle aaya. `TreeSet` values ko sorted order mein rakhta hai.

Chhota example: `L18` add karo, `L18` phir se, phir `L19`. `size` 2 hai. `contains("L18")` true hai.

## How it works

### Ek baar, equals se

`add` true deta hai jab value pehle nahi thi. Jab value pehle se thi, `add` false deta hai. Doosre `L18` par `size` nahi badhta. `contains` `equals` poochta hai, `==` nahi. Do `new String("L18")` ek set entry hain. `String.equals` letters compare karta hai. Yahi baat string chapter mein thi. Ab yeh set ka rule hai.

Set ke paas `get(index)` nahi hai. Yeh list nahi hai. Row 3 chahiye to list chahiye thi. "Kya yeh id pehle dekh chuka hoon" chahiye to set chahiye tha.

### Hash ka contract

`HashSet` value ko `hashCode` se ek bucket mein rakhta hai. Bucket array ka woh khana hai jahan same hash ki values padti hain. Set `equals` sirf un values par call karta hai jo usi bucket mein giren. Agar do cards `equals` hon aur unka `hashCode` alag ho, woh alag buckets mein baith sakte hain. Set kabhi na dekhe ki woh same hain. Neeche `Card` id par `equals` likhta hai aur `hashCode` bhool jata hai. Do `new Card("L18")` `size` 2 banate hain. `Good` dono methods likhta hai. `hashCode` `id.hashCode()` return karta hai. Isliye doosra add pehle card ko dhoondh leta hai. `size` 1 hai.

Rule ek disha ka hai. Agar `equals` true hai, `hashCode` milna chahiye. Agar `hashCode` mile, `equals` phir bhi false ho sakta hai. Us pair ko collision kehte hain. Collision ka matlab do alag values ka hash ek hi bucket mein girna. Set phir `equals` check karta hai. `equals` mein woh field mat lo jo `hashCode` chhod de. Set mein aane ke baad us field ko mat badlo jo `hashCode` use kare. Yahan id `final` hai.

### Teen orders

`HashSet` ka print order pakka nahi hota. Use print karke ek fixed line ki ummeed mat rakho. `size` aur `contains` poochho. `LinkedHashSet` pehli insertion ke order mein chalta hai. Meera ka doosra add use hilata nahi. `TreeSet` sort order mein chalta hai. Strings ke liye woh dictionary order hai. `String` compare karna pehle se jaanti hai. Custom card ko `TreeSet` mein comparison chahiye. Comparable chapter baad mein hai. Is chapter ka tree strings rakhta hai. Strings pehle se sort hoti hain. Null element `TreeSet` mana karta hai. `HashSet` ek null allow karta hai. Yeh programs null add nahi karte.

| | HashSet | LinkedHashSet | TreeSet |
| --- | --- | --- | --- |
| Kya hai | Hash se uniqueness | Uniqueness, aur arrival order | Uniqueness, aur sort |
| Syntax | `new HashSet<String>()` | `new LinkedHashSet<String>()` | `new TreeSet<String>()` |
| Kab use karo | Dekhe hue ids, jab order maayne na rakhe | Unique roll jis order mein log aaye | Unique list jo A se Z padhni ho |
| Speed ya memory | Add aur contains expected constant | Thoda zyada, links ke liye | Size ka log, tree ke liye |
| Common pitfall | Print karke order ki ummeed | Jab order kabhi na padho tab use karna | Type jo sort na ho sake |

Kaun sa chunoon? `HashSet` jab sirf `contains` poochho. `LinkedHashSet` jab unique roll arrival order mein print honi ho. `TreeSet` jab sorted print honi ho. Teenon doosri equal value mana karte hain.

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
