---
title: "Requirement se classes"
slug: requirements-to-classes
section: lld
description: "Noun class banta hai, verb method banta hai, aur quickly jaise shabd skip hota hai. Pehla ticket order 12 idli 40 hai."
tags: [requirements, nouns, classes]
---

## Introduction

Low level design tab shuru hota hai jab ek sentence classes ban jaye. Sentence yeh hai: a customer places an order for one dish at a restaurant. Nouns customer, order, dish, restaurant class candidates hain. Verb places method candidate hai. Quickly jaise adverb skip hai, kyunki woh class nahi banata. Program NounPick in shabdon ko class, method, ya skip print karta hai. Doosra program DeskOrder ek plate idli price 40 aur ticket 12 banata hai. Yeh Zomato ka live order schema nahi hai. Price 40 lesson ka hai.

Order yeh rakho. Pehle sentence ko nouns aur verbs mein kaato. Phir program se class aur method ki list dekho. Phir ek hi ticket banao, order 12 idli 40. Aakhir mein jo version one mein nahi aayega use naam do: payment gateway, map, rating. Edge adjective ko class bana dena hai, jaise FastOrder. Edge doosra empty dish hai, jiska price 0 ho aur ticket phir bhi ban jaye. Version one ek dish, ek price, ek id maanta hai.

## 1. Sentence kaatna

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Sentence kaatna
subtitle: Jaise Zomato ek order wali line dikhaye
nodes: Noun | Verb | Skip
captions: customer | place | quickly
pill: ok | focus
step: 1. Noun | Customer, order, dish, restaurant class ho sakte hain. | focus: 0
step: 2. Verb | Place method ho sakta hai. | focus: 1
step: 3. Skip | Quickly class nahi banta. | focus: 2
:::

Design board pe poora paragraph mat chipkao. Ek sentence rakho jisme kaam dikhe. Customer places an order for one dish at a restaurant. Ismein char nouns aur ek verb hai. Yeh Zomato ke product doc ka copy nahi hai. Aap is sentence ko lesson requirement maan ke classes nikaloge. Agar sentence mein do kaam hon, jaise place aur cancel, to do methods honge, do systems nahi.

### 1.1 Noun aur verb

:::steps
title: Noun aur verb
subtitle: Jaise Zomato aur Noun aur verb
nodes: Noun | Verb | Skip
captions: customer | place | quickly
pill: ok | focus
step: 1. Noun | Customer, order, dish, restaurant class ho sakte hain. | focus: 0
step: 2. Verb | Place method ho sakta hai. | focus: 1
step: 3. Skip | Quickly class nahi banta. | focus: 2
:::

Dry run sentence pe: underline customer, order, dish, restaurant. Circle places. Cross quickly. Underline class ki taraf jata hai. Circle method ki taraf. Cross skip. Edge yeh hai ki order ko verb aur noun dono maan lo. Is sentence mein order noun hai, places verb hai. Agar aap Order() method bana doge aur Order class bhi, naam takra jayega. Class Order rakho, method place rakho. Zomato jaisi app mein order noun hi hota hai. Lesson bhi wahi karta hai.

Ek noun hamesha class nahi banta. Restaurant is sentence mein hai, lekin version one mein aap use sirf naam ki string rakh sakte ho agar uska koi method nahi. Dry run abhi use class candidate kehta hai, final class nahi. Edge yeh hai ki har noun ki class bana do aur pachas files nikal aayein. Interview mein bolo candidate, phir method dhundo. Method na ho to shayad field hai. Dish ke paas price hai, isliye dish class rehti hai. Restaurant ka method is lesson mein nahi, isliye woh baad mein gir sakta hai.

### 1.2 Ek kaam

:::steps
title: Ek kaam
subtitle: Jaise Zomato aur Ek kaam
nodes: Line | Job | Stop
captions: one sentence | place | no map
pill: ok | focus
step: 1. Line | Ek hi sentence rakho. | focus: 0
step: 2. Job | Place hi pehla kaam hai. | focus: 1
step: 3. Stop | Map aur payment is line mein nahi hain. | focus: 2
:::

Agar requirement mein pay bhi ho aur place bhi, to do sentences likho. Dry run is chapter ka ek sentence sirf place ke baare mein hai. Edge ek lambi line hai jisme place, pay, rate, aur track sab ho. Usse classes nikaloge to sab kuch version one mein aa jayega aur aap kuch finish nahi karoge. Zomato jaisi app yeh sab karti hai. Lesson ek ticket tak rukta hai. Baaki ko version two ki list mein naam do, class mat banao abhi.

Actor bhi likho. Customer places. Restaurant is sentence mein location hai, actor nahi, jab tak woh accept na kare. Dry run actor customer hai, method place usi ka hai. Edge system ko actor bana dena hai: System places the order. Phir class System ban jati hai jo sab kuch karti hai. Usse mana karo. Actor woh hai jiske paas goal ho. Customer ko idli chahiye. System ko goal nahi, woh machine hai.

## 2. List program

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: List program
subtitle: Jaise Zomato class method skip ki lines dikhaye
nodes: Customer | Place | Quickly
captions: class | method | skip
pill: ok | focus
step: 1. Customer | customer class print hota hai. | focus: 0
step: 2. Place | place method print hota hai. | focus: 1
step: 3. Quickly | quickly skip print hota hai, phir order class. | focus: 2
:::

NounPick char words print karta hai: customer class, place method, quickly skip, order class. Yeh chhota dictionary hai, poori language samajhne wala tool nahi. Zomato ka NLP nahi hai. Aap expected lines se apna rule check karte ho. Naya noun add karna ho to if mein naam jodna hoga. Unknown word skip hi rahega.

### 2.1 Char lines

:::steps
title: Char lines
subtitle: Jaise Zomato aur Char lines
nodes: Customer | Place | Quickly
captions: class | method | skip
pill: ok | focus
step: 1. Customer | customer class print hota hai. | focus: 0
step: 2. Place | place method print hota hai. | focus: 1
step: 3. Quickly | quickly skip print hota hai, phir order class. | focus: 2
:::

Program ka dry run fixed array hai: customer, place, quickly, order. kind() customer aur order ko class kehta hai, place ko method, quickly ko skip. Output char lines usi order mein hain. Edge capital Customer hai. equals case sensitive hai, isliye Customer skip ho jayega. Lesson inputs lower case hain. Interview mein bolo normalise case before the lookup, or the same noun becomes a skip. Version one yeh normalise nahi karta, taaki edge dikhe.

Dictionary jaan boojh kar chhota hai. dish aur restaurant kind() mein class hain, lekin is run ke array mein nahi aaye. Dry run char lines ko complete list mat samajhna. Edge yeh hai ki jo word program ne nahi dekha use aap class maan lo bina sentence ke. Pehle sentence, phir lookup. Zomato jaisi app ka menu lamba hai. Lesson char words se rule dikhata hai. Naya word add karoge to expected output bhi badlega. Chup chaap array mat badalna.

Yeh program noun ko class, verb ko method, aur quickly ko skip kehta hai.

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

### 2.2 Skip ka matlab

:::steps
title: Skip ka matlab
subtitle: Jaise Zomato aur Skip ka matlab
nodes: Word | Rule | Later
captions: adverb | no class | maybe later
pill: ok | focus
step: 1. Word | Quickly quality hai, cheez nahi. | focus: 0
step: 2. Rule | Isliye skip print hota hai. | focus: 1
step: 3. Later | Baad mein woh field ban sakta hai, class nahi. | focus: 2
:::

Skip ka matlab yeh nahi ki shabd bekaar hai. Dry run quickly ko class nahi banata. Edge yeh hai ki speed version two mein ek number ban jaye, jaise minutes 20. Woh Restaurant ya Order ki field ho sakti hai, alag class Fast nahi. Agar aap Fast class banaoge to ek hi order ke liye do objects honge bina link ke. Pehle skip, phir zarurat pade to field. Zomato jaisi app ETA dikhati hai. Lesson abhi ETA nahi rakhta.

Method candidate ko bhi skip ho sakta hai agar woh version one ka kaam na ho. Cancel sentence mein nahi hai. Dry run place ko method kehta hai, cancel ko array mein rakhta hi nahi. Edge cancel ko abhi class bana dena hai. Cancel ek verb hai. Agar baad mein aaye to Order.cancel() method hoga, Cancel class nahi. Interview mein bolo verbs become methods on the noun they change. Place changes the order. Isliye method order pe hai, alag system pe nahi.

## 3. Pehla ticket

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Pehla ticket
subtitle: Jaise Zomato order 12 idli 40 dikhaye
nodes: Plate | Ticket | Line
captions: idli | 12 | one string
pill: ok | focus
step: 1. Plate | Naam idli aur price 40. | focus: 0
step: 2. Ticket | Id 12 us plate ko pakadta hai. | focus: 1
step: 3. Line | Print order 12 idli 40. | focus: 2
:::

Ab candidates mein se do classes chuno jinpe data ho. PlateItem naam aur price rakhta hai. FoodTicket id aur plate rakhta hai. Dry run order 12 idli 40 hai. Restaurant string is program mein nahi, kyunki uska method nahi. Yeh Zomato ka bill nahi hai. Ek ticket version one ka poora system hai.

### 3.1 Idli 40

:::steps
title: Idli 40
subtitle: Jaise Zomato aur Idli 40
nodes: Plate | Ticket | Line
captions: idli | 12 | one string
pill: ok | focus
step: 1. Plate | Naam idli aur price 40. | focus: 0
step: 2. Ticket | Id 12 us plate ko pakadta hai. | focus: 1
step: 3. Line | Print order 12 idli 40. | focus: 2
:::

DeskOrder ka dry run ek line hai. PlateItem idli, 40 banta hai. FoodTicket 12 us plate ko field mein rakhta hai, isliye association hai, sirf parameter nahi. line() order 12 idli 40 return karta hai. Edge price 0 hai. Program 0 ko reject nahi karta. Paper pe socho: idli 0 phir bhi print ho jayega. Version two gate laga sakti hai, jaise price <= 0 ho to no ticket. Version one dikhata hai ki object graph chhota aur sahi hai.

Do plates ek ticket pe is program mein nahi hain. Multiplicity abhi 1 ticket to 1 plate hai. Dry run ek id aur ek naam dikhata hai. Edge doosri idli jodna hai bina list ke. Dusra price overwrite ho jayega aur 40 gayab. Agar requirement one dish kehti hai to 1 sahi hai. Later many dishes 1..* banegi aur list aayegi. Zomato jaisi app kai dishes ek order mein rakhti hai. Lesson ek dish pe ruk kar graph saaf rakhta hai.

Yeh program ek plate aur ek ticket se order 12 idli 40 print karta hai.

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

### 3.2 Field ya class

:::steps
title: Field ya class
subtitle: Jaise Zomato aur Field ya class
nodes: Data | Ask | Pick
captions: price | method? | class
pill: ok | focus
step: 1. Data | Price ek number hai. | focus: 0
step: 2. Ask | Kya iska apna method hai? | focus: 1
step: 3. Pick | Nahi, to yeh field hai plate pe. | focus: 2
:::

Price ko class mat banao. Dry run mein 40 PlateItem ka field hai. Uske methods nahi, sirf value hai. Edge Money class bina method ke, sirf int wrap karke. Woh extra file hai. Jab currency convert karni ho tab Money class ka reason aayega. Abhi ek hi unit hai. Interview mein rule bolo: data with behaviour becomes a class, data alone becomes a field. 40 akela data hai. place behaviour hai, isliye method hai.

Id bhi field hai, class nahi. Dry run 12 ticket pe hai. Edge Id class banakar UUID logic abhi likh dena hai. Version one literal 12 use karta hai taaki output stable rahe. Generator baad mein aayega. Zomato jaisi app real ids banati hai. Lesson id 12 lock hai. Agar aap random id use karoge to expected line match nahi karegi. Design ka pehla ticket boring aur fixed hona chahiye.

## 4. Version two ki list

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Version two ki list
subtitle: Jaise Zomato jo abhi class nahi banega dikhaye
nodes: Now | Later | Why
captions: ticket | payment | one job
pill: ok | focus
step: 1. Now | Abhi sirf plate aur ticket hain. | focus: 0
step: 2. Later | Payment ka naam list pe hai. | focus: 1
step: 3. Why | Kyunki sentence mein pay nahi tha. | focus: 2
:::

Version one order 12 idli 40 tak hai. Payment, map, rating, aur coupon version two ke naam hain. Unki class abhi mat banao. Yeh Zomato ki roadmap nahi hai, lesson ki boundary hai. Boundary bolna design ka hissa hai. Bina boundary ke aap gateway ka code likhoge aur ticket kabhi print nahi hoga.

### 4.1 Naam likho, class nahi

:::steps
title: Naam likho, class nahi
subtitle: Jaise Zomato aur Naam likho, class nahi
nodes: Now | Later | Why
captions: ticket | payment | one job
pill: ok | focus
step: 1. Now | Abhi sirf plate aur ticket hain. | focus: 0
step: 2. Later | Payment ka naam list pe hai. | focus: 1
step: 3. Why | Kyunki sentence mein pay nahi tha. | focus: 2
:::

List ka dry run char naam hai: payment, map, rating, coupon. Koi constructor nahi. Edge yeh hai ki aap phir bhi Payment class likh do kyunki interview mein gateway sunai deta hai. Us class ka koi input is sentence se nahi aata. Woh guess hai. Zomato jaisi app gateway use karti hai. Aap use version two likho aur order 12 idli 40 ko version one ka proof rakho. Proof chhota hona chahiye.

Coupon ko dish samajhna galat hai. Dry run mein plate ka price 40 hai, minus 10 ka coupon nahi. Edge price 30 print kar dena bina coupon object ke, phir baad mein explain karna. Interviewer source poochega. 40 field se aaya. 30 kahin se nahi aaya. Isliye mat likho. Version two coupon ko alag class ya field banayegi jab requirement bole. Abhi 40 hi sach hai.

### 4.2 Agle problems

:::steps
title: Agle problems
subtitle: Jaise Zomato aur Agle problems
nodes: Same | Trace | Grow
captions: one sentence | one output | then more
pill: ok | focus
step: 1. Same | Har problem ek sentence se shuru hogi. | focus: 0
step: 2. Trace | Phir ek output line hogi. | focus: 1
step: 3. Grow | Version two ki list alag rahegi. | focus: 2
:::

Aage parking, booking, lift, split, cache, board, aur vending isi tarah khulenge. Dry run yahan order 12 idli 40 tha. Wahan ek car, ek seat, ek floor hoga. Edge yeh hai ki aap agle chapter mein bhi payment class le jao kyunki yahan list mein naam tha. Har chapter ki sentence nayi hai. Purani version-two list copy mat karo. Zomato wala coupon parking lot mein belong nahi karta.

Close karo teen lines se. Nouns were class candidates, place was a method, quickly was a skip. The first object graph printed order 12 idli 40. Payment stayed a name. Yeh interview ka pehla minute hai. Uske baad pattern tab lago jab do algorithms dikhein. Abhi ek place kaafi hai. Keyboard se input mat lo. Fixed id 12 rakho taaki trace match kare.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Nouns are class candidates. The verb place is a method. Quickly is a skip. | Noun class, place method, quickly skip.
line: The lookup prints customer class, place method, quickly skip, and order class. | Char lines: class, method, skip, class.
line: The first ticket prints order 12 idli 40. | Pehli line order 12 idli 40 hai.
line: A price of 40 is a field, not a Money class. | 40 field hai, Money class nahi.
line: Payment, map, rating, and coupon stay names until version two. | Woh char naam hain, class nahi.
line: A second dish needs a list, or the price 40 is overwritten. | Doosri dish list ke bina 40 mita deti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Sentence kaatna.** Dry run sentence pe: underline customer, order, dish, restaurant. Circle places. Cross quickly. Underline class ki taraf jata hai. Circle method ki taraf. Cross skip. Edge yeh hai ki order ko verb aur noun dono maan lo. Is sentence mein order noun hai, places verb hai. Agar aap Order() method bana doge aur Order class bhi, naam takra jayega. Class Order rakho, method place rakho. Zomato jaisi app mein order noun hi hota hai. Lesson bhi wahi karta hai.
- **2. List program.** Program ka dry run fixed array hai: customer, place, quickly, order. kind() customer aur order ko class kehta hai, place ko method, quickly ko skip. Output char lines usi order mein hain. Edge capital Customer hai. equals case sensitive hai, isliye Customer skip ho jayega. Lesson inputs lower case hain. Interview mein bolo normalise case before the lookup, or the same noun becomes a skip. Version one yeh normalise nahi karta, taaki edge dikhe.
- **3. Pehla ticket.** DeskOrder ka dry run ek line hai. PlateItem idli, 40 banta hai. FoodTicket 12 us plate ko field mein rakhta hai, isliye association hai, sirf parameter nahi. line() order 12 idli 40 return karta hai. Edge price 0 hai. Program 0 ko reject nahi karta. Paper pe socho: idli 0 phir bhi print ho jayega. Version two gate laga sakti hai, jaise price <= 0 ho to no ticket. Version one dikhata hai ki object graph chhota aur sahi hai.
- **4. Version two ki list.** List ka dry run char naam hai: payment, map, rating, coupon. Koi constructor nahi. Edge yeh hai ki aap phir bhi Payment class likh do kyunki interview mein gateway sunai deta hai. Us class ka koi input is sentence se nahi aata. Woh guess hai. Zomato jaisi app gateway use karti hai. Aap use version two likho aur order 12 idli 40 ko version one ka proof rakho. Proof chhota hona chahiye.

## Practice Questions

1. Sentence ke nouns aur verb kya hain?

:::answer
**Jawab:** Nouns customer, order, dish, restaurant hain. Verb places hai. Quickly skip hai.

1. Nouns underline karo.
2. places circle karo.
3. quickly cross karo.
4. Order ko method mat banao.

**Edges:** Order noun hai. Method ka naam place rakho.
:::

2. NounPick ki char lines kya hain?

:::answer
**Jawab:** customer class, place method, quickly skip, order class.

1. Array ka order mat badlo.
2. customer aur order class hain.
3. place method hai.
4. quickly skip hai.

**Edges:** Customer capital hone se skip ho jayega.
:::

3. Pehla ticket kya print karta hai?

:::answer
**Jawab:** order 12 idli 40. Plate field hai, ticket usse judi hai.

1. Plate idli 40 banao.
2. Ticket 12 usse link karo.
3. Ek line print karo.
4. Price 0 ko version two ka gate rakho.

**Edges:** Doosri idli bina list ke 40 ko overwrite kar degi.
:::

4. Price class kyun nahi hai?

:::answer
**Jawab:** 40 sirf data hai. Behaviour nahi, isliye field hai.

1. 40 ko plate pe rakho.
2. Money class mat kholo.
3. Convert ka reason na ho to ruk jao.
4. place ko method rehne do.

**Edges:** Sirf int wrap karna extra file hai.
:::

5. Version two mein kya naam hain?

:::answer
**Jawab:** Payment, map, rating, coupon. Unka constructor abhi nahi.

1. Char naam likho.
2. Class file mat banao.
3. Ticket 12 ko proof rakho.
4. 30 wala coupon mat ghao.

**Edges:** Gateway ka guess sentence mein nahi hai.
:::

6. Restaurant class version one mein kyun gir sakta hai?

:::answer
**Jawab:** Uske method is lesson mein nahi. Woh candidate tha, final class nahi.

1. Sentence mein restaurant dekho.
2. Method dhundo.
3. Na mile to string ya drop.
4. Dish ko mat drop karo, price hai.

**Edges:** Har noun ki file banegi to pachas classes nikal aayengi.
:::

## Assignment

Sentence likho: a customer places an order for one dish at a restaurant. Nouns, verb, aur skip alag likho. Phir Java mein PlateItem idli 40 aur FoodTicket 12 se line order 12 idli 40 print karo. Payment class mat banao. Keyboard se mat padho. Public class file jaisi ho. Yeh Zomato ka schema nahi hai.

## Q&A

:::qa
Noun aur verb se class kaise banti hai?
---
Noun candidate hota hai. Customer, order, dish, restaurant candidates hain. Verb places method hai. Quickly adverb hai, skip hai. Class tab final hoti hai jab data ya behaviour ho.

Restaurant ka method nahi, isliye version one mein gir sakta hai. Dish ke paas price 40 hai, isliye class rehti hai.
:::

:::qa
NounPick kya prove karta hai?
---
Woh ek chhota dictionary hai. customer class, place method, quickly skip, order class. Yeh language samajhne wala tool nahi.

Capital Customer skip ho jayega kyunki equals case sensitive hai. Pehle sentence, phir lookup. Zomato ka NLP nahi hai.
:::

:::qa
Pehla object graph kya hai?
---
PlateItem idli price 40, FoodTicket 12 jo plate ko field mein rakhta hai. Output order 12 idli 40. Yeh association hai.

Price 0 abhi reject nahi hota. Doosri dish bina list ke pehli price ko overwrite kar degi. Multiplicity abhi 1 hai.
:::

:::qa
Price ko class kyun nahi banate?
---
40 sirf number hai. Uske method nahi. Field plate pe rehti hai. Money class tab jab currency convert karni ho.

Sirf int wrap karna extra file hai. Behaviour wala data class hai. place method hai, 40 field hai.
:::

:::qa
Version two ki list mein kya rakhte ho?
---
Payment, map, rating, coupon. Naam likho, constructor mat likho. Sentence mein pay nahi tha.

Coupon se price 30 mat banao. 40 field se aaya hai. 30 ka source nahi hai. Gateway guess hai.
:::

:::qa
Agle design problems mein yahi rule kaise lagega?
---
Har problem ek sentence aur ek trace se khulegi. Parking mein ek car, booking mein ek seat. Yahan wala payment un chapters mein copy nahi hoga.

Pattern tab lagana jab do algorithms dikhein. Pehle noun aur ek output. Id 12 fixed rakho.
:::

