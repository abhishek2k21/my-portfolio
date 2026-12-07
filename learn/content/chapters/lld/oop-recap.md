---
title: "Class, object, aur teen ideas"
slug: oop-recap
section: lld
description: "Private wallet 40 pay karta hai aur doosra pay rokta hai. Bike aur cab ek method se alag kiraya batate hain."
tags: ["oop","encapsulation","polymorphism"]
code: java
---

## Why it matters

Low-level design yahin se shuru hota hai, parking lot se nahi. Agar aap na bata sako ki class kya own karti hai aur caller ko kya chhuna mana hai, baad ka har pattern public fields ke bag pe sticker hai. Wallet apna balance chhupata hai. Rides ek method name share karti hain aur number pe alag hain.

## Definition

Class blueprint hai. Object usse bana ek wallet ya ek ride hai. Encapsulation ka matlab hai balance field private hai aur sirf pay se badalta hai. Caller printed result dekhta hai, field nahi. Inheritance bike aur cab ka Ride ko extend karna hai taaki har ek fare override kar sake. Polymorphism yeh hai ki caller Ride pakde aur 30 ya 88 paye bina pooche kaun sa subclass usne banaya. Method name contract hai. Body subclass hai.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Wallet 100 se shuru hota hai. pay(40) 60 chhodta hai. Doosra pay(40) rukta hai kyunki 60 kaafi nahi.

```java AccountBox.java run
class WalletBox {
    private int paise;

    WalletBox(int paise) {
        this.paise = paise;
    }

    String spend(int cost) {
        if (cost > paise) {
            return "blocked " + paise;
        }
        paise -= cost;
        return "paid " + paise;
    }
}

public class AccountBox {
    public static void main(String[] args) {
        // Private balance. Callers use spend, not the field.
        WalletBox wallet = new WalletBox(100);
        System.out.println(wallet.spend(40));
        System.out.println(wallet.spend(80));
    }
}
```

**Expected output**

```output
paid 60
blocked 60
```

Ride.fare() ek method hai. Bike 30 deta hai. Cab 88 deta hai.

```java RideFare.java run
interface RideKind {
    int fare(int km);
}

class BikeRide implements RideKind {
    public int fare(int km) {
        return 10 + 5 * km;
    }
}

class CabRide implements RideKind {
    public int fare(int km) {
        return 40 + 12 * km;
    }
}

public class RideFare {
    public static void main(String[] args) {
        // One RideKind reference, two classes, both quoted for 4 km.
        RideKind bike = new BikeRide();
        RideKind cab = new CabRide();
        System.out.println("bike " + bike.fare(4));
        System.out.println("cab " + cab.fare(4));
    }
}
```

**Expected output**

```output
bike 30
cab 88
```

AccountBox 100 se shuru hota hai. Pehla pay 40 ghataata hai aur paid 60 print karta hai. Doosra pay 60 dekhta hai, jo 40 se kam hai, isliye blocked 60 print karta hai aur field ko chhod deta hai. RideFare bike aur cab banata hai. Dono se fare poocha jaata hai. Bike 30 kehta hai. Cab 88 kehta hai. Ek variable jiska type Ride ho dono objects rakh sakta hai. Print isliye badalta hai kyunki object badla, isliye nahi ki caller ne if likha.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Balance 100, pay 40, balance 60, paid 60 print. Phir pay 40, 60 chhota hai, blocked 60 print. Phir bike ka fare 30 hai. Cab ka fare 88 hai. Wallet ki doosri line 20 nahi bani. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Balance ko public banana taaki koi bhi caller use zero kar de.
- Har call site pe if (ride bike hai) likhna, fare override karne ki jagah.
- Class aur object ko ek samajhna. Class blueprint hai. Main ka wallet ek object hai.
- Yeh expect karna ki blocked pay phir bhi ghataaye. Field 60 pe rehta hai.

## Summary

- Class blueprint hai. Object ek wallet ya ek ride hai.
- Balance private hai. pay hi akela tarika hai jisse woh hile.
- Pehla pay paid 60 print karta hai. Doosra blocked 60 print karta hai.
- Bike aur cab fare override karte hain. Caller Ride se poochta hai aur 30 ya 88 paata hai.
- Blocked pay ghataata nahi.

## Practice

1. Wallet ki do lines kya hain?

:::answer
paid 60, phir blocked 60. Doosra pay balance ko 20 pe nahi le jaata.
:::

2. Do fares kya hain?

:::answer
bike 30 aur cab 88. Same method name, do objects.
:::

3. Balance private kyun hai?

:::answer
Taaki caller use assign na kar sake. Rule pay mein rehta hai.
:::

## Interview Q&A

:::qa
Class aur object mein kya farak hai?
---
Class wallet ka varnan hai. Object woh ek wallet hai jiska balance 100 se 60 hua. Printed line ek input pe rule hai.
:::

:::qa
Encapsulation kya bachata hai?
---
Invariant. Yahan pay us charge ko mana karta hai jo balance nahi utha sakta, aur koi aur class field ko nahi chhu sakti.
:::

:::qa
Fare program mein polymorphism kya hai?
---
Caller Ride type use karta hai. Bike object 30 deta hai. Cab object 88 deta hai. Caller ne branch nahi kiya.
:::

:::qa
Public balance kya todta hai?
---
Koi bhi code 60 ko 100 ya negative kar sakta hai aur pay ko chhod sakta hai. Printed line ek input pe rule hai.
:::

:::qa
Inheritance galat tool kab hai?
---
Jab do types asli contract share na karein. Fare method jise dono rides jawab de sakein asli contract hai. Random shared helper nahi.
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
