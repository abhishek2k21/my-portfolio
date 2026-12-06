---
title: "Vending machine refund"
slug: vending-machine
section: lld
description: "50 daalne pe 20 ki item milti hai aur 30 refund hota hai. Item na ho to 15 poora refund, doosri baar 0."
tags: [vending, refund, lld]
---

## Introduction

Vending machine ka version one ek item aur ek coin box hai. Item ki price 20 hai. Customer 50 daalta hai. vend item deta hai aur refund 30, kyunki 50 minus 20 = 30. Coins box zero ho jata hai, taaki doosri vend khali box pe na chale. Cancel wala dry run alag hai: 15 insert, item nahi mila, refund 15, phir dubara cancel refund 0. Yeh IRCTC ke station machine ka live price nahi hai. 20 aur 50 lesson ke hain. Card payment aur stock count version two hain.

Do classes isliye hain kyunki do sawal hain. CoinMachine price jaanti hai aur vend karti hai. CancelTill price nahi jaanti, sirf coins lautati hai. Unhe ek method mein mat jodo, warna refund 30 aur refund 15 ka reason mix ho jayega. Edge kam paise hai: 10 daalne pe need 10, item nahi. Edge doosra double cancel hai jo 0 deta hai, negative nahi. Machine kabhi customer ko apne paise nahi deti. Box zero se neeche nahi jata.

## 1. Price aur box

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Price aur box
subtitle: Jaise IRCTC 20 ki item, 50 ke coins dikhaye
nodes: Price | Coins | Change
captions: 20 | 50 | 30
pill: ok | focus
step: 1. Price | Item 20 hai. | focus: 0
step: 2. Coins | Box 50 tak bharta hai. | focus: 1
step: 3. Change | 50 minus 20 = 30. | focus: 2
:::

Requirement: insert coins, then either take the item and the change, or take all the coins back. Price 20 field hai. Coins box field hai. Yeh IRCTC ka tariff nahi hai. 20 lesson price hai. Do prices ek machine mein version two hain. Abhi ek price, taaki refund ka arithmetic ek subtraction ho.

### 1.1 Ek price

:::steps
title: Ek price
subtitle: Jaise IRCTC aur Ek price
nodes: Price | Coins | Change
captions: 20 | 50 | 30
pill: ok | focus
step: 1. Price | Item 20 hai. | focus: 0
step: 2. Coins | Box 50 tak bharta hai. | focus: 1
step: 3. Change | 50 minus 20 = 30. | focus: 2
:::

Dry run subtraction: inserted 50, price 20, refund 30. Box uske baad 0 hai. Edge box ko 50 pe chhod dena. Phir doosri vend bina naye coin ke phir se item de degi aur refund 30 dubara, machine nuqsan mein. Program box zero karta hai. Interview mein bolo the sale clears the box. IRCTC jaisi machine agla customer alag dekhti hai. Lesson ek sale ke baad box khali rakhta hai.

Price change version two hai. Dry run 20 fixed hai. Edge beech mein price 15 kar dena jab box mein 50 ho. Refund 35 ban jayega aur expected 30 toot jayega. Bolo price is fixed for the sale. IRCTC ka real price yahan guess nahi hai. 20 lesson lock hai. Badloge to lines badlegi.

### 1.2 Kam paise

:::steps
title: Kam paise
subtitle: Jaise IRCTC aur Kam paise
nodes: Have | Need | Keep
captions: 10 | need 10 | box stays
pill: ok | focus
step: 1. Have | Box mein 10 hai. | focus: 0
step: 2. Need | 20 ke liye 10 aur chahiye. | focus: 1
step: 3. Keep | Item nahi milta, coins rehte hain. | focus: 2
:::

Paper dry run: insert 10, vend, need 10. Box 10 pe rehta hai, zero nahi. Program yeh call print nahi karta, 50 wala happy path print karta hai. Edge need pe bhi box zero kar dena. Customer ke 10 gayab, item bhi nahi. Galat. Bolo failure keeps the coins. IRCTC jaisi machine message dikhati hai. Lesson string need 10 hai. Item tabhi jab coins >= price.

need ka number price minus coins hai. Dry run 20 - 10 = 10. Edge message mein sirf need likhna, number ke bina. Caller ko pata nahi kitna aur daale. Isliye number hai. Zero need tab hota jab coins price ke barabar hon. 20 insert, refund 0, item phir bhi milna chahiye. Woh exact change hai, failure nahi. Program 50 chalata hai, 20 paper pe hai.

## 2. Vend

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Vend
subtitle: Jaise IRCTC item aur refund 30 dikhaye
nodes: Insert | Check | Clear
captions: 50 | >= 20 | refund 30
pill: ok | focus
step: 1. Insert | Box 50 ho jata hai. | focus: 0
step: 2. Check | 50, 20 se bada hai. | focus: 1
step: 3. Clear | Refund 30, box 0. | focus: 2
:::

VendRefund do lines print karta hai: inserted 50, phir item refund 30. Price constructor mein 20 hai. Yeh IRCTC ka bill nahi hai, kyunki 20 lesson ki price hai. Do lines sale ka poora trace hain: paise aaye, item gaya, change gaya, box khali. Isse chhoti line change ko chhupa deti hai.

### 2.1 50 se 30

:::steps
title: 50 se 30
subtitle: Jaise IRCTC aur 50 se 30
nodes: Insert | Check | Clear
captions: 50 | >= 20 | refund 30
pill: ok | focus
step: 1. Insert | Box 50 ho jata hai. | focus: 0
step: 2. Check | 50, 20 se bada hai. | focus: 1
step: 3. Clear | Refund 30, box 0. | focus: 2
:::

Dry run: insert(50) coins 50 karta hai aur inserted 50 print karta hai. vend dekhta hai 50 >= 20, refund 30 nikalta hai, coins 0 karta hai, item refund 30 print karta hai. Edge check ke baad box clear karna bhoolna. Agli call phir se item degi. Program clear karta hai. Interview mein teen steps bolo: compare, compute change, zero the box. IRCTC jaisi machine yahi order rakhti hai. Lesson ek item pe yahi order dikhata hai.

Item ka naam cola nahi, sirf shabd item hai. Dry run stock count nahi ghatata. Edge stock 0 hone pe bhi item refund 30 de dena. Woh cancel ka case hai, vend ka nahi. Is program mein stock infinite hai, version one. Bolo stock is version two. Jab stock ho, cancel poora coin lautata hai, vend change. Dono ko milao mat. IRCTC ka real stock yahan nahi hai.

Yeh machine 50 leti hai, 20 ki item deti hai, aur 30 refund karti hai.

```java VendRefund.java run
class CoinMachine {
    private final int price;
    private int coins;

    CoinMachine(int price) {
        this.price = price;
    }

    String insert(int amount) {
        coins += amount;
        return "inserted " + coins;
    }

    String vend() {
        if (coins < price) {
            return "need " + (price - coins);
        }
        int refund = coins - price;
        coins = 0;
        return "item refund " + refund;
    }
}

public class VendRefund {
    public static void main(String[] args) {
        // Cola costs 20. Insert 50. The machine gives the item and refunds 30.
        CoinMachine machine = new CoinMachine(20);
        System.out.println(machine.insert(50));
        System.out.println(machine.vend());
    }
}
```

**Expected output**

```output
inserted 50
item refund 30
```

### 2.2 Exact 20

:::steps
title: Exact 20
subtitle: Jaise IRCTC aur Exact 20
nodes: Equal | Zero | Item
captions: coins 20 | refund 0 | still sold
pill: ok | focus
step: 1. Equal | Coins price ke barabar hain. | focus: 0
step: 2. Zero | Refund 0 hai. | focus: 1
step: 3. Item | Item phir bhi milta hai. | focus: 2
:::

Paper exact change: insert 20, vend, item refund 0. Box 0. Yeh failure nahi hai. Dry run program 50 chalata hai taaki change dikhe. Edge refund 0 ko need samajh lena aur item rok dena. Galat, kyunki >= price pass hai. Bolo zero refund is a successful sale. IRCTC jaisi machine exact note bhi leti hai. Lesson 0 ko success maanta hai jab item diya gaya ho.

Do insert: 10 phir 40. Box 50, phir wahi vend. Dry run program ek insert karta hai. Edge doosra insert pehle ko bhool jaaye. 40 se vend need 20 dega aur pehle ke 10 gayab. Program coins += amount karta hai, replace nahi. Interview mein bolo insert adds. Replace customer ka paisa mitata hai. IRCTC machine accumulate karti hai. Lesson bhi.

## 3. Cancel

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Cancel
subtitle: Jaise IRCTC 15 wapas, phir 0 dikhaye
nodes: Coin | Back | Zero
captions: 15 in | 15 out | box 0
pill: ok | focus
step: 1. Coin | Insert 15 box ko 15 karta hai. | focus: 0
step: 2. Back | Cancel wahi 15 lautata hai. | focus: 1
step: 3. Zero | Box 0 ho jata hai. | focus: 2
:::

CancelRefund teen lines print karta hai: coin 15, refund 15, refund 0. Item out of stock hai, isliye vend nahi, cancel hai. Yeh IRCTC ka complaint form nahi hai. Teen lines yeh dikhati hain ki pehli cancel poora box deti hai aur doosri cancel machine se extra nahi nikal sakti.

### 3.1 Poora 15

:::steps
title: Poora 15
subtitle: Jaise IRCTC aur Poora 15
nodes: Coin | Back | Zero
captions: 15 in | 15 out | box 0
pill: ok | focus
step: 1. Coin | Insert 15 box ko 15 karta hai. | focus: 0
step: 2. Back | Cancel wahi 15 lautata hai. | focus: 1
step: 3. Zero | Box 0 ho jata hai. | focus: 2
:::

Dry run: insert(15) coin 15 print karta hai. cancel box ko variable mein save karta hai, box 0 karta hai, refund 15 print karta hai. Order zaroori hai: pehle save, phir zero. Edge zero pehle, phir save. Refund 0 aa jayega aur customer ka 15 box mein atak jayega, kyunki zero ke baad save 0 hai. Program save pehle karta hai. Interview mein bolo copy, then clear. IRCTC jaisi machine yahi order rakhegi. Lesson teen lines mein yahi prove karta hai.

Doosri line refund 0 hai. Dry run box already 0 hai. Edge doosri cancel pe negative, jaise refund -15, machine apni jeb se de. Program 0 deta hai. Bolo a second cancel is safe. Customer ko extra nahi milta. IRCTC machine bhi do baar button dabane pe do baar note nahi ugalti. Lesson 0 ko honest empty kehta hai.

Yeh program 15 poora refund karta hai, aur doosri cancel 0 deti hai.

```java CancelRefund.java run
class CancelTill {
    private int coins;

    String insert(int amount) {
        coins += amount;
        return "coin " + coins;
    }

    String cancel() {
        int back = coins;
        coins = 0;
        return "refund " + back;
    }
}

public class CancelRefund {
    public static void main(String[] args) {
        // The item is out, so cancel returns the full 15. A second cancel returns 0.
        CancelTill till = new CancelTill();
        System.out.println(till.insert(15));
        System.out.println(till.cancel());
        System.out.println(till.cancel());
    }
}
```

**Expected output**

```output
coin 15
refund 15
refund 0
```

### 3.2 Vend ya cancel

:::steps
title: Vend ya cancel
subtitle: Jaise IRCTC aur Vend ya cancel
nodes: Stock | Path | Word
captions: yes or no | one path | clear word
pill: ok | focus
step: 1. Stock | Item hai to vend. | focus: 0
step: 2. Path | Item nahi to cancel. | focus: 1
step: 3. Word | item refund aur refund alag hain. | focus: 2
:::

Do shabd jaan boojh kar alag hain. item refund 30 ka matlab item mila aur change mila. refund 15 ka matlab sirf coins wapas, item nahi. Dry run dono programs mein yeh farq hai. Edge dono ko refund keh dena. Caller ko nahi pata item nikla ya nahi. Interview mein bolo the word item means the sale happened. Sirf refund means the sale did not. IRCTC display bhi alag message rakhti hai. Lesson strings se wahi karta hai.

Stock count version two mein vend se pehle check hoga. Dry run abhi caller choose karta hai kaun sa program chalana hai. Edge stock 0 pe bhi vend call kar dena. Phir item refund 30 jhoot hai. Bolo the caller must pick cancel when stock is 0. Machine khud yeh choose kare, yeh version two hai. Abhi do classes do choices hain. Unhe ek if mein chhupaoge to trace mushkil ho jayega.

## 4. Card baad mein

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Card baad mein
subtitle: Jaise IRCTC coins abhi, card version two dikhaye
nodes: Now | Card | Keep
captions: 50 and 15 | later | no network
pill: ok | focus
step: 1. Now | Abhi sirf coins hain. | focus: 0
step: 2. Card | Card ka naam version two hai. | focus: 1
step: 3. Keep | Network call mat likho. | focus: 2
:::

Card payment version two hai. Dry run sirf coins hai, 50 aur 15. IRCTC machine card bhi le sakti hai, lekin yahan nahi. Lesson card ka network nahi kholta, kyunki trace memory mein rehta hai. Pehle coin refund sahi hai. Card aaye to alag class, coin box ko card se overwrite mat karo.

### 4.1 Coins kaafi

:::steps
title: Coins kaafi
subtitle: Jaise IRCTC aur Coins kaafi
nodes: Now | Card | Keep
captions: 50 and 15 | later | no network
pill: ok | focus
step: 1. Now | Abhi sirf coins hain. | focus: 0
step: 2. Card | Card ka naam version two hai. | focus: 1
step: 3. Keep | Network call mat likho. | focus: 2
:::

Card ka dry run is chapter mein nahi. Edge Http call se 50 authorize karna. Program compile ho bhi jaye to trace network pe depend karega. Bolo no network in version one. IRCTC ka real gateway yahan nahi hai. Coin box memory mein hai. 50 aur 15 wahi se aate hain. Socket mat kholo.

Note jam version two hai. Dry run assume karta hai coin box mein aa gaya. Edge jam pe bhi inserted 50 print kar dena jab coin gir gaya ho. Jhoot. Bolo a jam is a later state. Abhi insert method seedha box badalta hai. IRCTC machine jam detect kar sakti hai. Lesson nahi. Pehle refund math sahi rakho.

### 4.2 Close

:::steps
title: Close
subtitle: Jaise IRCTC aur Close
nodes: Sale | Back | Empty
captions: refund 30 | refund 15 | refund 0
pill: ok | focus
step: 1. Sale | 50 se item aur 30. | focus: 0
step: 2. Back | 15 poora wapas. | focus: 1
step: 3. Empty | Doosri cancel 0. | focus: 2
:::

Close script. inserted 50. item refund 30. coin 15. refund 15. refund 0. Dry run yahi paanch lines hain, kyunki yahi proof hai. Edge box na khali karna, need pe coins mitana, aur doosri cancel pe negative. IRCTC ka price mat guess karo. Ek price 20, ek box, do sawal alag classes.

Course yahin band hota hai. Machine ka refund board ke jump se alag hai, cache ke evict se alag hai, aur bill ke share se alag hai. Dry run ki lines mix mat karo. IRCTC ka station yahan ek classroom machine hai. Aapne item aur change, ya poora coin wapas, dono traces dikha diye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Insert 50 for a price of 20 and the refund is 30. | 50 daalo, price 20, refund 30.
line: If the coins are 10, the machine says need 10 and keeps the coins. | 10 pe need 10, coins rehte hain.
line: Exact 20 is item refund 0, and that is still a sale. | Exact 20 pe refund 0, phir bhi sale.
line: Cancel returns 15, and the next cancel returns 0. | Cancel 15 deta hai, phir 0.
line: item refund means the sale happened. refund alone means it did not. | item refund sale hai. sirf refund sale nahi.
line: I will not add a card network to this coin trace. | Is coin trace mein card network nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Price aur box.** Dry run subtraction: inserted 50, price 20, refund 30. Box uske baad 0 hai. Edge box ko 50 pe chhod dena. Phir doosri vend bina naye coin ke phir se item de degi aur refund 30 dubara, machine nuqsan mein. Program box zero karta hai. Interview mein bolo the sale clears the box. IRCTC jaisi machine agla customer alag dekhti hai. Lesson ek sale ke baad box khali rakhta hai.
- **2. Vend.** Dry run: insert(50) coins 50 karta hai aur inserted 50 print karta hai. vend dekhta hai 50 >= 20, refund 30 nikalta hai, coins 0 karta hai, item refund 30 print karta hai. Edge check ke baad box clear karna bhoolna. Agli call phir se item degi. Program clear karta hai. Interview mein teen steps bolo: compare, compute change, zero the box. IRCTC jaisi machine yahi order rakhti hai. Lesson ek item pe yahi order dikhata hai.
- **3. Cancel.** Dry run: insert(15) coin 15 print karta hai. cancel box ko variable mein save karta hai, box 0 karta hai, refund 15 print karta hai. Order zaroori hai: pehle save, phir zero. Edge zero pehle, phir save. Refund 0 aa jayega aur customer ka 15 box mein atak jayega, kyunki zero ke baad save 0 hai. Program save pehle karta hai. Interview mein bolo copy, then clear. IRCTC jaisi machine yahi order rakhegi. Lesson teen lines mein yahi prove karta hai.
- **4. Card baad mein.** Card ka dry run is chapter mein nahi. Edge Http call se 50 authorize karna. Program compile ho bhi jaye to trace network pe depend karega. Bolo no network in version one. IRCTC ka real gateway yahan nahi hai. Coin box memory mein hai. 50 aur 15 wahi se aate hain. Socket mat kholo.

## Practice Questions

1. 50 insert aur price 20 pe kya milta hai?

:::answer
**Jawab:** item refund 30. Box uske baad 0 hai.

1. inserted 50 likho.
2. 50 >= 20 check karo.
3. 30 refund likho.
4. Box 0 karo.

**Edges:** Box 50 pe chhodo to doosri vend muft mein chal jayegi.
:::

2. 10 insert pe vend kya kehta hai?

:::answer
**Jawab:** need 10. Box 10 pe rehta hai. Item nahi milta.

1. 20 minus 10 = 10.
2. need 10 likho.
3. Box mat chhedo.
4. Item mat do.

**Edges:** need pe box zero karoge to customer ka coin gayab hai.
:::

3. Exact 20 pe refund kya hai?

:::answer
**Jawab:** item refund 0. Yeh success hai, need nahi.

1. Coins 20 rakho.
2. >= price pass hai.
3. Refund 0 likho.
4. Item do.

**Edges:** 0 ko failure bolne se exact change ruk jayega.
:::

4. Cancel 15 ke baad doosri baar kya deta hai?

:::answer
**Jawab:** Pehli refund 15. Doosri refund 0.

1. Box 15 save karo.
2. Phir box 0 karo.
3. refund 15 likho.
4. Dubara cancel pe 0 likho.

**Edges:** Zero pehle karoge to refund 0 aa jayega aur 15 atak jayega.
:::

5. item refund aur refund mein farq kya hai?

:::answer
**Jawab:** item refund ka matlab sale hui. refund ka matlab sirf coins wapas.

1. 30 wali line mein item rakho.
2. 15 wali line mein item mat rakho.
3. Stock 0 pe vend mat chalao.
4. Do classes alag rakho.

**Edges:** Ek hi shabd se caller ko item ka pata nahi chalega.
:::

6. Card is version mein kyun nahi?

:::answer
**Jawab:** Network trace ko tod dega. Coins 50 aur 15 memory mein hain.

1. Coin box rakho.
2. HTTP mat likho.
3. Card ko version two kaho.
4. Refund math pehle match karo.

**Edges:** Gateway bina coin box ke lesson ka output nahi dega.
:::

## Assignment

Machine likho jiski price 20 ho. 50 insert karke inserted 50 aur item refund 30 print karo, box 0 karo. Alag class mein 15 insert karke refund 15 do, phir dubara cancel pe refund 0. Doosri cancel negative mat ho. Card ya network mat lagana. Keyboard se mat padho. Public class file jaisi ho. Yeh IRCTC ka price nahi hai.

## Q&A

:::qa
Vend ka trace kya hai?
---
inserted 50, phir item refund 30. Price 20 hai. 50 minus 20 = 30. Box uske baad 0 hai, taaki doosri vend muft na chale.

need tab hai jab coins kam hon, jaise 10 pe need 10, aur box rehta hai. Yeh IRCTC ka bill nahi hai.
:::

:::qa
Cancel ka trace kya hai?
---
coin 15, refund 15, refund 0. Pehle box save, phir zero. Doosri cancel machine se extra nahi nikalti.

Zero pehle karoge to refund 0 aayega aur 15 atak jayega. Copy, then clear.
:::

:::qa
Exact change failure kyun nahi hai?
---
Coins 20 aur price 20. >= pass hai. item refund 0 success hai. Item milna chahiye.

0 ko need bolne se exact note ruk jayega. Program 50 dikhata hai taaki change dikhe. 20 paper pe hai.
:::

:::qa
Do shabd refund ke kyun hain?
---
item refund 30 ka matlab sale hui. refund 15 ka matlab sirf coins wapas, stock nahi tha.

Ek shabd caller ko item ke baare mein andhere mein chhod deta hai. Do classes do sawal hain. Unhe ek if mein mat chhupao.
:::

:::qa
Box sale ke baad zero kyun hota hai?
---
Warna agla vend bina naye coin ke item refund 30 dubara dega. Machine nuqsan mein hai.

need pe zero mat karo. Failure coins rakhti hai. Sirf success clear karti hai. IRCTC ka agla customer alag hai.
:::

:::qa
Card is chapter mein kyun nahi?
---
HTTP call trace ko network pe le jayegi. 50 aur 15 memory ke coins hain. Gateway IRCTC ka guess hai.

Pehle subtraction aur cancel sahi karo. Card alag class hogi. Coin box ko overwrite mat karo.
:::

