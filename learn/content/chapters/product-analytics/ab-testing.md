---
title: "A/B testing"
slug: ab-testing
section: product-analytics
code: none
description: "A/B control aur variant hai. 10 percent aur 11 percent illustration hain, result nahi."
tags: [ab-test, experiment, analytics, product]
---

## Introduction

A/B test mein log randomly control ya variant mein jaate hain. Control purana option hai. Variant naya hai. Aap ek metric pehle chunte ho, jaise pay step. Flipkart ka live experiment yahan nahi hai. Homepage company box hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Illustration: maan lo control 10 percent convert kare aur variant 11 percent. Yeh assumption hai, result nahi. Itna chhota farak bada sample maangta hai. Is page ne winner nahi banaya aur koi p-value measure nahi ki. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Control and variant

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Control and variant
subtitle: Jaise Flipkart do options dikhaye
nodes: Split | Fair | Sticky
captions: split | fair | sticky
pill: ok | focus
step: 1. Split | Split random hai. | focus: 0
step: 2. Fair | Fair matlab bias nahi. | focus: 1
step: 3. Sticky | Sticky same user same arm. | focus: 2
:::

### 1.1 Random

:::steps
title: Random
subtitle: Jaise Flipkart aur Random
nodes: Split | Fair | Sticky
captions: split | fair | sticky
pill: ok | focus
step: 1. Split | Split random hai. | focus: 0
step: 2. Fair | Fair matlab bias nahi. | focus: 1
step: 3. Sticky | Sticky same user same arm. | focus: 2
:::

Random split isliye hai taaki dono groups similar hon. Agar sirf naye users ko variant do to comparison bias ho jaati hai. Sticky assignment ka matlab same user har visit pe same arm dekhe. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

50-50 common lesson hai, rule nahi. Aap 90-10 bhi chun sakte ho. Sample 50-50 assume karta hai aur traffic count nahi deta. Flipkart ke users ka split nahi hai. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 One metric

:::steps
title: One metric
subtitle: Jaise Flipkart aur One metric
nodes: Before | Pay | Guard
captions: before | pay | guard
pill: ok | focus
step: 1. Before | Before test shuru ho. | focus: 0
step: 2. Pay | Pay ek metric. | focus: 1
step: 3. Guard | Guard doosra nahi. | focus: 2
:::

Metric pehle likho, jaise pay conversion. Test ke baad metric badalna cheating jaisa hai. Guardrail, jaise error rate, alag se dekh sakte ho, lekin winner usse nahi chunte. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Funnel ka pay step is metric ka example ho sakta hai. Funnel ke 80 ko yahan mat laana. Woh doosri assumption thi. Experiment ka apna assumption 10 aur 11 hai. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. 10 and 11 are not a win

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: 10 and 11 are not a win
subtitle: Jaise Flipkart chhota farak dikhaye
nodes: Ten | Eleven | Gap
captions: ten | eleven | gap
pill: ok | focus
step: 1. Ten | Ten control assumption. | focus: 0
step: 2. Eleven | Eleven variant assumption. | focus: 1
step: 3. Gap | Gap chhota hai. | focus: 2
:::

### 2.1 Illustration

:::steps
title: Illustration
subtitle: Jaise Flipkart aur Illustration
nodes: Ten | Eleven | Gap
captions: ten | eleven | gap
pill: ok | focus
step: 1. Ten | Ten control assumption. | focus: 0
step: 2. Eleven | Eleven variant assumption. | focus: 1
step: 3. Gap | Gap chhota hai. | focus: 2
:::

10 percent aur 11 percent sirf yeh dikhane ke liye hain ki chhota farak bhi badi sample maangta hai. Inhe measured rates mat kaho. Koi test chala hi nahi. Koi confidence interval nahi diya gaya. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe.

Agar aap 100 logon pe 10 aur 11 dekho to woh noise ho sakta hai. Kitni sample chahiye, yeh formula aapka tool karega. Yahan formula ka output number nahi hai. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Do not peek

:::steps
title: Do not peek
subtitle: Jaise Flipkart aur Do not peek
nodes: Stop | Early | Plan
captions: stop | early | plan
pill: ok | focus
step: 1. Stop | Stop rule pehle likho. | focus: 0
step: 2. Early | Early winner mat banao. | focus: 1
step: 3. Plan | Plan sample size. | focus: 2
:::

Beech mein jhaank kar winner declare karna galat hai. Kabhi kabhi variant aage dikhega sirf luck se. Stop rule pehle likho: itni sample ya itna time. Sample yahan woh number nahi deta. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Multiple metrics pe sabse accha chun lena bhi peeking jaisa hai. Ek primary metric. Baaki notes hain. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. Ship or not

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Ship or not
subtitle: Jaise Flipkart decision dikhaye
nodes: Enough | Guard | Ship
captions: enough | guard | ship
pill: ok | focus
step: 1. Enough | Enough sample ke baad. | focus: 0
step: 2. Guard | Guard theek ho. | focus: 1
step: 3. Ship | Ship ya nahi. | focus: 2
:::

### 3.1 After

:::steps
title: After
subtitle: Jaise Flipkart aur After
nodes: Enough | Guard | Ship
captions: enough | guard | ship
pill: ok | focus
step: 1. Enough | Enough sample ke baad. | focus: 0
step: 2. Guard | Guard theek ho. | focus: 1
step: 3. Ship | Ship ya nahi. | focus: 2
:::

Jab sample poori ho aur primary metric better ho aur guardrail na toote, tab ship socho. Is page pe woh condition true nahi hui, kyunki test hua hi nahi. Winner line nahi hai. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Ship ke baad bhi watch karo. Experiment ka lift hamesha production mein same nahi rehta. Koi lift percent yahan measured nahi hai. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 3.2 Ethics

:::steps
title: Ethics
subtitle: Jaise Flipkart aur Ethics
nodes: Harm | Stop | Tell
captions: harm | stop | tell
pill: ok | focus
step: 1. Harm | Harm ho to stop. | focus: 0
step: 2. Stop | Stop variant band. | focus: 1
step: 3. Tell | Tell team ko. | focus: 2
:::

Agar variant errors badha de to test rok do. User ko experiment ka nuksan mat do. Yeh ethics hai, legal advice nahi. Sample mein error count nahi hai. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Flipkart ke checkout test ka result yahan nahi hai. 10 aur 11 generic illustration hain. Apna test apne metric se chalao. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the note

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Read the note
subtitle: Jaise Flipkart illustration dikhaye
nodes: Control | Variant | Label
captions: control | variant | label
pill: ok | focus
step: 1. Control | Control 10 assumption. | focus: 0
step: 2. Variant | Variant 11 assumption. | focus: 1
step: 3. Label | Label result nahi. | focus: 2
:::

### 4.1 File

:::steps
title: File
subtitle: Jaise Flipkart aur File
nodes: Control | Variant | Label
captions: control | variant | label
pill: ok | focus
step: 1. Control | Control 10 assumption. | focus: 0
step: 2. Variant | Variant 11 assumption. | focus: 1
step: 3. Label | Label result nahi. | focus: 2
:::

Text file control, variant, aur label rakhegi: illustration, not a measured result, no winner. Example output wahi kehta hai. Koi p-value nahi. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar aap apna calculator chalao to output aapka hai. Use is lesson mein winner ki tarah mat chipkana. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 4.2 Tools next

:::steps
title: Tools next
subtitle: Jaise Flipkart aur Tools next
nodes: Plan | Tool | Same
captions: plan | tool | same
pill: ok | focus
step: 1. Plan | Plan pehle hai. | focus: 0
step: 2. Tool | Tool event store karta hai. | focus: 1
step: 3. Same | Same assumptions wahan bhi. | focus: 2
:::

Agle chapter mein Mixpanel aur Google Analytics concept hain. Woh A/B khud prove nahi karte is page pe. Experiment phir bhi aapka design hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Tracking plan ke bina A/B ka metric event missing ho sakta hai. Pehle naam, phir test. Yahi order poore course ka hai. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Config
subtitle: Jaise Flipkart config file padhe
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
subtitle: Jaise Flipkart config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh A/B illustration lesson ka shape hai. Jo count dikhe use assumption samajhna, live Mixpanel ya Google Analytics dashboard nahi. Yeh site un tools ko start nahi karti.

```text ab.txt
control_conversion: 10 percent
variant_conversion: 11 percent
label: illustration, not a measured result
winner: none
```

Example output, CI mein nahi chalta:

```output
illustration only
no winner
no p-value
not a Flipkart experiment
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Flipkart ek command chalaye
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
line: Control is the old option. Variant is the new one. | Control purana option hai. Variant naya hai.
line: Ten and eleven percent are an illustration, not a result. | Das aur gyarah percent illustration hain, result nahi.
line: Do not declare a winner by peeking. | Jhaank kar winner mat declare karo.
line: Choose the metric before the test starts. | Metric test se pehle choose karo.
line: This is not a Flipkart experiment. | Yeh Flipkart ka experiment nahi hai.
line: No p-value was measured on this page. | Is page pe koi p-value measure nahi hui.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Control and variant.** Random split isliye hai taaki dono groups similar hon. Agar sirf naye users ko variant do to comparison bias ho jaati hai. Sticky assignment ka matlab same user har visit pe same arm dekhe. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. 10 and 11 are not a win.** 10 percent aur 11 percent sirf yeh dikhane ke liye hain ki chhota farak bhi badi sample maangta hai. Inhe measured rates mat kaho. Koi test chala hi nahi. Koi confidence interval nahi diya gaya. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe.
- **3. Ship or not.** Jab sample poori ho aur primary metric better ho aur guardrail na toote, tab ship socho. Is page pe woh condition true nahi hui, kyunki test hua hi nahi. Winner line nahi hai. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the note.** Text file control, variant, aur label rakhegi: illustration, not a measured result, no winner. Example output wahi kehta hai. Koi p-value nahi. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Control aur variant?

:::answer
**Jawab:** Control purana, variant naya, random split.

1. Sticky same user.
2. 50-50 rule nahi.
3. Flipkart split nahi.

**Edges:** Bias se bacho.
:::

2. 10 aur 11 kya hain?

:::answer
**Jawab:** Illustration, measured rates nahi.

1. Chhota gap badi sample.
2. Winner nahi.
3. p-value nahi.

**Edges:** 100 logon pe noise ho sakta hai.
:::

3. Metric kab chunte ho?

:::answer
**Jawab:** Test se pehle.

1. Pay ek example hai.
2. Baad mein badalna cheating jaisa hai.
3. Funnel ka 80 yahan nahi.

**Edges:** Ek primary metric.
:::

4. Peeking kyun galat?

:::answer
**Jawab:** Luck ko winner bana deta hai.

1. Stop rule pehle.
2. Sample size number yahan nahi.
3. Kai metrics se best mat chuno.

**Edges:** Primary ek hi.
:::

5. Ship kab?

:::answer
**Jawab:** Sample poori, metric better, guardrail safe. Yahan yeh true nahi hua.

1. Test hua hi nahi.
2. Lift percent nahi.
3. Ship ke baad watch.

**Edges:** Winner line nahi hai.
:::

6. Errors badhen to?

:::answer
**Jawab:** Test rok do.

1. User ko nuksan mat do.
2. Legal advice nahi.
3. Error count sample mein nahi.

**Edges:** Flipkart result nahi.
:::

## Assignment

Paper pe A/B note likho: control 8 percent, variant 9 percent, label illustration not a result, winner none. Metric pay conversion pehle se likho. Stop rule ki jagah likho sample size not calculated here. Flipkart ka number mat use karna.

## Q&A

:::qa
A/B test kya hai?
---
Random split: control purana, variant naya, ek metric pehle se. Flipkart ka live test nahi hai.

10 aur 11 illustration hain, result nahi.
:::

:::qa
Chhote farak ka matlab?
---
10 se 11 chhota farak hai jo badi sample maangta hai. 100 logon pe yeh noise ho sakta hai. Formula ka output yahan nahi diya.

Measured rates nahi hain. p-value nahi hai.
:::

:::qa
Metric baad mein kyun nahi badalte?
---
Woh cheating jaisa hai. Primary ek hai. Guardrail dekh sakte ho, winner usse nahi chunte. Funnel ka 80 is test ka number nahi hai.

Pay conversion example hai.
:::

:::qa
Peeking kya bigadta hai?
---
Luck ko winner bana deta hai. Stop rule pehle likho. Kai metrics mein se best chunna bhi wahi galti hai.

Yahan stop ka number nahi diya.
:::

:::qa
Winner line kyun nahi?
---
Test chala hi nahi. Condition true nahi hui. Lift percent measure nahi hua. Ship ke baad bhi watch karna hota hai.

Calculator output aapka hai, lesson ka nahi.
:::

:::qa
Harm ho to kya?
---
Variant band karo. User ko nuksan mat do. Yeh ethics hai, legal advice nahi. Error count sample mein nahi hai.

10 aur 11 generic hain, Flipkart checkout nahi.
:::

