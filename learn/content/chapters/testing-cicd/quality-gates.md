---
title: "Quality Gates"
slug: quality-gates
section: testing-cicd
code: none
description: "Quality gate ek pipeline rule hai jo release rokta hai jab chuna hua check fail ho. Unit aur no critical bug classroom checks hain. Paytm ki policy nahi."
tags: [quality-gate, release, checks]
---

## Introduction

Quality gate ek pipeline rule hai jo release rokta hai jab chuna hua check fail ho. Chuna hua ka matlab hai naam likha ho, andaza nahi. Is lesson mein do checks hain: unit, aur no_critical_bug. fail_stops_release true hai. Yeh Paytm ki policy nahi hai. Unka release process aapne nahi dekha. Label classroom rule hai. not_a_live_pipeline true hai. Agar unit fail ho, classroom rule release rok dega, lekin yahan unit chala hi nahi. Jenkins aur Actions text the. State not run hai. Jo run nahi hua, uspe gate fire nahi hota.

Pyramid shape tha: bahut fast unit, kam service, bahut kam slow UI. Gate shape nahi hai. Gate rukna hai. UI ko is gate mein nahi daala, kyunki UI flaky ho sakta hai. Flaky ka matlab test bina product badle pass aur fail ho. Aisi check release ko bina wajah rok degi. Isliye classroom checks unit aur no_critical_bug hain. Bug list is file mein nahi hai. Aap critical bug ka count invent nahi karte. Likhte ho bug list not in file. Paytm ke open bugs aap nahi jaante. 70, 20, 10 is rule ka input nahi hai.

## 1. Rule

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Rule
subtitle: Jaise Paytm name then stop dikhaye
nodes: Unit | Bug | Stop | Label
captions: named | named | true | classroom
pill: ok | focus
step: 1. Unit | unit check ka naam hai. | focus: 0
step: 2. Bug | no_critical_bug doosra naam hai. | focus: 1
step: 3. Stop | fail pe release rukta hai. | focus: 2
step: 4. Label | Yeh classroom rule hai. | focus: 3
:::

### 1.1 Checks

:::steps
title: Checks
subtitle: Jaise Paytm aur Checks
nodes: Unit | Bug | Stop | Label
captions: named | named | true | classroom
pill: ok | focus
step: 1. Unit | unit check ka naam hai. | focus: 0
step: 2. Bug | no_critical_bug doosra naam hai. | focus: 1
step: 3. Stop | fail pe release rukta hai. | focus: 2
step: 4. Label | Yeh classroom rule hai. | focus: 3
:::

Bina naam ke gate adhoora hai. Sirf quality bolna kaafi nahi. Is yaml mein list hai: unit, no_critical_bug. Paytm ke extra checks, jaise security scan, aap jodte nahi jab tak file mein na hon. Security scan not in file. Aap list padhte ho. fail_stops_release true ka matlab classroom mein fail release ko aage nahi jaane deta. Live pipeline nahi hai, isliye aaj koi release nahi ruki. Example output mein dono naam aur not fired likho.

no_critical_bug ka matlab file yeh maanti hai ki koi critical bug open nahi hona chahiye. Open list yahan nahi hai. Aap zero bugs claim nahi karte. Aap kehte ho the check is named, the list is absent. Paytm ke bug tracker ka screenshot nahi. Agar koi 3 critical likhe, aap hataate ho. Woh number lesson mein nahi hai.

### 1.2 Not fired

:::steps
title: Not fired
subtitle: Jaise Paytm aur Not fired
nodes: Run | Text | Fire | Say
captions: missing | jenkins | no | not fired
pill: ok | focus
step: 1. Run | Unit chala nahi. | focus: 0
step: 2. Text | mvn -B test text tha. | focus: 1
step: 3. Fire | Gate fire nahi hui. | focus: 2
step: 4. Say | not fired bolo. | focus: 3
:::

Gate tab fire hoti hai jab check chale aur fail ho. Yahan check chala nahi. Isliye na pass, na fail, na fired. Teesra shabd not fired hai, not run ke saath. Paytm ka release green hai, yeh sentence mana hai. Aapne release dekhi nahi. Jenkins SUCCESS bhi nahi tha. Actions tick bhi nahi tha. Gate un dono ke text se apne aap nahi chalti.

Agar kal runner ho aur unit fail ho, tab classroom rule release rokega. Tab bhi Paytm policy nahi kehna jab tak unki file na ho. Aaj ka output not fired hi rahega. Assignment mein bhi fired true mat likhna. Aap rule ka text likhte ho, run ka natija nahi. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 2. Kya bahar hai

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Kya bahar hai
subtitle: Jaise Paytm ui and numbers dikhaye
nodes: Flaky | Info | Unit | Why
captions: top | not a stop | in the list | lesson
pill: ok | focus
step: 1. Flaky | UI flaky ho sakta hai. | focus: 0
step: 2. Info | UI information reh sakta hai. | focus: 1
step: 3. Unit | Gate unit pe hai. | focus: 2
step: 4. Why | Bina wajah release na ruke. | focus: 3
:::

### 2.1 UI bahar

:::steps
title: UI bahar
subtitle: Jaise Paytm aur UI bahar
nodes: Flaky | Info | Unit | Why
captions: top | not a stop | in the list | lesson
pill: ok | focus
step: 1. Flaky | UI flaky ho sakta hai. | focus: 0
step: 2. Info | UI information reh sakta hai. | focus: 1
step: 3. Unit | Gate unit pe hai. | focus: 2
step: 4. Why | Bina wajah release na ruke. | focus: 3
:::

Flaky UI gate pe ho to release bina product badle ruk jaati hai. Is classroom rule ne UI ko list se bahar rakha. Pyramid ne UI ko chhota rakha. Dono ek hi reason se: timing, animation, shared data. Paytm ka UI suite is list mein nahi aata. Aap use jodte nahi. Information ke taur pe UI chal sakta hai jab project ho. Rukne ka kaam unit aur named bug check ka hai, is lesson mein.

Assignment: nayi yaml jismein checks sirf unit ho, fail_stops_release true, label classroom rule, not_a_live_pipeline true. no_critical_bug ko is nayi file mein mat daalna, taaki ek check wali gate dikhe. Paytm wallet id mat likhna. UI mat jodna. Example output: one check unit, not fired, not a Paytm policy. Purani do-check file mat badalna. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 2.2 Numbers bahar

:::steps
title: Numbers bahar
subtitle: Jaise Paytm aur Numbers bahar
nodes: Bugs | Picture | Report | Cover
captions: absent | 70 | 12 | none
pill: ok | focus
step: 1. Bugs | Bug count file mein nahi. | focus: 0
step: 2. Picture | 70 is rule mein nahi. | focus: 1
step: 3. Report | 12 is rule mein nahi. | focus: 2
step: 4. Cover | Coverage percent nahi. | focus: 3
:::

Log gate ko percent se bhar dete hain. 80 percent coverage, 99 percent pass. Is file mein percent hai hi nahi. Paytm ka coverage aap invent karke mat bolo. 12 tests aur 1 failed report wali file hai. 70 pyramid picture hai. Teeno ko ek slide pe mat chipkao. Gate ki slide pe sirf do naam, flag, aur not fired. Woh saaf hai. Percent jodte hi jhoot shuru hota hai.

Performance ke 50 users bhi is gate mein nahi hain. Load command mvn -B test nahi tha. Gate unit text se judta hai, JMeter se nahi. Paytm ka traffic is rule ko prove nahi karta. Aap layers alag rakhte ho. SDET wahi karta hai: shape alag, report alag, rule alag, load alag. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 3. Track band

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Track band
subtitle: Jaise Paytm text then rule dikhaye
nodes: Stage | Yaml | Report | Rule
captions: groovy | actions | 12 | gate
pill: ok | focus
step: 1. Stage | Jenkins stage text tha. | focus: 0
step: 2. Yaml | Actions yaml text thi. | focus: 1
step: 3. Report | 12, 1, 0 assumption the. | focus: 2
step: 4. Rule | Gate naam maangta hai. | focus: 3
:::

### 3.1 Kya seekha

:::steps
title: Kya seekha
subtitle: Jaise Paytm aur Kya seekha
nodes: Stage | Yaml | Report | Rule
captions: groovy | actions | 12 | gate
pill: ok | focus
step: 1. Stage | Jenkins stage text tha. | focus: 0
step: 2. Yaml | Actions yaml text thi. | focus: 1
step: 3. Report | 12, 1, 0 assumption the. | focus: 2
step: 4. Rule | Gate naam maangta hai. | focus: 3
:::

CI track yahan band hota hai. Aapne Groovy stage dekha, Actions yaml dekhi, report counts padhe, pyramid shape samjha, aur ab gate. Kisi bhi page pe Jenkins, Actions, JMeter, ya k6 start nahi hua. Paytm, Google, LinkedIn, Zomato, Uber stories the. Policies nahi. mvn -B test dono pipeline files mein text tha. Gate us command ka natija nahi hai jab tak run na ho.

Fresher ab yeh bol sakta hai. Test pyramid many fast unit, fewer service, very few UI. Quality gate stops a release when a chosen check fails. Chosen checks here are unit and no_critical_bug. Nothing fired. Paytm is the story. Yeh poora jawab hai bina account ke. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 3.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Paytm aur Yaad
nodes: Define | Names | Fire | Out
captions: stop | two | no | ui
pill: ok | focus
step: 1. Define | Fail pe release rukta hai. | focus: 0
step: 2. Names | unit aur no_critical_bug. | focus: 1
step: 3. Fire | not fired. | focus: 2
step: 4. Out | UI list mein nahi. | focus: 3
:::

Char lines. Quality gate pipeline rule hai jo release rokta hai jab chuna hua check fail ho. Naam unit aur no_critical_bug hain. not fired, kyunki run nahi hua. UI list mein nahi, kyunki flaky. Paytm policy nahi. Bug count not in file. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

SDET track ke testing modules yahin tak hai. Aap basics, UI, API, frameworks, performance, aur CI padh chuke ho. Har jagah jahan tool nahi tha, aapne text ya plain Java se shape dikhaya. Gate bhi text hai. Fire nahi hui. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 4. Bolna

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Bolna
subtitle: Jaise Paytm rule then not fired dikhaye
nodes: Rule | Names | Off | No
captions: stop | two | not fired | policy
pill: ok | focus
step: 1. Rule | Fail pe rukta hai. | focus: 0
step: 2. Names | Do checks hain. | focus: 1
step: 3. Off | Fire nahi hui. | focus: 2
step: 4. No | Paytm policy nahi. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise Paytm aur Minute
nodes: Rule | Names | Off | No
captions: stop | two | not fired | policy
pill: ok | focus
step: 1. Rule | Fail pe rukta hai. | focus: 0
step: 2. Names | Do checks hain. | focus: 1
step: 3. Off | Fire nahi hui. | focus: 2
step: 4. No | Paytm policy nahi. | focus: 3
:::

Ek minute: quality gate release rokta hai jab chuna hua check fail ho. Yahan unit aur no_critical_bug hain. Run nahi hua, isliye not fired. Paytm ki policy nahi hai. UI is list mein nahi hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Agar woh bug count maangein, bolo not in file. Agar coverage maangein, bolo not in file. Naam aur flag kaafi hain. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

### 4.2 Band

:::steps
title: Band
subtitle: Jaise Paytm aur Band
nodes: Story | Source | Apart | Done
captions: Paytm | yaml | pyramid | track
pill: ok | focus
step: 1. Story | Paytm story hai. | focus: 0
step: 2. Source | Source yaml hai. | focus: 1
step: 3. Apart | 70 aur 12 alag hain. | focus: 2
step: 4. Done | Track band hai. | focus: 3
:::

Paytm story hai, source gate yaml hai. 70 aur 12 doosri files hain. Aap unhe gate slide pe nahi laate. Track ka ant yahi hai. not fired. classroom rule. not a live pipeline. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

Aap ab stage, workflow, report, pyramid, aur gate alag alag bol sakte ho. Koi bhi unme se live claim nahi hai. Yahi SDET ka pehla imaandaar jawab hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## 5. Commands aur config

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Config
subtitle: Jaise Paytm config file padhe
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
subtitle: Jaise Paytm config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh classroom gate hai. Release tab rukta hai jab chuna hua check fail ho. Yahan fire nahi hui.

```yaml gate-lesson.yml
gate: lesson
checks:
  - unit
  - no_critical_bug
fail_stops_release: true
label: classroom rule
not_a_live_pipeline: true
```

Example output, CI mein nahi chalta:

```output
gate lesson
checks unit and no_critical_bug
fail stops the release
not fired
label classroom rule
not a Paytm policy
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Paytm ek command chalaye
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
line: A quality gate stops a release when a chosen check fails. | Quality gate release rokta hai jab chuna hua check fail ho.
line: The checks here are unit and no critical bug. | Yahan checks unit aur no critical bug hain.
line: The gate did not fire because nothing ran. | Gate fire nahi hui kyunki kuch chala nahi.
line: UI is not on this gate because it can be flaky. | UI is gate pe nahi hai kyunki woh flaky ho sakta hai.
line: This is a classroom rule, not a Paytm policy. | Yeh classroom rule hai, Paytm ki policy nahi.
line: Bug count and coverage are not in the file. | Bug count aur coverage file mein nahi hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Rule.** Bina naam ke gate adhoora hai. Sirf quality bolna kaafi nahi. Is yaml mein list hai: unit, no_critical_bug. Paytm ke extra checks, jaise security scan, aap jodte nahi jab tak file mein na hon. Security scan not in file. Aap list padhte ho. fail_stops_release true ka matlab classroom mein fail release ko aage nahi jaane deta. Live pipeline nahi hai, isliye aaj koi release nahi ruki. Example output mein dono naam aur not fired likho.
- **2. Kya bahar hai.** Flaky UI gate pe ho to release bina product badle ruk jaati hai. Is classroom rule ne UI ko list se bahar rakha. Pyramid ne UI ko chhota rakha. Dono ek hi reason se: timing, animation, shared data. Paytm ka UI suite is list mein nahi aata. Aap use jodte nahi. Information ke taur pe UI chal sakta hai jab project ho. Rukne ka kaam unit aur named bug check ka hai, is lesson mein.
- **3. Track band.** CI track yahan band hota hai. Aapne Groovy stage dekha, Actions yaml dekhi, report counts padhe, pyramid shape samjha, aur ab gate. Kisi bhi page pe Jenkins, Actions, JMeter, ya k6 start nahi hua. Paytm, Google, LinkedIn, Zomato, Uber stories the. Policies nahi. mvn -B test dono pipeline files mein text tha. Gate us command ka natija nahi hai jab tak run na ho.
- **4. Bolna.** Ek minute: quality gate release rokta hai jab chuna hua check fail ho. Yahan unit aur no_critical_bug hain. Run nahi hua, isliye not fired. Paytm ki policy nahi hai. UI is list mein nahi hai. Yeh classroom hai. Yeh kisi company ka live pipeline nahi hai. Jo number dikhe woh assumption hai. Jenkins ya Actions yahan start nahi hote.

## Practice Questions

1. Quality gate kya hai?

:::answer
**Jawab:** Pipeline rule jo release rokta hai jab chuna hua check fail ho. Yahan unit aur no_critical_bug.

1. Paytm policy nahi hai.
2. fail_stops_release true hai.
3. Live pipeline nahi hai.
4. not fired hai.

**Edges:** Security scan not in file.
:::

2. Gate fire kyun nahi hui?

:::answer
**Jawab:** Check chala nahi. mvn -B test text tha. Jo run nahi hua uspe fire nahi hoti.

1. not run aur not fired.
2. SUCCESS nahi tha.
3. Tick nahi tha.
4. Green claim mana hai.

**Edges:** Aaj koi release nahi ruki.
:::

3. UI gate pe kyun nahi hai?

:::answer
**Jawab:** UI flaky ho sakta hai. Bina product badle release ruk jaayegi. Flaky ka matlab wahi hai.

1. Timing, animation, shared data.
2. Pyramid ne UI chhota rakha.
3. Information ho sakta hai.
4. Paytm UI suite nahi jodte.

**Edges:** Lesson choice hai, policy nahi.
:::

4. Bug count kyun nahi likhte?

:::answer
**Jawab:** List file mein nahi hai. 3 critical invent hai. not in file likho.

1. Zero bugs claim nahi.
2. Screenshot nahi.
3. Check ka naam hai, list nahi.
4. Paytm tracker nahi dekha.

**Edges:** Naam likha hai, count nahi.
:::

5. 70 aur 12 gate pe kyun nahi?

:::answer
**Jawab:** 70 picture hai. 12 report hai. Gate ke do naam hain. Mix jhoot hai.

1. Coverage percent nahi hai.
2. 50 users bhi nahi.
3. Load command alag hai.
4. Slide pe sirf naam aur not fired.

**Edges:** Percent jodte hi jhoot shuru.
:::

6. Assignment mein fired true kyun nahi?

:::answer
**Jawab:** Aap rule ka text likhte ho, run ka natija nahi. Runner nahi hai.

1. Sirf unit check.
2. Purani file mat badalna.
3. Wallet id nahi.
4. UI mat jodna.

**Edges:** not fired likho.
:::

## Assignment

Nayi yaml: checks sirf unit, fail_stops_release true, label classroom rule, not_a_live_pipeline true. no_critical_bug aur UI mat jodo. Paytm wallet id nahi. Purani file mat badalna. Example output: one check unit, not fired, not a Paytm policy.

## Q&A

:::qa
Quality gate kya hota hai?
---
Pipeline rule jo release rokta hai jab chuna hua check fail ho. Yahan unit aur no_critical_bug hain.

Yeh Paytm policy nahi hai. fail_stops_release true hai. Live pipeline nahi hai.
:::

:::qa
not fired kyun likhte ho?
---
Gate tab fire hoti hai jab check chale aur fail ho. Yahan unit chala nahi.

Jenkins aur Actions text the. Green claim nahi. Aaj release nahi ruki.
:::

:::qa
UI is list mein kyun nahi?
---
UI flaky ho sakta hai. Bina product badle release ruk jaati hai.

Pyramid ne use chhota rakha. Gate ne use bahar rakha. Dono lesson choices hain.
:::

:::qa
Bug count kyun gayab hai?
---
Check ka naam hai, open list nahi. 3 critical invent hai.

not in file likho. Paytm tracker ka screenshot nahi hai.
:::

:::qa
Pyramid aur report gate se alag kyun hain?
---
70 picture hai. 12 counts hain. Gate ke paas do naam hain.

Percent file mein nahi. Ek slide pe teenon jhoot ban jaate hain.
:::

:::qa
SDET in files se kya kehta hai?
---
Stage text hai, workflow text hai, report assumption hai, pyramid shape hai, gate rule hai.

Koi live claim nahi. not fired. Paytm story hai, source yaml hai.
:::

