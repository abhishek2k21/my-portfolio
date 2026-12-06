---
title: "Page Object"
slug: page-object
section: ui-automation
description: "Page class locator rakhti hai aur method user ka action bolta hai. Test steps ko baar baar nahi likhta."
tags: [page-object, pom]
---

## Introduction

Page object ek class hai jo ek screen ke locators aur us screen ke actions rakhti hai. Test yeh nahi kehta ki css #user dhundo. Test yeh kehta hai login with demo. Method ke andar locator, wait, aur click chhupe hote hain. Lesson screen ek ride request hai. Yeh Uber ka private app nahi hai. Yeh classroom page hai jisme user field, password field, aur login button hain. PageAction user locator print karta hai, demo pe login submitted, khali user pe stay. PageSplit do pages alag karta hai: LoginPage submit, HomePage title visible. Dono concept-model hain. Browser nahi khulta.

Fresher test method mein poora html likh deta hai. Jab button badle, das tests badalte hain. Page object ek jagah badalta hai. Yeh locator chapter ka constant hi hai, class ke roop mein. Wait bhi method ke andar rehta hai, test ke andar nahi. Agar login fail ho to test ko pata chalta hai method ne stay return kiya, yeh nahi ki kaun sa div tha. Uber jaisi app kai screens rakhti hai. Aap unke real screens claim nahi karte. Aap do classroom pages rakhte ho taaki split dikhe. Ek class mein poora app mat daalo.

## 1. Class ka kaam

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Class ka kaam
subtitle: Jaise Uber login method dikhaye
nodes: Field | Method | Full | Empty
captions: css | submit | go | stay
pill: ok | focus
step: 1. Field | USER locator ek field hai. | focus: 0
step: 2. Method | submit action ka naam hai. | focus: 1
step: 3. Full | demo aur lesson pe login submitted. | focus: 2
step: 4. Empty | Khali user pe stay. | focus: 3
:::

### 1.1 Fields aur action

:::steps
title: Fields aur action
subtitle: Jaise Uber aur Fields aur action
nodes: Field | Method | Full | Empty
captions: css | submit | go | stay
pill: ok | focus
step: 1. Field | USER locator ek field hai. | focus: 0
step: 2. Method | submit action ka naam hai. | focus: 1
step: 3. Full | demo aur lesson pe login submitted. | focus: 2
step: 4. Empty | Khali user pe stay. | focus: 3
:::

PageAction teen cheezein dikhata hai. USER constant css #user hai. submit tab login submitted return karta hai jab user aur pass dono bhare hon. Khali user pe stay. Output teen lines hai. Yahan click nahi ho raha. Yahan faisla ho raha hai ki action complete hua ya nahi. Wait chapter ka visible check method ke andar aayega jab aap real driver lagao. Abhi if kaafi hai. Uber jaisi request screen pe khali pickup allow nahi hota. Classroom mein khali user allow nahi hota. Aap real rider id nahi daalte. demo aur lesson classroom words hain.

Method ka naam user ki bhasha mein rakho. submit theek hai. clickCssUserButton kharab hai kyunki woh html bolta hai. Test padhte waqt aapko screen dikhni chahiye, DOM nahi. Agar naam html hai to page object fail ho gaya. Locator field private reh sakta hai. Test use directly na padhe. Lesson mein field static hai taaki main print kar sake. Baad mein field object pe hoga. Idea same hai: test string na dekhe. Uber jaisi app ke tests lamba ho jaate hain jab string har method mein hoti hai. Ek field, kai calls.

Page object ke locator strings aur ek action hai. Khali user pe stay. Demo user pe login submitted.

```java PageAction.java run
public class PageAction {
    static final String USER = "css #user";

    static String submit(String user, String pass) {
        if (user.isEmpty() || pass.isEmpty()) {
            return "stay";
        }
        return "login submitted";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(USER);
        System.out.println(submit("demo", "lesson"));
        System.out.println(submit("", "lesson"));
    }
}
```

**Expected output**

```output
css #user
login submitted
stay
```

### 1.2 Do pages

:::steps
title: Do pages
subtitle: Jaise Uber aur Do pages
nodes: Login | Home | Return | Stop
captions: submit | title | word | one
pill: ok | focus
step: 1. Login | LoginPage login submitted deti hai. | focus: 0
step: 2. Home | HomePage title visible deti hai. | focus: 1
step: 3. Return | Har page apna result deti hai. | focus: 2
step: 4. Stop | Unknown page alag line hai. | focus: 3
:::

PageSplit batata hai ki ek class ek screen hai. LoginPage ka kaam submit hai. HomePage ka kaam title dikhana hai. Dono ko ek UberPage mein daal doge to class phool jayegi aur har change risky hoga. Chhoti classes theek hain. Output do lines hai: LoginPage login submitted, HomePage title visible. Unknown page bhi method mein hai, is run mein nahi chalti. Aap assignment mein us branch ko chala sakte ho. Uber jaisi app mein map, request, aur trip alag pages hain. Aap unke naam copy nahi karte. Aap do classroom names rakhte ho taaki rule dikhe: one screen, one class.

Test do pages ko jodta hai. Woh login call karta hai, phir home ka title check karta hai. Jodne wala code test mein hota hai, page class mein nahi. Page class doosri page ko import karke flow mat banaye. Warna aapke paas ek bada god class aa jayega. Flow ka naam baad mein test ya ek chhota journey class ho sakta hai. Abhi do alag returns kaafi hain. Uber jaisa trip flow lamba hai. Classroom mein do steps kaafi hain. Concept-model isliye hai ki asli page class driver rakhti. Yahan driver ki jagah string hai.

Do pages alag actions dete hain. Login page submit karti hai. Home page title visible kehti hai.

```java PageSplit.java run
public class PageSplit {
    static String home(String page) {
        if (page.equals("LoginPage")) {
            return "login submitted";
        }
        if (page.equals("HomePage")) {
            return "title visible";
        }
        return "unknown page";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("LoginPage " + home("LoginPage"));
        System.out.println("HomePage " + home("HomePage"));
    }
}
```

**Expected output**

```output
LoginPage login submitted
HomePage title visible
```

## 2. Test patla rahe

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Test patla rahe
subtitle: Jaise Uber test sirf action bole dikhaye
nodes: Data | Call | Expect | Out
captions: demo | method | word | css
pill: ok | focus
step: 1. Data | Test data deta hai. | focus: 0
step: 2. Call | Test method call karta hai. | focus: 1
step: 3. Expect | Test expected result check karta hai. | focus: 2
step: 4. Out | CSS test mein nahi hota. | focus: 3
:::

### 2.1 Kya test mein hai

:::steps
title: Kya test mein hai
subtitle: Jaise Uber aur Kya test mein hai
nodes: Data | Call | Expect | Out
captions: demo | method | word | css
pill: ok | focus
step: 1. Data | Test data deta hai. | focus: 0
step: 2. Call | Test method call karta hai. | focus: 1
step: 3. Expect | Test expected result check karta hai. | focus: 2
step: 4. Out | CSS test mein nahi hota. | focus: 3
:::

Test mein teen lines kaafi hain. Data: demo aur lesson. Call: submit. Expect: login submitted. CSS line test mein nahi. Woh PageAction ke field mein hai. Agar aap expect ke andar bhi css likhoge to page object adhoora hai. Expected user ka result hai, locator nahi. login submitted theek hai. css #user theek nahi expected mein. Uber jaisi app pe rider ko result dikhta hai, html nahi. Aapka assert bhi wahi language bole. Program abhi assert nahi karta, print karta hai. Baad ke framework chapter mein if pass fail banega. Yahan print hi check hai.

Data test se aata hai, page se nahi. Page ko demo user hard-code mat karo. Warna har naya user nayi class maangega. Method argument lo. PageAction yahi karta hai: submit(user, pass). Khali string stay hai. Yeh negative case page ke andar hai kyunki rule screen ka hai: bina user ke aage mat badho. Business rule jo kai pages pe ho, woh test ya journey mein rahe. Split socho. Uber jaisa fare rule page object nahi hai. Woh calculation hai jo unit test mein thi. Page object sirf screen hai.

### 2.2 Kya page mein hai

:::steps
title: Kya page mein hai
subtitle: Jaise Uber aur Kya page mein hai
nodes: Locator | Wait | Click | Return
captions: string | state | act | word
pill: ok | focus
step: 1. Locator | String page ke field mein hai. | focus: 0
step: 2. Wait | Visible check method ke andar hai. | focus: 1
step: 3. Click | Click usi method mein hai. | focus: 2
step: 4. Return | Method result ka shabd return karta hai. | focus: 3
:::

Page method ka andar ka order: locator, wait, action, return. Locator chapter ki string. Wait chapter ka visible. Phir click. Phir ek shabd jo test samajh sake. Concept-model mein wait if hai aur click ek return hai. Real driver mein wait WebDriverWait hoga aur click element.click hoga. Aap woh import abhi nahi karte. Uber jaisi app ka real driver yahan nahi hai. Aap order seekhte ho. Order galat ho to test phir se html bolne lagega. Order sahi ho to test chhota rehta hai jab screen badle.

Return ko exception se mat chhupao jab stay expected ho. Khali user ek valid negative path hai. Exception tab jab page hi na mile. Dono alag hain. stay print hota hai taaki test use fail ya pass decide kare. Page khud pass fail na bole agar woh decision test ka hai. Kabhi page boolean return karti hai. Lesson mein shabd hai kyunki padhne mein seedha hai. Uber jaisa error message baad mein assertion ka expected banega. Abhi shabd login submitted aur stay kaafi hain.

## 3. Antipatterns

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Antipatterns
subtitle: Jaise Uber god class aur html naam dikhaye
nodes: Many | Split | Flow | Small
captions: screens | pages | test | ok
pill: ok | focus
step: 1. Many | Kai screens ek class mein mat daalo. | focus: 0
step: 2. Split | Har screen ki apni class. | focus: 1
step: 3. Flow | Flow test mein rakho. | focus: 2
step: 4. Small | Chhoti class change ko rokhti hai. | focus: 3
:::

### 3.1 Ek badi class

:::steps
title: Ek badi class
subtitle: Jaise Uber aur Ek badi class
nodes: Many | Split | Flow | Small
captions: screens | pages | test | ok
pill: ok | focus
step: 1. Many | Kai screens ek class mein mat daalo. | focus: 0
step: 2. Split | Har screen ki apni class. | focus: 1
step: 3. Flow | Flow test mein rakho. | focus: 2
step: 4. Small | Chhoti class change ko rokhti hai. | focus: 3
:::

God class woh hai jisme login, map, payment, aur profile sab methods hon. Koi bhi change us file ko chhuta hai. Review mushkil hota hai. PageSplit iska jawab hai. Do chhoti classes. Aap teesri tab banate ho jab teesri screen ho. Pehle se fifty methods mat banao. Uber jaisi app badi hai. Aapka classroom do pages ka hai. Jab aap selenium flow likhoge, test in do classes ko call karega. Test ke beech mein locator nahi aayega. Agar aaye to page object ka rule toota hai. Use wapas method mein le jao.

Doosra antipattern inheritance ka jungle hai. BasePage mein sab kuch, child mein kuch nahi. Inheritance tab theek hai jab sach mein shared behaviour ho, jaise open. Warna composition ya simple fields kaafi hain. Lesson mein inheritance nahi hai. Aap use tab jodo jab doosri screen wahi open use kare. Uber jaisa base class claim nahi karte. Aap simple rakho. Fresher ko pehle fields aur methods aane chahiye. Inheritance interview ka extra sawal hai, pehla design nahi.

### 3.2 Html naam

:::steps
title: Html naam
subtitle: Jaise Uber aur Html naam
nodes: Bad | Good | Read | Fix
captions: css | task | aloud | rename
pill: ok | focus
step: 1. Bad | clickDivTwo button ka naam kharab hai. | focus: 0
step: 2. Good | requestRide kaam ka naam hai. | focus: 1
step: 3. Read | Test ko zor se padho. | focus: 2
step: 4. Fix | Html sunai de to rename karo. | focus: 3
:::

Test ko zor se padho. Agar aapko div, span, ya xpath sunai de to naam galat hai. Aapko ride, login, ya fare sunai dena chahiye. Yeh chhota review hai aur bahut bugs rokta hai. PageAction ka submit is test pe pass hai. clickCssUserButton fail hota. Uber jaisi screen pe button ka text badalta hai, kaam nahi. Naam kaam pe rakho. String alag se badal sakti hai. Yahi locator chapter ka niyam class ke method pe lagta hai. Dono chapters ek design hain.

Agar team purane html naam chhod nahi rahi to aap naya method sahi naam se likho aur purana method use call kare. Ek sprint mein sab rename karna risky hai. Wrapper theek hai. Comment mein likho kyun. Concept-model mein aap seedha sahi naam rakh sakte ho kyunki koi purana suite nahi toot raha. Uber ka legacy code claim nahi karte. Aap classroom mein sahi naam se shuru karte ho. Yahi mauka hai. Baad mein aadat badalna mehnga hai.

## 4. Aage ka flow

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Aage ka flow
subtitle: Jaise Uber test pages ko jodega dikhaye
nodes: Call | Wait | Click | Model
captions: page | state | act | print
pill: ok | focus
step: 1. Call | Test page method call karega. | focus: 0
step: 2. Wait | Method andar wait karega. | focus: 1
step: 3. Click | Phir click ka result aayega. | focus: 2
step: 4. Model | Abhi bhi browser nahi khulega. | focus: 3
:::

### 4.1 Selenium aayega

:::steps
title: Selenium aayega
subtitle: Jaise Uber aur Selenium aayega
nodes: Call | Wait | Click | Model
captions: page | state | act | print
pill: ok | focus
step: 1. Call | Test page method call karega. | focus: 0
step: 2. Wait | Method andar wait karega. | focus: 1
step: 3. Click | Phir click ka result aayega. | focus: 2
step: 4. Model | Abhi bhi browser nahi khulega. | focus: 3
:::

Agle chapter mein Selenium ka flow hai: open, find, wait, click. Page object us flow ko method mein band karta hai. Bina page object ke woh char steps har test mein copy honge. Aap dono chapters ko saath padhna. Uber jaisi booking pe yahi char steps har button pe hote hain. Unhe ek baar likho. Concept-model phir bhi rahega kyunki driver nahi hai. Aap print se dekho ge ki order sahi hai. Real jar baad ki baat hai. Pehle design.

Playwright bhi page rakhta hai, naam thoda alag, idea same. Auto-wait uska extra hai. Aap page object ko tool se pehle seekh rahe ho taaki tool badle to design na toote. Uber ka stack claim nahi karte. Aap class ka boundary seekhte ho. Test data aur expect rakhe. Page locator aur wait rakhe. Yeh split interview mein ek minute mein bolo. Phir PageAction ki teen lines dikhao. Khali user stay hai, yeh negative case hai. Demo user login submitted hai, yeh happy path hai.

### 4.2 Checklist

:::steps
title: Checklist
subtitle: Jaise Uber aur Checklist
nodes: One | Name | Data | Model
captions: screen | task | args | comment
pill: ok | focus
step: 1. One | Ek class ek screen. | focus: 0
step: 2. Name | Method ka naam kaam hai. | focus: 1
step: 3. Data | User argument hai, constant nahi. | focus: 2
step: 4. Model | Comment concept-model hai. | focus: 3
:::

Char sawal: kya class ek screen hai? Kya method ka naam html nahi hai? Kya data argument hai? Kya comment concept-model hai? Char haan ke bina aap class ko suite ka base mat banao. Uber jaisi app pe yeh review roz kaam aata hoga. Aap classroom mein khud se poocho. PageSplit unknown branch ko assignment mein chalao, purani file mat badalna. Nayi class. Output fixed. Browser band. Yahi UI track ka rhythm hai.

Jab yeh clear ho, Selenium flow sirf in methods ka order hai. Aap naya idea nahi seekhoge. Aap purane locator aur wait ko ek line mein jodoge. Page object woh line ka ghar hai. Bina ghar ke line har test mein bikhar jayegi. Uber ka naam yahan sirf itna hai ki ek ride screen kai actions rakhti hai aur unhe alag pages mein todna theek hai. Private screen ka screenshot yahan nahi hai. Print hi aapka screenshot hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The test names the action. The page keeps the locator. | Test action bolta hai. Page locator rakhti hai.
line: One class is one screen. | Ek class ek screen hai.
line: An empty user stays on the page. | Khali user page pe stay karta hai.
line: I do not put CSS in the expected result. | Expected mein CSS nahi likhta.
line: The method name should not be html. | Method ka naam html nahi hona chahiye.
line: No browser opens for this model. | Is model ke liye browser nahi khulta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Class ka kaam.** PageAction teen cheezein dikhata hai. USER constant css #user hai. submit tab login submitted return karta hai jab user aur pass dono bhare hon. Khali user pe stay. Output teen lines hai. Yahan click nahi ho raha. Yahan faisla ho raha hai ki action complete hua ya nahi. Wait chapter ka visible check method ke andar aayega jab aap real driver lagao. Abhi if kaafi hai. Uber jaisi request screen pe khali pickup allow nahi hota. Classroom mein khali user allow nahi hota. Aap real rider id nahi daalte. demo aur lesson classroom words hain.
- **2. Test patla rahe.** Test mein teen lines kaafi hain. Data: demo aur lesson. Call: submit. Expect: login submitted. CSS line test mein nahi. Woh PageAction ke field mein hai. Agar aap expect ke andar bhi css likhoge to page object adhoora hai. Expected user ka result hai, locator nahi. login submitted theek hai. css #user theek nahi expected mein. Uber jaisi app pe rider ko result dikhta hai, html nahi. Aapka assert bhi wahi language bole. Program abhi assert nahi karta, print karta hai. Baad ke framework chapter mein if pass fail banega. Yahan print hi check hai.
- **3. Antipatterns.** God class woh hai jisme login, map, payment, aur profile sab methods hon. Koi bhi change us file ko chhuta hai. Review mushkil hota hai. PageSplit iska jawab hai. Do chhoti classes. Aap teesri tab banate ho jab teesri screen ho. Pehle se fifty methods mat banao. Uber jaisi app badi hai. Aapka classroom do pages ka hai. Jab aap selenium flow likhoge, test in do classes ko call karega. Test ke beech mein locator nahi aayega. Agar aaye to page object ka rule toota hai. Use wapas method mein le jao.
- **4. Aage ka flow.** Agle chapter mein Selenium ka flow hai: open, find, wait, click. Page object us flow ko method mein band karta hai. Bina page object ke woh char steps har test mein copy honge. Aap dono chapters ko saath padhna. Uber jaisi booking pe yahi char steps har button pe hote hain. Unhe ek baar likho. Concept-model phir bhi rahega kyunki driver nahi hai. Aap print se dekho ge ki order sahi hai. Real jar baad ki baat hai. Pehle design.

## Practice Questions

1. Page object test se kya chhupata hai?

:::answer
**Jawab:** Locator, wait, aur click. Test data, call, aur expected rakhta hai.

1. CSS test mein nahi hona chahiye.
2. Method ka naam kaam hai.
3. Khali user stay return karta hai.
4. Browser start nahi hota.

**Edges:** Expected mein locator mat likho.
:::

2. Ek class mein kai screens kyun nahi rakhte?

:::answer
**Jawab:** Har change usi file ko chhuta hai. Ek screen ek class. Flow test mein rahe.

1. LoginPage aur HomePage alag hain.
2. God class review ko mushkil banati hai.
3. Unknown page alag return hai.
4. Uber ke real screen names copy mat karo.

**Edges:** Pehle se fifty methods mat banao.
:::

3. PageAction ka output kya hai?

:::answer
**Jawab:** css #user, phir login submitted, phir stay.

1. demo aur lesson happy path hai.
2. Khali user negative path hai.
3. Yeh concept-model hai.
4. Real rider id nahi hai.

**Edges:** Field baad mein object pe shift ho sakta hai.
:::

4. Data page class mein hard-code kyun nahi karte?

:::answer
**Jawab:** Har naya user nayi class maangega. Argument lo. Page screen hai, data test ka hai.

1. submit user aur pass leta hai.
2. Fare calculation page object nahi hai.
3. Kai pages ka rule journey mein rakho.
4. Negative path stay hai, exception nahi.

**Edges:** Exception tab jab page hi missing ho.
:::

5. Method ka naam kaise check karte ho?

:::answer
**Jawab:** Test ko zor se padho. Div ya xpath sunai de to rename. Ride ya login sunai de to theek.

1. submit pass hota hai.
2. clickCssUserButton fail hota hai.
3. Purane naam ko wrapper se chhod sakte ho.
4. Classroom mein sahi naam se shuru karo.

**Edges:** String badal sakti hai, kaam ka naam rehta hai.
:::

6. Inheritance pehli design kyun nahi hai?

:::answer
**Jawab:** BasePage mein sab kuch aur child khali, yeh jungle hai. Pehle fields aur methods.

1. Shared open ho to inheritance sochna.
2. Lesson mein inheritance nahi hai.
3. Simple fields kaafi hain.
4. Uber ka base class claim nahi hai.

**Edges:** Interview ka extra sawal hai, pehla rule nahi.
:::

## Assignment

Do chhoti classes ka idea likho: RequestPage aur TripPage. Har ek ka ek method naam user ki bhasha mein ho. Phir ek nayi Java class likho jo unknown page pe unknown page print kare aur RequestPage pe ride requested print kare. Concept-model comment rakho. PageSplit.java mat badalna. Browser mat kholna. Uber ka real screen copy mat karna.

## Q&A

:::qa
Page object ka fayda kya hai?
---
Locator aur wait ek jagah rehte hain. Button badle to ek class badalti hai, das tests nahi. Test data aur expected rakhta hai.

Method ka naam kaam hota hai, html nahi. Khali user stay deta hai. Yeh Uber ka private app nahi, classroom page hai. Browser start nahi hota.
:::

:::qa
God class kya hai?
---
Ek class jisme kai screens ke methods hon. Har change usi file ko tod sakta hai. Iska jawab ek screen ek class hai.

Flow test mein rakho. Page doosri page ko import karke journey na banaye. PageSplit do chhoti returns dikhata hai.
:::

:::qa
Test mein CSS kyun nahi hona chahiye?
---
CSS locator hai, result nahi. Test login submitted expect kare. css #user expect karna page object ko adhoora chhodta hai.

Rider ko outcome dikhta hai. Assert wahi language bole. Program abhi print karta hai. Pass fail baad mein aayega.
:::

:::qa
Data argument kyun hai?
---
Hard-coded demo user har naya account nayi class bana dega. submit user aur pass leta hai. Page screen ka rule jaanti hai, accounts ki list nahi.

Fare jaisi calculation unit test mein rehti hai. Page object sirf screen hai. Cross-page rule journey mein rakho.
:::

:::qa
Inheritance kab theek hai?
---
Jab sach mein shared behaviour ho, jaise open. BasePage mein sab kuch rakhna jungle hai. Pehle fields aur methods seekho.

Lesson mein inheritance nahi hai. Uber ka base class claim nahi hai. Interview mein yeh extra sawal hai.
:::

:::qa
Concept-model page object kya missing karta hai?
---
Driver aur element.click. Yahan string aur if hain. Naam wahi hai jo baad mein real body le sake.

Import mat karna. Browser mat kholna. Output fixed hai. Design pehle, jar baad mein.
:::

