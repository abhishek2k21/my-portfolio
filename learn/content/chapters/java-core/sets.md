---
title: Sets
slug: sets
section: java-core
description: Set har value ek baar rakhta hai. HashSet order ka vaada nahi karta. LinkedHashSet arrival rakhta hai. TreeSet sort rakhta hai. equals aur hashCode saath chalte hain.
tags: [hashset, treeset, hashcode]
template: concept
---

## Why it matters

Roll Meera ko do baar likh sakti hai agar woh do baar borrow kare. Member ids ka set aisa nahi kar sakta. Wahi id dubara `add` kuch nahi badalta, aur `size` imaan daar rehta hai. Phanda woh card hai jiska `equals` kahe "same id" aur `hashCode` ab bhi kahe "alag object". Set phir do cards rakhta hai jo ek member hone ka daawa karein. Interviewer woh contract chahta hai, aur kaun sa set insertion order rakhe, kaun sort, aur kaun kuch vaada na kare. Asli job mein gate pe pehle se dekhe hue ids, jahan doosri swipe doosra insaan nahi ginti.

## Definition

Set woh collection hai jo har value ek baar rakhta hai, `equals` se. `HashSet` hash use karta hai. `LinkedHashSet` arrival bhi yaad rakhta hai. `TreeSet` values ko sorted rakhta hai.

Gate ki stamp book socho. Clerk L18 ko doosri line pe nahi likhta. Hash tez dharaz hai. Arrival woh order hai jis mein log aaye. Sort alphabetical hai, jo clerk arrival ka order jaane bina kar sakta hai.

Chhota example: `L18` add karo, `L18` phir, `L19` add karo. `size` 2 hai, aur `contains("L18")` true hai.

## How it works

### Ek baar, equals se

`add` true deta hai jab value pehle nahi thi, aur false jab thi. Doosre `L18` pe `size` nahi badhta. `contains` `equals` poochta hai, `==` nahi. Do `new String("L18")` ek set entry hain kyunki `String.equals` letters compare karta hai. Yahi string chapter hai, ab set ke rule ki tarah.

Set ke paas `get(index)` nahi. Yeh list nahi. Row 3 chahiye to list chahiye thi. "Kya yeh id dekh chuka hoon" chahiye to set chahiye tha.

### Hash ka contract

`HashSet` value ko `hashCode` se bucket mein rakhta hai. Woh `equals` sirf un values pe call karta hai jo us bucket mein giren. Agar do cards `equals` hon aur unka `hashCode` alag ho, woh alag buckets mein baith sakte hain aur set kabhi na dekhe ki woh same hain. Neeche `Card` id pe `equals` likhta hai aur `hashCode` bhool jata hai. Do `new Card("L18")` `size` 2 banate hain. `Good` dono likhta hai, aur `hashCode` `id.hashCode()` return karta hai, isliye doosra add pehle ko dhoondh leta hai aur `size` 1 hai.

Rule ek disha ka hai. Agar `equals` true hai, `hashCode` milna chahiye. Agar `hashCode` mile, `equals` phir bhi false ho sakta hai. Woh collision hai, aur set phir `equals` check karta hai. `equals` mein woh field mat lo jo `hashCode` chhode. Set mein aane ke baad us field ko mat badlo jo `hashCode` use kare. Yahan id `final` hai.

### Teen orders

`HashSet` ka iteration order vaada nahi. Use print karke fixed line ki ummeed mat rakho. `size` aur `contains` poochho. `LinkedHashSet` pehli insertion ke order mein chalta hai. Meera ka doosra add use hilata nahi. `TreeSet` sort order mein chalta hai. Strings ke liye woh dictionary order hai, kyunki `String` compare karna jaanta hai. Custom card ko `TreeSet` mein comparison chahiye. Comparable chapter baad mein hai. Is chapter ka tree strings rakhta hai, jo pehle se sort hoti hain. Null element `TreeSet` mana karta hai. `HashSet` ek null allow karta hai. Yeh programs null add nahi karte.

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

Pehla `L18` naya hai. Doosra pehle ke `equals` hai, isliye `add` `size` nahi badhata. `L19` naya hai. `size` 2 hai. `contains` true hai. Set do ids kisi bhi order mein print kar sakta hai. Yeh program set print nahi karta.

Arrival order `LinkedHashSet` ka vaada hai. Line guess karo.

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

Meera pehli rehti hai. Rahul doosra hai. Doosri Meera ignore hoti hai, end pe nahi jaati. Yahi unique roll hai jis order mein log aaye.

Sort `TreeSet` ka vaada hai. Line guess karo.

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

Add ka order Rahul, Aman, Meera tha. Print A, phir M, phir R hai. `String` pehle se compare karti hai. Aapne sort nahi likha. Card type bina comparison ke is set mein daalne pe throw hota hai. Woh call nahi chalti. Yahan strings rakho, ya comparable chapter ka intezaar karo.

`equals` bina `hashCode` do cards rakhta hai. Dono methods ek rakhti hain. Dono sizes guess karo.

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

`instanceof` poochta hai kya doosra object us class ka hai, taaki `equals` ajnabi ko cast na kare. `Card` kehta hai ids milti hain aur `hashCode` ko object ki identity pe chhod deta hai, isliye do cards ek doosre se chhoot jaate hain aur `size` 2 hai. `Good` id ko dono ke liye use karta hai, isliye doosra add pehle ko paata hai aur `size` 1 hai. Fix jodi hai: wahi fields `equals` mein aur `hashCode` mein.

Khud try karo. `LinkedHashSet` Aman, phir Meera, phir Aman add karta hai. Woh kya print karta hai?

:::answer
[Aman, Meera]. Aman pehli jagah rehta hai. Doosra Aman pehle ke barabar hai, isliye add nahi hota aur end pe nahi jaata. LinkedHashSet un values ka pehli insertion ka order rakhta hai jinhe usne rakha.
:::

## Common mistakes

- `HashSet` print karke order assert karna. Woh vaada nahi karta.
- Id pe `equals` likhna aur `hashCode` chhod dena. Set duplicates rakh sakta hai.
- Card set mein aane ke baad id badalna. Bucket phir galat hai.
- Index 2 chahiye ho to set use karna. Set ke paas `get(index)` nahi.
- Bina comparison wala card `TreeSet` mein daalna. Yahan strings use karo, ya baad ki comparison.
- Duplicate ke `add` se throw ki ummeed. Woh false return karta hai aur set rehta hai.

## Summary

- **Ek baar.** Equal value ka `add` `size` nahi badhata. `contains` `equals` use karta hai.
- **HashSet.** Tez, aur iteration order vaada nahi.
- **LinkedHashSet.** Unique, pehli arrival ke order mein.
- **TreeSet.** Unique, sort order mein. Strings pehle se sort hoti hain.
- **Jodi.** Agar `equals` true ho, `hashCode` milna chahiye. `CardSet` size 2 se 1 dikhata hai.

Aage map naam se marks tak jaata hai. Key ka `equals` aur `hashCode` wahi contract hai. Value badal sakti hai. Key nahi badalni chahiye.

## Practice

1. `HashSet` `L18`, phir `L18`, phir `L19` add karta hai. `size` aur `contains("L18")` kya hain?

:::answer
size 2 hai. contains true hai. Doosra L18 pehle ke barabar hai, isliye set nahi badhta. L19 nayi value hai. Program set print nahi karta, kyunki HashSet vaada nahi karta ki kaun si id pehle dikhegi.
:::

2. Do `Good` cards id `L18` ke saath `HashSet` mein add hote hain, aur `hashCode` `id.hashCode()` return karta hai. `size` kya hai? `Card` ka `size` kya hai, jo `equals` likhe aur `hashCode` na likhe?

:::answer
Good ke set ka size 1 hai. Hashes milte hain aur equals true hai, isliye doosra add duplicate hai. Card ke set ka size 2 hai. Default hashCode har object pe alag hai, isliye set unhe equals se compare hi na kare. Fix wahi id hash karna hai jo equals use kare.
:::

## Interview Q&A

:::qa
hashCode equals se kyun milna chahiye?
---
HashSet bucket hashCode se chunta hai aur phir us bucket ke andar equals call karta hai. Agar do objects equals hon aur unke hash codes alag hon, woh alag buckets mein reh sakte hain aur dono set mein rehte hain. Card size 2 dikhata hai. Good id.hashCode() return karta hai aur usi id pe equals, isliye size 1 hai. Rule yeh hai: equals true ka matlab wahi hashCode. Ulta zaroori nahi. Milta hua hash aur equals false collision hai, aur set phir equals check karta hai.
:::

:::qa
HashSet, LinkedHashSet, aur TreeSet kaise alag hain?
---
Teenon equal value ki ek copy rakhte hain. HashSet iteration order ka vaada nahi karta, isliye size aur contains print karo, set nahi, jab order jhoot hota. LinkedHashSet pehli insertion ke order mein chalta hai. Duplicate end pe nahi jaata. TreeSet sort order mein chalta hai. Strings apne letters se sort hoti hain, extra code ke bina. Custom type ko TreeSet mein comparison chahiye, jo aage ka chapter hai. contains ke liye HashSet, arrival roll ke liye LinkedHashSet, A se Z ke liye TreeSet.
:::

:::qa
add kya return karta hai jab value pehle se ho?
---
false, aur size wahi rehta hai. Throw nahi hota. IdSet L18 do baar add karta hai aur size 2 sirf isliye hai kyunki L19 bhi add hua. Jise yeh jaanna ho ki swipe nayi thi, woh false use kar sakta hai. List doosra L18 store karti. Set mana karta hai. contains baad ka sawal hai. add ka boolean us pal ka sawal hai.
:::

:::qa
Set list kyun nahi hai?
---
List ke indexes hote hain aur do equal elements allowed hain. Set ke paas get(index) nahi aur har equals value ki ek copy hai. Jo roll row 3 dikhaye, woh list hai. Jo gate jaane ki L18 pehle aa chuka, woh set hai. List aur contains kaam karta hai aur seedhe tareeke se slow hota hai, aur check chhoot jaaye to id do baar add ho sakti hai. Set doosre add ko no-op bana deta hai.
:::

:::qa
Kya card set mein aane ke baad id badal sakte ho?
---
Mat badlo. Set ne card ko purane hashCode ke bucket mein rakha. Id badle to hash badalta hai, aur contains naye bucket mein dhoondh kar card chhoot sakta hai. Card aur Good ke id fields final hain taaki construction ke baad value na badle. Jo field equals ya hashCode ka hissa ho, woh tab tak fixed rahe jab object set mein baitha ho.
:::
