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

Yahan ek roll call example hai. Chalane se pehle paanchon output lines guess karke dekhein.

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

Teen `add` calls list ko bharti hain, aur phir `set(1, "Ravi")` `"Rahul"` ko `"Ravi"` se badal deta hai jabki size `3` hi rehta hai. `get(0)` `"Meera"` deta hai, aur kyunki `"Aman"` ab bhi index `2` par hai, isliye `contains("Aman")` `true` aur `indexOf("Aman")` `2` return karta hai. Aakhir mein `remove(2)` `"Aman"` ko hata deta hai aur print karne par `[Meera, Ravi]` dikhta hai. `size` ya usse aage ke index par `get` call karne se exception aati, isliye hum index limit ke andar rakhte hain.

Agla example `LinkedList` ka hai. Teeno output lines guess karein.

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

`add` pehle `"idli"` jodta hai, `addFirst` `"chai"` ko shuru mein lagata hai, aur `addLast` `"vada"` ko end par jodta hai. Teen nodes par `get(0)` aur `get(2)` turant mil jaate hain, jabki ek lambi `LinkedList` ke beech se `get` karne par node-by-node chalna padta hai. Yeh list chhoti hai isliye woh traversal cost yahan nahi dikhti, par andar ka structure phir bhi nodes ki chain hi hai.

Ab dekhte hain iteration ke dauran kisi element ko safe tareeke se kaise hatayein. Output line guess karein.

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

`hasNext` check karta hai ki koi element bacha hai ya nahi, `next` agla element dekar cursor aage badhata hai, aur `it.remove()` us element ko hatata hai jo `next` ne abhi return kiya. Loop ke beech sirf `Iterator.remove()` chalana hi safe hai—agar aap for-each loop mein seedha `names.remove` chalayein toh `ConcurrentModificationException` aayegi. Bachi hui list mein `[Meera, Aman]` rehte hain.

Aakhir mein dekhein ki `Arrays.asList` array ke saath storage kaise share karta hai. Teeno lines guess karein.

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

`fixed.set(1, "DSA")` list ka slot `1` badalta hai aur seedha underlying array ke `row[1]` mein likh deta hai, jabki `size()` `2` hi rehta hai. Agar aap `fixed.add("OS")` chalayein toh `UnsupportedOperationException` aayegi kyunki `Arrays.asList` se bani list ki length nahi badal sakti. Agar aapko badhne wali list chahiye toh pehle naye `ArrayList` mein copy karein, aur yaad rakhein ki `row` mein baad ka koi bhi badlav `fixed` mein bhi dikhega.

Khud try karo: ek `ArrayList` mein pehle `"Meera"` aur phir `"Rahul"` add hota hai, aur aap `remove(0)` call karte hain. `size()` kya hoga aur `get(0)` kya return karega?

:::answer
`size()` `1` hoga aur `get(0)` `"Rahul"` return karega. `remove(0)` ne `"Meera"` ko hatakar `"Rahul"` ko left shift karke index `0` par la diya hai, isliye beech mein koi khaali jagah nahi bachti. Ab index `1` list se bahar hai, toh `get(1)` chalane par error aayega.
:::

## Common mistakes

- Bina `<String>` ke raw `ArrayList` likhna, jisse compiler ka type check band ho jata hai.
- Aakhri element ke liye `get(size - 1)` ke bajaye `get(size)` call karna.
- For-each loop ke andar `names.remove(...)` chalana, jabki `Iterator.remove()` use karna chahiye.
- `Arrays.asList` se mili fixed-size list par `add` ya `remove` chalana, bina use `ArrayList` mein copy kiye.
- Aisi list ke liye `LinkedList` chunna jahan aap baar-baar index se read karte hain.
- `size()` ko internal capacity samajhna; `size()` sirf maujood elements ginta hai, jabki extra jagah `ArrayList` ke andar chhupi rehti hai.

## Summary

- **ArrayList:** Ek badhne wala array jahan `get(index)` seedha slot par pahunchta hai, end par `add` tez rehta hai, aur bharne par capacity lagbhag `1.5x` badhti hai.
- **LinkedList:** Nodes ki ek chain jahan dono ends par add/remove sasta hota hai, lekin `get(i)` ko nodes par chalkar jaana padta hai.
- **Type parameters:** `ArrayList<String>` likhne se compiler galat type rokta hai; bina brackets ke raw list na likhein.
- **Iterator:** Loop ke dauran element hatane ke liye `hasNext()`, `next()`, aur `it.remove()` ka istemal karein.
- **Arrays.asList:** Array ke upar ek fixed-size `List` view deta hai jahan `set` array mein likhta hai aur `add`/`remove` nahi chalte.

Aage aap dekhenge ki `Set` har value ko sirf ek baar kaise rakhta hai, hash, arrival ya sorted order mein se kaise chunte hain, aur `equals` tatha `hashCode` ka saath chalna kyun zaroori hai.

## Practice

1. Ek list mein `"Meera"`, `"Rahul"`, aur `"Aman"` add hote hain, phir `set(1, "Ravi")` aur `remove(2)` chalta hai. List print karne par kya output aayega?

:::answer
`[Meera, Ravi]`. `set(1, "Ravi")` ne `"Rahul"` ko badla bina size badle, aur `remove(2)` ne `"Aman"` ko hataya jo abhi bhi index `2` par tha (remove se pehle size `3` tha). Print karne par list apne standard bracket aur comma format mein dikhti hai.
:::

2. Ek for-each loop list par chal raha hai aur uski body mein `names.remove(...)` call hota hai. Kaun sa exception throw hoga, aur `"skip"` ko safe tareeke se hatane ka sahi fix kya hai?

:::answer
`ConcurrentModificationException` throw hoga kyunki for-each loop ka chhupa hua `Iterator` pakad leta hai ki list uske bina badli hai. Fix yeh hai ki `Iterator<String> it = names.iterator()` banakar jab `it.next().equals("skip")` ho tab `it.remove()` call karein. Baaki elements apne order mein bache rehte hain.
:::

## Interview Q&A

:::qa
ArrayList ek slot ke bajaye lagbhag 1.5x se kyun badhti hai?
---
Jab `add` ke paas extra jagah nahi bachti, toh `ArrayList` ko ek naya array banakar saare purane elements copy karne padte hain. Ek-ek slot badhane par har `add` par poora array copy karna padega, jo loop mein `+` se `String` jodne jitna slow ho jayega. `old + (old >> 1)` (lagbhag `1.5x`) se badhane par copy kabhi-kabhi hi karni padti hai aur bahut zyada jagah bhi bekar nahi jaati. Khali constructor 10 ki jagah se shuru hota hai, aur `size()` sirf active elements batata hai, chhupi capacity nahi.
:::

:::qa
LinkedList kab galat default choice hoti hai?
---
Jab aap index se read karte hain, kyunki `get(i)` ko nazdeek wale end se node-by-node chalkar jaana padta hai. Agar aap har request par row 40 padhte hain toh `LinkedList` har baar chalne ki keemat chukayegi, jabki `ArrayList.get` seedha slot par pahunchta hai. `LinkedList` sirf tab behtar hai jab aap sirf ends par add/remove karein aur beech mein index na karein; ulta, loop mein `add(0, x)` chalana `ArrayList` ke liye slow padta hai kyunki har element shift hota hai. Zyadatar Java code mein default `ArrayList` hi honi chahiye.
:::

:::qa
Arrays.asList asal mein kya return karta hai?
---
Yeh ek fixed-size `List` return karta hai jo seedha original array par tiki hoti hai. `set` chalane par badlav array mein bhi hota hai—jaise `FixedRow` mein `row[1]` `"DSA"` ban gaya—jabki `add` aur `remove` `UnsupportedOperationException` throw karte hain kyunki array ki length nahi badal sakti. Kyunki dono ek hi storage share karte hain, isliye agar badhne wali list chahiye toh `new ArrayList<String>(Arrays.asList(row))` se copy bana lein.
:::

:::qa
for-each ke andar remove chalana kyun fail hota hai?
---
For-each loop andar se `Iterator` use karta hai, aur woh check karta hai ki list uske apne `remove()` ke alawa kahin aur se toh nahi badli. `names.remove` chalane par list uski jaankari ke bina badalti hai, isliye agle step par `ConcurrentModificationException` aata hai. Sahi tareeka `Iterator` lekar `it.next()` ke turant baad `it.remove()` call karna hai (bina `next` ke ya lagatar do baar `remove` call karna bhi galat hai).
:::

:::qa
ArrayList<String> mein angle brackets ka kya matlab hai?
---
Yeh list ke element ka type tay karte hain taaki compiler galat type ka element `add` karne par compile time par hi rok de. Numbers ke liye `ArrayList<Integer>` wrapper class likhte hain kyunki lists bare `int` primitive nahi rakh saktin. Brackets hata dene par raw `ArrayList` banti hai jisse type check band ho jata hai—aisa kabhi mat karein. Erasure aur bounds generics chapter mein aayenge; yahan bas brackets mein element type likhna zaroori hai.
:::
