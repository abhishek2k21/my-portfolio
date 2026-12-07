---
title: "Factory aur builder"
slug: creational-patterns
section: lld
description: "Desk veg thali ya egg thali deta hai, aur soup mana karta hai. Bina sauce ke burger none print karta hai."
tags: ["factory","builder","creational"]
code: java
---

## Why it matters

Har caller mein bikhra new ka matlab hai naya meal type har caller ko edit kare. Factory woh ek jagah hai jo naam jaanti hai. Builder us object ke liye hai jiske kai optional parts hon, taaki aap ek constructor mein nulls ki lambi list na bhejo.

## Definition

MealDesk.make ek naam leta hai. veg veg thali deta hai. egg egg thali deta hai. Baaki sab, soup samet, refused aur naam deta hai. Caller thali construct nahi karta. BurgerOrder parts ikattha karta hai aur ek baar build karta hai. sauce gayab ho sakta hai. Print throw karne ki jagah none use karta hai. Zaroori parts zaroori rehte hain. Optional parts ka default dikhta hai.

Low-level design ko classes ki tarah padho, servers ke drawing ki tarah nahi. Class ek noun hai jiske paas data hai jise woh badal sakti hai. Method ek verb hai jo ya to data badalta hai ya uske baare mein sawal ka jawab deta hai. Agar do verbs ek class pe hon aur alag wajah se badlein, unhe alag karo. Agar caller ko concrete class pata honi chahiye, interface pe depend karo aur concrete class bahar se do. Build har file ko Java 21 ke liye compile karti hai aur printed lines check karti hai. Wohi lines dry run hain. Doosra run wahi lines print karta hai, kyunki input main mein fixed hai. Class ka naam bolne se pehle invariant bolo. Ek spot ek plate rakhta hai ya kuch nahi. Ek seat free hai ya booked. Size 2 ka cache sabse kam recent key bhool jaata hai. Agar aap us field pe ungli na rakh sako jo yeh fact rakhta hai, design abhi ek sentence hai.

## Example

Brute force ek class hai jo park kare, charge kare, print kare, aur har rule yaad rakhe. Better step nouns ka naam leta hai aur har noun ko ek kaam deta hai. Optimal step woh chhota program hai jo build chalati hai: class rule rakhti hai, aur printed lines us rule ko ek input pe lagati hain.

Caller veg, egg, ya soup maangta hai. Soup desk pe nahi hai.

```java MealDesk.java run
interface MealPlate {
    String plate();
}

class VegPlate implements MealPlate {
    public String plate() {
        return "veg thali";
    }
}

class EggPlate implements MealPlate {
    public String plate() {
        return "egg thali";
    }
}

class MealMaker {
    static MealPlate make(String kind) {
        if ("egg".equals(kind)) {
            return new EggPlate();
        }
        if ("veg".equals(kind)) {
            return new VegPlate();
        }
        return null;
    }
}

public class MealDesk {
    public static void main(String[] args) {
        // Factory picks the class. An unknown kind is refused.
        System.out.println(MealMaker.make("veg").plate());
        System.out.println(MealMaker.make("egg").plate());
        MealPlate missing = MealMaker.make("soup");
        System.out.println(missing == null ? "refused soup" : missing.plate());
    }
}
```

**Expected output**

```output
veg thali
egg thali
refused soup
```

Burger bun, patty, aur sauce se banta hai. Gayab sauce shabd none hai, crash nahi.

```java BurgerOrder.java run
class BurgerStack {
    String bun = "plain";
    String patty = "missing";
    String sauce = "none";

    String describe() {
        return bun + " " + patty + " " + sauce;
    }
}

class BurgerMaker {
    private final BurgerStack burger = new BurgerStack();

    BurgerMaker bun(String bun) {
        burger.bun = bun;
        return this;
    }

    BurgerMaker patty(String patty) {
        burger.patty = patty;
        return this;
    }

    BurgerMaker sauce(String sauce) {
        burger.sauce = sauce;
        return this;
    }

    BurgerStack build() {
        return burger;
    }
}

public class BurgerOrder {
    public static void main(String[] args) {
        // Builder sets parts one call at a time. A skipped sauce stays none.
        BurgerStack full = new BurgerMaker().bun("sesame").patty("bean").sauce("mint").build();
        BurgerStack bare = new BurgerMaker().bun("sesame").patty("bean").build();
        System.out.println(full.describe());
        System.out.println(bare.describe());
    }
}
```

**Expected output**

```output
sesame bean mint
sesame bean none
```

Veg maango, phir egg, phir soup. Lines veg thali, egg thali, refused soup hain. Phir sesame, bean, aur mint se burger banao. Line sesame bean mint hai. Doosra sesame aur bean se banao, sauce ke bina. Line sesame bean none hai. Factory ne unknown meal mana kiya. Builder ne missing optional part maan liya aur uska naam liya.

Interview design tab khatam hota hai jab koi aur aapki sentences se class bana sake. Us field ka naam lo jo fact rakhta hai. Us method ka naam lo jise use badalne ki ijaazat hai. Woh line bolo jo method tab return karta hai jab badlaav mana ho. Agar aap refusal chhod do, happy path demo hai, rule nahi. Is course ke programs main mein input fix karte hain taaki build us refusal ko check kar sake. Jis spot pe pehle se plate ho woh full print karta hai. Jo seat booked ho woh taken print karti hai. Shaft ke bahar ka floor reject print karta hai. Jo bill divide na ho woh remainder print karta hai. Jo cache get kuch na dhoondhe woh miss print karta hai aur key nahi banata. Jo roll aakhri square paar kare token wahin rehta hai. Doosra cancel kuch nahi lautata kyunki coins nikal chuke. Wohi lines design hain. Class ka naam woh label hai jo aap line dubara nikaalne ke baad jodte ho. Jab do classes dikhein, poocho field ka maalik kaun hai. Parking spot plate ka maalik hai. Hall seats ke map ka maalik hai. Checkout desk kisi payment vendor ka maalik nahi. Woh port ka maalik hai. Factory naam se meal ki mapping ka maalik hai. Trip kisi fare number ka maalik nahi. Plan hai. Agar dono classes sochen ki woh same field own karti hain, agla edit unmein se ek ko todega aur print khisak jaayegi. Box tab banao jab aap field, method, aur refusal bolo. Sirf naam wala box woh noun hai jise aapne sentence se abhi kaata nahi. Quickly jaise adverbs classes nahi hain. Price jaise numbers aksar fields hote hain, chahe woh chhote dikhein. Method itna chhota rakho ki printed line ek faisla ho. Jo method park, charge, aur email kare uske badalne ki teen wajah hain aur ek naam. Unhe tab tak alag karo jab tak har print ek class ki ho. Phir output fence upar se padho aur har line ko us faisle se milao. Jis line ka faisla na ho use hata do. Jis faisle ki line na ho, build us rule ko check nahi kar rahi jo aapko chahiye. Poore system ki jagah ek object trace karo. Spot, seat, lift, cache, ya coin box chuno. Uske fields ek line pe likho. Ek method lagao. Fields phir likho. Agar field badla aur print use na kahe, caller rule nahi dekh sakta. Agar print badlaav kahe aur koi field na hila, method jhoot bol raha hai. Class ke naam pe bharosa karne se pehle yeh kagaz pe karo. Doosra object tab aata hai jab pehla object nayi wajah se badle. Receipt amount gate mein nahi baithti. Banner publish ke andar nahi baithta. Sauce nayi burger class pe majboor nahi karta. Collaborator ko bahar se do, ya wrap karo, ya use notify karo. Phir build ki doosri line proof hai: full, taken, reject, remainder, miss, ya refund 0. Us shabd ko us field se milao jo aapne likha. Yahi is course ka low-level design hai.

## Dry run

veg veg thali se milta hai. egg egg thali se milta hai. soup key nahi hai, isliye line refused soup hai. Pehla burger teen parts ka hai. Doosra burger do parts ka hai aur sauce slot none print karta hai. Har printed line ko phir padho aur us field ka naam lo jo badla, ya jo ruk gaya, sample chhodne se pehle.

## Common mistakes

- Har screen ko meal ke liye new call karne dena.
- Builder use karna jab object ke paas ek zaroori field ho aur koi option na ho.
- Gayab sauce pe throw karna jab design ne sauce ko optional kaha.
- Soup ke liye null return karna. Sample refused soup kehta hai taaki caller wajah print kar sake.

## Summary

- Factory akeli jagah hai jo naam ko meal se map karti hai.
- veg thali, egg thali, aur refused soup teen lines hain.
- Builder parts ikattha karta hai, optional sauce samet.
- sesame bean mint poora hai. sesame bean none ne sauce chhoda.
- Unknown meals mana hote hain. Missing optional parts ka naam hota hai, throw nahi.

## Practice

1. Soup ke liye desk kya return karta hai?

:::answer
refused soup. Soup veg nahi hai aur egg nahi hai.
:::

2. Sauce gayab ho to line kya hai?

:::answer
sesame bean none.
:::

3. Thali ke liye new kaun call karta hai?

:::answer
Desk. Caller naam deta hai.
:::

## Interview Q&A

:::qa
Factory kab kaafi hai?
---
Jab choice ek naam ho aur product ek object ho. Veg aur egg wahi shape hain. Soup refusal path dikhata hai.
:::

:::qa
Builder behtar fit kab hai?
---
Jab object ke kai slots hon aur kuch gayab ho sakein. Burger mein bun, patty, aur optional sauce hai.
:::

:::qa
Kai nulls wala constructor kyun nahi?
---
Call site nahi bata sakti kaun sa null sauce tha. Builder us slot ka naam leta hai jo khaali raha.
:::

:::qa
Factory ka caller kya jaanta hai?
---
Jo naam usne maanga aur jo string wapas aayi. Woh nahi jaanta kaun si class construct hui.
:::

:::qa
Kya factory nahi banana chahiye?
---
Woh object jise aap ek jagah bina choice ke banate ho. Wahan new saaf hai. Printed line ek input pe rule hai.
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
