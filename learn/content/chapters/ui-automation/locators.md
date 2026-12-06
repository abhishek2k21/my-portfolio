---
title: Locators
slug: locators
section: ui-automation
description: "Locator woh string hai jo element dhundhti hai. Stable id ya data-test rakho. Absolute xpath chhodo."
tags: [locator, css, xpath]
---

## Introduction

Locator woh string hai jisse automation ek element ko dhoondhti hai. Id sabse seedha hota hai jab woh stable ho, jaise login-button. CSS un attributes pe chal sakta hai jo team ne test ke liye rakhe, jaise data-test. XPath powerful hai aur absolute xpath sabse kamzor hai kyunki woh poora html path likhta hai. Lesson screen ek search box hai. Yeh Amazon ka private DOM nahi hai. Yeh classroom page hai jisme id login-button ho sakta hai aur na ho to data-test=login. Program LocatorPick yahi faisla print karta hai. Browser start nahi hota.

Fresher aksar jo bhi xpath tool de de use copy kar leta hai. Woh xpath kal toot jata hai jab ek div aur lag jaye. Aapka kaam yeh hai ki aap locator ko user ke kaam se jodo, page ke accident se nahi. Agar button ka text badalta hai to text locator bhi toota hai. Agar id build ke saath random ho jaye to id bhi toota hai. Stable ka matlab team ne jo naam jaan boojh kar rakha. Is chapter ke dono programs concept-model hain. Comment wahi kehta hai. Output deterministic hai taaki aap string ko expected se match kar sako.

## 1. Kaun si string

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Kaun si string
subtitle: Jaise Amazon search box ka locator dikhaye
nodes: Id | Test | Css | Text
captions: stable | attr | short | last
pill: ok | focus
step: 1. Id | Stable id pehli choice hoti hai. | focus: 0
step: 2. Test | data-test tab aata hai jab id na ho. | focus: 1
step: 3. Css | CSS un dono ko chhota likhta hai. | focus: 2
step: 4. Text | Visible text aakhri choice hai. | focus: 3
:::

### 1.1 Pehla choice

:::steps
title: Pehla choice
subtitle: Jaise Amazon aur Pehla choice
nodes: Id | Test | Css | Text
captions: stable | attr | short | last
pill: ok | focus
step: 1. Id | Stable id pehli choice hoti hai. | focus: 0
step: 2. Test | data-test tab aata hai jab id na ho. | focus: 1
step: 3. Css | CSS un dono ko chhota likhta hai. | focus: 2
step: 4. Text | Visible text aakhri choice hai. | focus: 3
:::

Choice ka order yaad rakho. Pehle stable id, phir data-test ya data-testid, phir ek chhota css jo role ya name use kare, aakhir mein visible text. Text isliye aakhri hai kyunki copy badalti hai aur kai buttons ka text same ho sakta hai. Lesson login button ka id login-button hai. Program true pe `css #login-button` print karta hai. Jab hasId false ho to `css [data-test=login]` print hota hai. Yeh Selenium ka findElement nahi hai. Yeh woh string hai jo aap page object mein rakhenge. Amazon jaisi site ka real id yahan nahi hai.

CSS ko is page pe isliye likha hai kyunki woh id aur attribute dono ko ek style mein rakhta hai. Aap xpath se bhi id likh sakte ho, lekin css chhota hai aur padhne mein seedha hai. Index wala css, jaise div:nth-child(3), absolute xpath jaisa hi kamzor hai. Index tab badalta hai jab koi banner upar aa jaye. Locator review mein index dekhte hi ruk jao. Lesson rule: no nth-child unless the list order is the rule you are testing. Search result ka order alag case hai. Login button ka index nahi hona chahiye.

Yeh concept-model hai. Browser start nahi hota. Program sirf locator string choose karke print karta hai.

```java LocatorPick.java run
public class LocatorPick {
    static String choose(boolean hasId) {
        if (hasId) {
            return "css #login-button";
        }
        return "css [data-test=login]";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(choose(true));
        System.out.println(choose(false));
    }
}
```

**Expected output**

```output
css #login-button
css [data-test=login]
```

### 1.2 Absolute xpath

:::steps
title: Absolute xpath
subtitle: Jaise Amazon aur Absolute xpath
nodes: Path | Reject | Keep | Why
captions: long | no | id | break
pill: ok | focus
step: 1. Path | html body div wala path lamba hota hai. | focus: 0
step: 2. Reject | Program use reject print karta hai. | focus: 1
step: 3. Keep | css id ko keep print karta hai. | focus: 2
step: 4. Why | Ek naya div absolute path tod deta hai. | focus: 3
:::

LocatorReject do strings judge karta hai. Jo `/html/body` se shuru ho use reject absolute xpath kehta hai. Jo `css #` se shuru ho use keep stable id kehta hai. Output do lines hai. Yeh batata hai ki aap tool ki pehli suggestion ko blindly mat lo. Absolute path aaj chal sakta hai aur kal ek wrapper div se toot sakta hai. Fail tab flaky lagega jab asal mein locator kharab hai. Flaky ka matlab test bina product change ke pass aur fail ho. Yahan product nahi badla, page ka wrapper badla. Locator ko us change se bachana aapka kaam hai.

Review checklist chhoti rakho. Kya locator id ya data-test hai? Kya usme index hai? Kya usme poora text copy hai jo marketing badal sakti hai? Teen naa hon to locator wapas likho. Amazon jaisi catalogue pe text bahut badalta hai. Aap classroom button pe id maango, developer se, bina private DOM ke. Agar id nahi mil sakti to data-test maango. XPath tab rakho jab relation hi rule ho, jaise label ke baad wala input. Relation ko chhota likho, root se nahi. Program aapko yaad dilata hai: lamba path reject, stable id keep.

Absolute xpath ko reject kiya jata hai. Stable id ko rakha jata hai. Koi Selenium call nahi hai.

```java LocatorReject.java run
public class LocatorReject {
    static String judge(String locator) {
        if (locator.startsWith("/html/body")) {
            return "reject absolute xpath";
        }
        if (locator.startsWith("css #")) {
            return "keep stable id";
        }
        return "review";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(judge("/html/body/div[2]/button"));
        System.out.println(judge("css #login-button"));
    }
}
```

**Expected output**

```output
reject absolute xpath
keep stable id
```

## 2. Page object se pehle

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Page object se pehle
subtitle: Jaise Amazon string ek jagah dikhaye
nodes: Find | Name | Reuse | Change
captions: once | field | calls | edit
pill: ok | focus
step: 1. Find | Locator test method ke beech mein mat chhupao. | focus: 0
step: 2. Name | Use ek field ka naam do. | focus: 1
step: 3. Reuse | Do tests wahi field padhein. | focus: 2
step: 4. Change | Id badle to ek edit kaafi hai. | focus: 3
:::

### 2.1 Ek jagah

:::steps
title: Ek jagah
subtitle: Jaise Amazon aur Ek jagah
nodes: Find | Name | Reuse | Change
captions: once | field | calls | edit
pill: ok | focus
step: 1. Find | Locator test method ke beech mein mat chhupao. | focus: 0
step: 2. Name | Use ek field ka naam do. | focus: 1
step: 3. Reuse | Do tests wahi field padhein. | focus: 2
step: 4. Change | Id badle to ek edit kaafi hai. | focus: 3
:::

Locator ko test ke har step mein copy karna quality todta hai. Ek id badli aur das tests toote. Page object baad mein aayega. Abhi itna kaafi hai ki string ek constant mein rahe. Lesson constant USER jaisa idea PageAction mein dikhega. Yahan aap LocatorPick ki string ko ek naam se socho: LOGIN. Test yeh kahe: click LOGIN. Test yeh na kahe: click css #login-button har jagah. Amazon jaisi site pe button ka id ek sprint mein badal sakta hai. Ek constant ek edit hai. Dus copies dus edits hain. Fresher ko yahi farq pehle din samajhna chahiye.

Constant ka naam user ke kaam se rakho, html se nahi. LOGIN, SEARCH, ADD_TO_CART. DIV_2_BUTTON naam kharab hai kyunki woh structure batata hai. Jab structure badle, naam jhootha ho jayega. String badal sakti hai, naam nahi, jab tak kaam wahi rahe. Yeh page object ka pehla niyam hai. Aap abhi class nahi bana rahe. Aap naam choose kar rahe ho. Interview mein bolo: I keep the locator in one place and I name it for the action. Us line ke baad aap program ka output dikha sakte ho, browser ke bina.

### 2.2 Galat string

:::steps
title: Galat string
subtitle: Jaise Amazon aur Galat string
nodes: Index | Copy | Long | Fix
captions: nth | text | xpath | id
pill: ok | focus
step: 1. Index | Index wala locator ruk ke dekho. | focus: 0
step: 2. Copy | Poora marketing sentence locator mat banao. | focus: 1
step: 3. Long | html se shuru path reject hai. | focus: 2
step: 4. Fix | Id ya data-test se badlo. | focus: 3
:::

Weak string ki pehchan teen nishaan se hoti hai. Pehla, `/html` ya bahut saare div. Doosra, nth-child ya [1]. Teesra, ek lamba sentence jo button ke andar dikhta hai. Inme se koi bhi ho to aap LocatorReject wala sawal poocho: keep ya reject? Lesson mein absolute path reject hai aur css id keep hai. Aap apna teesra example notebook mein likho, jaise button:contains('Buy now') jab text badalne wala ho. Use review mark karo. Amazon jaisi listing pe Buy now ka text offer ke saath badal sakta hai. Classroom button ka text lesson-login rakho aur id ko asli locator banao.

Agar stable id possible na ho to aap fail mat chhupao. Aap ticket likho: login control needs a data-test. Yeh testing ka kaam hai, sirf script ka nahi. Bina us attribute ke aapka suite kal tootega aur log product ko dosh denge. Locator ka bug bhi bug hai, lekin use product bug se alag likho. Title: test cannot find login without a stable hook. Actual: only absolute xpath exists. Expected: data-test=login. Build lesson-42. Yeh report developer ko clear kaam deta hai. Program jo string choose karta hai, wahi aapka expected hook hai.

## 3. Search box

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Search box
subtitle: Jaise Amazon ek field ek locator dikhaye
nodes: Box | Go | List | Split
captions: input | click | result | three
pill: ok | focus
step: 1. Box | Search input ka apna locator hota hai. | focus: 0
step: 2. Go | Search button ka apna locator hota hai. | focus: 1
step: 3. List | Result list ka apna locator hota hai. | focus: 2
step: 4. Split | Teen strings teen kaam hain. | focus: 3
:::

### 3.1 Field aur button

:::steps
title: Field aur button
subtitle: Jaise Amazon aur Field aur button
nodes: Box | Go | List | Split
captions: input | click | result | three
pill: ok | focus
step: 1. Box | Search input ka apna locator hota hai. | focus: 0
step: 2. Go | Search button ka apna locator hota hai. | focus: 1
step: 3. List | Result list ka apna locator hota hai. | focus: 2
step: 4. Split | Teen strings teen kaam hain. | focus: 3
:::

Ek search flow mein teen locators hote hain, ek nahi. Input jahan aap 'notebook' likhte ho. Button jo search chalata hai. List jahan pehla item dikhta hai. Teen ko ek xpath mein jodna atomic rule todta hai. Fail yeh nahi batayega type hua ya click hua ya list khali thi. Alag strings, alag steps. Lesson names: SEARCH_BOX, SEARCH_GO, RESULT_LIST. Aap inhe abhi constant socho. Amazon jaisi search pe yeh teen hamesha hote hain. Aap unke real selectors claim nahi karte. Aap classroom ids search-box, search-go, result-list rakhte ho.

Result list ka locator tab theek hai jab woh pehla item pakde, poora page nahi. `css [data-test=result-list] li` jaise idea theek hai agar list ka order hi rule ho. Agar aap sirf pehle item ka text chahte ho to text assertion alag hai, locator alag hai. Locator element dhundhta hai. Assertion text check karti hai. Dono ko ek string mein mat milao. Yeh baad ke wait chapter se bhi judta hai: list visible hone ke baad assertion. Abhi locator ko visibility se mat ladwao. Pehle sahi string, phir wait. Program sirf string print karta hai, isliye wait ka bug is output mein nahi aayega.

### 3.2 Dynamic id

:::steps
title: Dynamic id
subtitle: Jaise Amazon aur Dynamic id
nodes: Random | Spot | Ask | Hook
captions: build | sign | dev | test
pill: ok | focus
step: 1. Random | Id mein random number ho to woh stable nahi. | focus: 0
step: 2. Spot | Do runs ka html compare karo. | focus: 1
step: 3. Ask | Developer se data-test maango. | focus: 2
step: 4. Hook | Hook ka naam kaam se rakho. | focus: 3
:::

Dynamic id woh hai jo har render pe badal jaye, jaise input-8492. Aap use stable samajh kar copy karoge to agla run fail hoga. Do baar page kholo aur id compare karo. Badla to data-test maango. Lesson mein aap random id ko reject list mein rakhte ho, absolute xpath ke saath. Program abhi random id nahi dekhta. Aap notebook mein teesra judge likh sakte ho: if the id ends with a long number, reject. Amazon jaisi site frameworks use karti hogi jo aise ids banate hain. Aap unka stack claim nahi karte. Aap sign pehchante ho: number badla, locator kharab.

Hook ka naam short aur stable rakho. data-test=login theek hai. data-test=button1 kamzor hai kyunki button1 kaam nahi batata. Aap developer ko example do: data-test=login on the submit control. Yeh chhota change hai aur suite ko saal bhar bachata hai. Ticket mein program ki do lines attach kar sakte ho taaki expected string dikhe. Concept-model hone ka matlab yeh hai ki Selenium yahan nahi chala. Matlab yeh nahi ki string jhoothi hai. String wahi hai jo baad mein real driver ko doge. Abhi aap use print karke seekhte ho.

## 4. Interview

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Interview
subtitle: Jaise Amazon order bolo dikhaye
nodes: Order | Avoid | Name | Model
captions: id | xpath | field | print
pill: ok | focus
step: 1. Order | Id, phir data-test, phir chhota css. | focus: 0
step: 2. Avoid | Absolute xpath aur index avoid. | focus: 1
step: 3. Name | String ek naam ke peeche rakho. | focus: 2
step: 4. Model | Program string print karta hai, browser nahi. | focus: 3
:::

### 4.1 Tees second

:::steps
title: Tees second
subtitle: Jaise Amazon aur Tees second
nodes: Order | Avoid | Name | Model
captions: id | xpath | field | print
pill: ok | focus
step: 1. Order | Id, phir data-test, phir chhota css. | focus: 0
step: 2. Avoid | Absolute xpath aur index avoid. | focus: 1
step: 3. Name | String ek naam ke peeche rakho. | focus: 2
step: 4. Model | Program string print karta hai, browser nahi. | focus: 3
:::

Interview mein tees second ka jawab: I prefer a stable id, then a data-test attribute, then a short css. I avoid absolute xpath and nth-child unless the order is the rule. I keep the string in one named place. The numbers and ids on my example are a lesson, not a private DOM from Amazon. Phir aap LocatorPick ka output bolo: css #login-button jab id ho, warna css data-test login. Itna kaafi hai. Lamba xpath whiteboard pe mat likho. Woh aapko weak dikhata hai. Chhoti string confidence dikhati hai.

Agar woh poochein Selenium aur Playwright mein locator alag hota hai kya, to bolo idea same hai, syntax thoda alag ho sakta hai. Dono ko stable hook chahiye. Is course mein dono baad mein apne flow chapters mein aayenge, concept-model ke saath, kyunki driver yahan install nahi hai. Aaj ka skill string choose karna hai. Kal ka skill us string pe wait lagana hai. Wait bina sahi locator ke galat element pe click karega. Isliye locator pehle chapter hai. Amazon jaisi search pe galat element ka matlab galat product. Classroom mein galat string ka matlab galat button.

### 4.2 Aaj ka table

:::steps
title: Aaj ka table
subtitle: Jaise Amazon aur Aaj ka table
nodes: Name | String | Keep | Note
captions: LOGIN | css | yes | why
pill: ok | focus
step: 1. Name | Kaam ka naam likho. | focus: 0
step: 2. String | Locator string likho. | focus: 1
step: 3. Keep | Keep ya reject likho. | focus: 2
step: 4. Note | Agar reject ho to reason likho. | focus: 3
:::

Aaj ka table char columns ka hai: name, string, keep or reject, reason. Teen rows: LOGIN with css #login-button keep, FALLBACK with css data-test login keep, ABSOLUTE with the html body path reject. Reason column mein likho wrapper div will break this. Program ki lines pehli do rows se match karni chahiye. Teesri row aapka extra hai. Amazon ka real html mat scrape karo is exercise ke liye. Classroom strings kaafi hain. Jab table poora ho, aap agle chapter ke wait ko inhi strings pe lagaoge. Hidden button pe click nahi, wait.

Agar aap apna judge likho to nayi class rakho, LocatorPick ko mat badalna. Public class ka naam file se match kare. Comment mein concept-model likho kyunki aap browser ka natak kar rahe ho. Output fixed rakho. Random id generate mat karna, warna expected toot jayega. Yahi rule baaki UI chapters mein chalta hai. Hum tool ko model karte hain, start nahi karte. String sachchi honi chahiye. Side effect nahi hona chahiye. Jab yeh clear ho, wait ka faisla agla sawal hai: click, wait, ya timeout.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I prefer a stable id, then a data-test attribute. | Pehle stable id, phir data-test.
line: I avoid an absolute xpath. | Absolute xpath avoid karta hoon.
line: The locator string lives in one named place. | Locator string ek naam ke peeche rehti hai.
line: A random id is not a stable hook. | Random id stable hook nahi hai.
line: No browser starts in this lesson. | Is lesson mein browser start nahi hota.
line: Three search jobs need three locators. | Search ke teen kaam teen locators maangte hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Kaun si string.** Choice ka order yaad rakho. Pehle stable id, phir data-test ya data-testid, phir ek chhota css jo role ya name use kare, aakhir mein visible text. Text isliye aakhri hai kyunki copy badalti hai aur kai buttons ka text same ho sakta hai. Lesson login button ka id login-button hai. Program true pe `css #login-button` print karta hai. Jab hasId false ho to `css [data-test=login]` print hota hai. Yeh Selenium ka findElement nahi hai. Yeh woh string hai jo aap page object mein rakhenge. Amazon jaisi site ka real id yahan nahi hai.
- **2. Page object se pehle.** Locator ko test ke har step mein copy karna quality todta hai. Ek id badli aur das tests toote. Page object baad mein aayega. Abhi itna kaafi hai ki string ek constant mein rahe. Lesson constant USER jaisa idea PageAction mein dikhega. Yahan aap LocatorPick ki string ko ek naam se socho: LOGIN. Test yeh kahe: click LOGIN. Test yeh na kahe: click css #login-button har jagah. Amazon jaisi site pe button ka id ek sprint mein badal sakta hai. Ek constant ek edit hai. Dus copies dus edits hain. Fresher ko yahi farq pehle din samajhna chahiye.
- **3. Search box.** Ek search flow mein teen locators hote hain, ek nahi. Input jahan aap 'notebook' likhte ho. Button jo search chalata hai. List jahan pehla item dikhta hai. Teen ko ek xpath mein jodna atomic rule todta hai. Fail yeh nahi batayega type hua ya click hua ya list khali thi. Alag strings, alag steps. Lesson names: SEARCH_BOX, SEARCH_GO, RESULT_LIST. Aap inhe abhi constant socho. Amazon jaisi search pe yeh teen hamesha hote hain. Aap unke real selectors claim nahi karte. Aap classroom ids search-box, search-go, result-list rakhte ho.
- **4. Interview.** Interview mein tees second ka jawab: I prefer a stable id, then a data-test attribute, then a short css. I avoid absolute xpath and nth-child unless the order is the rule. I keep the string in one named place. The numbers and ids on my example are a lesson, not a private DOM from Amazon. Phir aap LocatorPick ka output bolo: css #login-button jab id ho, warna css data-test login. Itna kaafi hai. Lamba xpath whiteboard pe mat likho. Woh aapko weak dikhata hai. Chhoti string confidence dikhati hai.

## Practice Questions

1. Locator choose karne ka order kya hai?

:::answer
**Jawab:** Stable id, phir data-test, phir chhota css. Absolute xpath aur index aakhri mein nahi, avoid.

1. Text tab jab aur kuch na ho.
2. Index tab jab order hi rule ho.
3. String ek naam ke peeche rakho.
4. Program browser start nahi karta.

**Edges:** Random id stable nahi hoti.
:::

2. LocatorPick kya print karta hai?

:::answer
**Jawab:** hasId true pe css #login-button. false pe css [data-test=login].

1. Yeh concept-model hai.
2. FindElement call nahi hoti.
3. Output do lines hai.
4. String baad mein page object mein jayegi.

**Edges:** Amazon ka real DOM claim nahi hai.
:::

3. Absolute xpath kyun reject hai?

:::answer
**Jawab:** Ek naya div path tod deta hai. Fail flaky lagta hai jab locator kharab ho.

1. Program /html/body pe reject print karta hai.
2. css id pe keep print hota hai.
3. Flaky ka matlab bina product change ke pass aur fail.
4. Relation chhota likho, root se nahi.

**Edges:** Wrapper badla, product rule nahi.
:::

4. Search flow mein kitne locators hote hain?

:::answer
**Jawab:** Teen: input, button, aur result list. Ek xpath mein mat jodo.

1. Alag strings se fail ka reason dikhta hai.
2. Names SEARCH_BOX, SEARCH_GO, RESULT_LIST.
3. Assertion text locator se alag hai.
4. Classroom ids search-box jaise rakho.

**Edges:** List order tab locator ka hissa hai jab wahi rule ho.
:::

5. Dynamic id ko kaise pehchaanoge?

:::answer
**Jawab:** Do runs mein number badle, jaise input-8492. Phir data-test maango.

1. Random id reject list mein hai.
2. data-test=login theek hai.
3. data-test=button1 kamzor hai.
4. Ticket mein expected hook likho.

**Edges:** Stack claim mat karo. Sign pehchano.
:::

6. Locator bug aur product bug alag kaise likhte ho?

:::answer
**Jawab:** Title: test cannot find login without a stable hook. Expected: data-test=login. Product rule alag id mein.

1. Actual: only absolute xpath exists.
2. Build lesson-42 likho.
3. Program ki string expected hook hai.
4. Product fail ko is id mein mat chipkao.

**Edges:** Bina hook ke suite kal tootega.
:::

## Assignment

Teen rows ka locator table banao: ek keep id, ek keep data-test, ek reject absolute xpath. Har row mein name, string, aur reason ho. Phir ek nayi Java class likho jo ek aur weak sign judge kare, jaise id ke end mein lamba number ho to reject. Concept-model comment rakho. LocatorPick.java mat badalna. Browser mat kholna. Output fixed rakho.

## Q&A

:::qa
Aap locator kaise choose karte ho?
---
Stable id pehle, phir data-test, phir chhota css. Absolute xpath aur index tab tak nahi jab tak order hi rule na ho. String ek naam ke peeche rehti hai.

Lesson output css #login-button ya css data-test login hai. Yeh Amazon ka private DOM nahi hai. Program concept-model hai, browser start nahi hota.
:::

:::qa
Absolute xpath flaky kyun lagta hai?
---
Ek wrapper div path tod deta hai. Product rule nahi badla, phir bhi test fail ho jata hai. Agli run div hat jaye to pass. Yahi flaky ka matlab hai: bina product change ke pass aur fail.

Isliye program us path ko reject kehta hai aur css id ko keep. Locator ko structure ke accident se bachao.
:::

:::qa
data-test=button1 kamzor kyun hai?
---
Naam kaam nahi batata. Button1 login bhi ho sakta hai aur cancel bhi. Jab doosra button aaye, naam jhootha ho jayega.

data-test=login kaam batata hai. Developer ko example do. Chhota attribute suite ko lambi umar deta hai. Ticket mein yahi expected hook likho.
:::

:::qa
Teen search locators kyun hain?
---
Input, button, aur list alag kaam hain. Ek string mein jodoge to fail yeh nahi batayega type hua, click hua, ya list khali thi.

Assertion text ka kaam locator se alag hai. Pehle element dhoondo, phir text check karo. Classroom ids search-box, search-go, result-list hain.
:::

:::qa
Concept-model comment kyun hai?
---
Kyunki Selenium ya Playwright yahan driver ke saath nahi chal rahe. Program string choose karta hai aur print karta hai. Browser daemon nahi hai.

String phir bhi wahi hai jo baad mein driver ko doge. Comment yeh kehta hai ki yeh natak hai, jhootha locator nahi. Output fixed hai.
:::

:::qa
Dynamic id ko stable id se kaise alag karoge?
---
Do baar page kholo. Number badla to dynamic hai, jaise input-8492. Stable id dono runs mein same rehti hai.

Dynamic ko copy mat karo. data-test maango. Program abhi yeh case nahi chalata. Aap use notebook ke judge mein likh sakte ho, nayi class mein.
:::

