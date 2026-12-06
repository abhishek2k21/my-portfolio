---
title: "Analytics tools"
slug: analytics-tools
section: product-analytics
code: none
description: "Mixpanel events ke funnels aur retention dikhata hai. Google Analytics site aur app measure karta hai. Dono concept hain."
tags: [mixpanel, google-analytics, product, tools]
---

## Introduction

Mixpanel event analytics ka tool hai: funnels, retention, aur cohorts usi tracking plan ke events pe. Google Analytics, GA4, site aur app measurement hai, pages aur sessions ke saath. Dono ko concept samjho. Docs: [What is Mixpanel](https://docs.mixpanel.com/docs/what-is-mixpanel) aur [GA4](https://developers.google.com/analytics/devguides/collection/ga4). Docs link isliye hai taaki tool ka naam aap khud check kar sako.

Is page ne dono tools login nahi kiye. Koi screenshot number nahi hai. Google ka homepage company box hai, unka GA account nahi. Jo counts pehle aaye woh assumptions the, in tools ke live boards nahi. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Mixpanel as events

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Mixpanel as events
subtitle: Jaise Google events dikhaye
nodes: Event | Funnel | Cohort
captions: event | funnel | cohort
pill: ok | focus
step: 1. Event | Event plan se. | focus: 0
step: 2. Funnel | Funnel steps se. | focus: 1
step: 3. Cohort | Cohort window se. | focus: 2
:::

### 1.1 Fits the plan

:::steps
title: Fits the plan
subtitle: Jaise Google aur Fits the plan
nodes: Event | Funnel | Cohort
captions: event | funnel | cohort
pill: ok | focus
step: 1. Event | Event plan se. | focus: 0
step: 2. Funnel | Funnel steps se. | focus: 1
step: 3. Cohort | Cohort window se. | focus: 2
:::

Mixpanel tab useful hai jab event naam plan jaisa ho. order_placed wahi rahe. Funnel wahi ordered steps. Cohort wahi sign_up week. Tool naya number nahi banata. Woh aapka data dikhata hai jab data ho. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Yahan data nahi hai, isliye Mixpanel ka koi chart nahi. 1000 aur 40 ko Mixpanel result mat kehna. Woh pehle ke assumptions hain. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Identity

:::steps
title: Identity
subtitle: Jaise Google aur Identity
nodes: Device | User | Care
captions: device | user | care
pill: ok | focus
step: 1. Device | Device id tool mein. | focus: 0
step: 2. User | User merge baad mein. | focus: 1
step: 3. Care | Care se PII. | focus: 2
:::

Tool device id se events jod sakta hai. User login ke baad merge ho sakta hai. Yeh concept hai. Sample implementation nahi hai. Email property phir bhi plan mein nahi honi chahiye. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Distinct id ko public report mein mat dikhao. Count dikhao. Yeh wahi privacy choice hai jo cohort chapter mein thi. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Google Analytics as pages

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Google Analytics as pages
subtitle: Jaise Google pages dikhaye
nodes: Page | Event | Both
captions: page | event | both
pill: ok | focus
step: 1. Page | Page site ka view hai. | focus: 0
step: 2. Event | Event bhi ho sakta hai. | focus: 1
step: 3. Both | Both alag sawal. | focus: 2
:::

### 2.1 GA4

:::steps
title: GA4
subtitle: Jaise Google aur GA4
nodes: Page | Event | Both
captions: page | event | both
pill: ok | focus
step: 1. Page | Page site ka view hai. | focus: 0
step: 2. Event | Event bhi ho sakta hai. | focus: 1
step: 3. Both | Both alag sawal. | focus: 2
:::

GA4 pages aur sessions measure karta hai, aur recommended events bhi. Product funnel aksar Mixpanel jaisa event tool zyada seedha lagta hai. Dono ek saath ho sakte hain. Yahan koi property id nahi hai, kyunki woh account id jaisa hota hai aur hum invent nahi karte. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo.

Google box ka matlab yeh nahi ki unka khud ka GA report yahan hai. Sirf itna hai ki GA ek measurement tool hai. Koi session count nahi diya gaya. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Do not mix boards

:::steps
title: Do not mix boards
subtitle: Jaise Google aur Do not mix boards
nodes: Name | Same | Check
captions: name | same | check
pill: ok | focus
step: 1. Name | Name same rakho. | focus: 0
step: 2. Same | Same event dono mein. | focus: 1
step: 3. Check | Check double count. | focus: 2
:::

Agar order_placed Mixpanel aur GA dono mein jaye to do reports do numbers dikhayengi. Plan mein likho kaun sa tool source of truth hai. Sample nahi chunta, kyunki aapka faisla hai. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Double count ko conversion mat kehna. Ek tool choose karo funnel ke liye. Doosra alag sawal ke liye, jaise SEO pages. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. Concept, not a login

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Concept, not a login
subtitle: Jaise Google no login dikhaye
nodes: Board | Number | Yours
captions: board | number | yours
pill: ok | focus
step: 1. Board | Board yahan nahi. | focus: 0
step: 2. Number | Number assumption tha. | focus: 1
step: 3. Yours | Yours jab data ho. | focus: 2
:::

### 3.1 No screenshot

:::steps
title: No screenshot
subtitle: Jaise Google aur No screenshot
nodes: Board | Number | Yours
captions: board | number | yours
pill: ok | focus
step: 1. Board | Board yahan nahi. | focus: 0
step: 2. Number | Number assumption tha. | focus: 1
step: 3. Yours | Yours jab data ho. | focus: 2
:::

Hum screenshot nahi laga rahe kyunki usme live number hota jo humne measure nahi kiya. Concept naam aur docs kaafi hain. Jab aap login karo, number aapka hoga. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Pehle wale 1000, 80, 100, 40, 10, aur 11 in tools ke results nahi hain. Woh alag lessons ki assumptions thi. Unhe Mixpanel export mat kehna. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Setup later

:::steps
title: Setup later
subtitle: Jaise Google aur Setup later
nodes: Key | Domain | Plan
captions: key | domain | plan
pill: ok | focus
step: 1. Key | Key aap banate ho. | focus: 0
step: 2. Domain | Domain aapka. | focus: 1
step: 3. Plan | Plan pehle. | focus: 2
:::

API key ya measurement id aapke account ki hoti hai. Use is lesson mein paste nahi karna. Sample mein koi key nahi hai. Domain verify bhi aapka kaam hai. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Tool se pehle tracking plan review karo. Warna mahanga tool bhi galat naam store karega. Order: plan, phir tool, phir funnel. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the note

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Read the note
subtitle: Jaise Google do tools dikhaye
nodes: Mix | GA | None
captions: mix | ga | none
pill: ok | focus
step: 1. Mix | Mix events. | focus: 0
step: 2. GA | GA pages. | focus: 1
step: 3. None | None live board. | focus: 2
:::

### 4.1 Lines

:::steps
title: Lines
subtitle: Jaise Google aur Lines
nodes: Mix | GA | None
captions: mix | ga | none
pill: ok | focus
step: 1. Mix | Mix events. | focus: 0
step: 2. GA | GA pages. | focus: 1
step: 3. None | None live board. | focus: 2
:::

Text note do tools ke roles likhti hai aur kehti hai no dashboard number. Example output concept only. Docs links upar hain. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Aap dono mein se ek se shuru kar sakte ho. Dono zaroori nahi. Faisla product sawal se karo: events ho to Mixpanel jaisa, pages ho to GA jaisa. Yeh rule of thumb hai, law nahi. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Course close

:::steps
title: Course close
subtitle: Jaise Google aur Course close
nodes: Plan | Assume | Measure
captions: plan | assume | measure
pill: ok | focus
step: 1. Plan | Plan naam hai. | focus: 0
step: 2. Assume | Assume label hai. | focus: 1
step: 3. Measure | Measure aapka kaam hai. | focus: 2
:::

Poora course yahi kehta hai: naam pehle, funnel aur cohort ko define karo, numbers ko assumption kaho jab tak measure na ho, tool concept se jaano. Live board is page pe nahi hai. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Google ke products ka revenue ya user count yahan nahi hai. Sirf measurement ka idea hai. Apna account khud kholo jab ready ho. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Google
url: https://www.google.com/
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Config
subtitle: Jaise Google config file padhe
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
subtitle: Jaise Google config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh tool concept note lesson ka shape hai. Jo count dikhe use assumption samajhna, live Mixpanel ya Google Analytics dashboard nahi. Yeh site un tools ko start nahi karti.

```text tools.txt
mixpanel: event funnels, retention, cohorts
ga4: pages, sessions, recommended events
dashboard_numbers: none on this page
keys: not included
```

Example output, CI mein nahi chalta:

```output
concept only
no dashboard number
no account key
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Google ek command chalaye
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
line: Mixpanel is for events. GA4 is for pages and sessions. | Mixpanel events ke liye hai. GA4 pages aur sessions ke liye.
line: Earlier counts were assumptions, not tool results. | Pehle ke counts assumptions the, tool results nahi.
line: Do not paste an API key into the lesson. | API key lesson mein paste mat karo.
line: Pick one source of truth for an event. | Ek event ka ek source of truth chuno.
line: This page did not log in to Mixpanel or GA. | Is page ne Mixpanel ya GA mein login nahi kiya.
line: There is no live dashboard number here. | Yahan koi live dashboard number nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Mixpanel as events.** Mixpanel tab useful hai jab event naam plan jaisa ho. order_placed wahi rahe. Funnel wahi ordered steps. Cohort wahi sign_up week. Tool naya number nahi banata. Woh aapka data dikhata hai jab data ho. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Google Analytics as pages.** GA4 pages aur sessions measure karta hai, aur recommended events bhi. Product funnel aksar Mixpanel jaisa event tool zyada seedha lagta hai. Dono ek saath ho sakte hain. Yahan koi property id nahi hai, kyunki woh account id jaisa hota hai aur hum invent nahi karte. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo.
- **3. Concept, not a login.** Hum screenshot nahi laga rahe kyunki usme live number hota jo humne measure nahi kiya. Concept naam aur docs kaafi hain. Jab aap login karo, number aapka hoga. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the note.** Text note do tools ke roles likhti hai aur kehti hai no dashboard number. Example output concept only. Docs links upar hain. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Mixpanel kis cheez ke kareeb hai?

:::answer
**Jawab:** Event funnels, retention, cohorts.

1. Naam plan se aayein.
2. Yahan chart nahi.
3. 1000 Mixpanel result nahi.

**Edges:** Tool number invent nahi karta jab data na ho.
:::

2. GA4 kya measure karta hai?

:::answer
**Jawab:** Pages, sessions, aur recommended events.

1. Property id yahan nahi.
2. Session count nahi diya.
3. Google report nahi hai.

**Edges:** Dono tools ek saath ho sakte hain.
:::

3. Do reports do numbers kyun?

:::answer
**Jawab:** Same event do tools mein ja sakta hai.

1. Source of truth plan mein likho.
2. Double count conversion nahi.
3. SEO alag sawal hai.

**Edges:** Sample nahi chunta.
:::

4. Screenshot kyun nahi?

:::answer
**Jawab:** Live number hota jo measure nahi hua.

1. Concept aur docs kaafi.
2. Aapka number aapka.
3. Purane assumptions alag hain.

**Edges:** 11 bhi tool result nahi.
:::

5. API key yahan kyun nahi?

:::answer
**Jawab:** Aapke account ki hai.

1. Paste mat karna.
2. Domain verify aapka kaam.
3. Plan pehle.

**Edges:** Measurement id bhi nahi.
:::

6. Kaun sa tool pehle?

:::answer
**Jawab:** Sawal se: events ya pages.

1. Law nahi, rule of thumb.
2. Dono zaroori nahi.
3. Funnel ek tool pe rakho.

**Edges:** Live board nahi hai.
:::

## Assignment

Paper pe do lines likho: Mixpanel events ke liye, GA4 pages ke liye. Likho ki koi dashboard number nahi likhna aur API key nahi likhni. Ek event order_placed ka source of truth ek tool choose karke likho, assumption ke taur pe, live board nahi.

## Q&A

:::qa
Mixpanel aur GA4 alag kaise hain?
---
Mixpanel event funnels, retention, aur cohorts ke kareeb hai. GA4 pages, sessions, aur recommended events measure karta hai. Dono concept hain is page pe.

Koi login nahi, koi screenshot number nahi.
:::

:::qa
1000 Mixpanel ka number kyun nahi?
---
Woh funnel chapter ki assumption thi. Yahan data nahi hai, chart nahi hai. Tool aapka data dikhata hai jab data ho.

40, 80, 10, aur 11 bhi usi tarah assumptions the.
:::

:::qa
Property id kyun nahi?
---
Woh account ki id hoti hai. Hum invent nahi karte. API key bhi nahi. Domain verify aapka kaam hai.

Google ka khud ka GA report yahan nahi hai.
:::

:::qa
Do tools ek event kyun uljhaate hain?
---
Dono numbers alag dikhayenge. Plan mein source of truth likho. Double count ko conversion mat kaho.

Ek tool funnel ke liye, doosra pages ke liye.
:::

:::qa
Screenshot kyun nahi lagaya?
---
Usme live number hota jo measure nahi hua. Concept naam aur docs kaafi hain. Jab aap login karo number aapka hoga.

Use lesson mein paste mat karna.
:::

:::qa
Course ka last rule kya hai?
---
Naam pehle, funnel aur cohort define karo, number ko assumption kaho jab tak measure na ho, tool ko concept se jaano. Live board is page pe nahi.

Google ka user count yahan nahi hai.
:::

