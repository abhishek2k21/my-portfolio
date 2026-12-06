---
title: Forms
slug: forms
section: html-css
code: none
description: "Form, label, input, choices, aur browser checks ka zero se matlab."
tags: [html, forms, label, input]
---

## Introduction

Form woh jagah hai jahan visitor text aur choices bhejta hai. Ek bill pay karte waqt aap UPI id likhte ho aur amount chunte ho. Yeh words page pe sirf dikhte nahi, woh server tak jaate hain. Isliye har control ka naam hota hai. Bina naam ke browser ko pata nahi hota ki value kis key ke saath bhejni hai. Is chapter mein aap label, input, radio, aur submit button ko zero se jodoge.

Browser kuch checks khud kar sakta hai, jaise khali required field. Yeh checks helpful hain, lekin yeh security nahi hain. Koi bhi request ko browser ke bahar se bhej sakta hai. Asli check server pe hota hai. Yahan aap HTML ke controls seekh rahe ho, taaki sahi cheez submit ho aur galat cheez jaldi dikhe. CSS sirf un controls ko padhne layak banati hai.

## 1. Form element

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment page form controls se amount aur id leta hai. Yeh Paytm ka private form nahi hai, sirf seekhne ka example hai.
en: A payment page like Paytm takes an amount and an id through form controls. This is a teaching example, not a private form from Paytm.
:::

:::steps
title: Form element
subtitle: Jaise Paytm ek payment form dikhaye
nodes: form | action | method
captions: group | url | how
pill: ok | focus
step: 1. Group the controls | form controls ko ek submission mein jodta hai. | focus: 0
step: 2. Name the URL | action woh address hai jahan data jayega. | focus: 1
step: 3. Choose get or post | method batata hai data URL mein jayega ya body mein. | focus: 2
:::

### 1.1 action aur method

:::steps
title: action aur method
subtitle: Jaise Paytm aur action aur method
nodes: form | action | method
captions: group | url | how
pill: ok | focus
step: 1. Group the controls | form controls ko ek submission mein jodta hai. | focus: 0
step: 2. Name the URL | action woh address hai jahan data jayega. | focus: 1
step: 3. Choose get or post | method batata hai data URL mein jayega ya body mein. | focus: 2
:::

form element controls ka group hota hai jo ek saath submit hote hain. action attribute woh URL hai jahan browser data bhejega. method attribute tarika hai. `get` values ko URL ke query string mein rakhta hai. Yeh search ke liye theek hai, kyunki result ko bookmark kiya ja sakta hai. `post` values ko request body mein rakhta hai. Payment, login, aur koi bhi change post hona chahiye. Password ya UPI id ko get mein mat daalo, kyunki URL logs aur history mein dikhta hai.

action relative ho sakta hai, jaise `/pay`, ya absolute. Agar action gayab hai, to kai browsers isi page ke URL pe submit kar dete hain. Ise guess pe mat chhodo. Method bhi likho. Default get hota hai, aur get payment ke liye galat default hai. Form ke bahar padha hua input us form ke saath nahi jata, jab tak aap form attribute se use jodo, jo baad ka topic hai. Shuruat mein saare controls form ke andar rakho.

Yeh ek chhota payment form hai. Label, input, radio, aur submit button dekho. File yahan run nahi hoti.

```html PayForm.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Pay a bill</title>
</head>
<body>
  <h1>Pay a bill</h1>
  <form action="/pay" method="post">
    <label for="upi">UPI id</label>
    <input id="upi" name="upi" type="text" autocomplete="off" required>
    <fieldset>
      <legend>Amount</legend>
      <label><input type="radio" name="amount" value="100" checked> 100</label>
      <label><input type="radio" name="amount" value="500"> 500</label>
    </fieldset>
    <button type="submit">Pay</button>
  </form>
</body>
</html>
```

### 1.2 name submit hota hai

:::steps
title: name submit hota hai
subtitle: Jaise Paytm aur name submit hota hai
nodes: name | value | id
captions: key | data | label
pill: ok | focus
step: 1. The key | name woh key hai jo server ko milti hai. | focus: 0
step: 2. The data | value us key ka data hai. | focus: 1
step: 3. id is separate | id label ke liye hai, submission ke liye nahi. | focus: 2
:::

Jab form submit hota hai, browser har successful control ka name aur value bhejta hai. `name="upi"` aur typed text `asha@bank` server ko pair ki tarah milte hain. Agar name attribute nahi hai, to woh control successful submission mein shamil nahi hota. id attribute alag kaam karta hai. id page pe unique hona chahiye aur label usse judta hai. name unique hona zaroori nahi. Radio buttons ek hi name share karte hain. id aur name ko same shabd rakh sakte ho, lekin woh ek hi cheez nahi hain.

Disabled control submit nahi hota. Checkbox jo checked nahi hai woh bhi nahi jata. Radio group mein jo checked hai sirf uska value jata hai. Isliye value attribute choices pe zaroori hai. Text input ka value woh hota hai jo user ne type kiya, ya jo aapne value attribute se shuru kiya. Placeholder value nahi hai. Woh sirf halka hint hai jo type karte hi gayab ho jata hai. Hint ko label mat banana. Label hamesha dikhta hai.

## 2. Labels aur text

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment page form controls se amount aur id leta hai. Yeh Paytm ka private form nahi hai, sirf seekhne ka example hai.
en: A payment page like Paytm takes an amount and an id through form controls. This is a teaching example, not a private form from Paytm.
:::

:::steps
title: Labels aur text
subtitle: Jaise Paytm ek UPI field dikhaye
nodes: label | for | input
captions: words | id | field
pill: ok | focus
step: 1. Visible words | label woh text hai jo field ka matlab batata hai. | focus: 0
step: 2. Match the id | for us input ke id ke barabar hota hai. | focus: 1
step: 3. The field | Click label pe bhi field focus hoti hai. | focus: 2
:::

### 2.1 Label input se juda hai

:::steps
title: Label input se juda hai
subtitle: Jaise Paytm aur Label input se juda hai
nodes: label | for | input
captions: words | id | field
pill: ok | focus
step: 1. Visible words | label woh text hai jo field ka matlab batata hai. | focus: 0
step: 2. Match the id | for us input ke id ke barabar hota hai. | focus: 1
step: 3. The field | Click label pe bhi field focus hoti hai. | focus: 2
:::

Har text field ke paas ek label hona chahiye. Label do tarike se jud sakta hai. Pehla: label ka for attribute input ke id ke barabar ho, jaise `for="upi"` aur `id="upi"`. Doosra: input ko label ke andar rakho, jaise radio buttons mein kiya jata hai. Dono tarike click area ko bada karte hain. Chhote screen pe yeh madad karta hai. Sirf placeholder pe bharosa mat karo. Placeholder gayab ho jata hai, aur contrast aksar kamzor hota hai. Label field ke upar ya uske bagal mein rehna chahiye.

Input ka type batata hai ki browser kya expect karta hai. `type="text"` ek line ka text hai. `type="email"` email shape ka hint deta hai aur phone pe email keyboard khol sakta hai. `type="password"` characters ko chhupata hai, lekin yeh encryption nahi hai. `type="number"` number keyboard de sakta hai. Yeh types galat value ko server tak pahunchne se nahi rokte. Woh sirf browser ko madad karte hain. Server phir bhi value check karega. Autocomplete attribute browser ko batata hai ki saved value offer karni hai ya nahi.

### 2.2 Ek line aur kai lines

:::steps
title: Ek line aur kai lines
subtitle: Jaise Paytm aur Ek line aur kai lines
nodes: input | textarea | Hint
captions: one line | many lines | not a label
pill: ok | focus
step: 1. One line | input ek line ke liye hai. | focus: 0
step: 2. Many lines | textarea kai lines ke liye hai. | focus: 1
step: 3. Hint stays a hint | placeholder label ki jagah nahi le sakta. | focus: 2
:::

Chhoti id ek input mein fit hoti hai. Lambi note, jaise payment ka reason, textarea mein hoti hai. textarea void nahi hai. Start tag aur end tag dono hote hain, aur beech ka text initial value hota hai. rows aur cols attributes shuruati size dete hain, lekin CSS se width better control hoti hai. Input aur textarea dono ka font browser ka chhota default ho sakta hai. `font: inherit` unhe page ka font de deta hai. Yeh ek chhoti CSS line hai jo form ko baaki page jaisa dikhati hai.

Field ke neeche ek chhoti help line ho sakti hai, jaise 'Use the id your bank shows'. Use p ya span mein rakho aur input se `aria-describedby` se jodo jab aap accessibility chapter tak pahunchoge. Abhi itna kaafi hai ki help text label nahi hai. Label kehta hai yeh field kya hai. Help kehti hai ise kaise bhara jaye. Dono ko ek hi string mein mat ghuma do. Error message bhi alag hona chahiye, rang ke sath text, sirf red border nahi.

## 3. Choices

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment page form controls se amount aur id leta hai. Yeh Paytm ka private form nahi hai, sirf seekhne ka example hai.
en: A payment page like Paytm takes an amount and an id through form controls. This is a teaching example, not a private form from Paytm.
:::

:::steps
title: Choices
subtitle: Jaise Paytm ek amount choice dikhaye
nodes: Radio | Checkbox | fieldset
captions: one | many | group name
pill: ok | focus
step: 1. Pick one | Radio group mein ek hi value checked rehti hai. | focus: 0
step: 2. Pick many | Checkbox alag alag on ho sakte hain. | focus: 1
step: 3. Name the group | fieldset aur legend group ka matlab dete hain. | focus: 2
:::

### 3.1 Radio aur checkbox

:::steps
title: Radio aur checkbox
subtitle: Jaise Paytm aur Radio aur checkbox
nodes: Radio | Checkbox | fieldset
captions: one | many | group name
pill: ok | focus
step: 1. Pick one | Radio group mein ek hi value checked rehti hai. | focus: 0
step: 2. Pick many | Checkbox alag alag on ho sakte hain. | focus: 1
step: 3. Name the group | fieldset aur legend group ka matlab dete hain. | focus: 2
:::

Radio buttons mein se ek chunta hai. Un sab ka name same hota hai aur value alag. Browser same name wali radios ko ek group maanta hai, isliye ek ko check karoge to doosri hat jaati hai. Checkbox kai choices ko ek saath on kar sakta hai. Do checkboxes ka name same ho sakta hai jab server ko list chahiye, aur value alag hoti hai. `checked` attribute shuruati state hai. Yeh value nahi hai. Value alag attribute hai. Amount 100 aur 500 radio hon to name amount ho aur values 100 aur 500 hon.

fieldset group ko box karta hai aur legend us group ka naam hota hai. 'Amount' legend hai, aur radios uske andar hain. Legend label ki tarah group ke liye kaam karta hai. Bina legend ke do radios ka matlab screen reader ko kam clear hota hai. Har radio ka apna label bhi hona chahiye, jo value dikhaye. Legend group ka sawal hai, label har option ka jawab hai. Div se fake group mat banao jab fieldset yeh kaam karta hai.

### 3.2 select aur option

:::steps
title: select aur option
subtitle: Jaise Paytm aur select aur option
nodes: select | option | value
captions: control | choice | sent
pill: ok | focus
step: 1. The control | select lambi list ko ek control mein rakhta hai. | focus: 0
step: 2. Each choice | option ek choice hai. | focus: 1
step: 3. What is sent | Selected option ka value submit hota hai. | focus: 2
:::

select element ek dropdown hai. Uske bacche option hote hain. option ka text woh hai jo user dekhta hai. option ka value woh hai jo submit hota hai. Agar value attribute nahi hai, to text hi value ban jata hai. Bank ka naam dikhana aur bank code bhejna isi tarah hota hai: text 'Example Bank', value 'EXBK'. Pehla option kabhi 'Select one' hota hai jiska value khali ho aur required select use accept na kare. Isse user ko ek asli choice karni padti hai.

Chhoti do ya teen choices ke liye radio aksar better hota hai, kyunki saari options dikhti hain. Lambi list, jaise sau banks, select mein behtar hoti hai. optgroup options ko heading de sakta hai, jaise public banks aur private banks. Multiple attribute select ko kai choices dene deta hai, lekin uska UI aksar mushkil hota hai. Shuruat mein single select rakho. Select ka bhi label hona chahiye, for aur id ke saath, bilkul text input ki tarah.

## 4. Submit aur checks

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment page form controls se amount aur id leta hai. Yeh Paytm ka private form nahi hai, sirf seekhne ka example hai.
en: A payment page like Paytm takes an amount and an id through form controls. This is a teaching example, not a private form from Paytm.
:::

:::steps
title: Submit aur checks
subtitle: Jaise Paytm ek pay button dikhaye
nodes: submit | button | Enter
captions: sends | does not send | keyboard
pill: ok | focus
step: 1. Send the form | type submit form bhejta hai. | focus: 0
step: 2. Do not send | type button form nahi bhejta. | focus: 1
step: 3. Keyboard | Enter aksar submit ko chala deta hai. | focus: 2
:::

### 4.1 Button ka type

:::steps
title: Button ka type
subtitle: Jaise Paytm aur Button ka type
nodes: submit | button | Enter
captions: sends | does not send | keyboard
pill: ok | focus
step: 1. Send the form | type submit form bhejta hai. | focus: 0
step: 2. Do not send | type button form nahi bhejta. | focus: 1
step: 3. Keyboard | Enter aksar submit ko chala deta hai. | focus: 2
:::

Form bhejne ka control button hona chahiye, div nahi. Form ke andar `<button>` ka default type submit hai. Iska matlab hai ki type na likho to button form bhej dega. Agar button sirf ek hint dikhana hai aur form nahi bhejna, to `type="button"` likho. `type="submit"` likhna clear hai, default pe bharosa kam karo. Input type submit bhi form bhejta hai, lekin button isliye better hai kyunki uske andar text aur thoda markup ho sakta hai. Pay shabd button ke andar likho, value attribute pe chhupa ke nahi.

User Enter dabakar bhi submit kar sakta hai jab focus ek text field mein ho. Isliye galat button ko default submit mat bana dena. Ek form mein ek primary submit rakho. Doosra button reset ho sakta hai, lekin reset aksar logon ko data mita deta hai, isliye use tab tak mat do jab tak zaroori na ho. Submit ke baad server answer dega. HTML sirf request banata hai. Success message server ke response se aata hai, button ke click se automatic nahi.

### 4.2 required aur limits

:::steps
title: required aur limits
subtitle: Jaise Paytm aur required aur limits
nodes: required | min | Server
captions: empty | range | real check
pill: ok | focus
step: 1. Empty is blocked | required khali field pe browser ko rokta hai. | focus: 0
step: 2. A range | min aur max number ki limit hain. | focus: 1
step: 3. The server checks | Browser check ko security mat samajhna. | focus: 2
:::

required boolean attribute hai. Field khali ho to browser form nahi bhejta aur message dikhata hai. min aur max number ya date ki limit hain. minlength aur maxlength text ki lambai hain. pattern ek regular expression hai jo poori value se match hona chahiye. Yeh tools jaldi galti pakadte hain. Inhe akela proof mat banao. Pattern ko itna tight mat likho ki valid UPI id reject ho jaye. Simple required aur clear label shuruat ke liye kaafi hain. Message ko sirf rang se mat dikhao.

novalidate attribute form pe browser checks band kar deta hai. Use tab use karo jab aap apna error UI dikha rahe ho, checks khatam karne ke liye nahi. Server har value ko phir se check kare, kyunki koi HTML hata kar request bhej sakta hai. Client check sirf vyakti ki madad hai. Neeche CSS labels aur text input ko padhne layak banati hai. Width 100 percent hai lekin max-width se field poori khidki jitni lambi nahi hoti. Font inherit se input page jaisa dikhta hai.

Yeh CSS labels ko block banati hai aur inputs ko page ka font deti hai. Yahan execute nahi hoti.

```css PayForm.css
label {
  display: block;
  margin-bottom: 0.35rem;
}
input[type="text"] {
  font: inherit;
  width: 100%;
  max-width: 24rem;
  padding: 0.5rem;
}
button {
  font: inherit;
  padding: 0.5rem 1rem;
}
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The action is the address where the form sends data. | action URL hai.
line: Use post when the form changes something. | Badlav ho to post.
line: The name is the key that gets submitted. | name submit hone wali key hai.
line: A label should stay visible. | Label dikhta rehna chahiye.
line: Radio buttons that share a name are one group. | Same name wali radios ek group hain.
line: A browser check is help, not security. | Browser check madad hai, security nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Form element.** form element controls ka group hota hai jo ek saath submit hote hain. action attribute woh URL hai jahan browser data bhejega. method attribute tarika hai. `get` values ko URL ke query string mein rakhta hai. Yeh search ke liye theek hai, kyunki result ko bookmark kiya ja sakta hai. `post` values ko request body mein rakhta hai. Payment, login, aur koi bhi change post hona chahiye. Password ya UPI id ko get mein mat daalo, kyunki URL logs aur history mein dikhta hai.
- **2. Labels aur text.** Har text field ke paas ek label hona chahiye. Label do tarike se jud sakta hai. Pehla: label ka for attribute input ke id ke barabar ho, jaise `for="upi"` aur `id="upi"`. Doosra: input ko label ke andar rakho, jaise radio buttons mein kiya jata hai. Dono tarike click area ko bada karte hain. Chhote screen pe yeh madad karta hai. Sirf placeholder pe bharosa mat karo. Placeholder gayab ho jata hai, aur contrast aksar kamzor hota hai. Label field ke upar ya uske bagal mein rehna chahiye.
- **3. Choices.** Radio buttons mein se ek chunta hai. Un sab ka name same hota hai aur value alag. Browser same name wali radios ko ek group maanta hai, isliye ek ko check karoge to doosri hat jaati hai. Checkbox kai choices ko ek saath on kar sakta hai. Do checkboxes ka name same ho sakta hai jab server ko list chahiye, aur value alag hoti hai. `checked` attribute shuruati state hai. Yeh value nahi hai. Value alag attribute hai. Amount 100 aur 500 radio hon to name amount ho aur values 100 aur 500 hon.
- **4. Submit aur checks.** Form bhejne ka control button hona chahiye, div nahi. Form ke andar `<button>` ka default type submit hai. Iska matlab hai ki type na likho to button form bhej dega. Agar button sirf ek hint dikhana hai aur form nahi bhejna, to `type="button"` likho. `type="submit"` likhna clear hai, default pe bharosa kam karo. Input type submit bhi form bhejta hai, lekin button isliye better hai kyunki uske andar text aur thoda markup ho sakta hai. Pay shabd button ke andar likho, value attribute pe chhupa ke nahi.

## Practice Questions

1. get aur post mein farak kya hai?

:::answer
**Jawab:** get values URL mein rakhta hai. post unhe request body mein rakhta hai.

1. Search get ho sakta hai.
2. Payment aur login post hone chahiye.
3. Password ko URL mein mat daalo.

**Edges:** Method na likho to default get hota hai.
:::

2. name aur id alag kyun hain?

:::answer
**Jawab:** name submission ki key hai. id label ke for se judta hai aur page pe unique hota hai.

1. Bina name ke control submit nahi hota.
2. Radios ek name share karte hain.
3. id doosre element se clash nahi karni chahiye.

**Edges:** Same shabd dono mein ho sakta hai, matlab phir bhi alag hai.
:::

3. Label ko input se kaise jodte ho?

:::answer
**Jawab:** for ko input ke id ke barabar rakho, ya input ko label ke andar rakho.

1. Label hamesha dikhta hai.
2. Placeholder label nahi hai.
3. Label pe click se field focus hoti hai.

**Edges:** for galat id pe ho to click kahin nahi le jata.
:::

4. Radio group ek choice kaise rakhta hai?

:::answer
**Jawab:** Same name wali radios ek group hain. Alag value submit hoti hai.

1. checked shuruati state hai.
2. fieldset aur legend group ka naam dete hain.
3. Har option ka apna label hota hai.

**Edges:** Unchecked checkbox submit nahi hota.
:::

5. Form ke andar button ka default type kya hai?

:::answer
**Jawab:** Default type submit hai. Jo button form na bheje, uspe type button likho.

1. type submit ko likh kar clear rakho.
2. Enter text field se bhi submit kar sakta hai.
3. Div ko submit control mat banao.

**Edges:** Reset button aksar data mita deta hai.
:::

6. required security kyun nahi hai?

:::answer
**Jawab:** Browser khali field rok sakta hai, lekin request ko HTML ke bina bhi bheja ja sakta hai.

1. required jaldi galti dikhata hai.
2. Server value ko phir check kare.
3. novalidate checks khatam karne ke liye nahi hai.

**Edges:** Bahut tight pattern valid id ko reject kar sakta hai.
:::

## Assignment

PayForm.html banao. form ka method post aur action /pay ho. Ek text input UPI id ke liye ho, uska label for aur id se juda ho, aur required ho. Do radio buttons amount 100 aur 500 ke hon, same name ke saath, fieldset aur legend ke andar. Submit button ka type submit ho aur text Pay ho. Ek extra button type button rakho jo form na bheje. PayForm.css mein label ko block banao aur text input pe font inherit, width, aur padding do. Browser mein khali submit try karo aur required message dekho.

## Q&A

:::qa
form ka action aur method kya karte hain?
---
action woh URL hai jahan browser data bhejta hai. method batata hai ki values query string mein jayengi ya request body mein. get search ke liye theek hai. post payment aur login ke liye hai.

Method na likho to default get hota hai. Password aur UPI id URL mein nahi jaane chahiye, kyunki URL history aur logs mein reh sakta hai. action ko guess pe mat chhodo.
:::

:::qa
Label placeholder se better kyun hai?
---
Label field ka matlab hamesha dikhata hai. Placeholder type karte hi gayab ho jata hai aur aksar halka rang hota hai. for aur id se label click field ko focus karta hai.

Input ko label ke andar rakhna doosra sahi tarika hai, khas kar radio pe. Help text alag rakho. Placeholder ko label ki jagah mat use karo.
:::

:::qa
Radio aur checkbox kaun sa data bhejte hain?
---
Radio group same name share karta hai aur sirf checked value jati hai. Checkbox jo checked nahi hai woh submit nahi hota. value attribute woh data hai, checked sirf state hai.

fieldset aur legend group ka sawal batate hain. Har option ka apna label hona chahiye. Do ya teen options ke liye radio select se zyada clear ho sakta hai.
:::

:::qa
select ki value aur text alag kaise hain?
---
option ka text user dekhta hai. value submit hoti hai. Bank ka naam text ho sakta hai aur bank code value. Agar value attribute na ho to text hi value ban jata hai.

Khali value wala pehla option required select ko rukne deta hai jab tak user asli choice na kare. Select ko bhi label chahiye. Lambi list select mein rakho, chhoti list radio mein.
:::

:::qa
Button type submit aur type button mein kya farak hai?
---
submit form bhejta hai. button type form nahi bhejta. Form ke andar button ka default submit hai, isliye type likhna better hai. Enter key bhi text field se submit chala sakti hai.

Submit control div nahi hona chahiye. Button ke andar visible text rakho. Reset aksar data mita deta hai, isliye use casually mat do.
:::

:::qa
Browser validation security kyun nahi hai?
---
required, min, max, aur pattern user ko jaldi galti dikhate hain. Koi in attributes ko hata kar same URL pe request bhej sakta hai. Isliye server ko har value phir se check karni chahiye.

novalidate sirf browser bubble band karta hai. Use apna error text dikhane ke liye use karo, checks khatam karne ke liye nahi. Client check madad hai, proof nahi.
:::

