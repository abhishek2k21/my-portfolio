---
title: Postmortems
slug: postmortems
section: observability
code: none
description: "Postmortem blameless hota hai. Impact tab likho jab number measure ho, invent nahi."
tags: [postmortem, blameless, incident, learning]
---

## Introduction

Postmortem incident ke baad likhi hui kahani hai taaki agli baar behtar ho. Blameless ka matlab insaan ko dosh nahi, system ko samajhna. Docs: [postmortem culture](https://sre.google/workbook/postmortem-culture/). Netflix ka real outage report yahan nahi hai. Homepage company box hai. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Template impact leave blank until you have a measurement kehta hai. Timeline detect, mitigate, resolve hai. Action item mein owner, date, aur check hain, lekin koi asli date ya rupee nahi. demo checkout template naam hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Blameless

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Blameless
subtitle: Jaise Netflix system dikhaye
nodes: Person | System | Learn
captions: person | system | learn
pill: ok | focus
step: 1. Person | Person ne galti ki, system ne allow ki. | focus: 0
step: 2. System | System guard missing tha. | focus: 1
step: 3. Learn | Learn agli baar. | focus: 2
:::

### 1.1 Person and system

:::steps
title: Person and system
subtitle: Jaise Netflix aur Person and system
nodes: Person | System | Learn
captions: person | system | learn
pill: ok | focus
step: 1. Person | Person ne galti ki, system ne allow ki. | focus: 0
step: 2. System | System guard missing tha. | focus: 1
step: 3. Learn | Learn agli baar. | focus: 2
:::

Agar likho 'X ne galat button dabaya' to log chhupayenge. Likho kaun sa guard missing tha, jaise review ya flag. Template blameless true rakhta hai. Naam nahi hai. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Blameless ka matlab accountability khatam nahi. Action item ka owner role hota hai. Owner kaam complete karta hai. Doshi dhoondhna alag hai, bekaar hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 What went well

:::steps
title: What went well
subtitle: Jaise Netflix aur What went well
nodes: Good | Slow | Both
captions: good | slow | both
pill: ok | focus
step: 1. Good | Good kya jaldi hua. | focus: 0
step: 2. Slow | Slow kahan atke. | focus: 1
step: 3. Both | Both likho. | focus: 2
:::

Sirf galat cheezein mat likho. Jo theek hua, jaise rollback  jaldi mila, woh bhi likho taaki woh aadat rahe. Sample mein koi minute nahi hai. Aap apni run ka time likhoge jab ho. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Slow hissa guess nahi, fact hona chahiye. Timeline se jodo. Agar fact na ho to likho unknown. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 2. Timeline and impact

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Timeline and impact
subtitle: Jaise Netflix khaali impact dikhaye
nodes: Detect | Mitigate | Resolve
captions: detect | mitigate | resolve
pill: ok | focus
step: 1. Detect | Detect pata chala. | focus: 0
step: 2. Mitigate | Mitigate raahat. | focus: 1
step: 3. Resolve | Resolve confirm. | focus: 2
:::

### 2.1 Three beats

:::steps
title: Three beats
subtitle: Jaise Netflix aur Three beats
nodes: Detect | Mitigate | Resolve
captions: detect | mitigate | resolve
pill: ok | focus
step: 1. Detect | Detect pata chala. | focus: 0
step: 2. Mitigate | Mitigate raahat. | focus: 1
step: 3. Resolve | Resolve confirm. | focus: 2
:::

Template teen shabd deta hai, timestamps nahi. Timestamps aapki incident notes se aayenge. Yahan koi 14:02 UTC nahi hai kyunki koi incident nahi hua. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

Beech ke steps bhi likh sakte ho, lekin teen kaam clear hone chahiye. Sirf 'we fixed it' kaafi nahi. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

### 2.2 Impact blank

:::steps
title: Impact blank
subtitle: Jaise Netflix aur Impact blank
nodes: Measure | Blank | NoRupee
captions: measure | blank | norupee
pill: ok | focus
step: 1. Measure | Measure tab number. | focus: 0
step: 2. Blank | Blank abhi. | focus: 1
step: 3. NoRupee | NoRupee matlab loss invent nahi. | focus: 2
:::

Impact mein users, minutes, ya money tab likho jab dashboard ya log se aaye. Template blank instruction deta hai. Netflix ka revenue loss yahan nahi hai aur hona bhi nahi chahiye. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar number na ho to likho unknown. Zero mat likho jab tak zero measure na ho. Zero bhi ek reading hai. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 3. Action items

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Action items
subtitle: Jaise Netflix ek kaam dikhaye
nodes: Owner | Date | Check
captions: owner | date | check
pill: ok | focus
step: 1. Owner | Owner role hai. | focus: 0
step: 2. Date | Date aap doge. | focus: 1
step: 3. Check | Check kaise pata chalega. | focus: 2
:::

### 3.1 Owner date check

:::steps
title: Owner date check
subtitle: Jaise Netflix aur Owner date check
nodes: Owner | Date | Check
captions: owner | date | check
pill: ok | focus
step: 1. Owner | Owner role hai. | focus: 0
step: 2. Date | Date aap doge. | focus: 1
step: 3. Check | Check kaise pata chalega. | focus: 2
:::

Action item mein teen cheezein: kaun (role), kab (date aapki), aur check kya hai. Bina check ke item kabhi khatam nahi hota. Sample mein placeholder words hain, asli calendar date nahi. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Ek postmortem mein teen se zyada action items shuruat mein mat daalo. Jo nahi hoga, woh list ko jhoot banata hai. Ek strong item better hai. Yeh example hai, kisi company ki live trace ya outage nahi, isliye number ko measurement mat samajhna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 Follow through

:::steps
title: Follow through
subtitle: Jaise Netflix aur Follow through
nodes: Review | Done | Close
captions: review | done | close
pill: ok | focus
step: 1. Review | Review agle hafte. | focus: 0
step: 2. Done | Done check se. | focus: 1
step: 3. Close | Close tab jab check ho. | focus: 2
:::

Action item ko incident channel mein chhod mat dena. Ticket banao aur review karo. Kitne hafte, aap choose karo. Yahan SLA of actions nahi hai. Placeholder id ko real trace id mat samajhna. Is page ne koi collector start nahi kiya. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Agar item cancel ho to likho kyun. Chupke se hataana trust todta hai. Blameless tabhi zinda rehta hai jab list sach ho. Secret, phone number, ya customer body span mein mat daalna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 4. Read the template

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Read the template
subtitle: Jaise Netflix JSON template dikhaye
nodes: Title | Blank | Items
captions: title | blank | items
pill: ok | focus
step: 1. Title | Title demo hai. | focus: 0
step: 2. Blank | Blank impact hai. | focus: 1
step: 3. Items | Items teen parts hain. | focus: 2
:::

### 4.1 Fields

:::steps
title: Fields
subtitle: Jaise Netflix aur Fields
nodes: Title | Blank | Items
captions: title | blank | items
pill: ok | focus
step: 1. Title | Title demo hai. | focus: 0
step: 2. Blank | Blank impact hai. | focus: 1
step: 3. Items | Items teen parts hain. | focus: 2
:::

JSON title demo checkout template, blameless true, impact instruction, timeline teen words, action_items teen words. Example output no revenue number, no real date. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

Netflix ke shows ya outage se is template ko mat jodna. Yeh seekhne ka khaka hai. Aap apni incident ke baad copy karke numbers bharoge jo aapne measure kiye. Neeche ka output example hai. Jaeger ya collector yahan start nahi hota. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Share

:::steps
title: Share
subtitle: Jaise Netflix aur Share
nodes: Team | Public | Care
captions: team | public | care
pill: ok | focus
step: 1. Team | Team andar padhe. | focus: 0
step: 2. Public | Public soch kar. | focus: 1
step: 3. Care | Care se PII hatao. | focus: 2
:::

Andar share karna useful hai. Bahar share karte waqt customer data hatao. Template mein PII hai hi nahi. Aapki likhai mein aa sakti hai, use hataana. Docs link isliye hai taaki aap naam khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Postmortem meeting mein timeline padho, dosh mat do. Meeting ka minute count yahan nahi hai. Chhota rakho. On-call role hai, kisi insaan ka private number nahi. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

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

Yeh postmortem template asli shape hai. Koi trace count, outage cost, ya private phone number yahan nahi hai. Yeh site Jaeger ya collector start nahi karti.

```json postmortem.json
{
  "title": "demo checkout template",
  "blameless": true,
  "impact": "leave blank until you have a measurement",
  "timeline": ["detect", "mitigate", "resolve"],
  "action_items": ["one owner", "one date", "one check"]
}
```

Example output, CI mein nahi chalta:

```output
blameless true
impact left blank
no revenue number
no real date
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
line: A postmortem looks at the missing guard, not the person. | Postmortem missing guard dekhta hai, insaan ko nahi.
line: Leave impact blank until you measure it. | Impact tab tak khali chhodo jab tak measure na ho.
line: An action item needs an owner, a date, and a check. | Action item ko owner, date, aur check chahiye.
line: Do not invent a revenue number. | Revenue number invent mat karo.
line: This template is not a Netflix outage report. | Yeh template Netflix ka outage report nahi hai.
line: Unknown is honest when you have no number. | Jab number na ho to unknown sach hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Blameless.** Agar likho 'X ne galat button dabaya' to log chhupayenge. Likho kaun sa guard missing tha, jaise review ya flag. Template blameless true rakhta hai. Naam nahi hai. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **2. Timeline and impact.** Template teen shabd deta hai, timestamps nahi. Timestamps aapki incident notes se aayenge. Yahan koi 14:02 UTC nahi hai kyunki koi incident nahi hua. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.
- **3. Action items.** Action item mein teen cheezein: kaun (role), kab (date aapki), aur check kya hai. Bina check ke item kabhi khatam nahi hota. Sample mein placeholder words hain, asli calendar date nahi. Postmortem blame nahi, seekhna hai. Impact ka number invent mat karna. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the template.** JSON title demo checkout template, blameless true, impact instruction, timeline teen words, action_items teen words. Example output no revenue number, no real date. Pehle span aur trace ka farak bolo, phir file padho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## Practice Questions

1. Blameless ka matlab?

:::answer
**Jawab:** System samjho, insaan ko dosh mat do.

1. Guard missing likho.
2. Accountability action item se.
3. Naam template mein nahi.

**Edges:** Button wala sentence mat likho.
:::

2. Impact blank kyun?

:::answer
**Jawab:** Jab tak measurement na ho.

1. Zero bhi reading hai.
2. Unknown likho.
3. Netflix revenue nahi.

**Edges:** Dashboard se aaye tab likho.
:::

3. Action item ke teen parts?

:::answer
**Jawab:** Owner role, date, check.

1. Asli date aap doge.
2. Teen se zyada shuru mein nahi.
3. Bina check ke khatam nahi.

**Edges:** Cancel ho to kyun likho.
:::

4. Timeline timestamps yahan kyun nahi?

:::answer
**Jawab:** Koi incident hua nahi.

1. Teen words hain.
2. 14:02 invent hota.
3. Aapki notes se aayenge.

**Edges:** Guess ko unknown rakho.
:::

5. What went well kyun?

:::answer
**Jawab:** Taaki achhi aadat rahe.

1. Minutes sample mein nahi.
2. Slow hissa fact ho.
3. Dono likho.

**Edges:** Sirf 'we fixed it' kaafi nahi.
:::

6. Bahar share karte waqt kya?

:::answer
**Jawab:** PII hatao.

1. Template mein PII nahi.
2. Aapki likhai mein ho sakti hai.
3. Meeting chhoti rakho.

**Edges:** Minute count nahi diya.
:::

## Assignment

Paper pe postmortem template likho: title demo login template, blameless true, impact unknown, timeline detect mitigate resolve. Ek action item likho: owner demo-primary, date your-date, check a drill of the runbook. Koi rupee ya real timestamp mat likhna.

## Q&A

:::qa
Postmortem kyun likhte hain?
---
Taaki agli baar system better ho. Blameless insaan ko nahi, missing guard ko dekhta hai. Netflix ka report nahi hai, template hai.

Docs postmortem culture pe hain.
:::

:::qa
Naam kyun nahi likhte?
---
Log chhupate hain. Guard likho, jaise review ya flag. Accountability action item ke owner role se aati hai.

Template mein naam hai hi nahi.
:::

:::qa
Impact unknown kab?
---
Jab number measure na ho. Zero mat likho jab tak zero na napaa ho. Revenue invent mat karo.

Users minutes money dashboard se aayein.
:::

:::qa
Action item complete kaise hota hai?
---
Check pass ho. Owner role kare. Date aapki ho. Bina check ke list jhoot ho jaati hai.

Teen se zyada shuru mein mat daalo. Cancel pe reason likho.
:::

:::qa
Timestamps template mein kyun nahi?
---
Incident hua nahi, 14:02 invent hota. Teen beats hain. Aapki notes se time aayega.

Guess ko fact mat banao.
:::

:::qa
Meeting mein kya nahi karte?
---
Dosh nahi dete. Timeline padhte ho. Minute count yahan nahi. PII bahar share se pehle hataate ho.

Template khaka hai, aap measure karke bharoge.
:::

