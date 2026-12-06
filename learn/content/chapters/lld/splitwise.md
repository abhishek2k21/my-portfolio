---
title: "300 ko teen logon mein"
slug: splitwise
section: lld
description: "A ne 300 pay kiye, share 100 hai, B aur C A ko 100 dete hain, aur 100 teen pe remainder 1 chhodta hai."
tags: [split, balance, lld]
---

## Introduction

Split ka version one teen log aur ek bill hai. Total 300 hai. Log A, B, aur C hain. A ne poora 300 pay kiya. Share 300 / 3 = 100 hai. B owes A 100. C owes A 100. A ka balance plus 200 hai kyunki usne 300 diye aur 100 uska hissa tha. Doosra program remainder dikhata hai: 300 pe remainder 0, 100 pe remainder 1. Yeh PhonePe ka live split product nahi hai. 300 lesson ka bill hai. Unequal shares aur tax version two hain.

Class GroupBill settle total aur people se share ya uneven return karti hai. 300 aur 3 share 100 dete hain. 100 aur 3 uneven 100 dete hain kyunki remainder 1 hai. Edge zero people hai, jise no people kehte hain, divide by zero nahi. Edge doosra paise ka remainder hai jo equal split chhupa deta hai. Agar aap 100 / 3 ko 33 print karke 1 bhool jao to koi ek rupaya gayab hai. Version one remainder dikhata hai, use kisi ke upar chup chap nahi daalta.

## 1. Kaun ne pay kiya

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Kaun ne pay kiya
subtitle: Jaise PhonePe A ne 300 diye dikhaye
nodes: Total | People | Share
captions: 300 | 3 | 100
pill: ok | focus
step: 1. Total | Bill 300 hai. | focus: 0
step: 2. People | Teen log hain, A ne pay kiya. | focus: 1
step: 3. Share | 300 / 3 = 100. | focus: 2
:::

Requirement: three friends share one bill equally, and one of them paid the shop. Data total 300, payer A, people 3. Class bill, method share. Yeh PhonePe ka group API nahi hai. Payer ka naam isliye zaroori hai kyunki share akela yeh nahi batata kisne paisa diya. Bina payer ke 100 sirf ek number hai, debt nahi.

### 1.1 Share 100

:::steps
title: Share 100
subtitle: Jaise PhonePe aur Share 100
nodes: Total | People | Share
captions: 300 | 3 | 100
pill: ok | focus
step: 1. Total | Bill 300 hai. | focus: 0
step: 2. People | Teen log hain, A ne pay kiya. | focus: 1
step: 3. Share | 300 / 3 = 100. | focus: 2
:::

Dry run arithmetic: 300 divided by 3 is 100, remainder 0. Har insaan ka hissa 100 hai, chahe usne shop ko kitna diya ho. A ne 300 diye, isliye uska net plus 200 hai: 300 minus 100. B ne 0 diye, net minus 100. C wahi. Edge yeh hai ki share ko hi debt bol do. B owes A 100, A does not owe A 100. Apna hissa debt nahi hota. PhonePe jaisi app net dikhati hai. Lesson net ko lines mein likhta hai.

Plus aur minus balance hain. Dry run A plus 200, B minus 100, C minus 100. Sum 200 - 100 - 100 = 0. Edge sum jo zero na ho. Koi rupaya gayab hai ya extra hai. Interview mein bolo balances sum to zero. Agar nahi, to share galat hai. 300 lesson ka hai, kisi group ka private bill nahi.

### 1.2 Debt ki line

:::steps
title: Debt ki line
subtitle: Jaise PhonePe aur Debt ki line
nodes: Payer | Owe | Stop
captions: A paid | B and C | no loop
pill: ok | focus
step: 1. Payer | A paid 300 print hota hai. | focus: 0
step: 2. Owe | B owes A 100 aur C owes A 100. | focus: 1
step: 3. Stop | A owes A nahi likhte. | focus: 2
:::

Lines ka dry run seedha hai. Pehle share 100, phir A paid 300, phir do owes. Teen logon ki list mein payer ko owes line nahi milti. Edge A owes A 100 likh dena. Woh net ko tod dega, kyunki A phir minus bhi hai aur plus bhi. Program woh line nahi deta. Interview mein sirf do debts bolo. PhonePe jaisi app self transfer nahi dikhati. Lesson bhi nahi.

Simplify baad mein hai. Dry run already simple hai: do equal debts to A. Edge B owes C aur C owes B jaisa cycle banana jab ek payer ho. Zarurat nahi. Version one min transfers nahi dhundta, seedha payer ko pay karta hai. Jab kai logon ne alag amounts diye hon tab simplify version two hai. Abhi ek payer hai. Use complex mat banana.

## 2. Program 300

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Program 300
subtitle: Jaise PhonePe share 100 aur do owes dikhaye
nodes: Share | Paid | Owe
captions: 100 | A paid 300 | B and C
pill: ok | focus
step: 1. Share | settle share 100 deta hai. | focus: 0
step: 2. Paid | A paid 300 alag line hai. | focus: 1
step: 3. Owe | B aur C 100 likhte hain. | focus: 2
:::

SplitBill char lines print karta hai: share 100, A paid 300, B owes A 100, C owes A 100. settle(300, 3) share return karta hai kyunki 300 % 3 == 0. Yeh PhonePe ka receipt nahi hai. Char lines poora equal split hain. Remainder is file mein nahi, agle program mein hai.

### 2.1 Char lines

:::steps
title: Char lines
subtitle: Jaise PhonePe aur Char lines
nodes: Share | Paid | Owe
captions: 100 | A paid 300 | B and C
pill: ok | focus
step: 1. Share | settle share 100 deta hai. | focus: 0
step: 2. Paid | A paid 300 alag line hai. | focus: 1
step: 3. Owe | B aur C 100 likhte hain. | focus: 2
:::

Dry run output ko order mein padho. share 100 batata hai divide hua. A paid 300 batata hai payer. B owes A 100 aur C owes A 100 debts hain. Sum of debts 200, jo A ke extra 200 se match karta hai. Edge ek line mein sab chipka dena: A paid 300 B 100 C 100. Fail ka reason gayab ho jayega. Alag lines rakho. PhonePe jaisi app rows dikhati hai. Lesson println rows hain.

settle people <= 0 pe no people return karta hai, divide nahi karta. Dry run people 3 hai, isliye yeh line print nahi hoti. Edge 0 log. 300 / 0 crash karega agar guard na ho. Program guard rakhta hai. Interview mein bolo check the count before you divide. Negative people bhi no people hai is code mein, kyunki <= 0. Version one happy path 3 hai. Crash ko trace mein mat laao.

Yeh program 300 ko teen logon mein baantta hai: share 100, aur B aur C A ko 100 dete hain.

```java SplitBill.java run
class GroupBill {
    String settle(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        if (total % people != 0) {
            return "uneven " + total;
        }
        return "share " + (total / people);
    }
}

public class SplitBill {
    public static void main(String[] args) {
        // A paid 300. Three people share it equally, so B and C each owe A 100.
        GroupBill bill = new GroupBill();
        System.out.println(bill.settle(300, 3));
        System.out.println("A paid 300");
        System.out.println("B owes A 100");
        System.out.println("C owes A 100");
    }
}
```

**Expected output**

```output
share 100
A paid 300
B owes A 100
C owes A 100
```

### 2.2 Net 200

:::steps
title: Net 200
subtitle: Jaise PhonePe aur Net 200
nodes: Paid | Share | Net
captions: 300 | 100 | plus 200
pill: ok | focus
step: 1. Paid | A ne 300 diye. | focus: 0
step: 2. Share | A ka hissa bhi 100 hai. | focus: 1
step: 3. Net | 300 minus 100 = 200. | focus: 2
:::

Net ka dry run paper pe hai, program plus 200 print nahi karta. Woh do owes se dikhta hai. Edge A ka net 300 bol dena, share subtract kiye bina. Phir sum 300 - 100 - 100 = 100, zero nahi. Galat. Hamesha apna share ghatao. PhonePe jaisi app net balance dikhati hai. Lesson owes lines se net nikalta hai. Dono tarike same hone chahiye.

Do payers version two hain. Dry run ek payer A hai. Edge B ne bhi 50 de diye hon aur aap phir bhi B owes A 100 likho. Galat, B ka net minus 50 hoga: paid 50 minus share 100. Program yeh case nahi chalata. Interview mein bolo version one has one payer. Multiple payers need a paid map. Abhi map nahi hai. Lines fixed hain.

## 3. Remainder

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Remainder
subtitle: Jaise PhonePe 100 teen pe 1 bachta hai dikhaye
nodes: Clean | Dirty | Show
captions: 300 | 100 | remainder
pill: ok | focus
step: 1. Clean | 300 % 3 = 0. | focus: 0
step: 2. Dirty | 100 % 3 = 1. | focus: 1
step: 3. Show | Dono lines remainder ke saath hain. | focus: 2
:::

ShareMath do lines print karta hai: share 100 remainder 0, aur share 33 remainder 1. 300 clean hai kyunki teen se poora katta hai. 100 nahi katta, ek rupaya bachta hai. Yeh PhonePe ka rounding rule nahi hai. Remainder dikhana chhupane se better hai. Equal split ka naam tabhi use karo jab remainder 0 ho.

### 3.1 0 aur 1

:::steps
title: 0 aur 1
subtitle: Jaise PhonePe aur 0 aur 1
nodes: Clean | Dirty | Show
captions: 300 | 100 | remainder
pill: ok | focus
step: 1. Clean | 300 % 3 = 0. | focus: 0
step: 2. Dirty | 100 % 3 = 1. | focus: 1
step: 3. Show | Dono lines remainder ke saath hain. | focus: 2
:::

Dry run: 300 / 3 = 100 aur 300 % 3 = 0, line share 100 remainder 0. 100 / 3 = 33 aur 100 % 3 = 1, line share 33 remainder 1. 33 * 3 = 99, ek rupaya bacha. Edge 33 ko hi share bolkar 1 drop kar dena. Teen log 33 dein to 99 jama honge, bill 100 tha. Ek rupaya short. Program remainder print karta hai taaki short dikhe. PhonePe jaisi app is paise ko kisi rule se baant sakti hai. Lesson rule abhi show hai, assign nahi.

SplitBill uneven 100 return karta hai, share nahi, jab remainder ho. Dry run ShareMath alag se numbers dikhata hai. Edge uneven ko share 33 bana dena. Phir owes lines 33 hongi aur sum match nahi karega. Version one equal split tabhi owes likhta hai jab remainder 0 ho. 100 wale bill pe pehle remainder dikhao, phir ruk jao. Assign version two hai: extra 1 payer ko ya pehle friend ko.

Yeh program 300 pe remainder 0 aur 100 pe remainder 1 print karta hai.

```java ShareMath.java run
public class ShareMath {
    static String split(int total, int people) {
        if (people <= 0) {
            return "no people";
        }
        int share = total / people;
        int remainder = total % people;
        return "share " + share + " remainder " + remainder;
    }

    public static void main(String[] args) {
        // 300 divides by 3. 100 does not, so the remainder is the edge.
        System.out.println(split(300, 3));
        System.out.println(split(100, 3));
    }
}
```

**Expected output**

```output
share 100 remainder 0
share 33 remainder 1
```

### 3.2 Kaun lega 1

:::steps
title: Kaun lega 1
subtitle: Jaise PhonePe aur Kaun lega 1
nodes: Left | Rule | Wait
captions: 1 rupee | not yet | version two
pill: ok | focus
step: 1. Left | 1 rupaya bacha hai. | focus: 0
step: 2. Rule | Abhi koi assign rule nahi. | focus: 1
step: 3. Wait | Version two usse naam degi. | focus: 2
:::

Teen possible rules paper pe hain. Extra 1 payer A ko mile, to A ne 34 effectively pay kiye share ke hisaab se. Ya pehla friend B extra 1 de. Ya last friend C. Dry run koi rule nahi chunta. Edge chup chap A ko 1 de dena bina bole. Phir numbers match karenge aur interviewer ko rule nahi dikhega. Bolo the remainder is visible and unassigned. PhonePe jaisi app ek default rakhti hogi. Lesson default guess nahi karta.

Paise aur rupaya. Dry run integers hain. Edge 100.5 jaisa double. Floating share 33.333 chhup jayega print mein. Version one int hai taaki remainder exact ho. Interview mein bolo money in this lesson is whole rupees. Paise aayein to remainder phir se dikhana, drop nahi. PhonePe real paise use karti hai. Yahan 1 ek poora rupee hai.

## 4. Group baad mein

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Group baad mein
subtitle: Jaise PhonePe map version two dikhaye
nodes: Now | Next | Keep
captions: 300 | later | lines
pill: ok | focus
step: 1. Now | Sirf 300 hai. | focus: 0
step: 2. Next | Doosra bill version two hai. | focus: 1
step: 3. Keep | Purani lines mat mitao. | focus: 2
:::

Kai bills aur kai payers ek map maangte hain: naam se paid. Version one char fixed lines hain. Dry run unhi se poora hai. Map abhi mat likho. PhonePe jaisi app history rakhti hai. Lesson ek bill rakhta hai. Map tab jab doosra bill 200 aaye aur purana 300 na mitao.

### 4.1 Ek bill

:::steps
title: Ek bill
subtitle: Jaise PhonePe aur Ek bill
nodes: Now | Next | Keep
captions: 300 | later | lines
pill: ok | focus
step: 1. Now | Sirf 300 hai. | focus: 0
step: 2. Next | Doosra bill version two hai. | focus: 1
step: 3. Keep | Purani lines mat mitao. | focus: 2
:::

Doosra bill paper pe 200 ho sakta hai, phir bhi teen log, share alag. Dry run use jodta nahi. Edge 300 + 200 = 500 ko ek share bana dena bina bole ki do events the. History gayab. Version one ek event hai. Interview mein bolo one bill, one trace. PhonePe jaisi app feed dikhati hai. Lesson feed nahi hai. Ek event perfect rakho.

Tax version two hai. Dry run 300 tax ke bina hai. Edge 18 percent chup chap jodkar 354 kar dena hai. Source nahi hai. Bolo tax is a later line, not a silent multiply. 300 hi bill hai jab tak requirement tax na kahe. PhonePe ka GST yahan guess nahi hai.

### 4.2 Close

:::steps
title: Close
subtitle: Jaise PhonePe aur Close
nodes: Equal | Debt | Left
captions: 100 | two owes | remainder 1
pill: ok | focus
step: 1. Equal | 300 / 3 = 100 bolo. | focus: 0
step: 2. Debt | B aur C A ko 100 dete hain. | focus: 1
step: 3. Left | 100 pe remainder 1 dikhao. | focus: 2
:::

Close script. share 100. A paid 300. B owes A 100. C owes A 100. share 100 remainder 0. share 33 remainder 1. Dry run yahi hai. Edge self debt, zero people, aur dropped rupee. Tax aur second bill version two. PhonePe ka private group mat describe karo. Balances zero tak sum hote hain.

Agla chapter cache hai, paisa nahi. 100 ko key mat bana dena, kyunki yahan 100 hissa hai. Dry run ka 100 share hai, cache capacity nahi. Har problem apna number rakhti hai. Expected lines roughly same nahi hoti. Remainder 1 ko cache miss mat kehna. Naya trace alag se likho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A paid 300. The share is 100. B and C each owe A 100. | A ne 300 diye. Share 100. B aur C 100 dete hain.
line: A's net is plus 200, and the balances sum to zero. | A ka net 200 hai, sum zero.
line: 100 among three is share 33 with remainder 1. | 100 teen pe 33 aur remainder 1.
line: I will not call it equal unless the remainder is zero. | Remainder 0 ho tabhi equal.
line: Zero people returns no people. I do not divide by zero. | Zero log pe no people. Divide nahi.
line: The extra one rupee stays visible and unassigned. | Ek rupaya dikhta hai, assign nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Kaun ne pay kiya.** Dry run arithmetic: 300 divided by 3 is 100, remainder 0. Har insaan ka hissa 100 hai, chahe usne shop ko kitna diya ho. A ne 300 diye, isliye uska net plus 200 hai: 300 minus 100. B ne 0 diye, net minus 100. C wahi. Edge yeh hai ki share ko hi debt bol do. B owes A 100, A does not owe A 100. Apna hissa debt nahi hota. PhonePe jaisi app net dikhati hai. Lesson net ko lines mein likhta hai.
- **2. Program 300.** Dry run output ko order mein padho. share 100 batata hai divide hua. A paid 300 batata hai payer. B owes A 100 aur C owes A 100 debts hain. Sum of debts 200, jo A ke extra 200 se match karta hai. Edge ek line mein sab chipka dena: A paid 300 B 100 C 100. Fail ka reason gayab ho jayega. Alag lines rakho. PhonePe jaisi app rows dikhati hai. Lesson println rows hain.
- **3. Remainder.** Dry run: 300 / 3 = 100 aur 300 % 3 = 0, line share 100 remainder 0. 100 / 3 = 33 aur 100 % 3 = 1, line share 33 remainder 1. 33 * 3 = 99, ek rupaya bacha. Edge 33 ko hi share bolkar 1 drop kar dena. Teen log 33 dein to 99 jama honge, bill 100 tha. Ek rupaya short. Program remainder print karta hai taaki short dikhe. PhonePe jaisi app is paise ko kisi rule se baant sakti hai. Lesson rule abhi show hai, assign nahi.
- **4. Group baad mein.** Doosra bill paper pe 200 ho sakta hai, phir bhi teen log, share alag. Dry run use jodta nahi. Edge 300 + 200 = 500 ko ek share bana dena bina bole ki do events the. History gayab. Version one ek event hai. Interview mein bolo one bill, one trace. PhonePe jaisi app feed dikhati hai. Lesson feed nahi hai. Ek event perfect rakho.

## Practice Questions

1. 300 teen logon mein kaise bat-ta hai?

:::answer
**Jawab:** Share 100. A ne pay kiya. B aur C A ko 100 dete hain.

1. 300 / 3 = 100 likho.
2. A paid 300 likho.
3. B owes A 100 likho.
4. C owes A 100 likho.

**Edges:** A owes A mat likho.
:::

2. A ka net kitna hai?

:::answer
**Jawab:** Plus 200. 300 pay kiye, 100 hissa ghata.

1. Paid 300 rakho.
2. Share 100 ghatao.
3. Plus 200 likho.
4. Sum zero check karo.

**Edges:** Net 300 bolne se sum zero nahi rehta.
:::

3. 100 teen pe kya bachta hai?

:::answer
**Jawab:** share 33 remainder 1. 33*3 = 99.

1. 100 / 3 = 33 likho.
2. 100 % 3 = 1 likho.
3. 1 ko drop mat karo.
4. Owes tab likho jab remainder 0 ho.

**Edges:** 33*3 bill se ek rupaya short hai.
:::

4. Zero people pe kya hota hai?

:::answer
**Jawab:** no people. Divide nahi hota.

1. Count check karo.
2. 0 ya negative pe ruk jao.
3. no people likho.
4. 300 / 0 mat karo.

**Edges:** Guard ke bina crash hoga.
:::

5. Remainder 1 kisko dete ho?

:::answer
**Jawab:** Abhi kisi ko nahi. Woh dikhta hai, assign nahi hota.

1. Remainder print karo.
2. A ko chup chap 1 mat do.
3. Rule ka naam version two mein rakho.
4. Equal sirf remainder 0 pe bolo.

**Edges:** Chhupa hua rule interviewer ko nahi dikhega.
:::

6. Do bills ko ek share kyun nahi banate?

:::answer
**Jawab:** History gayab ho jati hai. Version one ek bill 300 hai.

1. 300 ko alag rakho.
2. 200 ko version two kaho.
3. Sum 500 mat banao.
4. Tax bhi mat jodo.

**Edges:** 18 percent se 354 banana silent multiply hai.
:::

## Assignment

300 ko 3 se divide karke share 100 print karo. A paid 300, B owes A 100, aur C owes A 100 alag lines mein likho. Phir 100 ko 3 se divide karke share 33 remainder 1 dikhao. 1 ko kisi ke upar chup chap mat daalna. Zero people pe divide mat karna. Keyboard se mat padho. Public class file jaisi ho. Yeh PhonePe ka bill nahi hai.

## Q&A

:::qa
300 ka equal split kya hai?
---
300 / 3 = 100, remainder 0. A ne 300 pay kiye. B owes A 100. C owes A 100. A ka net plus 200 hai.

A owes A nahi likhte. Balances ka sum 0 hona chahiye. Yeh PhonePe ka receipt nahi hai.
:::

:::qa
100 teen pe equal kyun nahi hai?
---
100 / 3 = 33 aur remainder 1. 33 * 3 = 99, ek rupaya short. Isliye line share 33 remainder 1 hai.

Remainder dikhao, assign mat karo. Equal ka naam tab jab remainder 0 ho. 1 ko chup chap drop mat karo.
:::

:::qa
Zero people pe divide kyun nahi karte?
---
300 / 0 crash hai. settle people <= 0 pe no people return karta hai. Negative count bhi yahi guard hai.

Happy path 3 hai. Crash ko trace mein mat laao. Pehle count, phir divide.
:::

:::qa
Net 200 kahan se aata hai?
---
A ne 300 diye aur apna share 100 ghata. 200 bacha, jo B aur C ke 100 plus 100 se match karta hai.

Agar net 300 bolo to sum zero nahi rahega. Apna share hamesha ghatao.
:::

:::qa
Remainder assign ka rule kya hai?
---
Version one mein koi rule nahi. 1 dikhta hai, kisi ko nahi milta. Payer ko ya pehle friend ko dena version two hai aur use bolna padega.

Chhupa hua assign interviewer ko nahi dikhega. Show, then stop.
:::

:::qa
Do bills aur tax is trace mein kyun nahi?
---
Ek event 300 hai. 200 jodkar 500 banana history mitaata hai. 18 percent se 354 banana source ke bina multiply hai.

PhonePe GST guess nahi hai. Ek bill perfect rakho. Map tab jab doosra event aaye aur purana bache.
:::

