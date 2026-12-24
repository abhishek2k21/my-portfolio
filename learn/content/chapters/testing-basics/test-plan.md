---
title: "Test Plan"
slug: test-plan
section: testing-basics
description: "Test plan ek page hai. Woh kehta hai kya check hoga, kya nahi, risk kya hai, environment kaun sa hai, aur rukna kab hai."
tags: ["test-plan", "scope", "exit"]
code: none
template: concept
---

## Why it matters

Test cases ki lambi list yeh nahi batati ki payments is round mein shamil hain ya nahi—log aksar maan lete hain ki jo list mein nahi hai woh bhi kisi tarah check ho gaya hoga. Ek page ka test plan saaf likhta hai ki kya andar hai, kya bahar hai, risk kya hai, environment kaun sa hai, aur testing kab rukegi. Interviews mein scope aur exit ek saath poochhe jaate hain, kyunki asli job mein "login andar hai aur payments bahar" tabhi pakka hota hai jab dono lines likhi hon.

## Definition

Test plan ek chhota ek-page ka decision document hai jo batata hai ki is round mein kya test hoga, kya nahi hoga, main risks kya hain, environment kaun sa hai, aur testing kab rukegi. Yeh test cases ka dher nahi hai—detailed cases alag list mein rehte hain, jabki plan is round ke faisle record karta hai.

Chhota example: `scope:login` andar hai, `out:payments` bahar hai, risk yeh hai ki galat password rule kisi ko login na kar de, environment staging build aur demo user hai, aur exit `no-open-blocker` hai. Paanch saaf lines, paanch pakke faisle.

## How it works

### Andar aur bahar

Scope ko vague naam dene ki jagah clear actions se likho—jaise "is round mein login check hoga: page khule, demo user login kare, aur galat password block rahe." Yeh batana ki payments scope se bahar hain utna hi zaroori hai jitna andar wale items likhna; agar aap sirf andar ki cheezein likhoge to baaki log payments ko bhi covered maan lenge aur closure report mein contradiction aa jayega.

Har out-of-scope item ke saath ek line ka reason zaroor likho—jaise "payments bahar hain kyunki is build mein payment gateway connected nahi hai aur is round ka time login pe hai." Bina wajah "baad mein" likhna khali shabd hai; agar agle round ka owner tay hai to naam likho, aur nahi hai to likho ki owner missing hai.

### Risk aur environment

Risk ko "login risky hai" jaisi vague line ki jagah ek concrete scenario ki tarah likho, jaise "galat password sahi user ko login na kar de"—kyunki isi se seedha test case nikalta hai. Risks ko hamesha apne scope ke andar rakho; kyunki payments bahar hain, payments ka risk is page pe nahi aayega.

Environment mein exact details likho: build ID (jaise staging `v1.4`), demo user ka naam, aur password kahan rakha hai (shared secret mein, kabhi chat ya plan mein paste nahi). Build ID likhe bina do log alag builds chala kar environment ke farq ko product bug samajh baithenge.

Plan ko test cases ke dher se alag rakho: test case batata hai ek behaviour kaise chalega, jabki plan tay karta hai ki is round mein kaun se behaviours aayenge hi nahi. Neeche login cases ki list lambi ho sakti hai, par plan ek hi saaf page ka rehta hai.

### Kab rukna hai

Exit line tay karti hai ki yeh round kab ruk sakta hai—yahan `exit:no-open-blocker`. Plan mein ise pehle se likh dene se release wale din koi naya rule nahi ghadh sakta. Agar saare test cases chal chuke hon par koi blocker bug abhi bhi open ho, to exit poori nahi hui aur rukna allowed nahi hai. Exit yeh promise nahi karta ki zero bugs hain; yeh sirf itna kehta hai ki is scope mein koi blocker open nahi bacha.

Plan ko ek page ka rakhne se paanchon faisle ek nazar mein dikh jaate hain, jabki das page ka document ya cases ka dher kabhi nahi batata ki kya bahar hai, kaun sa risk pehle hai, kaun si build hai, aur kab rukna hai.

| | Test plan | Pile of cases |
| --- | --- | --- |
| Kya hai | Ek page, paanch faisle | Cases ki lambi list |
| Syntax | `scope:login`, `out:payments`, `exit:no-open-blocker` | title, steps, expected, bar bar |
| Kab use karo | Round shuru hone se pehle | Jab har behaviour ka case likhna ho |
| Speed ya memory | Ek nazar, chhota | Lambi file, bahar chhup jaata hai |
| Common pitfall | Sirf andar likhna | List ko plan maan lena |

Round ka faisla chahiye to test plan chuno, kyunki bahar, risk, environment, aur exit ek page pe hain. Cases ki list tab chuno jab behaviour likhna ho, plan ki jagah nahi.

## Example

Pehla table ek test plan ka scope dikhata hai—kya andar hai aur kya bahar hai.

| Area | Scope Status | Reason |
| :--- | :--- | :--- |
| `Login` | In Scope | Is round mein login flow aur error rules check honge |
| `Payments` | Out of Scope | Payment gateway is build mein connected nahi hai |

Pehli row `Login` ko andar rakhti hai: is round mein login check hoga. Doosri row `Payments` ko bahar rakhti hai: payments is round mein nahi. Dono rows saath isliye hain taaki sirf andar wali line plan na bane. Payments ko chhupao ge to log use cover maan lenge.

Doosra table isi ek-page test plan ke baaki faisle aur `exit` gate dikhata hai.

| Plan Field | Decision |
| :--- | :--- |
| **Risk** | Galat password sahi user ko login na kar de |
| **Environment** | Lesson staging build `v1.4`, demo user account |
| **Entry** | Build deploy ho chuki ho aur demo user active ho |
| **Exit** | `no-open-blocker` (koi open blocker na bache) |

`no-open-blocker` ka matlab hai koi open blocker nahi bacha. Cases ki ginti is line mein nahi hai. Blocker open ho to yeh exit nahi milti, chahe login ke cases chal chuke hon. Yeh promise nahi ki bug zero hain; yeh is scope ka stop hai.

Khud try karo. Plan mein sirf `scope:login` hai, `out:payments` nahi. Reader payments ke baare mein kya maan lega?

:::answer
Reader maan lega ki payments bhi cover hain, kyunki bahar wali line gayab hai. `out:payments` likho aur ek line mein reason likho. Sirf andar wali line plan adhoora chhodti hai.
:::

## Common mistakes

- Cases ki list ko plan maan lena.
- Sirf andar likhna aur payments ko chhupa dena.
- Risk ko "login risky" likhna, bina concrete line ke.
- Environment aur build id khali chhod dena.
- Exit ko yeh promise banana ki bug zero hain.

## Summary

- **Ek page.** Test plan paanch faisle hai, cases ka dher nahi.
- **Scope.** Login andar hai. Payments bahar hain.
- **Risk.** Galat password sahi user ko andar kar de, yeh concrete line hai.
- **Environment.** Lesson build aur demo user. Live payment bahar hai.
- **Exit.** Round tab rukta hai jab koi open blocker na bache.

Agla chapter Manual Testing hai. Wahan ek insaan check chalayega, likhe hue steps se ya ek charter se.

## Practice

1. Login is round mein hai aur payments nahi. Plan ki kaun si do lines likhoge?

:::answer
`scope:login` aur `out:payments`. Bahar wali line ke saath ek reason likho. Sirf andar likhoge to payments cover maan li jayengi. Dono lines ek page pe rehti hain.
:::

2. Login ke saare cases chal gaye aur ek blocker open hai. Exit mili ya nahi?

:::answer
Exit nahi mili. `no-open-blocker` ka matlab blocker open nahi hai. Cases khatam hona alag fact hai. Exit bug zero ka promise nahi hai. Open blocker ko report mein naam do.
:::

## Interview Q&A

:::qa
Test plan cases ki list se alag kaise hai?
---
Plan ek page hai. Woh kehta hai kya check hoga, kya nahi, risk kya hai, environment kaun sa hai, aur kab rukna hai. Cases ki list har behaviour likhti hai. Woh yeh nahi kehti ki payments bahar hain. List ko plan mat kaho.
:::

:::qa
Out of scope kyun likhte hain?
---
Sirf andar likhoge to log baaki ko cover maan lenge. `out:payments` ek line mein kehti hai payments is round mein nahi. Reason bhi likho. Report mein wahi line wapas aati hai. Plan aur report alag bolen to plan jhootha hai.
:::

:::qa
Risk ki line kaisi honi chahiye?
---
Concrete, jaise galat password sahi user ko andar kar de. "Login risky" se expected result nahi nikalta. Risk scope ke andar hota hai. Payments bahar hain to unka risk is page ka kaam nahi. Ek line case ban sake, itna kaafi hai.
:::

:::qa
Exit plan mein kya karti hai?
---
Exit woh line hai jispe round rukta hai. Is lesson mein `no-open-blocker` hai. Cases chal chuke hon aur blocker open ho to exit nahi milti. Yeh bug zero ka promise nahi hai. Plan use isliye likhta hai taaki din ke beech naya stop na ghadha jaye.
:::
