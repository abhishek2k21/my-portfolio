---
title: "Flaky Tests"
slug: flaky-tests
section: ui-automation
description: "Flaky test bina product change ke kabhi pass hota hai kabhi fail. Timing, animation, aur shared data teen causes hain."
tags: [flaky, timing, shared-data]
---

## Introduction

Flaky ka matlab hai test bina product change ke kabhi pass ho aur kabhi fail. Build same hai, code same hai, result alag hai. Teen common causes hain: timing, animation, aur shared data. Timing ka matlab element late aaya aur aapne jaldi click kiya. Animation ka matlab element dikha lekin hil raha tha. Shared data ka matlab do tests ne ek hi coupon ya ek hi row use ki. FlakyCause in teen ka fix print karta hai. SharedCoupon ek coupon ko doosri baar fail karta hai aur fresh code ko pass. Yeh Swiggy ka private order nahi hai. Yeh classroom cart hai.

Fresher flaky ko product bug bol deta hai ya use ignore kar deta hai. Dono galat hain. Ek baar ka fail abhi ek fail hai. Doosri run same build pe pass ho to hypothesis flaky hai. Hypothesis ko steps mein nahi, alag line mein likho. Fix cause ke hisaab se hota hai. Timing pe wait until visible. Animation pe wait until idle. Shared data pe fresh row per test. Sleep teeno ka fix nahi hai. Swiggy jaisi app pe yeh causes aam hain. Aap unke flake rate claim nahi karte. Aap teen naam seekhte ho.

## 1. Teen causes

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Teen causes
subtitle: Jaise Swiggy coupon aur wait dikhaye
nodes: Timing | Motion | Share | Fix
captions: late | move | row | line
pill: ok | focus
step: 1. Timing | Timing ka fix wait until visible hai. | focus: 0
step: 2. Motion | Animation ka fix wait until idle hai. | focus: 1
step: 3. Share | Shared data ka fix fresh row hai. | focus: 2
step: 4. Fix | Program teen lines print karta hai. | focus: 3
:::

### 1.1 Naam aur fix

:::steps
title: Naam aur fix
subtitle: Jaise Swiggy aur Naam aur fix
nodes: Timing | Motion | Share | Fix
captions: late | move | row | line
pill: ok | focus
step: 1. Timing | Timing ka fix wait until visible hai. | focus: 0
step: 2. Motion | Animation ka fix wait until idle hai. | focus: 1
step: 3. Share | Shared data ka fix fresh row hai. | focus: 2
step: 4. Fix | Program teen lines print karta hai. | focus: 3
:::

FlakyCause teen causes ko teen fixes se jodta hai. timing wait until visible. animation wait until idle. shared-data fresh row per test. Output teen lines, fixed order. Koi random nahi, isliye yeh model khud flaky nahi hai. Asli suite flaky hoti hai jab cause code mein reh jaye. Swiggy jaisi checkout pe button spinner ke baad aata hai. Aap spinner ka second claim nahi karte. Aap cause ka naam lete ho. Sleep 5 seconds teeno lines mein nahi hai. Agar aap use fix samajh rahe ho to chapter dobara padho.

Teen causes ko ek bug mein mat likho. Timing ka ticket alag hai, shared coupon ka alag. Warna fix aadha hoga aur test phir hillega. Swiggy jaisi app pe ek order flow mein teeno ho sakte hain. Aap unhe teen checks se alag karte ho. Pehle locator stable hai? Phir wait condition hai? Phir data fresh hai? Teen haan ke baad bhi fail ho to product bug ki sambhavna badhti hai. Teen se pehle product ko dosh dena jaldi hai. Yahi order sasta hai.

Flaky ka matlab test bina product change ke pass aur fail ho. Teen causes: timing, animation, shared-data.

```java FlakyCause.java run
public class FlakyCause {
    static String fix(String cause) {
        if (cause.equals("timing")) {
            return "wait until visible";
        }
        if (cause.equals("animation")) {
            return "wait until idle";
        }
        if (cause.equals("shared-data")) {
            return "fresh row per test";
        }
        return "investigate";
    }

    public static void main(String[] args) {
        // concept-model
        String[] causes = {"timing", "animation", "shared-data"};
        for (String cause : causes) {
            System.out.println(cause + " -> " + fix(cause));
        }
    }
}
```

**Expected output**

```output
timing -> wait until visible
animation -> wait until idle
shared-data -> fresh row per test
```

### 1.2 Shared coupon

:::steps
title: Shared coupon
subtitle: Jaise Swiggy aur Shared coupon
nodes: Old | Fail | Fresh | Pass
captions: SAVE10 | used | new | ok
pill: ok | focus
step: 1. Old | SAVE10 pehle use ho chuka hai. | focus: 0
step: 2. Fail | Doosri baar fail print hota hai. | focus: 1
step: 3. Fresh | SAVE10-a naya code hai. | focus: 2
step: 4. Pass | Fresh code pass print hota hai. | focus: 3
:::

SharedCoupon dikhata hai ki same code do tests mein fail hai. fresh false pe fail SAVE10 already used. fresh true pe pass SAVE10-a applied. SAVE10 classroom coupon hai, Swiggy ka live offer nahi. Doosra test pehla test ka leftover pakad leta hai. Isliye kabhi pass kabhi fail, jis order mein suite chale. Order badla, result badla, product nahi badla. Yahi shared data flaky hai. Fix: har test apna code laye. Framework ke data folder mein row unique ho. Test ke andar constant SAVE10 mat chhupao.

Parallel baad mein aayega. Shared coupon parallel mein aur tez tootega kyunki dono tests ek saath chalenge. Abhi sequential mein bhi toot sakta hai agar cleanup na ho. Cleanup ka matlab test ke baad coupon ko wapas available karna ya use delete karna. Better: delete ki jagah unique code. Cleanup bhool jaata hai. Unique code bhoolne pe bhi doosre test se nahi takrata. Swiggy jaisi kitchen queue mein shared id yahi karti hai. Aap real order id nahi banate. Aap SAVE10 aur SAVE10-a se rule seekhte ho.

Ek hi coupon doosri baar fail hota hai. Fresh code pass hota hai. Yeh shared data ka model hai.

```java SharedCoupon.java run
public class SharedCoupon {
    static String use(String code, boolean fresh) {
        if (!fresh) {
            return "fail " + code + " already used";
        }
        return "pass " + code + " applied";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(use("SAVE10", false));
        System.out.println(use("SAVE10-a", true));
    }
}
```

**Expected output**

```output
fail SAVE10 already used
pass SAVE10-a applied
```

## 2. Timing aur animation

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Timing aur animation
subtitle: Jaise Swiggy late aur hilta button dikhaye
nodes: Early | Sleep | Wait | Limit
captions: click | bad | visible | end
pill: ok | focus
step: 1. Early | Jaldi click timing fail hai. | focus: 0
step: 2. Sleep | Fixed sleep fix nahi hai. | focus: 1
step: 3. Wait | wait until visible fix hai. | focus: 2
step: 4. Limit | Limit ke baad timeout alag bug hai. | focus: 3
:::

### 2.1 Late button

:::steps
title: Late button
subtitle: Jaise Swiggy aur Late button
nodes: Early | Sleep | Wait | Limit
captions: click | bad | visible | end
pill: ok | focus
step: 1. Early | Jaldi click timing fail hai. | focus: 0
step: 2. Sleep | Fixed sleep fix nahi hai. | focus: 1
step: 3. Wait | wait until visible fix hai. | focus: 2
step: 4. Limit | Limit ke baad timeout alag bug hai. | focus: 3
:::

Timing flaky tab hai jab kabhi button 200 ms mein aaye aur kabhi 800 ms mein, aur aapne 500 ms sleep rakha ho. Kabhi pass, kabhi fail. Wait until visible dono speeds pe click karta hai jab tak limit ke andar ho. Swiggy jaisi menu image kabhi slow hoti hogi. Aap 800 ko unka number nahi kehte. Aap condition kehte ho. Program FlakyCause timing line yahi print karta hai. WaitTimeout chapter ke numbers se isse jod sakte ho. Dono ek kahani hain. Sleep us kahani ka villain hai.

Timeout ko flaky mat kaho jab har run mein timeout ho. Woh stable fail hai. Flaky tab hai jab result badle. Stable fail product ya locator hai. Flaky timing hai jab kabhi click ho jaye. Report mein likho kitni runs mein kitni baar. Ek run se flake rate mat banao. Swiggy ka dashboard nahi hai yahan. Aap lesson mein do runs ka signal seekhte ho. Do se zyada ho to note karo, percentage invent mat karo. Percentage bina count ke jhooth hai.

### 2.2 Hilta button

:::steps
title: Hilta button
subtitle: Jaise Swiggy aur Hilta button
nodes: Show | Move | Idle | Click
captions: see | anim | stop | then
pill: ok | focus
step: 1. Show | Button dikhta hai. | focus: 0
step: 2. Move | Woh abhi slide kar raha hai. | focus: 1
step: 3. Idle | Idle ka wait us slide ka ant hai. | focus: 2
step: 4. Click | Click idle ke baad. | focus: 3
:::

Animation flaky isliye hoti hai kyunki visible true ho jata hai jab button abhi move kar raha hai. Click galat jagah padta hai. Kabhi button pe, kabhi bagal mein. Wait until idle ka matlab motion khatam. Swiggy jaisi app pe cart drawer slide karta hoga. Aap unki animation library claim nahi karte. Aap state sochte ho: visible aur idle. Sirf visible kam hai. Program animation line yahi kehti hai. Aap pixel compare nahi karte is course mein. Aap shabd idle use karte ho. Baad mein tool us shabd ko apni API dega.

Animation ko timeout se mat chhupao. Lamba timeout kabhi kabhi click ko sahi pal pe le aata hai aur kabhi nahi. Woh phir bhi flaky hai, dheela bhi. Idle ek condition hai. Timeout ek ant hai. Dono alag hain. Swiggy jaisa drawer 300 ms slide kare ya 700, idle dono ko pakdega. Fixed 400 ms sleep beech mein atakega. Aap numbers ko classroom rakho. Cause ka naam animation rakho jab screenshot mein motion dikhe. Screenshot reporting chapter mein hai. Yahan naam kaafi hai.

## 3. Shared data aur

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Shared data aur
subtitle: Jaise Swiggy apni row dikhaye
nodes: Coupon | User | Cart | Row
captions: code | login | items | id
pill: ok | focus
step: 1. Coupon | Ek coupon do tests mein. | focus: 0
step: 2. User | Ek demo user jise dono edit karen. | focus: 1
step: 3. Cart | Ek cart jisme pehla item chhoot jaye. | focus: 2
step: 4. Row | Fix har test ki apni row. | focus: 3
:::

### 3.1 Kya share hota hai

:::steps
title: Kya share hota hai
subtitle: Jaise Swiggy aur Kya share hota hai
nodes: Coupon | User | Cart | Row
captions: code | login | items | id
pill: ok | focus
step: 1. Coupon | Ek coupon do tests mein. | focus: 0
step: 2. User | Ek demo user jise dono edit karen. | focus: 1
step: 3. Cart | Ek cart jisme pehla item chhoot jaye. | focus: 2
step: 4. Row | Fix har test ki apni row. | focus: 3
:::

Share sirf coupon nahi hota. Demo user jise pehla test address badal de, doosra test purana address expect kare, yeh bhi shared data hai. Cart jisme item reh jaye, wahi. Swiggy jaisi app pe address aur cart dono hote hain. Aap real address nahi likhte. Aap lesson row likhte ho: user demo-a, cart empty at start. Har test start pe empty ya apna item. End pe delete. Unique better than delete, jaisa coupon mein tha. Framework ka data folder yahi rows rakhta hai. Test ke andar hardcoded SAVE10 is rule ko todta hai.

Order of tests pe depend karna flaky ka smell hai. Aap test ko akela chalao. Pass ho aur suite mein fail ho to share dhundo. Swiggy jaisi suite lambi hoti hogi. Aap classroom mein do tests se smell seekhte ho. Pehla SAVE10 use kare, doosra wahi expect kare. Akela doosra pass, saath mein fail. Yahi SharedCoupon ki kahani hai agar aap fresh flag ko suite order samjho. False ka matlab pehle wala reh gaya. True ka matlab apna code. Akela chalana debug ka pehla step hai.

### 3.2 Report

:::steps
title: Report
subtitle: Jaise Swiggy aur Report
nodes: Build | Runs | Cause | Fix
captions: same | two | name | line
pill: ok | focus
step: 1. Build | Same build id likho. | focus: 0
step: 2. Runs | Do runs ka result likho. | focus: 1
step: 3. Cause | Ek cause choose karo. | focus: 2
step: 4. Fix | Us cause ka fix likho. | focus: 3
:::

Flaky report mein char lines. Build lesson-42 dono runs pe. Run 1 fail, run 2 pass. Cause shared-data. Fix fresh coupon per test. Char ke bina ticket adhoora hai. Swiggy ka incident number invent mat karo. Lesson-42 kaafi hai. Cause ek rakho. Teen causes ek ticket mein likhoge to koi fix nahi karega. Agar sure nahi to likho cause not proven, aur jo check kiya woh likho: locator stable, wait present, data shared. Honesty flake ko jaldi band karti hai.

Flaky test ko retry se mat chhupao. Retry teen baar chalakar pass dikha deta hai aur cause reh jata hai. Kabhi kabhi retry CI mein hota hai. Use temporary bolo, fix nahi. Swiggy jaisi pipeline retry karti hogi ya nahi, claim nahi karte. Aap classroom mein retry ko report mein likho agar use kiya: retried 2, still not a fix. Program retry nahi karta. Woh seedha fail ya pass print karta hai. Seedha result better hai. Chhupa result suite ko dheere dheere jhootha bana deta hai.

## 4. Aadat

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Aadat
subtitle: Jaise Swiggy teen checks pehle dikhaye
nodes: Locator | Wait | Data | Then
captions: id | visible | fresh | bug
pill: ok | focus
step: 1. Locator | Kya id stable hai? | focus: 0
step: 2. Wait | Kya condition hai, sleep nahi? | focus: 1
step: 3. Data | Kya row fresh hai? | focus: 2
step: 4. Then | Phir product bug socho. | focus: 3
:::

### 4.1 Pehle yeh

:::steps
title: Pehle yeh
subtitle: Jaise Swiggy aur Pehle yeh
nodes: Locator | Wait | Data | Then
captions: id | visible | fresh | bug
pill: ok | focus
step: 1. Locator | Kya id stable hai? | focus: 0
step: 2. Wait | Kya condition hai, sleep nahi? | focus: 1
step: 3. Data | Kya row fresh hai? | focus: 2
step: 4. Then | Phir product bug socho. | focus: 3
:::

Har flaky shak pe yahi teen sawal. Locator absolute ya random to nahi? Wait sleep to nahi? Data shared to nahi? Teen ke baad product. Swiggy jaisi food app pe aap inhe ek minute mein pooch sakte ho. Program ke fixes wahi teen jawab hain. Aap unhe yaad rakho. Interview mein example SAVE10 do. Batao fresh code pass hai. Batao numbers classroom hain. Batao aapne retry se nahi chhupaya. Yeh ek minute aapko senior lagata hai kyunki aap cause aur fix alag bolte ho.

Agar teen sawal haan hain aur phir bhi fail hai to bug likho jaise normal product bug. Flaky ka label hata do. Label tab hai jab result badle. Stable fail ko flaky kehna developer ka trust todta hai. Swiggy jaisi team ko sachcha signal chahiye. Aap classroom mein bhi sachcha signal do. Program stable output deta hai taaki aap dekh sako ki model khud repeatable hai. Test bhi waisa hona chahiye. Repeatable target hai. Flaky us target ka miss hai.

### 4.2 Aage browsers

:::steps
title: Aage browsers
subtitle: Jaise Swiggy aur Aage browsers
nodes: One | Many | Same | Gap
captions: now | later | data | layout
pill: ok | focus
step: 1. One | Abhi ek browser ka model hai. | focus: 0
step: 2. Many | Agle chapter mein teen names hain. | focus: 1
step: 3. Same | Data fresh har browser pe. | focus: 2
step: 4. Gap | Layout gap alag cause ho sakta hai. | focus: 3
:::

Agle chapter mein chromium, firefox, aur webkit hain. Flaky ko browser ka bahana mat banao jab tak aapne ek browser pe do runs na dekhe hon. Swiggy jaisi site teeno pe chal sakti hai. Aap teeno ko launch nahi karoge. Aap naam print karoge. Shared coupon har browser pe fail hoga agar code same ho. Fresh code har browser pe pass hoga. Browser change data fix nahi hai. Pehle data, phir browser. Ulta karoge to aap layout dhundhte rahoge jab coupon khatam tha.

Is chapter ka sentence: flaky means pass and fail with no product change, and I name timing, animation, or shared data before I blame the product. Swiggy ka coupon story SAVE10 hai. Fix fresh row hai. Sleep fix nahi hai. Retry fix nahi hai. Yeh chaar lines aapko poora chapter yaad dilati hain. Unhe bol ke aage badho. Cross-browser uske baad hai, launch ke bina.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Flaky means pass and fail with no product change. | Flaky ka matlab bina product change ke pass aur fail hai.
line: I name timing, animation, or shared data. | Main timing, animation, ya shared data ka naam leta hoon.
line: A fresh coupon is the fix for shared data. | Shared data ka fix fresh coupon hai.
line: Sleep is not the fix. | Sleep fix nahi hai.
line: A retry is temporary, not a fix. | Retry temporary hai, fix nahi.
line: I run the test alone before I blame the suite. | Suite ko dosh dene se pehle test akela chalata hoon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen causes.** FlakyCause teen causes ko teen fixes se jodta hai. timing wait until visible. animation wait until idle. shared-data fresh row per test. Output teen lines, fixed order. Koi random nahi, isliye yeh model khud flaky nahi hai. Asli suite flaky hoti hai jab cause code mein reh jaye. Swiggy jaisi checkout pe button spinner ke baad aata hai. Aap spinner ka second claim nahi karte. Aap cause ka naam lete ho. Sleep 5 seconds teeno lines mein nahi hai. Agar aap use fix samajh rahe ho to chapter dobara padho.
- **2. Timing aur animation.** Timing flaky tab hai jab kabhi button 200 ms mein aaye aur kabhi 800 ms mein, aur aapne 500 ms sleep rakha ho. Kabhi pass, kabhi fail. Wait until visible dono speeds pe click karta hai jab tak limit ke andar ho. Swiggy jaisi menu image kabhi slow hoti hogi. Aap 800 ko unka number nahi kehte. Aap condition kehte ho. Program FlakyCause timing line yahi print karta hai. WaitTimeout chapter ke numbers se isse jod sakte ho. Dono ek kahani hain. Sleep us kahani ka villain hai.
- **3. Shared data aur.** Share sirf coupon nahi hota. Demo user jise pehla test address badal de, doosra test purana address expect kare, yeh bhi shared data hai. Cart jisme item reh jaye, wahi. Swiggy jaisi app pe address aur cart dono hote hain. Aap real address nahi likhte. Aap lesson row likhte ho: user demo-a, cart empty at start. Har test start pe empty ya apna item. End pe delete. Unique better than delete, jaisa coupon mein tha. Framework ka data folder yahi rows rakhta hai. Test ke andar hardcoded SAVE10 is rule ko todta hai.
- **4. Aadat.** Har flaky shak pe yahi teen sawal. Locator absolute ya random to nahi? Wait sleep to nahi? Data shared to nahi? Teen ke baad product. Swiggy jaisi food app pe aap inhe ek minute mein pooch sakte ho. Program ke fixes wahi teen jawab hain. Aap unhe yaad rakho. Interview mein example SAVE10 do. Batao fresh code pass hai. Batao numbers classroom hain. Batao aapne retry se nahi chhupaya. Yeh ek minute aapko senior lagata hai kyunki aap cause aur fix alag bolte ho.

## Practice Questions

1. Flaky ki definition kya hai?

:::answer
**Jawab:** Test bina product change ke kabhi pass ho kabhi fail. Build same ho.

1. Ek fail abhi ek fail hai.
2. Doosri run pass ho to hypothesis hai.
3. Hypothesis steps se bahar hai.
4. Teen causes hain.

**Edges:** Stable timeout flaky nahi hai.
:::

2. Teen causes aur unke fixes kya hain?

:::answer
**Jawab:** Timing wait until visible. Animation wait until idle. Shared data fresh row per test.

1. Program teen lines print karta hai.
2. Sleep teeno ka fix nahi hai.
3. Ek ticket mein teen causes mat likho.
4. Random nahi hai is model mein.

**Edges:** Swiggy ka flake rate claim nahi hai.
:::

3. SAVE10 doosri baar kyun fail hota hai?

:::answer
**Jawab:** Woh pehle use ho chuka hai. Fresh code SAVE10-a pass hota hai.

1. Yeh live offer nahi hai.
2. Suite order result badalta hai.
3. Unique code cleanup se better hai.
4. Data folder mein row rakho.

**Edges:** Hardcoded coupon test ke andar rule todta hai.
:::

4. Animation visible se alag kyun hai?

:::answer
**Jawab:** Button dikhta hai aur hilta hai. Click galat jagah padta hai. Idle motion ka ant hai.

1. Lamba timeout phir bhi flaky hai.
2. Pixel compare is course mein nahi.
3. Drawer ka time classroom hai.
4. Screenshot baad mein aayega.

**Edges:** Sirf visible kam padta hai.
:::

5. Test akela pass aur suite mein fail, kya dekho ge?

:::answer
**Jawab:** Shared data. Order pe depend. Coupon, user, ya cart.

1. Akela chalana pehla step hai.
2. Address change bhi share hai.
3. Real address mat likho.
4. Fresh row fix hai.

**Edges:** Browser change data fix nahi hai.
:::

6. Retry ko fix kyun nahi kehte?

:::answer
**Jawab:** Retry pass dikhata hai aur cause chhod deta hai. Report mein likho retried, still not a fix.

1. Program retry nahi karta.
2. Seedha result better hai.
3. Pipeline ka claim nahi hai.
4. Temporary bolo.

**Edges:** Chhupa result suite ko jhootha banata hai.
:::

## Assignment

Teen causes ka table banao: cause, signal, fix. Ek column mein SAVE10 ka shared example likho. Phir nayi Java class likho jo animation aur timing dono ko alag fix print kare, aur ek shared user ko fail already edited. Concept-model, no random, no sleep. FlakyCause.java mat badalna. Swiggy ka real coupon mat likhna.

## Q&A

:::qa
Flaky test kya hota hai?
---
Woh test jo same build pe bina product change ke kabhi pass ho kabhi fail. Ek fail abhi flaky nahi, ek fail hai. Doosri run se hypothesis banti hai.

Teen causes timing, animation, aur shared data hain. Sleep aur retry fix nahi hain. Swiggy ka rate claim nahi hai.
:::

:::qa
Timing ka fix sleep kyun nahi hai?
---
Button kabhi 200 ms mein aata hai kabhi 800 mein. 500 ms sleep beech mein atakta hai. wait until visible dono ko pakadta hai jab tak limit ke andar hon.

Har run timeout ho to woh stable fail hai, flaky nahi. Percentage bina count ke mat banao.
:::

:::qa
Animation ko visible se kaise alag karte ho?
---
Visible ka matlab dikha. Idle ka matlab ruk gaya. Beech mein click galat jagah padta hai. Fix wait until idle hai.

Lamba timeout dheela flaky hai. Pixel compare yahan nahi. Naam animation rakho jab motion ho.
:::

:::qa
Shared coupon parallel se pehle bhi kyun tootta hai?
---
Sequential mein bhi cleanup na ho to doosra test pehle ka leftover pakadta hai. Order badla, result badla.

Unique code cleanup se better hai. SAVE10-a pass hai. Real offer nahi hai. Data folder mein row rakho.
:::

:::qa
Retry ko report mein kaise likhte ho?
---
Retried 2, still not a fix. Cause alag line mein. Retry temporary hai.

Program seedha pass ya fail deta hai. Chhupana suite ko jhootha banata hai. Pipeline ka claim nahi karte.
:::

:::qa
Product bug kab likhte ho?
---
Jab locator stable ho, wait condition ho, data fresh ho, aur phir bhi har run fail ho. Tab flaky label hata do.

Result badle tab flaky. Result same ho to stable fail. Signal sachcha rakho.
:::

