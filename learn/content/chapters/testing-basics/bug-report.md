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

"It is broken" sun kar doosra insaan wahi cart nahi chala sakta. Use pata nahi ki fee page Chrome 131 pe khuli thi, size S honi chahiye thi, aur screen pe M dikhi. Note tabhi reproduce hota hai jab title, environment, steps, expected, aur actual bhare hon. Asli job mein galat size tab tak atka rehta hai jab tak koi doosra wahi steps chala kar M na dekh le. Interviewer poochta hai ki severity high aur priority medium ek note pe saath kyun reh sakte hain.

## Definition

Bug report woh note hai jise doosra insaan aapke bina reproduce kar sake. English mein ise bug report kehte hain. Usme title, environment, preconditions, steps, expected, actual, severity, priority, aur logs ke saath screenshot hote hain.

Title behaviour ka naam hai. Environment browser aur page hai. Steps wahi raasta hain. Expected rule hai. Actual woh hai jo dikha. Severity impact hai, yaani nuksaan kitna bada hai. Priority fix ka order hai, yaani ise kab pakadna hai. Chhota example classroom cart hai. Expected size S hai. Actual size M hai. Browser Chrome 131 hai. Page fee page hai.

## How it works

### Doosra insaan wahi cart chala sake

Report isliye likhi jaati hai kyunki aap kal wahan nahi honge. Doosra insaan title padh kar jaanta hai kaun sa behaviour toota. Environment use wahi browser aur wahi page deta hai, taaki woh Firefox pe try karke ise "mere yahan nahi hota" na keh de. Preconditions woh state hai jo steps se pehle tay honi chahiye, jaise cart maujood hai aur saved size S hai. Steps usse fee page tak le jaate hain. Expected use rule batata hai, taaki woh apna andaza expected na bana le. Actual use screen ka letter batata hai.

"It is broken" inme se kuch nahi deta. Ismein title nahi hota, steps nahi hote, expected nahi hota, aur actual nahi hota. Do log do alag bugs soch sakte hain. Ek size sochta hai, aur doosra price sochta hai. Isliye woh report nahi hai. Bhara hua note tab kaam ka hai jab har field sach ho. Actual ko expected ke barabar likh doge to note jhootha ho jaayega, chahe koi field khali na ho. M sach hai. Khali string sach nahi hoti. "wrong" bhi kamzor hai, kyunki har reader wrong ko alag samajhta hai.

### Severity high hai, priority medium hai

Severity poochti hai ki nuksaan kitna bada hai. Fee page size dikhati hai, aur fee size pe tikti hai. Screen M dikha rahi hai jab rule S hai. Galat size galat fee dikhati hai. Student wahi number padh kar aage badhta hai. Yeh impact high hai, kyunki paise wala page galat label dikha raha hai. Severity low tab hoti jab size kisi chhupe hue label pe ho aur fee na badle. Yahan fee page khud galat hai, isliye high likho.

Priority poochti hai ki fix kis order mein aayega. Page Chrome 131 mein khulti hai. Class rukti nahi, kyunki teacher saved size S rule se padh kar aage badh sakta hai. Jo crash har student ko rok de, woh pehle aata hai. Is cart ka fix us crash ke baad aata hai, isliye priority medium hai. High severity aur medium priority ek note pe saath reh sakte hain, kyunki dono alag sawal hain. Severity nuksaan batati hai. Priority queue batati hai. Ek number dono ko jod de to reader impact aur order ko ek box samajh lega.

Workaround hone se severity chhoti nahi hoti. Rule se S padh lena page ko theek nahi karta. Woh sirf class ko chalata rehta hai, isliye order medium hai aur nuksaan high hai. Dono ko ulta likhoge to team pehle ek chhote label ko pakdegi aur fee wale bug ko baad mein chhod degi, ya high priority dekar crash ko peeche kar degi. Report mein wajah ek line mein likho: fee galat size se judi hai, aur page ab bhi khulti hai.

### Har heading apna kaam karti hai

Title behaviour bole, method ka naam nahi bole. "Classroom cart on the fee page shows size M" fail hone ke baad bhi samajh aata hai. "Bug 1" nahi aata. Environment mein browser ka version likho. Chrome 131 aur Chrome 120 alag render kar sakte hain. Sirf "Chrome" likhoge to doosra insaan apna naya build try karega aur bug gayab maan lega. Fee page ka naam bhi likho, kyunki cart home page pe sahi ho sakta hai aur fee page pe galat.

Preconditions steps nahi hain. Woh shuru ki state hain. Cart bana hua hai, saved size S hai, aur fee page login ke bina khulti hai. Inhe steps mein mat gholo, warna reader pehla click dhundhta rahega jo usne pehle hi kar liya tha. Steps chhote hon. Teen lines kaafi hain: fee page kholo, cart kholo, size padho. Lambi kahani ka matlab aksar do bugs ek note mein hain. Hypothesis, jaise "size map ulta hai", steps mein mat milao. Hypothesis alag line hai. Steps woh hain jo doosra insaan bina aapke guess ke chala sake.

Expected rule se aata hai, screen se nahi aata. Yahan rule size S hai. Actual wahi hai jo aapne dekha, jo aap chahte the woh nahi hota. M likho, "wrong" nahi likho. Logs and Screenshot heading khali mat chhodo. Console mein error line nahi thi, yeh bhi ek fact hai. Screenshot fee page pe M dikhata hai. Screenshot expected ki jagah nahi leta. Pehle S aur M likho, phir tasveer lagao. Tasveer ke bina bhi note chalta hai jab letters likhe hon. Letters ke bina tasveer adhoori rehti hai, kyunki doosra insaan pixel se size guess karta hai.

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
