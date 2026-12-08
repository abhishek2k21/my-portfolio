---
title: "Ek lift"
slug: elevator
section: lld
description: "Press 3, 0 se 3 jaata hai. Press 9 mana hai. Direction up, down, ya stay hai."
tags: ["elevator","shaft","direction"]
code: java
---

## Why it matters

Elevator interview bahut jaldi scheduler ban jaata hai. Ek shaft ke paas floor, legal range, aur direction hai. Agar press floor ko 9 kar sake jab building 5 pe khatam ho, baad ka scheduler jhoot schedule karega.

## Definition

ShaftLift.floor 0 se shuru hota hai. press 0 se neeche ya 5 se upar target ko mana karta hai aur hilta nahi. Legal target purana floor rakhta hai, naya assign karta hai, aur from aur to print karta hai. CallLift ek shabd jodta hai: up jab target upar ho, down jab neeche ho, stay jab barabar ho. Range check pehle hota hai. Direction nikalta hai, doosre field ki tarah store nahi hota jo floors se alag ho sake.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Shaft 0 se 5 serve karta hai. Floor 3 maan hai. Floor 9 nahi.

```java PressFloor.java run
class ShaftLift {
    int floor;

    String press(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        int from = floor;
        floor = target;
        return "from " + from + " to " + floor;
    }
}

public class PressFloor {
    public static void main(String[] args) {
        // Press floor 3 from the ground. Floor 9 is outside this shaft.
        ShaftLift lift = new ShaftLift();
        System.out.println(lift.press(3));
        System.out.println(lift.press(9));
    }
}
```

**Expected output**

```output
from 0 to 3
reject 9
```

0 se 4 up, 4 se 1 down, stay jab call current floor ho.

```java LiftCall.java run
class CallLift {
    int floor;

    String call(int target) {
        if (target < 0 || target > 5) {
            return "reject " + target;
        }
        String dir = target > floor ? "up" : target < floor ? "down" : "stay";
        int from = floor;
        floor = target;
        return dir + " " + from + " " + floor;
    }
}

public class LiftCall {
    public static void main(String[] args) {
        // Up to 4, then down to 1. The same floor is a stay.
        CallLift lift = new CallLift();
        System.out.println(lift.call(4));
        System.out.println(lift.call(1));
        System.out.println(lift.call(1));
    }
}
```

**Expected output**

```output
up 0 4
down 4 1
stay 1 1
```

press(3) from 0 to 3 print karta hai. press(9) reject 9 print karta hai aur floor 3 pe rehta hai, kyunki assignment legal branch ke andar hai. call(4) up 0 4 hai. call(1) down 4 1 hai. call(1) phir stay 1 1 hai.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Shuru 0. 3 maan lo. 9 mana. Phir direction: 0 se 4 up hai, 4 se 1 down hai, 1 se 1 stay hai. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- 9 pe jaana aur phir dekhna ki building chhoti hai.
- Direction ko field ki tarah store karna jise aap update karna bhool jao.
- Stay ko error maan na.
- Ek shaft ke 9 mana karne se pehle do lifts design karna.

## Summary

- Ek shaft, floors 0 se 5, shuru 0.
- press(3) from 0 to 3 print karta hai. press(9) reject 9 print karta hai.
- Rejected press floor nahi badalta.
- Direction do floors se up, down, ya stay hai.
- stay 1 1 legal call hai, failure nahi.

## Practice

1. press(9) kya print karta hai, aur lift kahan hai?

:::answer
reject 9. Floor ab bhi wahi hai jahan aakhri legal press ne chhoda. File mein woh 3 hai.
:::

2. Teen direction lines kya hain?

:::answer
up 0 4, down 4 1, aur stay 1 1.
:::

3. stay reject kyun nahi hai?

:::answer
Target 0 se 5 ke andar hai. Woh current floor hi hai.
:::

## Interview Q&A

:::qa
Invariant kya hai?
---
floor hamesha 0 aur 5 ke beech hai, dono samet. press akela writer hai, aur woh check ke baad hi likhta hai.
:::

:::qa
Direction kaise nikalta hai?
---
Assign karne se pehle target ko current floor se compare karo. Upar up hai, neeche down hai, barabar stay hai.
:::

:::qa
reject kya nahi karta?
---
Woh floor assign nahi karta. Return write se pehle hota hai. Printed line ek input pe rule hai.
:::

:::qa
Doosri lift kab jodte ho?
---
Jab ek shaft reject, move, aur direction ka naam le sake. Do shafts ka scheduler nayi class hai jo isko call karti hai.
:::

:::qa
Is file mein kya nahi hai?
---
Doors, weight, aur calls ki queue. Woh baad ke methods hain usi floor field pe. Printed line ek input pe rule hai.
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
