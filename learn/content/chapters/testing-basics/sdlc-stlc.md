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

Product users tak bharose ke saath tabhi pahunchta hai jab banane ka order clear ho, aur testing tabhi disciplined hoti hai jab aapko pata ho ki woh kab shuru ho sakti hai aur kab ruk sakti hai. Sirf code likh dena SDLC nahi hai, aur sirf ek screen khol kar dekh lena STLC nahi hai. Interviews mein phases, entry criteria, aur exit criteria alag-alag poochhe jaate hain—kyunki asli job mein release ka faisla is baat pe tikta hai ki testing ready build pe shuru hui aur exit gate poora kiya.

## Definition

**SDLC** (Software Development Life Cycle) woh poora process hai jisse product banta aur ship hota hai, jabki **STLC** (Software Testing Life Cycle) us build ko plan karke check karne ka process hai. Dono cycles aapas mein ladte nahi, balki saath chalte hain—ek software banata hai aur doosra usi build ki quality verify karta hai.

STLC mein **entry** batati hai ki testing kab shuru ho sakti hai (jaise `entry:build-ready`), aur **exit** batati hai ki testing kab ruk sakti hai (jaise `exit:no-open-blocker`).

## How it works

### Banane ka order

Product ek seedhe order mein isliye chalta hai kyunki har phase agle phase ko ek clear cheez hand over karta hai: requirement batati hai user ko kya chahiye, design screen aur data ka shape tay karta hai, code use program mein badalta hai, test us program ko verify karta hai, release build ko users tak pahunchata hai, aur maintenance aage ke changes sambhalta hai. Agar aap sirf coding ko poora SDLC maan lo, to design aur release gayab ho jaate hain aur galat requirement pehle din pakadne ke bajaye testing bilkul aakhir mein shuru hoti hai.

Example mein `code -> test -> release` ka chhota sequence isliye dikhaya gaya hai kyunki beginners aksar yahin order ulta karte hain: code pehle aata hai kyunki testing ke liye build chahiye, test beech mein kyunki bina check ke release sirf andaza hai, aur release sabse aakhir mein.

### Check ka apna cycle

STLC development ki copy nahi, balki testing ka apna poora cycle hai. Analysis requirement ko aise statements mein todta hai jinpe pass ya fail bola ja sake; planning tay karti hai ki is round mein kya check hoga aur kya nahi; design steps, data, aur expected result likhta hai; aur environment setup build aur demo accounts taiyaar karta hai. Uske baad execution actual results record karta hai, aur closure likhta hai ki kya pass hua, kya fail hua, aur kya chhoot gaya taaki agli release mein purani notes gayab na hon.

Chahe SDLC mein "Test" ek single phase ki tarah dikhe, STLC usse bada hota hai kyunki analysis requirement likhe jaane wale din hi shuru ho sakti hai—woh code complete hone ka intezaar nahi karti. Dono cycles ko ek hi naam dene se team yeh galatfehmi paal leti hai ki testing sirf code ke baad shuru hoti hai.

### Entry aur exit

Entry woh haan ya naa hai jo batati hai ki testing shuru ho sakti hai ya nahi, jaise `entry:build-ready`. Agar build abhi ready nahi hai to product fail nahi hua—bas testing shuru hi nahi hui. Adhoori build pe red result dikhana galat signal hai kyunki product ne koi rule nahi toda, build aap tak pahunchi hi nahi. Entry ko binary rakho: haan pe run shuru karo, aur naa pe ruk kar exact kami likho (jaise missing build ID ya demo user ka login na hona).

Exit woh haan ya naa hai jo batati hai ki yeh test round ruk sakta hai ya nahi, jaise `exit:no-open-blocker`. Exit ka matlab yeh nahi ki product mein zero bugs hain; iska matlab hai ki tay kiye gaye scope ke saare checks ho chuke hain aur koi blocker bug abhi open nahi hai. Agar blocker open hai to exit poori nahi hui, aur release ka faisla facts ke basis pe liya jaata hai.

Entry aage badhne ki permission hai aur exit rukne ki permission—bina `build-ready` aur `no-open-blocker` ke ek green screen bhi release jaisi lag sakti hai chahe zaroori rules check hi na hue hon.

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
