---
title: Lists
slug: lists
section: java-core
description: ArrayList slots ki ek row hai jo badh sakti hai, aur LinkedList beech tak chalte hue slow rehti hai.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

Ek baar banne ke baad array ka size nahi badh sakta, aur subah aapko yeh pata nahi hota ki shaam tak kitne naam aayenge. `ArrayList` is dikkat ko door karti hai kyunki `add` chalne par woh naye slots jodti jaati hai, aur `get(index)` seedha us slot par pahunch kar tez read karta hai. `LinkedList` doosra option hai: dono ends par add karna sasta hota hai, lekin beech tak pahunchne ke liye nodes ginne padte hain, jisse woh slow ho jaati hai. Interview mein is farak, lagbhag `1.5x` growth rule, `Arrays.asList` ke fixed size, aur walk ke beech `list.remove` chalane par aane wale `ConcurrentModificationException` ke baare mein poocha jata hai (jiska matlab hai ki list tab badli jab koi us par iterate kar raha tha). Asli job mein aap ek khaali roll banayenge jisme bina naya array banaye naye students judte jayenge.

## Definition

List items ko order mein rakhti hai aur aapko end mein naye items jodne deti hai. `ArrayList` items ko ek aisi row mein rakhti hai jo badh sakti hai, jabki `LinkedList` har item ko ek node mein rakhti hai jo agle node se juda hota hai; dono ek tay element type ki `List` hain.

Chhota example: Meera, Rahul, aur Aman add karein, phir `set(1, "Ravi")` karein, aur Aman ko hatane ke baad list `[Meera, Ravi]` print karti hai.

## How it works

### Element ka type

`ArrayList<String>` ka matlab hai ki yeh list sirf strings rakhegi, isliye agar aap `int` add karne ki koshish karein toh compiler mana kar deta hai. Bina angle brackets ke raw `ArrayList` likhne se yeh check band ho jata hai—raw list kabhi mat likhiye. Erasure aur bounds generics chapter mein aate hain; yahan brackets bas element ka type batate hain. Numbers ke liye `ArrayList<Integer>` likhein aur `Integer` wrapper use karein, kyunki list nanga `int` primitive nahi rakh sakti.

`add` element ko end par jodta hai aur `true` return karta hai, jabki `get(index)` array ki tarah 0 se shuru hone wale index par seedha padhta hai. `set(index, value)` purani value badalta hai aur `size` nahi badalta, jabki `remove(index)` element hatakar baaki saare elements ko left shift kar deta hai, jisse aage ke indexes badal jaate hain. `size()` batata hai ki abhi kitne elements hain (chhupi hui extra capacity nahi), `contains` aur `indexOf` `equals` se dhoondhte hain, aur `isEmpty()` `size` `0` hone par `true` deta hai.

### add aksar sasta kyun hai

Khali constructor ke saath `ArrayList` shuru mein 10 elements ki jagah banati hai. Jab `size` us jagah se bharne lagti hai, toh Java ek bada array banakar purane elements copy karti hai—nayi length `old + (old >> 1)` yani lagbhag `1.5` guna hoti hai. Is extra jagah ke liye koi public getter nahi hota, aapko sirf `size()` dikhta hai. Kabhi-kabhi 10 elements copy karna sasta hai, jabki har ek `add` par copy karna utna hi slow hota jitna loop mein `+` se `String` jodna. Yeh extra jagah isliye rakhi jaati hai kyunki end par `add` karna aam kaam hai; iske ulta, `add(0, x)` har element ko shift karta hai, isliye use loop mein chalana bahut slow padta hai.

`LinkedList` mein shifting nahi hoti kyunki har node agle aur pichhle node ko point karta hai. `addFirst` aur `addLast` dono ends par naya node jodte hain, jabki `get(i)` nazdeek wale end se chal kar aata hai, jisse lambi list ke beech se padhna slow ho jata hai. Agar aapko seedha row 40 padhni hai toh `ArrayList` lein, aur agar sirf ends par kaam karne wali queue chahiye toh `LinkedList` chal sakti hai—halanki zyada tar jagah `ArrayList` hi sahi rehti hai.

| | ArrayList | LinkedList |
| --- | --- | --- |
| Kya hai | Badhta hua array | Nodes ki chain |
| Syntax | `new ArrayList<String>()` aur `get(i)` | `addFirst`, `addLast`, `get(i)` chalta hai |
| Kab use karo | Index se padhna, end pe add | Sirf ends pe add ya remove |
| Speed ya memory | `get` kood hai. Beech mein insert shift karta hai. Growth lagbhag 1.5 guna copy | Ends saste. `get(i)` chalta hai. Har element pe extra pointers |
| Common pitfall | Loop mein `add(0, x)` | Ise isliye chunna kyunki naam advanced lage |

Aapko kaun sa chunna chahiye? Jab tak aapne end-only workload naap kar na dekha ho, tab tak `ArrayList` hi chunein. Dono examples neeche diye gaye hain taaki farak saaf dikhe, aur roll `ArrayList` use karti hai.

### Iterator aur asList

For-each loop ke beech `names.remove` chalane par `ConcurrentModificationException` aata hai (yahan nahi chalaya gaya) kyunki for-each andar se ek `Iterator` use karta hai, aur jab list uske bina badalti hai toh woh pakad leta hai. Iska sahi fix `Iterator.remove()` call karna hai, taaki iterator khud element hataye aur walk sahi chalti rahe.

`Arrays.asList(row)` ek array ke upar fixed-size `List` rakh deta hai. Is par `set` chalane se seedha array ke andar badlav hota hai, jabki `add` ya `remove` chalane par `UnsupportedOperationException` aata hai (yahan nahi chalaya gaya) kyunki iski length array ke barabar lock rehti hai. Jab bhi aapko aisi list chahiye jo badh sake, toh use `new ArrayList<String>(Arrays.asList(row))` likh kar copy kar lein.

## Example

Ek roll. Paanch lines guess karo.

```java RollCall.java run
import java.util.ArrayList;

public class RollCall {
    public static void main(String[] args) {
        // set replaces; remove shifts the tail
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("Rahul");
        names.add("Aman");
        names.set(1, "Ravi");
        System.out.println(names.size());
        System.out.println(names.get(0));
        System.out.println(names.contains("Aman"));
        System.out.println(names.indexOf("Aman"));
        names.remove(2);
        System.out.println(names);
    }
}
```

**Expected output**

```output
3
Meera
true
2
[Meera, Ravi]
```

Teen `add` hote hain. Phir `set` Rahul ko Ravi se badal deta hai. Size 3 rehta hai. `get(0)` Meera hai. Aman ab bhi index 2 par hai. Isliye `contains` true hai. `indexOf` 2 hai. `remove(2)` Aman hatata hai. Print list ka apna text hai, `[Meera, Ravi]`. `size` se aage `get` throw karega. Woh call yahan nahi chalti.

Ek chain. Teen lines guess karo.

```java LineUp.java run
import java.util.LinkedList;

public class LineUp {
    public static void main(String[] args) {
        // the ends are the cheap operations
        LinkedList<String> line = new LinkedList<String>();
        line.add("idli");
        line.addFirst("chai");
        line.addLast("vada");
        System.out.println(line.get(0));
        System.out.println(line.get(2));
        System.out.println(line);
    }
}
```

**Expected output**

```output
chai
vada
[chai, idli, vada]
```

`add` pehle idli rakhta hai. `addFirst` chai ko aage latkata hai. `addLast` vada ko end par latkata hai. Teen nodes par `get(0)` aur `get(2)` theek hain. Lambi chain par beech ka `get` chalte hue jaata hai. Yeh list chhoti hai, isliye woh walk yahan dikhti nahi. Shakal phir bhi chain hai, sheet nahi.

Chalte hue delete. Line guess karo.

```java DropSkip.java run
import java.util.ArrayList;
import java.util.Iterator;

public class DropSkip {
    public static void main(String[] args) {
        // iterator.remove is the delete the walk understands
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("skip");
        names.add("Aman");
        Iterator<String> it = names.iterator();
        while (it.hasNext()) {
            if (it.next().equals("skip")) {
                it.remove();
            }
        }
        System.out.println(names);
    }
}
```

**Expected output**

```output
[Meera, Aman]
```

`hasNext` poochta hai kya koi element bacha hai. `next` use return karta hai aur aage badhta hai. `remove` woh element hatata hai jo `next` ne abhi diya. Walk ke dauran sirf yahi delete safe hai. Yahan `names.remove` `ConcurrentModificationException` throw karta. Fix `it.remove()` hai. Jo list bachti hai usmein Meera aur Aman hain.

`asList` array share karti hai. Teen lines guess karo.

```java FixedRow.java run
import java.util.Arrays;
import java.util.List;

public class FixedRow {
    public static void main(String[] args) {
        // set writes the array; the size stays the array length
        String[] row = {"Java", "SQL"};
        List<String> fixed = Arrays.asList(row);
        fixed.set(1, "DSA");
        System.out.println(fixed.get(0));
        System.out.println(row[1]);
        System.out.println(fixed.size());
    }
}
```

**Expected output**

```output
Java
DSA
2
```

`set(1, "DSA")` list ka slot 1 badalta hai. Wahi array ka slot 1 bhi badalta hai. Isliye `row[1]` DSA hai. Size 2 rehta hai. `fixed.add("OS")` `UnsupportedOperationException` throw karta. Badhana ho to pehle copy banao. Shared array hi phanda hai. Baad mein `row` ka edit `fixed` mein dikhta hai.

Khud try karo. `ArrayList` pehle Meera add karti hai, phir Rahul. Aap `remove(0)` karte ho. `size` kya hai, aur `get(0)` kya return karta hai?

:::answer
size 1 hai. get(0) Rahul hai. remove(0) ne Meera hataya aur Rahul ko index 0 par shift kiya. List ne khaali chhed nahi chhoda. get(1) ab end ke baad hota, isliye woh call nahi hoti.
:::

## Common mistakes

- Bina `<String>` ke raw `ArrayList`. Compiler element ka type check nahi karta.
- Index ki jagah size se `get`. Aakhri index `size - 1` hai.
- for-each ke andar `names.remove`. `Iterator.remove` use karo.
- `asList` ke baad `add`. Size fixed hai. Pehle `ArrayList` mein copy karo.
- Index se padhi jaane wali roll ke liye `LinkedList` chunna.
- `size` ko chhupi jagah samajhna. `size` element count hai. Growth andar hoti hai.

## Summary

- **ArrayList.** Badhti hui slots ki row. `get` seedha slot par jaata hai. End par add aam kaam hai. Growth lagbhag 1.5 guna hai.
- **LinkedList.** Nodes ki chain. Ends saste hain. `get(i)` chalte hue jaata hai.
- **Brackets.** `ArrayList<String>` strings rakhti hai. Brackets mat hatao.
- **Iterator.** `hasNext`, `next`, aur `remove`. Wahi `remove` safe delete hai.
- **asList.** Yeh array ke upar list rakhti hai. `set` likhta hai. `add` nahi chalta.

Aage set har id ek baar rakhta hai. Order aap chunte ho: hash, arrival, ya sorted. `equals` aur `hashCode` saath chalte hain.

## Practice

1. Roll Meera, Rahul, aur Aman add karti hai, phir `set(1, "Ravi")` aur `remove(2)`. List ke liye kya print hota hai?

:::answer
[Meera, Ravi]. set ne Rahul badla aur size nahi badla. remove(2) ne Aman hataya. Aman ab bhi index 2 par tha. Remove se pehle size 3 tha. Print list ka apna format hai, brackets aur comma ke saath.
:::

2. for-each list par chal raha hai aur body `names.remove` call karti hai. Kya throw hota hai, aur kaun sa fix `"skip"` phir bhi hataye?

:::answer
ConcurrentModificationException. for-each ka iterator woh badlav dekhta hai jo usne nahi kiya. Fix Iterator it = names.iterator() hai, aur it.remove() jab it.next() skip de. Wahi delete hai jo iterator allow karta hai. Bachi hui list baaki naam hain, order mein.
:::

## Interview Q&A

:::qa
ArrayList ek slot se kyun nahi, lagbhag 1.5 se kyun badhti hai?
---
Jo add spare room na paaye, naya array banata hai aur purane elements copy karta hai. Ek slot se badhna har add par copy karta hai. Wahi daam hai jo loop mein plus se String banane ka hai. old + (old >> 1) se badhna kam copy karta hai. Khali slots ka sirf hissa barbaad hota hai. Khali constructor 10 ki jagah se shuru hota hai. size elements ki ginti hai, woh extra jagah nahi. Extra jagah print karne ki zaroorat nahi.
:::

:::qa
LinkedList galat default kab hai?
---
Jab aap index se get karte ho. get(i) chain ko nazdeek wale end se chalata hai. Jo roll har request par row 40 padhe, woh walk ka daam deti hai. ArrayList ka get seedha slot par jaata hai. LinkedList tab jeetti hai jab aap ends par add ya remove karte ho aur beech mein index nahi karte. ArrayList par add(0, name) har element shift karta hai, isliye unka loop slow ArrayList case hai. Is course ki zyadatar lists ArrayList hain.
:::

:::qa
Arrays.asList asal mein kya return karta hai?
---
Fixed size ki list jo array par tiki hai. set array ka slot likhta hai. FixedRow yahi dikhata hai: row[1] DSA ban jata hai. add aur remove UnsupportedOperationException throw karte hain, kyunki length nahi badal sakti. List aur array wahi storage hain. Agar row badhe, copy karo: new ArrayList<String>(Arrays.asList(row)). asList ko normal ArrayList mat samjho.
:::

:::qa
for-each ke andar remove kyun fail hota hai?
---
for-each iterator use karta hai. Iterator check karta hai ki list uske banne ke baad nahi badli, siwaye uske apne remove ke. names.remove list badalta hai. Iterator ka agla step ConcurrentModificationException throw karta hai. it.remove() us element par call karo jo next ne abhi diya. hasNext aur next walk hain. next ke bina remove, ya do remove, bhi galat hain. Ek next, phir zyada se zyada ek remove.
:::

:::qa
Angle brackets ka matlab kya hai?
---
ArrayList<String> woh list hai jiske elements strings hon. Compiler galat type ka add mana karta hai. ArrayList<Integer> wrapper rakhti hai, nanga int nahi, kyunki list objects rakhti hai. Brackets hataana raw list hai aur check band kar deta hai. Mat karo. Generics wala chapter erasure aur bounds samjhayega. Is chapter ko sirf itna chahiye: element ka type brackets mein likha hai, aur aap use rakhte ho.
:::
