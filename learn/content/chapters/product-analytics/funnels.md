---
title: Funnels
slug: funnels
section: product-analytics
code: none
description: "Funnel ordered steps hain aur har step pe kitne log bache. 1000, 600, 200, 80 assumptions hain."
tags: [funnel, analytics, product, assumptions]
---

## Introduction

Funnel ordered steps hain jo ek insaan goal tak leta hai, aur har step pe kitne log bache yeh dikhata hai. Open, search, add, pay ek lesson funnel hai. 1000, 600, 200, aur 80 lesson assumptions hain. Swiggy ke real orders nahi hain. Koi dashboard in numbers ko measure nahi karta is page pe. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao.

Step ka naam tracking plan se aana chahiye. open_app, search, add_item, pay lesson names hain. Agar code mein naam alag ho to funnel tootta hai. Assumption file yeh clearly label karti hai. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Order of steps

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Order of steps
subtitle: Jaise Swiggy char steps dikhaye
nodes: Open | Search | Pay
captions: open | search | pay
pill: ok | focus
step: 1. Open | Open pehla hai. | focus: 0
step: 2. Search | Search beech mein. | focus: 1
step: 3. Pay | Pay aakhri goal hai. | focus: 2
:::

### 1.1 Sequence

:::steps
title: Sequence
subtitle: Jaise Swiggy aur Sequence
nodes: Open | Search | Pay
captions: open | search | pay
pill: ok | focus
step: 1. Open | Open pehla hai. | focus: 0
step: 2. Search | Search beech mein. | focus: 1
step: 3. Pay | Pay aakhri goal hai. | focus: 2
:::

Order matter karta hai. Pay ko search se pehle rakhoge to funnel ulta sawal poochhega. Goal clearly likho: pay. Beech ke steps wahi rakho jo decision batayein. Extra steps noise hain. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Same session ya same user, yeh aapka rule hona chahiye. Sample rule nahi chunta kyunki dono valid hain. Rule likh do taaki 1000 ka matlab clear ho. 1000 assumption hai, session count nahi. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Drop off

:::steps
title: Drop off
subtitle: Jaise Swiggy aur Drop off
nodes: From | To | Ask
captions: from | to | ask
pill: ok | focus
step: 1. From | From 1000 assumption. | focus: 0
step: 2. To | To 80 assumption. | focus: 1
step: 3. Ask | Ask kahan drop hai. | focus: 2
:::

1000 se 600, phir 200, phir 80. Sabse bada drop assumption mein search se add hai, 600 se 200. Yeh sawal hai, fact nahi. Asli product mein drop alag hoga. Use measure karo, yahan se copy mat karo. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Drop ko blame mat karo. Ho sakta hai step ka event fire hi na ho raha ho. Pehle tracking plan check karo, phir product. Broken event fake drop banata hai. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Assumptions stay labeled

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Assumptions stay labeled
subtitle: Jaise Swiggy label dikhaye
nodes: File | Word | Chart
captions: file | word | chart
pill: ok | focus
step: 1. File | File label kehti hai. | focus: 0
step: 2. Word | Word assumption hai. | focus: 1
step: 3. Chart | Chart pe real mat chipkana. | focus: 2
:::

### 2.1 Label

:::steps
title: Label
subtitle: Jaise Swiggy aur Label
nodes: File | Word | Chart
captions: file | word | chart
pill: ok | focus
step: 1. File | File label kehti hai. | focus: 0
step: 2. Word | Word assumption hai. | focus: 1
step: 3. Chart | Chart pe real mat chipkana. | focus: 2
:::

Har jagah likho lesson assumption. Agar slide pe sirf 80 dikhe to log sochenge yeh live hai. Label hataoge to jhoot ho jaayega. Swiggy ke orders se compare mat karo. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Round numbers isliye hain taaki calculation dikhe, realism ka claim nahi. 1000 easy hai. Aapka funnel 37 se shuru ho sakta hai. Woh aapka measure hoga. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Time window

:::steps
title: Time window
subtitle: Jaise Swiggy aur Time window
nodes: Day | Week | Write
captions: day | week | write
pill: ok | focus
step: 1. Day | Day ya week choose karo. | focus: 0
step: 2. Week | Week sample mein nahi chuna. | focus: 1
step: 3. Write | Write apna window. | focus: 2
:::

Funnel ka window likho, jaise same day. Bina window ke 1000 ka matlab mud jaata hai. Sample window nahi deta taaki aap assume na karo ki yeh ek hafta hai. Aap likhoge. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Lambi window zyada log laati hai aur steps mix karti hai. Chhoti window kam log. Dono choices hain. Koi best window yahan measured nahi hai. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Do not fake a conversion rate

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Do not fake a conversion rate
subtitle: Jaise Swiggy 80 of 1000 dikhaye
nodes: Divide | Label | Stop
captions: divide | label | stop
pill: ok | focus
step: 1. Divide | Divide 80/1000 ho sakta hai. | focus: 0
step: 2. Label | Label assumption rakho. | focus: 1
step: 3. Stop | Stop real mat bolo. | focus: 2
:::

### 3.1 Arithmetic

:::steps
title: Arithmetic
subtitle: Jaise Swiggy aur Arithmetic
nodes: Divide | Label | Stop
captions: divide | label | stop
pill: ok | focus
step: 1. Divide | Divide 80/1000 ho sakta hai. | focus: 0
step: 2. Label | Label assumption rakho. | focus: 1
step: 3. Stop | Stop real mat bolo. | focus: 2
:::

80 divided by 1000 is 0.08, ya 8 percent, sirf is assumption par. Ise Swiggy conversion mat kehna. Ise class exercise kehna. Real rate aapke events se aayega. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Beech ka step hide karke conversion accha dikhana galat hai. 1000 se 80 seedha dikhana search drop chhupa deta hai. Ordered steps isliye hain. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Segments later

:::steps
title: Segments later
subtitle: Jaise Swiggy aur Segments later
nodes: City | All | Care
captions: city | all | care
pill: ok | focus
step: 1. City | City property hai. | focus: 0
step: 2. All | All pehle overall. | focus: 1
step: 3. Care | Care chhote segment se. | focus: 2
:::

city property se segment ho sakta hai. Pehle overall funnel, phir ek city. Chhote segment mein 2 aur 1 jaise counts assumption ko bhi noisy bana dete hain. Sample overall hi rakhta hai. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Payment method optional tha plan mein. Use funnel step mat banao jab tak required na ho. Optional property missing rows chhodti hai. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the file

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read the file
subtitle: Jaise Swiggy assumptions dikhaye
nodes: Steps | Numbers | Label
captions: steps | numbers | label
pill: ok | focus
step: 1. Steps | Steps char hain. | focus: 0
step: 2. Numbers | Numbers assumptions hain. | focus: 1
step: 3. Label | Label file mein hai. | focus: 2
:::

### 4.1 YAML

:::steps
title: YAML
subtitle: Jaise Swiggy aur YAML
nodes: Steps | Numbers | Label
captions: steps | numbers | label
pill: ok | focus
step: 1. Steps | Steps char hain. | focus: 0
step: 2. Numbers | Numbers assumptions hain. | focus: 1
step: 3. Label | Label file mein hai. | focus: 2
:::

File steps aur assumptions dikhati hai aur label line kehti hai lesson assumption, not a live dashboard. Example output wahi dohraata hai. YAML do spaces. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Numbers change karke practice kar sakte ho, lekin label mat hatana. 1000 ko 100 karoge to phir bhi assumption hai. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Next retention

:::steps
title: Next retention
subtitle: Jaise Swiggy aur Next retention
nodes: Funnel | Return | Group
captions: funnel | return | group
pill: ok | focus
step: 1. Funnel | Funnel ek trip hai. | focus: 0
step: 2. Return | Return baad mein aata hai. | focus: 1
step: 3. Group | Group agle chapter mein define hoga. | focus: 2
:::

Funnel ek journey hai us window mein. Agle chapter mein wapas aana, retention, alag sawal hai. Wahan starting group ki baat hogi. Cohort shabd agle definition chapter tak rok ke rakho taaki pehli definition saaf ho. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Swiggy ke food orders se is funnel ko mat jodna. Open search add pay generic hai. Aapka product alag steps use kar sakta hai. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 5. Commands aur config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Jaise Swiggy config file padhe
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
subtitle: Jaise Swiggy config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh funnel assumption file lesson ka shape hai. Jo count dikhe use assumption samajhna, live Mixpanel ya Google Analytics dashboard nahi. Yeh site un tools ko start nahi karti.

```yaml funnel.yml
steps:
  - open_app
  - search
  - add_item
  - pay
assumptions:
  open_app: 1000
  search: 600
  add_item: 200
  pay: 80
label: lesson assumption, not a live dashboard
```

Example output, CI mein nahi chalta:

```output
assumptions only
1000 to 600 to 200 to 80
not a live dashboard
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Swiggy ek command chalaye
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
line: A funnel is ordered steps and how many people remain. | Funnel ordered steps hain aur kitne log bache.
line: One thousand, six hundred, two hundred, and eighty are assumptions. | Hazaar, chhe sau, do sau, aur assi assumptions hain.
line: Do not call 8 percent a real conversion. | 8 percent ko real conversion mat kaho.
line: Check tracking before you blame a drop. | Drop ko blame karne se pehle tracking check karo.
line: This is not Swiggy's order funnel. | Yeh Swiggy ka order funnel nahi hai.
line: Write the time window next to the funnel. | Funnel ke saath time window likho.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Order of steps.** Order matter karta hai. Pay ko search se pehle rakhoge to funnel ulta sawal poochhega. Goal clearly likho: pay. Beech ke steps wahi rakho jo decision batayein. Extra steps noise hain. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Assumptions stay labeled.** Har jagah likho lesson assumption. Agar slide pe sirf 80 dikhe to log sochenge yeh live hai. Label hataoge to jhoot ho jaayega. Swiggy ke orders se compare mat karo. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Do not fake a conversion rate.** 80 divided by 1000 is 0.08, ya 8 percent, sirf is assumption par. Ise Swiggy conversion mat kehna. Ise class exercise kehna. Real rate aapke events se aayega. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the file.** File steps aur assumptions dikhati hai aur label line kehti hai lesson assumption, not a live dashboard. Example output wahi dohraata hai. YAML do spaces. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## Practice Questions

1. Funnel ki definition?

:::answer
**Jawab:** Ordered steps toward a goal, aur har step pe kitne log bache.

1. 1000 se 80 assumption hai.
2. Swiggy orders nahi.
3. Naam plan se aayein.

**Edges:** Order ulta mat rakho.
:::

2. Sabse bada drop assumption mein?

:::answer
**Jawab:** Search 600 se add 200.

1. Yeh fact nahi.
2. Pehle tracking check karo.
3. Broken event fake drop hai.

**Edges:** Blame mat karo bina check ke.
:::

3. 8 percent real hai?

:::answer
**Jawab:** Nahi. 80/1000 sirf is assumption par.

1. Class exercise kaho.
2. Beech ka step mat chhupao.
3. Real rate events se aayega.

**Edges:** Label mat hatana.
:::

4. Window kyun likhein?

:::answer
**Jawab:** Bina window 1000 ka matlab mud hai.

1. Sample window nahi chunta.
2. Same day ek choice hai.
3. Best window measured nahi.

**Edges:** Aap likhoge.
:::

5. City segment pehle kyun nahi?

:::answer
**Jawab:** Chhote counts noisy hote hain.

1. Overall pehle.
2. 2 aur 1 assumption bhi noisy.
3. Optional property missing rows.

**Edges:** Payment method required nahi tha.
:::

6. 1000 ko 100 karoge to kya?

:::answer
**Jawab:** Phir bhi assumption, live nahi.

1. Label rakho.
2. Swiggy se compare mat karo.
3. Round number calculation ke liye hai.

**Edges:** Dashboard nahi hai.
:::

## Assignment

Paper pe char step funnel likho aur apne assumption numbers, jaise 200, 100, 40, 10. Har number ke paas lesson assumption likho. Ek line mein window same day likho. 8 percent ko real conversion mat kehna. Swiggy ka number mat use karna.

## Q&A

:::qa
Funnel ko define kaise karoge?
---
Ordered steps jo goal tak le jaate hain, aur har step pe kitne log bache. Open search add pay lesson hai. Counts assumptions hain.

Swiggy ke real orders nahi. Dashboard ne measure nahi kiya.
:::

:::qa
Drop ko product bug kyun nahi maante turant?
---
Event fire na ho to fake drop banta hai. Pehle tracking plan, phir product. Assumption wala drop fact hai hi nahi.

600 se 200 sawal hai, measurement nahi.
:::

:::qa
8 percent ko slide pe kaise likhein?
---
Class exercise, lesson assumption, 80 divided by 1000 on this made-up funnel. Real ya Swiggy conversion mat likho.

Label hataoge to jhoot hai.
:::

:::qa
Window kyun zaroori hai?
---
Same day aur same month alag funnels hain. Sample window nahi chunta taaki aap galat hafta assume na karo. Aap likhoge.

Best window measured nahi hua.
:::

:::qa
Beech ka step hide kyun nahi?
---
1000 se 80 seedha dikhane se search drop chhup jaata hai. Ordered steps isliye hain taaki drop dikhe.

Conversion accha dikhana galat hai.
:::

:::qa
Cohort shabd yahan kyun nahi?
---
Uski definition agle chapter mein pehli baar saaf hogi. Yahan funnel ek trip hai. Wapas aana alag sawal hai.

Dono ko ek mat bolo.
:::

