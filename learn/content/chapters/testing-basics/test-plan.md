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

Cases ki lambi list yeh nahi kehti ki payments is round mein hain ya nahi. Log maan lete hain jo list mein nahi woh bhi check ho gaya. Ek page andar, bahar, risk, environment, aur rukne ki line likhta hai. Interviewer scope aur exit ek saans mein maangta hai. Asli job mein login is round mein hai aur payments bahar hain, yeh tabhi sach hai jab dono lines likhi hon.

## Definition

Test plan ek page hai jo kehta hai is round mein kya check hoga, kya nahi hoga, risk kya hai, environment kaun sa hai, aur aap kab rukoge. English mein ise test plan kehte hain. Yeh cases ka dher nahi hai. Cases alag list hain. Plan unka faisla hai.

Chhota example: `scope:login` andar hai. `out:payments` bahar hai. Risk yeh hai ki password rule galat ho. Environment lesson build aur demo user hai. Exit `no-open-blocker` hai. Paanch lines, paanch faisle.

## How it works

### Andar aur bahar

Scope verbs se likho, vague naam se nahi. Is round mein login check hoga: page khule, demo user andar aaye, galat password bahar rahe. Itna ek line mein bola ja sake. Payments is round mein nahi. Bahar likhna sharm ki baat nahi hai. Bahar wali line plan ka sabse useful hissa ho sakti hai. Sirf andar likhoge to log payments ko bhi cover maan lenge. Closure mein wahi bahar wali line wapas aati hai. Plan mein payments bahar hon aur report mein payments cover dikhen to plan jhootha ho gaya.

Bahar ka reason bhi ek line hai. Is lesson mein payments isliye bahar hain kyunki unka result har run pe naya ho sakta hai aur is page ka time login pe hai. Reason likhe bina "baad mein" khali shabd hai. Owner ka naam ho to likho kaun agle round mein payments uthayega. Naam na ho to likho owner missing hai. Chhupana baad mein mushkil banata hai, kyunki team sochti hai aapne haath laga liya.

### Risk aur environment

Risk ek concrete line hai, "login risky" nahi. Lesson risk: galat password sahi user ko andar kar de. Yeh line case ban sakti hai. "Risky" case nahi banta, kyunki expected result nahi niklta. Risk scope ke andar hona chahiye. Payments ka risk is page pe nahi, kyunki payments bahar hain. Bahar ke risk ko andar ka kaam mat banao.

Environment woh jagah hai jahan run hoga. Lesson build, demo user, aur wahi password note jo shared secret mein hai, chat mein nahi. Live payment is environment mein nahi hai, kyunki payments scope se bahar hain. Environment likhe bina do log do builds pe chala sakte hain aur alag result ko product ka bug maan sakte hain. Build id plan pe ho to baad ki report usi se milti hai. Id na ho to aap yaad pe depend karte ho, aur yaad release ka record nahi hai. Demo user ka naam likho, password mat likho. Password shared secret mein rehta hai. Plan pe sirf itna ho ki access hai ya missing hai.

Plan ko cases se isliye alag rakho kyunki case yeh batata hai ek behaviour kaise dikhega, aur plan yeh batata hai is round mein kaun sa behaviour aayega hi nahi. Payments ka ek bhi case is page pe mat likho. Use bahar ki line mein rakho. Andar ke login cases plan ke neeche alag list mein reh sakte hain. List lambi ho to bhi plan ek page ka rehta hai. Page ka faisla badle to scope badla, list apne aap nahi. Is farq se pehla jawab paanch lines hota hai, das pages nahi. Login ke cases us list mein tab aate hain jab yeh paanch lines likh chuki hon.

### Kab rukna hai

Exit woh line hai jispe round rukta hai. Model `exit:no-open-blocker` print karta hai. Yeh wahi stop hai jo pehle chapter mein check ke ant pe thi. Plan use isliye dobara likhta hai taaki execution ke din koi naya rule na ghadhe. Blocker open ho to rukna allowed nahi. Cases khatam ho gaye hon aur blocker open ho to bhi exit nahi milti. Plan yeh promise nahi karta ki bug zero hain. Woh kehta hai is scope ka blocker open nahi bacha.

Plan ek page pe isliye rehta hai kyunki paanch faisle ek nazar mein dikhne chahiye. Das pages mein scope ek line mein nahi milta. Cases ki file alag reh sakti hai. Plan un cases ka dher nahi hai. Dher yeh nahi batata kya bahar hai, kaun sa risk pehle hai, kaun si build hai, aur kab rukna hai. Interview mein pehla jawab wahi paanch lines hain. Lambi kahani uske baad aati hai, unki jagah nahi.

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
