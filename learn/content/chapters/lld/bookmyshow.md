---
title: "Ek seat book karna"
slug: bookmyshow
section: lld
description: "A1 Neha ke liye booked hai. Doosri koshish taken hai. A2 free rehta hai. B9 maujood nahi."
tags: ["booking","seat","hall"]
code: java
---

## Why it matters

Booking system ek parking spot hai jisme insaan ka naam hai. Invariant same shape ka hai: seat free hai ya ek booking rakhti hai. Extra rule yeh hai ki jo code kabhi seat nahi tha woh taken seat nahi hai. Woh absent hai.

## Definition

MovieSeat code aur boolean store karta hai. Pehli book flag set karti hai aur user ka naam leti hai. Doosri book flag dekhti hai aur taken return karti hai. SmallHall codes se holders ka map store karta hai. A1 aur A2 free se shuru hote hain. book pehle key check karta hai, phir value. B9 no seat hai. A2 free rehta hai jab A1 Neha ke paas ho. Hall map ka maalik hai. Seat, pehli file mein, flag ka maalik hai. Boolean aur naam dono mat rakho jo aapas mein alag ho sakein.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Neha A1 book karti hai. Ravi ki koshish A1 pe taken hai.

```java BookSeat.java run
class MovieSeat {
    final String code;
    boolean booked;

    MovieSeat(String code) {
        this.code = code;
    }

    String book(String user) {
        if (booked) {
            return code + " taken";
        }
        booked = true;
        return code + " booked for " + user;
    }
}

public class BookSeat {
    public static void main(String[] args) {
        // Book seat A1 for Neha. A second book on A1 is refused.
        MovieSeat seat = new MovieSeat("A1");
        System.out.println(seat.book("Neha"));
        System.out.println(seat.book("Ravi"));
    }
}
```

**Expected output**

```output
A1 booked for Neha
A1 taken
```

Hall mein A1 aur A2 hain. B9 seat nahi hai.

```java OneSeat.java run
class SmallHall {
    private final java.util.Map<String, String> seats = new java.util.LinkedHashMap<>();

    SmallHall() {
        seats.put("A1", "free");
        seats.put("A2", "free");
    }

    String book(String code, String user) {
        if (!seats.containsKey(code)) {
            return "no seat " + code;
        }
        if (!"free".equals(seats.get(code))) {
            return code + " taken";
        }
        seats.put(code, user);
        return code + " " + user;
    }

    String row() {
        return "A1=" + seats.get("A1") + " A2=" + seats.get("A2");
    }
}

public class OneSeat {
    public static void main(String[] args) {
        // One seat is booked. The neighbour stays free. An unknown code is refused.
        SmallHall hall = new SmallHall();
        System.out.println(hall.book("A1", "Neha"));
        System.out.println(hall.row());
        System.out.println(hall.book("B9", "Ravi"));
    }
}
```

**Expected output**

```output
A1 Neha
A1=Neha A2=free
no seat B9
```

Neha ko A1 booked for Neha milta hai. Ravi ko A1 taken milta hai. Hall mein A1 Neha, phir row A1=Neha A2=free, phir no seat B9. Padosi nahi pala. Unknown code ne seat nahi banayi.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Flag false, Neha book, flag true, doosri book taken. Map A1 aur A2 free. A1 Neha ke liye book. Row A2 ko ab bhi free dikhati hai. B9 book, key missing, no seat. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- B9 banana kyunki kisi ne maanga.
- A2 ko booked mark karna kyunki A1 booked tha.
- Jo seat maujood nahi use taken kehna.
- Booked flag true rakhna jab naam ab bhi free ho.

## Summary

- Seat free hai ya ek insaan ke liye booked.
- Neha A1 book karti hai. Ravi A1 taken sunta hai.
- Hall ki row A1=Neha A2=free hai.
- B9 no seat print karta hai. Woh banta nahi.
- Key check karo usse pehle ki woh free hai ya nahi.

## Practice

1. Ravi ki line kya hai?

:::answer
A1 taken.
:::

2. Neha ke A1 book karne ke baad row kya print karti hai?

:::answer
A1=Neha A2=free.
:::

3. B9 kya hai?

:::answer
no seat B9. Map mein woh key kabhi nahi thi.
:::

## Interview Q&A

:::qa
taken aur no seat alag kyun hain?
---
Taken ka matlab seat hai aur pakdi hui hai. no seat ka matlab code is hall mein nahi. Client taken pe retry karta hai. no seat pe rukta hai.
:::

:::qa
Map ka maalik kaun hai?
---
Hall. Pehli file ka seat object ek flag own karta hai. Ek booking ko dono pe mat baanto bina ek writer ke.
:::

:::qa
Kya free rehta hai?
---
A2. Booking har code ki hai. Printed line ek input pe rule hai. Printed line ek input pe rule hai.
:::

:::qa
Race ko kya chahiye hoga?
---
book mein do threads. Yeh file ek thread hai, isliye flag rule dikhane ko kaafi hai. Asli hall woh ek update use karega jo sirf tab safal ho jab seat free ho.
:::

:::qa
Scope se bahar kya hai?
---
Payments aur kai screens. Invariant ek seat hai. Printed line ek input pe rule hai. Printed line ek input pe rule hai.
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
