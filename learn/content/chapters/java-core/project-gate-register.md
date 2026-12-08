---
title: Project: Gate register
slug: project-gate-register
section: java-core
description: Swipes list mein aate hain. Set har naam ek baar rakhta hai. Map fee rakhta hai. Collections.sort receipt order karta hai, phir total walk hai.
tags: [project, list, map, set]
template: concept
---

## Why it matters

Jo gate har swipe jod de, Rahul ko do baar charge karegi jab woh card do baar hilaye. Jo gate sirf set rakhe, receipt ka order bhool sakti hai, aur fee store nahi karegi. Register ko teenon chahiye: raw swipes, unique naam, aur har naam ki amount. Interviewer ko yeh isliye pasand hai kyunki aap sawal ke hisaab se holder chunte ho, har cheez ke liye ek list nahi. Asli job mein desk har insaan ki ek line aur total print karti hai, aur doosri swipe ka bill nahi banati.

## Definition

Yeh project swipes ki list ko sorted receipt banata hai. `HashSet` har naam ek baar rakhta hai. `ArrayList` un unique naam ko rakhti hai taaki sort ho sakein. `HashMap` fee rakhta hai. Total sorted naam pe `get` ka jod hai.

Lunch pe mess gate socho. Swipe log har hilaana hai. Receipt har student ki ek line hai. Price board map hai. Aap Rahul ke 40 ko do baar nahi jodte kyunki log ne use do baar likha.

Chhota example: swipes Rahul, Meera, Rahul, Aman teen naam aur total 130 ban jaate hain.

## How it works

Swipes `ArrayList` mein padho. Yahan order arrival hai, duplicate Rahul samet. Us list ka `size` 4 hai. Is list ko sort mat karo agar ab bhi dekhna ho ki doosra Rahul hua. Log aur receipt alag sawal hain.

Log ko ek baar chalo. `seen.add(name)` pehli baar true deta hai aur doosri baar false. Sirf true wala case `unique` mein append hota hai. Yahi set chapter hai: `add` ka boolean "kya yeh naya tha" ka jawab hai. Walk ke baad `unique.size()` 3 hai. Rahul unique list mein ek baar hai, apni pehli swipe ki jagah pe.

`Collections.sort(unique)` receipt order karta hai. Strings letters se sort hoti hain, isliye Aman, phir Meera, phir Rahul. Unique list sort karo, raw log nahi. Log sort karne se do Rahul tab tak rehte hain jab tak ek hata na do. Set woh pehle hi kar chuka hai.

Fee map `HashMap<String, Integer>` hai. Print se pehle Aman 40, Meera 50, Rahul 40 put karo, warna `get` null hota aur unbox throw karta. Jo naam print karo woh key hona chahiye. `get` `Integer` return karta hai. Use `int` mein assign karo aur unbox safe hai kyunki aapne value put ki hai. Use `total` mein jodo, jo 0 se shuru hone wala `int` hai. `name + " " + amount` print karo taaki line stable ho. `total` aakhir mein print karo.

| | swipes ki list | naam ka set | fees ka map |
| --- | --- | --- | --- |
| Kya hai | Har hilaana, duplicates samet | Har insaan ek baar | Naam ki amount |
| Syntax | `swipes.add(name)` | `seen.add(name)` | `fee.put(name, 40)` |
| Kab use karo | Doosri swipe khona nahi | Do baar bill nahi | Price dhoondhna |
| Speed ya memory | ArrayList ki tarah badhti hai | Hash lookup | Hash lookup |
| Common pitfall | Sort karke phir bhi do baar bill | Arrival khona jab chahiye ho | Jo naam put na kiya uska `get` |

Kaun sa chunoon? Teenon rakho. Log list hai. "Pehle se dekha" set hai. Price map hai. `Collections.sort` sirf receipt list ke liye hai.

File nahi, thread nahi, aur custom comparison nahi. Naam strings hain. Fees `Integer` hain kyunki map objects rakhta hai. Total `int` hai taaki jod null na ho sake.

## Example

Chaar swipes, teen log. Sizes, teen lines, aur total guess karo.

```java GateRegister.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;

public class GateRegister {
    public static void main(String[] args) {
        // the second Rahul is in the log and not on the receipt
        ArrayList<String> swipes = new ArrayList<String>();
        swipes.add("Rahul");
        swipes.add("Meera");
        swipes.add("Rahul");
        swipes.add("Aman");
        HashSet<String> seen = new HashSet<String>();
        ArrayList<String> unique = new ArrayList<String>();
        for (String name : swipes) {
            if (seen.add(name)) {
                unique.add(name);
            }
        }
        System.out.println(swipes.size());
        System.out.println(unique.size());
        Collections.sort(unique);
        HashMap<String, Integer> fee = new HashMap<String, Integer>();
        fee.put("Aman", 40);
        fee.put("Meera", 50);
        fee.put("Rahul", 40);
        int total = 0;
        for (String name : unique) {
            int amount = fee.get(name);
            total = total + amount;
            System.out.println(name + " " + amount);
        }
        System.out.println(total);
    }
}
```

**Expected output**

```output
4
3
Aman 40
Meera 50
Rahul 40
130
```

Log mein chaar swipes hain. Set Rahul ko ek baar leta hai, isliye unique list mein teen naam hain. Sort Aman, Meera, Rahul print karta hai, arrival order nahi. Meera ki fee 50 hai. Baaki 40 hain. 40 + 50 + 40 = 130. Doosre Rahul ne aur 40 nahi joda. `fee.get` safe hai kyunki har printed naam put ho chuka tha.

`add` ka boolean hi poora gate faisla hai. Dono lines guess karo.

```java SecondSwipe.java run
import java.util.HashSet;

public class SecondSwipe {
    public static void main(String[] args) {
        // false means this person is already in the set
        HashSet<String> seen = new HashSet<String>();
        System.out.println(seen.add("Rahul"));
        System.out.println(seen.add("Rahul"));
    }
}
```

**Expected output**

```output
true
false
```

Pehli swipe nayi hai. Doosri nahi. `GateRegister` us false se `unique.add` chhodta hai. Boolean yahan print karna rule dikhata hai, baaki receipt ke bina. List ka `add` dono baar true deta aur dono Rahul rakhta.

Khud try karo. Fees 40, 50, aur 40 rehti hain, aur unique sorted naam Aman, Meera, Rahul hain. Total kya hai agar Meera ki fee 50 ki jagah 60 put ho?

:::answer
140. Aman 40 aur Meera 60 aur Rahul 40. Doosra Rahul phir bhi chauthi line nahi jodta. Log ka size 4 rehta hai aur unique list ka size 3. Sirf map ki value badli. get us key ki aakhri put value return karta hai.
:::

## Common mistakes

- Raw swipe list ka jod, taaki Rahul ka 40 do baar jude.
- Log sort karke sochna ki duplicate gaya. Sort list ko unique nahi karta.
- Jo naam put nahi hua uska `get`, phir null unbox.
- Receipt ki tarah `HashSet` print karna aur A-to-Z ki ummeed. `ArrayList` sort karo.
- Naam pe `==`. Set `equals` use karta hai, jo strings ke liye sahi hai.
- `Collections.sort` bhool kar arrival ko receipt order maan lena. Yeh receipt jaan boojh kar sorted hai.

## Summary

- **Log.** `ArrayList` har swipe rakhti hai, doosra Rahul samet. Size 4 hai.
- **Ek baar.** `HashSet.add` doosri baar false hai, isliye unique list ka size 3 hai.
- **Price.** Naam se `Integer` tak `HashMap`. Same key fee badal deti.
- **Receipt.** `Collections.sort` phir walk jo `get` ko `int` total mein jode.
- **130.** 40 + 50 + 40. Duplicate swipe doosra bill nahi.

Aage type apna sort order likh sakti hai. Woh `Comparable` aur `Comparator` hain. Is register ne strings sort ki, jo apna order pehle se jaanti hain.

## Practice

1. Swipes Rahul, Meera, Rahul, Aman hain. Do sizes kya hain, aur total 170 ki jagah 130 kyun hai?

:::answer
Log ka size 4 hai. Unique ka size 3 hai. 170 hota 40 + 50 + 40 + 40, Rahul do baar. Set ka doosra add false deta hai, isliye unique mein ek Rahul hai. 40 + 50 + 40 = 130. Sorted lines Aman 40, Meera 50, Rahul 40 hain.
:::

2. Khali `HashSet` pe `seen.add("Rahul")` do baar chalta hai. Do booleans kya hain?

:::answer
true, phir false. Pehla add Rahul daalta hai. Doosra equal string dhoondh kar nahi daalta. GateRegister us false se unique.add chhodta hai. List ka add dono baar true deta. Set woh tool hai jo doosri swipe ko na banata hai.
:::

## Interview Q&A

:::qa
Swipes sirf set mein kyun na rakhein?
---
Set har naam ek baar rakhta, jo bill ke liye sahi hai, aur yeh bhool jata ki Rahul ne do baar swipe kiya. Log ArrayList hai taaki size 4 dikhe. Set doosra holder hai jo walk ke dauran use hota hai. Ek collection "kitni waves" aur "kitne log" dono ka jawab nahi de sakti jab tak aap na chuno kya ginnna hai. Yeh project dono numbers rakhta hai aur print karta hai.
:::

:::qa
Unique list sort kyun, log kyun nahi?
---
Receipt har insaan ki ek line hai. Log sort karna chaar swipes order karta aur do Rahul chhod deta. Set pehle duplicate hatata hai. Collections.sort phir teen naam order karta hai. Arrival order original swipes list mein hai agar chahiye. Printed receipt alphabetical hai jaan boojh kar, taaki reader Aman, Meera, Rahul bina dhoondhe check kar sake.
:::

:::qa
Total int kyun hai aur fee Integer?
---
Map objects rakhta hai, isliye fee Integer hai. get woh object return karta hai. int mein assign karna unbox hai. Total 0 se shuru hota hai aur sirf asli amounts jodta hai, isliye use null hone ki zaroorat nahi. Yahan unbox safe hai kyunki har naam get se pehle put hua. Gayab key get ko null deti aur unbox throw karta. Isliye puts loop se pehle hote hain.
:::

:::qa
Rahul ki fee ka doosra put kya karta?
---
Same key ka put value badalta hai. Agar Rahul 40 put ho aur baad mein 70, get 70 deta aur total 70 ek baar use karta. Woh 40 aur 70 nahi jodta. Yahi pichhle chapter ka map rule hai. Duplicate swipe alag sawal hai, set sambhalta hai, fee do baar put karna nahi.
:::

:::qa
Is file mein chapters kahan dikhte hain?
---
ArrayList log aur unique naam rakhti hai. HashSet.add batata hai swipe nayi hai. HashMap fee rakhta hai. Collections.sort receipt order karta hai. for-each walks wahi iterator hain jo aap use kar chuke ho, for (String name : unique) ki tarah likhe. File nahi, thread nahi, aur custom compareTo nahi. Strings khud sort hoti hain. Total 130 woh check hai ki doosra Rahul bill nahi hua.
:::
