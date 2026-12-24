---
title: "Bug Report"
slug: bug-report
section: testing-basics
description: "Bug report woh note hai jise doosra insaan dubara chala sake. Usme title se lekar screenshot tak ke fields bhare hote hain. It is broken report nahi hai."
tags: ["bug-report", "severity", "priority"]
code: none
template: concept
---

## Why it matters

"It is broken" sun kar doosra insaan wahi cart nahi chala sakta, kyunki use pata hi nahi hota ki fee page Chrome 131 pe khula tha, size `S` honi chahiye thi, aur screen pe `M` dikh rahi thi. Ek bug report tabhi reproduce ho paati hai jab title, environment, steps, expected result, aur actual result sab clear bhare hon. Asli job mein galat size tab tak atka rehta hai jab tak koi aur wahi steps chala kar khud `M` na dekh le, aur interviews mein bhi poochha jaata hai ki ek hi ticket pe high severity aur medium priority saath kaise aa sakti hain.

## Definition

Bug report ek structured note hai jise doosra insaan aapke bina bhi reproduce kar sake. Ismein title, environment, preconditions, steps to reproduce, expected result, actual result, severity, priority, aur logs ke saath screenshot shaamil hote hain.

Har field ka apna kaam hai: title behaviour batata hai, environment browser aur page record karta hai, steps wahi raasta dikhate hain, expected rule batata hai, aur actual woh likhta hai jo screen pe dikha. Severity nuksaan ka size batati hai aur priority fix ka order—jaise Chrome 131 mein fee page ke classroom cart pe expected `S` ki jagah `M` dikhna high severity aur medium priority ka example hai.

## How it works

### Doosra insaan wahi cart chala sake

Report isliye likhi jaati hai kyunki kal jab koi aur use dekhega tab aap wahan nahi honge. Title padh kar use turant samajh aata hai ki kaun sa behaviour toota, aur environment use wahi browser aur page deta hai taaki woh Firefox pe try karke "mere yahan nahi ho raha" na bol de. Preconditions woh starting state batati hain jo steps se pehle tay honi chahiye—jaise cart bana hua hai aur saved size `S` hai—aur steps use seedha fee page tak le jaate hain. Expected result use rule batata hai taaki woh andaza na lagaye, aur actual result screen pe dikhne wala exact letter record karta hai.

"It is broken" likhne se inme se kuch nahi milta—na title, na steps, na expected, na actual—isliye do log do alag bugs soch sakte hain, ek size ka aur doosra price ka. Bhara hua note tabhi kaam ka hai jab har field sach ho; actual ko expected ke barabar likh doge ya sirf "wrong" likhoge to har reader alag matlab nikalega, jabki `M` ek pakka fact hai.

### Severity high hai, priority medium hai

Severity poochti hai ki nuksaan kitna bada hai. Fee page size dikhata hai aur fee usi size pe depend karti hai, isliye rule `S` hone ke bawajood screen pe `M` dikhna paise wale page pe galat label dikhana hai—isliye severity high hogi. (Severity low tab hoti jab koi chhupa hua label galat hota aur fee pe koi asar na padta.)

Priority poochti hai ki fix kis order mein aayega. Page Chrome 131 mein abhi bhi khul raha hai aur class nahi rukti kyunki teacher rule se saved size `S` padh kar aage badh sakte hain. Jo crash har student ko rok de woh pehle fix hoga, isliye is cart ka fix uske baad aata hai aur priority medium rehti hai. High severity aur medium priority ek ticket pe saath reh sakti hain kyunki dono alag sawal hain: severity nuksaan batati hai aur priority queue batati hai.

Workaround hone se severity kam nahi hoti—rule se `S` padh lena page ko theek nahi karta, bas class ko chalata rehta hai, isliye order medium aur nuksaan high rehta hai. Dono ko ulta likhoge to team crash ko peeche chhod kar chhote label pe lag jayegi, isliye report mein ek line mein wajah likh do: fee galat size se judi hai, par page abhi bhi khul raha hai.

### Har heading apna kaam karti hai

Title mein behaviour likho, code ke method ka naam nahi—"Classroom cart on the fee page shows size M" fail hone ke baad bhi clear rehta hai, jabki "Bug 1" se kuch pata nahi chalta. Environment mein browser ka exact version (jaise Chrome 131, kyunki Chrome 120 alag render kar sakta hai) aur page ka naam dono likho, kyunki cart home page pe sahi aur fee page pe galat ho sakta hai.

Preconditions steps nahi hain, woh shuru ki state hain—jaise cart maujood hai, saved size `S` hai, aur fee page bina login ke khulta hai—isliye inhe steps mein mat milao. Steps chhote aur seedhe rakho, teen lines kaafi hain: fee page kholo, cart kholo, size padho. Lambi kahani ka matlab aksar ek ticket mein do bugs milana hota hai, aur aapka andaza (jaise "size map ulta hai") steps mein nahi, ek alag hypothesis line mein aana chahiye.

Expected result rule (`S`) se aata hai, screen se nahi, aur actual woh hai jo aapne dekha (`M`, "wrong" nahi). Logs and Screenshot heading bhi khali mat chhodo—console mein koi error line nahi thi, yeh bhi ek zaroori fact hai. Fee page pe `M` dikhane wala screenshot lagao, par dhyan rakho ki screenshot shabdon ki jagah nahi leta: pehle `S` aur `M` likho aur phir tasveer lagao taaki note tasveer khole bina bhi poora samajh aaye.

| | Severity | Priority |
| --- | --- | --- |
| Kya hai | Nuksaan kitna bada hai | Fix kis order mein aayega |
| Syntax | high, kyunki fee galat size dikhati hai | medium, kyunki page khulti rehti hai |
| Kab use karo | Jab yeh poochna ho ki bug kitna bura hai | Jab yeh poochna ho ki ise kab pakadna hai |
| Speed ya memory | Ek label, queue nahi | Queue ki jagah, nuksaan nahi |
| Common pitfall | Workaround se ise low kar dena | Ise severity ki copy bana dena |

Dono fields chuno. Severity high rakho, kyunki fee page galat size dikhati hai. Priority medium rakho, kyunki class ab bhi chalti hai aur crash pehle aata hai.

## Example

Neeche ka note copy karke ticket mein chipka sakte ho. Har heading bhari hai. Expected S hai. Actual M hai.

```text
Title: Classroom cart on the fee page shows size M

Environment: Chrome 131, fee page

Preconditions: The classroom cart exists. The saved size is S. The fee page opens in Chrome 131.

Steps to Reproduce:
1. Open the fee page in Chrome 131.
2. Open the classroom cart.
3. Read the size shown on the cart.

Expected: Size S.

Actual: Size M.

Severity: high

Priority: medium

Logs and Screenshot: Screenshot of the fee page with the cart size M. The browser console has no error line. The screenshot does not replace the words S and M.
```

Title behaviour ka naam hai, isliye size M usme hai. Environment browser aur page dono rakhta hai, taaki doosra insaan Chrome 131 ki fee page khole. Preconditions saved size S rakhti hain, jo steps se pehle ka fact hai. Teen steps cart tak le jaate hain. Expected rule S hai. Actual screen M hai. Severity high hai, kyunki fee size pe tikti hai aur label galat hai. Priority medium hai, kyunki page khulti rehti hai aur class rokne wala crash pehle fix hota hai. Logs kehte hain ki console khali tha, aur screenshot M dikhata hai, words ki jagah nahi leta.

Khud try karo. Actual ki jagah "wrong" likha hai, aur severity ko priority ke barabar medium kar diya hai. Note kamzor kahan hai?

:::answer
"wrong" har reader ke liye alag hai. M ek fact hai, isliye actual M hona chahiye. Severity medium galat hai, kyunki fee page ka galat size high impact hai. Priority medium reh sakti hai, kyunki order alag sawal hai. Dono ko ek number mat banao.
:::

## Common mistakes

- "It is broken" ko report maan lena.
- Actual ki jagah "wrong" likhna, aur expected ki jagah "right size".
- Severity aur priority ko ek hi number bana dena.
- Hypothesis ko steps mein ghol dena.
- Screenshot ko expected S aur actual M ki jagah laga dena.

## Summary

- **Note.** Bug report woh hai jise doosra insaan Chrome 131 ki fee page pe chala sake.
- **Cart.** Expected size S hai aur actual size M hai. Title yahi behaviour bolta hai.
- **Severity.** High hai, kyunki fee galat size se judi hai aur label page pe galat hai.
- **Priority.** Medium hai, kyunki page khulti rehti hai aur crash wali fix pehle aati hai.
- **Alag sawal.** Severity nuksaan hai aur priority order hai. Workaround severity ko low nahi karta.

Agla chapter Test Plan hai. Wahan ek page batayega kya check hoga, kya nahi, aur kab rukna hai.

## Practice

1. Classroom cart pe size M dikhi aur rule S tha. Expected aur actual kya likhte ho, aur "wrong" kyun nahi?

:::answer
Expected Size S hai. Actual Size M hai. "wrong" har reader ke liye alag hai. M ek letter hai jo screen pe tha. Title aur steps us letter tak le jaate hain. Environment Chrome 131 aur fee page likhta hai, taaki doosra insaan wahi jagah khole.
:::

2. Severity high hai aur priority medium hai. Dono ek saath kaise sahi hain?

:::answer
Severity nuksaan poochti hai. Fee page galat size dikhati hai, isliye impact high hai. Priority order poochti hai. Page khulti rehti hai aur class rokne wala crash pehle aata hai, isliye priority medium hai. Workaround S ko rule se padh lene deta hai, page ko theek nahi karta. Ek number dono sawal nahi cover karta.
:::

## Interview Q&A

:::qa
Bug report mein kaun se fields hote hain?
---
Title, environment, preconditions, steps to reproduce, expected, actual, severity, priority, aur logs ke saath screenshot. Title behaviour ka naam hai. Environment Chrome 131 aur fee page hai. Expected size S hai. Actual size M hai. "It is broken" inme se kuch nahi deta, isliye woh report nahi hai. Doosra insaan in fields se wahi cart chala sakta hai.
:::

:::qa
Severity high aur priority medium alag kyun hain?
---
Severity nuksaan batati hai. Fee size pe tikti hai, aur screen M dikhati hai jab rule S hai, isliye impact high hai. Priority fix ka order batati hai. Page Chrome 131 mein khulti rehti hai, aur jo crash class rok de woh pehle aata hai, isliye priority medium hai. Workaround severity ko chhota nahi karta. Woh sirf queue ko medium rakhta hai. Dono ek box mein likhoge to reader impact aur order ko ek number samajh lega.
:::

:::qa
Hypothesis steps mein kyun nahi likhte?
---
Steps woh hain jo doosra insaan bina aapke guess ke chala sake. "Size map ulta hai" ek andaza hai. Use alag line mein rakho. Steps mein ghol doge to reader rule aur guess ko ek samajh lega. Pehle fee page kholo, cart kholo, aur size padho. Expected S aur actual M uske baad aate hain. Andaza un letters ki jagah nahi leta.
:::

:::qa
Screenshot expected ki jagah kyun nahi leta?
---
Screenshot fee page pe M dikha sakta hai, par doosra insaan pixel se letter guess karta hai. Expected S aur actual M words mein likhe rehte hain, taaki note tasveer ke bina bhi chale. Logs and Screenshot heading yeh bhi kehti hai ki console mein error line nahi thi. Khali heading yeh jhoot bolti hai ki log bhool gaye. Tasveer letters ke baad aati hai, unki jagah nahi aati.
:::
