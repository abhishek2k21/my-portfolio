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

Sort, search, reverse. Lines guess karo.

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

Sort Aman ko pehle rakhta hai. Meera index 1 par hai. Rahul aakhir mein hai. `binarySearch` 1 deta hai. Reverse us order ko palat deta hai. Aman ki `frequency` 1 hai. `min` aur `max` letter order se Aman aur Rahul hain. Unhe farak nahi padta ki list reverse ho chuki. Reverse ke baad `binarySearch` is program mein nahi hai. List ab sorted nahi hai.

Marks, naam nahi. Chaar lines guess karo.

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

`max` 90 hai aur `min` 40, kisi sort se pehle. 71 ki `frequency` 1 hai. Reverse 40, phir 90, phir 71 likhta hai. `Integer` values numbers ki tarah compare karti hain. Yeh wrapper ka `compareTo` hai, aapke liye pehle se likha. Aapne use nahi likha.

Khud try karo. Sorted list Aman, Meera, Rahul hai. Aap `"Zara"` ka `binarySearch` karte ho. Kya result aisa index hai jo `get` ko de sako?

:::answer
Nahi. Zara gayab hai, isliye result negative hai. Negative number slot nahi hai. Use get mein mat do. List Aman, Meera, Rahul rehti hai. Pehle sort, phir search, aur sirf non-negative result ko index samjho.
:::

## Common mistakes

- Unsorted ya reversed list par `binarySearch` aur number par bharosa.
- Negative search result ko index banana.
- Khali list par `min`.
- Yeh maan lena ki `Collections` list hai jisme `add` karo. Methods static hain. List argument hai.
- Holder `ArrayList` ho aur `Arrays.sort` se sort karna.
- `shuffle` ka ek sahi output expect karna. Nahi hota. Yeh programs use nahi chalate.

## Summary

- **Usi jagah.** `sort` aur `reverse` us list ko edit karte hain jo aap dete ho. `sort` void return karta hai.
- **Search.** `binarySearch` ko wahi sorted order chahiye. Maujood value index deti hai. Gayab value negative number deti hai.
- **Walk.** `min`, `max`, aur `frequency` ko sort nahi chahiye.
- **Holder se milao.** `List` ke liye `Collections`. Array ke liye `Arrays`.
- **Random nahi.** `shuffle` test output nahi. Expected lines mein mat lao.

Aage chhota gate register hai. Swipes list mein hain, unique naam set mein, fees map mein, aur total se pehle ek sort.

## Practice

1. List Rahul, Aman, Meera hai. `Collections.sort` ke baad kya print hota hai, aur Meera ka `binarySearch` kya return karta hai?

:::answer
[Aman, Meera, Rahul]. Meera index 1 par hai, isliye binarySearch 1 deta hai. Sort ne wahi list badli. Sort se pehle search bharose layak index nahi. Reverse ke baad tab tak search mat karo jab tak dubara sort na karo.
:::

2. Marks 71, 90, aur 40 hain. `max`, `min`, aur `reverse` ke baad list kya dikhati hai?

:::answer
max 90 hai aur min 40. Unhe list sorted hone ki zaroorat nahi. reverse [40, 90, 71] print karta hai. 71 ki frequency 1 hai kyunki 71 ek baar aata hai. Integer values numbers ki tarah compare karti hain.
:::

## Interview Q&A

:::qa
binarySearch se pehle list sorted kyun honi chahiye?
---
binarySearch list ko beech se do hisson mein dekhta hai. Woh maanta hai ki beech se pehle sab chhota hai aur baad sab bada. Yeh sirf sort order mein sach hai. Rahul, Meera, Aman par aadhe jhoot hain, aur jo number mile use index mat samjho. SortNames pehle sort karta hai, Meera ko 1 par paata hai, phir reverse. Reverse ke baad search nahi karta. Negative result ka matlab gayab hai, ya kam se kam slot nahi. Use get mein mat do.
:::

:::qa
Kya min aur max ko sort chahiye?
---
Nahi. Woh har element chalte hain. MarkStats kisi sort se pehle 90 aur 40 print karta hai. Sort binarySearch ke liye hai aur us printout ke liye jo order mein chahiye. Khali list ka min throw karta hai, isliye jab rows na hon isEmpty check karo. frequency bhi chalti hai, aur equals use karti hai. Us list mein ek 71 frequency 1 banata hai.
:::

:::qa
Collections.sort Arrays.sort se alag kaise hai?
---
Collections.sort List leta hai aur use usi jagah sort karta hai. Arrays.sort array leta hai. Pehle shelf array thi, isliye tab Arrays.sort tool tha. ArrayList ki roll Collections.sort use karti hai. Sirf doosra method call karne ke liye beech mein copy barbaad kaam hai. asList pul hai jab array pehle se ho aur list view chahiye, aur us view ka size fixed rehta hai.
:::

:::qa
reverse baad ke binarySearch ka kya karta hai?
---
reverse order usi jagah palat deta hai. Aman, Meera, Rahul, Rahul, Meera, Aman ban jaate hain. List ab ascending sorted nahi. binarySearch ascending maanta hai, isliye reverse ke baad search naam ka index nahi. Search chahiye to dubara sort karo. min aur max reverse ke baad bhi chalte hain, kyunki unhe order nahi chahiye. SortNames reverse ke baad min aur max print karta hai aur woh Aman aur Rahul hi rehte hain.
:::

:::qa
Kya Collections ek collection hai?
---
Nahi. Yeh static methods ki class hai. Aap new Collections() nahi likhte. Jo list bana chuke ho use dete ho. sort void return karta hai aur us list ko edit karta hai. Naam plural hai aur type List, Set, ya Map nahi. Woh holders hain. Collections toolbox hai. unmodifiableList woh view hai jo us view par add mana kare. Original list badal sakti hai agar aapne use rakha ho. Is chapter ke programs sort aur search karte hain. Woh list ko wrap nahi karte.
:::
