---
title: "Adapter aur decorator"
slug: structural-patterns
section: lld
description: "Adapter paise ko rupees banata hai, decorator wrap ka 40 shirt pe jodta hai, shirt class edit nahi hoti."
tags: [adapter, decorator, structural]
---

## Introduction

Structural patterns objects ko jodte hain bina unke andar ka kaam dobara likhe. Adapter ka matlab hai purana till rupees bolta hai aur naya checkout paise bolta hai, beech mein ek class translate karti hai. Decorator ka matlab hai shirt same rehti hai aur wrap fee bahar se 40 judti hai. Dry run: 250 paise se rupees 2, 99 paise se rupees 0, shirt 800, aur shirt+wrap 840. Yeh Myntra ka live checkout nahi hai. Paise aur rupees lesson ke hain. Facade ka naam baad mein aayega: ek method jo till aur wrap dono ko chhupaye.

Pehle mismatch samjho, phir RupeeAdapter chalao, phir GiftWrap chalao, phir subclass ke explosion ko dekho. Edge integer division ka hai: 99 paise 0 rupees ban jaate hain, ek rupaya nahi. Doosra edge double wrap hai: 800 + 40 + 40 = 880, agar koi do baar wrap laga de. Shirt class mein if wrap mat likho. Naya gift type aaye to naya decorator aaye. Purani shirt ke tests 800 pe rehne chahiye.

## 1. Do languages

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Do languages
subtitle: Jaise Myntra paise aur rupees ka farq dikhaye
nodes: Paise | Divide | Rupees
captions: 250 or 99 | / 100 | 2 or 0
pill: ok | focus
step: 1. Paise | Checkout 250 ya 99 paise bhejta hai. | focus: 0
step: 2. Divide | Adapter 100 se divide karta hai. | focus: 1
step: 3. Rupees | Till ko 2 ya 0 milte hain. | focus: 2
:::

Purana LegacyTill collectRupees(int) rakhta hai. Naya checkout PaisePay.pay(int paise) maangta hai. Dono ko ek signature pe force karoge to purana till kharab hoga. Adapter TillAdapter PaisePay implement karta hai aur andar till.collectRupees(paise / 100) call karta hai. Yeh Myntra ke payment gateway ka code nahi hai. Dry run se pehle division likho: 250 / 100 = 2, 99 / 100 = 0. Remainder 99 is lesson mein gayab hai, kyunki int divide fraction nahi rakhta.

### 1.1 Translate

:::steps
title: Translate
subtitle: Jaise Myntra aur Translate
nodes: Paise | Divide | Rupees
captions: 250 or 99 | / 100 | 2 or 0
pill: ok | focus
step: 1. Paise | Checkout 250 ya 99 paise bhejta hai. | focus: 0
step: 2. Divide | Adapter 100 se divide karta hai. | focus: 1
step: 3. Rupees | Till ko 2 ya 0 milte hain. | focus: 2
:::

Paper dry run: pay(250) andar 250 / 100 karta hai, result 2, line rupees 2. pay(99) andar 99 / 100 karta hai, result 0, line rupees 0. Caller ko LegacyTill dikhta hi nahi. Woh PaisePay rakhta hai. Edge rounding ka hai. 150 paise bhi 1 rupee banenge, 50 paise gayab. Agar business nearest rupee chahe to (paise + 50) / 100 alag rule hai. Is lesson mein rule floor hai, nearest nahi. Dono rules ek saath mat bolo.

Adapter ko subclass mat samajhna. TillAdapter LegacyTill ko extend nahi karta. Woh use field mein rakhta hai. Dry run ka object graph: checkout -> adapter -> till. Edge inheritance se adapter banane ka hai. Agar aap LegacyTill extend karke pay() jodoge to purane callers collectRupees ke saath pay bhi dekh lenge, jo unka contract nahi tha. Has-a yahan sahi hai. Interview mein bolo: translate at the boundary, do not edit the old class, do not extend it just to add a new word.

### 1.2 Boundary

:::steps
title: Boundary
subtitle: Jaise Myntra aur Boundary
nodes: Old | Edge | New
captions: till | adapter | checkout
pill: ok | focus
step: 1. Old | Till change nahi hota. | focus: 0
step: 2. Edge | Sirf adapter ko paise aate hain. | focus: 1
step: 3. New | Checkout rupees ka naam nahi jaanta. | focus: 2
:::

Boundary ka matlab hai conversion ek class mein. Agar checkout khud / 100 likhe aur doosri screen bhi / 100 likhe, to ek din koi 1000 se divide kar dega. Dry run ke numbers 2 aur 0 sirf adapter se aane chahiye. Edge duplicate division hai. Do jagah divide karoge to 250 paise 0 rupees ban jayenge: pehle 2, phir 2/100 = 0. Interview mein ek line kaafi hai: conversion lives in one class. Myntra jaisi retail app mein kai purane systems ho sakte hain. Yahan ek till hai.

Test adapter ko till ke bina bhi soch sakta hai, lekin is lesson mein till asli chhota class hai. collectRupees wahi int lautata hai jo mila. Dry run mein koi network nahi. Edge till ka negative hai. pay(-100) is code mein rupees -1 dega, kyunki Java int division negative pe towards zero chalti hai? -100/100 = -1. Version one negative ko alag se reject nahi karta. Interview mein bolo negative paise version two ka guard hai. Pehle 250 aur 99 ke floor ko saaf rakho.

## 2. Adapter program

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Adapter program
subtitle: Jaise Myntra rupees 2 aur rupees 0 dikhaye
nodes: In | Math | Out
captions: paise | divide | line
pill: ok | focus
step: 1. In | 250 aur 99 input hain. | focus: 0
step: 2. Math | Dono 100 se divide hote hain. | focus: 1
step: 3. Out | Lines rupees 2 aur rupees 0 hain. | focus: 2
:::

RupeeAdapter main do calls karta hai. Pehli pay(250) rupees 2 print karti hai. Doosri pay(99) rupees 0 print karti hai. TillAdapter ke paas LegacyTill ka field hai. Division yahin hoti hai. Yeh Myntra ka settlement file nahi hai. Output ki dono lines floor rule ko prove karti hain. Agar 99 pe rupees 1 aaye to koi nearest rule aa gaya, jo is file mein nahi hai.

### 2.1 250 aur 99

:::steps
title: 250 aur 99
subtitle: Jaise Myntra aur 250 aur 99
nodes: In | Math | Out
captions: paise | divide | line
pill: ok | focus
step: 1. In | 250 aur 99 input hain. | focus: 0
step: 2. Math | Dono 100 se divide hote hain. | focus: 1
step: 3. Out | Lines rupees 2 aur rupees 0 hain. | focus: 2
:::

Program ka dry run seedha output hai. PaisePay reference TillAdapter ko pakadta hai. pay(250) collectRupees(2) tak pahunchta hai aur string rupees 2 banata hai. pay(99) collectRupees(0) tak pahunchta hai aur rupees 0 banata hai. Edge 0 ka matlab hai customer ne kuch daala aur till ne kuch nahi ginna. UI ko yeh line dikhani chahiye, chhupani nahi. Warna 99 paise silently loss ho jayenge. Lesson isliye 99 ko choose karta hai, 100 ko nahi. 100 / 100 = 1 hota, jo loss nahi dikhata.

Interface PaisePay checkout ko till se alag rakhta hai. Dry run mein checkout ka code sirf pay hai. Edge yeh hai ki koi checkout mein LegacyTill ka field rakh de adapter ke bina. Phir har caller ko rupees ka conversion khud karna padega. Adapter us field ki jagah hai. Interview mein object graph bolo: one Pay reference, one adapter, one old till. Output do lines. Bas. Myntra jaisi app ka real FX rate yahan guess mat karo. 100 paise = 1 rupee lesson ka fixed rule hai.

Yeh adapter 250 paise ko rupees 2 aur 99 paise ko rupees 0 banata hai.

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

### 2.2 Remainder

:::steps
title: Remainder
subtitle: Jaise Myntra aur Remainder
nodes: Floor | Left | Show
captions: 0 rupees | 99 paise | visible
pill: ok | focus
step: 1. Floor | Int division neeche ki taraf kat-ti hai. | focus: 0
step: 2. Left | 99 paise remainder jaise gayab hain. | focus: 1
step: 3. Show | Line rupees 0 unhe dikhati hai. | focus: 2
:::

Remainder ko alag se bolo. 250 = 2 * 100 + 50, isliye 50 paise bhi is adapter mein gayab hain, output phir bhi rupees 2 hai. 99 = 0 * 100 + 99, output rupees 0. Dry run dono losses cover nahi karta, sirf 99 wala zero dikhata hai. Edge 50 ka hai jo 250 ke andar chhupa hai. Interview mein 250 ko sirf success mat bolo. Bolo floor ne 50 paise bhi chhode. Agar product un paise ko rakhna chahe to adapter ko do numbers dene chahiye: rupees aur leftover paise. Version one ek number deta hai.

Unit test expected lines rupees 2 aur rupees 0 honi chahiye. Dry run wahi hai. Edge test jo sirf 250 check kare, 99 ko chhod de. Woh test floor bug ko miss karega agar koi / 100 ko hata kar amount hi bhej de: 250 galat hoga par aapne 99 dekha hi nahi. Dono inputs rakho. Myntra jaisi app ka real paise rounding alag ho sakta hai. Lesson ka expected in do lines pe lock hai.

## 3. Decorator

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Decorator
subtitle: Jaise Myntra wrap jo 40 jodta hai dikhaye
nodes: Shirt | Wrap | Sum
captions: 800 | +40 | 840
pill: ok | focus
step: 1. Shirt | Plain price 800 hai. | focus: 0
step: 2. Wrap | Decorator 40 jodta hai. | focus: 1
step: 3. Sum | Label shirt+wrap aur price 840. | focus: 2
:::

Decorator object ko wrap karta hai aur same interface rakhta hai. PlainShirt price 800 aur label shirt deta hai. WrapFee andar shirt rakhta hai, price mein 40 jodta hai, label mein +wrap jodta hai. Output shirt 800 aur shirt+wrap 840. Yeh Myntra ke gift option ka live price nahi hai. 40 lesson fee hai. Shirt class mein wrap ka if nahi hai, isliye shirt ke tests nahi badalte.

### 3.1 800 aur 840

:::steps
title: 800 aur 840
subtitle: Jaise Myntra aur 800 aur 840
nodes: Shirt | Wrap | Sum
captions: 800 | +40 | 840
pill: ok | focus
step: 1. Shirt | Plain price 800 hai. | focus: 0
step: 2. Wrap | Decorator 40 jodta hai. | focus: 1
step: 3. Sum | Label shirt+wrap aur price 840. | focus: 2
:::

GiftWrap ka dry run do objects hai. plain Shirt hai, gift WrapFee(plain) hai. plain.label() shirt hai aur plain.price() 800 hai. gift.label() shirt+wrap hai aur gift.price() 840 hai. Dono lines print hoti hain taaki aap dekho shirt nahi badli. Edge double wrap hai. WrapFee(WrapFee(plain)) 800 + 40 + 40 = 880 hoga aur label shirt+wrap+wrap. Program yeh doosra wrap nahi lagata. Paper pe 880 likh lo. Agar product double fee nahi chahta to decorator ko already wrapped check chahiye. Version one allow karta hai.

Interface PricedItem dono ko same variable mein rakhne deta hai. Dry run mein hum alag variables rakhte hain taaki 800 aur 840 dono dikhein. Edge ek hi variable ko wrap se replace karna hai aur purana 800 kho dena. Debug mushkil ho jata hai. Interview mein bolo decorator adds behaviour by wrapping, the inner object stays. Shirt ka source wrap shabd nahi jaanta. Yahi open closed ka structural roop hai. Myntra jaisi catalog app mein gift, express, aur tax alag wrappers ho sakte hain. Yahan sirf wrap hai.

Yeh decorator shirt 800 ko shirt+wrap 840 banata hai, shirt class edit kiye bina.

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

### 3.2 Subclass explosion

:::steps
title: Subclass explosion
subtitle: Jaise Myntra aur Subclass explosion
nodes: Mix | Grid | Wrap
captions: gift | express | too many
pill: ok | focus
step: 1. Mix | Gift aur express dono optional hain. | focus: 0
step: 2. Grid | Subclasses 2 x 2 ban jati hain. | focus: 1
step: 3. Wrap | Decorators stack hote hain, grid nahi. | focus: 2
:::

Subclass wala galat dry run socho. Shirt, GiftShirt, ExpressShirt, GiftExpressShirt. Char classes, aur tax aate hi aath. Price rules copy hote hain. 800 ek jagah 800 rehta hai, doosri jagah 790 ho jata hai. Edge yahi drift hai. Decorator stack: shirt, phir express, phir wrap. Har layer apna extra jodti hai. 800 + 20 express + 40 wrap = 860 paper pe. Program sirf +40 dikhata hai. Interview mein grid ka size bolo, phir stack bolo. Structural pattern ka maksad combinations ko classes mein explode na karna hai.

Order of wrap bhi matter kar sakta hai. Dry run mein sirf ek layer hai, isliye order chhupa hai. Edge percent fee hai. 10 percent wrap base pe 80 hai, 800 ka. Agar percent gift ke baad lage aur gift 40 ho, to base 840 aur fee 84. Program flat 40 hai, percent nahi, taaki order ka bug na ho. Bolo: flat fee order se free hai, percent fee order maangti hai. Myntra jaisa discount stack yahan simulate nahi ho raha. Lesson ek flat 40 hai.

## 4. Facade ek line

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Facade ek line
subtitle: Jaise Myntra ek method jo do objects chhupaye dikhaye
nodes: Adapt | Decorate | Hide
captions: translate | add 40 | one call
pill: ok | focus
step: 1. Adapt | Paise rupees bante hain. | focus: 0
step: 2. Decorate | 40 price pe judta hai. | focus: 1
step: 3. Hide | Facade dono ko ek method mein rakhta hai. | focus: 2
:::

Facade ek simple method hai jo andar kai objects ko call kare. Socho checkout(250) jo adapter se rupees 2 le aur phir receipt print kare. Caller ek call dekhta hai. Yeh Myntra ka facade class nahi hai, sirf idea hai. Is chapter ke programs facade nahi hain. Adapter translate karta hai. Decorator add karta hai. Facade hide karta hai. Teeno ko ek naam mat do.

### 4.1 Teen naam

:::steps
title: Teen naam
subtitle: Jaise Myntra aur Teen naam
nodes: Adapt | Decorate | Hide
captions: translate | add 40 | one call
pill: ok | focus
step: 1. Adapt | Paise rupees bante hain. | focus: 0
step: 2. Decorate | 40 price pe judta hai. | focus: 1
step: 3. Hide | Facade dono ko ek method mein rakhta hai. | focus: 2
:::

Naam ka dry run alag outputs se yaad hota hai. Adapter: rupees 2 aur rupees 0. Decorator: shirt 800 aur shirt+wrap 840. Facade ka koi third output is chapter mein nahi, kyunki hum use mix nahi kar rahe. Edge galat naam hai. Agar aap wrap ko adapter bolo to interviewer poochega purana interface kya tha. Wrap ka interface same hai, PricedItem. Adapter ka bahar wala interface naya hai, PaisePay, aur andar purana hai. Same interface decorator. Different interface adapter.

Facade tab heavy hota hai jab andar ka error chhup jaye. Dry run socho checkout(99) jo rupees 0 ko success bolo. Edge yahi hai. Adapter ne 0 diya, facade ne use ok bana diya. Caller ko rupees 0 dikhna chahiye. Hide ka matlab kam methods, lost information nahi. Interview mein bolo facade may group calls, it should not swallow a zero. Myntra jaisi app ka real orchestration yahan nahi hai. Lesson ki do lines adapter ki aur do lines decorator ki kaafi hain.

### 4.2 Kya na jodna

:::steps
title: Kya na jodna
subtitle: Jaise Myntra aur Kya na jodna
nodes: One | Job | Stop
captions: one pattern | one output | then stop
pill: ok | focus
step: 1. One | Ek class ek pattern ka naam le. | focus: 0
step: 2. Job | Translate ya add, dono ek saath nahi. | focus: 1
step: 3. Stop | Output do lines se prove karo. | focus: 2
:::

TillAdapter ke andar wrap fee mat jodo. Dry run rupees 2 ko 2 + 40 mat banao. Woh do sawal ek method mein ho jayenge: conversion aur gift. Edge yahi S ka tootna hai structural code mein. Adapter sirf unit badle. Decorator sirf fee jode. Agar dono chahiye to pehle adapt karo, phir decorate, alag objects. Output alag assert karo. Ek string mein rupees 2 shirt+wrap 840 jod doge to fail ka reason gayab ho jayega.

Interview close karo in char lines se. 250 paise becomes rupees 2. 99 paise becomes rupees 0. A plain shirt is 800. A wrapped shirt is 840. Phir ek edge: double wrap 880 paper pe, program mein nahi. Yeh Myntra ka price card nahi hai. Aapne do patterns chala kar dikhaye, teesra naam facade sirf isliye aaya taaki mix na ho. Bas. Agle chapter mein behaviour badlega, structure nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: 250 paise become rupees 2, and 99 paise become rupees 0. | 250 se 2 rupees, 99 se 0.
line: The old till stays unchanged. The adapter translates. | Purana till same hai. Adapter translate karta hai.
line: A plain shirt is 800. A wrapped shirt is 840. | Shirt 800, wrap ke saath 840.
line: A second wrap would be 880 on paper. | Doosra wrap paper pe 880.
line: Same interface means decorator. A new outer interface means adapter. | Same interface decorator, naya outer adapter.
line: A facade may group calls and should not swallow a zero. | Facade calls jod sakta hai, zero nahi chhupa sakta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Do languages.** Paper dry run: pay(250) andar 250 / 100 karta hai, result 2, line rupees 2. pay(99) andar 99 / 100 karta hai, result 0, line rupees 0. Caller ko LegacyTill dikhta hi nahi. Woh PaisePay rakhta hai. Edge rounding ka hai. 150 paise bhi 1 rupee banenge, 50 paise gayab. Agar business nearest rupee chahe to (paise + 50) / 100 alag rule hai. Is lesson mein rule floor hai, nearest nahi. Dono rules ek saath mat bolo.
- **2. Adapter program.** Program ka dry run seedha output hai. PaisePay reference TillAdapter ko pakadta hai. pay(250) collectRupees(2) tak pahunchta hai aur string rupees 2 banata hai. pay(99) collectRupees(0) tak pahunchta hai aur rupees 0 banata hai. Edge 0 ka matlab hai customer ne kuch daala aur till ne kuch nahi ginna. UI ko yeh line dikhani chahiye, chhupani nahi. Warna 99 paise silently loss ho jayenge. Lesson isliye 99 ko choose karta hai, 100 ko nahi. 100 / 100 = 1 hota, jo loss nahi dikhata.
- **3. Decorator.** GiftWrap ka dry run do objects hai. plain Shirt hai, gift WrapFee(plain) hai. plain.label() shirt hai aur plain.price() 800 hai. gift.label() shirt+wrap hai aur gift.price() 840 hai. Dono lines print hoti hain taaki aap dekho shirt nahi badli. Edge double wrap hai. WrapFee(WrapFee(plain)) 800 + 40 + 40 = 880 hoga aur label shirt+wrap+wrap. Program yeh doosra wrap nahi lagata. Paper pe 880 likh lo. Agar product double fee nahi chahta to decorator ko already wrapped check chahiye. Version one allow karta hai.
- **4. Facade ek line.** Naam ka dry run alag outputs se yaad hota hai. Adapter: rupees 2 aur rupees 0. Decorator: shirt 800 aur shirt+wrap 840. Facade ka koi third output is chapter mein nahi, kyunki hum use mix nahi kar rahe. Edge galat naam hai. Agar aap wrap ko adapter bolo to interviewer poochega purana interface kya tha. Wrap ka interface same hai, PricedItem. Adapter ka bahar wala interface naya hai, PaisePay, aur andar purana hai. Same interface decorator. Different interface adapter.

## Practice Questions

1. 250 aur 99 paise adapter se kya bante hain?

:::answer
**Jawab:** rupees 2 aur rupees 0. Division 100 se floor hai.

1. 250 / 100 = 2 likho.
2. 99 / 100 = 0 likho.
3. Lines rupees 2 aur rupees 0 rakho.
4. 99 ko 1 mat banana.

**Edges:** Do jagah divide karoge to 250 bhi 0 ban sakta hai.
:::

2. Shirt aur wrap ka price kya hai?

:::answer
**Jawab:** shirt 800 aur shirt+wrap 840. Fee 40 hai.

1. Plain shirt 800 likho.
2. 40 jodo.
3. 840 aur label shirt+wrap likho.
4. Shirt class mein if mat dalo.

**Edges:** Do wrap 880 karte hain, program yeh nahi chalata.
:::

3. Adapter inheritance se kyun nahi banta?

:::answer
**Jawab:** Till field hai. Extend karoge to purane callers naya pay dekh lenge.

1. PaisePay implement karo.
2. Till ko field rakho.
3. collectRupees andar call karo.
4. LegacyTill ko edit mat karo.

**Edges:** Has-a boundary hai. Is-a purana contract badal deta hai.
:::

4. Decorator aur adapter ka interface test kya hai?

:::answer
**Jawab:** Same interface decorator hai. Alag outer interface adapter hai.

1. PricedItem shirt aur wrap dono pe hai.
2. PaisePay bahar hai, till andar.
3. Naam usi hisaab se bolo.
4. Facade ko teesra rakho.

**Edges:** Galat naam pe interviewer purana interface poochega.
:::

5. 250 ke andar 50 paise ka kya hota hai?

:::answer
**Jawab:** Floor unhe chhod deta hai. Output phir bhi rupees 2 hai.

1. 250 = 2*100+50 likho.
2. Output rupees 2 rakho.
3. 99 = remainder 99 likho.
4. rupees 0 alag line rakho.

**Edges:** Leftover paise version two ka doosra number hai.
:::

6. Facade zero ko success kyun nahi bolta?

:::answer
**Jawab:** 99 paise rupees 0 hain. Hide ka matlab information mitana nahi.

1. Adapter se 0 lo.
2. Use ok mat banao.
3. Caller ko rupees 0 dikhao.
4. Wrap fee ko is method mein mat jodo.

**Edges:** Ek string mein dono patterns jodoge to fail ka reason gayab hoga.
:::

## Assignment

TillAdapter likho jo 250 paise ko rupees 2 aur 99 paise ko rupees 0 banaye. Division ek hi jagah ho. Alag WrapFee likho jo shirt 800 ko shirt+wrap 840 banaye. Shirt class mein wrap ka if mat dalna. Double wrap 880 paper pe likho, program mein zaroor nahi. Keyboard se mat padho. Public class file jaisi ho. Yeh Myntra ka price nahi hai.

## Q&A

:::qa
Adapter kya translate karta hai?
---
Paise ko rupees mein. 250 / 100 = 2, isliye line rupees 2. 99 / 100 = 0, isliye line rupees 0. Purana till change nahi hota. Naya checkout PaisePay dekhta hai.

99 ko 1 mat banana. Floor rule hai, nearest nahi. Yeh Myntra ka gateway nahi hai.
:::

:::qa
Decorator shirt class ko kyun nahi chhedta?
---
Kyunki wrap ek bahar ka object hai. Plain shirt 800 rehti hai. WrapFee 40 jod kar 840 aur label shirt+wrap banata hai. Shirt ke tests same rehte hain.

Agar shirt ke andar if wrap ho to har naya gift type us class ko edit karega. Double wrap paper pe 880 hai.
:::

:::qa
Same interface aur alag interface se pattern kaise pehchaanoge?
---
Wrap aur shirt dono PricedItem hain. Interface same hai, isliye decorator. Adapter bahar PaisePay hai aur andar collectRupees hai. Interface alag hai.

Facade kisi ka translate ya fee nahi. Woh kai calls ko ek method mein chhupata hai. Teeno naam alag rakho.
:::

:::qa
Integer division ka chhupa loss kya hai?
---
250 = 2*100+50. Output rupees 2 hai, 50 paise gayab hain. 99 poora remainder hai aur output rupees 0 hai. Dono losses alag hain.

Agar leftover rakhna ho to adapter do numbers de. Version one ek number deta hai. Test mein 250 aur 99 dono rakho.
:::

:::qa
Subclass grid decorator se lambi kyun hai?
---
Gift aur express optional hon to char subclasses ban jati hain, tax se aath. Price copy hone se 800 kahin 790 ho jata hai.

Stack mein shirt + express 20 + wrap 40 = 860 paper pe. Program sirf flat 40 dikhata hai. Percent fee order maangti hai, flat nahi.
:::

:::qa
Facade zero ko kya dikhaye?
---
rupees 0. 99 paise ka floor yahi hai. Use ok bolna information mitana hai. Facade kam calls dikha sakta hai, result nahi chhupa sakta.

Adapter ke andar wrap fee mat jodo. Do sawal alag assert maangte hain. Yeh orchestration Myntra se nahi hai.
:::

