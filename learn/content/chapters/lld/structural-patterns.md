---
title: "Adapter aur decorator"
slug: structural-patterns
section: lld
description: "250 paise 2 rupees bante hain aur 99, 0 bante hain. Wrap 800 ki shirt mein 40 jodta hai."
tags: ["adapter","decorator","structural"]
code: java
---

## Why it matters

Aapke paas pehle se till hai jo paise ginta hai. Naya code rupees chahta hai. Till ko dubara likhna brute path hai. Adapter unke beech khada hota hai aur convert karta hai. Decorator alag hai: shirt shirt rehti hai, aur wrap shirt class ko edit kiye bina price jodta hai.

## Definition

RupeeAdapter.price paise ko 100 se divide karta hai. Integer division remainder gira deta hai, isliye 250 se 2 banta hai aur 99 se 0. Naya caller paise nahi dekhta. GiftWrap ek item rakhta hai aur is lesson mein 40 jodta hai. Shirt akeli shirt 800 print karti hai. Wrapped shirt shirt+wrap 840 print karti hai. Wrap Shirt ka subclass nahi hai. Woh ek item ko wrap karta hai jo price bata sake.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Purana till paise bolta hai. Naya till rupees chahta hai. 250 se 2 banta hai. 99 se 0 banta hai.

```java RupeeAdapter.java run
class LegacyTill {
    int collectRupees(int rupees) {
        return rupees;
    }
}

interface PaisePay {
    String pay(int paise);
}

class TillAdapter implements PaisePay {
    private final LegacyTill till;

    TillAdapter(LegacyTill till) {
        this.till = till;
    }

    public String pay(int paise) {
        int rupees = paise / 100;
        return "rupees " + till.collectRupees(rupees);
    }
}

public class RupeeAdapter {
    public static void main(String[] args) {
        // Adapter turns paise into rupees. 99 paise becomes 0 rupees.
        PaisePay pay = new TillAdapter(new LegacyTill());
        System.out.println(pay.pay(250));
        System.out.println(pay.pay(99));
    }
}
```

**Expected output**

```output
rupees 2
rupees 0
```

Shirt 800 hai. Wrap 40 jodta hai. Print shirt 800 hai, phir shirt+wrap 840.

```java GiftWrap.java run
interface PricedItem {
    int price();

    String label();
}

class PlainShirt implements PricedItem {
    public int price() {
        return 800;
    }

    public String label() {
        return "shirt";
    }
}

class WrapFee implements PricedItem {
    private final PricedItem inner;

    WrapFee(PricedItem inner) {
        this.inner = inner;
    }

    public int price() {
        return inner.price() + 40;
    }

    public String label() {
        return inner.label() + "+wrap";
    }
}

public class GiftWrap {
    public static void main(String[] args) {
        // Decorator adds 40 and keeps the shirt label. The shirt class stays as it was.
        PricedItem plain = new PlainShirt();
        PricedItem gift = new WrapFee(plain);
        System.out.println(plain.label() + " " + plain.price());
        System.out.println(gift.label() + " " + gift.price());
    }
}
```

**Expected output**

```output
shirt 800
shirt+wrap 840
```

250 ko 100 se divide 2 hai. 99 ko 100 se divide 0 hai. Yahi adapter ki lines hain. Shirt 800 batati hai. Decorator shirt se 800 maangta hai aur 40 jodta hai, isliye 840, aur label mein +wrap judta hai. Baad ke design mein aap phir wrap kar sakte ho. Yeh file ek baar wrap karti hai.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Adapter: 250 se 2, 99 se 0. Decorator: 800, phir 800 plus 40 barabar 840. Shirt object ab bhi wrap ke andar wali cheez hai. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Purane till ko edit karna taaki woh rupees bole aur har purana caller toot jaaye.
- Wrap jodne ke liye Shirt ka subclass banana. Doosre wrap ko aur subclass chahiye hoga.
- 99 paise ko 1 rupee upar round karna jab code integer division use karta hai.
- Andar ki price kho dena aur use replace karna. Wrap jodta hai. Woh 800 nahi bhoolta.

## Summary

- Adapter paise ko rupees mein badalta hai. 250 se 2 banta hai. 99 se 0.
- Integer division remainder gira deta hai. Yahan 99 paise 1 rupee nahi hai.
- Decorator shirt ko wrap karta hai aur 40 jodta hai.
- shirt 800 andar ki price rehti hai. shirt+wrap 840 bahar ki price hai.
- Wrap shirt ka subclass nahi hai.

## Practice

1. Is adapter mein 250 paise kya hain?

:::answer
2 rupees. 250 ko 100 se divide, remainder gaya.
:::

2. 99 paise kya hain?

:::answer
0 rupees. 99, 100 se kam hai, isliye integer division 0 hai.
:::

3. 800 plus wrap kya hai?

:::answer
840. Label shirt+wrap hai.
:::

## Interview Q&A

:::qa
Adapter kaun si problem solve karta hai?
---
Purana interface paise mein hai aur naya caller rupees chahta hai. Adapter akeli class hai jo 100 se divide karti hai.
:::

:::qa
99 zero kyun hai?
---
Method integer division use karta hai. Is file mein rounding step nahi hai. Printed line ek input pe rule hai.
:::

:::qa
Decorator subclass se kaise alag hai?
---
Wrap shirt ko pakadta hai. Aap wrapped shirt ko phir wrap kar sakte ho bina har combination ki nayi class ke.
:::

:::qa
Wrap kya jodta hai?
---
Is lesson mein 40, aur label pe suffix +wrap. Andar ki shirt phir bhi 800 batati hai. Printed line ek input pe rule hai.
:::

:::qa
Adapter galat tool kab hai?
---
Jab aap dono sides ke maalik ho aur till badal sako. Woh class mat jodo jo us change se bachne ke liye ho jise aap kar sakte ho.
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
