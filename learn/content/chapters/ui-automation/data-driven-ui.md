---
title: "Data-Driven UI"
slug: data-driven-ui
section: ui-automation
description: "Teen rows ek hi flow pe. Pune thali, Jaipur dal, Kochi fish. Khali dish fail. Browser nahi khulta."
tags: [data-driven, rows, ui]
---

## Introduction

Data-driven UI ka matlab hai ek flow, kai rows. Flow wahi rehta hai: search city, expect dish. Rows badalti hain. CityRows teen cases print karta hai: Pune thali pass, Jaipur dal pass, Kochi fish pass. RowFail beech mein khali dish pe fail Jaipur missing dish karta hai, aur Pune aur Kochi pass. Yeh Zomato ka private menu nahi hai. Yeh classroom table hai. Teen rows isliye hain taaki aap ek example se loop ko na samjho. Koi browser nahi khulta. Concept-model hai kyunki UI driver nahi hai. Order fixed hai.

Fresher har city ke liye naya test copy karta hai. Teen copies, teen jagah locator. Data row ek jagah honi chahiye, flow ek jagah. Framework ke data folder yahi kaam karta hai. Zomato jaisi list lambi hoti hai. Aap teen rows se rule seekhte ho. Khali dish alag expected hai, pass nahi. Use alag row mein rakho taaki fail ka naam city ke saath aaye. Report chapter ki line yahan lagti hai: har row ki apni line. Ek green bar teen rows ko chhupa dega.

## 1. Ek flow

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Ek flow
subtitle: Jaise Zomato city aur dish dikhaye
nodes: Pune | Jaipur | Kochi | Order
captions: thali | dal | fish | fixed
pill: ok | focus
step: 1. Pune | Case 1 Pune thali pass. | focus: 0
step: 2. Jaipur | Case 2 Jaipur dal pass. | focus: 1
step: 3. Kochi | Case 3 Kochi fish pass. | focus: 2
step: 4. Order | Loop 1 se 3 tak hai. | focus: 3
:::

### 1.1 Teen passes

:::steps
title: Teen passes
subtitle: Jaise Zomato aur Teen passes
nodes: Pune | Jaipur | Kochi | Order
captions: thali | dal | fish | fixed
pill: ok | focus
step: 1. Pune | Case 1 Pune thali pass. | focus: 0
step: 2. Jaipur | Case 2 Jaipur dal pass. | focus: 1
step: 3. Kochi | Case 3 Kochi fish pass. | focus: 2
step: 4. Order | Loop 1 se 3 tak hai. | focus: 3
:::

CityRows do arrays rakhta hai, cities aur dishes, same index pe. Loop i 0 se 2 tak chalata hai aur case number i+1 print karta hai. Teen lines hamesha isi order mein aati hain. Aap array ko sort mat karo warna output tootega. Zomato jaisi app mein city list user ke hisaab se badal sakti hai. Classroom mein order locked hai. Yahi data-driven ka pehla niyam hai: row ka order test ka hissa hai jab tak aap use sort na karo jaan ke. Jaan ke sort karo to expected bhi sort karo. Chupke sort flaky jaisa dikhega.

Flow code ek hai. Teen tests nahi. Agar aap teen methods likhoge to locator teen baar hoga. Loop ek method ko teen rows deta hai. Page object addToCart jaisa yahan searchCity ho sakta hai. Test sirf row number dekhe. Zomato ka real search box yahan nahi hai. Classroom method naam searchCity kaafi hai. Concept-model mein method print hai. Real driver baad mein aayega. Abhi teen lines se yeh prove hota hai ki ek flow kai data se chal sakta hai.

Teen data rows fixed order mein pass print hoti hain. Yeh data-driven UI ka model hai, browser nahi.

```java CityRows.java run
public class CityRows {
    public static void main(String[] args) {
        // concept-model
        String[] cities = {"Pune", "Jaipur", "Kochi"};
        String[] dishes = {"thali", "dal", "fish"};
        for (int i = 0; i < cities.length; i++) {
            System.out.println("case " + (i + 1) + " " + cities[i] + " " + dishes[i] + " pass");
        }
    }
}
```

**Expected output**

```output
case 1 Pune thali pass
case 2 Jaipur dal pass
case 3 Kochi fish pass
```

### 1.2 Khali dish

:::steps
title: Khali dish
subtitle: Jaise Zomato aur Khali dish
nodes: Pune | Empty | Kochi | Name
captions: pass | fail | pass | city
pill: ok | focus
step: 1. Pune | Pune thali pass hai. | focus: 0
step: 2. Empty | Jaipur khali dish fail hai. | focus: 1
step: 3. Kochi | Kochi fish pass hai. | focus: 2
step: 4. Name | Fail ke shabd mein city hai. | focus: 3
:::

RowFail khali string ko missing dish maanta hai. Jaipur ka dish empty hai is sample mein, isliye fail Jaipur missing dish. Pune aur Kochi pass. Teen lines. Aap dekhte ho ki ek row fail hone se doosri row nahi rukti. Loop chalta rehta hai. Zomato jaisi list mein ek khali item poori list ko skip nahi karna chahiye. Report mein teen lines hon. Sirf pehla fail dikha kar baaki chhupana count ko jhootha banata hai. City naam fail mein hai taaki aap jaano kaun si row thi. Case 2 likhna bhi theek hai. Dono mein se ek identifier hona chahiye.

Khali dish ko pass mat karo isliye ki loop na toote. Expected alag hai. Missing dish fail hai. Thali pass hai. Dono rows alag hain. Zomato ka real menu item yahan nahi hai. Thali, dal, aur fish classroom words hain. Aap unhe apne sheher se badal sakte ho assignment mein, nayi class mein, aur expected lines bhi badalni hongi. Purani class ka Jaipur empty locked hai. Use mat bhara kar dena taaki sab pass ho jaye. Woh green bar wala dhokha hai.

Khali dish fail hai. Bhara dish pass hai. Teen rows mein se beech wali fail hoti hai.

```java RowFail.java run
public class RowFail {
    static String run(String city, String dish) {
        if (dish.isEmpty()) {
            return "fail " + city + " missing dish";
        }
        return "pass " + city + " " + dish;
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(run("Pune", "thali"));
        System.out.println(run("Jaipur", ""));
        System.out.println(run("Kochi", "fish"));
    }
}
```

**Expected output**

```output
pass Pune thali
fail Jaipur missing dish
pass Kochi fish
```

## 2. Flow aur data alag

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Flow aur data alag
subtitle: Jaise Zomato ek method kai rows dikhaye
nodes: Flow | Row | Folder | Test
captions: once | many | data | call
pill: ok | focus
step: 1. Flow | Flow ek method hai. | focus: 0
step: 2. Row | Rows array ya file hain. | focus: 1
step: 3. Folder | File data folder mein hai. | focus: 2
step: 4. Test | Test loop chalata hai. | focus: 3
:::

### 2.1 Kahan likha hai

:::steps
title: Kahan likha hai
subtitle: Jaise Zomato aur Kahan likha hai
nodes: Flow | Row | Folder | Test
captions: once | many | data | call
pill: ok | focus
step: 1. Flow | Flow ek method hai. | focus: 0
step: 2. Row | Rows array ya file hain. | focus: 1
step: 3. Folder | File data folder mein hai. | focus: 2
step: 4. Test | Test loop chalata hai. | focus: 3
:::

Framework shape yahan wapas aata hai. Flow pages mein. Rows data mein. Test sirf loop. Agar rows test method ke andar hard-code hon to data folder ka wada toota hai. CityRows abhi arrays ko class mein rakhta hai kyunki chapter ek file hai. Aap use data folder ka model samjho. Zomato jaisi lambi list file mein honi chahiye, method mein nahi. Teen rows file ke liye chhoti hain aur seekhne ke liye kaafi. Jab chaarvi row aaye, method mat chhedna. Row jodna. Yahi data-driven ka fayda hai.

Locator loop ke andar copy mat karna. Woh pages mein ek baar hai. Har row usi css #search ko use karti hai. Zomato ka real selector nahi hai. Classroom id search hai. Agar kisi city pe alag locator chahiye to woh alag flow hai, data nahi. Data tabhi data hai jab flow same ho. Alag flow ko alag method do. Warna array mein kabhi string kabhi behaviour aa jayega aur loop tootega. Ek row ka shape same rakho: city aur dish. Teesra field tab jodna jab har row use kare.

### 2.2 Fail aage badhe

:::steps
title: Fail aage badhe
subtitle: Jaise Zomato aur Fail aage badhe
nodes: Catch | Next | Count | Stop
captions: row | keep | all | end
pill: ok | focus
step: 1. Catch | Ek row ka fail loop ko na tode. | focus: 0
step: 2. Next | Agla row chalta rahe. | focus: 1
step: 3. Count | Saari lines count mein aayen. | focus: 2
step: 4. Stop | Poora crash alag hai. | focus: 3
:::

RowFail teesri line tab bhi print karta hai jab doosri fail hai. Yahi continuation hai. Agar aap pehli fail pe return kar do to Kochi kabhi na chale aur aap use pass maan lo. Jhooth. Zomato jaisi list mein aap saari rows ka result chahte ho. Report mein teen lines. Count 2 pass 1 fail. Sirf 1 fail dikhana scope chhupata hai. Poora crash, jaise page hi na khule, alag hai. Uspe loop start hi mat karo. Woh smoke fail hai. Row fail smoke pass ke baad aata hai.

Continuation ka matlab shared state mat banao. Ek row ka cart agle row mein na rahe. Fresh row, flaky chapter. Zomato jaisi cart mein pehli city ka item doosri city ke result mein aa jaye to fail galat city pe dikhega. Har row apna context laye. Program abhi context print karta hai, share nahi karta. Aap assignment mein shared cart ka bug dikha sakte ho, nayi class mein, jahan doosri row pehle ka dish leak kare. Phir fix: context clear. Purane programs ko leak mat dena.

## 3. Expected har row

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Expected har row
subtitle: Jaise Zomato khali pass nahi dikhaye
nodes: City | Dish | Expect | Actual
captions: name | food | pass | line
pill: ok | focus
step: 1. City | City input hai. | focus: 0
step: 2. Dish | Dish expected hai. | focus: 1
step: 3. Expect | Khali dish fail expected hai. | focus: 2
step: 4. Actual | Program ki line actual hai. | focus: 3
:::

### 3.1 Column

:::steps
title: Column
subtitle: Jaise Zomato aur Column
nodes: City | Dish | Expect | Actual
captions: name | food | pass | line
pill: ok | focus
step: 1. City | City input hai. | focus: 0
step: 2. Dish | Dish expected hai. | focus: 1
step: 3. Expect | Khali dish fail expected hai. | focus: 2
step: 4. Actual | Program ki line actual hai. | focus: 3
:::

Har row mein expected column hona chahiye. Pune ka expected thali hai. Jaipur ka is fail sample mein missing hai, isliye fail. Kochi ka fish hai. Bina column ke aap loop ko pass samajh loge jab dish khali ho. Zomato jaisi sheet mein yeh column hota hai. Aap real sheet claim nahi karte. Aap teen rows likhte ho. Actual program ki line hai. Match ho to pass. Na ho to fail. RowFail yahi karta hai khali string pe. CityRows tab chalata hai jab expected bhara ho. Dono programs dono situations hain.

Expected ko code mein if se chhupao mat. Reader ko table dikhni chahiye. Zomato ke reviewer ko pata chalna chahiye Jaipur khali kyun hai. Comment mein likho: empty dish is the negative row. Chhupane se koi sochega data corrupt hai. Woh corrupt nahi hai. Woh case hai. Case ko data mein rakho, flow mein nahi. Flow sirf empty check karta hai. Rule ek hai. Rows kai hain. Yahi split hai.

### 3.2 Teen se zyada

:::steps
title: Teen se zyada
subtitle: Jaise Zomato aur Teen se zyada
nodes: Add | Same | Order | Lock
captions: row | flow | fixed | old
pill: ok | focus
step: 1. Add | Nayi row method nahi badalti. | focus: 0
step: 2. Same | Shape same rehti hai. | focus: 1
step: 3. Order | Order jaan ke badlo. | focus: 2
step: 4. Lock | Purani class locked hai. | focus: 3
:::

Chaarvi row aaye to array mein ek line. Flow same. Expected us row ka alag. Zomato jaisi list roz badalti hogi. Aapka classroom teen pe locked hai taaki page ka output match kare. Assignment nayi class mein chaarvi city ho sakti hai. Output char lines. Public class nayi. Concept-model comment. Browser nahi. Yahi tareeka hai seekhne ka bina sample ko tode. Agar aap CityRows mein Goa jod doge to course ka expected toot jayega. Mat jodo.

Zyada rows ka matlab zyada browsers nahi. Data-driven aur cross-browser alag dimensions hain. Teen rows ek engine pe pehle. Phir smoke doosre engine pe. Zomato teeno engines pe ho sakti hai. Aap launch nahi karoge. Aap pehle teen lines stable karoge. Phir engine column jodoge. Ek saath dono badalne se fail ka reason kho jayega. Ek dimension ek baar. Yahi UI track ka aakhri discipline hai.

## 4. Track ka ant

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Track ka ant
subtitle: Jaise Zomato teen lines yaad rakho dikhaye
nodes: One | Three | Empty | Model
captions: flow | rows | fail | print
pill: ok | focus
step: 1. One | Ek flow. | focus: 0
step: 2. Three | Teen rows. | focus: 1
step: 3. Empty | Khali dish fail. | focus: 2
step: 4. Model | Browser nahi khula. | focus: 3
:::

### 4.1 Bolna

:::steps
title: Bolna
subtitle: Jaise Zomato aur Bolna
nodes: One | Three | Empty | Model
captions: flow | rows | fail | print
pill: ok | focus
step: 1. One | Ek flow. | focus: 0
step: 2. Three | Teen rows. | focus: 1
step: 3. Empty | Khali dish fail. | focus: 2
step: 4. Model | Browser nahi khula. | focus: 3
:::

Interview line: I keep one UI flow and many rows. Three classroom rows are Pune thali, Jaipur dal, and Kochi fish. An empty dish fails and the loop continues. I do not copy the test per city. This is not a Zomato menu. No browser opened. Phir CityRows ki teen lines bolo aur RowFail ki beech wali line. Itna kaafi hai. Lamba framework ka naam mat lo. Aapne shape pehle seekha. Data us shape ka folder hai.

Agar woh poochein kitni rows kaafi hain, to bolo jitni classes hon, infinite cities nahi. Equivalence wala idea yahan bhi hai. Teen examples loop dikhane ke liye hain, poora desh nahi. Zomato ke saare sheher aapka homework nahi. Teen kaafi hain jab flow same ho. Jab flow badle, naya method. Rows badhne se flow nahi badalta. Yeh sentence yaad rakho.

### 4.2 Aage API

:::steps
title: Aage API
subtitle: Jaise Zomato aur Aage API
nodes: Ui | Api | Same | No
captions: screen | status | rows | socket
pill: ok | focus
step: 1. Ui | UI track yahin khatam hai. | focus: 0
step: 2. Api | Agle track mein status code hai. | focus: 1
step: 3. Same | Rows wahan bhi kaam aayengi. | focus: 2
step: 4. No | Network yahan bhi nahi khulega. | focus: 3
:::

UI track yahin band hota hai. Aapne locator, wait, page, Selenium, Playwright, folders, flaky, browsers, report, aur rows dekhe. Sab model. Zomato ka app nahi khula. Agle track mein HTTP status aayega, phir bhi bina socket ke. Rows wahan bhi hongi: ek request, kai bodies. Aaj ki teen lines us din kaam aayengi. Flow ek, data kai. Khali body fail. Yahi sentence API mein bhi bolega.

Assignment mein apni teen rows likho, nayi class, fixed order, ek khali value jo fail ho aur loop aage badhe. Concept-model. CityRows mat badalna. Zomato ka menu scrape mat karna. Output chhe lines se kam rakho taaki aap khud match kar sako. Jab match ho, UI track complete hai. Aap sach bol sakte ho: I can model a UI flow without starting a browser.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: One flow can run many rows. | Ek flow kai rows chala sakta hai.
line: The three classroom rows stay in a fixed order. | Teen classroom rows fixed order mein hain.
line: An empty dish is a fail, and the loop continues. | Khali dish fail hai, aur loop chalta rehta hai.
line: I do not copy the test for every city. | Har city ke liye test copy nahi karta.
line: A new row should not change the method. | Nayi row method nahi badalti.
line: I can model a UI flow without starting a browser. | Main UI flow browser start kiye bina model kar sakta hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Ek flow.** CityRows do arrays rakhta hai, cities aur dishes, same index pe. Loop i 0 se 2 tak chalata hai aur case number i+1 print karta hai. Teen lines hamesha isi order mein aati hain. Aap array ko sort mat karo warna output tootega. Zomato jaisi app mein city list user ke hisaab se badal sakti hai. Classroom mein order locked hai. Yahi data-driven ka pehla niyam hai: row ka order test ka hissa hai jab tak aap use sort na karo jaan ke. Jaan ke sort karo to expected bhi sort karo. Chupke sort flaky jaisa dikhega.
- **2. Flow aur data alag.** Framework shape yahan wapas aata hai. Flow pages mein. Rows data mein. Test sirf loop. Agar rows test method ke andar hard-code hon to data folder ka wada toota hai. CityRows abhi arrays ko class mein rakhta hai kyunki chapter ek file hai. Aap use data folder ka model samjho. Zomato jaisi lambi list file mein honi chahiye, method mein nahi. Teen rows file ke liye chhoti hain aur seekhne ke liye kaafi. Jab chaarvi row aaye, method mat chhedna. Row jodna. Yahi data-driven ka fayda hai.
- **3. Expected har row.** Har row mein expected column hona chahiye. Pune ka expected thali hai. Jaipur ka is fail sample mein missing hai, isliye fail. Kochi ka fish hai. Bina column ke aap loop ko pass samajh loge jab dish khali ho. Zomato jaisi sheet mein yeh column hota hai. Aap real sheet claim nahi karte. Aap teen rows likhte ho. Actual program ki line hai. Match ho to pass. Na ho to fail. RowFail yahi karta hai khali string pe. CityRows tab chalata hai jab expected bhara ho. Dono programs dono situations hain.
- **4. Track ka ant.** Interview line: I keep one UI flow and many rows. Three classroom rows are Pune thali, Jaipur dal, and Kochi fish. An empty dish fails and the loop continues. I do not copy the test per city. This is not a Zomato menu. No browser opened. Phir CityRows ki teen lines bolo aur RowFail ki beech wali line. Itna kaafi hai. Lamba framework ka naam mat lo. Aapne shape pehle seekha. Data us shape ka folder hai.

## Practice Questions

1. CityRows ki teen lines kya hain?

:::answer
**Jawab:** case 1 Pune thali pass, case 2 Jaipur dal pass, case 3 Kochi fish pass.

1. Order fixed hai.
2. Ek flow hai, teen tests nahi.
3. Sort chupke mat karo.
4. Browser nahi khulta.

**Edges:** Yeh Zomato ka menu nahi hai.
:::

2. RowFail Jaipur pe kya karta hai?

:::answer
**Jawab:** Khali dish pe fail Jaipur missing dish. Pune aur Kochi pass rehte hain.

1. Loop doosri fail pe nahi rukta.
2. City naam fail mein hai.
3. Khali ko pass mat banao.
4. Teen lines report mein hon.

**Edges:** Sirf pehla fail dikhana count ko jhootha banata hai.
:::

3. Rows test method mein hard-code kyun nahi?

:::answer
**Jawab:** Data folder ka wada tootega. Nayi row method na badle.

1. Flow pages mein hai.
2. Locator loop mein copy mat karo.
3. Alag locator alag flow hai.
4. Row shape same rakho.

**Edges:** Chaarvi row assignment ki nayi class mein hai.
:::

4. Ek row fail hone pe loop kyun chalta rahe?

:::answer
**Jawab:** Warna baaki rows chhup jaati hain aur count jhootha ho jata hai.

1. Poora crash smoke fail hai.
2. Row fail smoke ke baad aata hai.
3. Fresh context har row ka.
4. Leak assignment mein nayi class hai.

**Edges:** Shared cart galat city pe fail dikhata hai.
:::

5. Teen rows aur teen browsers ek saath kyun nahi?

:::answer
**Jawab:** Fail ka reason kho jayega. Pehle rows ek engine pe. Phir engine column.

1. Dimensions alag hain.
2. Launch nahi karna.
3. Zomato teeno pe ho sakti hai, claim nahi.
4. Ek baar ek change.

**Edges:** Pehle teen lines stable karo.
:::

6. Kitni rows kaafi hain?

:::answer
**Jawab:** Jitni classes hon. Teen loop dikhane ke liye hain, poora desh nahi.

1. Flow badle to naya method.
2. Rows badhne se flow nahi badalta.
3. Equivalence yahan bhi hai.
4. Saare sheher homework nahi.

**Edges:** Same flow ho to teen kaafi hain seekhne ke liye.
:::

## Assignment

Apni teen rows nayi class mein likho, fixed order, ek khali value jo fail ho aur loop aage badhe. Har line mein city ka naam ho. Concept-model, no browser. CityRows.java aur RowFail.java mat badalna. Zomato ka menu scrape mat karna. Output khud likho aur match karo.

## Q&A

:::qa
Data-driven UI kya hai?
---
Ek flow, kai rows. CityRows teen pass print karta hai fixed order mein. Flow copy nahi hota har city pe.

Yeh Zomato ka menu nahi hai. Browser nahi khulta. Concept-model hai. Khali dish alag program mein fail hai.
:::

:::qa
Loop pehli fail pe kyun nahi rukta?
---
Kyunki baaki rows ka result chhup jayega. Count jhootha ho jayega. RowFail teesri line bhi print karta hai.

Poora page na khule to woh smoke fail hai, loop se pehle. Row fail uske baad aata hai.
:::

:::qa
Rows kahan rehti hain?
---
Data folder mein, model ke taur pe. Flow pages mein. Test sirf loop chalata hai. Method ke andar hard-code data folder ka wada todta hai.

Nayi row method nahi badalti. Alag locator alag flow hai.
:::

:::qa
Khali dish ko pass kyun nahi mark karte?
---
Expected alag hai. Missing fail hai. Green bar ke liye data badalna dhokha hai. Jaipur is sample mein khali locked hai.

Comment mein likho yeh negative row hai. Chhupane se log corrupt samajhenge.
:::

:::qa
Teen rows aur teen browsers ek saath kyun nahi badalte?
---
Fail ka reason kho jata hai. Pehle rows ek engine pe stable karo. Phir engine column. Launch nahi karna.

Dimensions alag hain. Zomato teeno pe ho sakti hai. Claim nahi karte.
:::

:::qa
Kitni rows kaafi hain?
---
Jitni alag classes hon. Teen loop dikhane ke liye hain. Saare sheher homework nahi. Flow badle to naya method.

Equivalence yahan bhi kaam karti hai. Rows badhne se flow nahi badalta.
:::

