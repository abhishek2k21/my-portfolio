---
title: "Estimation and Bugs"
slug: estimation-and-bugs
section: agile
description: "Points size ko purane kaam se compare karte hain. Severity batati hai kitna bura hai. Priority batati hai kab theek karna hai."
tags: ["points", "severity", "priority"]
code: none
template: concept
---

## Why it matters

Hours exact lagte hain aur phir fisal jaate hain. Point sirf yeh kehta hai ki yeh story pichhli story se badi hai ya barabar. Ek bug har shopper ko rok sakta hai, aur doosra saal mein ek baar paise galat dikha sakta hai. Interviewer severity aur priority ka farak poochta hai. Asli job mein refund page "failed" kahe jab bank paise bhej chuka ho: harm high hai, aur priority medium reh sakti hai agar aaj ka bug har shopper ko rok raha ho.

## Definition

Story point ek number hai jo is story ko us kaam se compare karta hai jo aap pehle bana chuke ho. Yeh hours nahi hai. Bug woh toot hai jo kaam karna chahiye tha. Severity batati hai toot kitna bura hai. Priority batati hai aap use kab theek karoge. English mein inhe story point, bug, severity, aur priority kehte hain. Ek bug high severity aur medium priority dono ho sakta hai.

Chhota example: status page pehle ban chuki hai, isliye refund status ko 3 kehte ho. Page "failed" kahe jab paise ja chuke hon, harm high hai. Har shopper wala bug pehle theek hota hai, isliye is bug ki priority medium reh sakti hai.

## How it works

### Point purane kaam se compare karta hai

Point ghante ka wada nahi hai. Point yeh kehta hai: hum yeh cheez pehle kar chuke hain, yeh usse chhoti hai, barabar hai, ya badi. Status page pichhli baar 3 thi. Refund status lagbhag wahi size hai, kyunki wahi tarah ka page hai, isliye 3. Agar saath mein ek naya bank call hai jo kabhi bana hi nahi, size bada hai, shayad 8. Number comparison hai. Team apna scale seekhti hai. Ek team ka 3 doosri team ka 3 nahi hota. Teams ke beech points compare mat karo. Wajah yeh hai ki number unke purane kaam se juda hai, kisi universal ghante se nahi.

### Pichhla sprint saboot hai

Planning points ka jod dekhti hai. Agar pichhle sprint mein lagbhag 10 points khatam hue, is baar 30 mat khinchho. Pichhla sprint saboot hai. Ichha saboot nahi hai. Isliye hours se bachhte ho. Hours exact dikhte hain, phir slip hote hain, aur plan jhoot ho jata hai. Point sirf "pichhli status page se bada" kehta hai. Agar story 8 hai aur sprint mein jagah 3 ki hai, story kaato. Point story ko hafte mein ghusane ka bahana nahi hai. Point yeh dikhata hai ki nahi ghusegi.

### Severity harm hai

Bug woh hai jo hona chahiye tha aur nahi hua. Page "refund failed" kahe jab bank paise bhej chuka ho. Yeh toot hai. Severity poochti hai nuksan kitna hai. High tab hai jab user ke paise galat dikhen ya woh kaam khatam hi na kar sake. Low tab hai jab label galat ho aur raasta phir bhi chale. Severity harm ka naam hai, calendar ka nahi. Use chhupa mat likho. Rare ho ya roz ho, harm alag se likha rehta hai. Team harm dekh kar severity laga sakti hai, kyunki woh toot ko chala kar dekhti hai.

### Priority waqt hai

Priority poochti hai theek kab hoga. High severity wala bug medium priority ho sakta hai jab woh raasta rare ho aur aaj ka doosra bug har shopper ko rok raha ho. Pehle har shopper wala bug theek hota hai. Rare wala high severity likha rehta hai, taaki harm bhool na jaye. Sirf priority rakho to rare bug ka nuksan mit jata hai. Sirf severity rakho to aaj ka release ruk jata hai aur aap rare crash pehle pakadte ho. Product owner priority lagata hai, kyunki yeh is hafte users ko kya chahiye. Team severity batati hai. Dono baat karte hain. Koi chup chap doosre ka shabd overwrite nahi karta.

| | Severity | Priority |
| --- | --- | --- |
| Kya hai | Toot kitna bura hai | Theek kab karna hai |
| Syntax | High jab paise ya poora raasta toote | Medium jab rare ho aur aaj koi aur bug sabko roke |
| Kab use karo | Jab harm likhna ho, calendar se alag | Jab is hafte ka order likhna ho |
| Speed ya memory | Harm yaad rehta hai, chahe line rare ho | Is hafte ki list chhoti rehti hai |
| Common pitfall | Rare crash ko turant pehla kaam bana dena | Sirf priority rakh kar high harm bhool jana |

Dono rakho, kyunki harm aur waqt alag sawal hain. High severity aur medium priority ek saath sach ho sakte hain.

## Example

Ek bug neeche hai. Output se pehle guess karo: kaun sa shabd harm hai aur kaun sa waqt. Neeche ka text example output hai, live server nahi.

```text
Page says refund failed after the bank sent the money
Hits one shopper a year
Every shopper is blocked by a different bug today
```

Neeche ka text example output hai, live server nahi.

```output
severity: high
priority: medium
points for a familiar status page: 3
```

Harm high hai kyunki paise galat dikh rahe hain. Priority medium hai kyunki aaj har shopper doosre bug pe atka hai, aur yeh raasta saal mein ek baar hai. Point 3 isliye hai kyunki status page pehle ban chuki hai. Point yeh nahi kehta ki bug kitna bura hai. Point size kehta hai. Severity aur priority alag columns hain.

Khud try karo. Label galat hai, raasta chalta hai, aur har shopper woh label aaj dekhta hai. Severity aur priority kya honge?

:::answer
Severity low hai, kyunki raasta chalta hai aur paise nahi katte. Priority high ho sakti hai, kyunki har shopper aaj woh label dekhta hai. Harm chhota hai aur waqt jaldi hai. Dono shabd ek number mein mat milao.
:::

## Common mistakes

- Point ko hours maan lena. Point purane kaam se comparison hai.
- Do teams ke points ko ek scale maan lena. Har team ka 3 apna hai.
- Severity aur priority ko ek hi shabd bana dena.
- High severity ko hamesha aaj ka pehla kaam maan lena, chahe raasta rare ho.
- Pichhle sprint ke 10 points ke baad is baar 30 khinch lena.

## Summary

- **Point.** Number purane kaam se size compare karta hai. Status page jaisi story 3 hai.
- **Hours nahi.** Hours exact lagte hain aur fisal jaate hain. Point wada nahi karta.
- **Severity.** Harm kitna hai. Paise galat dikhen to high.
- **Priority.** Theek kab hoga. Rare high-harm bug medium reh sakta hai.
- **Dono.** Harm aur waqt alag sawal hain. Ek shabd doosre ko mitaata nahi.

Yeh course yahin khatam hota hai. Testing ka raasta Test Frameworks se aage chalta hai.

## Practice

1. Pichhli status page 3 thi. Refund status wahi tarah ka page hai, aur ek naya bank call bhi hai jo kabhi nahi bana. Number kya sochoge?

:::answer
Sirf wahi page hota to 3 hota, kyunki aap woh bana chuke ho. Naya bank call size badhata hai, isliye 3 se bada, shayad 8. Yeh hours ka wada nahi hai. Agar sprint mein jagah nahi, story kaato. Doosri team ka 8 yahan copy mat karo.
:::

2. Bug high severity hai aur medium priority. Dono ek saath kaise sach hain?

:::answer
Severity kehti hai paise galat dikh rahe hain, isliye harm high hai. Priority kehti hai theek kab hoga. Agar yeh raasta saal mein ek baar hai aur aaj har shopper doosre bug pe atka hai, pehle wahi bug aata hai. Rare bug high severity likha rehta hai taaki harm bhool na jaye.
:::

## Interview Q&A

:::qa
Story point hours se alag kaise hai?
---
Point is story ko us kaam se compare karta hai jo team pehle kar chuki hai. Status page 3 thi, isi tarah ki nayi page bhi 3 hai. Naya bank call use bada kar deta hai. Hours exact lagte hain aur fisal jaate hain. Point ghante ka wada nahi karta. Ek team ka 3 doosri team ka 3 nahi hota.
:::

:::qa
Pichhle sprint ke points agle sprint mein kaise kaam aate hain?
---
Agar pichhli baar lagbhag 10 points khatam hue, woh saboot hai. Is baar 30 khinchna ichha hai, saboot nahi. Jo story sprint mein nahi samaati, use kaato. Point hafte mein ghusane ka bahana nahi hai. Woh dikhata hai ki story ghusegi ya nahi.
:::

:::qa
Severity aur priority mein farak kya hai?
---
Severity poochti hai toot kitna bura hai. Paise galat dikhen ya raasta ruk jaye to high. Label galat ho aur raasta chale to low. Priority poochti hai theek kab hoga. High severity aur medium priority ek saath sach hain jab raasta rare ho aur aaj koi aur bug har shopper ko rok raha ho.
:::

:::qa
High severity ko hamesha pehle kyun nahi theek karte?
---
Pehle woh bug aata hai jo aaj sabse zyada logon ko rokta hai. Rare crash ka harm high likha rehta hai, par uski priority medium ho sakti hai. Sirf severity se aaj ka release ruk jata hai. Sirf priority se rare harm bhool jata hai. Team harm batati hai. Product owner is hafte ka waqt batata hai.
:::
