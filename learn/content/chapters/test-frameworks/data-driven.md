---
title: "Data-Driven Tests"
slug: data-driven
section: test-frameworks
description: "Ek loop teen cases print karta hai: 100, 0, aur 10. Beech wala fail bhi loop ko nahi rokta."
tags: [parameterized, data, junit]
---

## Introduction

Data-driven test ek method hai aur kai rows. DataLoop teen cases print karta hai: case 1 pass 100, case 2 pass 0, case 3 pass 10. Yeh 25 guna 4, 10 guna 0, aur 5 guna 2 hain. DataFail unhi teen slots mein beech ko todta hai: case 2 fail expected 0 actual 9, aur loop case 3 tak chalta hai. Dono concept-model hain kyunki @ParameterizedTest jar nahi hai. Zomato ke teen totals classroom hain. Koi framework start nahi hota. Teen rows isliye hain taaki ek number se loop na samjho.

Fresher teen methods copy karta hai. Teen baar wahi assert, teen baar wahi bug. Loop ek jagah assert rakhta hai. Row badalti hai. Zomato jaisi list lambi hoti hai. Aap teen se rule seekhte ho. UI data-driven chapter ne cities dikhayi thi. Yahan numbers hain, wahi idea. Fail hone pe loop nahi rukta is model mein, taaki teeno lines dikhein. Real JUnit pehla assert pe ruk sakta hai. Aap farq note karo. Yahan teen lines zaroori hain.

## 1. Teen passes

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Teen passes
subtitle: Jaise Zomato 100 0 10 dikhaye
nodes: One | Two | Three | Index
captions: 100 | 0 | 10 | i
pill: ok | focus
step: 1. One | case 1 pass 100. | focus: 0
step: 2. Two | case 2 pass 0. | focus: 1
step: 3. Three | case 3 pass 10. | focus: 2
step: 4. Index | i se case number banta hai. | focus: 3
:::

### 1.1 Loop

:::steps
title: Loop
subtitle: Jaise Zomato aur Loop
nodes: One | Two | Three | Index
captions: 100 | 0 | 10 | i
pill: ok | focus
step: 1. One | case 1 pass 100. | focus: 0
step: 2. Two | case 2 pass 0. | focus: 1
step: 3. Three | case 3 pass 10. | focus: 2
step: 4. Index | i se case number banta hai. | focus: 3
:::

DataLoop teen arrays rakhta hai: price, qty, expected. Index same hai. actual price guna qty hai. Match pe pass aur number. Zomato total 100 pehli row hai, 25 aur 4. Zero qty dusri row hai, total 0, jo valid hai jab rule zero allow kare. Teesri 5 guna 2 = 10. Teen cases ek for loop mein hain. Aap array sort mat karo. Order output ka hissa hai. Parameterized test yahi karta, rows table se. Yahan table array hai. Concept-model comment hai kyunki annotation nahi hai.

Case number 1 se shuru hota hai, index 0 se nahi, kyunki reader 1 samajhta hai. i+1 print hota hai. Zomato ke tester ko case 0 ajeeb lagega. Aap 1 rakhte ho. Teen rows kam hain aur kaafi hain. Chaarvi row nayi class mein. Purani teen lines locked hain. Agar aap 7 add karoge to expected file toot jayegi. Mat add karo. Nayi class, naya output, teen se zyada tab jab aap khud match kar sako.

Teen cases ek loop mein hain. 25*4=100, 10*0=0, 5*2=10. Parameterized test ka model hai.

```java DataLoop.java run
public class DataLoop {
    public static void main(String[] args) {
        // concept-model
        int[] price = {25, 10, 5};
        int[] qty = {4, 0, 2};
        int[] expected = {100, 0, 10};
        for (int i = 0; i < price.length; i++) {
            int actual = price[i] * qty[i];
            if (actual == expected[i]) {
                System.out.println("case " + (i + 1) + " pass " + actual);
            } else {
                System.out.println("case " + (i + 1) + " fail " + actual);
            }
        }
    }
}
```

**Expected output**

```output
case 1 pass 100
case 2 pass 0
case 3 pass 10
```

### 1.2 Beech ka fail

:::steps
title: Beech ka fail
subtitle: Jaise Zomato aur Beech ka fail
nodes: First | Mid | Last | Go
captions: pass | 9 | pass | on
pill: ok | focus
step: 1. First | case 1 pass. | focus: 0
step: 2. Mid | case 2 fail expected 0 actual 9. | focus: 1
step: 3. Last | case 3 pass. | focus: 2
step: 4. Go | Loop teesre tak jaata hai. | focus: 3
:::

DataFail actual 100, 9, 10 rakhta hai aur expected 100, 0, 10. Beech galat hai. Line fail expected 0 actual 9 hai. Loop return nahi karta. Teesra pass dikhta hai. Zomato ki list mein ek galat row baaki ko chhupa nahi deni chahiye. Aap count 2 pass 1 fail likh sakte ho. Sirf pehla fail dikhana jhooth hai. Yahan pehla pass hai aur doosra fail, teesra pass. Report teeno lines rakhe. Real JUnit ek assert pe rukega agar aap ek method mein assert lagao. Is model mein har row apni line hai, isliye aage badhta hai. Farq yaad rakho.

9 kahan se aaya, yeh bug ka sawal hai. Expected 0 tha, qty 0. Actual 9 matlab koi aur factor. Zomato total mein extra item ho sakta hai classroom story mein. Aap message se shuru karte ho. Sirf case 2 fail kaafi nahi. expected aur actual hain. Assertions chapter ka format yahi hai. Aap use loop mein le aaye. Naya shabd nahi. Wahi fail line. Teen cases, ek format.

Teen cases mein beech wala fail hai. Loop rukta nahi. Expected aur actual line mein hain.

```java DataFail.java run
public class DataFail {
    public static void main(String[] args) {
        // concept-model
        int[] actual = {100, 9, 10};
        int[] expected = {100, 0, 10};
        for (int i = 0; i < actual.length; i++) {
            if (actual[i] == expected[i]) {
                System.out.println("case " + (i + 1) + " pass");
            } else {
                System.out.println("case " + (i + 1) + " fail expected " + expected[i] + " actual " + actual[i]);
            }
        }
    }
}
```

**Expected output**

```output
case 1 pass
case 2 fail expected 0 actual 9
case 3 pass
```

## 2. Ek method

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Ek method
subtitle: Jaise Zomato rows alag dikhaye
nodes: Once | Rows | Bug | Name
captions: assert | three | one | case
pill: ok | focus
step: 1. Once | Assert ek jagah hai. | focus: 0
step: 2. Rows | Teen rows data hain. | focus: 1
step: 3. Bug | Ek bug teen methods mein nahi. | focus: 2
step: 4. Name | case number naam hai. | focus: 3
:::

### 2.1 Copy mat karo

:::steps
title: Copy mat karo
subtitle: Jaise Zomato aur Copy mat karo
nodes: Once | Rows | Bug | Name
captions: assert | three | one | case
pill: ok | focus
step: 1. Once | Assert ek jagah hai. | focus: 0
step: 2. Rows | Teen rows data hain. | focus: 1
step: 3. Bug | Ek bug teen methods mein nahi. | focus: 2
step: 4. Name | case number naam hai. | focus: 3
:::

Teen methods likhoge to multiply ka bug teen jagah fix hoga. Loop mein ek jagah. Zomato ke sau items hon to copy impossible hai. Teen rows se aap yeh mehsoos karte ho. Data alag array mein hai, logic loop mein. Framework ke data folder yahi idea tha. Yahan array us folder ka model hai. Annotation @CsvSource hota. Aap use likhte nahi kyunki import tootega. Comment concept-model kaafi hai. Interview mein bolo: one method, three rows, I did not import JUnit.

Row ka shape same rakho. price, qty, expected. Chaarva column tab jab har row use kare. Zomato city naam tab jab UI test ho. Yahan number test hai. Shape mix mat karo. Ek row mein string aur doosri mein int, loop tootega. Sample teeno int hain. Aap assignment mein string city tab jodna jab teenon rows pe ho. Aur expected lines badalna. Purane arrays mat chhedna.

### 2.2 Independent rows

:::steps
title: Independent rows
subtitle: Jaise Zomato aur Independent rows
nodes: Own | No | Order | Fresh
captions: data | share | fixed | row
pill: ok | focus
step: 1. Own | Har row apna expected laati hai. | focus: 0
step: 2. No | Row doosri row ka total nahi padhti. | focus: 1
step: 3. Order | Order output ke liye fixed hai. | focus: 2
step: 4. Fresh | Shared total flaky hai. | focus: 3
:::

Row 2 ko row 1 ke 100 ki zaroorat nahi. Woh apna 0 expect karti hai. Zomato ke do orders ek cart share na karen. Yahi independence hai. Agar aap running total rakho to order badalte hi assert tootega. Sample mein running total nahi hai. Har actual sirf us row ke price aur qty se banta hai. Parallel chapter iske baad aayega. Shared total wahan aur tez tootega. Abhi sequential mein bhi mat share karo.

Fixed order ka matlab rows ek doosre pe depend karti hain, yeh nahi. Matlab output file stable hai. Zomato list user ke hisaab se sort ho sakti hai. Classroom array nahi hoti. Aap sort tab karo jab test sort ka ho. Yahan test multiply ka hai. Sort chupake mat karo. DataFail ka beech wala index 1 hai. Use hataoge to case numbers badlenge. Locked rakho.

## 3. Kitni rows

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Kitni rows
subtitle: Jaise Zomato teen kaafi dikhaye
nodes: Happy | Zero | Small | Stop
captions: 100 | 0 | 10 | enough
pill: ok | focus
step: 1. Happy | 100 happy path hai. | focus: 0
step: 2. Zero | 0 boundary hai. | focus: 1
step: 3. Small | 10 doosra happy hai. | focus: 2
step: 4. Stop | Teen se aage tab jab naya class ho. | focus: 3
:::

### 3.1 Representatives

:::steps
title: Representatives
subtitle: Jaise Zomato aur Representatives
nodes: Happy | Zero | Small | Stop
captions: 100 | 0 | 10 | enough
pill: ok | focus
step: 1. Happy | 100 happy path hai. | focus: 0
step: 2. Zero | 0 boundary hai. | focus: 1
step: 3. Small | 10 doosra happy hai. | focus: 2
step: 4. Stop | Teen se aage tab jab naya class ho. | focus: 3
:::

Teen rows teen sawal hain: normal multiply, zero qty, chhota multiply. Zomato ke har dish ka row nahi chahiye. Equivalence: ek representative. 25 aur 4 normal class hai. 0 alag class hai kyunki total 0 hota hai. 5 aur 2 wahi normal class ka doosra sample hai, loop dikhane ke liye, naya rule nahi. Aap chaarva normal row se kuch naya nahi seekhte. Isliye teen. Homework mein naya rule ho to nayi row, nayi class. Purani teen mat badhana.

Negative qty is loop mein nahi hai. Woh throw wala case hai, assertions chapter mein. Use data row mat banao jab tak expected throw na ho. Zomato qty -1 alag test hai. Mix karoge to loop ka pass throw ko chhupa dega. Alag method. Data-driven tab jab expected value ek hi type ka ho. Kabhi number kabhi exception, woh do tests hain. Sample teeno numbers hain. Saaf hai.

### 3.2 Report

:::steps
title: Report
subtitle: Jaise Zomato aur Report
nodes: Lines | Count | Mid | All
captions: three | 2 1 | show | keep
pill: ok | focus
step: 1. Lines | Har case ki line. | focus: 0
step: 2. Count | 2 pass 1 fail likho. | focus: 1
step: 3. Mid | Beech wala fail chhupao mat. | focus: 2
step: 4. All | Teeno lines rakho. | focus: 3
:::

DataFail ki report 2 pass aur 1 fail hai. Sirf fail dikhana scope chhupata hai. Zomato ke dashboard mein bhi teeno hone chahiye. Aap dashboard claim nahi karte. Aap teen lines gin te ho. case 2 ka expected aur actual likho. Build lesson-42 notebook mein. Program build print nahi karta. Aap jodte ho. Percent 66 mat likho bina count ke. Count pehle. Do aur ek seedha hai.

Agar runner pehle fail pe ruke to aap case 3 ka result nahi jaante. Note likho: model continued, real runner may stop. Yeh honesty hai. Zomato ke JUnit run mein case 3 skip ho sakta hai. Use pass mat samajhna. Skip alag hai. Is model mein skip nahi, pass hai, kyunki loop chalta hai. Dono duniya alag hain. Comment mein farq likho jab aap real runner pe jao. Abhi model ki teen lines sach hain.

## 4. Parallel se pehle

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Parallel se pehle
subtitle: Jaise Zomato rows share mat karo dikhaye
nodes: Two | Store | Print | No
captions: results | first | fixed | race
pill: ok | focus
step: 1. Two | Do results honge. | focus: 0
step: 2. Store | Pehle store. | focus: 1
step: 3. Print | Phir fixed order. | focus: 2
step: 4. No | Thread nahi. | focus: 3
:::

### 4.1 Agle chapter ka join

:::steps
title: Agle chapter ka join
subtitle: Jaise Zomato aur Agle chapter ka join
nodes: Two | Store | Print | No
captions: results | first | fixed | race
pill: ok | focus
step: 1. Two | Do results honge. | focus: 0
step: 2. Store | Pehle store. | focus: 1
step: 3. Print | Phir fixed order. | focus: 2
step: 4. No | Thread nahi. | focus: 3
:::

Agle chapter mein do results join honge fixed order mein. Data rows yahan teen hain aur sequential hain. Parallel unhe ek saath chala sakta hai. Shared array kharab ho jayega. Zomato ke do orders ek list mein likhte waqt lock chahiye. Aap abhi lock nahi seekh rahe. Aap seekh rahe ho ki model race nahi karega. Pehle teen lines stable. Phir do results ko array mein rakh kar print. Thread nahi. Yahi agla page hai.

Assignment: nayi class mein chaarva case 8 guna 2 = 16 pass, aur ek galat actual se fail line. Teen purane cases bhi rakho taaki loop chaar dikhe. concept-model. DataLoop.java mat badalna. Zomato dish ka naam mat jodna jab tak charon rows pe na ho. Output char lines. Case number 1 se. Expected aur actual fail pe likho.

### 4.2 Bolna

:::steps
title: Bolna
subtitle: Jaise Zomato aur Bolna
nodes: One | Three | Mid | Jar
captions: method | rows | fail | none
pill: ok | focus
step: 1. One | Ek method. | focus: 0
step: 2. Three | Teen rows. | focus: 1
step: 3. Mid | Beech fail, loop aage. | focus: 2
step: 4. Jar | JUnit import nahi. | focus: 3
:::

Ek minute: one method, three rows, 100 then 0 then 10. The middle fail is expected 0 actual 9 and the loop still prints case 3. I did not import ParameterizedTest. Zomato is the story. Phir DataLoop ki teen lines dikhao. Itna kaafi hai. Annotation ka syntax mat ratto. Loop dikhao.

Teen cases yaad rehni chahiye bina file khole. 100, 0, aur 10. Aur beech ka 9, expected 0 actual 9. Yahi is chapter ka dil hai. Zomato ke sau rows baad mein aayenge. Aaj teen representatives kaafi hain. Parallel agla hai, race ke bina, fixed order ke saath. Aap taiyar ho kyunki loop aur fail line dono aapke muh mein hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: One method runs three cases. | Ek method teen cases chalata hai.
line: The cases are 100, 0, and 10. | Cases 100, 0, aur 10 hain.
line: The middle fail does not stop the loop in this model. | Is model mein beech ka fail loop nahi rokta.
line: I did not import a parameterized test annotation. | Maine parameterized annotation import nahi kiya.
line: Each row brings its own expected result. | Har row apna expected laati hai.
line: A real runner may stop. This model continues. | Real runner ruk sakta hai. Yeh model aage badhta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen passes.** DataLoop teen arrays rakhta hai: price, qty, expected. Index same hai. actual price guna qty hai. Match pe pass aur number. Zomato total 100 pehli row hai, 25 aur 4. Zero qty dusri row hai, total 0, jo valid hai jab rule zero allow kare. Teesri 5 guna 2 = 10. Teen cases ek for loop mein hain. Aap array sort mat karo. Order output ka hissa hai. Parameterized test yahi karta, rows table se. Yahan table array hai. Concept-model comment hai kyunki annotation nahi hai.
- **2. Ek method.** Teen methods likhoge to multiply ka bug teen jagah fix hoga. Loop mein ek jagah. Zomato ke sau items hon to copy impossible hai. Teen rows se aap yeh mehsoos karte ho. Data alag array mein hai, logic loop mein. Framework ke data folder yahi idea tha. Yahan array us folder ka model hai. Annotation @CsvSource hota. Aap use likhte nahi kyunki import tootega. Comment concept-model kaafi hai. Interview mein bolo: one method, three rows, I did not import JUnit.
- **3. Kitni rows.** Teen rows teen sawal hain: normal multiply, zero qty, chhota multiply. Zomato ke har dish ka row nahi chahiye. Equivalence: ek representative. 25 aur 4 normal class hai. 0 alag class hai kyunki total 0 hota hai. 5 aur 2 wahi normal class ka doosra sample hai, loop dikhane ke liye, naya rule nahi. Aap chaarva normal row se kuch naya nahi seekhte. Isliye teen. Homework mein naya rule ho to nayi row, nayi class. Purani teen mat badhana.
- **4. Parallel se pehle.** Agle chapter mein do results join honge fixed order mein. Data rows yahan teen hain aur sequential hain. Parallel unhe ek saath chala sakta hai. Shared array kharab ho jayega. Zomato ke do orders ek list mein likhte waqt lock chahiye. Aap abhi lock nahi seekh rahe. Aap seekh rahe ho ki model race nahi karega. Pehle teen lines stable. Phir do results ko array mein rakh kar print. Thread nahi. Yahi agla page hai.

## Practice Questions

1. DataLoop ki teen lines kya hain?

:::answer
**Jawab:** case 1 pass 100, case 2 pass 0, case 3 pass 10.

1. 25*4, 10*0, 5*2.
2. Ek loop hai.
3. Case number 1 se hai.
4. Annotation nahi hai.

**Edges:** Zomato ka menu nahi hai.
:::

2. DataFail beech mein kya karta hai?

:::answer
**Jawab:** case 2 fail expected 0 actual 9. case 3 phir bhi pass.

1. Loop return nahi karta.
2. Count 2 pass 1 fail.
3. Sirf pehla fail jhooth hai.
4. Real runner ruk sakta hai.

**Edges:** Model continued likho jab farq ho.
:::

3. Teen methods ki jagah loop kyun?

:::answer
**Jawab:** Bug ek jagah fix hota hai. Sau rows copy nahi hoti.

1. Data array mein hai.
2. Logic loop mein hai.
3. CsvSource import nahi karte.
4. Shape same rakho.

**Edges:** Ek row string aur ek int mat milao.
:::

4. Rows independent kaise hain?

:::answer
**Jawab:** Har actual sirf us row ke price aur qty se banta hai. Running total nahi.

1. Row 2 ko 100 nahi chahiye.
2. Share parallel mein tez tootega.
3. Order output ke liye fixed hai.
4. Sort tab jab test sort ka ho.

**Edges:** Do orders ek cart share na karen.
:::

5. Negative qty is loop mein kyun nahi?

:::answer
**Jawab:** Woh throw case hai. Expected type alag hai. Do tests.

1. Sample teeno numbers hain.
2. 0 valid total hai.
3. -1 alag method.
4. Mix throw ko chhupa dega.

**Edges:** Data-driven tab jab type same ho.
:::

6. Kitni rows kaafi hain?

:::answer
**Jawab:** Teen: normal, zero, aur loop dikhane wala doosra normal. Naya rule ho to nayi class.

1. Har dish ka row nahi.
2. Equivalence representative hai.
3. Purani teen mat badhana.
4. Percent bina count ke nahi.

**Edges:** 2 pass 1 fail seedha hai.
:::

## Assignment

Nayi class mein chaar cases: purane teen aur 8*2=16 pass, plus ek galat actual ki fail line jisme expected aur actual hon. concept-model. DataLoop.java mat badalna. Zomato dish tabhi jodna jab charon rows pe ho. Case number 1 se. Char ya paanch lines.

## Q&A

:::qa
Data-driven test kya hai?
---
Ek method, kai rows. Teen cases 100, 0, aur 10 ek loop mein hain. Beech ka fail loop nahi rokta is model mein.

ParameterizedTest import nahi hai. Zomato menu nahi hai. Annotation ki jagah array hai.
:::

:::qa
Loop pehli fail pe kyun nahi rukta?
---
Taaki teeno lines dikhein. Count 2 pass 1 fail ho sake. Sirf ek fail scope chhupata hai.

Real JUnit ruk sakta hai. Note likho model continued. Skip ko pass mat samjho.
:::

:::qa
Teen methods se loop better kyun hai?
---
Bug ek jagah fix hota hai. Sau rows copy nahi hoti. Data array mein, logic loop mein.

Shape same rakho. CsvSource yahan import nahi hota.
:::

:::qa
Rows independent kaise rehti hain?
---
Har actual sirf us row ke numbers se banta hai. Running total nahi. Do orders ek cart share nahi karte.

Order output ke liye fixed hai, dependency ke liye nahi. Sort chupake mat karo.
:::

:::qa
Negative qty loop mein kyun nahi hai?
---
Expected type alag hai, throw. Numbers wale loop mein exception mix mat karo.

0 valid total hai. -1 alag method hai. Sample teeno ints hain.
:::

:::qa
Kitni rows kaafi hain?
---
Teen: normal, zero, aur loop dikhane wala doosra normal. Har dish nahi. Naya rule nayi class.

Equivalence yahan hai. Percent bina 2 aur 1 ke nahi.
:::

