---
title: gRPC aur GraphQL
slug: api-styles
section: system-design
description: REST bahar ka default hai. gRPC andar ke calls ke liye hai. GraphQL tab hai jab client khud fields chune.
tags: [rest, grpc, graphql]
template: concept
code: none
---

## Why it matters

REST ke baad log turant GraphQL ya gRPC bol dete hain, bina yeh bataye ki client kaun hai. Interviewer yeh sunna chahta hai ki browser, mobile phone, aur ek internal service alag-alag contract maangte hain. Asli job mein public API JSON return karti hai taaki har client use aasaani se padh sake, jabki do internal services ke beech chhota binary call kaafi sasta aur fast ho sakta hai. Yeh chapter kisi company ka real traffic assume nahi karta—lesson assumption yeh hai ki ek user card 400 bytes ka JSON hai, phone ko usmein se sirf 80 bytes chahiye, aur baaki 320 bytes us screen par waste hain.

## Definition

API style choose karne ka matlab yeh decide karna hai ki wire par jaane wale bytes ka shape kaun control karega: REST mein resource aur verb hota hai, gRPC mein kisi ek method ka typed call hota hai, aur GraphQL mein client khud query bhejkar apne pasand ke fields chunta hai.

Yeh teenon ek hi sawal ke alag jawab hain: client kaun hai? Public client ko URL, status code, aur JSON chahiye hota hai, jabki aapki hi do internal services ek method ka naam share kar sakti hain, aur alag-alag UI screens ek hi data ko alag fields mein slice karti hain.

Chhota sa hisaab dekho: 400-byte card mein se sirf 80 bytes kaam ke hain. REST poore 400 bytes bhejta hai, jabki GraphQL sirf 80 bytes bhej sakta hai—yani ek call par 320 bytes ka farq. Yeh ek lesson assumption hai; card ka size badloge to yeh farq bhi badal jayega.

## How it works

### REST bahar

Public path `/cards/1` JSON return karta hai aur status code alag se batata hai ki card mila ya nahi. Browser, `curl`, aur koi bhi naya client bina code generate kiye ise padh sakta hai, aur cache ya proxy sirf URL dekh kar request ko samajh lete hain. Iska downside tab dikhta hai jab response payload kaafi bada ho jaaye.

Hamare lesson model mein card 400 bytes ka hai. Agar screen ko sirf naam aur fee dikhani hai to 80 bytes kaafi hain, matlab har request par 320 bytes waste ho rahe hain. 100 aisi requests par yeh 32,000 extra bytes ban jaate hain (`100 × 320 = 32,000`). Yeh koi live benchmark nahi hai, balki ek assumption hai taaki aap size badal kar khud calculate kar sako.

REST tab sabse sahi rehta hai jab resource stable ho aur clients alag-alag hon. Versioning path ya header se handle hoti hai, aur ek naya optional field purane client ko nahi todta jab tak woh extra fields ko ignore kare—lekin naya required field purane client ko tod sakta hai.

### gRPC andar

Do internal services jo aap khud likhte ho, ek method share kar sakti hain jaise `GetCard(id)`, jismein contract file se dono taraf ka code generate hota hai. Kyunki payload binary hota hai, woh JSON se kaafi chhota hota hai, aur timeout ya retry seedhe isi RPC call par lagte hain. Browser gRPC ko seedha nahi samajhta, isliye public internet par gRPC tab tak mat kholo jab tak ek gateway use JSON mein convert na kare. Andar, jahan dono sides ka code aapke paas hai, typed call galat field ko compile time par hi jaldi pakad leta hai.

Internal service REST bhi reh sakti hai agar calls kam hon aur debugging ke liye JSON padhna aasaan lage. gRPC tab jeetta hai jab call volume bahut zyada ho aur dono taraf contract generate ho raha ho. Yeh chapter andar ki har service ko gRPC par lock nahi karta—yeh choice load aur team par depend karti hai—aur public edge par ab bhi REST ya gateway ke zariye JSON reh sakta hai.

### GraphQL jab shape client ki hai

Phone aur web ek hi card ko alag-alag tarike se cut karte hain. GraphQL ek hi endpoint par query leta hai aur sirf maange gaye fields return karta hai. 400 mein se 80 bytes bhejna is lesson ka main fayda hai. Iska cost yeh hai ki cache ab URL ke basis par key nahi kar sakta kyunki har query alag ho sakti hai, aur ek deep query database ko kai jagah hit kar sakti hai. Isliye aapko depth limit aur time limit lagani padti hai, warna ek hi client aisi query bhej sakta hai jo origin ko overload kar de.

| | REST | gRPC | GraphQL |
| --- | --- | --- | --- |
| Kya hai | Resource aur verb | Typed method | Client ki query |
| Syntax | GET `/cards/1` | `GetCard` | `{ card { name fee } }` |
| Kab use karo | Public clients | Andar ki do services | Kai screens, alag fields |
| Speed ya memory | 400 byte JSON, is lesson mein | Chhota binary | 80 byte jab client kaate |
| Common pitfall | Mota response | Browser ko seedha dena | Query ki gehrai na rokna |

Kaun sa chunoon? Bahar REST. Andar gRPC jab dono services aapki hon. GraphQL tab jab ek hi data kai screens ko alag shape mein chahiye, aur aap query ki gehrai rok sako. Teenon ek saath har endpoint pe mat lagao. Agar screens ek jaise fields maangen, REST simple rehta hai.

## Example

Ek card, do clients. Phone ko naam aur fee chahiye. Web ko poora card chahiye.

Lesson card 400 bytes hai. Phone ke fields 80 bytes hain. REST har phone call pe 400 bhejta hai. GraphQL 80 bhej sakta hai. Farq 320 bytes ek call pe hai. 100 phone calls pe 32000 bytes extra REST pe jaate hain. Yeh measurement nahi hai. Inputs badlo to farq badlega. Pehle 400 bolo. Phir 80 ghatao. Phir 100 se guna karo.

gRPC isi card ko binary mein bhej sakta hai. Phone us contract ko tabhi jaanta hai jab aap code generate karo. Public poster wale client ke liye yeh bhaari hai. Andar ki fee service aur card service ke beech yeh theek hai. Browser ko seedha binary mat do.

Try it yourself. Agar phone ko 80 ki jagah 200 bytes chahiye, ek call pe kitne bytes waste rehte hain REST pe?

:::answer
400 minus 200 is 200 bytes. Pehle wala 320 is naye input pe galat hai. REST ab bhi poora card bhejta hai. GraphQL 200 bhej sakta hai agar query wahi fields maange.
:::

## Common mistakes

- GraphQL ko har public API ka replacement kehna. Kai screens alag fields maangen tab yeh kaam aata hai.
- gRPC seedha browser pe khol dena. Browser binary contract seedha nahi bolta.
- 32000 bytes ko kisi app ka naapa hua bill kehna. Woh 100 guna 320 hai.
- Query ki depth na rokna. Ek gehri query origin ko thaka deti hai.
- REST response mein naya required field jod dena, purane client ko tod dena.
- Teen styles ek endpoint pe mila dena. Har client ka contract alag hai.

## Summary

- REST public card ka JSON hai. Is lesson mein woh 400 bytes hai. URL aur status bina generated code ke padhe jaate hain.
- Phone ko 80 chahiye, isliye 320 extra hain. Sau calls pe 32000 extra bytes REST pe jaate hain.
- gRPC andar ki do services ke liye typed call hai. `GetCard` browser ke liye seedha nahi hai.
- GraphQL client fields chunta hai, aur gehrai rokni padti hai. 400 mein se 80 bhejna fayda hai.
- 400 aur 80 lesson inputs hain. Phone ko 200 chahiye to waste 200 hai, 320 nahi. Unhe badlo to farq badlega.

Agla chapter gehri page ko offset aur cursor se alag karega. Yahan abhi card ka size hai, list ki gehrai nahi.

## Practice

1. Phone ko 80 bytes chahiye aur REST 400 bhejta hai. Ek call pe extra kitne hain?

:::answer
320 bytes. 400 minus 80. Yeh lesson assumption hai, kisi app ka capture nahi. Sau calls pe 32000 extra bytes hote hain. 100 guna 320 hai 32000.
:::

2. gRPC public poster pe kyun nahi?

:::answer
Client ko generated code chahiye aur binary contract chahiye. Browser aur ek naya partner use seedha nahi padhte. Gateway JSON de sakta hai. Andar ki do services gRPC rakh sakti hain. `GetCard` un dono ke beech theek hai.
:::

## Interview Q&A

:::qa
REST, gRPC, aur GraphQL mein se pehla choice kaun sa hai?
---
Public clients ke liye REST, kyunki URL, status, aur JSON bina generated code ke padhe jaate hain. gRPC tab jab dono taraf ki service aapki ho aur payload chhota chahiye. GraphQL tab jab kai screens ek hi data ko alag fields mein kaaten. Is lesson mein card 400 bytes hai aur phone ko 80 chahiye, isliye GraphQL 320 bachata hai. Yeh number assumption hai.
:::

:::qa
GraphQL sasta kab nahi hota?
---
Jab query gehri ho aur ek request kai tables chhue. Client shape chunta hai, server ka kharcha chhup sakta hai. Depth limit aur time limit ke bina ek query origin ko thaka deti hai. Cache bhi mushkil hai, kyunki URL stable nahi rehta. Agar screens ek jaise fields maangen, REST simple rehta hai. 80 byte ka fayda gehri query ka kharcha nahi mitaata.
:::

:::qa
32000 bytes ko production bill kyun nahi kehte?
---
Woh 100 calls guna 320 hai, aur 320 khud 400 minus 80 hai. Teeno inputs lesson mein likhe hain. Asli app ka card size alag hoga. Interview mein pehle inputs bolo, phir subtract, phir multiply. Jo 32000 yaad karke aaye, agla size pe galat hoga. Phone ko 200 chahiye to waste 200 hai, aur sau calls ka yog badal jaata hai.
:::

:::qa
Andar ki service REST kyun ho sakti hai phir bhi?
---
Agar calls kam hon aur JSON padhna debug mein sasta ho. gRPC tab jeetta hai jab calls bahut hon aur contract dono taraf generate ho. Yeh chapter andar ko gRPC ke liye rokta nahi. Woh choice load aur team pe hai. Public edge phir bhi REST ya gateway pe JSON reh sakta hai. Browser ko seedha `GetCard` mat do.
:::
