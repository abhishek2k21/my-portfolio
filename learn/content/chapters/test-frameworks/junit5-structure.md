---
title: "JUnit 5 Structure"
slug: junit5-structure
section: test-frameworks
description: "@Test ka model do methods hain jo main chalata hai. pass adds to 4 aur pass adds zero. Jar nahi hai."
tags: [junit, test, structure]
---

## Introduction

JUnit 5 mein ek test ek method hota hai jise @Test mark karta hai. Yahan annotation nahi hai kyunki jar nahi hai. JunitShape do methods rakhta hai, testAdd aur testZero, aur main unhe call karke pass adds to 4 aur pass adds zero print karta hai. JunitOrder unhi naam ko method 1 aur method 2 ke fixed order mein print karta hai. Dono concept-model hain. Google ka internal test runner nahi hai. Yeh classroom calculator hai. 2+2 aur 2+0. Koi framework start nahi hota. If hi assert hai.

Fresher poori class ko ek test samajhta hai. Class ek folder hai. Method ek test hai. Naam behaviour bole, test1 nahi. adds to 4 padhte hi pata chalta hai kya toota. Google jaisi codebase mein hazar methods ho sakte hain. Aap do se seekhte ho. Lifecycle methods baad ki baat hai. Abhi do tests, ek class, ek main jo unhe order se chalata hai. Real runner order guarantee nahi deta. Is model mein order fixed hai taaki output match kare. Aap farq jaan lo.

## 1. Method

### 1.1 Do checks

testAdd actual 4 expect karta hai. testZero actual 2 expect karta hai. Dono alag methods hain kyunki sawal alag hai. Ek method mein dono if ghusaoge to fail yeh nahi batayega kaun sa toota. Google jaisi library mein chhote tests rehte hain. Aap classroom mein bhi chhote rakhte ho. Main sirf call karta hai, logic methods mein hai. Yahi runner ka kaam hai: dhundo aur chalao. Yahan dhundhne wala aap ho, array ya seedha call. Annotation baad mein dhundhega. Abhi aap call likhte ho.

Naam mein test prefix zaroori nahi jab annotation ho. Yahan prefix isliye hai taaki aap method ko test pehchaan sako. adds to 4 result hai. testAdd method ka code naam hai. Dono useful hain. Google style lambi descriptive names use karti hogi. Aap claim nahi karte. Aap classroom naam rakhte ho jo output mein dikhe. Agar naam test1 ho to output bhi test1 hoga aur padhne wala atakega. Output hi aapka report hai jab tak runner nahi hai.

JUnit @Test yahan nahi hai. Do methods main se call hote hain aur pass print karte hain. Jar nahi hai.

```java JunitShape.java run
public class JunitShape {
    static String testAdd() {
        int actual = 2 + 2;
        if (actual == 4) {
            return "pass adds to 4";
        }
        return "fail adds to 4";
    }

    static String testZero() {
        int actual = 2 + 0;
        if (actual == 2) {
            return "pass adds zero";
        }
        return "fail adds zero";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(testAdd());
        System.out.println(testZero());
    }
}
```

**Expected output**

```output
pass adds to 4
pass adds zero
```

### 1.2 Order

JunitOrder array ko 1 se number karta hai. Pehle adds to 4, phir adds zero. Yeh model ka order hai, JUnit ka promise nahi. Real JUnit 5 methods ko kisi bhi order mein chala sakta hai jab tak aap order na maango. Aap order tab maango jab doosra test pehle ka data use kare, aur woh smell hai. Google jaisi suite independent tests rakhti hai. Aap bhi rakho. Model mein order isliye fixed hai kyunki output match karna hai. Independent hone ka matlab result order pe na depend kare. Dono baatein saath hain.

Agar aap array ulta kar do to output tootega. Sample locked hai. Nayi class mein order badal sakte ho aur naya expected likho. Google ka test order document nahi hai yahan. Aap classroom array ho. Comment concept-model likha hai kyunki @Test missing hai. Bina comment ke koi sochega yeh asli runner hai. Comment sach bolta hai. Output phir bhi useful hai: do naam, fixed lines.

Do test methods ka order fixed hai. Annotation nahi, array hai.

```java JunitOrder.java run
public class JunitOrder {
    public static void main(String[] args) {
        // concept-model
        String[] tests = {"adds to 4", "adds zero"};
        for (int i = 0; i < tests.length; i++) {
            System.out.println("method " + (i + 1) + " " + tests[i]);
        }
    }
}
```

**Expected output**

```output
method 1 adds to 4
method 2 adds zero
```

## 2. Class ka kaam

### 2.1 Ek subject

Class ka naam subject bole. JunitShape theek hai is page ke liye. PriceMathTest aur behtar hota agar yahi production hota. Google jaisi repo mein package aur class milkar dhundhte hain. Aap classroom mein ek class rakhte ho. Do subjects ek class mein mat daalo, login aur math. Split. Page object jaisa: ek cheez ek ghar. Helper method tab banao jab dono tests use karen. Abhi helper nahi hai. Dono methods seedhe hain. Seedha theek hai.

Static methods is model mein hain taaki main bina object ke call kare. Real JUnit instance methods chalata hai, har test pe naya object, taaki fields share na hon. Yahan fields nahi hain, isliye static theek hai. Google ke tests instance hote honge. Aap farq note karo. Jab aap field add karo, static mat rakhna, warna doosra test pehle ki value dekh lega. Woh shared data hai, flaky ka cousin. Abhi koi field nahi. Safe hai.

### 2.2 Kya import nahi

org.junit.jupiter.api.Test import mat karo. Class nahi milegi. Google ke monorepo mein jar hoga. Yahan nahi. Aap if likhte ho. Comment batata hai ki annotation yahan hota. Reader ko pata chalta hai yeh tutorial ka copy nahi jo chal nahi sakta. Chal sakta hai, javac se. Output match hota hai. Yahi course ka rule hai. Jab aap Maven project banao, tab dependency docs se lo. Version invent mat karo.

Display name aur tags baad ki cheezein hain. Abhi method ka naam hi display hai. Google jaisi report lambi hoti hogi. Aap do lines se kaam chalate ho. Tags smoke nightly TestNG chapter mein aayenge model ke roop mein. JUnit 5 mein bhi tags hote hain. Aap ek baar structure pakdo. Phir tags. Phir assertions ka alag chapter, kyunki assertEquals alag sawal hai. Structure pehle: method, class, call.

## 3. Independent

### 3.1 Kyun

testAdd ko testZero ki zaroorat nahi. Dono apna actual khud banate hain. Google jaisi parallel suite tabhi safe hai jab yeh sach ho. Aap abhi parallel nahi chala rahe. Aap habit bana rahe ho. Agar testZero testAdd ke static total pe depend kare to order badalte hi fail. Model mein aisa kuch nahi. Aap dekh sakte ho dono methods ke andar numbers hain, bahar nahi. Yahi independence hai. Interview mein yahi dikhao.

Setup method baad mein aayega, har test se pehle. Woh shared setup theek hai jab woh fresh data banaye, purana data na padhe. Google ke @BeforeEach jaisa. Yahan nahi hai. Aap note karo: fresh, not leftover. Abhi do methods itne chhote hain ki setup ki zaroorat nahi. Setup tab likho jab duplicate ho. Pehle se mat likho. Khali setup framework ka khali folder jaisa hai.

### 3.2 Fail ek method

Agar testAdd fail ho aur testZero pass, to aap sirf add wala rule dekhte ho. Poori class red nahi. Google jaisi report method ka naam dikhati hai. Aapka println bhi. Isliye do calls hain, ek combined nahi. Assignment mein aap testAdd ko galat expect dekar fail dikha sakte ho, nayi class mein. Purani file pass rehne do. Do lines pass is page ka lock hain. Fail ka sample assertions chapter mein hai, 90 versus 100.

Ek method ke andar do asserts tab theek hain jab woh ek hi behaviour ke do hisse hon. 2+2 aur phir naam check, alag sawal hain. Unhe mat milao. Google style aksar ek assert per test kehti hai. Aap use rule ki tarah nahi, smell ki tarah lo. Do asserts hon to poocho kya dono ek sawal hain. Nahi to split. Yahan har method ek assert hai. Saaf hai.

## 4. Aage assert

### 4.1 Kya aayega

Agle chapter mein assertEquals aur assertThrows ka model hai. 100 expected total pass. 90 fail with numbers. bad qty throw karega aur catch pass bolega. Google ke tests yahi do assertions bahut use karte honge. Aap unka code nahi dekhte. Aap if aur catch dekhte ho. Structure is chapter ka hai. Message agle ka. Dono milkar test bante hain. Bina structure ke message ek script hai. Bina message ke structure khali method hai.

Assignment: nayi class mein 3+1 ko pass adds to 4 jaisa chalao aur ek galat expect se fail line nikalo. concept-model. JunitShape.java mat badalna. Google ka test class copy mat karna. Do lines. Naam behaviour ho. Import nahi. Jab yeh chal jaye, aap method aur class ka farq bol sakte ho. Yahi is chapter ka exam hai.

### 4.2 Bolna

Ek minute: a JUnit test is a method. The class groups them. I ran two methods from main because the jar is not here. The names are adds to 4 and adds zero. A real runner may reorder them, so I keep tests independent. Google is the story. Phir do pass lines dikhao. Itna kaafi hai. @Test ka import whiteboard pe mat likho. Woh chalega nahi.

Data-driven chapter teen cases ek loop mein dikhayega. Structure wahi rahega: ek method, kai rows. Abhi do methods, ek-ek row. Aap dono shapes jaan lo. Google parameterized tests use karti hogi. Aap pehle seedha method pakdo. Phir loop. Loop bina naam ke sirf numbers hain. Naam ke saath woh cases hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A test is a method. The class is the group. | Test ek method hai. Class group hai.
line: The names are adds to 4 and adds zero. | Naam adds to 4 aur adds zero hain.
line: A real runner may reorder methods. | Real runner methods ka order badal sakta hai.
line: I keep each test independent. | Har test ko independent rakhta hoon.
line: I did not import JUnit. | Maine JUnit import nahi kiya.
line: Abhi if hi assert hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Method.** testAdd actual 4 expect karta hai. testZero actual 2 expect karta hai. Dono alag methods hain kyunki sawal alag hai. Ek method mein dono if ghusaoge to fail yeh nahi batayega kaun sa toota. Google jaisi library mein chhote tests rehte hain. Aap classroom mein bhi chhote rakhte ho. Main sirf call karta hai, logic methods mein hai. Yahi runner ka kaam hai: dhundo aur chalao. Yahan dhundhne wala aap ho, array ya seedha call. Annotation baad mein dhundhega. Abhi aap call likhte ho.
- **2. Class ka kaam.** Class ka naam subject bole. JunitShape theek hai is page ke liye. PriceMathTest aur behtar hota agar yahi production hota. Google jaisi repo mein package aur class milkar dhundhte hain. Aap classroom mein ek class rakhte ho. Do subjects ek class mein mat daalo, login aur math. Split. Page object jaisa: ek cheez ek ghar. Helper method tab banao jab dono tests use karen. Abhi helper nahi hai. Dono methods seedhe hain. Seedha theek hai.
- **3. Independent.** testAdd ko testZero ki zaroorat nahi. Dono apna actual khud banate hain. Google jaisi parallel suite tabhi safe hai jab yeh sach ho. Aap abhi parallel nahi chala rahe. Aap habit bana rahe ho. Agar testZero testAdd ke static total pe depend kare to order badalte hi fail. Model mein aisa kuch nahi. Aap dekh sakte ho dono methods ke andar numbers hain, bahar nahi. Yahi independence hai. Interview mein yahi dikhao.
- **4. Aage assert.** Agle chapter mein assertEquals aur assertThrows ka model hai. 100 expected total pass. 90 fail with numbers. bad qty throw karega aur catch pass bolega. Google ke tests yahi do assertions bahut use karte honge. Aap unka code nahi dekhte. Aap if aur catch dekhte ho. Structure is chapter ka hai. Message agle ka. Dono milkar test bante hain. Bina structure ke message ek script hai. Bina message ke structure khali method hai.
- **5. Edge.** Field add karo to static mat rakhna.

## Practice Questions

1. JunitShape kya print karta hai?

:::answer
**Jawab:** pass adds to 4 aur pass adds zero.

1. Do methods hain.
2. main runner ka model hai.
3. @Test import nahi hai.
4. Google runner claim nahi hai.

**Edges:** concept-model comment hai.
:::

2. Class aur method mein farq kya hai?

:::answer
**Jawab:** Class group hai. Method ek test hai.

1. Do subjects ek class mein nahi.
2. Naam behaviour hai.
3. Helper tab jab duplicate ho.
4. Static is model mein hai kyunki field nahi.

**Edges:** Field add karo to static mat rakhna.
:::

3. Real JUnit order kyun promise nahi karta?

:::answer
**Jawab:** Methods independent hone chahiye. Order maangna shared data ki smell hai.

1. Model ka order output ke liye fixed hai.
2. Array ulta karoge to output tootega.
3. Nayi class mein naya expected.
4. Independence ka matlab result order pe na ho.

**Edges:** Dono ideas saath hain.
:::

4. Import kyun nahi?

:::answer
**Jawab:** Class path pe nahi hai. Compile tootega. if kaafi hai.

1. Version invent mat karo.
2. Comment sach bolta hai.
3. Maven tab jab project ho.
4. Output match hota hai.

**Edges:** Tutorial jo na chale use mat likho.
:::

5. Ek method fail ho to class ka kya hota hai?

:::answer
**Jawab:** Sirf wahi method red hota hai. Doosra pass reh sakta hai. Naam batata hai kaun.

1. Do calls isliye hain.
2. Fail sample agle chapter mein hai.
3. Purani file pass rehne do.
4. Ek assert ek sawal.

**Edges:** Do asserts hon to poocho split.
:::

6. Setup abhi kyun nahi?

:::answer
**Jawab:** Duplicate nahi hai. Khali setup khali folder jaisa hai. Fresh data baad mein.

1. BeforeEach jaisa fresh hona chahiye.
2. Leftover shared data hai.
3. Abhi numbers method ke andar hain.
4. Pehle se mat likho.

**Edges:** Google style claim nahi, idea hai.
:::

## Assignment

Nayi class: 3+1 se pass line aur ek galat expect se fail line. concept-model, koi import nahi. JunitShape.java mat badalna. Google test copy mat karna. Naam behaviour ho. Do lines.

## Q&A

:::qa
JUnit test kya hota hai?
---
Ek method jise runner chalata hai. Yahan main chalata hai kyunki jar nahi hai. Class group hai, test nahi.

Naam adds to 4 jaisa ho. test1 kharab hai. concept-model comment hai. Google runner claim nahi.
:::

:::qa
Real runner order kyun nahi deta?
---
Tests independent hone chahiye. Order maangna shared state ki smell hai. Model ka array output ke liye fixed hai.

Result order pe depend na kare. Yahi independence hai.
:::

:::qa
@Test import kyun nahi?
---
Class missing hai. Compile tootega. if wahi kaam dikhata hai. Version invent nahi karte.

Jab Maven project ho, docs se lo. Yahan comment sach bolta hai.
:::

:::qa
Do asserts ek method mein kab theek hain?
---
Jab woh ek hi behaviour ke do hisse hon. Alag sawal hon to split. Smell hai, law nahi.

Yahan har method ek assert hai. Fail ek naam pe rukta hai.
:::

:::qa
Static method aur instance mein farq kya hai?
---
Model static hai kyunki field nahi. Real JUnit har test pe naya object banata hai taaki field share na ho.

Field add karo to static mat rakhna. Woh shared data hai.
:::

:::qa
Setup method abhi kyun nahi likhte?
---
Duplicate nahi hai. Khali setup bekaar hai. Jab dono tests same fresh data maange tab likho.

Leftover padhna galat setup hai. Fresh chahiye.
:::

