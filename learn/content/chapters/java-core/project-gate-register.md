---
title: Project: Gate register
slug: project-gate-register
section: java-core
description: Gate register swipes ki list, unique naam, aur fee map se sorted receipt aur total banata hai.
tags: [project, list, map, set]
template: concept
---

## Why it matters

Maan lo subah gate par card swipes record ho rahe hain: Rahul, Meera, Rahul, Aman. Agar aap har swipe ko ek hi `List` mein rakh kar bill banaoge, to Rahul ko sirf do baar card tap karne par do baar charge lag jayega. Doosri taraf, agar sab kuch seedha `HashSet` mein daal doge, to yeh record kho doge ki kul 4 swipes hui thin, receipt ka alphabetical order bhi nahi milega, aur har insaan ki fee rakhne ki jagah bhi nahi hogi.

Yeh gate register project aapko Java ki ek bahut zaroori aadat sikhata hai: ek hi collection par saara bojh daalne ke bajaye har sawal ke liye sahi container chuno—raw log ke liye list, duplicates rokne ke liye set, aur fees ke liye map.

## Definition

Yeh mini-project card swipes ke raw log ko ek alphabetical receipt aur total bill mein badalta hai. `ArrayList` har swipe ko aane ke order mein rakhta hai, `HashSet` repeat swipes ko filter karke har naam ko sirf ek baar `unique` list mein jaane deta hai, `Collections.sort` us list ko alphabetically order karta hai, aur `HashMap` har naam ki fee deta hai taaki total nikala ja sake.

Swipes `Rahul`, `Meera`, `Rahul`, `Aman` ke saath register 4 kul swipes, 3 unique log, aur `130` ka total dikhata hai.

## How it works

### Raw log aur unique receipt ko alag rakhna

Sabse pehle chaaron swipes ko `swipes` naam ki ek `ArrayList<String>` mein daalo. Kyunki list order sambhalti hai aur duplicates allow karti hai, `swipes.size()` `4` hoga—doosre `"Rahul"` samet. Agar aapko baad mein yeh dekhna ho ki gate kul kitni baar khula, to is raw log ko kabhi sort ya edit mat karo.

Ab `swipes` par ek baar loop chalao aur `seen` naam ka `HashSet<String>` use karo. Yaad karo `HashSet.add(name)` kaise kaam karta hai: pehli baar `"Rahul"` milne par woh `true` deta hai, aur doosri baar `"Rahul"` aane par `false`. Jab aap sirf `seen.add(name)` ke `true` hone par hi `unique` list mein naam jodte ho, to `unique.size()` `3` banta hai aur `swipes` log bhi safe rehta hai.

### Receipt sort karna aur fees safely nikaalna

Ab `Collections.sort(unique)` chalao. Kyunki `String` pehle se `Comparable` (chapter 35 mein detail aayegi) hai, `unique` apne aap `Aman`, `Meera`, `Rahul` ke order mein sort ho jaata hai. Dhyan do humne `unique` ko sort kiya hai, `swipes` ko nahi—agar `swipes` sort karte to dono `"Rahul"` saath aa jaate par bill phir bhi do baar banta.

Aakhir mein `HashMap<String, Integer>` `fee` banao aur `Aman -> 40`, `Meera -> 50`, `Rahul -> 40` put karo. Receipt loop ke andar `fee.getOrDefault(name, 0)` ek `Integer` object deta hai, jise Java primitive `int` `amount` mein unbox karke `total` (jo `0` se shuru hota hai) mein jod deta hai. `getOrDefault(name, 0)` lagane se agar koi key missing bhi ho, to `null` unbox hokar `NullPointerException` aane ke bajaye safely `0` milta hai.

| | swipes ki list | naam ka set | fees ka map |
| --- | --- | --- | --- |
| Kya hai | Har swipe, duplicates samet | Har insaan ek baar | Naam ki amount |
| Syntax | `swipes.add(name)` | `seen.add(name)` | `fee.put(name, 40)` |
| Kab use karo | Doosri swipe khoni nahi ho | Do baar bill nahi banana ho | Price dhoondhna ho |
| Speed ya memory | ArrayList ki tarah badhti hai | Hash lookup | Hash lookup |
| Common pitfall | Sort karke phir bhi do baar bill | Arrival order khona jab chahiye ho | Jo naam put na kiya uska `get` |

Teeno containers apna-apna kaam saaf tareeke se sambhalte hain: `swipes` batata hai "kul kitni baar card laga", `seen` batata hai "kya yeh insaan pehle aa chuka hai", aur `fee` batata hai "iski fees kitni hai".

## Example

Pehle chaar swipes par poora gate register chalao aur dono sizes, sorted receipt lines, aur final total dekho.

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
            int amount = fee.getOrDefault(name, 0);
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

`swipes` ne chaaron events rakhe, `seen` ne `"Rahul"` ko filter karke `unique` ka size `3` rakha, aur `Collections.sort` ne receipt ko `Aman`, `Meera`, `Rahul` ke order mein print kiya. `40 + 50 + 40` milkar `130` bana, yani doosre swipe par bill nahi bana.

Ab sirf `HashSet.add` ke us boolean check ko alag se dekho jo duplicate rokta hai.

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

Pehli `add` call `"Rahul"` ko daalti hai aur `true` deti hai; doosri call set mein wahi string dekh kar `false` deti hai. `GateRegister` isi `false` par `"Rahul"` ko `unique` mein dubara add hone se rokta hai.

### Khud try karo

Fees 40, 50, aur 40 rehti hain, aur unique sorted naam Aman, Meera, Rahul hain. Total kya hoga agar Meera ki fee 50 ki jagah 60 put ki jaaye?

:::answer
140. Aman 40 aur Meera 60 aur Rahul 40. Doosra Rahul phir bhi chauthi line nahi jodta. Log ka size 4 rehta hai aur unique list ka size 3. Sirf map ki value badli. get us key ki aakhri put value return karta hai.
:::

## Common mistakes

- Seedha raw `swipes` list par fees jodna, jisse Rahul ka `40` do baar add ho jaata hai.
- `swipes` ko sort karke yeh maan lena ki duplicate hat gaya; sort sirf order badalta hai, duplicate nahi hatata.
- Aise naam par `fee.get(name)` call karna jo map mein `put` hi nahi hua, aur phir `null` ko `int` mein unbox karke crash hona.
- Receipt ke liye `seen` (`HashSet`) ko seedha print karna aur A-to-Z order ki ummeed rakhna, jabki uske liye `ArrayList` sort karni hoti hai.
- Naam compare karne ke liye `==` lagana, jabki `HashSet` aur `HashMap` `String` ke liye sahi tareeke se `equals` use karte hain.
- `Collections.sort(unique)` bhool jaana aur arrival order ko hi receipt order maan lena.

## Summary

- `ArrayList` (`swipes`) har gate event ko arrival order mein rakhta hai, isliye iska size `4` rehta hai.
- `HashSet.add(name)` repeat swipe par `false` deta hai, jisse `unique` list mein sirf `3` naam aate hain.
- `HashMap<String, Integer>` har naam ko uski fee se map karta hai, aur same key par dubara `put` purani fee replace kar deta hai.
- `Collections.sort(unique)` receipt ko alphabetically order karta hai, phir loop `fee.getOrDefault(name, 0)` ko `total` mein jodta hai.
- Final total `130` (`40 + 50 + 40`) aata hai, jo dikhata hai ki duplicate swipe ka dobara bill nahi bana.

## Practice

1. Swipes Rahul, Meera, Rahul, Aman hain. Do sizes kya hain, aur total 170 ki jagah 130 kyun hai?

:::answer
Log ka size 4 hai. Unique ka size 3 hai. 170 hota 40 + 50 + 40 + 40, Rahul do baar. Set ka doosra add false deta hai, isliye unique mein ek Rahul hai. 40 + 50 + 40 = 130. Sorted lines Aman 40, Meera 50, Rahul 40 hain.
:::

2. Khali `HashSet` par `seen.add("Rahul")` do baar chalta hai. Do booleans kya hain?

:::answer
true, phir false. Pehla add Rahul daalta hai. Doosra equal string dhoondh kar nahi daalta. GateRegister us false se unique.add chhodta hai. List ka add dono baar true deta hai. Set woh tool hai jo doosri swipe ko na banata hai.
:::

## Interview Q&A

:::qa
Swipes sirf set mein kyun na rakhein?
---
Set har naam ek baar rakhta hai, jo bill ke liye sahi hai, aur yeh bhool jata hai ki Rahul ne do baar swipe kiya. Log ArrayList hai taaki size 4 dikhe. Set doosra holder hai jo walk ke dauran use hota hai. Ek collection "kitni swipes" aur "kitne log" dono ka jawab nahi de sakti jab tak aap na chuno kya ginna hai. Yeh project dono numbers rakhta hai aur print karta hai.
:::

:::qa
Unique list sort kyun, log kyun nahi?
---
Receipt har insaan ki ek line hai. Log sort karna chaar swipes order karta hai aur do Rahul chhod deta hai. Set pehle duplicate hatata hai. Collections.sort phir teen naam order karta hai. Arrival order original swipes list mein hai agar chahiye. Printed receipt alphabetical hai jaan boojh kar, taaki reader Aman, Meera, Rahul bina dhoondhe check kar sake.
:::

:::qa
Total int kyun hai aur fee Integer?
---
Map objects rakhta hai, isliye fee Integer hai. `getOrDefault(name, 0)` woh object return karta hai (ya missing hone par 0). int mein assign karna unbox hai. Total 0 se shuru hota hai aur sirf asli amounts jodta hai, isliye use null hone ki zaroorat nahi. Agar raw get(name) use karein to gayab key null deti hai aur unbox throw karta hai; getOrDefault(name, 0) us crash ko rokta hai.
:::

:::qa
Rahul ki fee ka doosra put kya karta?
---
Same key ka put value badalta hai. Agar Rahul 40 put ho aur baad mein 70, get 70 deta hai aur total 70 ek baar use karta hai. Woh 40 aur 70 nahi jodta. Yahi pichhle chapter ka map rule hai. Duplicate swipe alag sawal hai. Set use sambhalta hai, fee do baar put karna nahi.
:::

:::qa
Is file mein chapters kahan dikhte hain?
---
ArrayList log aur unique naam rakhti hai. HashSet.add batata hai swipe nayi hai. HashMap fee rakhta hai. Collections.sort receipt order karta hai. for-each walks wahi iterator hain jo aap use kar chuke ho, for (String name : unique) ki tarah likhe. Iterator list par ek-ek karke chalne wala object hai. File nahi, thread nahi, aur custom compareTo nahi. Strings khud sort hoti hain. Total 130 woh check hai ki doosra Rahul bill nahi hua.
:::

### Interview me ye bolo:

- "`HashSet.add` pehli baar element aane par `true` aur duplicate par `false` deta hai, jisse ek pass mein deduplication ho jaati hai."
- "Map se numeric value padhte waqt `getOrDefault(key, 0)` lagane se missing key par unboxing `NullPointerException` nahi aata."
- "Receipt print karne se pehle unique list ko sort karne se output hamesha predictable order mein aata hai."
