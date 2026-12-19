---
title: "SDLC and STLC"
slug: sdlc-stlc
section: testing-basics
description: "SDLC product banata hai aur STLC us build ko check karta hai. Entry se check shuru hota hai, exit se rukta hai."
tags: ["sdlc", "stlc", "entry", "exit"]
code: none
template: concept
---

## Why it matters

Product users tak tab pahunchta hai jab banane ka order clear ho. Check tab sach hota hai jab pata ho ki woh shuru ho sakta hai aur ruk sakta hai. Sirf code likh dena SDLC nahi hai. Sirf ek screen khol dena STLC nahi hai. Interviewer phases, entry, aur exit alag-alag poochta hai. Asli job mein release ka faisla us line pe tikta hai jo kehti hai check shuru hua aur ab ruk sakta hai.

## Definition

SDLC woh raasta hai jisse product banta hai. STLC woh raasta hai jisse us build ko check kiya jata hai. English mein pehle ko Software Development Life Cycle kehte hain aur dusre ko Software Testing Life Cycle. Dono saath chalte hain. Banane wala raasta requirement se release tak jaata hai. Check wala raasta usi build pe sawal poochta hai.

Entry ka matlab hai check shuru ho sakta hai. Exit ka matlab hai check ruk sakta hai. Chhota example: build ready hai, isliye entry `build-ready` hai. Koi open blocker nahi bacha, isliye exit `no-open-blocker` hai. Yeh do lines check ka shuru aur check ka ant hain.

## How it works

### Banane ka order

Product ek line mein isliye chalta hai kyunki har phase agle phase ko ek clear cheez deta hai. Requirement batati hai user kya maangta hai. Design screen aur data ka shape batati hai. Code us shape ko program banata hai. Test us program ko check karta hai. Release users ko woh build deta hai. Maintain baad ke changes sambhalta hai. Sirf code ko poora SDLC bolne se design aur release gayab ho jaate hain. Phir cases us need pe bante hain jo kisi ne likhi hi nahi. Galat order check ko late shuru karta hai. Galat requirement pehle din pakdi ja sakti thi.

Example table poora cycle nahi dikhata. Woh sirf code, phir test, phir release dikhata hai. Code pehle hai kyunki check ko ek build chahiye. Test beech mein hai kyunki bina check ke release andaza reh jaata hai. Release aakhir mein hai. Requirement aur design isse pehle ho chuke hote hain.

### Check ka apna cycle

STLC development ki copy nahi hai. Yeh checks ka cycle hai. Analysis requirement ko aise statements mein todta hai jinpe pass ya fail bola ja sake. Planning is round ka andar aur bahar likhti hai. Design steps, data, aur expected result likhta hai. Environment build aur demo account taiyar karta hai. Execution actual result likhta hai. Closure likhta hai kya pass hua, kya fail hua, aur kahan haath nahi laga. Bina closure ke agla release purani baat bhool jaata hai.

Test SDLC ke andar ek phase hai. STLC us ek phase se bada hai, kyunki analysis requirement ke din shuru ho sakta hai. Code complete ka wait zaroori nahi. Dono cycles ko ek naam dene se team yeh samajh baithti hai ki testing sirf code ke baad aati hai. Banane ka sawal yeh hai ki product kaise banega. Check ka sawal yeh hai ki is build pe kaun sa check chalega aur kab rukega.

### Entry aur exit

Entry woh haan hai jispe check shuru karna allowed hota hai. Model ki line `entry:build-ready` hai. Build ready na ho to product fail nahi hota. Check shuru hi nahi hota. Adhoori build pe red result galat signal hai, kyunki product ne rule nahi toda aur build aap tak pahunchi hi nahi. Entry ek haan-naa line hai, lambi kahani nahi. Haan pe run shuru karo. Naa pe ruk jao aur kami ka naam lo, jaise build id gayab hai ya demo user login nahi karta.

Exit woh haan hai jispe round ruk sakta hai. Model `exit:no-open-blocker` print karta hai. Matlab koi open bug is release ko nahi rok raha. Exit yeh promise nahi hai ki bug zero hain. Yeh kehta hai ki jis scope pe team ne haan ki thi, uske checks ho chuke hain, aur blocker ab open nahi hai. Blocker open ho to exit nahi milti. Release ka faisla tab doosre log lete hain. Aap fact likhte ho, apni raay nahi.

Entry aage badhne ki permission hai. Exit rukne ki permission hai. Dono missing hon to green screen release lag sakti hai, chahe ek rule check hua hi na ho. `build-ready` shuru hai. `no-open-blocker` ant hai.

| | SDLC | STLC |
| --- | --- | --- |
| Kya hai | Product banane ka raasta | Us build ko check karne ka raasta |
| Syntax | `code` phir `test` phir `release` | `entry:build-ready` aur `exit:no-open-blocker` |
| Kab use karo | Jab sawal yeh ho ki product kaise banta hai | Jab sawal yeh ho ki check kab shuru hota hai aur kab rukta hai |
| Speed ya memory | Poora product life, kai phases | Check ka cycle, usi build ke saath |
| Common pitfall | Sirf code ko poora cycle samajh lena | Entry ke bina red result ko product ka fail bol dena |

Banane ka sawal ho to SDLC chuno, aur check ka sawal ho to STLC chuno, kyunki dono alag kaam karte hain.

## Example

Pehla table teen phases ko us order mein dikhata hai jisme build aage badhti hai.

| Step | Phase | Cycle | Purpose |
| :--- | :--- | :--- | :--- |
| 1 | `Code` | SDLC | Feature ya fix ki build banana |
| 2 | `Test` | SDLC / STLC | Us build ko rules ke khilaaf check karna |
| 3 | `Release` | SDLC | Verified build ko users tak bhejna |

Pehla step `Code` hai, kyunki check se pehle ek build chahiye. Doosra `Test` hai. Teesri `Release` hai. Requirement is chhote table mein nahi hai, par woh code se pehle hi aati hai. Yeh teen shabd poora SDLC nahi hain; yeh woh hissa hain jahan fresher order ulta kar deta hai.

Doosra table STLC ke entry aur exit gates dikhata hai.

| Gate | Condition | Status Required | Action if Not Met |
| :--- | :--- | :--- | :--- |
| `Entry` | Build ready ho aur test data taiyaar ho | `build-ready` | Testing shuru mat karo, build ka wait karo |
| `Exit` | Koi critical/blocker bug open na ho | `no-open-blocker` | Release sign-off roko, fix ke baad retest karo |

Pehli row kehti hai check shuru ho sakta hai jab build ready ho. Doosri row kehti hai check ruk sakta hai jab koi open blocker nahi hai. Dono gates alag hain taaki aap shuru aur ant ke rules ko ek na bana do.

Khud try karo. Build ready nahi hai aur ek blocker ab bhi open hai. Entry ki line kya honi chahiye, aur exit milni chahiye ya nahi?

:::answer
Entry `build-ready` nahi milti, isliye check shuru nahi hota. Exit bhi nahi milti, kyunki blocker open hai. Product ko fail tab bolo jab check chal chuka ho aur rule toota ho. Yahan check shuru hi nahi hua. Dono lines alag facts hain.
:::

## Common mistakes

- SDLC ko sirf coding bol dena, aur design aur release ko order se hata dena.
- STLC ko code ke baad ka chhota phase samajhna, jabki analysis requirement ke din shuru ho sakta hai.
- Entry missing ho to bhi result ko product ka fail likh dena.
- Exit ko yeh promise samajhna ki product mein koi bug nahi bacha.
- Entry aur exit ko ek hi line mein ghol dena, taaki shuru aur ant ka farq mit jaye.

## Summary

- **Do cycles.** SDLC product banata hai, aur STLC us build ko check karta hai.
- **Order.** Build ka seedha order `code`, phir `test`, phir `release` hai.
- **Entry.** Check tab shuru hota hai jab build ready ho.
- **Exit.** Check tab rukta hai jab koi open blocker na bache.
- **Gate discipline.** Entry na mile to fail mat likho; test round shuru hi mat karo.

Agla chapter Test Levels hai. Wahan aap dekhenge ki check kitna chauda hai.

## Practice

1. SDLC aur STLC ka farq ek fresher ko kaise samjhaoge?

:::answer
SDLC product banane ka raasta hai, requirement se release tak. STLC us build ko check karne ka raasta hai, analysis se closure tak. Test SDLC ke andar ek phase hai, poora STLC nahi. Entry aur exit STLC ke shuru aur ant hain, banane ke phases nahi.
:::

2. Build ready nahi hai. Aap result ko fail likhoge ya rukoge, aur kyun?

:::answer
Aap rukoge. Entry `build-ready` nahi mili, isliye check shuru hi nahi hota. Fail tab likhte hain jab product ne rule toda ho. Yahan product tak check pahuncha hi nahi. Exit ka sawal baad mein aata hai, jab run ho chuka ho aur blocker ki baat ho.
:::

## Interview Q&A

:::qa
Testing kab shuru honi chahiye?
---
Testing analysis se shuru hoti hai, jis din requirement likhi ja rahi hoti hai. Aap usi din yeh dekhte ho ki kaun si line pass ya fail bol sakti hai. Code complete ka wait STLC ko ek chhote phase mein sikoḍ deta hai. Execution baad mein hota hai, jab entry milti hai.
:::

:::qa
Entry aur exit mein farq kya hai?
---
Entry woh haan hai jispe check shuru karna allowed hota hai. Is lesson mein woh `build-ready` hai. Exit woh haan hai jispe round rokna allowed hota hai. Is lesson mein woh `no-open-blocker` hai. Exit yeh nahi kehta ki product mein koi bug nahi hai. Woh kehta hai is scope ka blocker open nahi bacha.
:::

:::qa
SDLC ke phases ko aap kis order mein bolte ho?
---
Requirement aur design code se pehle aate hain. Phir code aata hai, phir test, phir release, aur uske baad maintain. Example table code, test, aur release dikhata hai, kyunki yahi woh teen hain jinhe log ulta kar dete hain. Poora cycle un teen shabdon se lamba hai.
:::

:::qa
Exit miss ho to release ka faisla kaun karta hai?
---
Aap fact likhte ho ki open blocker ab bhi hai, isliye exit nahi mili. Release ka haan ya naa us fact ke baad alag log lete hain. Aap apni raay ko fact ki jagah nahi rakhte. Report mein scope, checks, aur blocker ka naam hota hai.
:::
