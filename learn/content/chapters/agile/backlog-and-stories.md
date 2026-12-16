---
title: "Backlog and Stories"
slug: backlog-and-stories
section: agile
description: "Story batati hai kaun kya chahta hai aur kyun. Acceptance woh check hai jo aap chala sako. Task sirf add column kehta hai."
tags: ["backlog", "story", "acceptance"]
code: none
template: concept
---

## Why it matters

"Add column" likhne se tester ko pata nahi chalta ki page kab done hai. Shopper ka naam aur wajah gayab ho to team ek khubsurat column bana deti hai jo sawal ka jawab nahi deta. Interviewer story ka format aur acceptance check poochta hai. Asli job mein backlog ki top story yeh kehti hai ki shopper refund status chahta hai taaki use pata chale paise aa rahe hain, aur acceptance woh line hai jo aap order page pe chala kar dekh sako.

## Definition

User story ek line hai: kaun kya chahta hai, aur kyun. Backlog un stories ki ordered list hai. Acceptance criteria woh checks hain jo aap chala kar keh sako ki story done hai. English mein inhe user story, backlog, aur acceptance criteria kehte hain. Task alag cheez hai. Task andar ka badlao kehta hai, jaise column jodna. Story insaan aur wajah kehti hai.

Chhota example: ek shopper refund status chahta hai taaki use pata chale paise aa rahe hain. Check yeh hai ki accepted refund pe page "Refund on the way" kahe. "Add a status column" yeh story nahi hai.

## How it works

### Kaun, kya, aur kyun

Kaun ek insaan hai, system nahi. Shopper, support agent, ya cashier. Agar aap insaan ka naam nahi de sakte, ho sakta hai aap task likh rahe ho. Kya woh cheez hai jo woh insaan karna chahta hai. Yahan kya hai refund status order page pe. Kyun woh wajah hai jispe team ruk sake. Yahan kyun yeh hai ki shopper ko pata chale paise aa rahe hain. Bina kyun ke team ek page bana sakti hai jo sundar ho aur sawal na kahe. Kyun batata hai kab rukna hai. Jab shopper halat padh le, story poori hai, chahe aur buttons sochne ko bache hon.

### Acceptance ek check hai

Acceptance woh line hai jo koi doosra insaan chala sake. "Given a refund the bank has accepted, when the shopper opens the order, then the page says Refund on the way." Yeh check hai. "Make it nice" check nahi hai, kyunki do log nice ka matlab alag nikalte hain. Check isliye likha jata hai taaki done yaad pe na tike. Page kholo, line padho, haan ya na. Agar check fail ho, card done nahi hai. Kai checks ho sakte hain, par har ek chalne layak ho. Ek story ke checks ek hi wajah pe tikein. Alag wajah alag story hai.

### Task story nahi hai

"Add column" ek task hai. Woh database ya screen ke andar ka badlao hai. Woh yeh nahi kehta kaun chahta hai aur kyun. Task story ke neeche reh sakta hai. Column tab jodna hai jab status ki line us column se aati ho. Agar aap sirf task backlog pe rakho, team column jod kar done keh deti hai, aur shopper phir bhi halat nahi padh pata. Isliye pehle story, phir uske neeche chhote tasks. Task ka done tab hai jab story ka check pass ho, column maujood hai bas isliye nahi.

### Backlog ordered hai, dump nahi

Backlog woh list hai jise product owner order karta hai. Upar woh story hai jo is sprint mein sabse zyada sikhati hai, ya jo user ko pehle chahiye. Team easy card isliye nahi uthati kyunki woh chhota dikhta hai, jab tak product owner agree na kare. "Build the shop" story nahi, theme hai. Use tab tak kaato jab tak ek check is hafte pass ho sake. Do sau items bina order ke notebook hain. Order hi backlog ko backlog banata hai. Purani story jo ab koi nahi chahta, use list se hatao. Lambi list yaad nahi rehti, aur top dhundhna mushkil ho jata hai.

| | Task | Story |
| --- | --- | --- |
| Kya hai | Andar ka ek badlao | Kaun, kya, aur kyun |
| Syntax | Add column | Shopper status chahta hai taaki paise ka pata chale |
| Kab use karo | Jab story ke neeche chhota kaam likhna ho | Jab yeh decide ho ki kya banega aur kab rukna hai |
| Speed ya memory | Ek line, done ka matlab dhundhna padta hai | Ek check jo dobara chala sako, yaad pe tike bina |
| Common pitfall | Column jod kar done keh dena | Build the shop jaisi theme ko ek story keh dena |

Story chuno jab yeh decide karna ho ki kya banega, kyunki kyun batata hai kab rukna hai. Task us story ke neeche rakho, kyunki column akela shopper ka sawal nahi hai.

## Example

Do lines neeche hain. Output se pehle guess karo: tester kaun si line chala sakta hai. Neeche ka text example output hai, live server nahi.

```text
Add a status column
A shopper wants refund status so they know the money is coming
Check: accepted refund shows Refund on the way
```

Neeche ka text example output hai, live server nahi.

```output
task: add a status column
story: shopper, status, money is coming
check: Refund on the way
```

Task column kehta hai. Story insaan, kaam, aur wajah kehti hai. Check woh line hai jo order page pe chalti hai. Tester column ki maujoodgi se done nahi kehta. Tester woh line padhta hai. Agar line missing hai, story adhoori hai, chahe column ban chuka ho. Task ko story ki tarah top pe rakhoge to tester column dekh kar done likh dega, aur shopper ka sawal reh jayega.

Khud try karo. "Make the refund page nice" acceptance hai ya nahi, aur ek chalti hui line kya hogi?

:::answer
Yeh acceptance nahi hai, kyunki nice do logon ke liye do matlab rakhta hai. Chalti hui line yeh hai: bank-accepted refund pe page "Refund on the way" dikhaye. Us line ko koi bhi order khol kar pass ya fail kar sakta hai.
:::

## Common mistakes

- Story ki jagah sirf "add column" likhna, bina kaun aur kyun ke.
- Acceptance mein "make it nice" likhna, jo koi chala kar pass ya fail na kar sake.
- "Build the shop" ko ek story kehna. Woh theme hai, is hafte ka check nahi.
- Backlog ko do sau items ki notebook chhod dena, bina order ke.
- Task ko done keh dena jab column ban gaya ho, chahe story ka check fail ho.

## Summary

- **Story.** Ek line batati hai kaun kya chahta hai aur kyun.
- **Acceptance.** Woh check hai jo aap chala sako. Nice check nahi hai.
- **Task.** Andar ka badlao hai, jaise column. Woh story ke neeche rehta hai.
- **Backlog.** Ordered list hai. Bina order ke woh notebook hai.
- **Chhota.** Story itni chhoti ho ki ek check is hafte pass ho sake.

Agla chapter A Board hai. Wahan card to do, in progress, in review, aur done se guzarta hai, aur ek waqt pe ek card in progress rehta hai.

## Practice

1. Backlog pe sirf "add column" hai. Shopper ko status kyun chahiye, yeh likha nahi. Tester done kaise kahega?

:::answer
Tester nahi keh sakta, kyunki column maujood hona status padh lena nahi hai. Pehle story likho: shopper refund status chahta hai taaki paise ka pata chale. Phir check likho: accepted refund pe page "Refund on the way" kahe. Column us check ke neeche ka task hai.
:::

2. "Build the shop" ek story hai ya nahi? Ise kaise kaatenge?

:::answer
Yeh story nahi, theme hai, kyunki is hafte koi ek check pass nahi ho sakta. Ise kaato. Is hafte wali story refund status hai. Receipt alag story hai. Har tukde ka apna kaun, kya, kyun, aur ek chalta hua check ho.
:::

## Interview Q&A

:::qa
User story mein kaun, kya, aur kyun kyun hote hain?
---
Kaun insaan hai, system nahi, taaki aap task aur story alag pehchaan sako. Kya woh cheez hai jo woh insaan karna chahta hai, jaise refund status. Kyun wajah hai, taaki team tab ruke jab sawal ka jawab aa jaye. Bina kyun ke page sundar ho sakti hai aur shopper phir bhi paise ka pata na chale.
:::

:::qa
Acceptance criteria check kyun hona chahiye?
---
Done yaad pe nahi tikna chahiye. Do log nice ka matlab alag nikalte hain, isliye "make it nice" check nahi hai. "Refund on the way" wali line koi bhi order khol kar pass ya fail kar sakta hai. Check fail ho to card done nahi hai, chahe column ban chuka ho.
:::

:::qa
Task aur story mein farak kya hai?
---
Task andar ka badlao hai, jaise column jodna. Story kehti hai kaun kya chahta hai aur kyun. Task story ke neeche reh sakta hai. Sirf task pe done kehne se shopper ka sawal adhoora reh jata hai. Pehle story choose hoti hai, phir uske chhote tasks.
:::

:::qa
Backlog notebook se alag kaise hai?
---
Backlog ordered hai. Top pe woh story hai jo pehle banani hai. Do sau items bina order ke notebook hain, kyunki team ko pehla item dhundhna padta hai. Product owner order rakhta hai. Theme, jaise poori shop, tab tak katti hai jab tak ek check is hafte pass na ho sake. Jo story ab koi nahi chahta, use hata do.
:::
