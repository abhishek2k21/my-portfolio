---
title: Lists
slug: lists
section: java-core
description: ArrayList slots ki ek row hai jo badh sakti hai, aur LinkedList beech tak chalte hue slow rehti hai.
tags: [arraylist, linkedlist, iterator]
template: concept
---

## Why it matters

Array ka size baad mein nahi badalta. Subah aapko pata nahi hota kitne naam aayenge. `ArrayList` tab naya slot jodti hai jab `add` chalta hai. Index se seedha us slot par jaate ho, isliye `get` tez hota hai. `LinkedList` doosri shakal hai. Ends par add sasta hai. Beech tak aap nodes ginte ho, isliye woh slow hota hai. Interviewer yeh farak poochta hai. Woh growth ka 1.5 bhi poochta hai. Woh `Arrays.asList` ki fixed size poochta hai. Woh yeh bhi poochta hai ki walk ke beech `list.remove` `ConcurrentModificationException` kyun throw karta hai. Is exception ka matlab yeh hai ki list tab badli jab koi us par chal raha tha. Asli job mein naam ki roll khali shuru hoti hai. Naya array banaye bina student judta hai.

## Definition

List items ko order mein rakhti hai, aur aap end par aur items jod sakte ho. `ArrayList` un items ko slots ki ek row mein rakhti hai, aur woh row badh sakti hai. `LinkedList` har item ko ek node mein rakhti hai. Node agle node ko point karta hai. Dono ek element type ki `List` hain.

Chhota example: Meera, Rahul, aur Aman add karo. Phir `set(1, "Ravi")` karo. Aman hatne ke baad list `[Meera, Ravi]` print karti hai.

## How it works

### Element ka type

`ArrayList<String>` ka matlab yeh list strings rakhti hai. Angle brackets element ka type likhte hain. Compiler int ka `add` mana karta hai. Bina brackets wali raw `ArrayList` woh check band kar deti hai. Aisi mat likho. Erasure aur bounds generics wale chapter mein hain. Yahan brackets ka seedha matlab yeh hai. Yeh list strings ki hai. Marks objects hon to `ArrayList<Integer>` likho. `Integer` wahi wrapper hai jo aap pehle padh chuke ho. List nanga `int` nahi rakhti.

`add` element ko end par rakhta hai. In lists par woh true return karta hai. `get(index)` ek slot padhta hai. Index 0 pehla hai. Array wala hi rule hai. `set(index, value)` value badalta hai. Size nahi badalta. `remove(index)` element hatata hai aur baaki ko left shift karta hai. Isliye baad ke indexes hilte hain. `size` batata hai kitne elements hain. Chhupi hui extra jagah `size` nahi hai. `contains` aur `indexOf` elements par chalte hain. Woh `equals` use karte hain. `isEmpty` tab true hota hai jab size 0 ho.

### add aksar sasta kyun hai

Khali constructor se `ArrayList` 10 elements ki jagah se shuru hoti hai. Jab `size` us jagah se aage nikalne lage, woh bada array banati hai. Purane elements copy ho jaate hain. Nayi length `old + (old >> 1)` hoti hai. Yeh lagbhag 1.5 guna hai, ek chhote minimum bump ke saath. Aap woh extra jagah print nahi karte. Uske liye public getter nahi hai. Jo dikhta hai woh `size` hai. 10 elements ki copy sasti hai. Har `add` par copy, bina spare room, wahi problem hai jo loop mein `String` jodne se hoti hai. Spare room isliye hai ki end par `add` aam kaam hai. Index 0 par `add` har element ko shift karta hai. Woh slow case hai. Loop mein woh karo to har baar shift ka daam doge.

`LinkedList` shift nahi karti. Har node agle aur pichhle node ko point karta hai. `addFirst` aur `addLast` end par naya node latkate hain. `get(i)` nazdeek wale end se chalta hai. Lambi list ka beech isliye slow hai. Jo list row 40 seedha padhe, usko `ArrayList` chahiye. Jo queue sirf ends chhue, usko `LinkedList` chal sakti hai. Zyadatar lists `ArrayList` hoti hain.

| | ArrayList | LinkedList |
| --- | --- | --- |
| Kya hai | Badhta hua array | Nodes ki chain |
| Syntax | `new ArrayList<String>()` aur `get(i)` | `addFirst`, `addLast`, `get(i)` chalta hai |
| Kab use karo | Index se padhna, end pe add | Sirf ends pe add ya remove |
| Speed ya memory | `get` kood hai. Beech mein insert shift karta hai. Growth lagbhag 1.5 guna copy | Ends saste. `get(i)` chalta hai. Har element pe extra pointers |
| Common pitfall | Loop mein `add(0, x)` | Ise isliye chunna kyunki naam advanced lage |

Kaun sa chunoon? `ArrayList`, jab tak aapne end-only kaam nap kar na liya ho. Programs dono dikhate hain taaki farak saaf dikhe. Roll `ArrayList` use karti hai.

### Iterator aur asList

for-each ke dauran `names.remove` karo to `ConcurrentModificationException` aati hai. for-each andar se iterator use karta hai. Iterator woh object hai jo list par ek-ek karke chalta hai. Woh dekhta hai ki list uske neeche badal gayi. Woh crash yahan nahi chalta. Fix `Iterator.remove` hai. Yeh delete iterator khud karta hai, isliye walk consistent rehti hai.

`Arrays.asList(row)` array ke upar ek list rakh deta hai. `set` usi array mein likhta hai. `add` aur `remove` `UnsupportedOperationException` throw karte hain. Is exception ka matlab yeh hai ki yeh list size badalne deti nahi. Size array ki length hai. Woh throw yahan nahi chalta. Jab row badhe, nayi `ArrayList` mein copy karo. `new ArrayList<String>(Arrays.asList(row))` likho.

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
