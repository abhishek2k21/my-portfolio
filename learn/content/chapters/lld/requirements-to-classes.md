---
title: "Requirement se classes"
slug: requirements-to-classes
section: lld
description: "Customer, order, aur dish nouns hain. Place verb hai. Pehli ticket idli 40 hai."
tags: ["requirements","classes","nouns"]
code: java
---

## Why it matters

Requirement ek sentence hai. Design woh nouns hain jinhe aap classes banate ho aur woh verbs jinhe aap methods banate ho. Quickly jaise adverbs classes nahi hain. Agar aap yeh kaat chhod do, aap Manager class bana dete ho aur sentence ab bhi bani nahi.

## Definition

NounPick words pe chalta hai. customer, order, aur dish classes bante hain. place method banta hai. quickly chhoot jaata hai. DeskOrder phir woh kaat banata hai: ek customer woh order place karta hai jiska dish idli hai aur price 40. Printed ticket proof hai ki nouns fields ban gaye. Jis class ke paas fields na hon aur methods na hon woh noun hai jise aapne khatam nahi kiya.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Sentence nouns aur verbs ke liye scan hoti hai. Quickly chhoot jaata hai. Place method rehta hai.

```java NounPick.java run
public class NounPick {
    static String kind(String word) {
        if (word.equals("customer") || word.equals("restaurant") || word.equals("dish") || word.equals("order")) {
            return "class";
        }
        if (word.equals("place") || word.equals("add") || word.equals("cancel")) {
            return "method";
        }
        return "skip";
    }

    public static void main(String[] args) {
        // Nouns become class candidates. Verbs become method candidates. Adverbs are skipped.
        String[] words = {"customer", "place", "quickly", "order"};
        for (String word : words) {
            System.out.println(word + " " + kind(word));
        }
    }
}
```

**Expected output**

```output
customer class
place method
quickly skip
order class
```

Desk ek order place karta hai. Line order 12, dish idli, price 40 hai.

```java DeskOrder.java run
class PlateItem {
    final String name;
    final int price;

    PlateItem(String name, int price) {
        this.name = name;
        this.price = price;
    }
}

class FoodTicket {
    final int id;
    final PlateItem plate;

    FoodTicket(int id, PlateItem plate) {
        this.id = id;
        this.plate = plate;
    }

    String line() {
        return "order " + id + " " + plate.name + " " + plate.price;
    }
}

public class DeskOrder {
    public static void main(String[] args) {
        // One plate and one ticket. The price is a lesson number.
        PlateItem plate = new PlateItem("idli", 40);
        FoodTicket ticket = new FoodTicket(12, plate);
        System.out.println(ticket.line());
    }
}
```

**Expected output**

```output
order 12 idli 40
```

customer class, place method, quickly skip, order class padho. Yahi pehla program hai. Doosra program idli ka order 12, 40 pe place karta hai. Id order ki identity hai. Dish aur price fields hain, galti se print mein dali doosri class nahi. Agar sentence baad mein kahe ki kitchen order accept kare, accept doosra method hai. Woh naya noun nahi hai.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

Nouns customer, order, aur dish rakho. Verb place ko method rakho. Adverb quickly chhodo kyunki woh data nahi hai. Us kaat ki ticket order 12 hai, dish idli, price 40. Id us ek order ki identity hai. Dish ka naam aur price uspe fields hain. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Quickly naam ki class banana.
- System naam ki ek class banana jo place, cook, aur print kare.
- Price khona kyunki woh number tha, fancy noun nahi.
- Sentence mein nouns aane se pehle database table se shuru karna.

## Summary

- Nouns classes bante hain. Verbs methods bante hain. Adverbs chhoot jaate hain.
- customer, order, aur dish rehte hain. quickly jaata hai.
- place method hai, class nahi.
- Pehli ticket order 12, idli, 40 hai.
- Class ko fields ya methods chahiye. Sirf naam design nahi hai.

## Practice

1. Kaun sa word chhuta hai?

:::answer
quickly. Woh noun nahi hai aur woh verb nahi hai jise aap class pe rakh sako.
:::

2. Pehli ticket kya hai?

:::answer
order 12, dish idli, price 40.
:::

3. place kya hai?

:::answer
Method. Noun order hai. Verb place hai.
:::

## Interview Q&A

:::qa
Sentence kaise kaatte ho?
---
Nouns aur verbs underline karo. Adverbs aur adjectives chhodo jab tak woh asli data na hon, jaise price.
:::

:::qa
dish class hai ya field?
---
Is lesson mein ticket dish ka naam aur price order pe rakhta hai. Agar dishes ke baad apne menu rules hon, dish apni class kamati hai. Bolo aap kaun se version mein ho.
:::

:::qa
NounPick ne quickly ke liye kya print kiya?
---
skip. Woh word type nahi banta. Printed line ek input pe rule hai. Printed line ek input pe rule hai.
:::

:::qa
Id kis liye hai?
---
Identity. Order 12 ek order hai. Doosra place doosri id hogi. Printed line ek input pe rule hai.
:::

:::qa
Is kaat ke baad agali class kya hai?
---
Sirf woh noun jo sentence ko ab bhi chahiye. Manager mat jodo kyunki list chhoti dikhti hai.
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
