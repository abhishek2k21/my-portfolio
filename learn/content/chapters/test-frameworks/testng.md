---
title: "TestNG Groups and Priority"
slug: testng
section: test-frameworks
description: "Priority 0 login, 1 search, 2 logout. smoke login chalata hai. nightly search. TestNG jar nahi hai."
tags: [testng, groups, priority]
---

## Introduction

TestNG groups aur priority se tests chunta hai. TestNgOrder priority 0 login pass, priority 1 search pass, priority 2 logout pass print karta hai. TestNgGroup smoke pe login pass aur nightly pe search pass print karta hai. Dono concept-model hain. org.testng.annotations.Test yahan nahi hai. Myntra ka suite nahi hai. Yeh classroom shop hai: login, search, logout. Parallel chapter ne threads zero rakhe. Yahan bhi thread nahi. Group kaun se tests hain. Priority unka number hai. Dono alag sawal hain.

Fresher priority ko parallel samajhta hai. Priority order hai. Parallel threads hain. Myntra jaisi site pe smoke chhota hona chahiye, nightly lamba. Aap smoke mein sirf login rakhte ho. Search nightly mein hai is model mein. Logout priority 2 hai, matlab list mein aakhri, threads mein nahi. Real TestNG priority chhoti number pehle chalata hai. Model wahi dikhata hai, 0 phir 1 phir 2. Aap annotation nahi likhte. Aap array likhte ho.

## 1. Priority

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Priority
subtitle: Jaise Myntra 0 1 2 dikhaye
nodes: Login | Search | Logout | Num
captions: 0 | 1 | 2 | order
pill: ok | focus
step: 1. Login | priority 0 login pass. | focus: 0
step: 2. Search | priority 1 search pass. | focus: 1
step: 3. Logout | priority 2 logout pass. | focus: 2
step: 4. Num | Chhoti number pehle. | focus: 3
:::

### 1.1 Teen methods

:::steps
title: Teen methods
subtitle: Jaise Myntra aur Teen methods
nodes: Login | Search | Logout | Num
captions: 0 | 1 | 2 | order
pill: ok | focus
step: 1. Login | priority 0 login pass. | focus: 0
step: 2. Search | priority 1 search pass. | focus: 1
step: 3. Logout | priority 2 logout pass. | focus: 2
step: 4. Num | Chhoti number pehle. | focus: 3
:::

TestNgOrder array login, search, logout hai. Loop index hi priority hai. 0 pehle. Myntra checkout se pehle login hona chahiye is classroom story mein. Aap depend kar rahe ho order pe. Yeh smell hai jab tests data share karen. Yahan woh ek story ke steps hain, isliye order theek hai. Alag features pe priority mat lagao sirf isliye ki aapko list sundar chahiye. Independent tests ko number mat do. Dependent story ko number do. Sample story hai. Comment concept-model hai.

Agar aap priority 2 ko pehle chalaoge to logout bina login ke fail ho sakta hai. Sample waisa nahi karta. Order locked hai. Myntra ka real flow claim nahi. Aap teen naam jaante ho. Real TestNG missing priority ko default de deta hai. Aap default pe bharosa mat karo. Har method ka number likho jab aap order maango. Bina number ke order promise nahi. Model mein har line ka number hai. Khali priority nahi.

TestNG priority ka model hai. login, search, logout fixed order mein pass hote hain.

```java TestNgOrder.java run
public class TestNgOrder {
    public static void main(String[] args) {
        // concept-model
        String[] names = {"login", "search", "logout"};
        for (int i = 0; i < names.length; i++) {
            System.out.println("priority " + i + " " + names[i] + " pass");
        }
    }
}
```

**Expected output**

```output
priority 0 login pass
priority 1 search pass
priority 2 logout pass
```

### 1.2 Groups

:::steps
title: Groups
subtitle: Jaise Myntra aur Groups
nodes: Smoke | Night | Skip | Pick
captions: login | search | other | one
pill: ok | focus
step: 1. Smoke | smoke login pass hai. | focus: 0
step: 2. Night | nightly search pass hai. | focus: 1
step: 3. Skip | Unknown group skip hai. | focus: 2
step: 4. Pick | Ek waqt pe ek group. | focus: 3
:::

TestNgGroup run method group ka naam leta hai. smoke login pass. nightly search pass. Kuch aur skip. Sample do calls karta hai, skip nahi chhodta. Myntra smoke mein login kaafi hai is lesson mein. Search gehra hai, nightly. Aap dono ek command mein mat chalao jab time kam ho. Smoke pehle. Nightly baad. Group isliye hai. Parallel isliye nahi. Program group print karta hai, thread nahi. Aap dekh sakte ho output mein smoke aur nightly shabd hain.

Ek test kai groups mein ho sakta hai. login smoke aur nightly dono. Sample aisa nahi dikhata. Aap note karo. Myntra login dono mein hona theek hai kyunki woh tez hai. Search sirf nightly, kyunki woh lamba ho sakta hai. Logout ko group mat do jab tak koi use na chalaaye. Khali group khali folder hai. Program unknown pe skip deta hai. Skip ko pass mat samajhna. Skip matlab chala hi nahi. Report mein skip alag count hai.

Group smoke sirf login chalata hai. nightly search. TestNG groups ka model hai.

```java TestNgGroup.java run
public class TestNgGroup {
    static String run(String group) {
        if (group.equals("smoke")) {
            return "login pass";
        }
        if (group.equals("nightly")) {
            return "search pass";
        }
        return "skip";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("smoke " + run("smoke"));
        System.out.println("nightly " + run("nightly"));
    }
}
```

**Expected output**

```output
smoke login pass
nightly search pass
```

## 2. JUnit se farq

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: JUnit se farq
subtitle: Jaise Myntra dono models dikhaye
nodes: JUnit | TestNG | Same | Pick
captions: method | group | idea | team
pill: ok | focus
step: 1. JUnit | JUnit method aur class hai. | focus: 0
step: 2. TestNG | TestNG group aur priority hai. | focus: 1
step: 3. Same | Dono mein test ek method hai. | focus: 2
step: 4. Pick | Team ek choose karti hai. | focus: 3
:::

### 2.1 Naam

:::steps
title: Naam
subtitle: Jaise Myntra aur Naam
nodes: JUnit | TestNG | Same | Pick
captions: method | group | idea | team
pill: ok | focus
step: 1. JUnit | JUnit method aur class hai. | focus: 0
step: 2. TestNG | TestNG group aur priority hai. | focus: 1
step: 3. Same | Dono mein test ek method hai. | focus: 2
step: 4. Pick | Team ek choose karti hai. | focus: 3
:::

JUnit 5 aur TestNG dono test method chalate hain. Farq names ka hai: tags versus groups, order versus priority. Myntra koi ek use karti hogi. Aap claim nahi karte. Aap dono ko model kar sakte ho. Ladai mat karo. Interview mein bolo: I can name a group and a priority, and I know a JUnit method is the same idea. Jar dono ke missing hain. if aur array dono jagah hain. Tool badlega. Test ek method rahega.

Priority ko group se mat badlo. smoke ek group hai, priority 0 ek number hai. Myntra smoke ko priority 0 bolna galat sentence hai. Woh alag knobs hain. Aap config mein dono likh sakte ho jab project ho. Yahan do programs hain. Ek number dikhata hai. Ek group dikhata hai. Unhe ek line mein mat jodo. Reader ko do sawal dikhne chahiye. Ek sawal chhup jayega.

### 2.2 Import nahi

:::steps
title: Import nahi
subtitle: Jaise Myntra aur Import nahi
nodes: Anno | Xml | If | Comment
captions: missing | none | works | model
pill: ok | focus
step: 1. Anno | TestNG annotation nahi. | focus: 0
step: 2. Xml | suite xml nahi. | focus: 1
step: 3. If | if group choose karta hai. | focus: 2
step: 4. Comment | concept-model hai. | focus: 3
:::

testng.jar import mat karo. Compile tootega. Myntra ke pom mein hoga. Yahan nahi. suite.xml bhi nahi likhte is page pe, kyunki woh chalega nahi. Aap array aur if likhte ho. Jab project ho, tab xml ya annotation docs se. Version invent nahi. Comment sach hai. Output match hota hai. Yahi kaafi hai fresher ke liye. Tool baad mein aayega aur yahi naam lega: smoke, nightly, priority.

Parallel attribute TestNG mein hota hai. Use is chapter mein on mat samjho. Threads zero hain. Myntra suite parallel tab jab share na ho. Aap pehle group chuno. Phir socho threads. Sample group dikhata hai. ParallelJoin alag chapter mein order dikhata hai. Dono padho. Ek config mein dono knobs hain. Aap unhe alag samajhte ho. Yahi senior wala jawab hai.

## 3. Kaun chalta hai

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Kaun chalta hai
subtitle: Jaise Myntra smoke chhota dikhaye
nodes: Day | Night | Deep | Name
captions: smoke | nightly | later | write
pill: ok | focus
step: 1. Day | Din mein smoke. | focus: 0
step: 2. Night | Raat ko nightly. | focus: 1
step: 3. Deep | Gehra suite alag hai. | focus: 2
step: 4. Name | Naam report mein aata hai. | focus: 3
:::

### 3.1 Plan

:::steps
title: Plan
subtitle: Jaise Myntra aur Plan
nodes: Day | Night | Deep | Name
captions: smoke | nightly | later | write
pill: ok | focus
step: 1. Day | Din mein smoke. | focus: 0
step: 2. Night | Raat ko nightly. | focus: 1
step: 3. Deep | Gehra suite alag hai. | focus: 2
step: 4. Name | Naam report mein aata hai. | focus: 3
:::

Smoke chhota rakho. Login. Myntra ka poora search smoke mein daaloge to woh smoke nahi rahega. Nightly mein search theek hai. Deep suite aur bhi bada ho sakta hai, is model mein nahi. Aap do groups se shuru karte ho. Teesra tab jab sawal ho. Khali group mat banao. Program unknown pe skip deta hai. Aap us skip ko report mein likho agar koi galat naam chala de. Galat naam chala hi nahi. Pass nahi.

Priority story ke andar hai: login, phir search, phir logout. Group us story ko chunta hai. smoke sirf pehla step. nightly doosra. Logout teesra priority hai aur kisi group mein nahi is sample mein. Myntra logout nightly mein ho sakta hai. Aap use note karte ho, program mein nahi jodte. Nayi class mein logout ko nightly do aur expected badlo. Purani do lines mat todna. Sample smoke aur nightly locked hain.

### 3.2 Report

:::steps
title: Report
subtitle: Jaise Myntra aur Report
nodes: Group | Name | Result | Skip
captions: smoke | login | pass | count
pill: ok | focus
step: 1. Group | Group ka naam likho. | focus: 0
step: 2. Name | Test ka naam likho. | focus: 1
step: 3. Result | pass ya fail. | focus: 2
step: 4. Skip | skip alag count. | focus: 3
:::

Line smoke login pass padh kar pata chalta hai kya chala. Sirf pass nahi. Myntra ke CI log mein group dikhna chahiye. Aap claim nahi karte. Aap classroom line likhte ho. Priority line mein number hai. Group line mein group hai. Dono reports alag hain. Unhe ek CSV mein milana tab jab project ho. Abhi do programs, do outputs. Count: smoke 1 pass, nightly 1 pass, skip 0. Logout chala hi nahi is group run mein. Use skip mat samajhna jab tak aapne group mein na diya ho. Woh not in group hai. Alag shabd.

Assignment: nayi class jo cart ko priority 3 pass print kare, teen purane ke baad, aur group checkout pe cart pass. concept-model. TestNgOrder.java mat badalna. Myntra SKU nahi. Thread nahi. Char priority lines ya do group lines, aap choose karo aur expected likho. Unknown group skip bhi dikha sakte ho. Skip ko pass mat likhna.

## 4. Mockito aage

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Mockito aage
subtitle: Jaise Myntra counter dikhaye
nodes: Send | Count | Miss | Fake
captions: 1 | pass | 0 | model
pill: ok | focus
step: 1. Send | send ek baar pass. | focus: 0
step: 2. Count | Counter 1 hai. | focus: 1
step: 3. Miss | save bina send fail 0. | focus: 2
step: 4. Fake | Yeh mock ka model hai. | focus: 3
:::

### 4.1 Kya aayega

:::steps
title: Kya aayega
subtitle: Jaise Myntra aur Kya aayega
nodes: Send | Count | Miss | Fake
captions: 1 | pass | 0 | model
pill: ok | focus
step: 1. Send | send ek baar pass. | focus: 0
step: 2. Count | Counter 1 hai. | focus: 1
step: 3. Miss | save bina send fail 0. | focus: 2
step: 4. Fake | Yeh mock ka model hai. | focus: 3
:::

Agle chapter mein Mockito verify ka counter hai. send ek baar, pass send called 1. save bina send, fail send called 0. Myntra order save ke baad mail jaana chahiye classroom mein. Aap real mail nahi bhejte. Aap counter badhate ho. TestNG group us test ko nightly mein rakh sakta hai. Abhi group alag hai, mock alag. Dono concept-model hain. Jar dono ke nahi. Aap if se verify karte ho.

Interview: I use a group to choose which tests run and a priority when a story has an order. smoke is login. nightly is search. I do not start threads in this lesson. Myntra is the story. Phir dono programs ki lines. Itna kaafi hai. XML mat likho jo chale nahi. Array dikhao.

### 4.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Myntra aur Yaad
nodes: Which | Number | Skip | No
captions: group | priority | not pass | thread
pill: ok | focus
step: 1. Which | Group kaun. | focus: 0
step: 2. Number | Priority number. | focus: 1
step: 3. Skip | Skip pass nahi. | focus: 2
step: 4. No | Thread zero. | focus: 3
:::

Char lines. Group kaun se tests. Priority unka number jab story ho. Skip pass nahi. Threads is page pe zero. Myntra story hai. Jar nahi. Yahi TestNG model hai. Aap ise JUnit method se jod sakte ho. Dono mein test ek method hai. Extra knobs alag hain. Unhe mix mat karo.

Agla chapter mock hai, ek counter jo send ko ginta hai. Group yahin khatam hota hai. Aap smoke aur priority bol sakte ho bina TestNG jar chalaye. Yeh fresher ke liye kaafi hai. Myntra ka suite xml is sawal ke liye nahi chahiye. Naam kaafi hain: smoke, nightly, priority 0, 1, aur 2. Thread count zero hi rahega jab tak aap share na chhodo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Priority is the order of a story, not a thread. | Priority story ka order hai, thread nahi.
line: Smoke runs login. Nightly runs search. | Smoke login chalata hai. Nightly search.
line: Skip is not a pass. | Skip pass nahi hai.
line: I did not import TestNG. | Maine TestNG import nahi kiya.
line: A group chooses which tests run. | Group yeh choose karta hai kaun se tests chalenge.
line: I keep the thread count at zero in this lesson. | Is lesson mein thread count zero hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Priority.** TestNgOrder array login, search, logout hai. Loop index hi priority hai. 0 pehle. Myntra checkout se pehle login hona chahiye is classroom story mein. Aap depend kar rahe ho order pe. Yeh smell hai jab tests data share karen. Yahan woh ek story ke steps hain, isliye order theek hai. Alag features pe priority mat lagao sirf isliye ki aapko list sundar chahiye. Independent tests ko number mat do. Dependent story ko number do. Sample story hai. Comment concept-model hai.
- **2. JUnit se farq.** JUnit 5 aur TestNG dono test method chalate hain. Farq names ka hai: tags versus groups, order versus priority. Myntra koi ek use karti hogi. Aap claim nahi karte. Aap dono ko model kar sakte ho. Ladai mat karo. Interview mein bolo: I can name a group and a priority, and I know a JUnit method is the same idea. Jar dono ke missing hain. if aur array dono jagah hain. Tool badlega. Test ek method rahega.
- **3. Kaun chalta hai.** Smoke chhota rakho. Login. Myntra ka poora search smoke mein daaloge to woh smoke nahi rahega. Nightly mein search theek hai. Deep suite aur bhi bada ho sakta hai, is model mein nahi. Aap do groups se shuru karte ho. Teesra tab jab sawal ho. Khali group mat banao. Program unknown pe skip deta hai. Aap us skip ko report mein likho agar koi galat naam chala de. Galat naam chala hi nahi. Pass nahi.
- **4. Mockito aage.** Agle chapter mein Mockito verify ka counter hai. send ek baar, pass send called 1. save bina send, fail send called 0. Myntra order save ke baad mail jaana chahiye classroom mein. Aap real mail nahi bhejte. Aap counter badhate ho. TestNG group us test ko nightly mein rakh sakta hai. Abhi group alag hai, mock alag. Dono concept-model hain. Jar dono ke nahi. Aap if se verify karte ho.

## Practice Questions

1. TestNgOrder ki teen lines kya hain?

:::answer
**Jawab:** priority 0 login pass, priority 1 search pass, priority 2 logout pass.

1. Chhoti number pehle.
2. Yeh story hai, independent features nahi.
3. Thread nahi hai.
4. Myntra flow claim nahi.

**Edges:** Default priority pe bharosa mat karo.
:::

2. smoke aur nightly kya chalate hain?

:::answer
**Jawab:** smoke login pass. nightly search pass. Unknown skip.

1. Skip pass nahi hai.
2. Smoke chhota rakho.
3. Search nightly mein hai.
4. Ek waqt pe ek group.

**Edges:** Logout is sample ke group mein nahi.
:::

3. Priority aur parallel alag kyun hain?

:::answer
**Jawab:** Priority order hai. Parallel threads hain. Is page pe threads zero hain.

1. Group kaun hai.
2. Dono knobs hain.
3. Share na ho tab parallel.
4. Sample group dikhata hai.

**Edges:** smoke ko priority 0 mat kaho.
:::

4. Import kyun nahi?

:::answer
**Jawab:** testng.jar nahi hai. Compile tootega. Array aur if kaafi hain.

1. suite.xml is page pe nahi.
2. Version invent nahi.
3. Comment concept-model hai.
4. Naam smoke nightly priority rahenge.

**Edges:** Myntra pom claim nahi.
:::

5. Skip aur not in group mein farq?

:::answer
**Jawab:** Skip tab jab group chala aur test skip hua. not in group tab jab aapne use group diya hi nahi.

1. Logout sample mein not in group hai.
2. Unknown group skip return karta hai.
3. Pass mat likho.
4. Count alag rakho.

**Edges:** Galat naam chala hi nahi.
:::

6. JUnit aur TestNG ka common kya hai?

:::answer
**Jawab:** Test ek method hai. Jar dono ke missing hain. Ladai nahi.

1. tags versus groups.
2. order versus priority.
3. Team ek choose karti hai.
4. Aap dono model kar sakte ho.

**Edges:** Tool badlega, method rahega.
:::

## Assignment

Nayi class: priority 3 cart pass, teen purane names ke baad. Group checkout pe cart pass. Unknown group pe skip. concept-model. Koi thread nahi, koi Myntra SKU nahi. TestNgOrder.java mat badalna. Expected khud likho. Skip ko pass mat likhna.

## Q&A

:::qa
TestNG priority kya hai?
---
Ek number jo story ka order deta hai. 0 login, 1 search, 2 logout. Chhoti number pehle.

Yeh threads nahi hain. Independent features pe number mat do. Myntra flow claim nahi. concept-model hai.
:::

:::qa
Group kya choose karta hai?
---
Kaun se tests chalenge. smoke login. nightly search. Unknown skip hai, pass nahi.

Smoke chhota rakho. Parallel alag knob hai. Is page pe threads zero hain.
:::

:::qa
JUnit se farq kya hai?
---
Dono method chalate hain. Naam alag hain: groups aur priority. Jar dono ke nahi hain.

Ladai mat karo. Team ek choose karti hai. Aap dono model kar sakte ho.
:::

:::qa
suite.xml yahan kyun nahi?
---
Woh chalega nahi. Array aur if chalenge hain. Version invent nahi karte.

Jab project ho, docs se likho. Comment concept-model sach hai.
:::

:::qa
Skip aur pass alag kyun hain?
---
Skip chala nahi. Pass chala aur theek tha. Galat group naam skip hai.

Logout jo group mein hai hi nahi, use not in group kaho. Count alag rakho.
:::

:::qa
Parallel attribute is chapter mein on kyun nahi?
---
Threads zero hain. Pehle group choose karo. Parallel tab jab share na ho.

Do knobs hain. Unhe ek sentence mein mat mila dena. smoke priority nahi hai.
:::

