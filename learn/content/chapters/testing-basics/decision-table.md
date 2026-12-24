---
title: "Decision Tables"
slug: decision-table
section: testing-basics
description: "Decision table conditions aur har combination ka action likhti hai, taaki do haan-naa facts koi case na chhupayen."
tags: ["decision-table", "conditions", "actions"]
code: none
template: concept
---

## Why it matters

Do yes/no conditions ek paragraph ke andar aasani se chhup jaate hain—"known user aur right password pe allow, warna deny" padh kar yeh pata nahi chalta ki unknown user ke baare mein kisi ne socha bhi ya nahi. Decision table har combination ko ek saaf row bana kar saamne laati hai, aur interviews mein aksar wahi chhupi hui row poochhi jaati hai. Asli job mein login ya refund jaise rules tab tak adhoore rehte hain jab tak har yes/no combination ka action likha na ho.

## Definition

Decision table ek structured grid hai jo saari conditions aur har combination ka expected action saath dikhati hai. Do yes/no facts milkar chaar combinations bana sakte hain, aur table unme se kisi ko chhupne nahi deti. Agar kisi combination ka action bilkul same ho, to aap unhe ek row mein collapse kar sakte ho, bas wajah likhni zaroori hai.

Chhota example: known user aur sahi password pe `allow`, known user aur galat password pe `deny`, aur unknown user pe bhi `deny`. Teen rows, teen actions—password unknown user pe action nahi badalta, isliye woh case chhupta nahi hai.

## How it works

### Paragraph case chhupata hai

Ek sentence mein "and" aur "otherwise" itni jaldi padh liye jaate hain ki reader sirf `allow` wala happy path yaad rakhta hai aur baaki sab ko "otherwise" maan leta hai. Jabki "otherwise" ke andar do alag baatein chhupi ho sakti hain: password galat hai, ya user known hi nahi hai. Dono mein action `deny` ho sakta hai, par condition alag hai. Decision table conditions ko columns mein aur har combination ko alag row mein rakhti hai, taaki koi bhi missing case turant dikh jaaye.

Login ke do facts hain: user known hai ya nahi, aur password sahi hai ya nahi. Waise to inse chaar combinations bante hain, par yahan unknown user ke liye password se action nahi badalta—sahi ho ya galat, action `deny` hi rehta hai. Isliye aap unknown user ki dono rows ko ek mein jod sakte ho, bas note likh do: "unknown user, password does not matter, deny." Bina likhe row hata doge to padhne wale ko lagega aap woh case bhool gaye.

### Action alag ho to row alag

Refund ka rule bhi do facts pe chalta hai: order paid hai ya nahi, aur ship hua hai ya nahi. Paid aur not shipped pe `refund` milta hai, jabki paid aur shipped pe `deny` hota hai kyunki samaan nikal chuka hai. Unpaid order bhi `deny` hota hai kyunki payment hui hi nahi, aur us teesri row ko table pe rakhna zaroori hai taaki galti se unpaid order ko refund na maan liya jaaye.

Har row ka naam `C1` jaise code ki jagah seedha action (`allow`, `deny`, `refund`) se rakho taaki table padhte hi samajh aaye. Har row ek test case ban sakti hai—conditions preconditions banti hain aur action expected result. Ek row mein do actions (`allow` aur `deny`) mat milao, warna fail hone pe pata nahi chalega kaun sa fact toota, aur rows ko tabhi collapse karo jab aap saaf likh do ki kaun sa fact result nahi badalta.

### Impossible aur same action

Kabhi-kabhi koi combination system mein ban hi nahi sakta. Aise case ko chupchaap delete karne ki jagah `impossible` likh kar ek line mein wajah daal do. "Impossible" aur "is round mein nahi" ko ek mat samjho: pehla kabhi ho hi nahi sakta, jabki doosra agle phase ke liye chhoda gaya hai. Login mein unknown user impossible nahi hai—woh roz ka case hai, isliye uski `deny` row zaroori hai. Collapse tabhi valid hai jab doosra fact action na badle; agar unknown user aur sahi password pe naya account banta hota, to action alag ho jaata aur row ko split karna padta.

Table ko itna bada mat banao ki koi padhe hi na. Is chapter ke liye do facts kaafi hain; teesra fact aate hi combinations aath ho jaate hain, isliye same-action rows ko likh kar collapse karna kaam aata hai. Har row ke saamne uska action zaroor likho taaki aap gin sako ki koi combination chhoot to nahi raha.

| | Paragraph of facts | Decision table |
| --- | --- | --- |
| Kya hai | And aur otherwise wali ek line | Conditions aur har combination ka action |
| Syntax | "known and right, otherwise deny" | `allow`, `deny`, `deny` alag rows |
| Kab use karo | Ek hi fact ho | Do haan-naa facts hon |
| Speed ya memory | Jaldi likhi, case chhup sakta hai | Har row dikhti hai, thodi lambi |
| Common pitfall | Otherwise ke andar do reasons ghol dena | Same action ki row bina note ke mita dena |

Do haan-naa facts hon to decision table chuno, kyunki har combination ki row dikhti hai. Ek fact ho to paragraph kaafi hai, kyunki chhupane ke liye doosra fact hai hi nahi.

## Example

Pehla decision table login ke teen cases dikhata hai. Har combination ka action guess karo.

| Case ID | Known User? | Right Password? | Expected Action | Reason |
| :--- | :--- | :--- | :--- | :--- |
| DT-L1 | Yes | Yes | `Allow` | User known hai aur password sahi hai |
| DT-L2 | Yes | No | `Deny` | User known hai par password galat hai |
| DT-L3 | No | Any (`No` / `Yes`) | `Deny` | User unknown hai, password check kiye bina deny |

Pehli row `Allow` hai, kyunki user known hai aur password right hai. Doosri row `Deny` hai, kyunki user known hai aur password wrong hai. Teesri row `Deny` hai, kyunki user unknown hai. System unknown pe password dekhe bina deny deta hai. Agar password `Yes` bhi hota to bhi teesri row `Deny` rehti, kyunki unknown user pe rule nahi badalta. Row chhupi nahi hai, collapse hui hai.

Doosra decision table refund ke paid aur unpaid cases dikhata hai.

| Case ID | Paid? | Shipped? | Expected Action | Reason |
| :--- | :--- | :--- | :--- | :--- |
| DT-R1 | Yes | No | `Refund` | Order paid hai aur abhi ship nahi hua |
| DT-R2 | Yes | Yes | `Deny` | Order paid hai par ship ho chuka hai |
| DT-R3 | No | Any (`No` / `Yes`) | `Deny` | Unpaid order pe refund nahi milta |

Pehli row `Refund` hai, kyunki paid hai aur shipped nahi. Doosri row `Deny` hai, kyunki paid hai aur shipped hai. Teesri row `Deny` hai kyunki unpaid order ko table se hataya nahi ja sakta—paper pe woh row rehti hai, taaki unpaid ko refund na samajh lo.

Khud try karo. Unknown user ke saath right password ho. Action allow hoga ya deny, aur row alag kyun nahi?

:::answer
Action deny rahega. Unknown user pe password action nahi badalta, isliye alag row nahi banti. Collapse tab likho jab action same ho. Agar right password pe naya account banana ho, to action badla aur row alag hogi.
:::

## Common mistakes

- Otherwise ke andar galat password aur unknown user ko ek reason maan lena.
- Same action wali row ko bina likhe hata dena.
- Alag action hone pe bhi rows jod dena.
- Unpaid refund ko table se hata dena, kyunki sirf paid cases pe dhyan diya gaya.
- Do actions ko ek row mein ghol dena.

## Summary

- **Table.** Decision table conditions aur har combination ka action likhti hai.
- **Login.** Known aur right allow hai. Known aur wrong deny hai. Unknown deny hai.
- **Collapse.** Unknown pe password action nahi badalta, isliye woh ek row hai, chhupa hua zero nahi.
- **Refund.** Paid aur not shipped refund hai. Paid aur shipped deny hai.
- **Unpaid row.** Unpaid order ko bhi `Deny` row ke roop mein likhna zaroori hai taaki gap na rahe.

Agla chapter Bug Life Cycle hai. Wahan bug named states se guzrega, aur fixed tab tak closed nahi hoga jab tak koi check na kare.

## Practice

1. Login table ki teesri row deny kyun hai jab password `No` hai? Password `Yes` hota to kya badalta?

:::answer
Teesri row unknown user hai. Rule password dekhe bina deny deta hai, isliye `Yes` hone pe bhi deny rehta. Alag row tab banti jab action badle. Same action ko ek likhi hui row mein rakho, chup chap mat mitao.
:::

2. Paid aur shipped deny hai. Unpaid ko table se hata doge to kaun sa case chhupta hai?

:::answer
Unpaid order chhup jaata hai. Koi use refund samajh sakta hai, kyunki woh row gayab hai. Table pe unpaid deny likho. Sirf paid rows dekh kar unpaid case ko chhodna galat hai.
:::

## Interview Q&A

:::qa
Decision table kyun banate hain?
---
Do haan-naa facts ek paragraph mein chhup jaate hain. Otherwise ke andar do reasons ho sakte hain. Table har combination ko row banati hai, aur khali row dikhti hai. Ek fact ho to paragraph kaafi hai. Do facts hon to table chuno.
:::

:::qa
Unknown user ki alag password rows kyun nahi hain?
---
Unknown user pe right password aur wrong password dono deny hain. Action same hai, isliye ek row kaafi hai. Us row pe likho ki password matter nahi karta. Chup chap hataoge to reader sochega aap bhool gaye. Action badle to row alag karni padegi.
:::

:::qa
Refund ki kaun si do rows model print karta hai?
---
Paid aur not shipped refund print karta hai. Paid aur shipped deny print karta hai. Unpaid bhi deny hai, par woh teesri row paper pe rehti hai aur is run mein print nahi hoti. Use hataoge to unpaid refund lag sakta hai.
:::

:::qa
Impossible combination ko kaise likhte ho?
---
Impossible likho aur ek line mein reason likho. Use mitao mat. Jo combination is round mein nahi hai, use impossible mat kaho. Woh baad ka kaam hai. Login ka unknown user impossible nahi hai. Woh deny ki row hai.
:::
