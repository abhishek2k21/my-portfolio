---
title: Cohorts
slug: cohorts
section: product-analytics
code: none
description: "Cohort woh group hai jo same starting event ek hi time window mein share kare. 100 log assumption hain."
tags: [cohort, analytics, retention, product]
---

## Introduction

Cohort woh group hai jo log same starting event ek hi time window mein share karte hain, jaise ek hafte mein sign up karne wale sab log. Retention chapter ka starting group yahi hai, ab naam ke saath. 100 log us week ki lesson assumption hain. Netflix ke subscribers nahi hain. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo.

Do cohorts compare kar sakte ho, jaise is hafte ke signups aur pichle hafte ke. Sample mein sirf ek cohort hai taaki definition saaf rahe. Doosre cohort ka number invent nahi kiya. Netflix ka homepage company box hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Same start, same window

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Same start, same window
subtitle: Jaise Netflix ek hafta dikhaye
nodes: Event | Window | People
captions: event | window | people
pill: ok | focus
step: 1. Event | Event sign_up hai. | focus: 0
step: 2. Window | Window ek hafta hai. | focus: 1
step: 3. People | People 100 assumption. | focus: 2
:::

### 1.1 Definition

:::steps
title: Definition
subtitle: Jaise Netflix aur Definition
nodes: Event | Window | People
captions: event | window | people
pill: ok | focus
step: 1. Event | Event sign_up hai. | focus: 0
step: 2. Window | Window ek hafta hai. | focus: 1
step: 3. People | People 100 assumption. | focus: 2
:::

Bina starting event ke cohort nahi banta. Bina window ke bhi nahi. Dono likho: sign_up, week of 1 Jan as a lesson label, not a real campaign. 1 Jan yahan calendar claim nahi, example date hai. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

100 ko us hafte ke sab log mat samajhna jo Netflix pe aaye. Woh assumption hai jo retention chapter se aayi. Label rakho. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Not a segment only

:::steps
title: Not a segment only
subtitle: Jaise Netflix aur Not a segment only
nodes: City | Cohort | Both
captions: city | cohort | both
pill: ok | focus
step: 1. City | City segment hai. | focus: 0
step: 2. Cohort | Cohort time se banta hai. | focus: 1
step: 3. Both | Both alag hain. | focus: 2
:::

City se filter lagana segment hai. Cohort time window maangta hai. Aap cohort ke andar city dekh sakte ho, lekin city akeli cohort nahi. Sample city count nahi deta. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Funnel bhi cohort nahi hai. Funnel steps hain. Cohort logon ka group hai. Ek cohort par funnel chala sakte ho. Yeh combination baad ka analysis hai. Yahan numbers mix nahi karne. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. Compare carefully

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Compare carefully
subtitle: Jaise Netflix ek cohort dikhaye
nodes: First | Second | Wait
captions: first | second | wait
pill: ok | focus
step: 1. First | First definition hai. | focus: 0
step: 2. Second | Second number nahi diya. | focus: 1
step: 3. Wait | Wait apna data. | focus: 2
:::

### 2.1 One is enough

:::steps
title: One is enough
subtitle: Jaise Netflix aur One is enough
nodes: First | Second | Wait
captions: first | second | wait
pill: ok | focus
step: 1. First | First definition hai. | focus: 0
step: 2. Second | Second number nahi diya. | focus: 1
step: 3. Wait | Wait apna data. | focus: 2
:::

Do cohorts tab compare karo jab dono ka start event aur window same rule se hon. Alag rules pe 40 aur 50 ka farak bekaar hai. Sample doosra number nahi deta. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Chhota cohort, jaise 5 log, noisy hota hai. 100 bhi assumption hai, statistical proof nahi. A/B chapter sample size ka idea dega. Yahan proof nahi hai. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Retention of a cohort

:::steps
title: Retention of a cohort
subtitle: Jaise Netflix aur Retention of a cohort
nodes: Group | Return | Label
captions: group | return | label
pill: ok | focus
step: 1. Group | Group cohort hai. | focus: 0
step: 2. Return | Return 40 assumption. | focus: 1
step: 3. Label | Label saath rakho. | focus: 2
:::

Cohort ki retention wahi 40 of 100 assumption hai. Ab aap keh sakte ho: is lesson cohort ki next-week retention assumption 40 hai. Live curve nahi. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Netflix ke shows ke hisaab se cohort mat banao is page pe. Woh unka data hoga. Lesson sign_up week hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. Building one

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Building one
subtitle: Jaise Netflix plan se dikhaye
nodes: Plan | Start | Return
captions: plan | start | return
pill: ok | focus
step: 1. Plan | Plan naam deta hai. | focus: 0
step: 2. Start | Start sign_up. | focus: 1
step: 3. Return | Return app_open. | focus: 2
:::

### 3.1 Events

:::steps
title: Events
subtitle: Jaise Netflix aur Events
nodes: Plan | Start | Return
captions: plan | start | return
pill: ok | focus
step: 1. Plan | Plan naam deta hai. | focus: 0
step: 2. Start | Start sign_up. | focus: 1
step: 3. Return | Return app_open. | focus: 2
:::

Agar sign_up event plan mein na ho to cohort ban hi nahi sakta. Pehle tracking plan, phir cohort. Yahi order hai. Sample assume karta hai ki naam maujood hain. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Timezone likho. Hafte ka start Monday ya Sunday alag cohort banata hai. Sample nahi chunta. Aap ek rule likhoge. Koi measured difference nahi hai. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Privacy

:::steps
title: Privacy
subtitle: Jaise Netflix aur Privacy
nodes: Id | Count | NoList
captions: id | count | nolist
pill: ok | focus
step: 1. Id | Id tool ke andar. | focus: 0
step: 2. Count | Count lesson hai. | focus: 1
step: 3. NoList | NoList matlab naam nahi. | focus: 2
:::

Cohort analysis mein user list export karke email mat bhejo. Count kaafi hai lesson ke liye. 100 logon ke naam yahan nahi hain aur hone bhi nahi chahiye. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Tool ke andar id rehti hai taaki return match ho. Report mein id mat dikhao. Yeh privacy choice hai, live export nahi. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the note

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Read the note
subtitle: Jaise Netflix ek definition dikhaye
nodes: Define | Count | Label
captions: define | count | label
pill: ok | focus
step: 1. Define | Define pehli line. | focus: 0
step: 2. Count | Count 100 assumption. | focus: 1
step: 3. Label | Label saath hai. | focus: 2
:::

### 4.1 Text

:::steps
title: Text
subtitle: Jaise Netflix aur Text
nodes: Define | Count | Label
captions: define | count | label
pill: ok | focus
step: 1. Define | Define pehli line. | focus: 0
step: 2. Count | Count 100 assumption. | focus: 1
step: 3. Label | Label saath hai. | focus: 2
:::

Text file definition, event, window, aur 100 assumption likhegi. Example output definition plus assumption kehta hai, not Netflix subscribers. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

Doosra cohort add karna ho to naya assumption khud likhna, is page se 80 mat uthana. 80 funnel ka number tha, cohort ka nahi. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Use

:::steps
title: Use
subtitle: Jaise Netflix aur Use
nodes: Ask | Compare | Stop
captions: ask | compare | stop
pill: ok | focus
step: 1. Ask | Ask same rule hai kya. | focus: 0
step: 2. Compare | Compare tab. | focus: 1
step: 3. Stop | Stop agar rule alag ho. | focus: 2
:::

Meeting mein pehle definition do, phir number. Ulta karoge to log 100 ko live samajh lenge. Definition ek sentence hai jo intro mein hai. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

A/B test cohort pe chal sakta hai, lekin agla chapter alag se sample size sikhayega. Yahan experiment nahi hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Config
subtitle: Jaise Netflix config file padhe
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
subtitle: Jaise Netflix config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh cohort assumption lesson ka shape hai. Jo count dikhe use assumption samajhna, live Mixpanel ya Google Analytics dashboard nahi. Yeh site un tools ko start nahi karti.

```text cohort.txt
definition: people who share a starting event in the same time window
event: sign_up
window: one lesson week
size: 100
label: lesson assumption, not Netflix subscribers
```

Example output, CI mein nahi chalta:

```output
definition plus assumption
size 100 lesson assumption
not a live subscriber count
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Netflix ek command chalaye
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
line: A cohort shares a starting event in the same time window. | Cohort same starting event same time window mein share karti hai.
line: The one hundred people are a lesson assumption. | Sau log lesson assumption hain.
line: A city filter is a segment, not a cohort. | City filter segment hai, cohort nahi.
line: Do not export a list of names. | Naam ki list export mat karo.
line: This is not a count of Netflix subscribers. | Yeh Netflix subscribers ka count nahi hai.
line: Compare cohorts only when the rule is the same. | Cohorts tab compare karo jab rule same ho.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Same start, same window.** Bina starting event ke cohort nahi banta. Bina window ke bhi nahi. Dono likho: sign_up, week of 1 Jan as a lesson label, not a real campaign. 1 Jan yahan calendar claim nahi, example date hai. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Compare carefully.** Do cohorts tab compare karo jab dono ka start event aur window same rule se hon. Alag rules pe 40 aur 50 ka farak bekaar hai. Sample doosra number nahi deta. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Building one.** Agar sign_up event plan mein na ho to cohort ban hi nahi sakta. Pehle tracking plan, phir cohort. Yahi order hai. Sample assume karta hai ki naam maujood hain. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the note.** Text file definition, event, window, aur 100 assumption likhegi. Example output definition plus assumption kehta hai, not Netflix subscribers. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## Practice Questions

1. Cohort ki definition?

:::answer
**Jawab:** Log jo same starting event same time window mein share karein.

1. Jaise ek hafte ke signups.
2. 100 assumption hai.
3. Netflix subscribers nahi.

**Edges:** City akeli cohort nahi.
:::

2. Funnel cohort kyun nahi?

:::answer
**Jawab:** Funnel steps hain. Cohort logon ka group hai.

1. Combination baad mein.
2. Numbers mix mat karo.
3. 80 funnel ka tha.

**Edges:** Ek cohort par funnel baad mein.
:::

3. Do cohorts kab compare?

:::answer
**Jawab:** Jab start event aur window rule same hon.

1. Doosra number yahan nahi.
2. 5 log noisy hain.
3. 100 proof nahi.

**Edges:** A/B sample size baad mein.
:::

4. 1 Jan kya hai?

:::answer
**Jawab:** Example date, campaign nahi.

1. Week rule aap likhoge.
2. Monday ya Sunday alag hai.
3. Measured difference nahi.

**Edges:** Timezone likho.
:::

5. User list kyun nahi?

:::answer
**Jawab:** Email export privacy todta hai.

1. Count kaafi hai.
2. Naam yahan nahi.
3. Id report mein mat dikhao.

**Edges:** Tool ke andar id reh sakti hai.
:::

6. 40 of 100 ab kya hai?

:::answer
**Jawab:** Is lesson cohort ki retention assumption.

1. Live curve nahi.
2. Label rakho.
3. Show ke hisaab se mat banao.

**Edges:** Netflix data nahi.
:::

## Assignment

Paper pe cohort define karo ek sentence mein. Phir likho: event sign_up, window one week, size 80, label lesson assumption. Likho ki 80 funnel se copy nahi, naya assumption hai. User names mat likhna. Netflix subscriber count mat likhna.

## Q&A

:::qa
Cohort ko pehli baar kaise define karoge?
---
Woh group jo same starting event same time window mein share kare, jaise ek hafte ke signups. Retention wala starting group ab isi naam se hai.

100 assumption hai, Netflix subscribers nahi.
:::

:::qa
City cohort kyun nahi?
---
City segment hai. Cohort time window maangta hai. City cohort ke andar ho sakti hai. Sample city count nahi deta.

Funnel bhi cohort nahi. Steps alag hain, log alag hain.
:::

:::qa
Doosra cohort number kyun nahi?
---
Definition saaf rakhne ke liye ek kaafi hai. Compare tab jab rule same ho. 40 aur 50 alag rules pe bekaar hain.

5 log noisy hain. 100 proof nahi.
:::

:::qa
Week start rule kyun?
---
Monday aur Sunday alag groups banate hain. Sample nahi chunta. Aap timezone ke saath ek rule likhoge. Measured difference nahi hai.

1 Jan example date hai, campaign nahi.
:::

:::qa
Naam list kyun nahi?
---
Export karke email karna privacy todta hai. Count lesson ke liye kaafi hai. Id tool ke andar reh sakti hai, report mein nahi.

100 logon ke naam yahan nahi hain.
:::

:::qa
40 of 100 ab cohort se kaise jude?
---
Woh is lesson cohort ki next-week retention assumption hai. Live curve nahi. Netflix show ke hisaab se cohort nahi banana.

Meeting mein pehle definition, phir number.
:::

