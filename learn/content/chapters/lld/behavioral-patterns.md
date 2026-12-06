---
title: "Strategy aur observer"
slug: behavioral-patterns
section: lld
description: "Strategy 4 kilometre pe bike 30 ya auto 52 deta hai, observer ek drop pe inbox aur banner dono ko batata hai."
tags: [strategy, observer, behavioral]
---

## Introduction

Behavioral patterns objects ke beech kaam ka flow decide karte hain. Strategy ka matlab hai algorithm bahar ho aur trip same rahe. 4 kilometre pe bike plan 10 + 5*4 = 30 deta hai, auto plan 20 + 8*4 = 52. Observer ka matlab hai ek event kai listeners ko bataye. Show-12 drop hone pe inbox aur banner dono print hote hain. Yeh Netflix ka live recommendation engine nahi hai. Show-12 lesson ka naam hai. State pattern alag hai: object khud apna behaviour badalta hai. Yahan caller plan badalta hai, object apne aap nahi.

Pehle null plan ka edge samjho, phir FareStrategy chalao, phir ShowAlert chalao, phir choose karo kaun sa pattern hai. Strategy ek plan rakhta hai. Observer kai fans rakhta hai. Zero fans pe koi line nahi aati, jo quiet success hai, crash nahi. Strategy ko null plan dena crash hai. Dono edges alag hain. Agar aap observer se fare choose karoge to dono plans charge kar sakte hain. Wahi galat pattern hai.

## 1. Plan bahar hai

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Plan bahar hai
subtitle: Jaise Netflix trip same, fare alag dikhaye
nodes: Km | Bike | Auto
captions: 4 | 30 | 52
pill: ok | focus
step: 1. Km | Trip 4 kilometre hai. | focus: 0
step: 2. Bike | 10 + 5*4 = 30. | focus: 1
step: 3. Auto | 20 + 8*4 = 52. | focus: 2
:::

TripQuote kilometres rakhta hai aur FarePlan ko call karta hai. BikePlan aur AutoPlan alag classes hain. Trip ke andar if bike mat likho. Naya plan nayi class hai, trip edit nahi. Yeh Netflix ke price test ka code nahi hai, ek chhota fare lesson hai. Dry run se pehle formula likho taaki 30 aur 52 yaad na ho, calculate hon. 4 fixed hai is chapter mein.

### 1.1 Formula

:::steps
title: Formula
subtitle: Jaise Netflix aur Formula
nodes: Km | Bike | Auto
captions: 4 | 30 | 52
pill: ok | focus
step: 1. Km | Trip 4 kilometre hai. | focus: 0
step: 2. Bike | 10 + 5*4 = 30. | focus: 1
step: 3. Auto | 20 + 8*4 = 52. | focus: 2
:::

Paper dry run: kilometres 4. Bike base 10 aur per km 5, total 30. Auto base 20 aur per km 8, total 52. Trip same object reh sakta hai, setPlan se plan badalta hai. Edge galat formula copy hai. Auto bhi 10 + 5*km use kare to dono lines 30 hongi. Pattern dikhega hi nahi. Netflix jaisi app mein plans kai ho sakte hain. Yahan do hain taaki farq ek subtraction se dikhe: 52 - 30 = 22.

Null plan crash karega. quote() seedha plan.cost(km) call karta hai. Dry run mein constructor hamesha BikePlan se shuru hota hai, null se nahi. Edge setPlan(null) hai. Interview mein bolo strategy object should always hold a plan. Default plan bike ho sakta hai. Khaali trip mat banana. State pattern se farq yahi hai ki yahan caller setPlan karta hai. State mein object apne andar next plan choose karta, jaise playing se paused. Woh is program mein nahi hai.

### 1.2 If hatao

:::steps
title: If hatao
subtitle: Jaise Netflix aur If hatao
nodes: If | Class | Call
captions: grows | one plan | quote
pill: ok | focus
step: 1. If | Har plan ka if trip mein hota hai. | focus: 0
step: 2. Class | Plan ko class banao. | focus: 1
step: 3. Call | Trip sirf quote karta hai. | focus: 2
:::

Galat dry run: quote ke andar if bike 30, if auto 52, if van 70. Teesra plan trip ko edit karta hai. Sahi dry run: van alag class, trip ka quote same. Edge string plan hai. plan.equals(bike) spelling pe tutega, Bike aur bike alag. Class pe compiler pakad leta hai. Isliye strategy string switch nahi hai. Netflix jaisi app ka A/B test bhi plan swap ho sakta hai. Yahan swap setPlan hai, network nahi.

Ek plan ek sawal. BikePlan sirf bike formula jaanta hai. AutoPlan auto formula. Trip sirf current plan jaanta hai. Dry run 30 phir 52 isi split ka result hai. Edge god class hai jo teeno formula rakhe aur strategy ka naam le. Naam se pattern nahi banta. Interview mein method kholo. Agar if types dikhein to abhi strategy nahi hai. Agar cost() delegate ho to hai.

## 2. Strategy program

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Strategy program
subtitle: Jaise Netflix bike 30 phir auto 52 dikhaye
nodes: Start | Swap | Quote
captions: bike | setPlan | auto
pill: ok | focus
step: 1. Start | Constructor bike plan rakhta hai. | focus: 0
step: 2. Swap | setPlan auto lagata hai. | focus: 1
step: 3. Quote | Dono baar 4 km, numbers 30 aur 52. | focus: 2
:::

FareStrategy main ek TripQuote banata hai, pehle BikePlan, quote(4) se bike 30. Phir setPlan(AutoPlan), quote(4) se auto 52. Kilometres dono calls mein 4 hain. Yeh Netflix ka billing file nahi hai, kyunki numbers lesson ke hain. Output do lines hain aur dono plan ke naam ke saath hain taaki number akela na rahe. Hum yahan sum 82 nahi banate.

### 2.1 30 phir 52

:::steps
title: 30 phir 52
subtitle: Jaise Netflix aur 30 phir 52
nodes: Start | Swap | Quote
captions: bike | setPlan | auto
pill: ok | focus
step: 1. Start | Constructor bike plan rakhta hai. | focus: 0
step: 2. Swap | setPlan auto lagata hai. | focus: 1
step: 3. Quote | Dono baar 4 km, numbers 30 aur 52. | focus: 2
:::

Program ka dry run output se padho. Pehli line bike 30 hai. Doosri auto 52 hai. Beech mein setPlan hua, naya trip nahi bana. Edge yeh hai ki doosra quote pehle wale plan ko bhool jaaye aur aap socho naya object chahiye tha. Nahi. Wahi trip, naya plan. Agar aap new TripQuote dobara banaoge to bhi numbers same aayenge, lekin point swap ka hai. Interview mein object identity bolo: one trip, two plans, two lines.

Formula code mein hai, print mein hard-code nahi. BikePlan 10 + 5*km return karta hai. AutoPlan 20 + 8*km. Dry run 4 pe 30 aur 52 isi math se aate hain. Edge km 0 hai. Bike 10 + 0 = 10, auto 20. Program 0 nahi chalata. Paper pe likh lo. Negative km is code mein negative fare de sakta hai, jaise bike 10 + 5*(-1) = 5, jo ab bhi positive hai, aur -3 km pe 10 - 15 = -5. Guard version two hai. Version one 4 pe locked hai.

Yeh strategy 4 kilometre pe pehle bike 30 phir auto 52 print karti hai.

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

### 2.2 Ek plan

:::steps
title: Ek plan
subtitle: Jaise Netflix aur Ek plan
nodes: Slot | Only | Charge
captions: one field | not a list | one fare
pill: ok | focus
step: 1. Slot | Trip ke paas ek FarePlan field hai. | focus: 0
step: 2. Only | Doosra plan pehle wale ki jagah aata hai. | focus: 1
step: 3. Charge | Ek quote ek number deta hai. | focus: 2
:::

Strategy list nahi rakhta. Dry run mein bike ke baad auto aata hai, dono ek saath charge nahi hote. 30 + 52 = 82 galat total hoga is trip ka. Edge yahi hai ki koi plans ki list bana de aur quote har plan ko jod de. Woh observer jaisa ho jayega aur customer double pay karega. Interview mein bolo: strategy selects one behaviour. Observer notifies many. Agar output mein bike 30 aur auto 52 alag lines hain to woh do quotes hain, ek joda hua bill nahi.

Test do asserts rakhe, ek sum nahi. Dry run ki lines alag hain. Edge ek assert bike 30 auto 52 ek string mein, jisme order ulat jaye to poora fail ho aur aapko formula ka bug lage. Alag lines se pata chalta hai kaun sa plan toota. Netflix jaisi app mein yeh alag metric hota. Yahan do println hain. Unhe jodna mat.

## 3. Observer

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Observer
subtitle: Jaise Netflix ek drop do fans dikhaye
nodes: Sub | Drop | Lines
captions: two fans | one event | two prints
pill: ok | focus
step: 1. Sub | Pehle inbox, phir banner subscribe hota hai. | focus: 0
step: 2. Drop | drop Show-12 ek baar chalta hai. | focus: 1
step: 3. Lines | inbox Show-12 phir banner Show-12. | focus: 2
:::

Observer mein subject list rakhta hai aur event pe har listener ko call karta hai. ShowCatalog drop(Show-12) inbox aur banner ko batata hai. Order subscribe ka order hai. Yeh Netflix ka push system nahi hai. Fans memory mein hain, koi socket nahi. Zero subscribers pe loop kuch nahi karta. Woh khali success hai.

### 3.1 Show-12

:::steps
title: Show-12
subtitle: Jaise Netflix aur Show-12
nodes: Sub | Drop | Lines
captions: two fans | one event | two prints
pill: ok | focus
step: 1. Sub | Pehle inbox, phir banner subscribe hota hai. | focus: 0
step: 2. Drop | drop Show-12 ek baar chalta hai. | focus: 1
step: 3. Lines | inbox Show-12 phir banner Show-12. | focus: 2
:::

ShowAlert ka dry run do lines hai. Catalog khali shuru hota hai. subscribe inbox, phir subscribe banner. drop(Show-12) loop chalata hai. Pehle InboxNote onDrop print karta hai inbox Show-12. Phir BannerNote banner Show-12. Edge order ulta hai. Agar banner pehle subscribe ho to lines ulti hongi. Program order fix hai. Interview mein bolo notification order follows subscribe order unless you sort. Yahan sort nahi hai. Netflix jaisi app priority laga sakti hai. Lesson priority nahi lagata.

Har fan ko poora event milta hai, half nahi. Dry run mein dono ko Show-12 milta hai, ek ko Show aur doosre ko 12 nahi. Edge filter hai. Inbox sirf drama chahe aur Show-12 comedy ho to inbox ko skip kar sakte ho. Program filter nahi karta. Agar filter lagao to output ek line ho sakti hai aur woh bug nahi, rule hai. Rule likho. Chup chaap ek fan hataoge to reader sochega notify toota. Zero fans alag edge hai: koi line nahi, exception nahi.

Yeh observer Show-12 drop pe inbox aur banner dono ko print karta hai.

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

### 3.2 Unsubscribe

:::steps
title: Unsubscribe
subtitle: Jaise Netflix aur Unsubscribe
nodes: Add | Remove | Quiet
captions: list grows | list shrinks | no line
pill: ok | focus
step: 1. Add | subscribe list mein add karta hai. | focus: 0
step: 2. Remove | Bina remove ke fan reh jata hai. | focus: 1
step: 3. Quiet | Khali list pe drop chup rehta hai. | focus: 2
:::

Is program mein unsubscribe method nahi hai. Dry run do fans add karke ek drop karta hai. Edge yeh hai ki banner ko hata na sako aur doosra drop phir banner Show-12 print kare jab user ne alerts band kar diye hon. Version two remove(fan) list se hataega. Version one list sirf badhti hai. Interview mein yeh gap bolo, chhupao mat. Netflix jaisi app mein unsubscribe zaroori hota hai. Lesson ka catalog chhota hai aur ek hi drop hai, isliye remove dikhaya nahi gaya.

Loop ke andar list mat badlo. Dry run mein drop ke dauran koi subscribe nahi hota, isliye ConcurrentModification jaisa issue nahi aata. Edge yahi hai: onDrop ke andar catalog.subscribe. Java ki ArrayList loop ke dauran add pe fail ho sakti hai. Version one fans drop se pehle add hote hain. Interview mein bolo mutate the list before the event, not inside the callback. Yeh threading chapter nahi hai. Single thread pe bhi yeh edge hai.

## 4. Kaun sa pattern

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Kaun sa pattern
subtitle: Jaise Netflix ek plan ya kai listeners dikhaye
nodes: Ask | One | Many
captions: question | strategy | observer
pill: ok | focus
step: 1. Ask | Kitne results chahiye? | focus: 0
step: 2. One | Ek fare ho to strategy. | focus: 1
step: 3. Many | Kai alerts hon to observer. | focus: 2
:::

Sawal yeh hai: ek number chahiye ya kai logon ko batana hai? Ek number strategy hai, jaise 30 ya 52. Kai log observer hain, jaise inbox aur banner. State tab hai jab object ka mode khud badle. Yeh Netflix ka pattern catalog nahi hai. Galat chunav double charge ya missed alert deta hai. Dry run ke output se naam choose karo, naam se output mat banao.

### 4.1 Ek ya kai

:::steps
title: Ek ya kai
subtitle: Jaise Netflix aur Ek ya kai
nodes: Ask | One | Many
captions: question | strategy | observer
pill: ok | focus
step: 1. Ask | Kitne results chahiye? | focus: 0
step: 2. One | Ek fare ho to strategy. | focus: 1
step: 3. Many | Kai alerts hon to observer. | focus: 2
:::

Decision dry run. Customer ek trip ka ek price maangta hai. 4 km, ek plan, ek number: 30 ya 52. Strategy. Catalog ek show drop karta hai aur do screens update chahta hai. Observer, lines inbox Show-12 aur banner Show-12. Edge mix hai. Dono plans ko fans bana ke drop karo to bike bhi charge kare aur auto bhi. 30 + 52. Galat. Fans tab hai jab side effect alag ho, bill ek ho. Bill ke liye ek plan rakho.

State ko strategy se is line se alag karo. Strategy: caller setPlan(auto) likhta hai. State: trip.arrive() andar plan ko walking se waiting kar de, caller ko next class ka naam na pata ho. Dry run is chapter mein setPlan dikhta hai, arrive() nahi. Edge yeh hai ki aap state ka naam bolo jab code mein setPlan saaf dikhe. Interviewer method poochega. Dikha do. Netflix jaisi app mein player state alag problem hai. Yahan fare aur alert hain.

### 4.2 Output se naam

:::steps
title: Output se naam
subtitle: Jaise Netflix aur Output se naam
nodes: Read | Name | Edge
captions: lines | pattern | failure
pill: ok | focus
step: 1. Read | Pehle lines padho. | focus: 0
step: 2. Name | Phir pattern ka naam bolo. | focus: 1
step: 3. Edge | Null plan ya zero fans alag se bolo. | focus: 2
:::

Output pehle. bike 30, auto 52: strategy. inbox Show-12, banner Show-12: observer. Dry run yahi hai. Edge null aur zero ko in outputs mein mat ghusaana. Woh alag cases hain. Null plan exception hai. Zero fans empty output hai, exception nahi. Interview mein happy lines bolo, phir ek edge. Dono ek saans mein mat mila dena. Netflix ka real fan-out yahan nahi hai. Do listeners lesson ke hain.

Agla chapter requirements se classes banayega. Patterns tab lagana jab do algorithms ya kai listeners dikhein. Dry run ke numbers wahan bhi chhote rahenge. Edge yeh hai ki har class pe strategy ka naam chipka do. Ek method wali class ko pattern nahi chahiye. Pehle noun, phir zarurat pade to pattern. Is chapter ko band karo in lines se: one trip two quotes, one drop two prints, null crashes, zero fans stay quiet.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: For 4 kilometres the bike plan returns 30 and the auto plan returns 52. | 4 km pe bike 30, auto 52.
line: One trip charges one plan. Do not add 30 and 52. | Ek trip ek plan. 30 aur 52 mat jodo.
line: A null plan crashes. A strategy object should always hold a plan. | Null plan crash karta hai.
line: One drop of Show-12 prints inbox first and banner second. | Show-12 pe inbox phir banner.
line: Zero fans are a quiet success, not an exception. | Zero fans pe koi exception nahi.
line: Strategy selects one behaviour. Observer notifies many listeners. | Strategy ek, observer kai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Plan bahar hai.** Paper dry run: kilometres 4. Bike base 10 aur per km 5, total 30. Auto base 20 aur per km 8, total 52. Trip same object reh sakta hai, setPlan se plan badalta hai. Edge galat formula copy hai. Auto bhi 10 + 5*km use kare to dono lines 30 hongi. Pattern dikhega hi nahi. Netflix jaisi app mein plans kai ho sakte hain. Yahan do hain taaki farq ek subtraction se dikhe: 52 - 30 = 22.
- **2. Strategy program.** Program ka dry run output se padho. Pehli line bike 30 hai. Doosri auto 52 hai. Beech mein setPlan hua, naya trip nahi bana. Edge yeh hai ki doosra quote pehle wale plan ko bhool jaaye aur aap socho naya object chahiye tha. Nahi. Wahi trip, naya plan. Agar aap new TripQuote dobara banaoge to bhi numbers same aayenge, lekin point swap ka hai. Interview mein object identity bolo: one trip, two plans, two lines.
- **3. Observer.** ShowAlert ka dry run do lines hai. Catalog khali shuru hota hai. subscribe inbox, phir subscribe banner. drop(Show-12) loop chalata hai. Pehle InboxNote onDrop print karta hai inbox Show-12. Phir BannerNote banner Show-12. Edge order ulta hai. Agar banner pehle subscribe ho to lines ulti hongi. Program order fix hai. Interview mein bolo notification order follows subscribe order unless you sort. Yahan sort nahi hai. Netflix jaisi app priority laga sakti hai. Lesson priority nahi lagata.
- **4. Kaun sa pattern.** Decision dry run. Customer ek trip ka ek price maangta hai. 4 km, ek plan, ek number: 30 ya 52. Strategy. Catalog ek show drop karta hai aur do screens update chahta hai. Observer, lines inbox Show-12 aur banner Show-12. Edge mix hai. Dono plans ko fans bana ke drop karo to bike bhi charge kare aur auto bhi. 30 + 52. Galat. Fans tab hai jab side effect alag ho, bill ek ho. Bill ke liye ek plan rakho.

## Practice Questions

1. 4 kilometre pe bike aur auto kitna dete hain?

:::answer
**Jawab:** bike 30 aur auto 52. Formula 10+5*km aur 20+8*km hai.

1. 4 ko bike formula mein rakho.
2. 30 likho.
3. 4 ko auto formula mein rakho.
4. 52 likho.

**Edges:** Dono ko jod kar 82 mat banana.
:::

2. setPlan ke baad naya trip kyun nahi banta?

:::answer
**Jawab:** Wahi TripQuote rehta hai. Sirf plan field badalta hai.

1. Bike se shuru karo.
2. quote(4) se 30 lo.
3. setPlan auto karo.
4. quote(4) se 52 lo.

**Edges:** setPlan(null) crash karega.
:::

3. Show-12 drop pe kaun si lines aati hain?

:::answer
**Jawab:** inbox Show-12 phir banner Show-12, subscribe order mein.

1. Inbox pehle subscribe karo.
2. Banner baad mein.
3. drop ek baar chalao.
4. Do lines usi order mein likho.

**Edges:** Banner pehle ho to lines ulti ho jati hain.
:::

4. Zero fans pe kya hota hai?

:::answer
**Jawab:** Koi line nahi, koi exception nahi. Khali success hai.

1. List khali rakho.
2. drop chalao.
3. Output khali expect karo.
4. Use crash mat kaho.

**Edges:** Unsubscribe na ho to band alert phir bhi print hoga.
:::

5. Strategy aur observer ka ek line farq kya hai?

:::answer
**Jawab:** Strategy ek behaviour choose karta hai. Observer kai listeners ko batata hai.

1. Fare ke liye ek plan rakho.
2. Alert ke liye list rakho.
3. Plans ko fans mat banao.
4. 30+52 ko galat total kaho.

**Edges:** Dono plans charge karenge agar unhe fans bana doge.
:::

6. State pattern is code mein kahan nahi hai?

:::answer
**Jawab:** Caller setPlan likhta hai. Object khud arrive() se plan nahi badalta.

1. setPlan dhundo.
2. arrive() mat dhundo, hai nahi.
3. Naam state mat do.
4. Player state ko alag problem rakho.

**Edges:** Naam bolna jab method saaf ho, galat pattern hai.
:::

## Assignment

TripQuote likho jo BikePlan se 4 km pe 30 de aur setPlan ke baad AutoPlan se 52 de. Plan null mat chhodna. Alag ShowCatalog likho jo inbox aur banner ko Show-12 drop pe usi order mein print kare. Fans ko fare mat bana dena. Keyboard se mat padho. Public class file jaisi ho. Yeh Netflix ka billing nahi hai.

## Q&A

:::qa
Strategy ka dry run kya hai?
---
Ek TripQuote, pehle bike. quote(4) bike 30 deta hai, kyunki 10 + 5*4 = 30. setPlan auto ke baad quote(4) auto 52 deta hai, kyunki 20 + 8*4 = 52.

Dono ko 82 mat jodo. Ek trip ek plan charge karta hai. Null plan crash karega. Yeh Netflix ka price test nahi hai.
:::

:::qa
Observer ka dry run kya hai?
---
Inbox pehle subscribe hota hai, banner baad mein. drop(Show-12) pehle inbox Show-12 print karta hai, phir banner Show-12. Order subscribe ka order hai.

Zero fans pe koi line nahi aur koi exception nahi. Unsubscribe is program mein nahi hai. Doosra drop banner ko phir se alert karega.
:::

:::qa
Strategy aur state mein farq kya hai?
---
Strategy mein caller setPlan likhta hai aur next class ka naam uske paas hota hai. State mein object andar se mode badalta hai, jaise playing se paused, aur caller ko class ka naam nahi dikhta.

Is chapter mein setPlan hai, arrive() nahi. Isliye naam strategy hai. Player state Netflix ka alag sawal hai.
:::

:::qa
Plans ko listeners banana galat kyun hai?
---
Kyunki dono charge kar denge. Bike 30 aur auto 52 ek hi trip pe 82 ban jayenge. Strategy ek behaviour choose karta hai. Observer kai side effects ke liye hai.

Bill ke liye ek plan rakho. Screens ke liye list rakho. Mix double charge hai.
:::

:::qa
Loop ke andar subscribe kyun nahi karte?
---
ArrayList loop ke dauran add pe fail ho sakti hai. Dry run fans drop se pehle add karta hai, isliye yeh edge program mein nahi dikhta.

Rule: list ko event se pehle badlo, callback ke andar nahi. Yeh single thread pe bhi sach hai.
:::

:::qa
Pattern ka naam output se kaise chunte ho?
---
bike 30 aur auto 52 dekho to strategy. inbox Show-12 aur banner Show-12 dekho to observer. Pehle lines, phir naam.

Null plan exception hai. Zero fans khali output hai. Unhe happy lines mein mat milaao. Har class pe pattern ka stamp mat lagao.
:::

