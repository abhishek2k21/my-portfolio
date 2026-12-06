---
title: Design Patterns
slug: design-patterns
section: java-core
description: Strategy, Builder, and a tiny eager Singleton, plus when not to use a pattern.
tags: [patterns, strategy, builder]
---

## Introduction

Design pattern ek likha hua naam hai kisi shape ke liye jo programmers baar baar banate hain. Naam mil jaaye to do log ek hi tasveer dekhte hain. "Yeh Strategy hai" ka matlab hai: rule alag object mein hai, aur aap use badal sakte ho. Pattern library ka magic code nahi hai. Yeh ek chhota design hai jise aap ordinary classes se likh sakte ho.

Is chapter mein teen sawal hain. Pattern ka naam useful kab hai, aur use jabardasti kab mat lagana? Strategy ek interface se rule ko kaise badalta hai? Builder bahut fields wale object ko kaise banata hai, aur eager Singleton ki keemat kya hai? Factory aur Observer ko running file nahi banaya. Unke sketches text mein hain, taaki naam pehchaan aa jaaye.

Dono programs khatam hote hain. Pehla program ek hi price pe do rules lagata hai. Doosra program pizza ka size aur cheese builder se set karta hai. Singleton ka koi alag `.java` file nahi hai, kyunki uska shape chhota hai aur uski keemat prose mein saaf dikhti hai. Pehle socho rule badal raha hai ya data badal raha hai. Phir code dekho.

Backend mein pattern tab kaam aata hai jab team same word use karti hai. Pattern tab nuksan karta hai jab ek simple method ke upar chaar classes chadha di jaati hain. Is chapter ka rukawat wahi hai. Naam seekho. Shape dekho. Agar shape ek hi jagah use ho rahi hai aur kal bhi ek hi rahegi, to seedha code likho.

## 1. Why patterns

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: discount rule aur pizza order ke liye shared pattern naam use kare.
en: Swiggy uses a shared pattern name for a discount rule and for a pizza order. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: A shared name
subtitle: Jaise Swiggy rule ko Strategy kahe
nodes: Name | Shape | Team
captions: Strategy | interface | same picture
pill: ok | name only
step: 1. Naam bolo | Dono log ek hi shape dekhte hain | focus: 0
step: 2. Force mat karo | Ek hi rule pe extra classes shor hain | focus: 1
step: 3. Team | "A shared name" mein Team aakhri stop hai, Shape ke baad. Neeche likha "same picture" batata hai ki is stop pe kya dekhna hai: Team ka matlab yahan same picture hai. | focus: 2
:::

### 1.1 A shared name

:::steps
title: A shared name
subtitle: Jaise A shared name ko chhote example se trace karo
nodes: build | import | shared | name
captions: shuru | check | result | edge
pill: ok | trace
step: 1. build | Socho chai ki dukaan mein do cooks hain. | focus: 0
step: 2. import | Ek kehta hai "stamp wala discount". | focus: 1
step: 3. shared | Doosra kehta hai "wohi cheez jo price ke aakhir mein lagti hai". | focus: 2
step: 4. name | Dono ek hi code ki baat kar rahe hain, lekin baat lambi ho jaati hai. | focus: 3
:::

Socho chai ki dukaan mein do cooks hain. Ek kehta hai "stamp wala discount". Doosra kehta hai "wohi cheez jo price ke aakhir mein lagti hai". Dono ek hi code ki baat kar rahe hain, lekin baat lambi ho jaati hai. Strategy keh do, to dono ko pata hai: ek interface hai, kai classes us rule ko implement karti hain, aur caller ko concrete class ki detail nahi chahiye.

Naam dhoondhne ka kaam pattern ka pehla faayda hai. Doosra faayda yeh hai ki shape pehle se socha hua hai. Aap zero se nahi sochte ki rule ko kahan rakho. Aap pehle se jaante ho ki rule ek object hai jise aap badal sakte ho. Builder ke naam se aap jaante ho ki object ek hi baar, saari choices ke baad, `build` se niklega. Galat aadha object beech mein bahar nahi aayega.

Pattern koi class nahi hai jo JDK mein `import` ho jaaye. Gang of Four ki kitaab ne kuch naam famous kiye. Aapko kitaab yaad nahi karni. Aapko teen naam haath se likhne aane chahiye: Strategy, Builder, Singleton. Factory aur Observer paas hi rehte hain. Inka code chhota hai. Badi baat yeh hai ki aap pehchaan lo kab shape maujood hai.

Interview mein pattern ka naam tab bolo jab aap uska code chhota sa bana sako. Naam akela yaad rakhna kamzor lagta hai. "Strategy matlab interface, aur main method us interface ko call karti hai" ek poori line hai. "Strategy bahut important hai" khali line hai. Is chapter ke programs woh poori line dikhate hain.

### 1.2 Do not force them

Ek hi discount hai, aur agle saal bhi ek hi rahega. Uske liye `Discount` interface aur do classes banana shor hai. Ek method `applyFlat` kaafi hai. Pattern tab maanga jaata hai jab badlaav sach mein ek se zyada shapes mein aata hai, ya jab object itna bada hai ki constructor ki line padhi nahi jaati.

Do fields hain, `size` aur `cheese`. Constructor seedha aur saaf hai. Builder tab behtar hai jab fields kai hon, kai optional hon, aur call site pe `true, false, true` ka matlab khoya hua ho. Do arguments ke liye builder ek extra class hai. Extra class padhne ka kharcha karti hai. Woh kharcha tab chukaao jab call site pe naam wale steps se code saaf ho.

Singleton tab socho jab sach mein ek hi cheez honi chahiye, jaise ek process ka ek config object. "Mujhe parameter pass nahi karna" Singleton ka reason nahi hai. Woh global variable hai, sirf naam sundar hai. Test mein aap use badal nahi paate bina class ko todhe. Isliye pehle poochho: kya do instance sach mein galat hain? Agar nahi, to ordinary object banao aur use pass karo.

Factory aur Observer bhi isi test se guzarte hain. Ek hi class `new` ho rahi hai to factory method ek extra mod hai. Ek hi listener hai jo hamesha same kaam karta hai to list of listeners shor hai. Seedha call likho. Pattern ko isliye mat laao ki file "professional" dikhe. Professional file woh hai jo agla banda das minute mein padh le.

## 2. Strategy

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: discount ke liye Strategy rakhe, taaki rule badle aur bill wala call same rahe.
en: Netflix uses Strategy for discounts so the rule changes while the billing call stays the same. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Discount strategy
subtitle: Jaise Netflix discount rule swap kare
nodes: Price | Strategy | Bill
captions: amount | rule object | result
pill: ok | rule swapped
step: 1. Flat rule | Sample price se 15 hatt kar 85 banta hai | focus: 0
step: 2. No discount | Wahi sample price 100 rehti hai | focus: 1
step: 3. Bill | "Discount strategy" mein Bill aakhri stop hai, Strategy ke baad. Neeche likha "result" batata hai ki is stop pe kya dekhna hai: Bill ka matlab yahan result hai. | focus: 2
:::

### 2.1 Swap the rule

:::steps
title: Swap the rule
subtitle: Jaise Swap the rule ko chhote example se trace karo
nodes: 100 | 15 | discount | FlatDiscount
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 100 | Kabhi usme se hatana hai. | focus: 0
step: 2. 15 | Rule badalta hai, price wala method nahi badalta. | focus: 1
step: 3. discount | Yahi Strategy ka mauka hai. | focus: 2
step: 4. FlatDiscount | Aap discount variable mein kabhi FlatDiscount rakhte ho, kabhi NoDiscount. | focus: 3
:::

Price `100` hai. Kabhi usme se `15` hatana hai. Kabhi kuch nahi hatana. Rule badalta hai, price wala method nahi badalta. Yahi Strategy ka mauka hai. Aap `discount` variable mein kabhi `FlatDiscount` rakhte ho, kabhi `NoDiscount`. Call hamesha `discount.apply(100)` rehti hai. Jo object andar hai, wahi rule chalta hai.

`if` se bhi yeh ho sakta hai. `if (flat) return price - 15; else return price;`. Do rules ke liye `if` chhota aur saaf hai. Teesra rule aaya, chautha aaya, aur rules alag files mein rehte hain, tab `if` ki line lambi ho jaati hai aur har naya rule usi method ko chhedta hai. Strategy mein naya rule nayi class hai. Purani `apply` call same rehti hai.

Chai ki dukaan mein socho. Bill banane wala insaan stamp nahi ghista. Woh stamp ko kehta hai: is price pe apna rule lagaao. Aaj flat stamp laga hai. Kal koi stamp nahi. Bill wala haath same hai. Stamp badalta hai. Program mein `StrategyDemo` yahi dikhata hai. Pehle flat, output `85`. Phir no discount, output `100`.

Rule ko data mat bana lena jab tak woh sach mein data na ho. `15` ko field bana sakte ho, taaki flat amount badle. Is chhoti file mein `15` method ke andar likha hai, kyunki sawal amount ka nahi hai. Sawal yeh hai ki poora rule ek object ki tarah badal sakta hai. Amount badalna ek number badalna hai. Do alag algorithms badalna Strategy hai.

### 2.2 An interface is the strategy

Strategy ka dil interface hai. `Discount` kehta hai: `apply` ek `int` lega aur `int` dega. `NoDiscount` price ko wapas de deta hai. `FlatDiscount` price mein se `15` ghata deta hai. `main` ke paas interface ka reference hai. Concrete class sirf `new` wali line pe dikhti hai. Uske baad code interface se baat karta hai.

Yeh polymorphism hai, naya jaadu nahi. Parent type ka reference, child object, method call child pe jaati hai. Pattern ka naam is shape pe lagta hai jab aap jaan boojh kar rule ko badalne ki jagah banate ho. Har interface Strategy nahi kehlaata. `List` ek interface hai, lekin aap use "collection ka contract" kehte ho. Strategy tab kaho jab aapka maksad rule swap karna hai.

`FlatDiscount` negative price bana sakta hai agar price `10` ho. Is file mein price `100` hai, isliye result `85` hai. Asli dukaan `Math.max(0, price - 15)` sochegi. Woh guard is demo mein nahi hai, taaki aap subtraction saaf dekho. Pattern aapko business rule maaf nahi karta. Pattern sirf jagah deta hai jahan rule likha jaaye.

```java StrategyDemo.java run
interface Discount {
    int apply(int price);
}

class NoDiscount implements Discount {
    public int apply(int price) {
        return price;
    }
}

class FlatDiscount implements Discount {
    public int apply(int price) {
        return price - 15;
    }
}

public class StrategyDemo {
    public static void main(String[] args) {
        // Same call, two rules. The variable holds the rule.
        Discount discount = new FlatDiscount();
        System.out.println(discount.apply(100));
        discount = new NoDiscount();
        System.out.println(discount.apply(100));
    }
}
```

**Expected output**

```output
85
100
```

Pehli line `100 - 15` hai. Doosri line wahi `100` hai, kyunki doosra rule kuch nahi hatata. Variable ka type dono baar `Discount` hai. Object badla. Call ki line nahi badli. Yahi swap hai. Agar teesra rule chahiye, to nayi class `implements Discount` likho aur use variable mein rakho. `main` ki `println` line ko chhedna zaroori nahi.

Interface file ke bahar public class nahi hai. `Discount`, `NoDiscount`, aur `FlatDiscount` isi file mein hain, package-private. Public class `StrategyDemo` hai, isliye file ka naam wahi hai. Chhoti misaal mein ek file kaafi hai. Badi service mein har rule ki apni file ho sakti hai. Shape wahi rehti hai: interface, implementations, ek call site.

## 3. Builder and Singleton

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: pizza order ke liye Builder use kare, size aur cheese naam wale steps se.
en: IRCTC uses a Builder for a pizza order, with named steps for size and cheese. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Pizza builder
subtitle: Jaise IRCTC pizza order builder se banaye
nodes: Size | Cheese | Build
captions: named step | named step | Pizza
pill: ok | one object
step: 1. Steps bolo | size aur cheese naam ke saath set hote hain | focus: 0
step: 3. Build | Asli Pizza tab milta hai jab build chale | focus: 2
step: 2. Cheese | "Pizza builder" mein Cheese Size aur Build ke beech hai. Neeche likha "named step" batata hai ki is stop pe kya dekhna hai: Cheese ka matlab yahan named step hai. | focus: 1
:::

### 3.1 Builder for many fields

:::steps
title: Builder for many fields
subtitle: Jaise Builder for many fields ko chhote example se trace karo
nodes: new Pizza("large", true) | true | size("large") | cheese(true)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. new Pizza("large", true) | Constructor chhota hai aur is file mein samajh aa jaata hai. | focus: 0
step: 2. true | Jaise hi fields badhti hain, call site pe boolean ki line andhi ho jaati hai. | focus: 1
step: 3. size("large") | Kaun sa cheese hai, kaun sa sauce, kaun sa extra onion? | focus: 2
step: 4. cheese(true) | Builder har step ka naam rakhta hai. | focus: 3
:::

Constructor `new Pizza("large", true)` chhota hai aur is file mein samajh aa jaata hai. Jaise hi fields badhti hain, call site pe boolean ki line andhi ho jaati hai. Kaun sa `true` cheese hai, kaun sa sauce, kaun sa extra onion? Builder har step ka naam rakhta hai. `size("large")` padhte hi size samajh aata hai. `cheese(true)` padhte hi cheese samajh aata hai.

Builder andar values ikattha karta hai aur `build` pe asli `Pizza` deta hai. Beech mein aadha pizza bahar nahi aata. Default bhi yahin rehta hai. Is class mein size ka default `"small"` hai aur cheese ka default `false` hai. Aap sirf woh step bulate ho jo badalna hai. Jo step nahi bulaya, default reh jaata hai. `PizzaDemo` dono steps bulata hai, isliye size `large` hai aur cheese `true` hai.

`return this` chain banata hai. Ek hi line mein `size`, phir `cheese`, phir `build`. Har method builder ko hi return karta hai, aakhri method pizza return karta hai. Isse call padhne mein ek sentence jaisa lagta hai. Lambi chain ko tod sakte ho, alag lines pe. Result wahi rahega.

Pizza ki fields `final` hain. Builder ke baad pizza ke andar size aur cheese badalte nahi. Naya combination chahiye to naya builder chalao. Yeh record se milta-julta vichaar hai, lekin builder tab zyada madad karta hai jab optional steps kai hon aur aap unhe naam se set karna chahte ho. Do fields ki is misaal mein constructor bhi theek tha. Builder yahan shape dikhane ke liye hai.

```java PizzaDemo.java run
class Pizza {
    final String size;
    final boolean cheese;

    Pizza(String size, boolean cheese) {
        this.size = size;
        this.cheese = cheese;
    }

    static class Builder {
        private String size = "small";
        private boolean cheese;

        Builder size(String size) {
            this.size = size;
            return this;
        }

        Builder cheese(boolean cheese) {
            this.cheese = cheese;
            return this;
        }

        Pizza build() {
            return new Pizza(size, cheese);
        }
    }
}

public class PizzaDemo {
    public static void main(String[] args) {
        // Builder sets size and cheese, then build returns the Pizza.
        Pizza pizza = new Pizza.Builder().size("large").cheese(true).build();
        System.out.println(pizza.size);
        System.out.println(pizza.cheese);
    }
}
```

**Expected output**

```output
large
true
```

`size` string print hoti hai. `cheese` boolean hai, isliye `true` print hota hai. Builder ne default `"small"` ko `"large"` se badal diya. `build` ne `Pizza` ka constructor bulaya. `main` fields padhta hai. Koi setter `main` mein nahi hai.

Agar aap sirf `new Pizza.Builder().build()` chalaoge, to size `small` rahega aur cheese `false` rahega, kyunki wahi defaults hain. Defaults dekh kar samajh lo: jo step aap chhodte ho, woh builder ke field initializer pe rehta hai. Isliye default ko soch kar rakho. Galat default chup chap order bana deta hai.

### 3.2 Eager singleton and its cost

:::steps
title: Eager singleton and its cost
subtitle: Jaise Eager singleton and its cost ko chhote example se trace karo
nodes: getInstance | static final | new | INSTANCE
captions: shuru | check | result | edge
pill: ok | trace
step: 1. getInstance | Eager Singleton ka matlab hai: object class ke load hote hi ban jaata hai, pehli call ka wait nahi karta. | focus: 0
step: 2. static final | field us ek object ko pakadti hai. | focus: 1
step: 3. new | Constructor private hota hai, taaki bahar se doosra na ho. | focus: 2
step: 4. INSTANCE | wahi ek object lauta deta hai. | focus: 3
:::

Eager Singleton ka matlab hai: object class ke load hote hi ban jaata hai, pehli `getInstance` call ka wait nahi karta. `static final` field us ek object ko pakadti hai. Constructor private hota hai, taaki bahar se doosra `new` na ho. `getInstance` wahi ek object lauta deta hai.

```text
final class Config {
    private static final Config INSTANCE = new Config();

    private Config() {}

    static Config getInstance() {
        return INSTANCE;
    }
}
```

Yeh sketch hai, running file nahi. `INSTANCE` tab banta hai jab class pehli baar use hoti hai. Aapne `getInstance` na bhi bulaya ho, class load hote hi constructor chal chuka hota hai. Agar constructor mehnga hai, file padhta hai, ya network ko haath lagata hai, to aap woh kharcha us waqt chukaate ho jab shayad config chahiye hi na ho. Yahi eager ki keemat hai: jaldi, aur hamesha.

Doosri keemat test mein dikhti hai. Har caller seedha `Config.getInstance()` likhta hai. Aap test mein doosri config dena chahte ho, lekin call sites parameter nahi leti. Global chhupa hua hai. Chhoti, sasti, bina side effect ki cheez ke liye eager Singleton theek ho sakta hai. Connection, clock, ya koi aisi cheez jo test badalna chahe, uske liye ordinary object banao aur constructor se do.

Lazy Singleton baad mein padhna, jab pehli call pe banana ho. Double-checked locking likhte waqt galati aasaan hai. Is chapter mein woh code nahi hai. Eager shape upar wali sketch mein saaf hai. Usse pehchaan lo, aur uski keemat yaad rakho: object jaldi banta hai, aur woh global ban jaata hai.

Factory ka sketch alag sawal hai. Caller `new` nahi karta. Ek method decide karti hai kaun sa object dena hai. Notifier ki misaal:

```text
Notifier make(String kind) {
    if (kind.equals("console")) {
        return new ConsoleNotifier();
    }
    return new SilentNotifier();
}
```

Yeh Factory method hai. `if` andar chhupa hai, call site pe `make("console")` hai. Ek hi concrete class ho to yeh method extra hai. Do ya teen classes hon, aur unhe chunna ek jagah rehna chahiye, to factory call sites ko `new` se bachati hai. Strategy se farak yeh hai: Strategy rule chalati hai, Factory object chunti hai. Kabhi dono saath rehte hain. Naam alag rakho.

Observer ka sketch notification ka hai. Order save hota hai. Mailer ko pata chalega. Audit log ko pata chalega. Order class ko mail ke detail nahi chahiye. Uske paas listeners ki list hai. Save ke waqt woh har listener ko bata deti hai.

```text
order.addListener(mailer);
order.addListener(audit);
order.save();
```

`save` ke andar list pe loop hota hai aur har listener `onSaved` jaisa method sunta hai. Naya listener jodna order ki `save` ko nahi badalta. Ek hi listener ho jo hamesha mail bhejta hai, to seedha `mailer.send()` likhna saaf hai. List tab sahi hai jab sunne wale badalte rehte hain aur subject ko unki detail nahi chahiye.

> Yaad rakho: Strategy rule badalta hai, Builder naam wale steps se object banata hai, eager Singleton ek object jaldi bana kar global rakh deta hai. Factory chunti hai, Observer batata hai. Ek hi shape ho to seedha code likho. Pattern naam hai, jabardasti nahi.

## Summary

- **1. Why patterns.** Doosra kehta hai "wohi cheez jo price ke aakhir mein lagti hai".
- **2. Strategy.** Rule badalta hai, price wala method nahi badalta.
- **3. Builder and Singleton.** Constructor `new Pizza("large", true)` chhota hai aur is file mein samajh aa jaata hai.
- Strategy rule badalta hai, Builder naam wale steps se object banata hai, eager Singleton ek object jaldi bana kar global rakh deta hai. Factory chunti hai, Observer batata hai. Ek hi shape ho to seedha code likho. Pattern naam hai, jabardasti nahi.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Pattern ka naam team ko kaise madad karta hai, agar JDK mein koi `Pattern` class import nahi hoti?

:::answer
**Jawab:** Pattern ka naam team ko ek design ke liye ek word deta hai, jaise `Discount` us rule ke liye jo price pe lagta hai. JDK mein is kaam ki koi `Pattern` class import karne ko nahi hai. Naam shared vocabulary hai, `java.util` ka type nahi.

Pattern woh shape hai jo log pehle use kar chuke aur uska chhota naam rakh chuke. Import na ho to bhi us word ki keemat rehti hai. Jo subtraction kabhi nahi badlegi, uske upar chaar classes chadhana word ko bekaar kharch karna hai.

File `Discount` interface rakhti hai, pattern library import nahi karti. Pehli line word `Discount` hai. Lambda `apply` ko `price - 15` banata hai. `apply(100)` `85` likhta hai. Do log "discount strategy" keh kar usi slot ki taraf ishara kar sakte hain. Unhe `Pattern` naam ki class nahi chahiye.

```java PatternNameAnswer.java run
public class PatternNameAnswer {
    interface Discount {
        int apply(int price);
    }

    public static void main(String[] args) {
        // The shared word is Discount. There is no java.util class named Pattern to import.
        System.out.println("Discount");
        Discount rule = price -> price - 15;
        System.out.println(rule.apply(100));
    }
}
```

```output
Discount
85
```

**Edges:** Ek shared word ek idea ke liye kaafi hai. Khaali vocabulary ka matlab har review idea ko shuru se bayaan kare. `null` rule apply nahi ho sakta. Had ek aisi subtraction ke gird classes ka dher hai jo kabhi swap nahi hogi. Tab naam bachat se zyada kharcha hai.
:::

2. Ek hi discount hamesha rehna ho to Strategy kyun zyada ho sakti hai?

:::answer
**Jawab:** Jab ek hi discount hamesha rehna ho, Strategy zyada ho sakti hai, kyunki Strategy woh slot hai jisme doosra rule object rakh sakte ho. Jo rule kabhi nahi badalta, woh method hai.

Strategy ka caller `Discount` pakde rehta hai aur call ko dobara likhe bina object badal sakta hai. Ek permanent rule mein badalne ko kuch nahi, interface aur extra classes bojh hain.

`alwaysFifteenOff(100)` 15 ghata kar `85` likhta hai. `alwaysFifteenOff(15)` `0` likhta hai. Interface nahi, doosri class nahi, swap karne ko variable nahi. Method hi poora design hai.

```java OneRuleAnswer.java run
public class OneRuleAnswer {
    static int alwaysFifteenOff(int price) {
        return price - 15;
    }

    public static void main(String[] args) {
        // One rule that never changes is just a method
        System.out.println(alwaysFifteenOff(100));
        System.out.println(alwaysFifteenOff(15));
    }
}
```

```output
85
0
```

**Edges:** Price 0 is hisaab se `-15` likhega, asli price list floor tay karegi. Ek rule method rehta hai. Argument `int` hai, `null` nahi ho sakta. Had doosra rule hai jo caller ko chunna pade. Tab interface apni jagah kamana shuru karta hai.
:::

3. `StrategyDemo` dono baar `apply(100)` karta hai, phir output `85` aur `100` alag kyun hain?

:::answer
**Jawab:** Dono baar `apply(100)` hai, output alag isliye hain kyunki `discount` ke andar ka object badalta hai. `FlatOff` `100 - 15` deta hai, jo 85 hai. `FullPrice` price ko waise hi deta hai, jo 100 hai. Call ka text wahi rehta hai.

Variable ka type dono baar interface `Discount` hai. Strategy object hai, number 100 nahi.

`discount` `new FlatOff()` se shuru hota hai. `apply(100)` `85` likhta hai. Phir variable `new FullPrice()` pe set hota hai. Doosra `apply(100)` `100` likhta hai. `main` ne print line nahi badli. Usne yeh badla ki variable kis object pe hai.

```java TwoRulesAnswer.java run
public class TwoRulesAnswer {
    interface Discount {
        int apply(int price);
    }

    static class FlatOff implements Discount {
        public int apply(int price) {
            return price - 15;
        }
    }

    static class FullPrice implements Discount {
        public int apply(int price) {
            return price;
        }
    }

    public static void main(String[] args) {
        Discount discount = new FlatOff();
        System.out.println(discount.apply(100));
        discount = new FullPrice();
        // Same call, second object, so 100 stays 100
        System.out.println(discount.apply(100));
    }
}
```

```output
85
100
```

**Edges:** Ek rule object in lines mein se ek banata hai. `FlatOff` pe price 0 `-15` likhega. `null` `discount` pe `apply` throw karega. Had yeh ummeed hai ki input 100 result tay kare. Result object ke peeche chalta hai. Teesra rule `Discount` implement karti teesri class hai, call site reh sakti hai.
:::

4. Builder `return this` se call site pe kaun si madad milti hai?

:::answer
**Jawab:** `return this` call site ko wahi builder wapas deta hai, isliye agla method us result pe chalta hai. Line named steps ki tarah padhi jaati hai. Return na ho to har step alag statement hoga, ya caller unlabeled booleans wale constructor pe wapas aa jaayega.

`this` woh object hai jispe method call hua. Use return karna hi `new Pizza().size("large").cheese(true)` ko ek expression banata hai.

`new Pizza()` size `"small"` aur cheese false se shuru hota hai. `size("large")` `"large"` rakhta hai aur wahi object return karta hai. `cheese(true)` true rakhta hai aur use phir return karta hai. Lines `large` aur `true`. `size` `void` return kare to chain compile nahi hogi.

```java BuilderChainAnswer.java run
public class BuilderChainAnswer {
    static final class Pizza {
        String size = "small";
        boolean cheese;

        Pizza size(String value) {
            this.size = value;
            return this;
        }

        Pizza cheese(boolean value) {
            this.cheese = value;
            return this;
        }
    }

    public static void main(String[] args) {
        // return this hands the same object back, so the next call can chain
        Pizza pizza = new Pizza().size("large").cheese(true);
        System.out.println(pizza.size);
        System.out.println(pizza.cheese);
    }
}
```

```output
large
true
```

**Edges:** Koi setter na bulao to `small` aur `false` rehte hain. Ek call, sirf `size("large")`, sirf size badalti hai. `null` size pass karoge to store ho jaayega; yeh call `"large"` deti hai. Had `void` setter hai: chain chali jaati hai, aur nange booleans wala lamba constructor wahi uljhan hai jise naam hatane aaye the.
:::

5. `Pizza.Builder` ke defaults kya hain, aur `PizzaDemo` unhe kaise badalta hai?

:::answer
**Jawab:** `Pizza.Builder` ke defaults size `"small"` aur cheese `false` hain, kyunki wahi field initializers hain. Demo unhe `build` se pehle `size("large")` aur `cheese(true)` se badalta hai.

Default woh value hai jo chhoda hua step peeche chhod jaata hai. `build` builder ki fields nayi `Pizza` mein copy karta hai. Teesra set khud se nahi banata.

`new Pizza.Builder().build()` koi setter nahi bulata. Pehli line `small`. Doosri `false`. Agle builder dono setters bulata hai, phir `build`. Teesri line `large`. Chauthi `true`. Jo pizza steps chhod kar bani, woh null nahi bani. Initializer values uske paas rahi.

```java PizzaDefaultsAnswer.java run
public class PizzaDefaultsAnswer {
    static final class Pizza {
        final String size;
        final boolean cheese;

        private Pizza(String size, boolean cheese) {
            this.size = size;
            this.cheese = cheese;
        }

        static final class Builder {
            String size = "small";
            boolean cheese = false;

            Builder size(String value) {
                this.size = value;
                return this;
            }

            Builder cheese(boolean value) {
                this.cheese = value;
                return this;
            }

            Pizza build() {
                return new Pizza(size, cheese);
            }
        }
    }

    public static void main(String[] args) {
        Pizza plain = new Pizza.Builder().build();
        Pizza changed = new Pizza.Builder().size("large").cheese(true).build();
        // Skipped steps keep the builder field initializers
        System.out.println(plain.size);
        System.out.println(plain.cheese);
        System.out.println(changed.size);
        System.out.println(changed.cheese);
    }
}
```

```output
small
false
large
true
```

**Edges:** Khaali chain dono defaults rakhti hai. Ek step, sirf size, cheese ko `false` chhod dega. `null` size default nahi hai; `"small"` hai. Had laparwah initializer hai: har bhoola step chupchap wahi value bhej deta hai, isliye default asli product choice hona chahiye.
:::

6. Eager Singleton constructor kab chalta hai, aur test mein yeh global kyun atakta hai?

:::answer
**Jawab:** Eager Singleton ka constructor tab chalta hai jab class initialize hoti hai, `getInstance` se pehle, jaise hi class ka koi use use load kare. Test mein yeh global isliye atakta hai kyunki callers pehle se `Config.getInstance()` likh chuke hote hain. Test ke paas parameter nahi jahan woh doosra object de.

Eager ka matlab ek instance class load pe banta hai, pehli request ka wait nahi karta. Constructor private hai taaki doosri class `new` na kare. Static field usi ek instance ko pakde rehti hai.

`Config.created` padhna class initialize karta hai. `INSTANCE = new Config()` chalta hai, constructor 1 jodta hai, `id` 1 hota hai. Pehli line `1` hai, `getInstance` se pehle. Do `getInstance` calls wahi object deti hain, doosri line `true`. Teesri line `1` hai, construction pe rakha hua id. Test jo stand-in chahe, use rakhne ki jagah nahi.

```java EagerLoadAnswer.java run
public class EagerLoadAnswer {
    static class Config {
        static int created;
        static final Config INSTANCE = new Config();
        final int id;

        private Config() {
            created = created + 1;
            id = created;
        }

        static Config getInstance() {
            return INSTANCE;
        }
    }

    public static void main(String[] args) {
        // Class initialization builds INSTANCE before getInstance is called
        System.out.println(Config.created);
        Config first = Config.getInstance();
        Config second = Config.getInstance();
        System.out.println(first == second);
        System.out.println(first.id);
    }
}
```

```output
1
true
1
```

**Edges:** Ek instance hi maqsad hai, isliye `==` true rehta hai. `getInstance` kabhi na bulao, phir bhi constructor chalega agar class ka koi aur static member use ho. `getInstance` `null` nahi deta. Had woh constructor hai jo file padhe ya network khole: kharcha class load pe chukta hai, us test mein bhi jo shaanti chahta tha.
:::

7. Factory aur Observer mein se kaun object chunta hai, kaun event batata hai?

:::answer
**Jawab:** Factory aur Observer mein se Factory object chunta hai, Observer event batata hai. `make` tay karta hai kaun sa notifier naam dena hai. `save` listener list pe ek fact jodta hai. List class nahi chunti, factory kisi ko batata nahi.

Factory method choice ko ek jagah chhupata hai. Observer woh hai jisne event sunne ke liye naam likhaya, isliye subject ke andar listener ki detail nahi hoti.

`make("console")` milta hai aur `console-notifier` likhta hai. `make("other")` nahi milta aur `mail-notifier` likhta hai. Yahi choice hai. `hub.heard` khaali shuru hota hai, agli line `0`. `save` `"saved"` jodta hai. Size ki line `1` hai, aakhri line `saved`.

```java FactoryObserverAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class FactoryObserverAnswer {
    static String make(String kind) {
        if ("console".equals(kind)) {
            return "console-notifier";
        }
        return "mail-notifier";
    }

    static final class Hub {
        final List<String> heard = new ArrayList<>();

        void save() {
            heard.add("saved");
        }
    }

    public static void main(String[] args) {
        // make chooses an object. save reports an event to the listener list.
        System.out.println(make("console"));
        System.out.println(make("other"));
        Hub hub = new Hub();
        System.out.println(hub.heard.size());
        hub.save();
        System.out.println(hub.heard.size());
        System.out.println(hub.heard.get(0));
    }
}
```

```output
console-notifier
mail-notifier
0
1
saved
```

**Edges:** Anjaan kind is chhote factory mein mail naam hi deta hai. Khaali listener list `save` se pehle `0` likhti hai. Ek event ek string jodta hai. `null` kind `"console"` check pe fail hota hai, kyunki constant `equals` ke left pe hai, aur mail path leta hai. Factory ki had ek aisi concrete class hai jo kabhi na badle: method extra hai. Observer ki had ek aisa listener hai jo kabhi na badle: seedha call list se saaf hai.
:::

## Assignment

`TeaBill.java` likho. Ek interface `Fare` ho jisme `int apply(int price)` ho. Do classes hon: `FullFare` price wapas de, `StudentFare` price mein se `10` ghataye. `main` mein price `50` pe pehle student rule lagaao, phir full rule. Dono results print karo.

Example shape:

```text
40
50
```

Rules:

- Call site pe `apply` same rahe. Rule badalne ke liye variable mein doosra object rakho.
- Builder is assignment mein zaroori nahi. Strategy haath se likho.
- Singleton mat likhna. Global yahan kaam ka nahi.
- Negative fare ka guard optional hai. Price `50` hai, isliye student result `40` rahega.
- Public class ka naam `TeaBill` rakho, file ka naam wahi rakho.
- Program do line de aur khatam ho.

Bonus: ek comment mein likho ki agar student fare kabhi na badlega, to interface hata kar ek method kaafi tha. Aap phir bhi interface likh rahe ho taaki swap haath mein aaye. Comment mein yeh faisla dikhe.

## Q&A

:::qa
Design pattern class hoti hai ya naam?
---
Pattern ek naam hai ek shape ke liye. JDK mein `import java.util.Strategy` jaisa kuch nahi hai. Aap ordinary interface aur classes se shape likhte ho. Naam isliye hai taaki do programmers ek hi tasveer ko ek word se pukar saken.

Interview mein naam ke saath shape bolo. "Strategy ek interface hai, rule ki class use implement karti hai, caller `apply` bulata hai." Itna kaafi hai. Naam ki list ratne se code nahi banta. Is chapter ke do programs wahi shape chhote form mein dikhate hain.
:::

:::qa
Strategy aur ek if mein rule rakhne ka faisla kaise karein?
---
Do rules hain aur woh usi method mein saaf dikhte hain, to `if` theek hai. Rules badhte jaayein, alag log unhe likhein, aur call site ko har naye rule pe mat chhedna ho, to Strategy sahi hai. Nayi class interface implement karti hai. Purani `apply` call reh jaati hai.

`StrategyDemo` yahi dikhata hai. `FlatDiscount` `100` ko `85` banata hai. `NoDiscount` `100` rehne deta hai. Variable ka type `Discount` hai. `if` is file mein nahi hai, kyunki rule object ke andar hai. Ek hi rule hamesha ke liye ho to yeh do classes zyada hain. Seedha method likho.
:::

:::qa
Builder constructor se behtar kab hai?
---
Jab fields kai hon aur call site pe `true, false, true` ka matlab kho jaata ho. Builder har step ka naam rakhta hai: `size`, `cheese`, phir `build`. Defaults builder ke fields mein rehte hain. Jo step aap chhodte ho, woh default rehta hai. Asli object `build` ke baad milta hai.

Do fields ki `Pizza` constructor se bhi saaf thi. File builder isliye dikhati hai taaki chain aur `return this` haath mein aaye. Har chhoti class pe builder mat chadhao. Naam wale steps ka faayda tab hai jab arguments ki lambi list andhi ho chuki ho.
:::

:::qa
Eager Singleton ki keemat kya hai?
---
`static final` field class ke load hote hi object bana deti hai. Pehli call ka wait nahi hota. Constructor mehnga hua to kharcha usi waqt lagta hai, chahe abhi object kaam ka na ho. Private constructor doosra `new` rokta hai. `getInstance` wahi ek reference deta hai.

Doosri keemat yeh hai ki call sites parameter nahi leti. Test mein doosri config dena mushkil ho jaata hai. Yeh global hai. Sasti cheez jiski ek hi copy sach mein chahiye, uske liye theek hai. Jo cheez test badalna chahe, use constructor se pass karo. Lazy aur double-checked locking is chapter mein nahi hai.
:::

:::qa
Factory method Strategy se alag kaise hai?
---
Factory object chunti hai. `make("console")` andar decide karta hai `ConsoleNotifier` dena hai ya `SilentNotifier`. Caller `new` nahi likhta. Chunav ek method mein rehta hai. Ek hi class ho to yeh method extra mod hai.

Strategy chunav ke baad rule chalati hai. `apply` ko farak nahi padta andar `FlatDiscount` hai ya `NoDiscount`. Dono patterns saath reh sakte hain: factory strategy object banaye, caller use chalaye. Naam alag rakho, taaki "banaya" aur "chalaya" ek na ho jaayein.
:::

:::qa
Observer kab seedhe method call se behtar hai?
---
Jab ek kaam khatam hone pe kai sunne wale hain, aur unki list badalti rehti hai. Order `save` karta hai aur har listener ko bata deta hai. Mailer aur audit apna kaam jaante hain. Order ko unke andar ka detail nahi chahiye. Naya listener jodne se `save` ki line nahi badalti.

Ek hi mailer hai jo hamesha bhejta hai, to `mailer.send()` seedha aur saaf hai. List of listeners us ek call ko lamba bana deti hai. Observer tab lao jab sunne wale sach mein alag alag hon aur subject ko unse azadi chahiye ho.
:::
