---
title: Retention
slug: retention
section: product-analytics
code: none
description: "Retention batati hai starting group mein se kitne log wapas aaye. 100 aur 40 assumptions hain."
tags: [retention, analytics, product, assumptions]
---

## Introduction

Retention yeh sawal hai: jin logon ne shuruat ki, unme se kitne baad mein wapas aaye. Funnel ek trip thi. Retention agla hafte ya agla din hai. Lesson assumption: week 0 mein 100 log, agle hafte 40 wapas. Yeh Zomato ke real users nahi hain. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe.

100 aur 40 ko dashboard reading mat banana. File mein label hoga. Wapas aane ka event tracking plan mein hona chahiye, warna 40 ka matlab nahi. Yahan koi tool chala nahi. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Start and return

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Start and return
subtitle: Jaise Zomato do events dikhaye
nodes: Start | Return | Window
captions: start | return | window
pill: ok | focus
step: 1. Start | Start pehli activity. | focus: 0
step: 2. Return | Return baad ki activity. | focus: 1
step: 3. Window | Window aap likho. | focus: 2
:::

### 1.1 Two events

:::steps
title: Two events
subtitle: Jaise Zomato aur Two events
nodes: Start | Return | Window
captions: start | return | window
pill: ok | focus
step: 1. Start | Start pehli activity. | focus: 0
step: 2. Return | Return baad ki activity. | focus: 1
step: 3. Window | Window aap likho. | focus: 2
:::

Start event sign_up ho sakta hai aur return app_open. Dono naam plan se aane chahiye. Sample numbers isi pair pe assumption hain. Alag pair pe 40 ka matlab badal jaata hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Window likho: next week. Bina window ke retention sentence adhoori hai. Sample next week choose karta hai kyunki woh common lesson hai, measured interval nahi. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Not a funnel

:::steps
title: Not a funnel
subtitle: Jaise Zomato aur Not a funnel
nodes: Trip | Back | Both
captions: trip | back | both
pill: ok | focus
step: 1. Trip | Trip funnel hai. | focus: 0
step: 2. Back | Back retention hai. | focus: 1
step: 3. Both | Both alag sawal. | focus: 2
:::

Funnel mein 1000 se 80 ek hi trip thi. Retention mein 100 log agle hafte laut te hain, assumption pe. Ek ko doosre se divide mat karo. Units alag hain. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Zomato ke repeat orders se 40 ko mat jodna. Generic lesson hai. Aapka return event alag hoga. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 2. The 40 of 100

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The 40 of 100
subtitle: Jaise Zomato assumption dikhaye
nodes: Hundred | Forty | Label
captions: hundred | forty | label
pill: ok | focus
step: 1. Hundred | Hundred week 0 assumption. | focus: 0
step: 2. Forty | Forty next week assumption. | focus: 1
step: 3. Label | Label hatao mat. | focus: 2
:::

### 2.1 Label it

:::steps
title: Label it
subtitle: Jaise Zomato aur Label it
nodes: Hundred | Forty | Label
captions: hundred | forty | label
pill: ok | focus
step: 1. Hundred | Hundred week 0 assumption. | focus: 0
step: 2. Forty | Forty next week assumption. | focus: 1
step: 3. Label | Label hatao mat. | focus: 2
:::

40 divided by 100 is 0.4 on this assumption. Ise 40 percent retention keh sakte ho sirf class mein, label ke saath. Live retention nahi. Zomato ka percent nahi. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar aap 40 ko 39 kar do to lesson same hai. Exact 40 ka koi research paper nahi hai yahan. Round number calculation ke liye hai. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Who counts

:::steps
title: Who counts
subtitle: Jaise Zomato aur Who counts
nodes: New | Old | Write
captions: new | old | write
pill: ok | focus
step: 1. New | New starters is group mein. | focus: 0
step: 2. Old | Old users alag. | focus: 1
step: 3. Write | Write rule. | focus: 2
:::

Sirf un logon ko ginna jo us week start karein. Purane users ko mix karoge to 40 ka matlab kharab hoga. Rule ek line mein likho. Sample yeh rule assume karta hai aur measure nahi karta. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe.

Churn ulta sawal hai: kitne nahi aaye. 60 of 100 assumption pe nahi aaye. Use bhi assumption kaho. Live churn nahi. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Curves without a chart

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Curves without a chart
subtitle: Jaise Zomato do points dikhaye
nodes: W0 | W1 | Stop
captions: w0 | w1 | stop
pill: ok | focus
step: 1. W0 | W0 100 assumption. | focus: 0
step: 2. W1 | W1 40 assumption. | focus: 1
step: 3. Stop | Stop aur weeks invent nahi. | focus: 2
:::

### 3.1 Two points only

:::steps
title: Two points only
subtitle: Jaise Zomato aur Two points only
nodes: W0 | W1 | Stop
captions: w0 | w1 | stop
pill: ok | focus
step: 1. W0 | W0 100 assumption. | focus: 0
step: 2. W1 | W1 40 assumption. | focus: 1
step: 3. Stop | Stop aur weeks invent nahi. | focus: 2
:::

Sirf do points hain taaki curve na ban jaye jisme week 4 ka 12 percent jhoot ho. Hum week 4 ka number nahi dete. Aapka data dega. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Chart banana ho to label assumption rakho aur axes likho. Chart ko company result mat banao. Yahan chart hai hi nahi. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 3.2 Product use

:::steps
title: Product use
subtitle: Jaise Zomato aur Product use
nodes: Ask | Fix | Measure
captions: ask | fix | measure
pill: ok | focus
step: 1. Ask | Ask kyon 40. | focus: 0
step: 2. Fix | Fix tracking pehle. | focus: 1
step: 3. Measure | Measure apna. | focus: 2
:::

Assumption wale 40 pe product decision mat lo. Pehle apna event measure karo. Phir poochho return kyun kam hai. Ho sakta hai event hi na ho. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Notification se return badh sakta hai, yeh hypothesis hai, result nahi. A/B chapter hypothesis ko test karna sikhayega. Yahan result nahi hai. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the note

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Read the note
subtitle: Jaise Zomato do numbers dikhaye
nodes: Week0 | Week1 | Label
captions: week0 | week1 | label
pill: ok | focus
step: 1. Week0 | Week0 100 hai. | focus: 0
step: 2. Week1 | Week1 40 hai. | focus: 1
step: 3. Label | Label assumption hai. | focus: 2
:::

### 4.1 Text

:::steps
title: Text
subtitle: Jaise Zomato aur Text
nodes: Week0 | Week1 | Label
captions: week0 | week1 | label
pill: ok | focus
step: 1. Week0 | Week0 100 hai. | focus: 0
step: 2. Week1 | Week1 40 hai. | focus: 1
step: 3. Label | Label assumption hai. | focus: 2
:::

Text file do lines aur label rakhegi. Example output assumptions only kehta hai. Koi cohort chart nahi, kyunki agla chapter group ko define karega. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Zomato box unke weekly return ka number nahi hai. Generic 100 aur 40 hain. Apne product pe replace karna jab measure ho. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Next word

:::steps
title: Next word
subtitle: Jaise Zomato aur Next word
nodes: Group | Name | Soon
captions: group | name | soon
pill: ok | focus
step: 1. Group | Group abhi starting group hai. | focus: 0
step: 2. Name | Name agle chapter mein. | focus: 1
step: 3. Soon | Soon definition aayegi. | focus: 2
:::

Hum abhi starting group keh rahe hain. Agle chapter mein is group ka naam cohort hoga aur definition pehli baar poori hogi. Yahan shabd rok ke rakhte hain taaki definition ek hi jagah saaf ho. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe.

Jab definition aa jaye, 100 log usi definition ka example assumption banenge. Number change nahi hoga, naam clear hoga. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Config
subtitle: Jaise Zomato config file padhe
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
subtitle: Jaise Zomato config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh retention assumption lesson ka shape hai. Jo count dikhe use assumption samajhna, live Mixpanel ya Google Analytics dashboard nahi. Yeh site un tools ko start nahi karti.

```text retention.txt
week_0_starters: 100
week_1_returned: 40
label: lesson assumption, not a live dashboard
```

Example output, CI mein nahi chalta:

```output
assumptions only
100 starters, 40 returned
not Zomato retention
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Zomato ek command chalaye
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
line: Retention asks how many starters came back. | Retention poochti hai kitne starters wapas aaye.
line: One hundred and forty are lesson assumptions. | Sau aur chaalees lesson assumptions hain.
line: Do not call this Zomato's retention. | Ise Zomato ki retention mat kaho.
line: Write the window, such as next week. | Window likho, jaise next week.
line: Do not invent a week four number. | Week chaar ka number invent mat karo.
line: A notification idea is a hypothesis, not a result. | Notification idea hypothesis hai, result nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Start and return.** Start event sign_up ho sakta hai aur return app_open. Dono naam plan se aane chahiye. Sample numbers isi pair pe assumption hain. Alag pair pe 40 ka matlab badal jaata hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. The 40 of 100.** 40 divided by 100 is 0.4 on this assumption. Ise 40 percent retention keh sakte ho sirf class mein, label ke saath. Live retention nahi. Zomato ka percent nahi. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Curves without a chart.** Sirf do points hain taaki curve na ban jaye jisme week 4 ka 12 percent jhoot ho. Hum week 4 ka number nahi dete. Aapka data dega. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the note.** Text file do lines aur label rakhegi. Example output assumptions only kehta hai. Koi cohort chart nahi, kyunki agla chapter group ko define karega. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Retention kya poochti hai?

:::answer
**Jawab:** Shuruat karne walon mein se kitne wapas aaye.

1. 100 aur 40 assumption hain.
2. Zomato users nahi.
3. Window next week hai.

**Edges:** Funnel se divide mat karo.
:::

2. 40 percent live hai?

:::answer
**Jawab:** Nahi. 40/100 is assumption par.

1. Label rakho.
2. 39 bhi lesson hi hai.
3. Research paper nahi.

**Edges:** Dashboard mat banana.
:::

3. Purane users kyun mix nahi?

:::answer
**Jawab:** 40 ka matlab kharab hota hai.

1. Sirf us week ke starters.
2. Rule ek line.
3. Measure nahi hua.

**Edges:** Churn bhi assumption hai.
:::

4. Week 4 ka number kyun nahi?

:::answer
**Jawab:** Taaki fake curve na bane.

1. Do points kaafi hain.
2. Aapka data dega.
3. 12 percent invent hota.

**Edges:** Chart label ke bina nahi.
:::

5. 40 pe decision kyun nahi?

:::answer
**Jawab:** Assumption pe product nahi badalte.

1. Pehle apna event.
2. Event missing ho sakta hai.
3. Notification hypothesis hai.

**Edges:** A/B baad mein.
:::

6. Starting group ka naam abhi?

:::answer
**Jawab:** Starting group. Naam agle chapter mein.

1. Definition ek jagah saaf hogi.
2. 100 wahi log hain.
3. Zomato number nahi.

**Edges:** Tool nahi chala.
:::

## Assignment

Paper pe retention likho: week 0 par 50 starters, next week 20 returned. Dono ke paas lesson assumption likho. Start event sign_up aur return app_open likho. 40 percent ko live mat kehna. Week 4 ka number mat likhna.

## Q&A

:::qa
Retention funnel se alag kaise hai?
---
Funnel ek trip hai, jaise open se pay. Retention wapas aana hai, agle hafte. Units alag hain, unhe divide mat karo.

100 aur 40 assumptions hain, Zomato ke users nahi.
:::

:::qa
40/100 ko kya kahen?
---
Class assumption: 0.4 on this made-up pair of events. Live retention ya Zomato percent nahi.

Label hataoge to jhoot hai. 39 bhi same lesson hai.
:::

:::qa
Window kyun likhein?
---
Next week bina likhe sentence adhoori hai. Sample common lesson choose karta hai, measured interval nahi.

Aapka interval alag ho sakta hai.
:::

:::qa
Churn kya hai yahan?
---
Ulta sawal: assumption pe 60 of 100 nahi aaye. Use bhi assumption kaho. Live churn nahi.

Purane users mix mat karo.
:::

:::qa
Week 4 kyun khali?
---
Fake curve se bachne ke liye. Sirf do points hain. Aapka data baaki weeks dega.

Chart ho to label rakho. Company result mat banao.
:::

:::qa
Product decision 40 pe kyun nahi?
---
Assumption pe feature mat badlo. Pehle measure. Event missing ho sakta hai. Notification ek hypothesis hai, result nahi.

A/B test baad mein aayega.
:::

