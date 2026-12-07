---
title: "Class box aur multiplicity"
slug: uml-basics
section: lld
description: "Cart box ek field aur ek method ka naam leta hai. Asha ke order link mein do ids hain."
tags: ["uml","association","multiplicity"]
code: java
---

## Why it matters

Class diagram ek sentence hai jise aap point kar sako. Box ka upar noun hai. Beech data hai. Neeche verb hai. Boxes ke beech arrow decoration nahi hai. Woh kehta hai ek object doosre ko jaanta hai, aur kinaron pe numbers kehte hain kitne.

## Definition

ClassCard class Cart, field itemCount, method addItem print karta hai. Yahi ek box hai: naam, field, method. Association woh field hai jo doosre object ki taraf point karti hai, ek number nahi. OrderLink ek customer ke ids ki list rakhta hai. Customer side pe multiplicity 1 ka matlab yeh link ek Asha ki hai. Order side pe 1..* ka matlab woh kai ids rakh sakti hai. Program do store karta hai, isliye print Asha orders 2 ids 12,13 hai. Zero orders phir bhi ek customer hote. 1..* kai allow karta hai. Woh do ki demand nahi karta.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Card class ka naam, ek field, aur ek method print karta hai. Yahi box hai, text mein.

```java ClassCard.java run
public class ClassCard {
    static void box(String name, String field, String method) {
        System.out.println("class " + name);
        System.out.println("field " + field);
        System.out.println("method " + method);
    }

    public static void main(String[] args) {
        // A class box in words: name, one field, one method.
        box("Cart", "itemCount", "addItem");
    }
}
```

**Expected output**

```output
class Cart
field itemCount
method addItem
```

Asha ek customer hai. Link do order ids rakhta hai, 12 aur 13.

```java OrderLink.java run
class ShopTicket {
    final int id;

    ShopTicket(int id) {
        this.id = id;
    }
}

class Shopper {
    final String name;
    private final java.util.List<ShopTicket> tickets = new java.util.ArrayList<>();

    Shopper(String name) {
        this.name = name;
    }

    void add(ShopTicket ticket) {
        tickets.add(ticket);
    }

    String summary() {
        StringBuilder text = new StringBuilder();
        text.append(name).append(" orders ").append(tickets.size()).append(" ids ");
        for (int i = 0; i < tickets.size(); i++) {
            if (i > 0) {
                text.append(",");
            }
            text.append(tickets.get(i).id);
        }
        return text.toString();
    }
}

public class OrderLink {
    public static void main(String[] args) {
        // Association: one shopper links to many tickets. Multiplicity 1 to many.
        Shopper shopper = new Shopper("Asha");
        shopper.add(new ShopTicket(12));
        shopper.add(new ShopTicket(13));
        System.out.println(shopper.summary());
    }
}
```

**Expected output**

```output
Asha orders 2 ids 12,13
```

Arrow khinchne se pehle box ko upar se neeche padho. Cart class hai. itemCount woh hai jo woh yaad rakhta hai. addItem woh hai jo woh kar sakta hai. Phir link: ek customer ka naam, ek list jo add se badhti hai. Do add size 2 aur ids 12 aur 13 dete hain. Agar diagram order ke kinare 1 kehta, doosra add jhoot hota. Code kai allow karta hai, isliye diagram ko 1..* kehna hai.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Pehli line class naam Cart hai. Doosri line field itemCount hai. Teesri line method addItem hai. Phir Asha 12 aur 13 add karti hai. Count 2 hai. Print dono ids ka naam leta hai. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Sirf naam wala box bana kar use design kehna.
- Number field use karna jab aapka matlab doosre object ki link ho.
- * likhna jab rule exactly ek ho, ya 1 likhna jab list badh sake.
- Yeh bhoolna ki 1..* ek ko bhi allow karta hai aur kai ko bhi.

## Summary

- Class box naam, fields, aur methods hai.
- Sample box Cart, itemCount, addItem hai.
- Association ek reference hai, copied integer nahi.
- Asha do order ids rakhti hai. Print Asha orders 2 ids 12,13 hai.
- Multiplicity 1 se 1..* ek customer aur kai orders se milta hai.

## Practice

1. Class card ki teen lines kya hain?

:::answer
class Cart, field itemCount, aur method addItem.
:::

2. Asha ke kitne orders hain?

:::answer
2. Ids 12 aur 13 hain.
:::

3. 1..* woh kya allow karta hai jo plain 1 nahi karta?

:::answer
Same customer pe ek se zyada order. Plain 1 doosri id ko illegal bana deta.
:::

## Interview Q&A

:::qa
Class box ke teen hisson kya hain?
---
Naam, fields, aur methods. Cart, itemCount, addItem poora sample hai. Printed line ek input pe rule hai.
:::

:::qa
Association kya hai?
---
Woh field jiska type doosri class ho, ya us class ka collection. Asha ki order ids ki list doosre program ki association hai.
:::

:::qa
Multiplicity kya hai?
---
Link ke us kinare kitne objects hain. 1 ek customer hai. 1..* ek ya zyada orders hain. Printed line ek input pe rule hai.
:::

:::qa
Ids print kyun?
---
Taaki link dikhe. Jo diagram 1..* kehe aur list khaali rahe, woh same fact prove nahi karte.
:::

:::qa
Diagram kya nahi dikhata?
---
addItem ke andar ka algorithm. Box method ka naam leta hai. Code deep dive hai. Printed line ek input pe rule hai.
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
