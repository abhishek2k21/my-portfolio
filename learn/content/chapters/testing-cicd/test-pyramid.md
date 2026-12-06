---
title: "The Test Pyramid"
slug: test-pyramid
section: testing-cicd
code: none
description: "Test pyramid ek shape hai: bahut fast unit checks, kam service checks, bahut kam slow UI checks. 70, 20, 10 lesson picture hain, Uber ka suite nahi."
tags: [pyramid, unit, ui]
---

## Introduction

Test pyramid ek shape hai: bahut fast unit checks, kam service checks, aur bahut kam slow UI checks. Neeche unit hota hai kyunki woh tez hai aur sasta hai. Beech mein service, jo ek request ko bina poori screen ke dekhta hai. Upar UI, jo dheema hai aur zyada toot sakta hai. Is lesson ki picture 70 unit, 20 service, 10 UI hai. Yeh Uber ka suite nahi hai. Unke percentages aap nahi jaante. Label lesson picture hai. not_a_live_suite true hai. Report wale 12 is 70 ka hissa nahi hain. Alag file hai.

UI upar isliye kam hai kyunki woh flaky ho sakta hai. Flaky ka matlab hai test bina product badle kabhi pass aur kabhi fail ho. Timing, animation, aur shared data uske common causes hain. Bahut saare UI checks pipeline ko dheela aur shakki bana dete hain. Unit checks un causes se door rehte hain. Uber ki ride screen ko aap har build pe sau baar nahi chalate is lesson mein, aur aap yeh claim bhi nahi karte ki woh waise karte hain. Aap shape bolte ho. Tool start nahi hota. 70 ek count nahi jo kisi ne maapa ho. Woh picture hai.

## 1. Teen parat

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Teen parat
subtitle: Jaise Uber unit service ui dikhaye
nodes: Unit | Service | Fast | Picture
captions: many | fewer | cheap | 70 and 20
pill: ok | focus
step: 1. Unit | Unit bahut hote hain. | focus: 0
step: 2. Service | Service kam hote hain. | focus: 1
step: 3. Fast | Dono UI se tez hain. | focus: 2
step: 4. Picture | 70 aur 20 picture hain. | focus: 3
:::

### 1.1 Unit aur service

:::steps
title: Unit aur service
subtitle: Jaise Uber aur Unit aur service
nodes: Unit | Service | Fast | Picture
captions: many | fewer | cheap | 70 and 20
pill: ok | focus
step: 1. Unit | Unit bahut hote hain. | focus: 0
step: 2. Service | Service kam hote hain. | focus: 1
step: 3. Fast | Dono UI se tez hain. | focus: 2
step: 4. Picture | 70 aur 20 picture hain. | focus: 3
:::

Unit check ek function ya ek rule ko dekhta hai, screen ke bina. Service check ek request aur uska jawab dekhta hai, poori app ke bina. Dono pyramid ke neeche aur beech hain. 70 aur 20 lesson picture hain. Uber ke microservices itne hain, yeh sentence mana hai. Aap nahi jaante. Aap kehte ho the picture says many and fewer. Agar team baad mein 200 unit bole, tab picture badlegi aur label hatega sirf jab unka number likha ho. Abhi nahi.

mvn -B test is lesson mein unit command ka text tha. Woh 70 nahi chalaata. Jenkins aur Actions ne picture measure nahi ki. Command text alag file mein hai. Pyramid yaml alag hai. Uber ride id kisi file mein nahi hai. Use mat jodo. Shape aur command ko ek SUCCESS mat banao. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 1.2 UI upar

:::steps
title: UI upar
subtitle: Jaise Uber aur UI upar
nodes: Few | Slow | Flaky | Ten
captions: ui | time | no product change | picture
pill: ok | focus
step: 1. Few | UI bahut kam hote hain. | focus: 0
step: 2. Slow | UI dheema hota hai. | focus: 1
step: 3. Flaky | Bina change ke pass aur fail. | focus: 2
step: 4. Ten | 10 picture hai. | focus: 3
:::

10 UI checks picture hain, Uber ki automation job nahi. Kam isliye kyunki har UI check mehnga hai aur flaky ho sakta hai. Timing, animation, shared data. In teen ko unit test mein laana mushkil hai, isliye UI ko chhota rakhte hain, zero nahi. Kuch flows screen pe hi dikhte hain. Uber ka map screen aisa flow ho sakta hai. Aap unka test count nahi likhte. Aap 10 ko picture kehte ho aur not a live suite likhte ho.

Agar picture ulta ho, 10 unit aur 70 UI, to use inverted kehte hain. Woh smell hai. Pipeline dheeli padegi aur flaky failures badhenge. Uber aisa karta hai ya nahi, aap nahi kehte. Aap smell pehchante ho. Is yaml mein unit many hai, ui few hai, isliye inverted nahi hai. Numbers 70 aur 10 usi baat ko picture banate hain. Unhe measure mat kaho.

## 2. Picture

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Picture
subtitle: Jaise Uber 70 20 10 dikhaye
nodes: Many | Fewer | Few | Flag
captions: unit | service | ui | not live
pill: ok | focus
step: 1. Many | unit many likha hai. | focus: 0
step: 2. Fewer | service fewer hai. | focus: 1
step: 3. Few | ui few hai. | focus: 2
step: 4. Flag | not a live suite true hai. | focus: 3
:::

### 2.1 Label

:::steps
title: Label
subtitle: Jaise Uber aur Label
nodes: Many | Fewer | Few | Flag
captions: unit | service | ui | not live
pill: ok | focus
step: 1. Many | unit many likha hai. | focus: 0
step: 2. Fewer | service fewer hai. | focus: 1
step: 3. Few | ui few hai. | focus: 2
step: 4. Flag | not a live suite true hai. | focus: 3
:::

YAML mein shabd many, fewer, few hain, aur saath mein picture_unit 70, picture_service 20, picture_ui 10. Shabd shape hain. Numbers picture hain. Dono lesson hain. Uber ke dashboard se mat milao. Agar koi flag ko false kar de, aap true wapas karte ho. Example output mein 70, 20, 10 aur not a live suite dono hone chahiye. Report ke 12 ko is list mein mat daalo.

Assignment: nayi yaml jismein picture_unit 40, picture_service 8, picture_ui 2 ho, label lesson picture, not_a_live_suite true. Uber city mat likhna. Purani 70 mat badalna. Example output: 40, 8, 2, not an Uber suite. Shape words many, fewer, few rehni chahiye. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 2.2 Galat use

:::steps
title: Galat use
subtitle: Jaise Uber aur Galat use
nodes: Live | Mix | Zero | Gate
captions: no | 12 | no | later
pill: ok | focus
step: 1. Live | Live suite nahi. | focus: 0
step: 2. Mix | 12 ko 70 mein mat jodo. | focus: 1
step: 3. Zero | UI zero mat karo. | focus: 2
step: 4. Gate | Yeh gate nahi hai. | focus: 3
:::

Teen galtiyan. 70 ko Uber ka coverage kehna. 12 failed-report ko is picture mein jodna. UI ko zero karke kehna ki UI test bekaar hai. UI kam hai, gayab nahi. Coverage percent is file mein nahi hai. Use invent mat karo. Quality gate alag hai. Gate pipeline ka rule hai jo release rokta hai jab chuna hua check fail ho. Pyramid shape hai, rukna nahi. Uber release is yaml se nahi rukti.

Interview mein shape pehle bolo, numbers baad mein, aur turant label. I keep many fast unit checks, fewer service checks, and very few slow UI checks. The 70, 20, 10 picture is a lesson, not Uber's suite. Flaky UI is why the top stays small. Itna kaafi hai. City aur ride id mat jodo. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 3. Gate se alag

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Gate se alag
subtitle: Jaise Uber shape versus stop dikhaye
nodes: Shape | Rule | Stop | File
captions: pyramid | gate | release | different
pill: ok | focus
step: 1. Shape | Pyramid shape hai. | focus: 0
step: 2. Rule | Gate rule hai. | focus: 1
step: 3. Stop | Gate release rokta hai. | focus: 2
step: 4. File | Dono files alag hain. | focus: 3
:::

### 3.1 Do shabd

:::steps
title: Do shabd
subtitle: Jaise Uber aur Do shabd
nodes: Shape | Rule | Stop | File
captions: pyramid | gate | release | different
pill: ok | focus
step: 1. Shape | Pyramid shape hai. | focus: 0
step: 2. Rule | Gate rule hai. | focus: 1
step: 3. Stop | Gate release rokta hai. | focus: 2
step: 4. File | Dono files alag hain. | focus: 3
:::

Pyramid yeh batata hai kitne checks kis layer pe hon. Gate yeh batata hai fail pe release ruke ya nahi. Uber dono rakh sakti hai. Aap unka mix claim nahi karte. Is chapter mein sirf shape hai. Agle chapter mein rule hoga: unit aur no_critical_bug, fail_stops_release true, classroom rule. 70 us rule ka input nahi hai. Use wahan mat le jaana.

Agar UI flaky ho aur gate UI pe ho, to release bina product badle rukegi. Isliye gate ko unit pe rakhna aksar behtar hota hai, aur UI ko information rakhna. Yeh lesson choice hai, Paytm ya Uber ki policy nahi. Policy agle page pe bhi claim nahi hogi. Aap reason bolte ho: flaky top should not be the only check that stops a release.

### 3.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Uber aur Yaad
nodes: Three | Picture | Flaky | Apart
captions: layers | 70 20 10 | why small | gate
pill: ok | focus
step: 1. Three | Unit, service, UI. | focus: 0
step: 2. Picture | 70, 20, 10. | focus: 1
step: 3. Flaky | UI isliye chhota hai. | focus: 2
step: 4. Apart | 12 aur gate alag hain. | focus: 3
:::

Char lines. Pyramid: many fast unit, fewer service, very few slow UI. Picture 70, 20, 10, lesson, not Uber. UI chhota hai kyunki flaky ho sakta hai. Report ka 12 is picture mein nahi. Gate alag chapter hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Agla page rule hai. Aap shape yahin khatam karte ho. Flag true rehna chahiye. Ride id nahi. Coverage percent nahi. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 4. Bolna

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Bolna
subtitle: Jaise Uber shape then label dikhaye
nodes: Shape | Why | Picture | No
captions: three layers | flaky | 70 20 10 | suite
pill: ok | focus
step: 1. Shape | Teen layers bolo. | focus: 0
step: 2. Why | UI chhota kyunki flaky. | focus: 1
step: 3. Picture | 70 20 10 lesson hai. | focus: 2
step: 4. No | Uber suite nahi. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise Uber aur Minute
nodes: Shape | Why | Picture | No
captions: three layers | flaky | 70 20 10 | suite
pill: ok | focus
step: 1. Shape | Teen layers bolo. | focus: 0
step: 2. Why | UI chhota kyunki flaky. | focus: 1
step: 3. Picture | 70 20 10 lesson hai. | focus: 2
step: 4. No | Uber suite nahi. | focus: 3
:::

Ek minute: test pyramid many fast unit checks, fewer service checks, very few slow UI checks hai. UI flaky ho sakta hai, isliye upar chhota hai. 70, 20, 10 lesson picture hai, Uber ka suite nahi. Tool start nahi hota. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Agar woh coverage poochein, bolo not in file. Agar ride count poochein, bolo not in file. Shape kaafi hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 4.2 Band

:::steps
title: Band
subtitle: Jaise Uber aur Band
nodes: Flag | Mix | Next | Stop
captions: true | no 12 | gate | not this
pill: ok | focus
step: 1. Flag | not a live suite true hai. | focus: 0
step: 2. Mix | 12 alag file hai. | focus: 1
step: 3. Next | Gate agla hai. | focus: 2
step: 4. Stop | Pyramid rukta nahi. | focus: 3
:::

Pyramid release nahi rokta. Woh shape hai. Rukna gate ka kaam hai. Uber story hai, source yaml hai. Aap dono shabd alag rakhte ho. Chapter yahin band hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Aage quality gate hai. Chuna hua check fail ho to release rukta hai. Unit aur no critical bug classroom checks honge. Paytm ki policy nahi hogi. Aap shape ke baad rule padhoge. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 5. Commands aur config

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Config
subtitle: Jaise Uber config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise Uber config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh pyramid ki lesson picture hai. 70, 20, 10 Uber ka suite nahi. Tool start nahi hota.

```yaml pyramid-lesson.yml
shape: pyramid
unit: many
service: fewer
ui: few
picture_unit: 70
picture_service: 20
picture_ui: 10
label: lesson picture
not_a_live_suite: true
```

Example output, CI mein nahi chalta:

```output
shape pyramid
unit many
service fewer
ui few
picture 70 20 10
label lesson picture
not a live suite
not an Uber suite
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Uber ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A test pyramid has many fast unit checks, fewer service checks, and very few slow UI checks. | Test pyramid mein bahut fast unit, kam service, aur bahut kam slow UI hote hain.
line: Seventy, twenty, and ten are a lesson picture, not an Uber suite. | 70, 20, aur 10 lesson picture hain, Uber ka suite nahi.
line: UI stays small because it can be flaky. | UI chhota rehta hai kyunki woh flaky ho sakta hai.
line: Flaky means pass and fail with no product change. | Flaky ka matlab bina product badle pass aur fail hai.
line: I do not call this coverage. | Main ise coverage nahi kehta.
line: A pyramid does not stop a release. | Pyramid release nahi rokta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen parat.** Unit check ek function ya ek rule ko dekhta hai, screen ke bina. Service check ek request aur uska jawab dekhta hai, poori app ke bina. Dono pyramid ke neeche aur beech hain. 70 aur 20 lesson picture hain. Uber ke microservices itne hain, yeh sentence mana hai. Aap nahi jaante. Aap kehte ho the picture says many and fewer. Agar team baad mein 200 unit bole, tab picture badlegi aur label hatega sirf jab unka number likha ho. Abhi nahi.
- **2. Picture.** YAML mein shabd many, fewer, few hain, aur saath mein picture_unit 70, picture_service 20, picture_ui 10. Shabd shape hain. Numbers picture hain. Dono lesson hain. Uber ke dashboard se mat milao. Agar koi flag ko false kar de, aap true wapas karte ho. Example output mein 70, 20, 10 aur not a live suite dono hone chahiye. Report ke 12 ko is list mein mat daalo.
- **3. Gate se alag.** Pyramid yeh batata hai kitne checks kis layer pe hon. Gate yeh batata hai fail pe release ruke ya nahi. Uber dono rakh sakti hai. Aap unka mix claim nahi karte. Is chapter mein sirf shape hai. Agle chapter mein rule hoga: unit aur no_critical_bug, fail_stops_release true, classroom rule. 70 us rule ka input nahi hai. Use wahan mat le jaana.
- **4. Bolna.** Ek minute: test pyramid many fast unit checks, fewer service checks, very few slow UI checks hai. UI flaky ho sakta hai, isliye upar chhota hai. 70, 20, 10 lesson picture hai, Uber ka suite nahi. Tool start nahi hota. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## Practice Questions

1. Test pyramid kya hai?

:::answer
**Jawab:** Bahut fast unit checks, kam service checks, bahut kam slow UI checks. Yeh shape hai.

1. 70 20 10 picture hai.
2. Uber suite nahi hai.
3. Flag true hai.
4. Tool start nahi hota.

**Edges:** Coverage percent invent nahi karte.
:::

2. UI upar kam kyun hai?

:::answer
**Jawab:** UI dheema hai aur flaky ho sakta hai. Flaky matlab bina product badle pass aur fail.

1. Timing, animation, shared data.
2. Zero nahi, kam hai.
3. Inverted smell hai.
4. Uber policy claim nahi.

**Edges:** Sau baar screen claim nahi.
:::

3. 70 measure kyun nahi hai?

:::answer
**Jawab:** Yeh lesson picture hai. Jenkins ne use nahi chalaya. mvn -B test text tha.

1. Label lesson picture hai.
2. Ride id nahi hai.
3. SUCCESS mat banao.
4. Team ka number aane pe badlega.

**Edges:** Abhi label mat hatana.
:::

4. 12 ko 70 mein kyun nahi jodte?

:::answer
**Jawab:** Alag file, alag sawal. Report counts hain. Pyramid picture hai.

1. Zomato ke 12 yahan nahi.
2. Mix jhoot hai.
3. Source yaml hai.
4. Flag true rakho.

**Edges:** Company source nahi hai.
:::

5. Pyramid gate kyun nahi hai?

:::answer
**Jawab:** Shape kitne checks kahan hain. Gate release rokta hai jab check fail ho.

1. 70 rule ka input nahi.
2. Uber release nahi rukti.
3. Alag files hain.
4. Flaky UI akela gate nahi hona chahiye.

**Edges:** Yeh lesson choice hai, policy nahi.
:::

6. Inverted kya hai?

:::answer
**Jawab:** 10 unit aur 70 UI. Smell hai. Pipeline dheeli aur flaky hoti hai.

1. Is yaml mein aisa nahi hai.
2. unit many, ui few.
3. Uber karta hai ya nahi, nahi kehte.
4. Numbers measure nahi hain.

**Edges:** Smell pehchano, claim nahi.
:::

## Assignment

Nayi yaml: picture_unit 40, picture_service 8, picture_ui 2, label lesson picture, not_a_live_suite true. Shape words many, fewer, few rakho. Uber city mat likhna. Purani 70 mat badalna. Example output: 40, 8, 2, not an Uber suite.

## Q&A

:::qa
Test pyramid kya hota hai?
---
Ek shape: bahut fast unit checks, kam service checks, bahut kam slow UI checks.

70, 20, 10 lesson picture hai. Uber ka suite nahi. Tool start nahi hota.
:::

:::qa
UI chhota kyun rakhte ho?
---
UI dheema hai aur flaky ho sakta hai. Flaky matlab bina product change ke pass aur fail.

Timing, animation, shared data. Zero nahi. Kuch flows screen pe hi hain.
:::

:::qa
70 measurement kyun nahi?
---
Picture hai. Jenkins aur Actions ne use nahi chalaya. Command text alag file hai.

Label tab hate jab team ka number likha ho. Ride id nahi likhte.
:::

:::qa
Inverted pyramid kya hai?
---
Kam unit, bahut UI. Smell hai. Pipeline dheeli aur shakki hoti hai.

Is yaml mein unit many hai. Uber karta hai ya nahi, claim nahi.
:::

:::qa
Report ke 12 yahan kyun nahi?
---
Alag file hai. Counts aur picture alag sawal hain.

Mix jhoot hai. Source yaml hai. Company source nahi.
:::

:::qa
Pyramid gate se alag kyun hai?
---
Pyramid shape hai. Gate release rokta hai jab chuna hua check fail ho.

70 us rule ka input nahi. Flaky UI akela gate nahi hona chahiye. Yeh lesson choice hai.
:::

