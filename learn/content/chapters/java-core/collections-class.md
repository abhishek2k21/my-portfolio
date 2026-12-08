---
title: Collections class
slug: collections-class
section: java-core
description: Collections list ko sort, reverse, aur search karta hai. Yeh class static methods ki hai, list khud nahi. binarySearch ko sorted list chahiye.
tags: [collections, sort, binarysearch]
template: concept
---

## Why it matters

Sort haath se likh sakte ho. Nahi likhna chahiye, jab list maujood ho aur elements apna order jaante hon. `Collections.sort` strings ki `List` sort karta hai. `binarySearch` phir Meera ko shuru se walk kiye bina dhoondhta hai, aur sirf tab jab list ab bhi sorted ho. Reversed list pe search negative number deta hai jo log "gayab" ki tarah nahi padhte. Interviewer sort chahta hai, sorted-list ka rule, `min` aur `max`, aur is class aur `Arrays` ka farak. Asli job mein fee list jise ek baar sort karo receipt ke naam se pehle.

## Definition

`Collections` static methods ki class hai jo lists aur doosri collections pe chalti hai. Yeh list nahi hai. `sort`, `reverse`, `min`, `max`, `frequency`, aur `binarySearch` woh methods hain jo fresher se poochhe jaate hain.

Clerk socho jiske paas roll pehle se hai. Sort rows ko order mein karna hai. Search phir kitaab beech se kholna hai. Roll ab bhi aapki `ArrayList` hai. `Collections` uski jagah nahi leti.

Chhota example: Rahul, Aman, Meera `[Aman, Meera, Rahul]` ban jaate hain, aur Meera ka `binarySearch` `1` deta hai.

## How it works

### Pehle sort, phir search

`Collections.sort(names)` list ko usi jagah sort karta hai. Wahi list object badalta hai. Strings letters se sort hoti hain, jo `TreeSet` bhi use karta tha. Aap comparisons nahi likhte. Custom card ko `Comparable` ya `Comparator` chahiye. Woh agle chapters hain. Yeh chapter strings aur `Integer` sort karta hai, jo pehle se compare karte hain.

`binarySearch` maanta hai list usi order mein sorted hai. Value maujood ho to index return karta hai. Aman, Meera, Rahul ke baad Meera index 1 pe hai. Value gayab ho to result negative hai. Woh negative number batata hai value kahan insert hoti. Negative result ko index mat samjho. Jo list abhi reverse ki ho, uspe `binarySearch` mat call karo. Search galat hai chahe throw na ho. Sort karo, phir search, aur beech mein order mat bigaado.

`reverse` list ko usi jagah palat deta hai. Aman, Meera, Rahul, Rahul, Meera, Aman ban jaate hain. `min` aur `max` ko pehle sort nahi chahiye. Woh list chalte hain. `frequency` ginti hai kitne elements sample ke `equals` hain. `shuffle` order random badalta hai, isliye yeh programs use nahi chalate. Test ek shuffled line expect nahi kar sakta.

### Arrays nahi, aur nayi list nahi

`Arrays.sort` array sort karta hai. `Collections.sort` `List` sort karta hai. Library card ki shelf array thi. Roll ab list hai. Jo method holder se mile, use call karo. `Arrays.asList` pul thi. `Collections` list nahi badhati aur `ArrayList` versus `LinkedList` nahi chunti. Woh us list ko edit ya padhti hai jo aap dete ho.

`unmodifiableList` woh view deta hai jo `add` mana kare. Neeche ki list phir bhi badal sakti hai agar original reference rakho aur wahan add karo. View ek darwaze ka taala hai, copy nahi. In programs ko view nahi chahiye. Naam yahan hai taaki yeh na samjho ki `Collections` sirf sort karta hai.

| | Collections.sort | Arrays.sort |
| --- | --- | --- |
| Kya hai | List ko usi jagah sort | Array ko usi jagah sort |
| Syntax | `Collections.sort(names)` | `Arrays.sort(row)` |
| Kab use karo | Roll ArrayList hai | Shelf ab bhi String[] hai |
| Speed ya memory | List ki apni storage | Array ki apni storage |
| Common pitfall | reverse ke baad binarySearch | List aur array ko ek holder samajhna |

Kaun sa chunoon? Variable `List` ho to `Collections`. Array ho to `Arrays`. Sirf sort ke liye doosre type mein copy mat karo, jab tak woh type pehle se chahiye na ho.

Khali list ka `min` throw karta hai. Jis list ko bhara na ho, uspe call mat karo. List khali ho sake to pehle `isEmpty` check karo. Neeche ke programs khali nahi hain.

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

Sort Aman ko pehle, Meera ko index 1 pe, Rahul ko aakhir mein rakhta hai. `binarySearch` 1 deta hai. Reverse us order ko palat deta hai. Aman ki `frequency` 1 hai. `min` aur `max` letter order se Aman aur Rahul hain, aur unhe farak nahi padta ki list reverse ho chuki. Reverse ke baad `binarySearch` is program mein nahi hai kyunki list ab sorted nahi.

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

`max` 90 hai aur `min` 40, kisi sort se pehle. 71 ki `frequency` 1 hai. Reverse 40, phir 90, phir 71 likhta hai. `Integer` values numbers ki tarah compare karti hain, jo wrapper ka `compareTo` hai, aapke liye pehle se likha. Aapne use nahi likha.

Khud try karo. Sorted list Aman, Meera, Rahul hai. Aap `"Zara"` ka `binarySearch` karte ho. Kya result aisa index hai jo `get` ko de sako?

:::answer
Nahi. Zara gayab hai, isliye result negative hai. Negative number slot nahi hai. Use get mein mat do. List Aman, Meera, Rahul rehti hai. Pehle sort, phir search, aur sirf non-negative result ko index samjho.
:::

## Common mistakes

- Unsorted ya reversed list pe `binarySearch` aur number pe bharosa.
- Negative search result ko index banana.
- Khali list pe `min`.
- Sochna ki `Collections` list hai jisme `add` karo. Methods static hain. List argument hai.
- Holder `ArrayList` ho aur `Arrays.sort` se sort karna.
- `shuffle` ka ek sahi output expect karna. Nahi hota. Yeh programs use nahi chalate.

## Summary

- **Usi jagah.** `sort` aur `reverse` us list ko edit karte hain jo aap dete ho. `sort` void return karta hai.
- **Search.** `binarySearch` ko wahi sorted order chahiye. Maujood value index deti hai. Gayab value negative number deti hai.
- **Walk.** `min`, `max`, aur `frequency` ko sort nahi chahiye.
- **Holder se milao.** `List` ke liye `Collections`. Array ke liye `Arrays`.
- **Random nahi.** `shuffle` test output nahi. Expected lines mein mat lao.

Aage chhota gate register hai: swipes list mein, unique naam set mein, fees map mein, aur total se pehle ek sort.

## Practice

1. List Rahul, Aman, Meera hai. `Collections.sort` ke baad kya print hota hai, aur Meera ka `binarySearch` kya return karta hai?

:::answer
[Aman, Meera, Rahul]. Meera index 1 pe hai, isliye binarySearch 1 deta hai. Sort ne wahi list badli. Sort se pehle search bharose layak index nahi. Reverse ke baad tab tak search mat karo jab tak dubara sort na karo.
:::

2. Marks 71, 90, aur 40 hain. `max`, `min`, aur `reverse` ke baad list kya dikhati hai?

:::answer
max 90 hai aur min 40. Unhe list sorted hone ki zaroorat nahi. reverse [40, 90, 71] print karta hai. 71 ki frequency 1 hai kyunki 71 ek baar aata hai. Integer values numbers ki tarah compare karti hain.
:::

## Interview Q&A

:::qa
binarySearch se pehle list sorted kyun honi chahiye?
---
binarySearch list ko aadha kaat-ta hai aur maanta hai ki beech se pehle sab chhota hai aur baad sab bada. Yeh sirf sort order mein sach hai. Rahul, Meera, Aman pe aadhe jhoot hain, aur jo number mile use index mat samjho. SortNames pehle sort karta hai, Meera ko 1 pe paata hai, phir reverse. Reverse ke baad search nahi karta. Negative result ka matlab gayab hai, ya kam se kam slot nahi. Use get mein mat do.
:::

:::qa
Kya min aur max ko sort chahiye?
---
Nahi. Woh har element chalte hain. MarkStats kisi sort se pehle 90 aur 40 print karta hai. Sort binarySearch ke liye hai aur us printout ke liye jo order mein chahiye. Khali list ka min throw karta hai, isliye jab rows na hon isEmpty check karo. frequency bhi chalti hai, aur equals use karti hai. Us list mein ek 71 frequency 1 banata hai.
:::

:::qa
Collections.sort Arrays.sort se alag kaise hai?
---
Collections.sort List leta hai aur use usi jagah sort karta hai. Arrays.sort array leta hai. Library card ki shelf array thi, isliye tab Arrays.sort tool tha. ArrayList ki roll Collections.sort use karti hai. Sirf doosra method call karne ke liye beech mein copy barbaad kaam hai. asList pul hai jab array pehle se ho aur list view chahiye, aur us view ka size fixed rehta hai.
:::

:::qa
reverse baad ke binarySearch ka kya karta hai?
---
reverse order usi jagah palat deta hai. Aman, Meera, Rahul, Rahul, Meera, Aman ban jaate hain. List ab ascending sorted nahi. binarySearch ascending maanta hai, isliye reverse ke baad search naam ka index nahi. Search chahiye to dubara sort karo. min aur max reverse ke baad bhi chalte hain, kyunki unhe order nahi chahiye. SortNames reverse ke baad min aur max print karta hai aur woh Aman aur Rahul hi rehte hain.
:::

:::qa
Kya Collections ek collection hai?
---
Nahi. Yeh static methods ki class hai. Aap new Collections() nahi likhte. Jo list bana chuke ho use dete ho. sort void return karta hai aur us list ko edit karta hai. Naam plural hai aur type List, Set, ya Map nahi. Woh holders hain. Collections toolbox hai. unmodifiableList woh view hai jo us view pe add mana kare. Original list badal sakti hai agar aapne use rakha ho. Is chapter ke programs sort aur search karte hain. Woh list ko wrap nahi karte.
:::
