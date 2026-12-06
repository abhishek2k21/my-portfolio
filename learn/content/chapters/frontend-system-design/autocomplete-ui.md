---
title: Autocomplete
slug: autocomplete-ui
section: frontend-system-design
code: js
description: "Autocomplete trimmed query bhejta hai aur latest id ki hits dikhata hai. Purani response stale hai. Sirf space empty-query hai. Khaali hits empty hain. null error hai. Arrow keys active item chalti hain aur escape list band karta hai."
tags: [autocomplete, debounce, stale, keyboard]
---

## Introduction

Autocomplete woh idea hai jiska naam pehle lena chahiye. Autocomplete us cheez ki chhoti hits list dikhata hai jo user ne type ki, aur purani query ki response ko ignore karta hai. Google Maps pehli id ke liye stale, latest query ke liye ok:Delhi, aur spaces ke liye empty-query print karta hai. Client state query, hits, active index, status, aur latest id hai. Enter commit karta hai. Escape band karta hai. Empty query kuch nahi bhejti. Empty hits ka matlab search ko kuch nahi mila. Null hits error hain, khaali list nahi. Bolte waqt latest query ko stale response se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. del ki response tab aati hai jab user Delhi type kar chuka ho aur list ko replace kar deti hai. Client ne stale id paint kar di. Latest id rakho. Har purana payload drop karo, error bhi. Google Maps ko Delhi ki hits dikhani chahiye, del ki late hits nahi. Main sirf latest query render karta hoon. Purani response stale hai.

## 1. Requirements

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles the latest hits for a place query, and an older city ignored. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Requirements
subtitle: Jaise Google Maps suggest box ko kaun se cases chahiye dikhaye
nodes: Type | Late | Keys
captions: query | stale | move
pill: ok | focus
step: 1. Type | Trimmed query hi jaati hai. | focus: 0
step: 2. Late | Purani response stale hai. | focus: 1
step: 3. Keys | Arrows aur escape list chalaate hain. | focus: 2
:::

### 1.1 Cases

:::steps
title: Cases
subtitle: Jaise Google Maps aur Cases
nodes: Type | Late | Keys
captions: query | stale | move
pill: ok | focus
step: 1. Type | Trimmed query hi jaati hai. | focus: 0
step: 2. Late | Purani response stale hai. | focus: 1
step: 3. Keys | Arrows aur escape list chalaate hain. | focus: 2
:::

The requirements woh idea hai jiska naam pehle lena chahiye. Typing, debounce, stale responses, empty query, empty hits, error, aur keyboard cover karo. Bina pause har key pe mat bhejo. Google Maps place search picture hai: kuch letters, phir chhoti list. Component library ka naam lene se pehle cases kaho. Highlight commit nahi hai. Enter active hit commit karta hai. Bolte waqt highlight ko commit se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Design sirf input ke neeche happy list dikhata hai. Tez typing, no results, aur fail network woh screens hain jinpe log pahunchte hain. Stale, empty-query, empty, aur error ko alag results kaho. Google Maps box toota nahi lagna chahiye jab place missing ho. Main stale, empty, aur error cover karta hoon, sirf happy list nahi.

### 1.2 Debounce

:::steps
title: Debounce
subtitle: Jaise Google Maps aur Debounce
nodes: Pause | New | Skip
captions: wait | id | blank
pill: ok | focus
step: 1. Pause | Chhoti pause ke baad request jaati hai. | focus: 0
step: 2. New | Nayi query nayi id leti hai. | focus: 1
step: 3. Skip | Khaali query request nahi bhejti. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Debounce hai. Debounce type ke baad chhoti pause ka intezar karta hai phir bhejta hai. Har send ko nayi id milti hai. Khaali query kabhi nahi bhejti. Google Maps ko Delhi ke har letter pe server nahi bulana chahiye. Pause lesson choice hai. Use company setting mat banao. Agar user pause ke dauran Enter dabaye, turant bhej sakte ho. Bolte waqt pause ko har key se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Har keystroke bhejta hai, aur sabse slow response aakhir mein paint hoti hai. Pause nahi thi aur latest id nahi thi. Debounce karo, phir latest id rakho. Google Maps list last letters ke saath chale, sabse slow request ke saath nahi. Main query debounce karta hoon aur latest id rakhta hoon.

## 2. API aur state

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles the latest hits for a place query, and an older city ignored. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: API aur state
subtitle: Jaise Google Maps query hits aur id kaise rehte hain dikhaye
nodes: Old | Hit | Blank
captions: stale | Delhi | query
pill: ok | focus
step: 1. Old | Pehli id stale hai. | focus: 0
step: 2. Hit | Latest id ok:Delhi hai. | focus: 1
step: 3. Blank | Spaces empty-query hain. | focus: 2
:::

### 2.1 Response

:::steps
title: Response
subtitle: Jaise Google Maps aur Response
nodes: Old | Hit | Blank
captions: stale | Delhi | query
pill: ok | focus
step: 1. Old | Pehli id stale hai. | focus: 0
step: 2. Hit | Latest id ok:Delhi hai. | focus: 1
step: 3. Blank | Spaces empty-query hain. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The response kya hai. Hit list pehle label ke saath ok return karti hai. Khaali list empty hai. Null error hai. Blank query search nahi banti. Google Maps stale, ok:Delhi, aur empty-query print karta hai. Khaali list ko network error mat maano. Server order rakho. Pehla hit server ka pehla hit hai. Bolte waqt empty hits ko error se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. No matches laal error dikhata hai, isliye user samajhta hai network mar gaya. Empty aur error same screen the. No matches pe shaant empty line dikhao, aur asli error pe retry. Google Maps ko kehna chahiye kuch match nahi hua, yeh nahi ki search crash ho gayi. Empty hits error nahi hain. Null hits error hain.

Yeh file plain Node hai. Purani query stale hai. Latest query pehla hit ok hai. Sirf space empty-query hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js PlaceSearch.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
let latest = 0;
function begin() { latest += 1; return latest; }
function search(id, q, hits) {
  if (id !== latest) return "stale";
  const query = String(q).trim();
  if (!query) return "empty-query";
  if (hits === null) return "error";
  if (!hits.length) return "empty";
  return "ok:" + hits[0];
}
const first = begin();
const second = begin();
console.log(search(first, "del", ["Delhi"]));
console.log(search(second, "del", ["Delhi"]));
console.log(search(second, "  ", ["Delhi"]));
```

**Expected output**

```output
stale
ok:Delhi
empty-query
```

### 2.2 Fields

:::steps
title: Fields
subtitle: Jaise Google Maps aur Fields
nodes: Query | Hits | Index
captions: text | list | keys
pill: ok | focus
step: 1. Query | Query input ka text hai. | focus: 0
step: 2. Hits | Hits latest response hain. | focus: 1
step: 3. Index | Active index keyboard ka hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Five fields hai. Query, hits, active index, status, aur latest id rakho. Input query badalta hai. Enter active hit ko query mein likhta hai. Google Maps Delhi highlight kar sakta hai aur use sirf Enter pe commit kar sakta hai. Nayi hit list aane pe active index 0 karo. Error status user ke type ki hui query nahi mitati. Bolte waqt query ko active hit se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Highlight move har arrow pe input rewrite karta hai, isliye user nahi dekh pata kya type kiya. Highlight aur commit same write the. Arrows pe index badlo. Enter pe input likho. Google Maps arrow ko pehle se type hue letters nahi mitane chahiye. Arrows highlight chalate hain. Enter commit karta hai.

## 3. Keyboard

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles the latest hits for a place query, and an older city ignored. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Keyboard
subtitle: Jaise Google Maps arrows list ko input se alag kaise chalate hain dikhaye
nodes: Down | Up | Esc
captions: next | stop | close
pill: ok | focus
step: 1. Down | Down active:1 hai. | focus: 0
step: 2. Up | Up zero pe active:0 rukta hai. | focus: 1
step: 3. Esc | Escape closed hai. | focus: 2
:::

### 3.1 Keys

:::steps
title: Keys
subtitle: Jaise Google Maps aur Keys
nodes: Down | Up | Esc
captions: next | stop | close
pill: ok | focus
step: 1. Down | Down active:1 hai. | focus: 0
step: 2. Up | Up zero pe active:0 rukta hai. | focus: 1
step: 3. Esc | Escape closed hai. | focus: 2
:::

The keys woh idea hai jiska naam pehle lena chahiye. Down aage badhta hai aur last item pe rukta hai. Up zero pe rukta hai. Escape list band karta hai aur query waise hi chhodta hai jaise type hui. Google Maps active:1, active:0, aur closed print karta hai. Khaali list kisi bhi arrow pe empty return karti hai. Band list pe Enter raw query submit kar sakta hai. Khuli list pe Enter active hit commit karta hai. Bolte waqt escape ko enter se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Escape poora input mita deta hai, isliye user place ka naam kho deta hai. Close aur clear same action the. Escape list band karta hai. Alag clear control query khali karta hai. Google Maps escape suggestions chhupaye aur typed text rakhe. Escape list band karta hai. Query delete nahi karta.

Yeh file plain Node hai. Down agle item pe jaata hai. Up zero se upar nahi jaata. Escape list band karta hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js SuggestKeys.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function move(index, key, len) {
  if (!len) return "empty";
  if (key === "down") return "active:" + Math.min(index + 1, len - 1);
  if (key === "up") return "active:" + Math.max(index - 1, 0);
  if (key === "esc") return "closed";
  return "active:" + index;
}
console.log(move(0, "down", 3));
console.log(move(0, "up", 3));
console.log(move(1, "esc", 3));
```

**Expected output**

```output
active:1
active:0
closed
```

### 3.2 Announce

:::steps
title: Announce
subtitle: Jaise Google Maps aur Announce
nodes: Count | Active | Busy
captions: say | name | wait
pill: ok | focus
step: 1. Count | List khulne pe count bataya ja sakta hai. | focus: 0
step: 2. Active | Active item ka naam bataya ja sakta hai. | focus: 1
step: 3. Busy | Loading ko results mat kaho. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A status hai. Assistive tech ko batao kitni hits aayi aur kaun active hai. Loading result nahi hai. Google Maps teen places announce kar sakta hai, phir arrows pe active naam. Listbox role aur active option saath rehte hain. Plain div list kaafi nahi. Jab tak list khuli na ho, input se arrow keys mat chheeno. Bolte waqt count ko loading se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. List clicks ka div hai, isliye arrows kuch nahi karte aur naam nahi hai. Control aisi list nahi thi jise keyboard use kar sake. Names wali list use karo, active index ke saath, aur escape se band karo. Google Maps suggestion pointer ke bina pahunchne layak honi chahiye. List ke naam hain aur keyboard path hai. Loading hit nahi hai.

## 4. Edges

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles the latest hits for a place query, and an older city ignored. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Edges
subtitle: Jaise Google Maps stale empty aur error suggest mein kaise alag hain dikhaye
nodes: Id | Drop | Keep
captions: new | old | type
pill: ok | focus
step: 1. Id | Har send nayi id hai. | focus: 0
step: 2. Drop | Purani id drop hoti hai. | focus: 1
step: 3. Keep | Error query ko nahi mitata. | focus: 2
:::

### 4.1 Stale

:::steps
title: Stale
subtitle: Jaise Google Maps aur Stale
nodes: Id | Drop | Keep
captions: new | old | type
pill: ok | focus
step: 1. Id | Har send nayi id hai. | focus: 0
step: 2. Drop | Purani id drop hoti hai. | focus: 1
step: 3. Keep | Error query ko nahi mitata. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Stale hits kya hai. Sirf latest id hits replace kar sakti hai. Purani error nayi list clear nahi karti, aur nayi error typed query delete nahi karti. Google Maps del ko drop kar deta hai jab Delhi ki request latest ho. Ids compare karo, yeh nahi ki kaun si response aakhir mein aayi. Agar user box clear kare, latest aage badha kar purani ids ka matlab hatao aur empty-query dikhao. Bolte waqt latest id ko arrival order se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jo packet aakhir mein aaye woh jeetega, isliye slow del Delhi ko overwrite kar deta hai. Arrival order query order nahi hai. Request ke saath id store karo aur mismatch ignore karo. Google Maps ko del ki cities nahi dikhani chahiye jab user Delhi likh chuka ho. Main response ko latest id se match karta hoon. Arrival time decide nahi karti.

### 4.2 Empty aur error

:::steps
title: Empty aur error
subtitle: Jaise Google Maps aur Empty aur error
nodes: Blank | Zero | Fail
captions: close | quiet | retry
pill: ok | focus
step: 1. Blank | Empty query list band karti hai. | focus: 0
step: 2. Zero | Zero hits shaant empty hain. | focus: 1
step: 3. Fail | Error retry deta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Three empties hai. Empty query ka matlab search mat karo. Empty hits ka matlab kuch match nahi hua. Error ka matlab request fail hui aur retry theek hai. Google Maps spaces pe band hota hai, khaali list pe kehta hai kuch match nahi hua, aur null pe retry karta hai. Empty ya error ke baad spinner up mat chhodo. Retry nayi id aur wahi trimmed query use karta hai. Bolte waqt empty-query ko empty hits se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Fail request no matches dikhati hai, isliye user bina reason ke alag spelling chunta hai. Error ko empty ki tarah dikha diya gaya. Error pe retry dikhao aur no matches pe shaant line. Google Maps ko spelling pe ilzaam nahi lagana chahiye jab network fail ho. Empty query, no matches, aur error teen alag screens hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Autocomplete must handle stale, empty query, empty hits, and error. | Happy list akeli requirement nahi hoti.
line: I debounce, then I send the trimmed query with a new id. | Har letter pe request nahi jaani chahiye.
line: Only the latest id may replace the hits. | Slow packet Delhi ko overwrite nahi karta.
line: Empty hits are not an error. Null hits are an error. | No matches pe retry nahi hota.
line: Arrows move the highlight. Enter commits. Escape closes. | Escape query ko delete nahi karta.
line: I announce the count and the active name. | Loading ko result nahi kehte.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** The requirements woh idea hai jiska naam pehle lena chahiye. Typing, debounce, stale responses, empty query, empty hits, error, aur keyboard cover karo. Bina pause har key pe mat bhejo. Google Maps place search picture hai: kuch letters, phir chhoti list. Component library ka naam lene se pehle cases kaho. Highlight commit nahi hai. Enter active hit commit karta hai. Bolte waqt highlight ko commit se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. API aur state.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The response kya hai. Hit list pehle label ke saath ok return karti hai. Khaali list empty hai. Null error hai. Blank query search nahi banti. Google Maps stale, ok:Delhi, aur empty-query print karta hai. Khaali list ko network error mat maano. Server order rakho. Pehla hit server ka pehla hit hai. Bolte waqt empty hits ko error se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Keyboard.** The keys woh idea hai jiska naam pehle lena chahiye. Down aage badhta hai aur last item pe rukta hai. Up zero pe rukta hai. Escape list band karta hai aur query waise hi chhodta hai jaise type hui. Google Maps active:1, active:0, aur closed print karta hai. Khaali list kisi bhi arrow pe empty return karti hai. Band list pe Enter raw query submit kar sakta hai. Khuli list pe Enter active hit commit karta hai. Bolte waqt escape ko enter se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Edges.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Stale hits kya hai. Sirf latest id hits replace kar sakti hai. Purani error nayi list clear nahi karti, aur nayi error typed query delete nahi karti. Google Maps del ko drop kar deta hai jab Delhi ki request latest ho. Ids compare karo, yeh nahi ki kaun si response aakhir mein aayi. Agar user box clear kare, latest aage badha kar purani ids ka matlab hatao aur empty-query dikhao. Bolte waqt latest id ko arrival order se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Autocomplete ko kaun si requirements chahiye?

:::answer
**Jawab:** Box ko type, stale response, empty query, empty hits, error, aur keyboard cover karna hai. Har keystroke request nahi bhejni chahiye.

1. Trim ke baad khaali query search nahi hoti.
2. Latest id hi list badalti hai.
3. Arrow keys list mein chalti hain.

**Edges:** Bahut tez typing purani city dikha sakti hai.
:::

2. API shape kya hai?

:::answer
**Jawab:** Request mein trimmed query jaati hai. Response hits ki list hai ya error. Pehla hit tabhi dikhta hai jab list khaali na ho.

1. ok:Delhi pehla hit hai.
2. Khaali list empty hai.
3. null hits error hai.

**Edges:** Server rank ko client dubara sort mat karo bina reason ke.
:::

3. Client state mein kya hai?

:::answer
**Jawab:** Client query, hits, active index, status, aur latest id rakhta hai. Input ka text list ka selection nahi hota jab tak user choose na kare.

1. Query jo dikhti hai woh input hai.
2. Active index keyboard ka hai.
3. Choose hit ko input mein likhta hai.

**Edges:** Highlight aur committed value alag hain.
:::

4. Stale suggest kya karta hai?

:::answer
**Jawab:** Jo id latest nahi woh stale hai. Purani city nayi query ke upar nahi likhi jaati.

1. Pehli id stale hai.
2. Doosri id ok:Delhi hai.
3. Stale error list ko nahi mitaata.

**Edges:** Slow network aksar isi bug ko dikhata hai.
:::

5. Empty query aur empty hits mein farak kya hai?

:::answer
**Jawab:** Trim ke baad khaali query empty-query hai aur request nahi jaati. Hits khaali hon to empty hai, matlab search hui aur kuch nahi mila.

1. Spaces empty-query hain.
2. Khaali hits empty hain.
3. Error alag screen hai.

**Edges:** Empty ko error mat likho.
:::

6. Keyboard list ko kaise chalaata hai?

:::answer
**Jawab:** Down agla item hai, up zero pe rukta hai, escape list band karta hai. Enter active hit commit karta hai.

1. active:1 down hai.
2. active:0 up ki seema hai.
3. closed escape hai.

**Edges:** Khaali list pe arrows empty rehte hain.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Do queries overlap karo. Purani stale, nayi ok:Delhi, aur spaces empty-query hone chahiye. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Google Maps ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Suggest box ko pehle kaun se cases cover karne hain?
---
Seedha jawab yeh hai. Box ko type, stale response, empty query, empty hits, error, aur keyboard cover karna hai. Har keystroke request nahi bhejni chahiye. Trim ke baad khaali query search nahi hoti. Google Maps jaisa chhota scene yeh point pakad leta hai. Latest id hi list badalti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bahut tez typing purani city dikha sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Arrow keys list mein chalti hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab suggestions hon, debounce aur request id rakho.
:::

:::qa
Suggest response mein kya aata hai?
---
Seedha jawab yeh hai. Request mein trimmed query jaati hai. Response hits ki list hai ya error. Pehla hit tabhi dikhta hai jab list khaali na ho. ok:Delhi pehla hit hai. Google Maps jaisa chhota scene yeh point pakad leta hai. Khaali list empty hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Server rank ko client dubara sort mat karo bina reason ke. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. null hits error hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab query bhejo, trim karo aur latest id rakho.
:::

:::qa
Input aur list alag kyun rehti hain?
---
Seedha jawab yeh hai. Client query, hits, active index, status, aur latest id rakhta hai. Input ka text list ka selection nahi hota jab tak user choose na kare. Query jo dikhti hai woh input hai. Google Maps jaisa chhota scene yeh point pakad leta hai. Active index keyboard ka hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Highlight aur committed value alag hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Choose hit ko input mein likhta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab user Enter dabaye tab hi value commit karo.
:::

:::qa
Del ki response Delhi ke baad kyun nahi dikhni chahiye?
---
Seedha jawab yeh hai. Jo id latest nahi woh stale hai. Purani city nayi query ke upar nahi likhi jaati. Pehli id stale hai. Google Maps jaisa chhota scene yeh point pakad leta hai. Doosri id ok:Delhi hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Slow network aksar isi bug ko dikhata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Stale error list ko nahi mitaata. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab query badle, nayi id rakho.
:::

:::qa
Space dabane pe list kyun band hoti hai?
---
Seedha jawab yeh hai. Trim ke baad khaali query empty-query hai aur request nahi jaati. Hits khaali hon to empty hai, matlab search hui aur kuch nahi mila. Spaces empty-query hain. Google Maps jaisa chhota scene yeh point pakad leta hai. Khaali hits empty hain. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Empty ko error mat likho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Error alag screen hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab query khaali ho, list band karo.
:::

:::qa
Arrow keys input cursor se alag kyun hain?
---
Seedha jawab yeh hai. Down agla item hai, up zero pe rukta hai, escape list band karta hai. Enter active hit commit karta hai. active:1 down hai. Google Maps jaisa chhota scene yeh point pakad leta hai. active:0 up ki seema hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Khaali list pe arrows empty rehte hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. closed escape hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab list khuli ho, arrows usi pe rakho.
:::

