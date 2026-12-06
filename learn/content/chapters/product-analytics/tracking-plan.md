---
title: "Tracking plan"
slug: tracking-plan
section: product-analytics
code: none
description: "Tracking plan event ke naam aur properties likhta hai, pehle se, taaki report mix na ho."
tags: [analytics, tracking, events, product]
---

## Introduction

Tracking plan ek list hai: kaun sa event kab fire hoga aur kaun si properties saath jayengi. Bina plan ke har developer alag naam bhejta hai aur report toot jaati hai. order_placed ek lesson event hai. Myntra ke real orders ka count nahi hai. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana.

Sample JSON properties city, item_count, aur payment_method rakhta hai. required mein city aur item_count hain. Phone number ya naam nahi hai. Yeh PII kam rakhne ka choice hai, kisi dashboard ki reading nahi. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 1. Name the event

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Name the event
subtitle: Jaise Myntra ek naam dikhaye
nodes: Verb | Object | Once
captions: verb | object | once
pill: ok | focus
step: 1. Verb | Verb action hai. | focus: 0
step: 2. Object | Object cheez hai. | focus: 1
step: 3. Once | Once ek jagah. | focus: 2
:::

### 1.1 Verb object

:::steps
title: Verb object
subtitle: Jaise Myntra aur Verb object
nodes: Verb | Object | Once
captions: verb | object | once
pill: ok | focus
step: 1. Verb | Verb action hai. | focus: 0
step: 2. Object | Object cheez hai. | focus: 1
step: 3. Once | Once ek jagah. | focus: 2
:::

order_placed past tense mein ek complete action hai. order_click aur order_placed ko mix mat karo. Click alag event ho sakta hai. Plan mein dono likho agar dono chahiye, code mein andaaz se naya naam mat bhejo. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe.

Naam snake_case rakho taaki tools match karein. OrderPlaced aur order_placed do events ban jaate hain. Sample ek spelling rakhta hai. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 1.2 Properties

:::steps
title: Properties
subtitle: Jaise Myntra aur Properties
nodes: Need | Extra | PII
captions: need | extra | pii
pill: ok | focus
step: 1. Need | Need required hai. | focus: 0
step: 2. Extra | Extra optional hai. | focus: 1
step: 3. PII | PII mat jodo. | focus: 2
:::

required properties ke bina event bekaar hai, kyunki funnel ya split nahi banega. city aur item_count required hain. payment_method optional hai is lesson mein. Aapka plan alag ho sakta hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Email, phone, ya full address property mat banao. City kaafi hai agar location chahiye. Myntra ke customer record ka sample nahi hai. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 2. When it fires

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: When it fires
subtitle: Jaise Myntra ek success dikhaye
nodes: Server | Client | Once
captions: server | client | once
pill: ok | focus
step: 1. Server | Server confirm ke baad. | focus: 0
step: 2. Client | Client jaldi ho sakta hai. | focus: 1
step: 3. Once | Once double count nahi. | focus: 2
:::

### 2.1 After success

:::steps
title: After success
subtitle: Jaise Myntra aur After success
nodes: Server | Client | Once
captions: server | client | once
pill: ok | focus
step: 1. Server | Server confirm ke baad. | focus: 0
step: 2. Client | Client jaldi ho sakta hai. | focus: 1
step: 3. Once | Once double count nahi. | focus: 2
:::

order_placed tab fire karo jab server order accept kar le. Button click pe fire karoge to fail order bhi count ho jayega. Client event alag naam se rakho agar uski zaroorat ho. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Double fire se funnel phool jaata hai. Idempotent bhejna, yaani same order id do baar count na ho. Sample mein order id property nahi hai taaki PII jaisa unique id lesson mein na aaye. Count key item_count hai, identity nahi. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 2.2 Version the plan

:::steps
title: Version the plan
subtitle: Jaise Myntra aur Version the plan
nodes: Change | Old | Note
captions: change | old | note
pill: ok | focus
step: 1. Change | Change plan mein likho. | focus: 0
step: 2. Old | Old event mat todna. | focus: 1
step: 3. Note | Note kyun badla. | focus: 2
:::

Property hatane se purani report toot sakti hai. Naya optional property jodna safer hai. Plan mein date of change aap likhoge. Sample mein date nahi hai. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Ek event ko do matlab mat do. order_placed sirf placed hai, shipped nahi. Shipped alag event hoga jab plan mein ho. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 3. Who owns it

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Who owns it
subtitle: Jaise Myntra ek owner dikhaye
nodes: Role | Review | Code
captions: role | review | code
pill: ok | focus
step: 1. Role | Role plan ka owner. | focus: 0
step: 2. Review | Review change pe. | focus: 1
step: 3. Code | Code plan ke baad. | focus: 2
:::

### 3.1 Owner

:::steps
title: Owner
subtitle: Jaise Myntra aur Owner
nodes: Role | Review | Code
captions: role | review | code
pill: ok | focus
step: 1. Role | Role plan ka owner. | focus: 0
step: 2. Review | Review change pe. | focus: 1
step: 3. Code | Code plan ke baad. | focus: 2
:::

Owner ek role hai, jaise product-analytics, insaan ka naam nahi. Myntra employee list nahi hai. Review ke bina naya event merge mat karo. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Code tab likho jab plan mein naam ho. Ulta karoge to production mein kachra events chale jayenge. Unka count yahan nahi hai. Funnel ordered steps hai. Cohort same start wala group hai. Dono ko ek mat bolo. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 3.2 QA the event

:::steps
title: QA the event
subtitle: Jaise Myntra aur QA the event
nodes: Dev | See | Fix
captions: dev | see | fix
pill: ok | focus
step: 1. Dev | Dev ek test event. | focus: 0
step: 2. See | See tool mein. | focus: 1
step: 3. Fix | Fix naam galat ho to. | focus: 2
:::

Test event bhej kar dekho ki required properties aayi. Tool Mixpanel ya GA ho sakta hai, agle chapters mein concept hai. Yahan sirf plan hai. Live event stream nahi hai. Neeche ka output example shape hai. Mixpanel ya GA yahan start nahi hote. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Galat type, jaise item_count string, report ko todta hai. Plan mein type likh sakte ho. Sample mein type implied hai: count number, city string. Explicit type aap jod sakte ho. Docs link isliye hai taaki tool ka naam aap khud check kar sako. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

## 4. Read the JSON

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Read the JSON
subtitle: Jaise Myntra teen keys dikhaye
nodes: Event | Props | Required
captions: event | props | required
pill: ok | focus
step: 1. Event | Event naam hai. | focus: 0
step: 2. Props | Props list hai. | focus: 1
step: 3. Required | Required subset hai. | focus: 2
:::

### 4.1 Keys

:::steps
title: Keys
subtitle: Jaise Myntra aur Keys
nodes: Event | Props | Required
captions: event | props | required
pill: ok | focus
step: 1. Event | Event naam hai. | focus: 0
step: 2. Props | Props list hai. | focus: 1
step: 3. Required | Required subset hai. | focus: 2
:::

Teen keys: event, properties, required. required properties ka subset hona chahiye. Example output yahi kehta hai aur live count not included. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

payment_method required nahi hai is lesson mein. Aap use required kar sakte ho agar split chahiye. Faisla plan mein likho, code mein chhupao mat. Assumption ko chart pe real company result ki tarah mat chipkana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

### 4.2 Next

:::steps
title: Next
subtitle: Jaise Myntra aur Next
nodes: Funnel | Steps | Assume
captions: funnel | steps | assume
pill: ok | focus
step: 1. Funnel | Funnel agla hai. | focus: 0
step: 2. Steps | Steps isi event se. | focus: 1
step: 3. Assume | Assume numbers baad mein. | focus: 2
:::

Agle chapter ka funnel in events ko order mein rakhega. Numbers assumptions honge, dashboard nahi. Pehle naam stable karo. Yeh number lesson assumption hai, kisi dashboard ki live reading nahi, isliye use fact mat banana. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.

Myntra ke fashion funnel ka number yahan nahi hai. order_placed generic lesson hai. Apna event naam apne product se lo. Event ka naam tracking plan se aana chahiye. Naya naam andaaz se mat banao. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## 5. Commands aur config

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Config
subtitle: Jaise Myntra config file padhe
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
subtitle: Jaise Myntra config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh tracking plan lesson ka shape hai. Jo count dikhe use assumption samajhna, live Mixpanel ya Google Analytics dashboard nahi. Yeh site un tools ko start nahi karti.

```json tracking-plan.json
{
  "event": "order_placed",
  "properties": ["city", "item_count", "payment_method"],
  "required": ["city", "item_count"]
}
```

Example output, CI mein nahi chalta:

```output
event order_placed
required city and item_count
no phone
no live count
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Myntra ek command chalaye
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
line: A tracking plan names the event before the code sends it. | Tracking plan event ka naam code se pehle likhta hai.
line: order_placed fires after the server accepts the order. | order_placed server accept ke baad fire hota hai.
line: Do not put an email in the event. | Email event mein mat daalo.
line: This is not a count of Myntra orders. | Yeh Myntra ke orders ka count nahi hai.
line: Keep one spelling of the event name. | Event naam ki ek spelling rakho.
line: Required properties must be in the properties list. | Required properties list mein hone chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Name the event.** order_placed past tense mein ek complete action hai. order_click aur order_placed ko mix mat karo. Click alag event ho sakta hai. Plan mein dono likho agar dono chahiye, code mein andaaz se naya naam mat bhejo. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe.
- **2. When it fires.** order_placed tab fire karo jab server order accept kar le. Button click pe fire karoge to fail order bhi count ho jayega. Client event alag naam se rakho agar uski zaroorat ho. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **3. Who owns it.** Owner ek role hai, jaise product-analytics, insaan ka naam nahi. Myntra employee list nahi hai. Review ke bina naya event merge mat karo. User ki personal detail event mein mat daalna. City ya count kaafi hai jab plan yeh kehe. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna.
- **4. Read the JSON.** Teen keys: event, properties, required. required properties ka subset hona chahiye. Example output yahi kehta hai aur live count not included. A/B mein chhota farak bhi sample size maangta hai. Winner mat likho. Yeh sirf seekhne ka example hai, kisi live system ka number nahi, isliye isse production mat samajhna. Aage badhne se pehle placeholder aur asli value ka farak yaad rakho.

## Practice Questions

1. Tracking plan kyun?

:::answer
**Jawab:** Taaki naam mix na hon.

1. Ek spelling.
2. Required likho.
3. PII mat jodo.

**Edges:** Live order count nahi.
:::

2. Button pe order_placed kyun nahi?

:::answer
**Jawab:** Fail order bhi count ho jaata hai.

1. Server accept ke baad.
2. Click alag event.
3. Double fire se bachna.

**Edges:** order id property nahi hai.
:::

3. Email property kyun nahi?

:::answer
**Jawab:** PII hai, city kaafi hai.

1. Phone bhi nahi.
2. Myntra record nahi.
3. Plan mein faisla likho.

**Edges:** item_count number hai.
:::

4. Property hatana kyun risky?

:::answer
**Jawab:** Purani report toot sakti hai.

1. Optional jodna safer hai.
2. Date aap likhoge.
3. Sample mein date nahi.

**Edges:** Ek event do matlab nahi.
:::

5. Owner kaun?

:::answer
**Jawab:** Role, naam nahi.

1. Review ke bina merge nahi.
2. Employee list nahi.
3. Code plan ke baad.

**Edges:** Kachra events ka count nahi.
:::

6. required subset kyun?

:::answer
**Jawab:** Jo required hai woh properties mein ho.

1. payment_method optional hai.
2. Aap change kar sakte ho.
3. Faisla plan mein.

**Edges:** Live stream nahi.
:::

## Assignment

Paper pe ek event likho: item_viewed, properties item_id aur city, required item_id. Email mat jodo. Likho ki yeh lesson plan hai, Myntra ke views ka count nahi. Server confirm wala rule order_placed se yaad rakho.

## Q&A

:::qa
Tracking plan kya hai?
---
Events aur properties ki list jo pehle likhi jaati hai. Bina iske naam mix ho kar report toot-ti hai. order_placed lesson naam hai.

Myntra ke orders ka live count nahi hai.
:::

:::qa
order_placed kab fire ho?
---
Jab server order accept kar le. Button pe nahi, warna fail bhi count hoga. Double fire se bachna.

Click alag event ho sakta hai agar plan mein ho.
:::

:::qa
PII kyun nahi?
---
Email phone address report mein reh jaate hain. City ya count kaafi hai is lesson mein. Customer record nahi hai.

Unique order id bhi sample mein nahi, identity se bachne ke liye.
:::

:::qa
Snake case kyun?
---
OrderPlaced aur order_placed do events ban jaate hain. Ek spelling rakho. Plan review kare.

Owner role hai, employee list nahi.
:::

:::qa
Property delete kyun dangerous?
---
Purani report us property pe bani ho sakti hai. Optional add safer hai. Date of change aap likhoge, sample mein nahi.

Ek event ko shipped ka matlab mat do.
:::

:::qa
Test event live stream kyun nahi?
---
Yahan sirf plan hai. Tool baad ke chapter mein concept hai. Required properties check karna idea hai, count nahi.

Galat type report todta hai.
:::

