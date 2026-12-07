---
title: "Strategy aur observer"
slug: behavioral-patterns
section: lld
description: "Ek trip, do fare plans. Ek drop inbox aur banner ko batata hai."
tags: ["strategy","observer","behavioral"]
code: java
---

## Why it matters

Trip ke andar fare ka if-ladder har baar badalta hai jab naya vehicle aaye. Strategy object plan hai, trip ko edit kiye bina badla ja sakta hai. Observer doosri shape hai: ek drop, kai listeners, aur drop nahi jaanta ki woh banner se baat kar raha hai.

## Definition

FareStrategy ek plan rakhta hai. Bike plan bike 30 print karta hai. Auto plan auto 52 print karta hai. Trip class plan ko call karti hai. ShowAlert listeners ki list rakhta hai. publish ek id bhejta hai. Har listener apna label aur wahi id print karta hai, isliye aap inbox Show-12 aur banner Show-12 dekhte ho. Teesra listener list mein add hai, publish ke body ka edit nahi.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Trip ek plan se poochti hai. Bike plan 30 deta hai. Auto plan 52 deta hai.

```java FareStrategy.java run
interface FarePlan {
    int cost(int km);
}

class BikePlan implements FarePlan {
    public int cost(int km) {
        return 10 + 5 * km;
    }
}

class AutoPlan implements FarePlan {
    public int cost(int km) {
        return 20 + 8 * km;
    }
}

class TripQuote {
    private FarePlan plan;

    TripQuote(FarePlan plan) {
        this.plan = plan;
    }

    void setPlan(FarePlan plan) {
        this.plan = plan;
    }

    int quote(int km) {
        return plan.cost(km);
    }
}

public class FareStrategy {
    public static void main(String[] args) {
        // Strategy swaps the fare plan for the same 4 km trip.
        TripQuote trip = new TripQuote(new BikePlan());
        System.out.println("bike " + trip.quote(4));
        trip.setPlan(new AutoPlan());
        System.out.println("auto " + trip.quote(4));
    }
}
```

**Expected output**

```output
bike 30
auto 52
```

Ek show id publish hoti hai. Inbox aur banner dono Show-12 print karte hain.

```java ShowAlert.java run
interface FanNote {
    void onDrop(String show);
}

class InboxNote implements FanNote {
    public void onDrop(String show) {
        System.out.println("inbox " + show);
    }
}

class BannerNote implements FanNote {
    public void onDrop(String show) {
        System.out.println("banner " + show);
    }
}

class ShowCatalog {
    private final java.util.List<FanNote> fans = new java.util.ArrayList<>();

    void subscribe(FanNote fan) {
        fans.add(fan);
    }

    void drop(String show) {
        for (FanNote fan : fans) {
            fan.onDrop(show);
        }
    }
}

public class ShowAlert {
    public static void main(String[] args) {
        // Observer: one drop notifies every subscriber, in subscribe order.
        ShowCatalog catalog = new ShowCatalog();
        catalog.subscribe(new InboxNote());
        catalog.subscribe(new BannerNote());
        catalog.drop("Show-12");
    }
}
```

**Expected output**

```output
inbox Show-12
banner Show-12
```

Same trip distance, do plans, do lines: bike 30 aur auto 52. Phir Show-12 ka ek publish. Inbox listener chalta hai, phir banner listener. Dono ne id dekhi. Kisi listener ne doosre ko call nahi kiya.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Bike plan: 30. Auto plan: 52. Show-12 do listeners ko publish. Pehli line inbox Show-12. Doosri line banner Show-12. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Trip ke andar vehicle type pe switch karna.
- Show ko inbox aur banner ko concrete class se call karwana.
- Yeh expect karna ki listeners us magic order mein chalen jis order mein aapne unhe add nahi kiya.
- Fare numbers trip mein bhi rakhna aur plan mein bhi.

## Summary

- Strategy badalne layak plan hai. Bike 30 hai. Auto 52 hai.
- Trip ke andar fare numbers nahi hain.
- Observer list ek publish leti hai.
- inbox Show-12 aur banner Show-12 do listeners hain, ek id.
- Naya listener list mein judta hai. publish wahi rehta hai.

## Practice

1. Do fare lines kya hain?

:::answer
bike 30 aur auto 52.
:::

2. Dono listeners kya print karte hain?

:::answer
Wahi id, Show-12, aage apna label ke saath.
:::

3. Teesra listener kahan jodte ho?

:::answer
List mein. Aap publish method ko nayi class ka naam dene ke liye edit nahi karte.
:::

## Interview Q&A

:::qa
Strategy trip ke subclass se kaise alag hai?
---
Aap plan badalte ho bina har vehicle ke liye nayi trip class ke. Trip ek class rehti hai. Printed line ek input pe rule hai.
:::

:::qa
publish kya jaanta hai?
---
Ki uske paas listeners ki list hai. Woh shabd inbox ya banner nahi jaanta. Printed line ek input pe rule hai.
:::

:::qa
Dono lines mein Show-12 kyun tha?
---
Ek event, do listeners. Id event hai. Label listener hai. Printed line ek input pe rule hai.
:::

:::qa
Lines ka order kya hai?
---
Jis order mein listeners add hue. Yeh sorted order nahi hai. Printed line ek input pe rule hai.
:::

:::qa
Observer zyada kab hai?
---
Jab hamesha exactly ek listener ho. Seedhi call saaf hai. Sample mein do hain, isliye list apni jagah kamati hai.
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
