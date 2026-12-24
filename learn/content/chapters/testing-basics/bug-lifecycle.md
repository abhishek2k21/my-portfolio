---
title: "Bug Life Cycle"
slug: bug-lifecycle
section: testing-basics
description: "Bug new, open, fixed, retest, aur closed se guzarta hai. Fixed tab tak closed nahi hota jab tak koi check na kare. Severity aur priority alag hain."
tags: ["bug", "severity", "priority"]
code: none
template: concept
---

## Why it matters

Sirf bug ka note likh dene se bug khatam nahi hota, aur developer ke code change bhej dene se bhi woh band nahi hota. Bug tabhi sach mein `closed` hota hai jab koi nayi build pe wahi steps chala kar fix ko verify kar le. Saath hi, severity aur priority ek hi cheez nahi hain—interviews mein aksar dono ka farq aur bug states ka sahi order poochha jaata hai. Asli job mein galat fee total ki severity high ho sakti hai, par agar checkout abhi bhi chal raha hai to shayad woh aaj ki pehli fix na ho.

## Definition

Bug life cycle un named states ka safar hai jinse ek bug guzarta hai: **new**, **open**, **fixed**, **retest**, aur **closed**. *New* ka matlab hai note likh diya gaya hai, *open* ka matlab koi uspe kaam kar raha hai, *fixed* ka matlab code change aa gaya hai, *retest* ka matlab tester us change ko verify kar raha hai, aur *closed* ka matlab retest expected result se match kar gaya.

Severity batati hai ki bug ka impact kitna bada hai, jabki priority tay karti hai ki use kab theek karna hai. Chhota example: galat total high severity hai, par agar aaj checkout nahi ruk raha to priority medium ho sakti hai.

## How it works

### Naam emotion nahi hain

States ko alag naam isliye diye jaate hain kyunki "kaam ho gaya" har insaan ke liye alag matlab rakhta hai. `new` pe sirf note likha hota hai aur kaam shuru nahi hua hota; `open` pe koi developer owner usse dekh raha hota hai. `fixed` pe code change aa chuka hota hai, par iska matlab yeh nahi ki bug khatam ho gaya—ho sakta hai change ne rule ka koi edge case miss kar diya ho. Isliye agla state `retest` hota hai, jahan tester nayi build pe wahi steps aur wahi data dobara chalata hai. `closed` tabhi hota hai jab retest expected result de; beech mein `retest` chhod doge to `closed` sirf ek andaza hoga, release ka pakka record nahi.

Agar retest fail ho jaaye to bug ko `closed` mat likho, balki wapas `open` pe bhej do. Naya bug tabhi kholo jab symptom bilkul alag ho—agar wahi galat total phir dikh raha hai to purana bug hi abhi zinda hai. Kuch teams in paanch states ke beech aur bhi naam rakhti hain, par is lesson ke liye yeh paanch kaafi hain kyunki asli farq yahi hai: change aana aur us change ko verify karna do alag states hain.

### Fixed closed nahi hai

`fixed` aur `closed` ko ek hi maan lene se team ka trust toot-ta hai. Socho developer ne change de diya, tester ne abhi chalaaya bhi nahi, aur report `closed` dikha rahi hai. Agli release yeh maan leti hai ki total theek ho gaya, aur phir wahi galat total wapas aata hai—tab kisi ko pata nahi hota kis build pe retest hua tha. Retest ka expected result wahi hona chahiye jo bug note mein likha tha, andaze se naya number mat banao, aur input data bhi bilkul wahi rakho warna aap kisi aur rule ko check kar baithoge aur purana bug chhoot jayega.

Flow tabhi seedha rehta hai jab har state ka matlab clear ho: `new` se `open` ka matlab koi kaam dekh raha hai, `open` se `fixed` ka matlab change aaya, `fixed` se `retest` ka matlab verification shuru hua, aur `retest` se `closed` ka matlab check expected se match hua. Agar kabhi koi state skip ho to report mein likho kaun si skip hui; chupchaap `closed` likh dena audit trail ko jhootha bana deta hai.

### Severity aur priority

Severity impact batati hai. Galat total high severity hai kyunki user ko jhootha fee dikh raha hai, aur yeh tab bhi serious hai jab checkout ka button kaam kar raha ho. Priority fix karne ka order batati hai: kyunki aaj checkout nahi ruk raha, isliye yeh aaj ki pehli fix nahi hai. Medium priority ka matlab hai ise theek karna zaroori hai, par jo bug aaj checkout rok de woh isse pehle aayega. Severity calendar ke saath nahi badalti, jabki priority badal sakti hai—kal yahi galat total launch ka blocker ban jaaye to priority high ho jayegi, aur severity tab bhi high hi rahegi.

Iska ulta bhi hota hai. Ek chhota typo low severity hai kyunki usse koi kaam nahi rukta, par launch ke din wahi typo main banner pe ho to priority high ho jaati hai kyunki aaj sabse pehle wahi dikhega. Dono ek form pe do alag fields hain kyunki ek label dono kaam nahi kar sakta. Jab galat total checkout ko nahi rokta to woh `high-severity medium-priority` hai; agar `blocksCheckout` true hota to priority high ho jaati, par severity dono haal mein high rehti.

| | Severity | Priority |
| --- | --- | --- |
| Kya hai | Bug kitna bura hai | Use kab theek karna hai |
| Syntax | `high-severity` | `medium-priority` |
| Kab use karo | Impact likhna ho | Aaj ka order likhna ho |
| Speed ya memory | Fact, calendar se nahi hilta | Order, aaj ke blocker se hil sakta hai |
| Common pitfall | Checkout chalta hai isliye severity low bolna | High severity ko hamesha aaj ki pehli fix maan lena |

Impact likhna ho to severity chuno, kyunki woh batati hai bug kitna bura hai. Aaj kis order mein theek karna hai, yeh priority hai. Galat total pe dono alag rehte hain.

## Example

Pehla table paanch states ko ek path mein dikhata hai. Fixed ke baad closed aata hai ya retest? Table padh kar dekho.

| Step | State | Owner | Transition / Meaning |
| :--- | :--- | :--- | :--- |
| 1 | `new` | Tester | Bug report likha gaya aur queue mein aaya |
| 2 | `open` | Developer | Team ne bug confirm kiya aur fix pe kaam shuru hua |
| 3 | `fixed` | Developer | Code change ho gaya aur check ke liye ready hai |
| 4 | `retest` | Tester | Tester usi build pe purane steps dobara chalata hai |
| 5 | `closed` | Tester | Retest pass hone ke baad bug band hota hai |

Path `new` se shuru hota hai, jab note likha gaya ho. Phir `open`, phir `fixed`, phir `retest`, phir `closed`. `fixed` aur `closed` ke beech `retest` hai. Us beech ko hataoge to closed bina check ke reh jayega.

Doosra table galat total ke bug ke liye severity aur priority ko alag karke dikhata hai.

| Bug ID | Symptom | Checkout Blocked? | Severity | Priority | Reason |
| :--- | :--- | :--- | :--- | :--- | :--- |
| BUG-101 | Galat fee total dikh raha hai | No | High | Medium | Total galat hai (bada impact), par checkout aaj chal raha hai |
| BUG-102 | Galat fee total aur pay button dead | Yes | High | High | Impact bhi bada hai aur checkout aaj ruk gaya |

Pehle row mein severity `High` hai kyunki total galat hai. Priority `Medium` hai kyunki checkout aaj chal raha hai, isliye yeh pehli fix nahi. Severity usse low nahi hoti. Dono columns alag hain taaki aap unhe ek rank na bana do.

Khud try karo. Wahi galat total aaj checkout ko rok deta hai. Severity kya rahegi, aur priority kya hogi?

:::answer
Severity high rahegi, kyunki fee phir bhi jhooth hai. Priority high ho jayegi, kyunki checkout aaj ruk gaya. Severity calendar se nahi hilti. Priority order hai, isliye blocker aate hi woh aage badhti hai.
:::

## Common mistakes

- Fixed ko closed bol dena, bina retest ke.
- Retest pe naya data le aana aur purana total chhoot jaana.
- Galat total ko low severity bolna sirf isliye ki checkout chal raha hai.
- High severity ko hamesha aaj ki pehli fix maan lena.
- Retest fail hone pe bhi closed likh dena.

## Summary

- **States.** Bug new, open, fixed, retest, closed se guzarta hai.
- **Retest.** Fixed closed nahi hota jab tak koi change ko check na kare.
- **Severity.** Yeh batati hai bug kitna bura hai. Galat total high hai.
- **Priority.** Yeh batati hai fix kab aayegi. Checkout aaj chale to medium ho sakti hai.
- **Retest loop.** Agar retest fail ho to bug `closed` nahi hota, wapas `open` jaata hai.

Agla chapter Bug Report hai. Wahan note aisa hoga ki doosra insaan use dobara chala sake.

## Practice

1. Developer ne change de diya aur aapne abhi chalaaya nahi. State fixed hai ya closed?

:::answer
State fixed hai. Closed tab hota hai jab retest wahi steps pe expected dekhe. Change aana aur change ka check alag hain. Beech ki retest hataoge to closed andaza ban jayega.
:::

2. Galat total checkout ko aaj nahi rokta. Severity aur priority kya likhoge?

:::answer
Severity high, kyunki fee jhooth hai. Priority medium, kyunki checkout aaj chal raha hai aur blocker pehle aayega. Dono ek number nahi hain. Kal yahi total blocker bane to priority badal sakti hai, severity nahi.
:::

## Interview Q&A

:::qa
Bug kis order mein states se guzarta hai?
---
Path new, open, fixed, retest, closed hai. New pe note hai. Open pe koi kaam dekh raha hai. Fixed pe change aa gaya hai. Retest us change ko check karta hai. Closed tab hota hai jab woh check expected se mile. Fixed ke baad seedha closed mat bolo.
:::

:::qa
Fixed aur closed alag kyun hain?
---
Fixed ka matlab change aa gaya. Closed ka matlab retest ne expected dekha. Change rule ko miss kar sakta hai, isliye beech mein check zaroori hai. Retest fail ho to closed mat likho. Wahi symptom phir dikhe to wahi bug zinda hai.
:::

:::qa
Severity aur priority mein farq kya hai?
---
Severity batati hai bug kitna bura hai. Priority batati hai use kab theek karna hai. Galat total high severity hai kyunki fee jhooth hai. Checkout aaj chale to priority medium ho sakti hai. Severity calendar se nahi hilti. Priority aaj ke blocker se hil sakti hai.
:::

:::qa
Retest pe data kyun nahi badalte?
---
Expected wahi hota hai jo bug note mein tha. Naya data doosra rule chhu sakta hai aur purana total chhoot sakta hai. Wahi steps, wahi data, nayi build. Data badla ho to aap alag case chala rahe ho, retest nahi.
:::
