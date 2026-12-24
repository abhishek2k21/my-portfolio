---
title: Collections class
slug: collections-class
section: java-core
description: Collections class list ko sort, reverse, aur search karti hai, aur yeh list khud nahi hai.
tags: [collections, sort, binarysearch]
template: concept
---

## Why it matters

Sorting ka code aap khud haath se bhi likh sakte ho, lekin jab list pehle se maujood ho aur elements apna order jaante hon, to khud likhne ki zaroorat nahi hai. `Collections.sort` strings ki `List` ko sort kar deta hai, aur uske baad `binarySearch` shuru se end tak loop chalaye bina `"Meera"` ko dhoondh leta hai. Lekin yeh tabhi sahi kaam karta hai jab list ab bhi sorted ho—agar aapne list reverse kar di aur phir search kiya, to woh ek negative number dega jise kai log galti se valid index ya sirf "gayab" maan lete hain. Interview mein aapse sorting, `binarySearch` ke sorted-list rule, `min` aur `max`, aur `Collections` vs `Arrays` ke farak ke baare mein poocha jata hai. Asli job mein fee list ek baar sort hoti hai, taaki receipt par naam sahi order mein aayein.

## Definition

`Collections` static methods ki ek utility class hai, jiska matlab hai ki aap iske methods ko object banaye bina seedha class ke naam se call karte ho. Yeh methods lists aur doosri collections par kaam karte hain, par `Collections` khud koi list nahi hai. Freshers se aksar `sort`, `reverse`, `min`, `max`, `frequency`, aur `binarySearch` jaise methods poochhe jaate hain.

Chhota example: `Rahul`, `Aman`, aur `Meera` sort hone ke baad `[Aman, Meera, Rahul]` ban jaate hain, aur `"Meera"` ke liye `binarySearch` `1` return karta hai.

## How it works

### Pehle sort, phir search

`Collections.sort(names)` list ko usi jagah (in place) sort karta hai, yani wahi purana list object badal jata hai. Strings apne letters ke alphabetical order se sort hoti hain, bilkul waise hi jaise `TreeSet` karta tha, isliye aapko comparison khud nahi likhna padta. Agar aapke paas custom `Card` class hai, to uske liye `Comparable` ya `Comparator` chahiye hoga jo hum agle chapters mein padhenge—is chapter mein hum sirf `String` aur `Integer` sort kar rahe hain kyunki yeh pehle se compare karna jaante hain.

`binarySearch` maan kar chalta hai ki list usi ascending order mein sorted hai. Agar value list mein hai to woh uska index return karta hai, jaise `[Aman, Meera, Rahul]` mein `"Meera"` index `1` par hai. Agar value nahi milti hai, to ek negative number aata hai jo batata hai ki nayi value kis jagah insert hoti. Negative result ko kabhi index mat samjho, aur jis list ko aapne abhi `reverse` kiya hai us par `binarySearch` mat chalao—koi error throw na hone par bhi search galat result dega. Hamesha pehle sort karo, phir search karo, aur beech mein order mat bigaado.

`reverse` list ke order ko usi jagah palat deta hai, jisse `Aman, Meera, Rahul` ban jaate hain `Rahul, Meera, Aman`. `min` aur `max` ko pehle se sorted list nahi chahiye kyunki woh poori list mein ek-ek element check karte hain. `frequency` yeh ginti hai ki kitne elements diye gaye sample ke `equals` hain. `shuffle` list ka order random kar deta hai, isliye humare programs use nahi chalate kyunki test kisi random output ko expect nahi kar sakta.

### Arrays nahi, aur nayi list nahi

Hamesha apne container ke hisaab se sahi class use karo: `Arrays.sort` array ko sort karta hai, jabki `Collections.sort` ek `List` ko sort karta hai. `Arrays.asList` array aur list ke beech ek bridge tha, lekin `Collections` na to list ka size badhata hai aur na hi `ArrayList` ya `LinkedList` ke beech chunta hai—woh bas aapki di hui list ko padhta ya edit karta hai.

`unmodifiableList` ek aisa read-only view deta hai jo `add` karne se mana kar deta hai. View ka matlab hai wahi list ek naye darwaze se dikhna, koi alag copy nahi—isliye agar aapke paas original list ka reference hai aur aap usme kuch add karte ho, to neeche ki list phir bhi badal jayegi. In programs mein humein is view ki zaroorat nahi hai, par naam jaanna zaroori hai taaki aapko yeh na lage ki `Collections` sirf sorting karta hai.

| | Collections.sort | Arrays.sort |
| --- | --- | --- |
| Kya hai | List ko usi jagah sort | Array ko usi jagah sort |
| Syntax | `Collections.sort(names)` | `Arrays.sort(row)` |
| Kab use karo | Roll ArrayList hai | Shelf ab bhi String[] hai |
| Speed ya memory | List ki apni storage | Array ki apni storage |
| Common pitfall | reverse ke baad binarySearch | List aur array ko ek holder samajhna |

Kaun sa chunoon? Variable `List` ho to `Collections`. Array ho to `Arrays`. Sirf sort ke liye doosre type mein copy mat karo, jab tak woh type pehle se chahiye na ho.

Khali list par `min` call karne se exception throw hota hai, isliye agar list khali hone ka chance ho to pehle `isEmpty()` check kar lo. Neeche ke programs mein lists khali nahi hain.

## Example

Pehle naam ki list ko sort, search, aur reverse karke dekhte hain. Chhah output lines guess karein.

```java SortNames.java run
import java.util.ArrayList;
import java.util.Collections;

public class SortNames {
    public static void main(String[] args) {
        // binarySearch is valid only while the list stays sorted
        ArrayList<String> names = new ArrayList<String>();
        names.add("Rahul");
        names.add("Aman");
        names.add("Meera");
        Collections.sort(names);
        System.out.println(names);
        System.out.println(Collections.binarySearch(names, "Meera"));
        Collections.reverse(names);
        System.out.println(names);
        System.out.println(Collections.frequency(names, "Aman"));
        System.out.println(Collections.min(names));
        System.out.println(Collections.max(names));
    }
}
```

**Expected output**

```output
[Aman, Meera, Rahul]
1
[Rahul, Meera, Aman]
1
Aman
Rahul
```

`Collections.sort(names)` `"Aman"` ko pehle, `"Meera"` ko index `1` par, aur `"Rahul"` ko aakhir mein rakhta hai, isliye `binarySearch` `"Meera"` ke liye `1` return karta hai. Uske baad `reverse` order palat kar `[Rahul, Meera, Aman]` kar deta hai. `frequency` `"Aman"` ki ginti `1` batata hai, aur `min` tatha `max` alphabetical order se `"Aman"` aur `"Rahul"` hi dete hain kyunki woh poori list scan karte hain, sort order par depend nahi karte. Dhyaan dein ki `reverse` ke baad hum `binarySearch` nahi chalate kyunki list ab ascending sorted nahi hai.

Ab integer marks par `max`, `min`, `frequency`, aur `reverse` dekhte hain. Chaar output lines guess karein.

```java MarkStats.java run
import java.util.ArrayList;
import java.util.Collections;

public class MarkStats {
    public static void main(String[] args) {
        // min and max walk; they do not need a prior sort
        ArrayList<Integer> marks = new ArrayList<Integer>();
        marks.add(71);
        marks.add(90);
        marks.add(40);
        System.out.println(Collections.max(marks));
        System.out.println(Collections.min(marks));
        System.out.println(Collections.frequency(marks, 71));
        Collections.reverse(marks);
        System.out.println(marks);
    }
}
```

**Expected output**

```output
90
40
1
[40, 90, 71]
```

Bina pehle sort kiye bhi `max` `90` aur `min` `40` return karta hai, aur `frequency(marks, 71)` `1` deta hai. `reverse` list ko `[40, 90, 71]` bana deta hai. `Integer` values wrapper ke built-in `compareTo` se numbers ki tarah compare hoti hain.

Khud try karo: sorted list `[Aman, Meera, Rahul]` hai, aur aap `Collections.binarySearch(names, "Zara")` chalate hain. Kya return value ko `get` mein pass kiya ja sakta hai?

:::answer
Nahi. Kyunki `"Zara"` list mein nahi hai, `binarySearch` ek negative number return karta hai jo `get` ke liye valid index nahi hai. Hamesha pehle sort karein, phir search karein, aur sirf non-negative return value ko hi index maanein.
:::

## Common mistakes

- Unsorted ya reversed list par `binarySearch` ke result par bharosa karna.
- Negative `binarySearch` result ko seedha `get(index)` mein pass karna.
- Khali list par bina `isEmpty()` check kiye `min` ya `max` call karna.
- `Collections` ko ek container samajhna jisme `add` kiya ja sake—iske methods `static` hain aur aapki list argument ke roop mein jaati hai.
- Jab variable `ArrayList` ho tab array ke bajaye `Arrays.sort` use karna.
- Jahan ek fixed output chahiye ho wahan `Collections.shuffle` chalana.

## Summary

- **In-place badlav:** `sort` aur `reverse` aapki di hui list ko usi jagah edit karte hain aur `void` return karte hain.
- **Searching:** `binarySearch` ke liye ascending sorted order zaroori hai; element milne par index aur na milne par negative number milta hai.
- **Full scan:** `min`, `max`, aur `frequency` unsorted list par bhi chalte hain kyunki woh har element ko check karte hain.
- **Container match karein:** `List` ke liye `Collections` aur array ke liye `Arrays` use karein.
- **Predictable output:** Jab fixed output check karna ho toh `shuffle` se bachein.

Aage ek chhota gate register hai jisme swipes list mein, unique naam set mein, fees map mein, aur total se pehle sorting chalti hai.

## Practice

1. List mein `Rahul`, `Aman`, `Meera` hain. `Collections.sort` ke baad kya print hoga, aur `"Meera"` ke liye `binarySearch` kya return karega?

:::answer
`[Aman, Meera, Rahul]`, aur `binarySearch` `1` return karega kyunki `"Meera"` index `1` par hai. `sort` list ko in-place badalta hai; sort se pehle ya `reverse` ke baad dubara sort kiye bina `binarySearch` par bharosa na karein.
:::

2. Marks `71`, `90`, aur `40` hain. `max` aur `min` kya honge, aur `reverse` ke baad list kya dikhayegi?

:::answer
`max` `90` aur `min` `40` honge (dono ko pehle sort karne ki zaroorat nahi), aur `reverse` ke baad list `[40, 90, 71]` ho jayegi. `71` ki `frequency` `1` hai aur `Integer` values numbers ki tarah compare hoti hain.
:::

## Interview Q&A

:::qa
binarySearch se pehle list ka sorted hona kyun zaroori hai?
---
`binarySearch` beech ke element ko dekhkar har step par aadhi list chhod deta hai, yeh maante hue ki chhoti values left mein aur badi values right mein hain. Yeh sirf ascending sorted order mein sach hota hai; `[Rahul, Meera, Aman]` jaisi unsorted list par midpoint check galat disha mein jaata hai aur bharose layak number nahi deta. `SortNames` pehle sort karta hai, `"Meera"` ko `1` par paata hai, aur phir `reverse` karta hai—`reverse` ke baad search nahi karta aur negative result ko `get` mein nahi deta.
:::

:::qa
Kya min aur max ko sorted list chahiye hoti hai?
---
Nahi, kyunki dono methods shuru se end tak har element ko scan karte hain. `MarkStats` kisi sort ke bina hi `90` aur `40` print karta hai; sorting sirf `binarySearch` ya ordered output ke liye chahiye. Khali list par `min` ya `max` call karne se `NoSuchElementException` aati hai, isliye pehle `isEmpty()` check karein. `frequency` bhi poori list ko `equals` se scan karta hai.
:::

:::qa
Collections.sort aur Arrays.sort mein kya farak hai?
---
`Collections.sort` ek `List` ko in-place sort karta hai, jabki `Arrays.sort` ek array ko in-place sort karta hai. Hamesha apne container ke hisaab se method chunein—`ArrayList` ke liye `Collections.sort` aur `String[]` ke liye `Arrays.sort`—bina sirf sort karne ke liye doosre type mein copy kiye. Agar pehle se array hai aur fixed-size `List` view chahiye, toh `Arrays.asList` dono ko jodta hai.
:::

:::qa
reverse chalane ka baad ke binarySearch par kya asar padta hai?
---
`reverse` list ke order ko usi jagah palat deta hai, jaise `[Aman, Meera, Rahul]` ko `[Rahul, Meera, Aman]` bana deta hai. Kyunki list ab ascending order mein sorted nahi hai, baad mein `binarySearch` chalane par galat result milega. Search karne se pehle dubara sort karein, halanki `min` aur `max` `reverse` ke baad bhi sahi chalte hain (jaisa `SortNames` mein dikhta hai).
:::

:::qa
Kya Collections khud ek collection hai?
---
Nahi. `Collections` static methods ki ek utility class hai—aap kabhi `new Collections()` nahi likhte, balki apni bani hui `List` ko argument mein dete hain. `List`, `Set`, aur `Map` container interfaces hain, jabki `Collections` ek toolbox hai (jisme `unmodifiableList` jaise helpers bhi aate hain, jo original list par ek read-only view deta hai).
:::
