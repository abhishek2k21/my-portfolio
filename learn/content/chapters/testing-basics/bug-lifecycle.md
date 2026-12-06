---
title: "Bug Life Cycle"
slug: bug-lifecycle
section: testing-basics
description: "Bug New se Assigned, Open, Fixed, phir Closed ya Reopened tak jaata hai. Severity impact hai, priority order hai."
tags: [bug, severity, priority]
---

## Introduction

Bug life cycle woh states hain jinme se ek defect guzarta hai. Lesson path: New, Assigned, Open, Fixed, phir pass pe Closed ya fail pe Reopened. New ka matlab defect likha gaya hai aur abhi kisi ke naam nahi hai. Assigned ka matlab owner hai. Open ka matlab owner uspe kaam dekh raha hai. Fixed ka matlab code change aaya aur retest baki hai. Closed ka matlab retest pass hua. Reopened ka matlab retest fail hua aur bug wapas aaya. Yeh Ola ki asli ticket system ki copy nahi hai. Yeh classroom states hain jinhe program ek fixed order mein print karta hai.

Severity aur priority alag shabd hain. Severity impact hai: crash kitne logo ke kaam ko rokta hai. Priority order hai: is sprint mein pehle kya theek hoga. Ek banner launch day pe low severity aur high priority ho sakta hai, kyunki woh cosmetic hai aur phir bhi aaj chahiye. Ek crash high severity aur high priority hota hai. Ek typo low aur low ho sakta hai. Program SeverityNote teen lesson bugs print karta hai. Aap inhe Ola ke real incident mat banana. Numbers aur labels classroom hain. Report mein actual result, expected result, build id, aur steps hote hain.

## 1. States

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: States
subtitle: Jaise Ola ek bug ka rasta dikhaye
nodes: New | Owner | Fix | Again
captions: write | name | change | retest
pill: ok | focus
step: 1. New | Report likhte hi state New hoti hai. | focus: 0
step: 2. Owner | Assigned tab hota hai jab naam lag jaye. | focus: 1
step: 3. Fix | Fixed ka matlab retest abhi baaki hai. | focus: 2
step: 4. Again | Fail pe Reopened, pass pe Closed. | focus: 3
:::

### 1.1 Naam aur matlab

:::steps
title: Naam aur matlab
subtitle: Jaise Ola aur Naam aur matlab
nodes: New | Owner | Fix | Again
captions: write | name | change | retest
pill: ok | focus
step: 1. New | Report likhte hi state New hoti hai. | focus: 0
step: 2. Owner | Assigned tab hota hai jab naam lag jaye. | focus: 1
step: 3. Fix | Fixed ka matlab retest abhi baaki hai. | focus: 2
step: 4. Again | Fail pe Reopened, pass pe Closed. | focus: 3
:::

States ko emotion mat banao. Fixed ka matlab bug mar gaya nahi. Fixed ka matlab developer ne change diya aur tester ka retest baki hai. Bahut si teams Fixed ko Resolved bhi kehti hain. Lesson mein shabd Fixed hai. Aap apni team ka shabd use kar sakte ho jab tak meaning same ho: retest pending. Closed tab likho jab aapne wahi steps, wahi data, nayi build pe chala kar expected dekh liya ho. Bina retest ke Closed karna trust todta hai. Reopened ko sharm ka state mat samjho. Woh yeh kehta hai fix ne rule nahi pakda. Naya bug tab kholo jab symptom alag ho.

Duplicate aur not-a-bug bhi states ya resolutions ho sakte hain. Duplicate ka matlab yahi defect pehle se open hai, doosri id pe. Aap purani id link karte ho aur nayi ko duplicate mark karte ho. Not-a-bug ka matlab behaviour requirement ke mutabik hai aur aapka expected galat tha. Use tab likho jab requirement evidence ho. Bina evidence ke not-a-bug se bachna, kyunki woh asli fail ko chhupa sakta hai. Lesson program in resolutions ko print nahi karta. Woh ek happy-to-fail path print karta hai: assign, open, fix, fail. Fail ke baad state Reopened hai. Closed wali branch code mein hai, is run mein nahi chalti.

### 1.2 Report ke hisson

:::steps
title: Report ke hisson
subtitle: Jaise Ola aur Report ke hisson
nodes: Title | Steps | Expect | Build
captions: what | how | should | id
pill: ok | focus
step: 1. Title | Title symptom bolta hai. | focus: 0
step: 2. Steps | Steps wahi hain jo aapne chalaye. | focus: 1
step: 3. Expect | Expected aur actual dono likhe hote hain. | focus: 2
step: 4. Build | Build id ke bina retest mushkil hai. | focus: 3
:::

Ek useful report chhota hota hai. Title: lesson cab shows fare 90 when the sheet says 100. Steps: open the lesson booking, request the lesson route, read the fare. Expected: 100. Actual: 90. Build: lesson-42. Environment: demo. Severity aur priority alag lines. Attachment tab jab text kam pade. Screenshot expected ki jagah nahi leta. Aap Ola ke real fare ko yahan invent nahi karte. 90 aur 100 classroom hain. Developer in lines se reproduce kar sake, yahi test hai. Agar aap 'fare wrong' likhoge to woh New state mein atak jayega kyunki owner ko pata nahi kahan dekhe.

Steps mein apna guess mat milao. 'I think the API times 0.9' ek hypothesis hai, use alag line mein rakho, steps mein nahi. Steps woh hain jo doosra insaan bina aapke chala sake. Data exact rakho: route Lesson A to Lesson B, distance flag 4. Agar data shared environment mein badalta hai to bug flaky lagega. Flaky ka matlab test ya bug bina product change ke kabhi dikhe kabhi na dikhe. Yahan product bug ke liye data ko stable rakho. Apna lesson row use karo, kisi aur tester ki live booking nahi. Is se Reopened ka reason sach mein fix hota hai, data drift nahi.

## 2. Ek fixed path

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Ek fixed path
subtitle: Jaise Ola assign open fix fail dikhaye
nodes: Assign | Open | Fix | Fail
captions: owner | work | change | back
pill: ok | focus
step: 1. Assign | New se Assigned print hota hai. | focus: 0
step: 2. Open | Assigned se Open print hota hai. | focus: 1
step: 3. Fix | Open se Fixed print hota hai. | focus: 2
step: 4. Fail | Fixed se Reopened print hota hai. | focus: 3
:::

### 2.1 BugFlow

:::steps
title: BugFlow
subtitle: Jaise Ola aur BugFlow
nodes: Assign | Open | Fix | Fail
captions: owner | work | change | back
pill: ok | focus
step: 1. Assign | New se Assigned print hota hai. | focus: 0
step: 2. Open | Assigned se Open print hota hai. | focus: 1
step: 3. Fix | Open se Fixed print hota hai. | focus: 2
step: 4. Fail | Fixed se Reopened print hota hai. | focus: 3
:::

BugFlow ek method next rakhta hai jo state aur event se agla state deta hai. New plus assign Assigned banata hai. Assigned plus open Open banata hai. Open plus fix Fixed banata hai. Fixed plus fail Reopened banata hai. Fixed plus pass Closed banata hai, lekin yeh run woh event nahi bhejta. Main New se shuru karta hai aur char events ki array chalata hai: assign, open, fix, fail. Har step pe naya state print hota hai. Koi thread nahi hai, isliye order hilta nahi. Yeh concept-model nahi hai. Yeh ek chhota state machine hai jo aap whiteboard pe bhi chala sakte ho. Galat event pe state wahi rehti hai, kyunki method current state return karta hai.

Output chaar lines hai. assign then Assigned, open then Open, fix then Fixed, fail then Reopened. Aap inhe retest ki kahani ki tarah padho. Fix aaya, aapne wahi fare case chalaya, 90 phir se dikha, isliye Reopened. Agar 100 dikhta to aap pass event bhejte aur Closed print hota. Assignment mein aap woh doosri branch chala sakte ho, nayi class mein. Is file ko mat badalna, kyunki page ka expected output yahi path hai. Ola jaisi ride app mein ticket states alag naam rakh sakte hain. Aap meaning map karoge: retest pending, retest pass, retest fail. Naam se zyada meaning matter karta hai.

Bug states ek fixed order mein badalte hain. Assign, open, fix, phir fail se Reopened. Race nahi hai.

```java BugFlow.java run
public class BugFlow {
    static String next(String state, String event) {
        if (state.equals("New") && event.equals("assign")) {
            return "Assigned";
        }
        if (state.equals("Assigned") && event.equals("open")) {
            return "Open";
        }
        if (state.equals("Open") && event.equals("fix")) {
            return "Fixed";
        }
        if (state.equals("Fixed") && event.equals("fail")) {
            return "Reopened";
        }
        if (state.equals("Fixed") && event.equals("pass")) {
            return "Closed";
        }
        return state;
    }

    public static void main(String[] args) {
        // A single path through the life cycle, printed step by step.
        String state = "New";
        String[] events = {"assign", "open", "fix", "fail"};
        for (String event : events) {
            state = next(state, event);
            System.out.println(event + " -> " + state);
        }
    }
}
```

**Expected output**

```output
assign -> Assigned
open -> Open
fix -> Fixed
fail -> Reopened
```

### 2.2 Retest ka rule

:::steps
title: Retest ka rule
subtitle: Jaise Ola aur Retest ka rule
nodes: Same | Build | Data | State
captions: steps | new | row | word
pill: ok | focus
step: 1. Same | Wahi steps dubara chalao. | focus: 0
step: 2. Build | Nayi build id likho. | focus: 1
step: 3. Data | Wahi lesson row use karo. | focus: 2
step: 4. State | Pass pe Closed, fail pe Reopened. | focus: 3
:::

Retest naya exploratory session nahi hai. Aap bug ke steps ko nayi build pe chalate ho. Agar aap beech mein naya step jod kar pass mark karte ho, to aap alag rule test kar rahe ho. Original steps fail ho sakte hain. Isliye sanity chapter ne kaha tha: same data, phir ek neighbour. Neighbour alag case hai, original retest nahi. Original pass hone pe state Closed. Neighbour fail hone pe naya bug, purana Closed reh sakta hai agar uska symptom alag hai. Dono ko ek id pe mat chipkao. Ola jaisi booking pe route change karna data change hai. Retest mein route wahi rakho jo report mein tha.

Blocked retest alag hai. Agar nayi build deploy hi nahi hui to aap Closed ya Reopened nahi likhte. Aap retest blocked likhte ho aur state Fixed pe rehti hai, kyunki fix ka claim abhi check nahi hua. Program is event ko nahi jaanta. Aap use report ki line mein likhte ho. Entry criteria yahan phir kaam aati hai: build id maujood hai ya nahi. Nahi hai to execution blocked hai, product fail nahi. Yeh pehle chapter ka farq bug state pe bhi lagta hai. Fresher aksar blocked build ko Reopened bol deta hai aur developer ko galat signal milta hai.

## 3. Severity aur priority

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Severity aur priority
subtitle: Jaise Ola impact alag order alag dikhaye
nodes: Crash | Typo | Banner | Order
captions: both high | both low | mixed | today
pill: ok | focus
step: 1. Crash | Crash high severity aur high priority hai. | focus: 0
step: 2. Typo | Typo low severity aur low priority hai. | focus: 1
step: 3. Banner | Banner low severity aur high priority ho sakta hai. | focus: 2
step: 4. Order | Launch day order ko badal sakti hai. | focus: 3
:::

### 3.1 Teen lesson bugs

:::steps
title: Teen lesson bugs
subtitle: Jaise Ola aur Teen lesson bugs
nodes: Crash | Typo | Banner | Order
captions: both high | both low | mixed | today
pill: ok | focus
step: 1. Crash | Crash high severity aur high priority hai. | focus: 0
step: 2. Typo | Typo low severity aur low priority hai. | focus: 1
step: 3. Banner | Banner low severity aur high priority ho sakta hai. | focus: 2
step: 4. Order | Launch day order ko badal sakti hai. | focus: 3
:::

SeverityNote teen kinds rakhta hai. Crash returns severity-high priority-high. Typo returns severity-low priority-low. Banner returns severity-low priority-high. Main unhe crash, typo, banner ke order mein print karta hai. Banner isliye interesting hai kyunki log severity aur priority ko ek number samajh lete hain. Cosmetic bug bhi aaj fix ho sakta hai agar woh launch screen pe ho. Crash kal tak nahi rukta, isliye dono high hain. Typo help text mein ho to dono low ho sakte hain. Aap product owner se priority pooch sakte ho. Severity aap impact se suggest karte ho. Dono ko ek dropdown mat bana dena agar team unhe alag rakhti hai.

Impact ko user ke kaam se naapo, apni irritation se nahi. Fare galat ho to user galat paise dekh sakta hai, severity high ho sakti hai chahe screen sundar ho. Typo jo meaning na badle low hai. Typo jo 'pay' ko 'cancel' bana de high hai, kyunki woh galat action hai. Shabd chhota hona low impact ka proof nahi. Lesson mein crash, typo, aur banner teen alag impacts hain. Ola jaisi app mein yeh examples fit ho sakte hain, yahan koi incident report nahi hai. Aap labels seekh rahe ho. Program deterministic hai: teen lines, hamesha usi order mein.

Severity impact hai aur priority order hai. Teen lesson bugs print hote hain taaki farq yaad rahe.

```java SeverityNote.java run
public class SeverityNote {
    static String rank(String kind) {
        if (kind.equals("crash")) {
            return "severity-high priority-high";
        }
        if (kind.equals("typo")) {
            return "severity-low priority-low";
        }
        if (kind.equals("banner")) {
            return "severity-low priority-high";
        }
        return "unknown";
    }

    public static void main(String[] args) {
        // Impact and order are separate words. The banner is cosmetic but urgent.
        String[] kinds = {"crash", "typo", "banner"};
        for (String kind : kinds) {
            System.out.println(kind + " " + rank(kind));
        }
    }
}
```

**Expected output**

```output
crash severity-high priority-high
typo severity-low priority-low
banner severity-low priority-high
```

### 3.2 Galat ranking

:::steps
title: Galat ranking
subtitle: Jaise Ola aur Galat ranking
nodes: One | Anger | Hide | Split
captions: number | mood | low | two
pill: ok | focus
step: 1. One | Ek hi number dono shabdon ke liye kamzor hai. | focus: 0
step: 2. Anger | Gussa severity nahi hai. | focus: 1
step: 3. Hide | Low priority se bug gayab nahi hota. | focus: 2
step: 4. Split | Do lines likho: impact aur order. | focus: 3
:::

Weak ranking woh hai jisme aap likho severity 1 kyunki aap gussa ho. Team ko scale chahiye jo pehle se likha ho, jaise high, medium, low. Lesson scale yahi hai. Aap naya scale invent karke report mat bhejo. Agar aap sure nahi, to high suggest karo aur likho why: user can be charged the wrong lesson fare. Why ke bina high cheap ho jata hai aur log use ignore karte hain. Low priority likhne ka matlab bug delete karna nahi hai. Woh backlog mein rehta hai. Closed sirf retest pass pe hota hai, priority low hone pe nahi.

Do bugs same severity ke hon to priority unka order hai. Dono high hon to owner poochhta hai kaun sa pehle. Aap business reason likho, personal preference nahi. Launch banner aaj, typo agle sprint. Yeh decision aap akela nahi lete jab priority product ki ho. Aap impact suggest karte ho aur order confirm karte ho. Interview mein yahi bolo. Program ki teesri line yahi point hai: banner severity-low priority-high. Use yaad rakho. Ola ka naam sirf itna hai ki ek ride screen pe banner aur fare dono ho sakte hain. Aap unke private queue ka order claim nahi karte.

## 4. Achhi report

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Achhi report
subtitle: Jaise Ola reproduce ho sake dikhaye
nodes: Title | Pair | Build | Level
captions: symptom | two results | id | where
pill: ok | focus
step: 1. Title | Symptom ek line mein hai. | focus: 0
step: 2. Pair | Expected aur actual dono hain. | focus: 1
step: 3. Build | Build id likhi hai. | focus: 2
step: 4. Level | Aapne kaun sa level dekha woh likha hai. | focus: 3
:::

### 4.1 Checklist

:::steps
title: Checklist
subtitle: Jaise Ola aur Checklist
nodes: Title | Pair | Build | Level
captions: symptom | two results | id | where
pill: ok | focus
step: 1. Title | Symptom ek line mein hai. | focus: 0
step: 2. Pair | Expected aur actual dono hain. | focus: 1
step: 3. Build | Build id likhi hai. | focus: 2
step: 4. Level | Aapne kaun sa level dekha woh likha hai. | focus: 3
:::

Checklist char sawal hai. Kya title bina aapke samajh aata hai? Kya expected aur actual dono numbers ya text hain? Kya build id hai? Kya aapne likha hai ki aapne system level dekha aur unit nahi chala? Char haan hon to report Assigned hone layak hai. Ek bhi na ho to aap use New mein rakho aur khud poora karo, developer ke paas adhoora mat bhejo. Adhoora report wapas aata hai aur cycle lambi ho jati hai. Ola jaisi app ka tester bhi yahi chahta hai: reproduce. Aap classroom fare se woh practice karte ho. Private logs paste nahi karte.

Severity line aur priority line checklist ke baad aati hain, unki jagah nahi. Pehle fact, phir ranking. Fact galat ho to ranking bekaar hai. Aap steps ko numbered rakho taaki retest unhi numbers pe chale. Ek step mein kai actions mat daalo. 'Login and book and pay' teen bugs chhupa sakta hai. Alag steps. Expected ko aakhri step se jodo. Is habit se BugFlow ka fail event clear rehta hai: aap jaante ho kaun sa step ab bhi 90 dikhata hai. Closed tab hai jab wahi step 100 dikhaye.

### 4.2 Jo mat likho

:::steps
title: Jo mat likho
subtitle: Jaise Ola aur Jo mat likho
nodes: Blame | Secret | Guess | Novel
captions: name | password | maybe | long
pill: ok | focus
step: 1. Blame | Developer ka naam ilzaam ki tarah mat likho. | focus: 0
step: 2. Secret | Password ya token report mein mat daalo. | focus: 1
step: 3. Guess | Hypothesis ko steps se alag rakho. | focus: 2
step: 4. Novel | Lambi kahani ki jagah chhote steps rakho. | focus: 3
:::

Report mein blame nahi hota. 'Rahul ne toda' useless hai aur galat bhi ho sakta hai. Aap behaviour likhte ho. Secret nahi hota. Demo password chat ya bug tool mein paste nahi karte. Aap likhte ho demo user from the team note. Guess steps mein nahi hota. Novel nahi hota. Paanch pages ka bug padha nahi jata. Ek screen ka path kaafi hai. Agar aapko lagta hai kai bugs hain to kai ids kholo. Ek id mein fare aur banner dono chipka doge to Fixed ka matlab dhundla ho jayega. Kaun sa symptom retest hoga?

Is chapter ka end ek report aur ek state path hai. Aap fare bug likho, severity aur priority alag likho, phir socho fix ke baad pass event Closed karega ya fail event Reopened. Program fail path dikhata hai. Aap pass path ko notebook mein likho: Fixed plus pass equals Closed. Dono branches jaan na zaroori hai. Ola ka private ticket count yahan nahi hai. Aapka target hai states ko sahi waqt pe bolna. Agle chapter mein test plan hai, jisme yeh bugs risks aur exit se judenge. Plan bina bug ke andha hai, bug bina plan ke akela hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Fixed means the change is ready for retest. | Fixed ka matlab retest baaki hai.
line: I close a bug only after the same steps pass on the new build. | Closed tab jab wahi steps nayi build pe pass hon.
line: Severity is impact. Priority is order. | Severity impact hai. Priority order hai.
line: A banner can be low severity and high priority. | Banner low severity aur high priority ho sakta hai.
line: I will write expected, actual, and the build id. | Expected, actual, aur build id likhunga.
line: A blocked retest stays in Fixed. | Blocked retest Fixed pe rehta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. States.** States ko emotion mat banao. Fixed ka matlab bug mar gaya nahi. Fixed ka matlab developer ne change diya aur tester ka retest baki hai. Bahut si teams Fixed ko Resolved bhi kehti hain. Lesson mein shabd Fixed hai. Aap apni team ka shabd use kar sakte ho jab tak meaning same ho: retest pending. Closed tab likho jab aapne wahi steps, wahi data, nayi build pe chala kar expected dekh liya ho. Bina retest ke Closed karna trust todta hai. Reopened ko sharm ka state mat samjho. Woh yeh kehta hai fix ne rule nahi pakda. Naya bug tab kholo jab symptom alag ho.
- **2. Ek fixed path.** BugFlow ek method next rakhta hai jo state aur event se agla state deta hai. New plus assign Assigned banata hai. Assigned plus open Open banata hai. Open plus fix Fixed banata hai. Fixed plus fail Reopened banata hai. Fixed plus pass Closed banata hai, lekin yeh run woh event nahi bhejta. Main New se shuru karta hai aur char events ki array chalata hai: assign, open, fix, fail. Har step pe naya state print hota hai. Koi thread nahi hai, isliye order hilta nahi. Yeh concept-model nahi hai. Yeh ek chhota state machine hai jo aap whiteboard pe bhi chala sakte ho. Galat event pe state wahi rehti hai, kyunki method current state return karta hai.
- **3. Severity aur priority.** SeverityNote teen kinds rakhta hai. Crash returns severity-high priority-high. Typo returns severity-low priority-low. Banner returns severity-low priority-high. Main unhe crash, typo, banner ke order mein print karta hai. Banner isliye interesting hai kyunki log severity aur priority ko ek number samajh lete hain. Cosmetic bug bhi aaj fix ho sakta hai agar woh launch screen pe ho. Crash kal tak nahi rukta, isliye dono high hain. Typo help text mein ho to dono low ho sakte hain. Aap product owner se priority pooch sakte ho. Severity aap impact se suggest karte ho. Dono ko ek dropdown mat bana dena agar team unhe alag rakhti hai.
- **4. Achhi report.** Checklist char sawal hai. Kya title bina aapke samajh aata hai? Kya expected aur actual dono numbers ya text hain? Kya build id hai? Kya aapne likha hai ki aapne system level dekha aur unit nahi chala? Char haan hon to report Assigned hone layak hai. Ek bhi na ho to aap use New mein rakho aur khud poora karo, developer ke paas adhoora mat bhejo. Adhoora report wapas aata hai aur cycle lambi ho jati hai. Ola jaisi app ka tester bhi yahi chahta hai: reproduce. Aap classroom fare se woh practice karte ho. Private logs paste nahi karte.

## Practice Questions

1. Fixed aur Closed mein kya farq hai?

:::answer
**Jawab:** Fixed ka matlab change aa gaya aur retest baaki hai. Closed ka matlab wahi steps nayi build pe pass ho gaye.

1. Bina retest ke Closed mat likho.
2. Fail pe Reopened likho.
3. Alag symptom pe naya bug kholo.
4. Program fail path Reopened pe khatam hota hai.

**Edges:** Resolved ka matlab bhi retest pending ho sakta hai. Meaning check karo.
:::

2. Severity aur priority alag kaise hain?

:::answer
**Jawab:** Severity impact hai. Priority order hai. Banner low severity aur high priority ho sakta hai.

1. Crash dono mein high ho sakta hai.
2. Typo dono mein low ho sakta hai.
3. Priority owner se confirm karo.
4. Low priority bug delete nahi karta.

**Edges:** Gusse ko severity mat banao. Why likho.
:::

3. BugFlow kaun sa path print karta hai?

:::answer
**Jawab:** assign Assigned, open Open, fix Fixed, fail Reopened. Pass branch is run mein nahi chalti.

1. State New se shuru hoti hai.
2. Koi thread nahi hai.
3. Galat event pe state rukti hai.
4. Closed code mein hai, is output mein nahi.

**Edges:** Is file ko edit karke pass path mat chhupana. Nayi class banao.
:::

4. Retest mein data kyun nahi badalte?

:::answer
**Jawab:** Naya route naya test hai. Original steps fail reh sakte hain. Report wala route rakho.

1. Same steps, new build.
2. Neighbour ko alag case rakho.
3. Build na ho to retest blocked hai.
4. Blocked ko Reopened mat bolo.

**Edges:** Shared live booking data drift karti hai.
:::

5. Report mein kaun si cheezein nahi aati?

:::answer
**Jawab:** Blame, password, steps ke andar hypothesis, aur lambi novel. Behaviour aur build id aate hain.

1. Demo user ka naam note se lo, password paste mat karo.
2. Do symptoms hon to do ids kholo.
3. Screenshot text ki jagah nahi hai.
4. Private logs paste mat karo.

**Edges:** Ek id mein fare aur banner chipkane se Fixed dhundla hota hai.
:::

6. Not-a-bug kab likhte ho?

:::answer
**Jawab:** Jab requirement evidence ho ki behaviour sahi hai aur aapka expected galat tha.

1. Bina evidence ke is resolution se bacho.
2. Duplicate pe purani id link karo.
3. Program yeh resolutions print nahi karta.
4. Asli fail ko chhupane ke liye not-a-bug mat likho.

**Edges:** Evidence requirement ka hissa hai, mood ka nahi.
:::

## Assignment

Ek lesson fare bug likho: expected 100, actual 90, build lesson-42, steps teen se zyada nahi. Severity aur priority alag lines mein likho, why ke saath. Phir notebook mein do branches likho: Fixed plus pass equals Closed, aur Fixed plus fail equals Reopened. Optional: nayi Java class banao jo pass branch print kare. BugFlow.java ko edit mat karna. Password aur private log mat likhna.

## Q&A

:::qa
Bug ko Fixed se Closed kaun sa event le jata hai?
---
Retest pass. Wahi steps, wahi data, nayi build, expected result dikhe. Bina is event ke Closed nahi likhte. Program is sample mein fail event chalta hai aur Reopened print karta hai.

Pass branch code mein hai. Aap use alag run mein chala sakte ho. Meaning yeh hai ki fix ka claim check ho chuka hai. Naam Resolved ho to bhi retest pending ko Closed mat samjho.
:::

:::qa
Severity aur priority ka example do jisme woh alag hon.
---
Launch day ka banner cosmetic hai, isliye severity low, lekin aaj chahiye, isliye priority high. Typo jo meaning na badle dono mein low ho sakta hai. Crash dono mein high hota hai.

Program teesri line yahi print karta hai: banner severity-low priority-high. Aap owner se order confirm karte ho aur impact khud suggest karte ho. Ek dropdown mein dono ko mat mila dena.
:::

:::qa
Retest blocked kab hota hai?
---
Jab nayi build maujood hi na ho. State Fixed pe rehti hai kyunki claim check nahi hua. Aap Reopened nahi likhte, kyunki product ne dubara fail nahi dikhaya. Aap pahunch hi nahi paye.

Entry criteria yahan bhi hai: build id. Missing build execution blocked hai. Developer ko product fail ka signal nahi milna chahiye jab tak aap case chala na lo.
:::

:::qa
Ek report mein do symptoms kyun nahi rakhte?
---
Fixed ka matlab dhundla ho jata hai. Fare theek ho aur banner reh jaye to aap Closed likhoge ya nahi? Alag ids se retest alag hota hai.

Title ek symptom bole. Steps usi symptom tak jayen. Doosra symptom doosri id. Is se state machine ek bug pe sach bolti hai.
:::

:::qa
Hypothesis ko steps se bahar kyun rakhte ho?
---
Steps woh hain jo doosra banda bina aapke chala sake. 'API times 0.9' ek guess hai. Use alag line mein rakho. Galat guess steps ko tod deta hai aur retest ruk jata hai.

Fact expected, actual, aur build id hain. Guess baad mein useful ho sakta hai, lekin woh reproduce ka rasta nahi hai.
:::

:::qa
Duplicate aur Reopened mein farq kya hai?
---
Duplicate nayi id hai jo purani open id jaisi hai. Aap link karte ho. Reopened wahi id hai jiska retest fail hua.

Dono ko mix mat karo. Naya symptom nayi id hai. Same steps fail hone par purani id Reopened hai. Program Reopened print karta hai, duplicate nahi.
:::

