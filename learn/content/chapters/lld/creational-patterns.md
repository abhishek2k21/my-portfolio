---
title: "Factory aur builder"
slug: creational-patterns
section: lld
description: "Factory kind se plate banati hai, builder parts alag calls se jodta hai, aur unknown soup refuse hota hai."
tags: [factory, builder, creational]
---

## Introduction

Creational patterns yeh decide karte hain ki object ka new kahan likha hai. Factory ka matlab hai caller kind bole, jaise veg ya egg, aur ek class sahi plate banaye. Builder ka matlab hai parts alag calls se aayein: bun, patty, sauce, phir build. Is chapter ke dry run mein veg thali aur egg thali print hote hain, soup refuse hota hai, aur burger sesame bean mint ya sesame bean none hota hai. Yeh Swiggy ka private menu code nahi hai. Numbers aur naam lesson ke hain. Singleton yahan program nahi hai, kyunki ek global maker test ko shared state de deta hai.

Order yeh rakho. Pehle dekho new har screen pe kyun bura hai. Phir MealDesk chalao: veg, egg, soup. Phir BurgerOrder chalao: poora burger aur bina sauce wala. Aakhir mein woh case jahan factory ki zarurat nahi, sirf ek class aur do fields. Edge soup ka refusal hai, aur skipped sauce ka none hai. Agar unknown kind veg ban jaye to caller ko pata nahi chalega ki menu mein soup hai hi nahi. Agar builder missing ko null print kare to order slip kharab dikhegi. none aur refused shabd isliye clear hain.

## 1. new kahan hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: new kahan hai
subtitle: Jaise Swiggy screen jo class ka naam na jaane dikhaye
nodes: Kind | Maker | Plate
captions: veg or egg | one class | thali
pill: ok | focus
step: 1. Kind | Caller veg ya egg bolta hai. | focus: 0
step: 2. Maker | MealMaker new yahin karta hai. | focus: 1
step: 3. Plate | Plate ka naam thali print hota hai. | focus: 2
:::

Jab har screen new VegPlate likhe, naya plate type aate hi har screen edit hoti hai. Factory ek jagah new rakhta hai. Caller sirf veg ya egg string deta hai. Yeh Swiggy ke kitchen ki live class list nahi hai. Dry run se pehle yahi sawal hai: kitni jagah class ka naam likha hai? Ek jagah theek hai. Paanch screens pe same if galat hai. Builder tab aata hai jab parts optional hon aur constructor ki lambi list mein order bhool jaye.

### 1.1 Ek jagah new

:::steps
title: Ek jagah new
subtitle: Jaise Swiggy aur Ek jagah new
nodes: Kind | Maker | Plate
captions: veg or egg | one class | thali
pill: ok | focus
step: 1. Kind | Caller veg ya egg bolta hai. | focus: 0
step: 2. Maker | MealMaker new yahin karta hai. | focus: 1
step: 3. Plate | Plate ka naam thali print hota hai. | focus: 2
:::

Dry run abhi words mein hai, program agle section mein hai. Caller kind veg deta hai. Maker VegPlate banata hai. plate() veg thali return karta hai. Doosri call egg pe egg thali deti hai. Screen pe VegPlate ka naam nahi likha. Edge copy-paste if hai. Agar teen screens apna if kind egg rakhein aur ek screen update na ho, to wahan egg bhi veg thali ban jayega. Factory us drift ko ek method mein rokta hai. Swiggy jaisi app mein kitchens alag ho sakte hain, yahan sirf do kinds hain.

Constructor tab theek hai jab class ek ho aur parts do hon, jaise naam aur price. new PlateItem(idli, 40) factory nahi maangta. Dry run factory ka tab shuru karo jab doosri class exist karti ho. Edge over-design hai. Ek hi VegPlate ke liye MealMaker likhna extra class hai, koi decision nahi. Interview mein bolo: factory tab jab caller ko subclass ka naam nahi pata chahiye. Builder tab jab parts optional hon aur order matter kare. Dono ek saath zaroori nahi.

### 1.2 Optional parts

:::steps
title: Optional parts
subtitle: Jaise Swiggy aur Optional parts
nodes: List | Call | Blank
captions: three parts | chain | none
pill: ok | focus
step: 1. List | Bun, patty, sauce teeno alag hain. | focus: 0
step: 2. Call | Har part ek call hai. | focus: 1
step: 3. Blank | Jo call na ho, woh none rehta hai. | focus: 2
:::

Builder ka idea dry run se pehle yahi hai. Burger ke teen parts hain. Aap bun sesame, patty bean, sauce mint alag se set karte ho. build() ek object deta hai jiska describe sesame bean mint hai. Sauce ki call na ho to sauce none rehta hai, null nahi. Edge constructor ki lambi list hai: new Burger(sesame, bean, mint) mein koi argument ulta ho sakta hai aur compiler string ko string se nahi rokta. Named calls yeh ulatna kam karti hain. Yeh Swiggy ke combo builder ka copy nahi hai.

Default value bhi design hai. plain bun, missing patty, none sauce lesson ke defaults hain. Dry run mein hum patty ko bean set karte hain taaki missing na dikhe. Edge yeh hai ki missing patty ke saath bhi build() object de de. Kitchen ko pakka burger nahi milna chahiye. Is program mein build refuse nahi karta, woh none ya missing print karta hai taaki aap dekh sako kaun sa part chhoota. Version two mein build() missing patty pe refuse kar sakta hai. Version one dikhata hai, chhupata nahi.

## 2. Factory

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Factory
subtitle: Jaise Swiggy veg, egg, aur refused soup dikhaye
nodes: Veg | Egg | Soup
captions: veg thali | egg thali | refused
pill: ok | focus
step: 1. Veg | make veg, plate veg thali. | focus: 0
step: 2. Egg | make egg, plate egg thali. | focus: 1
step: 3. Soup | make soup null hai, line refused soup. | focus: 2
:::

Factory method yahan MealMaker.make hai. String veg VegPlate deti hai, egg EggPlate deti hai, aur koi aur string null deti hai. Desk null ko refused soup print karta hai. Yeh Swiggy ka menu API nahi hai. Doosri class add karni ho to make ke andar ek branch badlega, screens nahi. O yahin dikhta hai, poora nahi, kyunki make khud edit hota hai. Zyada kinds pe map better hai. Abhi do kinds hain, isliye if theek hai.

### 2.1 Veg aur egg

:::steps
title: Veg aur egg
subtitle: Jaise Swiggy aur Veg aur egg
nodes: Veg | Egg | Soup
captions: veg thali | egg thali | refused
pill: ok | focus
step: 1. Veg | make veg, plate veg thali. | focus: 0
step: 2. Egg | make egg, plate egg thali. | focus: 1
step: 3. Soup | make soup null hai, line refused soup. | focus: 2
:::

MealDesk ka dry run teen lines hai. MealMaker.make(veg).plate() veg thali print karta hai. make(egg).plate() egg thali print karta hai. make(soup) null hai, isliye desk plate() call nahi karta aur refused soup print karta hai. Null pe plate() crash hota, edge yahi hai, aur program us crash se bachta hai. Agar soup ko veg thali bana dete to output mein teesri line veg thali hoti aur bug chhup jata. Refusal line bug ko dikhati hai. Caller ko pata chalta hai kind galat hai.

equals ka order bhi edge hai. kind.equals(egg) tab crash karega jab kind null ho. Program egg.equals(kind) jaisa idea use karta hai: constant pehle, variable baad mein, isliye null kind crash nahi karta, woh null plate return karta hai. Dry run soup null nahi hai, soup unknown string hai. Dono edges alag hain: unknown string, aur null string. Interview mein bolo factory null kind aur unknown kind dono pe crash nahi karega. Unknown refused hai. Null input ko bhi refused banana version two hai. Yahan soup hi unknown sample hai.

Yeh factory veg thali, egg thali, aur refused soup print karti hai.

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

### 2.2 Map kab

:::steps
title: Map kab
subtitle: Jaise Swiggy aur Map kab
nodes: If | Map | Grow
captions: two kinds | many kinds | one edit
pill: ok | focus
step: 1. If | Do kinds pe if padhne mein aasan hai. | focus: 0
step: 2. Map | Das kinds pe map saaf rehti hai. | focus: 1
step: 3. Grow | Nayi class ek entry hai, screens nahi. | focus: 2
:::

Do kinds ka dry run if se chal gaya: veg thali, egg thali, refused soup. Das kinds pe wahi if lambi ho jayegi aur ek branch galat plate dega. Map kind se class tak rakh sakti hai. Edge yahi growth hai. Interview mein yeh mat bolo ki if hamesha galat hai. Bolo: do pe if, zyada pe map, screens pe kabhi new nahi. Swiggy jaisi app ka menu lamba ho sakta hai. Lesson mein teen inputs hain taaki aap refusal dekh sako. Map ka code is file mein nahi, idea hai.

Factory ko database mat bana dena. Dry run memory mein teen strings hai. Edge yeh hai ki kind ko SQL se padh kar class banayo aur connection fail pe veg thali de do. Woh chhupana hai. Lesson ka factory pure hai: input string, output plate ya null. Koi network nahi. Agar kal aap kinds file se padho, unknown phir bhi refused hona chahiye, default veg nahi. Refusal hi test ka expected hai. Green banana ke liye soup ko veg mat banana.

## 3. Builder

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Builder
subtitle: Jaise Swiggy bun patty sauce alag calls dikhaye
nodes: Bun | Patty | Sauce
captions: sesame | bean | mint or none
pill: ok | focus
step: 1. Bun | bun sesame set hota hai. | focus: 0
step: 2. Patty | patty bean set hota hai. | focus: 1
step: 3. Sauce | sauce mint ya none hota hai. | focus: 2
:::

Builder ek object ko steps mein banata hai. BurgerMaker bun, patty, aur sauce ke methods return this karte hain, isliye calls chain ho sakti hain. build() wahi object deta hai. Poora dry run sesame bean mint hai. Adhoora dry run sesame bean none hai. Yeh Swiggy ke burger SKU ka code nahi hai. Chain isliye useful hai kyunki argument ka order method ke naam mein hai. Sauce ke bina none clear hai. null slip pe ajeeb lagega.

### 3.1 Chain aur build

:::steps
title: Chain aur build
subtitle: Jaise Swiggy aur Chain aur build
nodes: Bun | Patty | Sauce
captions: sesame | bean | mint or none
pill: ok | focus
step: 1. Bun | bun sesame set hota hai. | focus: 0
step: 2. Patty | patty bean set hota hai. | focus: 1
step: 3. Sauce | sauce mint ya none hota hai. | focus: 2
:::

BurgerOrder do builders chalata hai. Pehla bun sesame, patty bean, sauce mint, build. describe() sesame bean mint print karta hai. Doosra bun sesame, patty bean, sauce skip, build. describe() sesame bean none print karta hai, kyunki default sauce none hai. Dry run ki dono lines ek saath padho. Edge yeh hai ki ek hi builder pe do baar build() karo aur beech mein sauce badlo. Wahi object dono baar milega, purani line bhi badal jayegi. Naya burger chahiye to naya BurgerMaker banao.

Return this hi chain hai. bun() maker return karta hai, isliye .patty() usi pe chal sakta hai. Dry run ki mint line isi chain se banti hai. Edge yeh hai ki koi method void ho aur aap chain likh do. Woh compile nahi hoga. Is program mein teeno methods maker return karte hain. Interview mein builder ko sirf pretty syntax mat bolo. Bolo: optional part, named step, default jo null nahi, aur naya maker har order ke liye. sesame bean none us default ko prove karta hai.

Yeh builder poora burger aur bina sauce wala burger print karta hai.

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

### 3.2 Missing patty

:::steps
title: Missing patty
subtitle: Jaise Swiggy aur Missing patty
nodes: Default | See | Refuse
captions: missing | print | later
pill: ok | focus
step: 1. Default | Patty shuru mein missing hai. | focus: 0
step: 2. See | build print karta hai, chhupata nahi. | focus: 1
step: 3. Refuse | Version two missing pe refuse kar sakti hai. | focus: 2
:::

Agar koi sirf bun sesame set kare aur build kare, describe plain nahi, sesame missing none hoga. Bun set hua, patty default missing raha, sauce default none raha. Yeh dry run program ki doosri line nahi hai, kyunki program patty set karta hai. Aap ise paper pe chala sakte ho. Edge kitchen ka hai: missing patty wala ticket cook ko nahi milna chahiye. Version one string dikhata hai taaki bug dikhe. Version two build() tab object na de jab patty missing ho. Dono version ka farq bolo.

Validation builder ke andar ya caller pe, ek jagah rakho. Dry run sesame bean none caller ko sauce ki kami dikhata hai, patty ki nahi. Edge do jagah check ki hai. Maker bhi refuse kare aur desk bhi, to error do baar aayega aur message alag ho sakte hain. Ek rule choose karo. Is lesson mein maker default bharta hai aur print karta hai. Desk alag se soup ko refuse karta hai, burger ko nahi. Patterns ko ek doosre ke error se mat uljhao.

## 4. Kab plain new

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Kab plain new
subtitle: Jaise Swiggy ek class jise factory nahi chahiye dikhaye
nodes: Name | Price | New
captions: idli | 40 | constructor
pill: ok | focus
step: 1. Name | Naam idli hai. | focus: 0
step: 2. Price | Price 40 lesson number hai. | focus: 1
step: 3. New | new seedha kaafi hai. | focus: 2
:::

Har object factory se nahi banta. PlateItem jaisa naam aur price seedha constructor se ban sakta hai. Factory tab hai jab subclass choose karna ho. Builder tab hai jab parts optional hon. Yeh Swiggy ke har DTO pe pattern lagane ka kehna nahi hai. Dry run idli 40 constructor se ho sakta hai, MealMaker ke bina. Edge pattern ka naam bolna bina new ki jagah dikhaye. Interviewer jagah poochega.

### 4.1 Do fields

:::steps
title: Do fields
subtitle: Jaise Swiggy aur Do fields
nodes: Name | Price | New
captions: idli | 40 | constructor
pill: ok | focus
step: 1. Name | Naam idli hai. | focus: 0
step: 2. Price | Price 40 lesson number hai. | focus: 1
step: 3. New | new seedha kaafi hai. | focus: 2
:::

Dry run: new PlateItem(idli, 40). Fields do hain, subclass nahi. Factory yahan kuch choose nahi karega. Output socho order 12 idli 40, jo agle chapter ke program jaisa hai, lekin yahan point creation ka hai. Edge yeh hai ki aap IdliItem aur DosaItem alag classes bana do jab farq sirf string ka hai. Woh factory ka galat use hai. Ek class, ek name field. Alag class tab jab behaviour alag ho, jaise veg thali aur egg thali ka plate() alag text deta hai.

Test bhi isi rule se chhota rehta hai. Constructor ka test: naam idli, price 40. Factory ka test: veg, egg, refused soup. Builder ka test: sesame bean mint aur sesame bean none. Teen tests teen sawal hain. Edge ek test mein teeno pattern prove karna hai. Fail pe pata nahi chalega kaun sa new galat hai. Alag rakho. Swiggy jaisi delivery app mein yeh split review mein kaam aata hai. Yahan names lesson ke hain.

### 4.2 Singleton ka caution

:::steps
title: Singleton ka caution
subtitle: Jaise Swiggy aur Singleton ka caution
nodes: Global | Share | Test
captions: one maker | shared | hard to reset
pill: ok | focus
step: 1. Global | Ek hi MealMaker poori app ka ho. | focus: 0
step: 2. Share | Do orders wahi state dekhte hain. | focus: 1
step: 3. Test | Test reset karna bhool sakta hai. | focus: 2
:::

Singleton ka matlab ek hi object, global access. Dry run socho: pehla order veg thali banata hai aur maker ke andar last kind veg reh jata hai. Doosra order kind pass kiye bina last kind padh leta hai aur phir se veg thali paata hai, chahe usne egg manga ho. Edge yahi shared state hai. Is chapter ka MealMaker static method hai par last kind store nahi karta, isliye yeh singleton nahi hai. Har call apna input dekhti hai. Global tab banta hai jab aap last result rakh lo.

Test mein singleton bura isliye hai kyunki order matter karta hai. Veg wala test pehle chale to egg wala test veg dekh sakta hai. Dry run ke teen lines veg, egg, refused soup tabhi stable hain jab koi last kind na ho. Edge reset bhoolna hai. Interview mein singleton ko kabhi kabhi config ke liye bolo, meal ke liye nahi. Factory aur builder is chapter ke kaam ke patterns hain. Unke output yaad rakho: veg thali, egg thali, refused soup, sesame bean mint, sesame bean none.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The caller says veg or egg, and the factory picks the class. | Caller kind bolta hai, factory class chunta hai.
line: An unknown soup is refused, not turned into a veg thali. | Soup refuse hota hai, veg nahi banta.
line: A builder sets bun, patty, and sauce in named steps. | Builder named steps mein parts jodta hai.
line: A skipped sauce prints none, not null. | Sauce na ho to none.
line: A direct new is enough for one class with two fields. | Ek class do fields, seedha new.
line: A singleton meal maker can leak the last kind into the next order. | Singleton last kind agle order mein le jata hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. new kahan hai.** Dry run abhi words mein hai, program agle section mein hai. Caller kind veg deta hai. Maker VegPlate banata hai. plate() veg thali return karta hai. Doosri call egg pe egg thali deti hai. Screen pe VegPlate ka naam nahi likha. Edge copy-paste if hai. Agar teen screens apna if kind egg rakhein aur ek screen update na ho, to wahan egg bhi veg thali ban jayega. Factory us drift ko ek method mein rokta hai. Swiggy jaisi app mein kitchens alag ho sakte hain, yahan sirf do kinds hain.
- **2. Factory.** MealDesk ka dry run teen lines hai. MealMaker.make(veg).plate() veg thali print karta hai. make(egg).plate() egg thali print karta hai. make(soup) null hai, isliye desk plate() call nahi karta aur refused soup print karta hai. Null pe plate() crash hota, edge yahi hai, aur program us crash se bachta hai. Agar soup ko veg thali bana dete to output mein teesri line veg thali hoti aur bug chhup jata. Refusal line bug ko dikhati hai. Caller ko pata chalta hai kind galat hai.
- **3. Builder.** BurgerOrder do builders chalata hai. Pehla bun sesame, patty bean, sauce mint, build. describe() sesame bean mint print karta hai. Doosra bun sesame, patty bean, sauce skip, build. describe() sesame bean none print karta hai, kyunki default sauce none hai. Dry run ki dono lines ek saath padho. Edge yeh hai ki ek hi builder pe do baar build() karo aur beech mein sauce badlo. Wahi object dono baar milega, purani line bhi badal jayegi. Naya burger chahiye to naya BurgerMaker banao.
- **4. Kab plain new.** Dry run: new PlateItem(idli, 40). Fields do hain, subclass nahi. Factory yahan kuch choose nahi karega. Output socho order 12 idli 40, jo agle chapter ke program jaisa hai, lekin yahan point creation ka hai. Edge yeh hai ki aap IdliItem aur DosaItem alag classes bana do jab farq sirf string ka hai. Woh factory ka galat use hai. Ek class, ek name field. Alag class tab jab behaviour alag ho, jaise veg thali aur egg thali ka plate() alag text deta hai.

## Practice Questions

1. make(veg), make(egg), aur make(soup) kya dete hain?

:::answer
**Jawab:** veg thali, egg thali, aur refused soup.

1. veg se VegPlate lo.
2. egg se EggPlate lo.
3. soup pe plate() mat call karo.
4. refused soup likho.

**Edges:** Unknown ko veg bana doge to bug chhup jayega.
:::

2. Sauce skip karne pe burger kya print karta hai?

:::answer
**Jawab:** sesame bean none. Default sauce none hai, null nahi.

1. Naya maker banao.
2. bun sesame aur patty bean set karo.
3. sauce mat set karo.
4. sesame bean none likho.

**Edges:** Ek hi maker pe do build same object dete hain.
:::

3. Factory aur constructor mein farq kab dikhta hai?

:::answer
**Jawab:** Jab do subclasses hon. Ek class aur do fields pe seedha new kaafi hai.

1. idli 40 ko constructor do.
2. veg aur egg ko factory do.
3. Screen pe class naam mat likho.
4. Ek hi class ke liye factory mat likho.

**Edges:** IdliItem aur DosaItem sirf string ka farq ho to galat split hai.
:::

4. null kind aur unknown string mein farq kya hai?

:::answer
**Jawab:** Dono crash nahi karte is factory mein. Unknown soup refused hai. Null input alag edge hai.

1. Constant ko equals ke left mein rakho.
2. soup ko unknown string kaho.
3. null plate pe plate() mat call karo.
4. refused line likho.

**Edges:** kind.equals crash karega jab kind null ho.
:::

5. Builder chain void method se kyun nahi banti?

:::answer
**Jawab:** Chain ko maker return chahiye. void pe agla call compile nahi hota.

1. bun maker return kare.
2. patty usi pe call karo.
3. sauce mint set karo.
4. sesame bean mint likho.

**Edges:** void chain compile error hai, runtime bug nahi.
:::

6. Singleton meal maker test ko kaise todta hai?

:::answer
**Jawab:** Last kind reh jata hai. Veg test ke baad egg test veg dekh sakta hai.

1. Last kind store mat karo.
2. Har call apna input dekhe.
3. veg, egg, refused soup stable rakho.
4. Config ke liye singleton alag se socho.

**Edges:** Reset bhoolne se test ka order result badal deta hai.
:::

## Assignment

MealMaker likho jo veg pe veg thali, egg pe egg thali, aur soup pe null de. Desk null pe refused soup print kare, plate() call na kare. Alag BurgerMaker likho jo sesame, bean, mint pe sesame bean mint de aur sauce ke bina sesame bean none de. Har burger ke liye naya maker banao. Keyboard se mat padho. Public class file jaisi ho. Yeh Swiggy ka menu nahi hai.

## Q&A

:::qa
Factory kab use karte ho?
---
Jab caller ko subclass ka naam nahi likhna chahiye. Woh veg ya egg bolta hai. MealMaker VegPlate ya EggPlate banata hai. soup unknown hai to refused soup print hota hai, null pe plate() nahi chalti.

Ek hi class ho to seedha new kaafi hai, jaise idli 40. Factory wahan extra class hai.
:::

:::qa
Builder constructor se better kab hai?
---
Jab parts optional hon aur string arguments ulat saken. bun sesame, patty bean, sauce mint named calls hain. Sauce na ho to sesame bean none aata hai, null nahi.

Ek hi maker pe do baar build same object deta hai. Naya order, naya maker. Do fields ke liye builder mat likho.
:::

:::qa
Unknown kind ko default veg kyun nahi banana?
---
Kyunki caller ko pata nahi chalega ki soup menu mein nahi hai. Dry run ki teesri line refused soup hai. Woh line bug dikhati hai.

Connection fail pe bhi veg thali de dena chhupana hai. Lesson factory pure hai: string in, plate ya null out. Network nahi.
:::

:::qa
O factory pe poora kyun nahi lagta?
---
Kyunki naya kind MealMaker.make ke andar ek branch maangta hai. Screens nahi badalti, yeh achha hai. make khud edit hota hai, isliye O poora nahi.

Das kinds pe map us edit ko ek entry tak le aati hai. Do kinds pe if padhna aasan hai. Hamesha if galat hai, yeh mat bolo.
:::

:::qa
Singleton ko meal maker kyun nahi banate?
---
Kyunki last kind do orders ke beech reh sakta hai. Veg ke baad egg bhi veg thali ban sakta hai. Test ka order result badal deta hai.

Is chapter ka maker last kind store nahi karta. Har call apna input dekhti hai. Singleton kabhi config ke liye socho, meal ke liye nahi.
:::

:::qa
Is chapter ke do patterns ke output kya hain?
---
Factory: veg thali, egg thali, refused soup. Builder: sesame bean mint aur sesame bean none. Dono mains asli classes chalate hain, sirf print nahi.

Soup pe plate() nahi hoti. Sauce skip pe null nahi hota. Yahi do edges interview mein bolo. Yeh Swiggy ka menu nahi hai.
:::

