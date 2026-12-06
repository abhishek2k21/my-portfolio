---
title: "Class, object, aur teen ideas"
slug: oop-recap
section: lld
description: "Class blueprint hai, object asli cheez hai, aur private field, inheritance, aur polymorphism ko chhote numbers se samjho."
tags: [oop, encapsulation, polymorphism]
---

## Introduction

OOP ka matlab hai data aur uske kaam ko ek class mein saath rakhna. Class blueprint hai, matlab plan. Object us plan se bani ek asli cheez hai. Is chapter mein ek wallet 100 se shuru hota hai, spend 40 ke baad 60 bachta hai, aur doosra spend 80 block ho jata hai. Do rides, bike aur cab, 4 kilometre ka kiraya alag nikalte hain: 30 aur 88. Yeh Amazon ka private cart nahi hai, kyunki yeh numbers lesson ke hain. Aapko class, object, private field, inheritance, aur polymorphism alag alag bolna chahiye. Hum yahan drawing nahi banayenge. Hum numbers trace karenge.

Order yaad rakho. Pehle class aur object ko do carts se alag karo, cart-12 mein 2 items aur cart-13 mein 5. Phir private balance ka rule dekho, kyunki bahar se field badalna allowed nahi hai. Phir inheritance: child parent ka method le sakta hai, lekin galat naam override nahi hota. Aakhir mein polymorphism: ek reference, do asli classes. Edge har stop pe hai. Static field do carts ko ek count bana deti hai. Public field balance ko negative kar sakti hai. Galat method signature parent wala start chhod deti hai. Agar aap sirf happy path bolo ge to jawab adhoora rahega.

## 1. Class aur object

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Class aur object
subtitle: Jaise Amazon do carts alag item count ke saath dikhaye
nodes: Class | Object | Field
captions: plan | cart-12 | count 2
pill: ok | focus
step: 1. Class | Class Cart sirf plan hai. Abhi koi cart nahi bani. | focus: 0
step: 2. Object | cart-12 ek object hai. Usme 2 items hain. | focus: 1
step: 3. Field | itemCount usi object ki field hai, class ki shared copy nahi. | focus: 2
:::

Class padhne ki cheez hai aur object chalane ki cheez hai. Is lesson mein class ka naam Cart hai aur field itemCount hai. cart-12 banta hai to uske andar 2 items hain. cart-13 banta hai to uske andar 5 items hain. Dono new alag objects hain, chahe class ek ho. Yeh Amazon catalogue ka live size nahi hai. Matlab itna hai ki aap number 2 ko cart-12 se baandh kar bolo. Agar aap class ko hi object samajh baithe to aapke paas ek hi count reh jayega, aur doosri cart gayab ho jayegi.

### 1.1 Blueprint aur do carts

:::steps
title: Blueprint aur do carts
subtitle: Jaise Amazon aur Blueprint aur do carts
nodes: Class | Object | Field
captions: plan | cart-12 | count 2
pill: ok | focus
step: 1. Class | Class Cart sirf plan hai. Abhi koi cart nahi bani. | focus: 0
step: 2. Object | cart-12 ek object hai. Usme 2 items hain. | focus: 1
step: 3. Field | itemCount usi object ki field hai, class ki shared copy nahi. | focus: 2
:::

Dry run seedha hai. Class Cart likho, field itemCount rakho, phir do baar new karo. Pehli cart ka naam cart-12 hai aur itemCount 2 hai. Doosri cart ka naam cart-13 hai aur itemCount 5 hai. cart-12 ko padho to 2 aata hai. cart-13 ko padho to 5 aata hai. Yeh isliye hota hai kyunki har object apni field rakhta hai. Edge yahi hai ki agar itemCount static ho to dono carts ek hi number dikhayenge. Us case mein cart-13 bhi 2 ban jayegi, aur alag order ka matlab khatam.

Interview mein pehle object ka result bolo, phir galti. Happy line yeh hai: cart-12 is 2 and cart-13 is 5. Edge line yeh hai: a static field would make both carts share one count. Class khud memory mein ek cart nahi hai. Class sirf batati hai ki itemCount naam ki field honi chahiye aur addItem naam ka method hona chahiye. Jab tak new nahi hota, koi customer us cart ko bhar nahi sakta. Isliye diagram se pehle yeh do numbers bolna chahiye, kyunki numbers ke bina blueprint ek slogan ban jata hai.

### 1.2 Alag state

:::steps
title: Alag state
subtitle: Jaise Amazon aur Alag state
nodes: First | Second | Share
captions: cart-12 | cart-13 | not static
pill: ok | focus
step: 1. First | cart-12 pe addItem ek baar chalao. Count 2 se 3 ho. | focus: 0
step: 2. Second | cart-13 ko mat chhedo. Woh 5 pe rehti hai. | focus: 1
step: 3. Share | Agar count static ho to cart-13 bhi badal jayegi. | focus: 2
:::

Ab behaviour jodo. cart-12 mein addItem ek baar chalta hai, isliye itemCount 2 se 3 ho jata hai. cart-13 pe koi call nahi hoti, isliye woh 5 pe rehti hai. Yeh dry run state aur behaviour ko ek saath dikhata hai. Method usi object ki field padhta hai jiske upar call hui. Edge tab aata hai jab developer field ko static bana deta hai taaki har cart ka count ek jagah dikhe. Static se cart-13 bhi 3 ya 6 ban sakti hai, jo galat hai, kyunki us order mein koi naya item nahi aaya.

Local variable ko state mat samajhna. addItem ke andar ek temporary number ho sakta hai jo method khatam hote hi jaata hai. itemCount rehta hai, kyunki woh object ka hissa hai. Dry run phir se: start 2, add one, stay 3 on cart-12, and cart-13 stays 5. Edge doosra yeh hai ki koi method doosre object ki field tab badle jab uske paas reference ho. Bina reference ke aap cart-13 ko cart-12 ke method se nahi chhed sakte. Isliye association baad ke chapter ka topic hai. Yahan sirf yeh yaad rakho ki state object ke andar rehti hai.

## 2. Encapsulation

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Encapsulation
subtitle: Jaise Amazon private balance jo negative nahi hota dikhaye
nodes: Start | Spend | Block
captions: 100 | paid 60 | blocked 60
pill: ok | focus
step: 1. Start | Wallet 100 ke saath banta hai. | focus: 0
step: 2. Spend | 40 katne par paid 60 print hota hai. | focus: 1
step: 3. Block | 80 allowed nahi, blocked 60 print hota hai. | focus: 2
:::

Encapsulation ka matlab hai field ko private rakhna aur use method se badalna. Wallet 100 se shuru hota hai. spend(40) paid 60 return karta hai. spend(80) blocked 60 return karta hai, kyunki 80, 60 se bada hai. Balance negative nahi hota. Yeh Amazon ke kisi wallet ka live rule nahi hai. Yeh lesson ka assumption hai. Agar field public hoti to koi bhi line balance = -20 likh sakti. Private field woh line compile hone se rokta hai, isliye rule method ke andar rehta hai.

### 2.1 Private balance

:::steps
title: Private balance
subtitle: Jaise Amazon aur Private balance
nodes: Start | Spend | Block
captions: 100 | paid 60 | blocked 60
pill: ok | focus
step: 1. Start | Wallet 100 ke saath banta hai. | focus: 0
step: 2. Spend | 40 katne par paid 60 print hota hai. | focus: 1
step: 3. Block | 80 allowed nahi, blocked 60 print hota hai. | focus: 2
:::

Program AccountBox wahi dry run chalata hai. WalletBox ke andar paise private hain aur shuru mein 100 hain. Pehli call spend(40) hai. 40, 100 se chhota hai, isliye paise 60 ho jate hain aur line paid 60 print hoti hai. Doosri call spend(80) hai. 80, 60 se bada hai, isliye paise nahi kat-te aur line blocked 60 print hoti hai. Edge yahi hai: doosri call fail ho kar bhi purana balance dikhati hai. Agar method fail pe balance 0 kar de to customer ka paisa gayab ho jayega, jo is rule mein nahi hai.

Output ko number aur shabd dono se padho. paid 60 ka matlab hai transaction hua aur 60 bacha. blocked 60 ka matlab hai transaction nahi hua aur 60 ab bhi pada hai. Dry run ke dono lines ek saath yaad rakho. Edge ka doosra roop zero spend hai. spend(0) is code mein paid 60 hi rahega, kyunki 0, 60 se bada nahi hai, lekin paisa bhi nahi katega. Interview mein bolo ki zero ko alag se reject karna version two ka rule ho sakta hai. Version one sirf overspend ko rokta hai.

Yeh program private balance chalata hai. 40 ke baad paid 60 aata hai, aur 80 blocked 60 deta hai.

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

### 2.2 Rule method mein

:::steps
title: Rule method mein
subtitle: Jaise Amazon aur Rule method mein
nodes: Caller | Method | Field
captions: outside | spend | private
pill: ok | focus
step: 1. Caller | Caller sirf spend call karta hai. | focus: 0
step: 2. Method | Method compare karta hai aur phir field badalta hai. | focus: 1
step: 3. Field | Private field bahar se assign nahi hoti. | focus: 2
:::

Caller ko rule ke comparison ka copy nahi chahiye. Woh spend(40) call karta hai aur paid 60 padhta hai. Method ke andar compare hota hai: cost balance se bada hai ya nahi. Chhota cost field ko ghatata hai. Bada cost field ko chhod deta hai. Dry run phir se 100, phir 60, phir blocked 60 hai. Edge yeh hai ki agar caller ke paas field ka access ho to woh compare ko skip kar sakta hai. Encapsulation us skip ko compile error bana deta hai. Isliye rule ek jagah rehta hai, har screen pe copy nahi hota.

Getter alag sawal hai. balance() padh sakta hai, lekin likh nahi sakta. Dry run mein hum print method ke return se karte hain, seedha field se nahi. Edge tab aata hai jab koi setter bina check ke likh deta hai, jaise setBalance(n) jo negative ko bhi rakh le. Woh encapsulation ka naam hai aur kaam nahi. Sahi setter wahi compare dobara chalaye jo spend chalata hai. Interview mein bolo: private field, checked method, readable result. Teenon mein se ek gayab ho to wallet ka rule screen pe leak ho jata hai.

## 3. Inheritance

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Inheritance
subtitle: Jaise Amazon child jo parent ka method rakhe dikhaye
nodes: Parent | Child | Call
captions: Vehicle | Bike | start on
pill: ok | focus
step: 1. Parent | Vehicle.start on return karta hai. | focus: 0
step: 2. Child | Bike extends Vehicle, apna start nahi likhti. | focus: 1
step: 3. Call | bike.start() phir bhi on deta hai. | focus: 2
:::

Inheritance ka matlab hai child class parent ka method le, jab behaviour sach mein same ho. Vehicle ka start() on return karta hai. Bike extends Vehicle, isliye Bike bhi start() se on de sakti hai jab tak override na ho. Fare alag hai: base 30, helmet 20, total 50. Yeh Amazon delivery vehicle ka live model nahi hai. Edge yeh hai ki override ka naam aur parameters parent jaise hone chahiye. Start() capital S se naya method ban jata hai, aur purana start() ab bhi on hi bolega.

### 3.1 Parent ka method

:::steps
title: Parent ka method
subtitle: Jaise Amazon aur Parent ka method
nodes: Parent | Child | Call
captions: Vehicle | Bike | start on
pill: ok | focus
step: 1. Parent | Vehicle.start on return karta hai. | focus: 0
step: 2. Child | Bike extends Vehicle, apna start nahi likhti. | focus: 1
step: 3. Call | bike.start() phir bhi on deta hai. | focus: 2
:::

Dry run bina override ke chalta hai. Parent class Vehicle hai aur start() string on return karta hai. Child class Bike hai aur extends Vehicle likha hai. Bike ke andar start() dubara nahi likha. Call bike.start() hai. Result on hai, kyunki method parent se aaya. Helmet fee is call mein shamil nahi, kyunki start sirf state on batata hai. Edge yeh hai ki child ko parent ka private field seedha nahi milta. Agar odometer private hai to Bike use method se padhe, field ko haath se nahi. Warna encapsulation parent mein toot jayega.

Has-a ko is-a se alag rakho. Bike is a Vehicle, isliye inheritance theek hai jab har bike start ho sakti hai. Helmet ek alag object ho sakta hai jo bike ke paas hai, aur woh inheritance nahi hai. Dry run mein start on rehta hai. Edge yeh hai ki agar Helmet extends Vehicle likh doge to helmet.start() bhi on bolega, jo bakwas hai. Helmet vehicle nahi hai. Usse Bike ke andar field banao. Interview mein ek line kaafi hai: same behaviour ho to extends, part ho to field.

### 3.2 Override ka signature

:::steps
title: Override ka signature
subtitle: Jaise Amazon aur Override ka signature
nodes: Base | Name | Result
captions: fare 30 | same name | 50 or 30
pill: ok | focus
step: 1. Base | Parent fare 30 return karta hai. | focus: 0
step: 2. Name | Child fare() same naam se 20 jodta hai. | focus: 1
step: 3. Result | Sahi override 50 deta hai. Galat naam 30 chhod deta hai. | focus: 2
:::

Ab override ka dry run. Parent fare() 30 return karta hai. Bike fare() ko same naam aur same parameters se override karti hai aur 20 helmet add karti hai. Call ka result 50 hai. Reference agar Vehicle type ka hai aur object Bike hai, to bhi 50 aana chahiye, kyunki call object ke method pe jati hai. Edge signature ka hai. Agar child Fare() likhe, capital F, to Java naya method maanegi. Vehicle reference se call parent ka 30 hi degi. 50 tabhi aayega jab naam aur parameters match karein.

Annotation override galat signature pe compile rok sakta hai, lekin yahan hum result se samajhte hain. Happy result 50 hai. Broken result 30 hai, jab naam match nahi karta. Dry run ko board pe do columns mein likho: same signature, 50; different name, 30. Edge ka aur ek roop extra parameter hai. fare(int zone) parent ke fare() ko override nahi karta. Woh overload hai, naya method. Interviewer jab child passes parent tests bole, to aap 50 wali line dikhana. 30 wali line Liskov ka preview hai, jo agle chapter mein khulega.

## 4. Polymorphism

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Polymorphism
subtitle: Jaise Amazon ek reference aur do fares dikhaye
nodes: Reference | Bike | Cab
captions: RideKind | 30 | 88
pill: ok | focus
step: 1. Reference | Variable ka type RideKind hai. | focus: 0
step: 2. Bike | Bike object 4 km pe 30 deta hai. | focus: 1
step: 3. Cab | Cab object 4 km pe 88 deta hai. | focus: 2
:::

Polymorphism ka matlab hai ek method naam, alag classes, alag result. RideKind reference bike ko bhi pakad sakti hai aur cab ko bhi. 4 kilometre pe bike fare 10 + 5*4 = 30 hai. Cab fare 40 + 12*4 = 88 hai. Caller ko BikeRide ya CabRide ka naam likhne ki zarurat nahi, jab object pehle se ban chuka ho. Yeh Amazon shipping rate ka live table nahi hai. Edge yeh hai ki interface ka method implement na ho to class compile nahi hoti. Adhoora class store mein nahi jaati.

### 4.1 Do fares, ek naam

:::steps
title: Do fares, ek naam
subtitle: Jaise Amazon aur Do fares, ek naam
nodes: Reference | Bike | Cab
captions: RideKind | 30 | 88
pill: ok | focus
step: 1. Reference | Variable ka type RideKind hai. | focus: 0
step: 2. Bike | Bike object 4 km pe 30 deta hai. | focus: 1
step: 3. Cab | Cab object 4 km pe 88 deta hai. | focus: 2
:::

RideFare program yeh dry run print karta hai. BikeRide.fare 10 plus 5 times the kilometres return karta hai, isliye 4 km pe 30 aata hai. CabRide.fare 40 plus 12 times the kilometres return karta hai, isliye 4 km pe 88 aata hai. Dono objects RideKind variable mein rakhe jaate hain aur same method naam fare se call hote hain. Output ki pehli line bike 30 hai aur doosri cab 88 hai. Edge yeh hai ki formula galat class mein chala jaye. Agar cab bhi 10 + 5*km use kare to dono lines 30 hongi, aur polymorphism dikhega hi nahi.

Caller ko if (bike) likhne ki zarurat nahi. Woh fare(4) call karta hai aur reference ke peeche jo object hai woh number deta hai. Dry run ke numbers 30 aur 88 fixed hain, kyunki kilometres 4 fixed hain. Edge null reference ka hai. Agar variable RideKind hai aur object assign nahi hua, to fare call crash karegi. Is lesson ka program null call nahi karta. Interview mein bolo ki null ko alag se check karna chahiye, warna polymorphism tak pahunchne se pehle program gir jayega. Pehle object banao, phir reference se call karo.

Yeh program ek reference se bike 30 aur cab 88 nikalta hai, 4 kilometre pe.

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

### 4.2 Interface ka promise

:::steps
title: Interface ka promise
subtitle: Jaise Amazon aur Interface ka promise
nodes: Promise | Class | Missing
captions: fare method | bike and cab | will not compile
pill: ok | focus
step: 1. Promise | Interface sirf fare(int) ka naam rakhta hai. | focus: 0
step: 2. Class | Bike aur cab dono woh method dete hain. | focus: 1
step: 3. Missing | Bina method ke class compile nahi hoti. | focus: 2
:::

Interface state ka store nahi hai. RideKind sirf yeh promise hai ki fare(int km) naam ka method hoga jo int dega. BikeRide aur CabRide woh promise poora karte hain, alag arithmetic ke saath. Dry run wahi hai: 4 km, bike 30, cab 88. Interface khud 30 ya 88 nahi jaanta. Edge yeh hai ki koi class implements RideKind likhe aur fare method na de. Woh class compile nahi hogi. Yahi abstraction ka fayda hai: adhoora object list mein aa hi nahi sakta, isliye caller ko missing method ka darr nahi rehta.

Abstract class beech ka rasta hai, aur is chapter ka program interface use karta hai kyunki koi shared field nahi hai. Dry run mein dono classes apna poora formula khud rakhti hain. Edge tab aata hai jab shared base fee 10 ko har class mein copy kar doge aur kal base 12 ho jaye. Ek class update ho jayegi, doosri 10 pe reh jayegi, aur bike 30 galat ho jayega. Agar base fee sach mein common hai to use ek hi jagah rakho, parent method mein, aur child sirf extra add kare. Copy-paste polymorphism nahi hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A class is the plan, and an object is one cart built from it. | Class plan hai, object ek cart hai.
line: cart-12 holds 2 items and cart-13 holds 5. | cart-12 mein 2 hain, cart-13 mein 5.
line: Spending 40 from 100 leaves 60, and spending 80 is blocked. | 40 se 60 bachta hai, 80 block hai.
line: The field stays private so a caller cannot skip the check. | Private field check ko skip nahi karne deti.
line: A real override of fare returns 50, and a wrong name still returns 30. | Sahi override 50 deta hai, galat naam 30.
line: One RideKind reference can return 30 for a bike and 88 for a cab. | Ek reference bike pe 30 aur cab pe 88.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Class aur object.** Dry run seedha hai. Class Cart likho, field itemCount rakho, phir do baar new karo. Pehli cart ka naam cart-12 hai aur itemCount 2 hai. Doosri cart ka naam cart-13 hai aur itemCount 5 hai. cart-12 ko padho to 2 aata hai. cart-13 ko padho to 5 aata hai. Yeh isliye hota hai kyunki har object apni field rakhta hai. Edge yahi hai ki agar itemCount static ho to dono carts ek hi number dikhayenge. Us case mein cart-13 bhi 2 ban jayegi, aur alag order ka matlab khatam.
- **2. Encapsulation.** Program AccountBox wahi dry run chalata hai. WalletBox ke andar paise private hain aur shuru mein 100 hain. Pehli call spend(40) hai. 40, 100 se chhota hai, isliye paise 60 ho jate hain aur line paid 60 print hoti hai. Doosri call spend(80) hai. 80, 60 se bada hai, isliye paise nahi kat-te aur line blocked 60 print hoti hai. Edge yahi hai: doosri call fail ho kar bhi purana balance dikhati hai. Agar method fail pe balance 0 kar de to customer ka paisa gayab ho jayega, jo is rule mein nahi hai.
- **3. Inheritance.** Dry run bina override ke chalta hai. Parent class Vehicle hai aur start() string on return karta hai. Child class Bike hai aur extends Vehicle likha hai. Bike ke andar start() dubara nahi likha. Call bike.start() hai. Result on hai, kyunki method parent se aaya. Helmet fee is call mein shamil nahi, kyunki start sirf state on batata hai. Edge yeh hai ki child ko parent ka private field seedha nahi milta. Agar odometer private hai to Bike use method se padhe, field ko haath se nahi. Warna encapsulation parent mein toot jayega.
- **4. Polymorphism.** RideFare program yeh dry run print karta hai. BikeRide.fare 10 plus 5 times the kilometres return karta hai, isliye 4 km pe 30 aata hai. CabRide.fare 40 plus 12 times the kilometres return karta hai, isliye 4 km pe 88 aata hai. Dono objects RideKind variable mein rakhe jaate hain aur same method naam fare se call hote hain. Output ki pehli line bike 30 hai aur doosri cab 88 hai. Edge yeh hai ki formula galat class mein chala jaye. Agar cab bhi 10 + 5*km use kare to dono lines 30 hongi, aur polymorphism dikhega hi nahi.

## Practice Questions

1. cart-12 aur cart-13 ka itemCount alag kyun rehta hai?

:::answer
**Jawab:** Kyunki dono alag objects hain. Class ek hai, field har object ki apni hai.

1. Class Cart likho aur field itemCount rakho.
2. cart-12 ko 2 do aur cart-13 ko 5 do.
3. Dono ko alag padho.
4. Static hone pe dono ka number mil jata hai, yeh edge bolo.

**Edges:** Static field do carts ko ek count bana deti hai.
:::

2. spend(40) aur spend(80) wallet 100 pe kya dete hain?

:::answer
**Jawab:** Pehli call paid 60 deti hai. Doosri call blocked 60 deti hai.

1. Balance 100 se shuru karo.
2. 40 ghatao aur 60 likho.
3. 80 ko 60 se compare karo.
4. Balance mat badlo aur blocked 60 likho.

**Edges:** Fail hone pe balance 0 mat karo.
:::

3. Private field public setter se kaise toot-ti hai?

:::answer
**Jawab:** Setter bina compare ke negative balance rakh sakta hai. Rule method ke bahar nikal jata hai.

1. Field private rakho.
2. spend ke andar compare rakho.
3. setBalance jo seedha likhe, use hatao.
4. paid 60 aur blocked 60 se rule check karo.

**Edges:** Naam encapsulation hai aur compare nahi, to rule leak ho jata hai.
:::

4. Bike fare parent ke 30 se 50 kaise banta hai?

:::answer
**Jawab:** Same naam ka override 20 helmet add karta hai. Result 50 hai.

1. Parent fare 30 likho.
2. Child fare same signature se likho.
3. 20 add karke 50 likho.
4. Capital F wala naam 30 chhod deta hai.

**Edges:** Alag naam override nahi, naya method hai.
:::

5. 4 kilometre pe bike aur cab ka fare kya hai?

:::answer
**Jawab:** Bike 30 hai aur cab 88 hai. Dono RideKind se call hote hain.

1. Bike formula 10 + 5*km lagao.
2. 4 rakh kar 30 likho.
3. Cab formula 40 + 12*km lagao.
4. 88 likho aur null call mat karo.

**Edges:** Dono classes mein ek hi formula ho to dono lines 30 ban jati hain.
:::

6. Interface method chhootne par kya hota hai?

:::answer
**Jawab:** Class compile nahi hoti. Adhoora object list mein aata hi nahi.

1. RideKind mein fare(int) likho.
2. Bike aur cab dono method do.
3. Bina method wali class hatao.
4. Dry run 30 aur 88 se check karo.

**Edges:** Base fee ko copy karoge to ek class purani fee pe reh jayegi.
:::

## Assignment

Parcel naam ki class likho. Weight private rakho aur 10 se shuru karo. add(4) ke baad 14 print karo. add(0) ko refused print karo, weight 14 pe hi rehne do. Doosra object banao jo 10 pe rahe, taaki pehli parcel ka add use na badle. Keyboard se mat padho. Public class ka naam file ke naam jaisa rakho. Yeh Amazon ka live parcel rule nahi hai.

## Q&A

:::qa
Class aur object mein farq kya hai?
---
Class plan hai aur object us plan se bani ek cheez hai. Cart class hai. cart-12 object hai jisme 2 items hain, aur cart-13 object hai jisme 5 items hain. Dono new alag memory rakhte hain.

Agar itemCount static ho to dono carts ek count share karenge. Woh edge isliye bolna chahiye kyunki freshers aksar class ko hi object samajh lete hain. Yeh Amazon ka live count nahi hai.
:::

:::qa
Encapsulation interview mein kaise dikhaoge?
---
Ek private balance lo jo 100 se shuru ho. spend(40) paid 60 de. spend(80) blocked 60 de aur balance ko mat ghatao. Rule method ke andar compare hai, field bahar se assign nahi hoti.

Agar public setter bina check ke hai to koi bhi negative likh sakta hai. Us case ko bolo, sirf private shabd mat bolo. Numbers lesson ke hain.
:::

:::qa
Inheritance kab use karoge aur kab nahi?
---
Jab child sach mein parent ho aur parent ka method uske liye sahi ho. Bike vehicle hai, isliye start() on de sakta hai. Helmet vehicle nahi hai, isliye use field banao, extends mat likho.

Override tabhi karo jab result badalna ho, jaise fare 30 se 50. Galat naam naya method bana deta hai aur purana 30 reh jata hai. Is-a aur has-a ko ek line mein alag karo.
:::

:::qa
Polymorphism aur if-else mein kya farq hai?
---
Polymorphism mein caller fare(4) call karta hai. Bike object 30 deta hai aur cab object 88 deta hai. Naya ride type aane pe caller ka if nahi badalta, nayi class interface implement karti hai.

If-else chain har naye type pe edit maangti hai. Edge null hai: reference khali ho to call crash karti hai. Pehle object banao, phir call karo. Numbers lesson ke hain.
:::

:::qa
Static field kab theek hai?
---
Jab value sach mein class ki ho, kisi ek object ki nahi. Jaise ek counter jo bataye kitne carts bane, woh static ho sakta hai. itemCount static nahi hona chahiye, kyunki woh ek cart ka data hai.

Dry run yaad rakho: cart-12 ka 2 aur cart-13 ka 5 tabhi alag rehte hain jab field static na ho. Galat static do orders ko ek jod deta hai.
:::

:::qa
Is chapter ka program concept-model kyun nahi hai?
---
AccountBox aur RideFare asli Java classes hain. Private field, interface, aur method body compiler ke saamne hain. Output paid 60, blocked 60, bike 30, aur cab 88 unhi methods se aata hai.

Koi fake print nahi jo andar se number hard-code kare bina rule ke. spend comparison karta hai. fare multiply karta hai. Aap javac se wahi lines dekh sakte ho.
:::

