---
title: Waits
slug: waits
section: ui-automation
description: "Click tab karo jab element visible ho. Hidden pe wait. Missing pe timeout. Sleep nahi, state se faisla."
tags: [wait, timeout, visible]
---

## Introduction

Wait ka faisla yeh hai ki ab click karna hai ya nahi. Element visible ho to click. Hidden ho to wait. Missing rahe aur limit cross ho jaye to timeout. Lesson screen ek play button hai. Yeh Netflix ka private player nahi hai. Yeh classroom control hai jiska state aap program ko dete ho. WaitDecision teen states print karta hai: visible click, hidden wait, missing timeout. WaitTimeout numbers se dikhata hai ki 200 pe abhi wait hai, 1000 pe timeout hai, aur visible pe click hai chahe limit poori ho. Koi Thread.sleep nahi hai. Koi browser nahi hai.

Fresher fixed sleep lagata hai, jaise paanch second har click se pehle. Woh suite dheela banata hai aur phir bhi toot sakta hai jab page chhe second le. Sahi wait condition pe rukta hai: visible, enabled, ya text aaya. Time limit sirf isliye hai taaki test hamesha ke liye na atke. Implicit wait poore driver pe ek default lagata hai. Explicit wait ek element ki ek condition hai. Lesson mein aap explicit sochte ho. Dono ke naam interview mein aate hain. Yahan aap unhe model karte ho, Selenium ke WebDriverWait ke bina. Concept-model comment isi liye hai.

## 1. Teen faisle

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Teen faisle
subtitle: Jaise Netflix play button ka state dikhaye
nodes: Visible | Hidden | Missing | Click
captions: go | pause | gone | now
pill: ok | focus
step: 1. Visible | Visible ka matlab click hai. | focus: 0
step: 2. Hidden | Hidden ka matlab wait hai. | focus: 1
step: 3. Missing | Missing limit ke baad timeout hai. | focus: 2
step: 4. Click | Click tab hota hai jab state visible ho. | focus: 3
:::

### 1.1 State se action

:::steps
title: State se action
subtitle: Jaise Netflix aur State se action
nodes: Visible | Hidden | Missing | Click
captions: go | pause | gone | now
pill: ok | focus
step: 1. Visible | Visible ka matlab click hai. | focus: 0
step: 2. Hidden | Hidden ka matlab wait hai. | focus: 1
step: 3. Missing | Missing limit ke baad timeout hai. | focus: 2
step: 4. Click | Click tab hota hai jab state visible ho. | focus: 3
:::

WaitDecision ek string leta hai aur ek action deta hai. visible click hai kyunki user button dekh sakta hai. hidden wait hai kyunki button DOM mein ho sakta hai lekin abhi animation ya overlay ke neeche ho. missing timeout hai kyunki locator ko kuch mila hi nahi. Teen lines ka output fixed hai. Aap isse yeh samajhte ho ki wait ek if hai, ek magic sleep nahi. Netflix jaisi screen pe play button late aa sakta hai. Aap unka player time claim nahi karte. Aap classroom states ka naam lete ho. Locator pehle chapter se aata hai. Galat locator missing hi rahega, chahe aap kitna bhi wait karo.

Hidden aur missing ko ek mat samjho. Hidden ka matlab element hai aur abhi click ke layak nahi. Missing ka matlab locator fail. Dono pe alag bug hota hai. Hidden pe aap animation ya overlay dhundo. Missing pe aap locator dhundo. Agar aap dono ko timeout bol doge to developer ko galat jagah bhejoge. Program missing ko timeout isliye kehta hai kyunki limit ke baad test rukna chahiye, lekin report mein likho locator found nothing. Netflix jaisa UI kai overlays rakhta hoga. Classroom mein aap sirf teen shabd seekhte ho: click, wait, timeout.

State diya hua hai. Sleep nahi hai aur browser nahi hai. Visible pe click, hidden pe wait, missing pe timeout.

```java WaitDecision.java run
public class WaitDecision {
    static String decide(String state) {
        if (state.equals("visible")) {
            return "click";
        }
        if (state.equals("hidden")) {
            return "wait";
        }
        return "timeout";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("visible " + decide("visible"));
        System.out.println("hidden " + decide("hidden"));
        System.out.println("missing " + decide("missing"));
    }
}
```

**Expected output**

```output
visible click
hidden wait
missing timeout
```

### 1.2 Limit

:::steps
title: Limit
subtitle: Jaise Netflix aur Limit
nodes: Early | Limit | Ready | Stop
captions: 200 | 1000 | see | end
pill: ok | focus
step: 1. Early | 200 pe hidden abhi wait hai. | focus: 0
step: 2. Limit | 1000 pe hidden timeout hai. | focus: 1
step: 3. Ready | Visible pe click hai chahe 1000 ho. | focus: 2
step: 4. Stop | Timeout test ko rokta hai. | focus: 3
:::

WaitTimeout teen calls karta hai. 200 aur limit 1000 aur hidden: wait, kyunki time bacha hai aur state ready nahi. 1000 aur hidden: timeout, kyunki limit poori ho gayi aur state abhi hidden hai. 1000 aur visible: click, kyunki ready state time se pehle jeetti hai. Yeh order isliye hai taaki aap dekho ki visible hamesha click hai. Sleep yahan nahi chalta. Numbers sirf data hain. Aap 1000 ko Netflix ka real timeout mat samjho. Yeh classroom millisecond hai. Apni team ka limit alag ho sakta hai. Idea yahi hai: condition pehle, clock baad mein, aur clock ka ek ant hai.

Timeout ko product fail se alag likho jab reason locator ho. Title: play button still hidden after the lesson limit. Actual: state hidden at 1000. Expected: visible then click. Agar button hai hi nahi to title badlo: locator found nothing. Dono reports alag hain. Implicit wait is farq ko chhupa sakta hai kyunki har find ko ek hi delay milta hai aur aapko pata nahi chalta kaun si call ne time liya. Explicit wait ek element ka naam leti hai. Interview mein bolo: I wait for a condition on one element, and I keep a limit so the run ends. Fixed sleep meri pehli choice nahi hai.

Waited time aur limit numbers hain, asli clock nahi. Visible hote hi click. Limit cross ho to timeout.

```java WaitTimeout.java run
public class WaitTimeout {
    static String after(int waitedMs, int limitMs, String state) {
        if (state.equals("visible")) {
            return "click";
        }
        if (waitedMs >= limitMs) {
            return "timeout";
        }
        return "wait";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(after(200, 1000, "hidden"));
        System.out.println(after(1000, 1000, "hidden"));
        System.out.println(after(1000, 1000, "visible"));
    }
}
```

**Expected output**

```output
wait
timeout
click
```

## 2. Sleep kyun nahi

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Sleep kyun nahi
subtitle: Jaise Netflix condition pe ruko dikhaye
nodes: Five | Six | Cost | Flake
captions: sleep | late | suite | red
pill: ok | focus
step: 1. Five | Paanch second har step pe suite dheeli karti hai. | focus: 0
step: 2. Six | Chhe second ka page phir bhi fail hota hai. | focus: 1
step: 3. Cost | Das steps ek minute waste karte hain. | focus: 2
step: 4. Flake | Kabhi pass kabhi fail bina product change ke. | focus: 3
:::

### 2.1 Dheela aur toota

:::steps
title: Dheela aur toota
subtitle: Jaise Netflix aur Dheela aur toota
nodes: Five | Six | Cost | Flake
captions: sleep | late | suite | red
pill: ok | focus
step: 1. Five | Paanch second har step pe suite dheeli karti hai. | focus: 0
step: 2. Six | Chhe second ka page phir bhi fail hota hai. | focus: 1
step: 3. Cost | Das steps ek minute waste karte hain. | focus: 2
step: 4. Flake | Kabhi pass kabhi fail bina product change ke. | focus: 3
:::

Fixed sleep do taraf se haarta hai. Agar page tez hai to aap bekaar ruke. Agar page slow hai to aap phir bhi jaldi click kar gaye. Dono haarte hain. Condition wait tez page pe jaldi click karta hai aur slow page pe tab tak rukta hai jab tak limit ho. Yahi WaitTimeout dikhata hai: 200 pe wait, visible pe click. Flaky ka ek bada reason timing hai. Flaky ka matlab test bina product change ke kabhi pass ho kabhi fail. Sleep timing ko chhupata hai, theek nahi karta. Netflix jaisi media app pe spinner aam hai. Aap spinner ke seconds claim nahi karte. Aap condition ka naam lete ho: visible.

Animation doosra reason hai. Button dikhta hai lekin abhi move kar raha hai, isliye click galat coordinate pe jaata hai. State ko visible mat maano jab tak animation idle na ho. Agle flaky chapter mein iska alag fix hai: wait until idle. Abhi itna jaan lo ki hidden kabhi kabhi animation ka naam hai. Aap screenshot se yeh dekh sakte ho, lekin screenshot wait ka replacement nahi. Pehle condition. Reporting chapter screenshot ko fail ke saath jodega. Yahan aap state string se faisla lete ho. Koi pixel compare nahi hota.

### 2.2 Implicit aur explicit

:::steps
title: Implicit aur explicit
subtitle: Jaise Netflix aur Implicit aur explicit
nodes: Driver | Element | One | Name
captions: default | one | style | say
pill: ok | focus
step: 1. Driver | Implicit poore driver ka default hota hai. | focus: 0
step: 2. Element | Explicit ek element ki condition hoti hai. | focus: 1
step: 3. One | Dono ko ek saath mix karna mushkil hota hai. | focus: 2
step: 4. Name | Interview mein explicit ko pehle bolo. | focus: 3
:::

Implicit wait har findElement ko ek default time deta hai. Aap bhool jaate ho ki woh laga hai, aur phir explicit bhi laga dete ho. Dono milkar time ajeeb ho jata hai. Lesson rule: ek style choose karo. Yahan explicit hai, kyunki aap state ka naam lete ho. Implicit ko sirf tab rakho jab poori team ka agreement ho aur aap use document karo. Program implicit ko print nahi karta. Aap use shabd se yaad rakho. Netflix jaisi app ke tests mein team ka ek hi style hona chahiye. Aap unka style claim nahi karte. Aap classroom mein explicit chunte ho kyunki state string saaf hai.

Explicit wait ka naam condition se rakho, seconds se nahi. wait until play is visible. wait 5 seconds naam kharab hai kyunki woh sleep hai. Aapka method decide ya after yahi naamkaam karta hai. Jab aap baad mein real driver lagao ge, method ka naam same rahega aur body badlegi. Concept-model ka yahi fayda hai. Aap abhi body ko if pe rakhte ho taaki output check ho sake. Real WebDriverWait is machine pe nahi hai. Use import mat karna. Compile tab tootega. Comment concept-model rakho taaki reader ko pata chale yeh natak hai.

## 3. Report mein wait

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Report mein wait
subtitle: Jaise Netflix timeout ka reason dikhaye
nodes: Locator | State | Limit | Shot
captions: string | word | number | later
pill: ok | focus
step: 1. Locator | Kaun si string wait kar rahi thi. | focus: 0
step: 2. State | Aakhri state kya tha. | focus: 1
step: 3. Limit | Limit kitni thi. | focus: 2
step: 4. Shot | Screenshot baad ke chapter mein. | focus: 3
:::

### 3.1 Kaun si line

:::steps
title: Kaun si line
subtitle: Jaise Netflix aur Kaun si line
nodes: Locator | State | Limit | Shot
captions: string | word | number | later
pill: ok | focus
step: 1. Locator | Kaun si string wait kar rahi thi. | focus: 0
step: 2. State | Aakhri state kya tha. | focus: 1
step: 3. Limit | Limit kitni thi. | focus: 2
step: 4. Shot | Screenshot baad ke chapter mein. | focus: 3
:::

Timeout report mein teen facts likho. Locator: css #play. Last state: hidden. Limit: 1000 lesson ms. Expected: visible. Itne se developer yeh jaan sakta hai ki click hua hi nahi. Sirf timeout likhna kaafi nahi. Netflix jaisi player pe kai buttons hote hain. Bina locator ke pata nahi kaun sa. Bina state ke pata nahi missing tha ya hidden. Bina limit ke pata nahi aapne ek millisecond diya ya ek minute. Yeh teen lines aapke concept-model se seedha aati hain. Aap unhe copy karke bug banate ho jab classroom page sach mein late ho. Yahan page nahi hai, isliye bug optional hai. Facts zaroori hain.

Agar timeout baar baar aaye to pehle locator check karo, phir product. Absolute xpath missing bankar timeout dega. Usse product slow mat kaho. Locator chapter ka reject yahin kaam aata hai. Stable id ke baad bhi timeout aaye to phir state dekho. Hidden rahe to animation ya overlay. Missing rahe to hook gayab. Yeh order sasta debug hai. Ulta order aapko player ke andar le jata hai jab string hi galat thi. Fresher ko yahi order bolna chahiye. Wait chapter locator chapter ke baad isliye hai.

### 3.2 Click ke baad

:::steps
title: Click ke baad
subtitle: Jaise Netflix aur Click ke baad
nodes: Click | Next | Text | Stop
captions: go | state | word | done
pill: ok | focus
step: 1. Click | Visible ke baad hi click. | focus: 0
step: 2. Next | Agli screen ka apna wait. | focus: 1
step: 3. Text | Expected text alag condition hai. | focus: 2
step: 4. Stop | Ek wait ek condition. | focus: 3
:::

Click ke baad agla wait agle element ka hai. Play ke baad aap title visible ka wait lagate ho, phir se sleep nahi. Ek wait mein do conditions mat daalo. visible aur text saath hon to do waits ya ek clearly named condition. Lesson mein play visible alag hai aur title text alag hai. Dono ko ek if mein ghusaoge to fail dhundla hoga. Page object agle chapter mein in waits ko method ke andar rakhega, test ke andar nahi. Abhi aap method ka naam socho: clickPlayWhenVisible. Naam condition batata hai. Netflix jaisa flow kai screens badalta hai. Har screen ka apna wait hota hai.

Data-driven rows baad mein aayengi. Har row ka wait same condition hona chahiye, alag sleep nahi. Pune aur Jaipur ke liye alag seconds rakhna flaky banata hai. Condition ek rakho, data alag. Yahi baad ke chapter ka niyam hai. Abhi yaad rakho. WaitTimeout ka limit ek hi hai teen calls mein, 1000. Aap row ke hisaab se limit mat badalna jab tak requirement na kahe ki koi screen jaan ke slow hai. Slow screen ko document karo, chhupao mat. Classroom mein sab screens ek hi limit use karti hain.

## 4. Bolne ka jawab

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Bolne ka jawab
subtitle: Jaise Netflix condition phir limit dikhaye
nodes: If | Limit | Sleep | Report
captions: state | end | no | facts
pill: ok | focus
step: 1. If | Main state pe if lagata hoon. | focus: 0
step: 2. Limit | Limit test ko ant deta hai. | focus: 1
step: 3. Sleep | Fixed sleep pehli choice nahi. | focus: 2
step: 4. Report | Timeout pe locator aur state likhta hoon. | focus: 3
:::

### 4.1 Tees second

:::steps
title: Tees second
subtitle: Jaise Netflix aur Tees second
nodes: If | Limit | Sleep | Report
captions: state | end | no | facts
pill: ok | focus
step: 1. If | Main state pe if lagata hoon. | focus: 0
step: 2. Limit | Limit test ko ant deta hai. | focus: 1
step: 3. Sleep | Fixed sleep pehli choice nahi. | focus: 2
step: 4. Report | Timeout pe locator aur state likhta hoon. | focus: 3
:::

Interview line: I click when the element is visible, I wait while it is hidden, and I time out when the limit passes and it is still missing. I do not start with a fixed sleep. The lesson numbers are 200 and 1000, a classroom, not a Netflix player budget. Phir aap teen output lines bolo. Itna kaafi hai. Agar woh implicit poochein to bolo woh driver ka default hai aur main explicit condition prefer karta hoon taaki pata rahe kaun sa element ruk raha hai. Mix karna time ko ajeeb bana deta hai. Ek style, document karke.

Agar woh flaky timing poochein to bolo teen causes baad mein detail mein hain: timing, animation, aur shared data. Wait chapter timing ko condition se pakadta hai. Animation idle agla fix hai. Shared data ka coupon alag chapter mein hai. Aap teeno ka naam abhi le sakte ho aur timing ka model abhi dikha sakte ho. Netflix ka naam sirf itna hai ki ek play button late ho sakta hai. Aap unke incident ka time nahi jaante. Aap state jaante ho. Yahi honest answer hai.

### 4.2 Apna model

:::steps
title: Apna model
subtitle: Jaise Netflix aur Apna model
nodes: New | Fixed | Comment | Out
captions: class | lines | mark | match
pill: ok | focus
step: 1. New | Nayi class mein naya state rakho. | focus: 0
step: 2. Fixed | Output fixed order mein rakho. | focus: 1
step: 3. Comment | concept-model comment likho. | focus: 2
step: 4. Out | Expected lines run se match karo. | focus: 3
:::

Assignment mein aap enabled state jod sakte ho. Visible lekin disabled ho to wait, visible aur enabled ho to click. Yeh naya if hai. Use WaitDecision mein mat ghusana. Nayi file, naya public class, concept-model comment, koi sleep nahi, koi import of WebDriver nahi. Teen ya char lines ka output khud likho. Netflix ka real control mat dhundo. Classroom names kaafi hain. Jab output match ho, aap page object chapter mein yahi faisla method ke andar rakhenge. Test sirf clickPlay bolega. Wait method ke andar chhupa rahega.

Is chapter ka close: click, wait, timeout. Locator sahi ho tab yeh teen ka matlab hai. Locator galat ho to timeout missing ka naam hai. Sleep dono ko chhupata hai. Aap condition likho. Aap limit likho. Aap report mein dono likho. Agle chapter ka page object in teens ko ek class mein band karega taaki test unhe baar baar na kahe. Netflix jaisi screen pe yeh split zaroori hai. Classroom mein bhi. Browser abhi bhi start nahi hoga. Model kaafi hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I click when the element is visible. | Element visible ho to main click karta hoon.
line: I wait while it is hidden. | Hidden ho to main wait karta hoon.
line: I time out when the limit passes and it is still missing. | Limit ke baad bhi missing ho to timeout.
line: A fixed sleep is not my first choice. | Fixed sleep meri pehli choice nahi hai.
line: I write the locator and the last state in the report. | Report mein locator aur last state likhta hoon.
line: These numbers are a classroom limit. | Yeh numbers classroom limit hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen faisle.** WaitDecision ek string leta hai aur ek action deta hai. visible click hai kyunki user button dekh sakta hai. hidden wait hai kyunki button DOM mein ho sakta hai lekin abhi animation ya overlay ke neeche ho. missing timeout hai kyunki locator ko kuch mila hi nahi. Teen lines ka output fixed hai. Aap isse yeh samajhte ho ki wait ek if hai, ek magic sleep nahi. Netflix jaisi screen pe play button late aa sakta hai. Aap unka player time claim nahi karte. Aap classroom states ka naam lete ho. Locator pehle chapter se aata hai. Galat locator missing hi rahega, chahe aap kitna bhi wait karo.
- **2. Sleep kyun nahi.** Fixed sleep do taraf se haarta hai. Agar page tez hai to aap bekaar ruke. Agar page slow hai to aap phir bhi jaldi click kar gaye. Dono haarte hain. Condition wait tez page pe jaldi click karta hai aur slow page pe tab tak rukta hai jab tak limit ho. Yahi WaitTimeout dikhata hai: 200 pe wait, visible pe click. Flaky ka ek bada reason timing hai. Flaky ka matlab test bina product change ke kabhi pass ho kabhi fail. Sleep timing ko chhupata hai, theek nahi karta. Netflix jaisi media app pe spinner aam hai. Aap spinner ke seconds claim nahi karte. Aap condition ka naam lete ho: visible.
- **3. Report mein wait.** Timeout report mein teen facts likho. Locator: css #play. Last state: hidden. Limit: 1000 lesson ms. Expected: visible. Itne se developer yeh jaan sakta hai ki click hua hi nahi. Sirf timeout likhna kaafi nahi. Netflix jaisi player pe kai buttons hote hain. Bina locator ke pata nahi kaun sa. Bina state ke pata nahi missing tha ya hidden. Bina limit ke pata nahi aapne ek millisecond diya ya ek minute. Yeh teen lines aapke concept-model se seedha aati hain. Aap unhe copy karke bug banate ho jab classroom page sach mein late ho. Yahan page nahi hai, isliye bug optional hai. Facts zaroori hain.
- **4. Bolne ka jawab.** Interview line: I click when the element is visible, I wait while it is hidden, and I time out when the limit passes and it is still missing. I do not start with a fixed sleep. The lesson numbers are 200 and 1000, a classroom, not a Netflix player budget. Phir aap teen output lines bolo. Itna kaafi hai. Agar woh implicit poochein to bolo woh driver ka default hai aur main explicit condition prefer karta hoon taaki pata rahe kaun sa element ruk raha hai. Mix karna time ko ajeeb bana deta hai. Ek style, document karke.

## Practice Questions

1. Visible, hidden, aur missing ka action kya hai?

:::answer
**Jawab:** Visible click. Hidden wait. Missing limit ke baad timeout.

1. Program teen lines print karta hai.
2. Sleep nahi hai.
3. Galat locator missing hi rahega.
4. Hidden aur missing alag bugs hain.

**Edges:** 1000 Netflix ka real timeout nahi hai.
:::

2. WaitTimeout 200 aur 1000 pe kya karta hai?

:::answer
**Jawab:** 200 hidden pe wait. 1000 hidden pe timeout. 1000 visible pe click.

1. Visible time se jeetata hai.
2. Numbers data hain, clock nahi.
3. Limit ka ek ant hai.
4. Teen calls fixed order mein hain.

**Edges:** Apni team ka limit alag ho sakta hai.
:::

3. Fixed sleep kyun kamzor hai?

:::answer
**Jawab:** Tez page pe time barbaad, slow page pe jaldi click. Dono haarte hain.

1. Condition tez page pe jaldi click karti hai.
2. Timing flaky ka bada reason hai.
3. Flaky bina product change ke pass aur fail hai.
4. Animation idle alag fix hai.

**Edges:** Sleep timing ko chhupata hai.
:::

4. Implicit aur explicit mein farq kya hai?

:::answer
**Jawab:** Implicit driver ka default hai. Explicit ek element ki ek condition hai.

1. Dono ko mix karna time ajeeb karta hai.
2. Lesson explicit choose karta hai.
3. Naam seconds se nahi, condition se rakho.
4. WebDriverWait import mat karo.

**Edges:** Ek style document karo.
:::

5. Timeout report mein kaun se facts hain?

:::answer
**Jawab:** Locator, last state, limit, aur expected visible.

1. Sirf timeout kaafi nahi.
2. Missing ho to locator found nothing likho.
3. Pehle locator check karo, phir product.
4. Absolute xpath missing ban sakta hai.

**Edges:** Screenshot baad ke chapter ka hai.
:::

6. Enabled state assignment mein kaise judta hai?

:::answer
**Jawab:** Visible disabled pe wait. Visible enabled pe click. Nayi class, purani file nahi.

1. concept-model comment rakho.
2. Sleep mat lagao.
3. WebDriver import mat karo.
4. Output khud likho aur match karo.

**Edges:** Test baad mein sirf clickPlay bolega.
:::

## Assignment

Ek nayi class likho jo visible-disabled pe wait aur visible-enabled pe click print kare. Hidden pe wait aur missing pe timeout bhi rakho. Concept-model comment, koi sleep nahi, koi WebDriver import nahi. Char lines ka expected output likho aur run se match karo. WaitDecision.java mat badalna. Netflix ka koi real control measure mat karna. Numbers classroom rakho.

## Q&A

:::qa
Aap click se pehle kya check karte ho?
---
State. Visible ho to click. Hidden ho to wait. Missing limit ke baad timeout. Yeh if hai, sleep nahi.

Galat locator missing hi rahega. Pehle locator chapter ka stable id, phir yeh wait. 200 aur 1000 classroom numbers hain, kisi player ka budget nahi.
:::

:::qa
Fixed sleep flaky kaise banata hai?
---
Kabhi page sleep se pehle aa jata hai aur aap time barbaad karte ho. Kabhi page sleep ke baad aata hai aur click jaldi ho jata hai. Bina product change ke pass aur fail swap hote hain.

Condition wait tez page pe jaldi click karta hai aur slow page pe limit tak rukta hai. Timing flaky ka ek reason hai. Animation aur shared data alag reasons hain.
:::

:::qa
Implicit wait ko aap kyun default nahi banate?
---
Har find ko ek hi delay milta hai aur pata nahi chalta kaun si call ne time liya. Explicit ek element ka naam leti hai.

Dono ko saath lagane se time ajeeb ho jata hai. Lesson ek style choose karta hai: explicit. Team agar implicit rakhe to use document karo, chhupao mat.
:::

:::qa
Timeout bug mein kya likhte ho?
---
Locator, last state, limit, aur expected. Sirf shabd timeout kaafi nahi. Hidden aur missing alag titles hain.

Pehle locator check karo. Absolute xpath missing ban kar product ko slow keh dega. Stable id ke baad hi player ke andar jao.
:::

:::qa
Concept-model yahan kya chhupa raha hai?
---
WebDriverWait ya Playwright ka auto-wait. Woh libraries is machine pe nahi hain. If state se wahi faisla print karta hai.

Import mat karna, compile tootega. Naam wahi rakhna jo baad mein real body le sake, jaise click when visible. Output fixed rakho.
:::

:::qa
Ek wait mein do conditions kyun nahi rakhte?
---
Fail yeh nahi batata visible nahi tha ya text nahi aaya. Play visible alag hai, title text alag hai.

Page object inhe method ke andar rakhega. Test sirf action bolega. Har screen ka apna wait hota hai. Data row ke hisaab se limit mat badalna jab tak requirement na kahe.
:::

