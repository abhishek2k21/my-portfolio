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

REST ke baad log turant GraphQL ya gRPC bol dete hain. Bina yeh kahe ki client kaun hai. Interviewer yeh sunna chahta hai ki browser, phone, aur andar ki service alag contract maangte hain. Asli job mein public desk JSON deti hai. Kyunki har client use padh sakta hai. Do services ke beech chhota binary call sasta ho sakta hai. Yeh chapter company ka traffic nahi maanta. Lesson assumption yeh hai. Ek user card 400 bytes JSON hai. Phone ko usme se 80 bytes chahiye. Baaki 320 bytes us screen pe waste hain.

## Definition

API style yeh faisla hai ki bytes ka shape kaun likhta hai. REST resource aur verb hai. gRPC ek method ka typed call hai. GraphQL ek query hai jisme client fields chunta hai.

Teenon ek hi sawal ka alag jawab hain. Kaun client hai. Public client ko URL, status, aur JSON chahiye. Andar ki do services ek method ka naam share kar sakti hain. Kai screens ek hi data ko alag fields mein kaatti hain.

Chhota hisaab yeh hai. 400 byte card mein se 80 byte kaam ke hain. REST 400 bhejta hai. GraphQL 80 bhej sakta hai. Farq 320 bytes ek call pe hai. Yeh lesson assumption hai. Card ka size badlo to farq badlega.

## How it works

### REST bahar

Public path `/cards/1` JSON deta hai. Status code alag se batata hai ki card mila ya nahi. Browser, curl, aur ek naya client bina code generate kiye padh sakte hain. Cache aur proxy URL dekh kar samajh jaate hain. Yeh sasta nahi hai jab response mota ho.

Lesson card 400 bytes hai. Agar screen sirf naam aur fee dikhati hai, 80 bytes kaafi hain. 320 bytes har request pe bekaar jaate hain. Sau aisi screens pe 32000 extra bytes hain. 100 guna 320 hai 32000. Yeh live graph nahi hai. Yeh assumption hai taaki aap size badal kar phir guna kar sako.

REST tab theek hai jab resource stable ho aur clients alag hon. Version path ya header se chalti hai. Ek naya field purane client ko nahi todta agar woh extra field ignore kare. Ek naya required field purane client ko tod deta hai.

### gRPC andar

Do services jo aap khud likhte ho ek method share kar sakti hain. `GetCard(id)`. Contract file se code banta hai. Payload binary hota hai. JSON se chhota. Browser use seedha nahi bolta. Timeout aur retry yahi call pe lagte hain. Public internet pe gRPC tab tak mat kholo jab tak ek gateway use JSON mein na badle. Andar, jahan dono taraf ka code aapke paas hai, typed call galat field jaldi pakadta hai.

Andar ki service REST bhi ho sakti hai. Agar calls kam hon aur JSON padhna debug mein sasta ho. gRPC tab jeetta hai jab calls bahut hon aur contract dono taraf generate ho. Yeh chapter andar ko gRPC ke liye rokta nahi. Woh choice load aur team pe hai. Public edge phir bhi REST ya gateway pe JSON reh sakta hai.

### GraphQL jab shape client ki hai

Phone aur web ek hi card ko alag kaatte hain. GraphQL ek endpoint pe query leta hai aur wahi fields lautata hai. 400 mein se 80 bhejna is lesson ka fayda hai. Nuksan yeh hai ki cache URL se nahi banti. Kyunki har query alag ho sakti hai. Ek gehri query database ko kai jagah chhoo sakti hai. Isliye depth limit aur time limit chahiye. Bina unke ek client aisi query likh sakta hai jo origin ko thaka de.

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
