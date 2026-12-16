---
title: "A Board"
slug: jira-board
section: agile
description: "Board pe card to do, in progress, in review, aur done se guzarta hai. Ek waqt pe ek card in progress. Jira ek product hai, idea nahi."
tags: ["board", "jira", "wip"]
code: none
template: concept
---

## Why it matters

Chhupi list mein yeh nahi dikhta ki card review mein atka hai ya abhi bana hi nahi. Ek insaan ke teen card in progress hon to koi card khatam nahi hota. Interviewer columns ke naam aur ek waqt pe ek card ka rule poochta hai. Asli job mein refund wala card tab tak in review rehta hai jab tak doosra insaan use padh na le, aur naya card tab tak pull nahi hota jab tak wahi ek card in progress ho.

## Definition

Board woh columns hain jo batati hain ki har card kahan hai. Aam columns To do, In progress, In review, aur Done hain. Jira ek product hai jo yahi board banata hai. English mein idea ko task board kehte hain. Product ka naam Jira hai. Wahi idea deewar pe kagaz se bhi chalta hai. Jira ke bina bhi board board rehta hai.

Chhota example: refund status To do se In progress mein aata hai. Ek hi card wahan hai. Review ke baad, check pass ho, to Done. Doosra card tab shuru hota hai jab pehla In progress se nikal chuka ho.

## How it works

### Char columns

To do mein woh cards hain jo shuru nahi hue. Upar wala card agla pull hai, kyunki backlog ordered hai. In progress mein koi bana raha hai. In review mein slice padhne ya try karne ke liye taiyar hai. Woh done nahi hai. Done tab hai jab acceptance check pass ho. Done ka matlab yeh nahi ki code push ho gaya. Done ka matlab yeh hai ki user try kar sake. Review ka column isliye alag hai kyunki "reader ka intezar" dikhna chahiye. Agar review chhupa ho, card kai din tak in progress dikhta hai, aur koi nahi jaanta ki kaam ruka hai padhne wale ki wajah se.

### Ek card in progress

Ek insaan ek waqt pe ek card In progress rakhta hai. Do adhoore card chhupa dete hain ki kaun sa atka hai. Wajah focus hai. Dimagh card badle to pehle card ki detail chhoot jati hai. Isliye limit ek hai. Column bhari ho to aap naya card pull nahi karte. Aap pehla khatam karte ho, ya review mein madad karte ho. Yeh rule isliye hai kyunki shuru kiya hua kaam, khatam kiye hue kaam se zyada, board ko dheema karta hai. Teen card ek saath se teeno late hote hain. Ek card se ek slice is hafte users tak pahunchta hai.

### Jira product hai, idea nahi

Jira wahi columns software mein rakhta hai. Login, filter, aur report uske extra hain. Extra idea nahi hain. Kagaz aur tape wali physical board wahi flow sikhati hai. Jira tab chuno jab team ek kamre mein nahi hai, kyunki kagaz ghar tak safar nahi karta. Kagaz tab chuno jab sab deewar dekh sakte hain. Dono pe columns same rehte hain. Galat yeh maan lena hai ki Jira kholte hi team Agile ho gayi. Private list Jira ke bahar chalu reh sakti hai. Jo kaam board pe nahi, woh kaam dikhta nahi, chahe tool mahanga ho.

### Card sach bolti hai

Card ko hilaana ek fact hai. Agar card Done kehti hai aur check fail hota hai, use wapas lao. Board tab jhoot bolta hai jab log busy dikhne ke liye card hilate hain. In review se Done tab hi, jab doosre insaan ne check chala liya ho. Khud ki file push karke Done likhna review ko chhupa deta hai. To do ka order product owner ka order hai. Koi bhi beech ka card isliye nahi uthata kyunki woh aasaan dikhta hai. Board har subah wahi sach dikhaye jo kal shaam ko tha, warna standup blocker dhundh hi nahi paati.

| | Physical board | Jira |
| --- | --- | --- |
| Kya hai | Deewar pe columns aur kagaz ke card | Wahi columns ek product mein |
| Syntax | Tape, card, char columns | Login, wahi char columns, filter |
| Kab use karo | Jab sab ek deewar dekh sakein | Jab team ek kamre mein na ho |
| Speed ya memory | Kamre mein turant dikhta hai, ghar tak nahi jata | Ghar se dikhta hai, login ke peeche |
| Common pitfall | Card gir jaye ya koi photo na le | Private list chalu reh jaye aur board adhoora dikhe |

Woh board chuno jo sab dekh saken. Jira tab lo jab team ek deewar share nahi karti, kyunki chhupi list board nahi hoti. Columns dono pe same rakho.

## Example

Ek board neeche hai. Output se pehle guess karo: doosra card shuru karna hai ya nahi. Neeche ka text example output hai, live server nahi.

```text
To do: receipt
In progress: refund status
In review: empty
Done: empty
```

Neeche ka text example output hai, live server nahi.

```output
in progress: 1 card
pull receipt: no
next move: finish status or ask for review
```

Refund status already In progress hai. Receipt To do mein rehti hai. Doosra card ab pull nahi hota. Pehle status khatam karo, ya use In review mein daalo jab check ke liye taiyar ho. Done tab hai jab "Refund on the way" wali line pass ho. Kagaz ho ya Jira, yeh rule same hai.

Khud try karo. Card Done pe hai aur tester kehta hai line missing hai. Card kahan jana chahiye?

:::answer
Card Done se wapas aata hai, In progress ya In review mein. Done tab hai jab check pass ho. Push ho jana done nahi hai. Board tab sach bolta hai jab fail hui line wapas dikhe, busy dikhne ke liye Done pe na chipki rahe.
:::

## Common mistakes

- Ek insaan ke teen card In progress mein rakhna, isliye koi slice khatam na ho.
- Review ka column hata dena, taaki intezar in progress mein chhup jaye.
- Code push ko Done keh dena, check pass hue bina.
- Jira ko idea maan lena. Jira ek product hai. Board columns ka idea hai.
- Private list chalu rakhna aur board pe sirf woh card dikhana jo achhe lagen.

## Summary

- **Columns.** To do, In progress, In review, aur Done batate hain card kahan hai.
- **Ek card.** Ek insaan ek waqt pe ek card In progress rakhta hai.
- **Done.** Acceptance check pass ho. Sirf push done nahi hai.
- **Jira.** Ek board product hai. Idea deewar pe bhi chalta hai.
- **Sach.** Fail check pe card wapas aata hai. Busy dikhne ke liye Done nahi likhte.

Agla chapter Estimation and Bugs hai. Wahan points purane kaam se size compare karte hain, aur severity aur priority alag sawal hain.

## Practice

1. Aapke In progress mein refund status hai. Receipt bhi aasaan lagti hai. Kya pull karoge?

:::answer
Receipt ab pull nahi karoge. Ek waqt pe ek card In progress rehta hai. Pehle status khatam karo ya use review mein do. Do adhoore card chhupa dete hain ki kaun sa atka hai, aur is hafte koi slice users tak nahi pahunchta.
:::

2. Team Jira khol leti hai aur kehti hai ab woh Agile hai. Kaun si baat abhi bhi missing ho sakti hai?

:::answer
Columns ka sach. Private list bahar chal sakti hai, review chhup sakta hai, aur push ko Done kaha ja sakta hai. Jira product hai. Idea tab chalta hai jab ek card in progress ho, check pass pe hi Done ho, aur sab wahi board dekhein.
:::

## Interview Q&A

:::qa
Board ke char columns kya kehte hain?
---
To do woh cards hain jo shuru nahi hue, upar se ordered. In progress mein koi bana raha hai, ek insaan ek card. In review mein slice padhne ke liye taiyar hai, done nahi. Done tab hai jab acceptance check pass ho. Push akela Done nahi hai. Review alag isliye hai taaki intezar chhup na jaye.
:::

:::qa
Ek waqt pe ek card kyun?
---
Do adhoore card yeh chhupa dete hain ki kaun sa atka hai. Card badalne se pehli detail chhoot jati hai. Column bhari ho to naya pull nahi hota. Pehla khatam hota hai, ya review mein madad hoti hai. Ek card se ek slice is hafte users tak ja sakta hai. Teen card teeno ko late kar dete hain.
:::

:::qa
Jira aur board mein farak kya hai?
---
Board idea hai: columns jo card ki jagah dikhati hain. Jira ek product hai jo wahi columns software mein rakhta hai, login aur filter ke saath. Kagaz wali deewar wahi idea hai jab sab ek kamra share karen. Jira tab hai jab team door ho. Product khul jana Agile nahi hai. Private list phir bhi board ko jhoot bana sakti hai.
:::

:::qa
Card Done se wapas kyun aata hai?
---
Done ka matlab check pass hona hai. Tester bole ki status line missing hai, to card abhi Done nahi hai. Use In progress ya In review mein lao. Board tab jhoot bolta hai jab log busy dikhne ke liye card hilate hain. Subah wahi sach dikhna chahiye jo kal ka check kehta hai.
:::
