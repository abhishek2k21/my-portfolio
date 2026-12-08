---
title: "Parking lot"
slug: parking-lot
section: lld
description: "Spot A1 ek plate leta hai aur agla mana karta hai. Sahi plate bay khali karti hai."
tags: ["parking","spot","invariant"]
code: java
---

## Why it matters

Parking lot sabse chhota design hai jiska invariant aap ek saans mein bolo: spot khaali hai ya ek plate rakhta hai. Baaki sab, floors aur gates, us sentence pe latke hain. Agar do cars A1 pe hon, baaki diagram kahani hai.

## Definition

ParkSpot code aur plate store karta hai. park plate tabhi likhta hai jab field null ho. Warna woh full aur code return karta hai. LeaveBay leave jodta hai. leave plate tabhi clear karta hai jab argument stored plate ke barabar ho. Galat plate missing return karti hai aur car rehta hai. Asli leave ke baad agla park safal hota hai. Lot, jab aap use badhao, code se spot ka map hai. Rule lot pe nahi chadhta. Spot ab bhi plate ka maalik hai.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

A1 KA01AB1234 park karta hai. A1 pe agla plate full hai.

```java ParkCar.java run
class ParkSpot {
    final String code;
    String car;

    ParkSpot(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "full " + code;
        }
        car = plate;
        return "parked " + plate + " at " + code;
    }
}

public class ParkCar {
    public static void main(String[] args) {
        // Park one car in spot A1. A second car on the same spot is refused.
        ParkSpot spot = new ParkSpot("A1");
        System.out.println(spot.park("KA01AB1234"));
        System.out.println(spot.park("KA02CD5678"));
    }
}
```

**Expected output**

```output
parked KA01AB1234 at A1
full A1
```

Galat plate missing hai. Sahi plate leave karti hai. Agla car park hota hai.

```java LeaveSpot.java run
class LeaveBay {
    final String code;
    String car;

    LeaveBay(String code) {
        this.code = code;
    }

    String park(String plate) {
        if (car != null) {
            return "busy";
        }
        car = plate;
        return "parked " + plate;
    }

    String leave(String plate) {
        if (car == null || !car.equals(plate)) {
            return "missing";
        }
        car = null;
        return "left " + plate;
    }
}

public class LeaveSpot {
    public static void main(String[] args) {
        // Leave frees the bay so the next car can park. A wrong plate does not.
        LeaveBay bay = new LeaveBay("B2");
        System.out.println(bay.park("MH12XY1001"));
        System.out.println(bay.leave("MH99ZZ0000"));
        System.out.println(bay.leave("MH12XY1001"));
        System.out.println(bay.park("MH12XY1002"));
    }
}
```

**Expected output**

```output
parked MH12XY1001
missing
left MH12XY1001
parked MH12XY1002
```

Pehla car A1 pe park hota hai aur line parked KA01AB1234 at A1 hai. Doosra car full A1 paata hai. Bay pe MH12XY1001 park hota hai. Alag plate missing sunti hai. Matching plate left MH12XY1001 sunti hai. Phir MH12XY1002 park hota hai. Field null ho chuka tha, isliye spot phir se maan sakta tha.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

A1 khaali, KA01AB1234 park, A1 full, doosra park mana. Bay MH12XY1001 park karta hai, galat leave missing hai, sahi leave use clear karta hai, agla park MH12XY1002 hai. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Lot ko us spot pe overwrite karne dena jiske paas pehle se plate ho.
- Spot khali karna jab jaane wali plate match na kare.
- Car sirf lot pe rakhna aur spot ko bekhabar chhodna.
- Spot code ko plate banana.

## Summary

- Spot ek plate rakhta hai ya kuch nahi.
- Pehla park parked KA01AB1234 at A1 print karta hai. Doosra full A1 print karta hai.
- Galat plate missing print karti hai aur car rehta hai.
- Matching plate left print karti hai, aur agla car park ho sakta hai.
- Spot rule ka maalik hai. Lot spots ka map hai.

## Practice

1. A1 pe doosra park kya print karta hai?

:::answer
full A1. Pehli plate ab bhi wahi hai.
:::

2. Galat leave kya print karta hai?

:::answer
missing. Stored plate nahi badalti.
:::

3. MH12XY1002 park hone se pehle kya sach hona chahiye?

:::answer
Pichhli plate chali gayi, isliye field null hai.
:::

## Interview Q&A

:::qa
Ek-car rule kahan rehta hai?
---
Spot pe, null check mein. Jo lot method spot ko ignore kare woh ise tod sakta hai. Printed line ek input pe rule hai.
:::

:::qa
Leave pe plate match kyun?
---
Warna koi bhi A1 clear kar sakta hai. missing hi mana hai. Printed line ek input pe rule hai.
:::

:::qa
Kai spots ke baad lot kya hai?
---
Code se spot ka map. Spot dhoondo, phir uspe park ya leave call karo. Printed line ek input pe rule hai.
:::

:::qa
full A1 ne kya nahi kiya?
---
Usne KA01AB1234 replace nahi kiya. Assignment chhoot gaya. Printed line ek input pe rule hai.
:::

:::qa
Ek spot ke baad agali class kya hai?
---
Floor ya lot jo khali spot dhoonde. Woh search ParkSpot ke andar mat rakho. Printed line ek input pe rule hai.
:::

## Problems

Ab yeh padho. Yeh Java tutorial aur API pages hain classes, interfaces, aur maps ke liye.

1. [Java concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
2. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
3. [Subclasses](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
4. [Polymorphism](https://docs.oracle.com/javase/tutorial/java/javaOO/polymorphism.html)
5. [Access control](https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html)
6. [LinkedHashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html)
7. [Map](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
8. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
