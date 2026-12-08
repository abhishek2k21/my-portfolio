---
title: Lists
slug: lists
section: java-core
description: ArrayList badhti hai. LinkedList beech ka get mehnga hai. Iterator.remove surakshit delete hai. asList nahi badhti.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

Library card teen titles isliye rakhta tha kyunki array nahi badhta. Asli desk subah count nahi jaanti. `ArrayList` slot tab jodti hai jab `add` chale. Index se `get` sasta rehta hai. `LinkedList` doosri shakal hai: ends pe sasta, beech tak ginte hue slow. Interviewer woh trade chahta hai, 1.5 growth, `Arrays.asList` aur uski fixed size, aur yeh ki walk ke andar `list.remove` `ConcurrentModificationException` kyun throw karta hai. Asli job mein naam ki roll jo khali shuru ho aur naya array banaye bina student jode.

## Definition

List ordered sequence hai jo badh sakti hai. `ArrayList` elements ko andar ke array mein rakhti hai. `LinkedList` har element ko node mein rakhti hai jo agle ko point kare. Dono ek element type ki `List` hain.

Classroom ki roll socho. `ArrayList` woh sheet hai jisme row jod sako. Aap row 5 pe koodte ho. `LinkedList` chits ki chain hai. Pehli aur aakhri chit haath mein hai. Paanchvi chit ka matlab chain chalna hai.

Chhota example: Meera, Rahul, aur Aman add karo, phir `set(1, "Ravi")`. Aman hatne ke baad list `[Meera, Ravi]` print karti hai.

## How it works

### Element ka type

`ArrayList<String>` ka matlab list strings rakhti hai. Angle brackets element ka type batate hain. Compiler int ka `add` mana karta hai. Bina brackets wali raw `ArrayList` woh check band kar deti hai. Aisi mat likho. Generics wala chapter erasure aur bounds samjhayega. Yahan brackets vaada hain: yeh list strings ki hai, ya `ArrayList<Integer>` jab marks objects hon. `Integer` wahi wrapper hai jo abhi seekha, kyunki list nanga `int` nahi rakhti.

`add` element end pe rakhta hai aur in lists pe true return karta hai. `get(index)` ek slot padhta hai. Index 0 pehla hai, array wala hi rule. `set(index, value)` badalta hai aur size nahi badalta. `remove(index)` hatata hai aur tail ko left shift karta hai, isliye baad ke indexes hilte hain. `size` kitne elements hain, chhupi hui jagah nahi. `contains` aur `indexOf` elements pe chalte hain aur `equals` use karte hain. `isEmpty` size 0 hai.

### add aksar sasta kyun hai

`ArrayList` khali constructor pe 10 elements ki jagah se shuru hoti hai. Jab `size` us jagah se aage nikalne lage, woh bada array banati hai aur copy karti hai. Growth purani jagah ka lagbhag dedh guna hai: nayi length `old + (old >> 1)` hai, jo 1.5 guna hai, ek minimum bump ke saath. Aap jagah print nahi karte. Uske liye public getter nahi. Jo dikhta hai woh `size` hai. 10 elements ki copy sasti hai. Har `add` pe copy, bina spare room, phir se `String` loop wali problem hoti. Spare room isliye hai ki end pe `add` aam case hai. Index 0 pe `add` har element shift karta hai aur slow case hai. Loop mein woh karo to har baar shift ka daam doge.

`LinkedList` shift nahi karti. Har node agle aur pichhle ko point karta hai. `addFirst` aur `addLast` end pe node latkate hain. `get(i)` nazdeek wale end se chalta hai, isliye lambi list ka beech slow hai. Classroom roll jo row 40 pe koodta hai, `ArrayList` chahta hai. Queue jo sirf ends chhue, `LinkedList` chah sakti hai. Zyadatar rolls `ArrayList` hain.

| | ArrayList | LinkedList |
| --- | --- | --- |
| Kya hai | Badhta hua array | Nodes ki chain |
| Syntax | `new ArrayList<String>()` aur `get(i)` | `addFirst`, `addLast`, `get(i)` chalta hai |
| Kab use karo | Index se padhna, end pe add | Sirf ends pe add ya remove |
| Speed ya memory | `get` kood hai. Beech mein insert shift karta hai. Growth lagbhag 1.5 guna copy | Ends saste. `get(i)` chalta hai. Har element pe extra pointers |
| Common pitfall | Loop mein `add(0, x)` | Ise isliye chunna kyunki naam advanced lage |

Kaun sa chunoon? `ArrayList`, jab tak end-only kaam nap kar na lo. Programs dono dikhate hain taaki farak dikhe. Roll `ArrayList` use karti hai.

### Iterator aur asList

Walk jo for-each ke dauran `names.remove` kare, `ConcurrentModificationException` throw karti hai. for-each iterator use karta hai. Iterator dekhta hai ki list uske neeche badal gayi. Woh crash yahan nahi chalta. Fix `Iterator.remove` hai, jo iterator khud karta hai, isliye woh consistent rehta hai.

`Arrays.asList(row)` array ko lapet-ta hai. `set` array tak likhta hai. `add` aur `remove` `UnsupportedOperationException` throw karte hain kyunki size array ki length hai. Woh throw nahi chalta. Jab row badhe, nayi `ArrayList` mein copy karo: `new ArrayList<String>(Arrays.asList(row))`.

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

Teen add, phir `set` Rahul ko Ravi se badalta hai aur size 3 rehta hai. `get(0)` Meera hai. Aman ab bhi index 2 pe hai, isliye `contains` true hai aur `indexOf` 2 hai. `remove(2)` Aman hatata hai. Print list ka apna text hai, `[Meera, Ravi]`. `size` se aage `get` throw karega. Woh call nahi chalti.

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

`add` pehle idli rakhta hai. `addFirst` chai aage latkata hai. `addLast` vada end pe latkata hai. Teen nodes pe `get(0)` aur `get(2)` theek hain. Lambi chain pe beech ka `get` chalta hai. Yeh list chhoti hai isliye walk dikhti nahi. Shakal phir bhi chain hai, sheet nahi.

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

`hasNext` poochta hai kya node bacha hai. `next` use return karta hai aur aage badhta hai. `remove` woh element hatata hai jo `next` ne abhi diya, aur walk ke dauran sirf wahi call surakshit hai. Yahan `names.remove` `ConcurrentModificationException` throw karta. Fix `it.remove()` hai. Jo list bachti hai woh Meera aur Aman hai.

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

`set(1, "DSA")` list ka slot 1 aur array ka slot 1 badalta hai, isliye `row[1]` DSA hai. Size 2 rehta hai. `fixed.add("OS")` `UnsupportedOperationException` throw karta. Badhana ho to copy banao. Shared array hi phanda hai: baad mein `row` ka edit `fixed` mein dikhta hai.

Khud try karo. `ArrayList` Meera phir Rahul add karti hai. Aap `remove(0)` karte ho. `size` kya hai, aur `get(0)` kya return karta hai?

:::answer
size 1 hai. get(0) Rahul hai. remove(0) ne Meera hataya aur Rahul ko index 0 pe shift kiya. List ne khaali chhed nahi chhoda. get(1) ab end ke baad hota aur call nahi hota.
:::

## Common mistakes

- Bina `<String>` ke raw `ArrayList`. Compiler element check band kar deta hai.
- Index ki jagah size se `get`. Aakhri index `size - 1` hai.
- for-each ke andar `names.remove`. `Iterator.remove` use karo.
- `asList` ke baad `add`. Size fixed hai. Pehle `ArrayList` mein copy karo.
- Index se padhi jaane wali roll ke liye `LinkedList` chunna.
- `size` ko chhupi jagah samajhna. `size` element count hai. Growth andar hai.

## Summary

- **ArrayList.** Badhta hua array. `get` koodta hai. End pe add aam case hai. Growth lagbhag 1.5 guna hai.
- **LinkedList.** Chain. Ends saste. `get(i)` chalta hai.
- **Brackets.** `ArrayList<String>` strings rakhti hai. Unhe mat girao.
- **Iterator.** `hasNext`, `next`, aur `remove`. Wahi `remove` surakshit delete hai.
- **asList.** Yeh array lapet-ti hai. `set` likhta hai. `add` nahi chalta.

Aage set har id ek baar rakhta hai. Order chunav hai: hash, arrival, ya sorted. `equals` aur `hashCode` saath chalte hain.

## Practice

1. Roll Meera, Rahul, aur Aman add karti hai, phir `set(1, "Ravi")` aur `remove(2)`. List ke liye kya print hota hai?

:::answer
[Meera, Ravi]. set ne Rahul badla aur size nahi badla. remove(2) ne Aman hataya, jo ab bhi index 2 pe tha. Remove se pehle size 3 tha. Print list ka apna format hai, brackets aur comma ke saath.
:::

2. for-each list pe chal raha hai aur body `names.remove` call karti hai. Kya throw hota hai, aur kaun sa fix `"skip"` phir bhi hataye?

:::answer
ConcurrentModificationException. for-each ka iterator woh badlav dekhta hai jo usne nahi kiya. Fix Iterator it = names.iterator() hai, aur it.remove() jab it.next() skip de. Wahi delete hai jo iterator allow karta hai. Bachi hui list baaki naam hain, order mein.
:::

## Interview Q&A

:::qa
ArrayList ek slot se kyun nahi, lagbhag 1.5 se kyun badhti hai?
---
Jo add spare room na paaye, naya array banata hai aur purane elements copy karta hai. Ek slot se badhna har add pe copy karta, wahi daam jo loop mein plus se String banane ka hai. old + (old >> 1) se badhna kam copy karta hai aur khali slots ka sirf hissa barbaad karta hai. Khali constructor 10 ki jagah se shuru hota hai. size elements ki ginti hai, woh jagah nahi. Jagah print karne ki zaroorat nahi.
:::

:::qa
LinkedList galat default kab hai?
---
Jab aap index se get karte ho. get(i) chain ko nazdeek wale end se chalata hai. Jo roll har request pe row 40 padhe, woh walk ka daam deta hai. ArrayList ka get kood hai. LinkedList tab jeetta hai jab aap ends pe add ya remove karte ho aur beech mein index nahi karte. ArrayList pe add(0, name) har element shift karta hai, isliye unka loop slow ArrayList case hai. Is course ki zyadatar lists ArrayList hain.
:::

:::qa
Arrays.asList asal mein kya return karta hai?
---
Fixed size ki list jo array pe tiki hai. set array ka slot likhta hai, jo FixedRow dikhata hai: row[1] DSA ban jata hai. add aur remove UnsupportedOperationException throw karte hain kyunki length nahi badal sakti. List aur array wahi storage hain. Agar row badhe, copy karo: new ArrayList<String>(Arrays.asList(row)). asList ko normal ArrayList mat samjho.
:::

:::qa
for-each ke andar remove kyun fail hota hai?
---
for-each iterator use karta hai. Iterator check karta hai ki list uske banne ke baad nahi badli, siwaye uske apne remove ke. names.remove list badalta hai aur iterator ka agla step ConcurrentModificationException throw karta hai. it.remove() us element pe call karo jo next ne abhi diya. hasNext aur next walk hain. next ke bina remove, ya do remove, bhi galat hain. Ek next, phir zyada se zyada ek remove.
:::

:::qa
Angle brackets ka matlab kya hai?
---
ArrayList<String> woh list hai jiske elements strings hon. Compiler galat type ka add mana karta hai. ArrayList<Integer> wrapper rakhti hai, nanga int nahi, kyunki list objects rakhti hai. Brackets giraana raw list hai aur check band kar deta hai. Mat karo. Generics wala chapter erasure aur bounds samjhayega. Is chapter ko sirf vaada chahiye: element ka type brackets mein likha hai, aur aap use rakhte ho.
:::
