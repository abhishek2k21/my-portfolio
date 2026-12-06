---
title: "Equivalence Partitioning"
slug: equivalence-partition
section: testing-basics
description: "Equivalence class un inputs ka set hai jinhe rule ek jaisa treat kare. Ek representative kaafi hota hai."
tags: [equivalence, partition, classes]
---

## Introduction

Equivalence class un inputs ka set hota hai jinhe rule ek jaisa treat kare. Ek value us set ka representative hoti hai, isliye aap set ka har member nahi chalate. Partition ka matlab hai inputs ko aise groups mein baantna ki groups overlap na karen. Lesson amount 100 se 5000 tak valid hai, dono ends included. 99 below class hai, 100 se 5000 valid class hai, 5001 above class hai. Yeh PhonePe ka wallet limit nahi hai. Yeh classroom assumption hai. Boundary us class ka edge hai. Class us edge ke peeche ka poora set hai.

Fresher aksar valid class se ek value le leta hai aur invalid side bhool jaata hai. Invalid class bhi ek class hai. Too small ek class hai, too big doosri. Type mismatch teesri ho sakti hai, jaise amount ki jagah text. Unhe valid class ke saath ek row mein mat milao. Program AmountClass har number ko exactly ek bucket deta hai: below, valid, ya above. RepSample har bucket se ek representative nikalta hai: 50, 2550, aur 5050. Dono programs asli Java hain, network ke bina. Output fixed hai.

## 1. Groups jo overlap na karen

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Groups jo overlap na karen
subtitle: Jaise PhonePe teen classes dikhaye dikhaye
nodes: Below | Valid | Above | One
captions: 99 | 100 | 5001 | only
pill: ok | focus
step: 1. Below | 99 se neeche too small class hai. | focus: 0
step: 2. Valid | 100 se 5000 valid class hai. | focus: 1
step: 3. Above | 5001 se upar too big class hai. | focus: 2
step: 4. One | Ek value ek hi bucket mein hoti hai. | focus: 3
:::

### 1.1 Teen buckets

:::steps
title: Teen buckets
subtitle: Jaise PhonePe aur Teen buckets
nodes: Below | Valid | Above | One
captions: 99 | 100 | 5001 | only
pill: ok | focus
step: 1. Below | 99 se neeche too small class hai. | focus: 0
step: 2. Valid | 100 se 5000 valid class hai. | focus: 1
step: 3. Above | 5001 se upar too big class hai. | focus: 2
step: 4. One | Ek value ek hi bucket mein hoti hai. | focus: 3
:::

Partition tab sahi hai jab aap kisi bhi input ko ek hi class mein rakh sako. 100 valid hai, below nahi, kyunki lesson range closed hai. 5000 bhi valid hai. 5001 above hai. Agar aapka table 100 ko below aur valid dono mein dikhaye to partition toota hai. Program yahi check karta hai: pehle less than 100, phir greater than 5000, bacha hua valid. Order matter karta hai. Agar aap pehle valid check karo aur condition galat ho to edges do bucket mein gir sakte hain. Isliye code mein exclusive checks pehle aate hain aur valid last mein rehta hai.

Class ka naam behaviour se rakho, number se nahi. 'below' batata hai rule kya karega: reject as too small. '99' sirf ek sample hai. Kal range badlegi to 99 valid ban sakta hai aur class ka naam phir bhi below rahega, bas uska representative badlega. PhonePe jaisi payment screen amount reject kar sakti hai, yahan aap asli limit claim nahi karte. Aap teen names likhte ho aur har name ka ek expected message: too small, accepted, too big. Message requirement se aana chahiye. Na ho to analysis question likho. Class tab bhi banti hai jab message ka exact text baad mein aaye.

### 1.2 Invalid bhi class hai

:::steps
title: Invalid bhi class hai
subtitle: Jaise PhonePe aur Invalid bhi class hai
nodes: Small | Big | Type | Empty
captions: low | high | text | blank
pill: ok | focus
step: 1. Small | Too small ek invalid class hai. | focus: 0
step: 2. Big | Too big doosri invalid class hai. | focus: 1
step: 3. Type | Text teesri class ho sakti hai. | focus: 2
step: 4. Empty | Khali field chauthi class ho sakti hai. | focus: 3
:::

Invalid side ko ek hi 'negative' bucket mat banao. Too small aur too big ka message alag hota hai. Text 'abc' number hi nahi hai, isliye uska message type error ho sakta hai. Khali field required error ho sakta hai. Char classes, char representatives. Agar aap sirf 'bad input' likhoge to fail yeh nahi batayega kaun sa rule chala. Lesson mein numeric program sirf teen numeric buckets dikhata hai. Type aur empty ko aap table mein haath se alag rakho, kyunki woh integers nahi hain aur AmountClass unhe compile time pe number maanti hai. Alag case, alag data type.

Ek class ke andar doosra rule chhupa ho to partition ko todna padta hai. Maan lo valid amount 100 se 5000 hai, lekin 1000 se upar extra confirmation chahiye. Tab 100 se 1000 aur 1001 se 5000 alag classes hain, kyunki system unhe ek jaisa treat nahi karta. Representative bhi alag honge. Aap requirement padh kar yeh split karte ho, guess se nahi. Agar confirmation ka rule likha nahi hai to ek class kaafi hai. Extra rows tab likho jab behaviour badle. Yahi equivalence ka dil hai: same treatment, same class. Alag treatment, alag class.

## 2. Representative

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Representative
subtitle: Jaise PhonePe ek value poori class ke liye dikhaye
nodes: 99 | 100 | 2500 | 5001
captions: below | edge | middle | above
pill: ok | focus
step: 1. 99 | 99 below print hota hai. | focus: 0
step: 2. 100 | 100 valid print hota hai. | focus: 1
step: 3. 2500 | 2500 valid print hota hai. | focus: 2
step: 4. 5001 | 5001 above print hota hai. | focus: 3
:::

### 2.1 AmountClass

:::steps
title: AmountClass
subtitle: Jaise PhonePe aur AmountClass
nodes: 99 | 100 | 2500 | 5001
captions: below | edge | middle | above
pill: ok | focus
step: 1. 99 | 99 below print hota hai. | focus: 0
step: 2. 100 | 100 valid print hota hai. | focus: 1
step: 3. 2500 | 2500 valid print hota hai. | focus: 2
step: 4. 5001 | 5001 above print hota hai. | focus: 3
:::

AmountClass paanch values print karta hai: 99 below, 100 valid, 2500 valid, 5000 valid, 5001 above. 100 aur 5000 isliye hain taaki closed ends valid bucket mein dikhen. 2500 beech ka representative hai. 99 aur 5001 invalid representatives hain jo edge ke bahar hain. Aap output ko apne table se match karo. Agar aapne 100 ko below likha hai to ya to aapka range open hai ya table galat hai. Lesson closed hai, isliye 100 valid hai. Program comment batata hai ki bounds classroom hain. Koi HTTP call nahi hoti. Method bucket sirf if statements hai.

Is program ko boundary program se compare karo. BoundaryCheck included aur excluded bolta hai. AmountClass below, valid, aur above bolta hai. Dono same range family ke hain, shabd alag hain. Included valid class ka hissa hai. Excluded below ya above class ka hissa hai. Aap dono shabdon ko map kar sakte ho. Interview mein bolo: partitioning chooses the classes, boundary analysis chooses the edges of those classes. Ek bina doosre ke adhoora suite hai. Sirf 2500 chalana valid class ko represent karta hai aur edges ko nahi. Sirf 100 chalana edge ko represent karta hai aur beech ke behaviour ko assume karta hai.

Yeh program har amount ko ek hi equivalence class mein daalta hai: below, valid, ya above. Range lesson ke liye hai.

```java AmountClass.java run
public class AmountClass {
    static String bucket(int amount) {
        if (amount < 100) {
            return "below";
        }
        if (amount > 5000) {
            return "above";
        }
        return "valid";
    }

    public static void main(String[] args) {
        // One value stands for its class. Bounds are a classroom assumption.
        int[] values = {99, 100, 2500, 5000, 5001};
        for (int value : values) {
            System.out.println(value + " " + bucket(value));
        }
    }
}
```

**Expected output**

```output
99 below
100 valid
2500 valid
5000 valid
5001 above
```

### 2.2 RepSample

:::steps
title: RepSample
subtitle: Jaise PhonePe aur RepSample
nodes: Below | Middle | Above | Math
captions: 50 | 2550 | 5050 | formula
pill: ok | focus
step: 1. Below | Below ka representative 50 hai. | focus: 0
step: 2. Middle | Valid ka representative 2550 hai. | focus: 1
step: 3. Above | Above ka representative 5050 hai. | focus: 2
step: 4. Math | Numbers bounds se compute hote hain. | focus: 3
:::

RepSample class ke naam se number nikalta hai. Below ke liye woh 100 minus 50 karta hai, yaani 50. Valid ke liye woh 100 aur 5000 ka average leta hai, yaani 2550. Above ke liye woh 5000 plus 50 karta hai, yaani 5050. Yeh numbers ratte nahi hain. Yeh formula hain. Range badlo to representatives badlenge aur class names nahi. Isliye aap interview mein pehle bounds likho, phir ek andar ka number. 50 too-small class ka safe member hai kyunki woh edge 99 se door hai aur phir bhi same treatment expect karta hai. 99 boundary ke zyada kareeb hai, use edge case mein rakho.

Representative choose karte waqt random mat lo. Random kal doosra number dega aur test deterministic nahi rahega. Formula ya ek likha hua sample rakho. 2550 isliye theek hai kyunki woh valid range ke beech mein hai, kisi hidden rule ke kagar pe nahi, jab tak requirement extra confirmation na kahe. Agar 1000 pe behaviour badalta hai to 2550 galat class mein chala jayega aur aapko split karna hoga. Program abhi ek valid class maanta hai. Aap comment padh kar yeh yaad rakho. PhonePe ka naam sirf itna kehta hai ki ek payment field aise classes rakh sakti hai. Numbers lesson ke hain.

Har class se ek representative nikalta hai. Below, valid, aur above alag input hain. Beech ki value class ka sample hai.

```java RepSample.java run
public class RepSample {
    static int rep(String bucket) {
        if (bucket.equals("below")) {
            return 100 - 50;
        }
        if (bucket.equals("valid")) {
            return (100 + 5000) / 2;
        }
        return 5000 + 50;
    }

    public static void main(String[] args) {
        // Representatives are computed from the same lesson bounds.
        String[] names = {"below", "valid", "above"};
        for (String name : names) {
            System.out.println(name + " " + rep(name));
        }
    }
}
```

**Expected output**

```output
below 50
valid 2550
above 5050
```

## 3. Class aur edge saath

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Class aur edge saath
subtitle: Jaise PhonePe pehle class phir edge dikhaye
nodes: Read | Split | Pick | Edge
captions: rule | groups | one | neighbour
pill: ok | focus
step: 1. Read | Rule ke treatments gino. | focus: 0
step: 2. Split | Har treatment ki ek class banao. | focus: 1
step: 3. Pick | Har class se ek representative lo. | focus: 2
step: 4. Edge | Jahan class badle wahan boundary likho. | focus: 3
:::

### 3.1 Order of work

:::steps
title: Order of work
subtitle: Jaise PhonePe aur Order of work
nodes: Read | Split | Pick | Edge
captions: rule | groups | one | neighbour
pill: ok | focus
step: 1. Read | Rule ke treatments gino. | focus: 0
step: 2. Split | Har treatment ki ek class banao. | focus: 1
step: 3. Pick | Har class se ek representative lo. | focus: 2
step: 4. Edge | Jahan class badle wahan boundary likho. | focus: 3
:::

Kaam ka order yeh rakho. Pehle requirement mein alag treatments dhoondo: reject small, accept, reject big. Phir har treatment ki class. Phir har class se ek representative jo edge se thoda andar ho. Phir jahan class badalti hai wahan boundary values. Valid class ke representatives 2550 jaise hain. Boundaries 100 aur 5000 hain, aur unke bahar 99 aur 5001. Aap 99 ko representative bhi keh sakte ho below class ka, lekin woh edge ke itna kareeb hai ki use boundary list mein rakhna saaf hai. 50 ko representative rakho aur 99 ko edge rakho. Dono rows alag hain.

Suite mein duplicate na ho. Agar 100 boundary case mein hai aur valid class ke representative mein bhi hai, to aap same input do baar chala rahe ho. Ek jagah rakho aur doosri jagah se hatao. Usually edge boundary case mein rehta hai aur representative beech mein. Is se count sach bolta hai. Report mein likho: 3 classes, 3 representatives, 4 edge values. Yeh lesson count hai. PhonePe ke production suite ka size yahan nahi hai. Aapka maksad itna hai ki aap explain kar sako kyun 2550 aur 100 dono chahiye, ek nahi.

### 3.2 Galat partition

:::steps
title: Galat partition
subtitle: Jaise PhonePe aur Galat partition
nodes: Overlap | Hole | Mix | Fix
captions: two | none | type | split
pill: ok | focus
step: 1. Overlap | 100 do classes mein hole to partition toota. | focus: 0
step: 2. Hole | Koi value bina class ke bachi to hole hai. | focus: 1
step: 3. Mix | abc ko numeric class mein mat daalo. | focus: 2
step: 4. Fix | Treatments dubara gino aur classes dubara banao. | focus: 3
:::

Do defects hote hain: overlap aur hole. Overlap mein ek value do classes mein hai, jaise 100 below bhi aur valid bhi. Hole mein koi value kisi class mein nahi, jaise aapne 5000 ko bhool kar range 4999 pe kaat di. Program hole nahi chhodta kyunki har int teen mein se ek bucket mein jaata hai. Aapka hand table hole chhod sakta hai. Use program ke paanch lines se check karo. 100 valid hona chahiye. 5000 valid hona chahiye. Agar table mein 5000 gayab hai to max edge uncovered hai. Partition complete tab hai jab har planned input ke liye ek class ho aur sirf ek.

Mix tab hota hai jab aap abc ko below bol do. Below numeric too-small hai. abc type class hai. Use alag expected do. Agar product dono pe same generic error dikhata hai, tab bhi classes alag rakh sakte ho jab tak aap yeh na likh do ki treatment sach mein same hai. Same message hona same treatment ka proof nahi, kabhi kabhi UI lazy hota hai. Requirement padho. Alag cause ho to alag class rakho aur message ko note karo ki woh shared hai. Is honesty se baad mein message sudhre to aapke cases pehle se sahi jagah hain.

## 4. Interview line

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Interview line
subtitle: Jaise PhonePe class phir edge bolo dikhaye
nodes: Define | Example | Rep | Edge
captions: words | range | one | four
pill: ok | focus
step: 1. Define | Class same treatment ka set hai. | focus: 0
step: 2. Example | Lesson range 100 se 5000 bolo. | focus: 1
step: 3. Rep | 50, 2550, 5050 representatives hain. | focus: 2
step: 4. Edge | 99, 100, 5000, 5001 edges hain. | focus: 3
:::

### 4.1 Do minute

:::steps
title: Do minute
subtitle: Jaise PhonePe aur Do minute
nodes: Define | Example | Rep | Edge
captions: words | range | one | four
pill: ok | focus
step: 1. Define | Class same treatment ka set hai. | focus: 0
step: 2. Example | Lesson range 100 se 5000 bolo. | focus: 1
step: 3. Rep | 50, 2550, 5050 representatives hain. | focus: 2
step: 4. Edge | 99, 100, 5000, 5001 edges hain. | focus: 3
:::

Interview mein pehle definition bolo, phir example, phir yeh ki numbers lesson hain. Definition: an equivalence class is a set of inputs the rule should treat the same way, so one value represents the set. Example: 100 to 5000 inclusive is valid. Representatives: 50, 2550, 5050. Edges: 99, 100, 5000, 5001. Phir ek line: I would also keep a separate class for text and for an empty field. Itna do minute mein aa jata hai. PhonePe ka internal slab yaad karke mat bolo. PhonePe ki public site UPI payments ka description deti hai. Board ke amount groups lesson hain, PhonePe ka slab nahi.

Agar interviewer range badal de, formula lagao. Nayi min aur nayi max likho, average nikaalo, bahar ka ek number nikaalo. Purane 2550 ko pakde mat raho. Yahi RepSample karta hai, bounds se compute karke. Aap haath se wahi kar sakte ho. Agar woh pooche kitne cases, to classes plus edges bolo, raw inputs ki sankhya nahi. Infinite integers ko aap representative se cover karte ho. Yeh jawab confidence deta hai kyunki aap infinite list ka waada nahi karte. Aap finite rows ka waada karte ho jinme har treatment ek baar aata hai.

### 4.2 Aaj ka table

:::steps
title: Aaj ka table
subtitle: Jaise PhonePe aur Aaj ka table
nodes: Name | Rep | Edge | Message
captions: class | inside | change | text
pill: ok | focus
step: 1. Name | Class ka behaviour naam likho. | focus: 0
step: 2. Rep | Ek andar ki value likho. | focus: 1
step: 3. Edge | Jahan class badle woh value likho. | focus: 2
step: 4. Message | Expected message ya question likho. | focus: 3
:::

Aaj ka table char columns ka hai: class name, representative, edge, message. Teen numeric rows aur do extra rows type aur empty ke liye. Message na ho to column mein 'question open' likho. Pass assume mat karo. Program ki lines numeric rows ka check hain. 50 below, 2550 valid, 5050 above. Edges alag column mein 99, 100, 5000, 5001. Is table ko aap agle decision-table chapter mein conditions ki tarah use kar sakte ho, lekin pehle classes saaf hon. Decision table tab kaam aati hai jab kai conditions ek saath action choose karen. Ek amount field pe abhi partition kaafi hai.

Chapter tab poora hai jab aap overlap aur hole ko ek minute mein dhoondh sako. Ek value do classes mein hai ya kisi mein nahi, yeh poocho. Phir representative ko edge se alag dikhao. Program chala kar output match karo. Agar aap range badalte ho to expected output bhi badlega, is page ka sample mat todna. Apni range alag class name se likho taaki BoundaryCheck aur AmountClass ke locked outputs safe rahein. Agle chapter mein login aur refund ke rules conditions ki table banenge. Wahan class ki jagah haan-naa conditions hongi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An equivalence class is a set of inputs with the same treatment. | Equivalence class same treatment wale inputs ka set hai.
line: One representative stands for the whole set. | Ek representative poore set ke liye kaafi hai.
line: One hundred is valid on the closed lesson range. | Closed lesson range pe 100 valid hai.
line: I keep text in its own class. | Text ki apni class hoti hai.
line: Overlap means one value sits in two classes. | Overlap ka matlab ek value do classes mein hai.
line: I compute the representative from the bounds. | Representative bounds se nikalta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Groups jo overlap na karen.** Partition tab sahi hai jab aap kisi bhi input ko ek hi class mein rakh sako. 100 valid hai, below nahi, kyunki lesson range closed hai. 5000 bhi valid hai. 5001 above hai. Agar aapka table 100 ko below aur valid dono mein dikhaye to partition toota hai. Program yahi check karta hai: pehle less than 100, phir greater than 5000, bacha hua valid. Order matter karta hai. Agar aap pehle valid check karo aur condition galat ho to edges do bucket mein gir sakte hain. Isliye code mein exclusive checks pehle aate hain aur valid last mein rehta hai.
- **2. Representative.** AmountClass paanch values print karta hai: 99 below, 100 valid, 2500 valid, 5000 valid, 5001 above. 100 aur 5000 isliye hain taaki closed ends valid bucket mein dikhen. 2500 beech ka representative hai. 99 aur 5001 invalid representatives hain jo edge ke bahar hain. Aap output ko apne table se match karo. Agar aapne 100 ko below likha hai to ya to aapka range open hai ya table galat hai. Lesson closed hai, isliye 100 valid hai. Program comment batata hai ki bounds classroom hain. Koi HTTP call nahi hoti. Method bucket sirf if statements hai.
- **3. Class aur edge saath.** Kaam ka order yeh rakho. Pehle requirement mein alag treatments dhoondo: reject small, accept, reject big. Phir har treatment ki class. Phir har class se ek representative jo edge se thoda andar ho. Phir jahan class badalti hai wahan boundary values. Valid class ke representatives 2550 jaise hain. Boundaries 100 aur 5000 hain, aur unke bahar 99 aur 5001. Aap 99 ko representative bhi keh sakte ho below class ka, lekin woh edge ke itna kareeb hai ki use boundary list mein rakhna saaf hai. 50 ko representative rakho aur 99 ko edge rakho. Dono rows alag hain.
- **4. Interview line.** Interview mein pehle definition bolo, phir example, phir yeh ki numbers lesson hain. Definition: an equivalence class is a set of inputs the rule should treat the same way, so one value represents the set. Example: 100 to 5000 inclusive is valid. Representatives: 50, 2550, 5050. Edges: 99, 100, 5000, 5001. Phir ek line: I would also keep a separate class for text and for an empty field. Itna do minute mein aa jata hai. PhonePe ka internal slab yaad karke mat bolo. PhonePe ki public site UPI payments ka description deti hai. Board ke amount groups lesson hain, PhonePe ka slab nahi.

## Practice Questions

1. Equivalence class ki definition kya hai?

:::answer
**Jawab:** Woh set jise rule ek jaisa treat kare. Ek representative us set ke liye kaafi hai.

1. Same treatment same class hai.
2. Alag treatment alag class hai.
3. Groups overlap nahi karte.
4. Edge alag se boundary case mein rehta hai.

**Edges:** Invalid side bhi classes mein banti hai, ek negative bucket mein nahi.
:::

2. 100 se 5000 inclusive pe 100 aur 5001 kis class mein hain?

:::answer
**Jawab:** 100 valid hai kyunki end included hai. 5001 above hai.

1. 99 below hai.
2. 5000 valid hai.
3. 2500 valid representative hai.
4. Program paanch lines print karta hai.

**Edges:** 100 ko below likhna closed lesson mein galat hai.
:::

3. RepSample 50, 2550, aur 5050 kaise nikalta hai?

:::answer
**Jawab:** 50 hai 100 minus 50. 2550 hai 100 aur 5000 ka average. 5050 hai 5000 plus 50.

1. Numbers formula se aate hain.
2. Range badle to representatives badalte hain.
3. Class names same reh sakte hain.
4. Random pick deterministic nahi hota.

**Edges:** 99 ko edge rakho aur 50 ko representative.
:::

4. Overlap aur hole mein kya farq hai?

:::answer
**Jawab:** Overlap mein ek value do classes mein hai. Hole mein ek value kisi class mein nahi.

1. 100 below aur valid dono mein ho to overlap hai.
2. 5000 gayab ho to hole hai.
3. Program har int ko ek bucket deta hai.
4. Hand table ko paanch lines se check karo.

**Edges:** Partition complete hai jab har input ki exactly ek class ho.
:::

5. abc ko below class mein kyun nahi rakhte?

:::answer
**Jawab:** Below numeric too-small hai. abc type class hai. Alag cause, alag expected.

1. Empty field required class ho sakti hai.
2. Same error text hamesha same treatment nahi hota.
3. Requirement padho.
4. Numeric program text input nahi leta.

**Edges:** Generic error dikhe to bhi classes alag reh sakti hain jab tak treatment same na likho.
:::

6. Class ke beech chhupa rule kab split maangta hai?

:::answer
**Jawab:** Jab treatment badle, jaise 1000 se upar extra confirmation. Tab do valid classes banengi.

1. Split requirement se karo.
2. Guess se extra rows mat banao.
3. Representatives alag honge.
4. Program abhi ek valid class maanta hai.

**Edges:** Confirmation ka rule na ho to ek valid class kaafi hai.
:::

## Assignment

Ek lesson range choose karo, jaise marks 40 se 75 inclusive. Teen classes ke naam, har ek ka representative, aur edges likho. Formula se number nikaalo, random se nahi. Type aur empty ke liye do extra rows likho. Phir AmountClass jaisa chhota program apni range pe likho, alag class name ke saath, jo below, valid, above print kare. Is page ke locked sample ko mat badalna.

## Q&A

:::qa
Partition aur boundary ek saath kaise use karte ho?
---
Pehle treatments se classes bante hain. Har class se ek representative liya jata hai jo edge se thoda andar ho. Phir jahan class badalti hai wahan boundary values likhi jaati hain.

Valid representative 2550 ho sakta hai aur edges 100 aur 5000. 99 aur 5001 bahar ke edges hain. Same input do jagah mat chalao. Report mein classes aur edges alag count karo.
:::

:::qa
Ek representative kaafi kyun hai?
---
Kyunki rule us set ko ek jaisa treat karta hai. 50 aur -1000 dono too small hon to dono ka message same hona chahiye. Doosra number nayi jaankari nahi deta jab tak overflow jaisa alag rule na ho.

Edge alag se chalta hai kyunki wahan treatment badalta hai. Representative beech mein rehta hai. Yahi split suite ko chhota aur useful rakhta hai.
:::

:::qa
Program overlap kaise rokta hai?
---
Bucket method pehle less than 100 check karta hai, phir greater than 5000, aur bacha hua valid hai. Ek value ek hi return tak pahunchti hai.

100 valid print hota hai, below nahi. 5000 valid print hota hai. Aapka table agar do bucket dikhaye to table ko program se theek karo. Order of checks matter karta hai.
:::

:::qa
Text input ko numeric class se alag kyun rakhte ho?
---
Cause alag hai. abc number nahi hai. Below ek chhota number hai. Expected message type error ho sakta hai, too small nahi.

Agar UI dono pe same generic text dikhaye tab bhi classes alag reh sakti hain jab tak requirement same treatment na kahe. AmountClass sirf ints leta hai, isliye text ka case alag likho.
:::

:::qa
Range badalne pe aap kya dobara compute karte ho?
---
Representatives aur edges. Class names tab tak same reh sakte hain jab tak treatments same hon. Average aur bahar ka number formula se aate hain.

Purane 2550 ko pakde rehna galat hai. RepSample bounds se compute karta hai. Apni nayi range ko nayi class file mein rakho taaki is page ka output na toote.
:::

:::qa
Kitne test cases ka waada interview mein karoge?
---
Itne jitni classes aur edges hon, infinite inputs jitne nahi. Har treatment ek baar aaye. Lesson mein teen numeric classes aur char edges kaafi discussion hain.

Type aur empty extra classes hain. Aap infinite list ka waada nahi karte. Aap finite rows ka waada karte ho jinhe koi kal bhi chala sake.
:::

