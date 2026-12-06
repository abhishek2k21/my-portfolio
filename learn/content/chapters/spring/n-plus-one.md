---
title: "N+1 queries"
slug: n-plus-one
section: spring
description: "N+1 ko order 12 aur amount 100 se samjho, kyunki ek list query ke baad har row ki alag query hoti hai."
tags: [n-plus-one, join-fetch, lazy]
---

## Introduction

N+1 queries woh rule hai jo backend interview mein zor se bolna chahiye. N+1 ka matlab hai pehli query N parents laati hai, phir har parent ke child ke liye ek extra query chalti hai. Ek tasveer jo madad karti hai: teen parcels ki list ek baar maangi, phir har parcel ka bill alag se counter se pucha. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Extra queries, Yeh dikhta kyun hai, Fix, Notice kaise karo. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: teen orders pe queries 4 hoti hain, ek list aur teen children, jab tak join na ho. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Extra queries

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ke ek seekhne wale scene mein a system like Myntra could fetch a list and its children without one query per row. Yeh Myntra ka private number nahi hai, kyunki andar ka design humein pata nahi, aur N+1 queries sirf padhai ka example hai.
en: In a public learning example, a system like Myntra could fetch a list and its children without one query per row. This is not a private number and not an internal design from Myntra.
:::

:::steps
title: Extra queries
subtitle: Jaise Myntra teen orders pe char queries dikhaye
nodes: List | Loop | Count
captions: 1 query | N queries | 1+N
pill: ok | focus
step: 1. List | Order 12 aur amount 100 is node List pe rakho. 1 plus N ka formula hai: parent list ki ek query, aur har parent ki child query. | focus: 0
step: 2. Loop | Ab Loop pe jao aur sample chalao. Teen orders ke liye queries 4 hoti hain, aur sample order 12 amount 100 dikhata hai. | focus: 1
step: 3. Count | Akhiri node Count pe boundary check karo. N ko page size samjho. Page bada karoge to extra queries bhi badhengi. | focus: 2
:::

Rule ko ek baar chala kar seekho. Extra query woh hai jo loop ke andar chup kar database tak jaati hai. Execution chhoti hai: order 12, amount 100. Teen orders mein queries 1 plus 3, yaani 4, hoti hain, aur sample order 12 ki amount 100 hai. Uske baad Extra queries woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Ek order pe problem chhoti dikhti hai. Sau orders pe wahi pattern sau extra queries ban jata hai. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Extra queries kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 1 plus N

:::steps
title: 1 plus N
subtitle: Jaise Myntra aur 1 plus N
nodes: List | Loop | Count
captions: 1 query | N queries | 1+N
pill: ok | focus
step: 1. List | Order 12 aur amount 100 is node List pe rakho. 1 plus N ka formula hai: parent list ki ek query, aur har parent ki child query. | focus: 0
step: 2. Loop | Ab Loop pe jao aur sample chalao. Teen orders ke liye queries 4 hoti hain, aur sample order 12 amount 100 dikhata hai. | focus: 1
step: 3. Count | Akhiri node Count pe boundary check karo. N ko page size samjho. Page bada karoge to extra queries bhi badhengi. | focus: 2
:::

1 plus N ka matlab yeh hai. 1 plus N ka formula hai: parent list ki ek query, aur har parent ki child query. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Teen orders ke liye queries 4 hoti hain, aur sample order 12 amount 100 dikhata hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. N ko page size samjho. Page bada karoge to extra queries bhi badhengi. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se 1 plus N poora nahi hota.

Yeh program 1 plus N ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java CountNPlusOne.java run
public class CountNPlusOne {
    public static void main(String[] args) {
        // concept-model counts 1 query for the list plus 1 query per order
        int orders = 3;
        int queries = 1 + orders;
        System.out.println("queries " + queries + " sample order 12 amount 100");
    }
}
```

**Expected output**

```output
queries 4 sample order 12 amount 100
```

### 1.2 Teen orders char queries

:::steps
title: Teen orders char queries
subtitle: Jaise Myntra aur Teen orders char queries
nodes: 3 | 1 | 4
captions: parents | plus each | total
pill: ok | focus
step: 1. 3 | Order 12 aur amount 100 is node 3 pe rakho. Chhota count whiteboard pe likho. Teen parents, char round trips. | focus: 0
step: 2. 1 | Ab 1 pe jao aur sample chalao. Order ids mein 12 hai, amount 100 usi sample pe hai, lekin query count 4 tab bhi hai. | focus: 1
step: 3. 4 | Akhiri node 4 pe boundary check karo. Sirf ek order test karoge to 2 queries dikhengi aur bug chhota lagega. Teen se count karo. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Order ids mein 12 hai, amount 100 usi sample pe hai, lekin query count 4 tab bhi hai. Is walk ka naam Teen orders char queries hai. Chhota count whiteboard pe likho. Teen parents, char round trips. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Sirf ek order test karoge to 2 queries dikhengi aur bug chhota lagega. Teen se count karo. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Teen orders char queries ko edge ke bina chhodna nahi chahiye.

## 2. Yeh dikhta kyun hai

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ke ek seekhne wale scene mein a system like Myntra could fetch a list and its children without one query per row. Yeh Myntra ka private number nahi hai, kyunki andar ka design humein pata nahi, aur N+1 queries sirf padhai ka example hai.
en: In a public learning example, a system like Myntra could fetch a list and its children without one query per row. This is not a private number and not an internal design from Myntra.
:::

:::steps
title: Yeh dikhta kyun hai
subtitle: Jaise Myntra order 12 ka child loop mein load ho dikhaye
nodes: Parent | Touch | Load
captions: order loaded | items read | new query
pill: ok | focus
step: 1. Parent | Order 12 aur amount 100 is node Parent pe rakho. Lazy list shuru mein khali proxy hoti hai. Use padhte hi database call hoti hai. | focus: 0
step: 2. Touch | Ab Touch pe jao aur sample chalao. Order 12 amount 100 parent query mein aa chuka hota hai, lekin uske items alag query se aate hain. | focus: 1
step: 3. Load | Akhiri node Load pe boundary check karo. Session band hone ke baad lazy touch karoge to error aayega, extra query bhi nahi. | focus: 2
:::

Ek hi order ki kahani rakho. Lazy association ka matlab hai child tab load hota hai jab pehli baar use chhuo. Hisaab ya status check zor se bolo. Loop teen orders pe chale aur har ek ka item padhe, to order 12 amount 100 ke saath teen extra queries mein se ek ban jata hai. Amount 100 wala yeh concrete line hi Yeh dikhta kyun hai padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. JSON serializer bhi field padh kar lazy load chala sakta hai, aapke loop ke bina. Phir success sample dobara bolo: order 12, amount 100, naam Yeh dikhta kyun hai. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Lazy list

:::steps
title: Lazy list
subtitle: Jaise Myntra aur Lazy list
nodes: Parent | Touch | Load
captions: order loaded | items read | new query
pill: ok | focus
step: 1. Parent | Order 12 aur amount 100 is node Parent pe rakho. Lazy list shuru mein khali proxy hoti hai. Use padhte hi database call hoti hai. | focus: 0
step: 2. Touch | Ab Touch pe jao aur sample chalao. Order 12 amount 100 parent query mein aa chuka hota hai, lekin uske items alag query se aate hain. | focus: 1
step: 3. Load | Akhiri node Load pe boundary check karo. Session band hone ke baad lazy touch karoge to error aayega, extra query bhi nahi. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Lazy list shuru mein khali proxy hoti hai. Use padhte hi database call hoti hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 parent query mein aa chuka hota hai, lekin uske items alag query se aate hain. Yahi Lazy list hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Session band hone ke baad lazy touch karoge to error aayega, extra query bhi nahi. Amount 100 ko Lazy list ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Lazy list ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 2.2 Har item ek call

:::steps
title: Har item ek call
subtitle: Jaise Myntra aur Har item ek call
nodes: Item | Call | Sum
captions: one child | one sql | adds up
pill: ok | focus
step: 1. Item | Order 12 aur amount 100 is node Item pe rakho. Har item ka alag call isliye hota hai kyunki association ne pehle se data nahi maanga. | focus: 0
step: 2. Call | Ab Call pe jao aur sample chalao. Teen items mein se ek order 12 ka hai amount 100 ke saath, aur uske liye bhi ek call jaati hai. | focus: 1
step: 3. Sum | Akhiri node Sum pe boundary check karo. Cache laga doge to pehli request phir bhi N plus 1 rahegi. Cache doosri request ko bachata hai, pehli ko nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Teen items mein se ek order 12 ka hai amount 100 ke saath, aur uske liye bhi ek call jaati hai. Right side pe naam Har item ek call likho. Har item ka alag call isliye hota hai kyunki association ne pehle se data nahi maanga. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Cache laga doge to pehli request phir bhi N plus 1 rahegi. Cache doosri request ko bachata hai, pehli ko nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Har item ek call samjha rahe ho.

## 3. Fix

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ke ek seekhne wale scene mein a system like Myntra could fetch a list and its children without one query per row. Yeh Myntra ka private number nahi hai, kyunki andar ka design humein pata nahi, aur N+1 queries sirf padhai ka example hai.
en: In a public learning example, a system like Myntra could fetch a list and its children without one query per row. This is not a private number and not an internal design from Myntra.
:::

:::steps
title: Fix
subtitle: Jaise Myntra teen orders ek join se aayein dikhaye
nodes: Parent | Join | Child
captions: orders | one sql | items
pill: ok | focus
step: 1. Parent | Order 12 aur amount 100 is node Parent pe rakho. Join fetch query mein hi child columns le aata hai, baad ke loop ko alag call ki zaroorat nahi rehti. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Teen orders aur sample 12 ab ek query mein aate hain, amount 100 usi result mein hota hai. | focus: 1
step: 3. Child | Akhiri node Child pe boundary check karo. Bahut bade collection pe ek hi join bahut si rows bana sakta hai. Kabhi do queries, parents phir children by ids, behtar hoti hain. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Teen orders ab queries 1 hoti hain, sample id 12 ke saath. Is case ke saath sample order 12 aur amount 100 bhi rakho. Is walk ka naam Fix hai. Join fetch parent aur child ko ek SQL mein laata hai. Entity graph bhi wahi irada likhta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Join ke saath paging karoge to rows duplicate ho sakti hain aur page size jhoot bol sakti hai. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Fix ko edge ke bina chhodna nahi chahiye.

### 3.1 Join fetch

:::steps
title: Join fetch
subtitle: Jaise Myntra aur Join fetch
nodes: Parent | Join | Child
captions: orders | one sql | items
pill: ok | focus
step: 1. Parent | Order 12 aur amount 100 is node Parent pe rakho. Join fetch query mein hi child columns le aata hai, baad ke loop ko alag call ki zaroorat nahi rehti. | focus: 0
step: 2. Join | Ab Join pe jao aur sample chalao. Teen orders aur sample 12 ab ek query mein aate hain, amount 100 usi result mein hota hai. | focus: 1
step: 3. Child | Akhiri node Child pe boundary check karo. Bahut bade collection pe ek hi join bahut si rows bana sakta hai. Kabhi do queries, parents phir children by ids, behtar hoti hain. | focus: 2
:::

Reviewer poochta hai ki Join fetch ek request pe kya badalta hai. Join fetch query mein hi child columns le aata hai, baad ke loop ko alag call ki zaroorat nahi rehti. Jawab sample se do, arrow wale diagram se nahi. Teen orders aur sample 12 ab ek query mein aate hain, amount 100 usi result mein hota hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh Join fetch ka happy path hai. Phir yeh break lagao: Bahut bade collection pe ek hi join bahut si rows bana sakta hai. Kabhi do queries, parents phir children by ids, behtar hoti hain. Dono check boli hui answer mein hone chahiye.

Yeh program Join fetch ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java CountJoinFetch.java run
public class CountJoinFetch {
    public static void main(String[] args) {
        // concept-model of one join query for the same 3 orders
        int orders = 3;
        int queries = 1;
        System.out.println("queries " + queries + " orders " + orders + " sample 12");
    }
}
```

**Expected output**

```output
queries 1 orders 3 sample 12
```

### 3.2 Ek query

:::steps
title: Ek query
subtitle: Jaise Myntra aur Ek query
nodes: Before | After | Same data
captions: 4 | 1 | 3 orders
pill: ok | focus
step: 1. Before | Order 12 aur amount 100 is node Before pe rakho. Ek query ka matlab hai round trip ek hai. Data wahi hai, sirf baar baar jaana band hua. | focus: 0
step: 2. After | Ab After pe jao aur sample chalao. Queries 1, orders 3, sample 12. Amount 100 ab alag call ka wait nahi karta. | focus: 1
step: 3. Same data | Akhiri node Same data pe boundary check karo. Ek query tab jhoot hai jab uske baad phir bhi koi lazy field chhui jaaye. | focus: 2
:::

Rule ko ek baar chala kar seekho. Ek query ka matlab hai round trip ek hai. Data wahi hai, sirf baar baar jaana band hua. Execution chhoti hai: order 12, amount 100. Queries 1, orders 3, sample 12. Amount 100 ab alag call ka wait nahi karta. Uske baad Ek query woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Ek query tab jhoot hai jab uske baad phir bhi koi lazy field chhui jaaye. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Ek query kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Notice kaise karo

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ke ek seekhne wale scene mein a system like Myntra could fetch a list and its children without one query per row. Yeh Myntra ka private number nahi hai, kyunki andar ka design humein pata nahi, aur N+1 queries sirf padhai ka example hai.
en: In a public learning example, a system like Myntra could fetch a list and its children without one query per row. This is not a private number and not an internal design from Myntra.
:::

:::steps
title: Notice kaise karo
subtitle: Jaise Myntra order 12 ki SQL gin lo dikhaye
nodes: Show | Read | Count
captions: sql on | statements | tally
pill: ok | focus
step: 1. Show | Order 12 aur amount 100 is node Show pe rakho. SQL log har statement dikhata hai. Aap unhe ginte ho, sirf time nahi dekhte. | focus: 0
step: 2. Read | Ab Read pe jao aur sample chalao. Order 12 amount 100 ke page pe char statements hon to list query ke baad teen child queries hain. | focus: 1
step: 3. Count | Akhiri node Count pe boundary check karo. Log band karke sirf latency dekhoge to slow query aur N plus 1 ek jaise dikhenge. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Order 12 amount 100 wali list load karte waqt log mein char SQL dikhein to N plus 1 hai. Right side pe naam Notice kaise karo likho. Notice karne ka tarika SQL log ya test assertion hai jo query count pakde. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Production pe pehli baar notice karna mehnga hai. Test mein count assert karo. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Notice kaise karo samjha rahe ho.

### 4.1 SQL log

:::steps
title: SQL log
subtitle: Jaise Myntra aur SQL log
nodes: Show | Read | Count
captions: sql on | statements | tally
pill: ok | focus
step: 1. Show | Order 12 aur amount 100 is node Show pe rakho. SQL log har statement dikhata hai. Aap unhe ginte ho, sirf time nahi dekhte. | focus: 0
step: 2. Read | Ab Read pe jao aur sample chalao. Order 12 amount 100 ke page pe char statements hon to list query ke baad teen child queries hain. | focus: 1
step: 3. Count | Akhiri node Count pe boundary check karo. Log band karke sirf latency dekhoge to slow query aur N plus 1 ek jaise dikhenge. | focus: 2
:::

Shabd aur asar alag karo. Shabd SQL log hai. SQL log har statement dikhata hai. Aap unhe ginte ho, sirf time nahi dekhte. Order 12 amount 100 ke page pe char statements hon to list query ke baad teen child queries hain. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Log band karke sirf latency dekhoge to slow query aur N plus 1 ek jaise dikhenge. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo SQL log ko handle karna hai. Naam SQL log ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Test mein count

:::steps
title: Test mein count
subtitle: Jaise Myntra aur Test mein count
nodes: Arrange | Act | Assert
captions: 3 orders | load | expect 1
pill: ok | focus
step: 1. Arrange | Order 12 aur amount 100 is node Arrange pe rakho. Test teen orders banata hai, list load karta hai, aur expect karta hai ki queries 1 hon. | focus: 0
step: 2. Act | Ab Act pe jao aur sample chalao. Sample order 12 amount 100 un teen mein hai, taaki assertion khali list pe na ho. | focus: 1
step: 3. Assert | Akhiri node Assert pe boundary check karo. Ek order wala test N plus 1 ko 2 queries tak chhupa deta hai aur assertion kamzor rehti hai. | focus: 2
:::

Ek hi order ki kahani rakho. Test teen orders banata hai, list load karta hai, aur expect karta hai ki queries 1 hon. Hisaab ya status check zor se bolo. Sample order 12 amount 100 un teen mein hai, taaki assertion khali list pe na ho. Amount 100 wala yeh concrete line hi Test mein count padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Ek order wala test N plus 1 ko 2 queries tak chhupa deta hai aur assertion kamzor rehti hai. Phir success sample dobara bolo: order 12, amount 100, naam Test mein count. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The formula one plus N is one query for the parent list. | 1 plus N ka formula hai: parent list ki ek query, aur har parent ki child query.
line: Write the small count on the whiteboard Three parents, four round trips. | Chhota count whiteboard pe likho. Teen parents, char round trips.
line: A lazy list starts as an empty proxy Reading it fires a. | Lazy list shuru mein khali proxy hoti hai. Use padhte hi database call hoti hai.
line: Each item gets its own call because the association did not ask. | Har item ka alag call isliye hota hai kyunki association ne pehle se data nahi maanga.
line: Join fetch brings child columns in the same query, so the later. | Join fetch query mein hi child columns le aata hai, baad ke loop ko alag call ki zaroorat nahi rehti.
line: One query means one round trip The data is the same Only. | Ek query ka matlab hai round trip ek hai. Data wahi hai, sirf baar baar jaana band hua.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Extra queries.** 1 plus N ka matlab yeh hai. 1 plus N ka formula hai: parent list ki ek query, aur har parent ki child query. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Teen orders ke liye queries 4 hoti hain, aur sample order 12 amount 100 dikhata hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Yeh dikhta kyun hai.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Lazy list shuru mein khali proxy hoti hai. Use padhte hi database call hoti hai. Safe walk mein order 12 aur amount 100 hai. Order 12 amount 100 parent query mein aa chuka hota hai, lekin uske items alag query se aate hain. Yahi Lazy list hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Fix.** Reviewer poochta hai ki Join fetch ek request pe kya badalta hai. Join fetch query mein hi child columns le aata hai, baad ke loop ko alag call ki zaroorat nahi rehti. Jawab sample se do, arrow wale diagram se nahi. Teen orders aur sample 12 ab ek query mein aate hain, amount 100 usi result mein hota hai. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Notice kaise karo.** Shabd aur asar alag karo. Shabd SQL log hai. SQL log har statement dikhata hai. Aap unhe ginte ho, sirf time nahi dekhte. Order 12 amount 100 ke page pe char statements hon to list query ke baad teen child queries hain. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. 1 plus N ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: 1 plus N ka formula hai: parent list ki ek query, aur har parent ki child query. Sample: Teen orders ke liye queries 4 hoti hain, aur sample order 12 amount 100 dikhata hai.

1. Inputs likho: order id 12 aur amount 100. Node List yahi sample hai.
2. Rule lagao: 1 plus N ka formula hai: parent list ki ek query, aur har parent ki child query.
3. Sample ka result nikaalo: Teen orders ke liye queries 4 hoti hain, aur sample order 12 amount 100 dikhata hai.
4. Uske baad boundary likho: N ko page size samjho. Page bada karoge to extra queries bhi badhengi.

**Edges:** Boundary: N ko page size samjho. Page bada karoge to extra queries bhi badhengi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Teen orders char queries ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Chhota count whiteboard pe likho. Teen parents, char round trips. Sample: Order ids mein 12 hai, amount 100 usi sample pe hai, lekin query count 4 tab bhi hai.

1. Inputs likho: order id 12 aur amount 100. Node 3 yahi sample hai.
2. Rule lagao: Chhota count whiteboard pe likho. Teen parents, char round trips.
3. Sample ka result nikaalo: Order ids mein 12 hai, amount 100 usi sample pe hai, lekin query count 4 tab bhi hai.
4. Uske baad boundary likho: Sirf ek order test karoge to 2 queries dikhengi aur bug chhota lagega. Teen se count karo.

**Edges:** Boundary: Sirf ek order test karoge to 2 queries dikhengi aur bug chhota lagega. Teen se count karo. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Lazy list amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Lazy list shuru mein khali proxy hoti hai. Use padhte hi database call hoti hai. Sample: Order 12 amount 100 parent query mein aa chuka hota hai, lekin uske items alag query se aate hain.

1. Inputs likho: order id 12 aur amount 100. Node Parent yahi sample hai.
2. Rule lagao: Lazy list shuru mein khali proxy hoti hai. Use padhte hi database call hoti hai.
3. Sample ka result nikaalo: Order 12 amount 100 parent query mein aa chuka hota hai, lekin uske items alag query se aate hain.
4. Uske baad boundary likho: Session band hone ke baad lazy touch karoge to error aayega, extra query bhi nahi.

**Edges:** Boundary: Session band hone ke baad lazy touch karoge to error aayega, extra query bhi nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Har item ek call ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Har item ka alag call isliye hota hai kyunki association ne pehle se data nahi maanga. Sample: Teen items mein se ek order 12 ka hai amount 100 ke saath, aur uske liye bhi ek call jaati hai.

1. Inputs likho: order id 12 aur amount 100. Node Item yahi sample hai.
2. Rule lagao: Har item ka alag call isliye hota hai kyunki association ne pehle se data nahi maanga.
3. Sample ka result nikaalo: Teen items mein se ek order 12 ka hai amount 100 ke saath, aur uske liye bhi ek call jaati hai.
4. Uske baad boundary likho: Cache laga doge to pehli request phir bhi N plus 1 rahegi. Cache doosri request ko bachata hai, pehli ko nahi.

**Edges:** Boundary: Cache laga doge to pehli request phir bhi N plus 1 rahegi. Cache doosri request ko bachata hai, pehli ko nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. Join fetch ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: Join fetch query mein hi child columns le aata hai, baad ke loop ko alag call ki zaroorat nahi rehti. Sample: Teen orders aur sample 12 ab ek query mein aate hain, amount 100 usi result mein hota hai.

1. Inputs likho: order id 12 aur amount 100. Node Parent yahi sample hai.
2. Rule lagao: Join fetch query mein hi child columns le aata hai, baad ke loop ko alag call ki zaroorat nahi rehti.
3. Sample ka result nikaalo: Teen orders aur sample 12 ab ek query mein aate hain, amount 100 usi result mein hota hai.
4. Uske baad boundary likho: Bahut bade collection pe ek hi join bahut si rows bana sakta hai. Kabhi do queries, parents phir children by ids, behtar hoti hain.

**Edges:** Boundary: Bahut bade collection pe ek hi join bahut si rows bana sakta hai. Kabhi do queries, parents phir children by ids, behtar hoti hain. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Ek query sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Ek query ka matlab hai round trip ek hai. Data wahi hai, sirf baar baar jaana band hua. Sample: Queries 1, orders 3, sample 12. Amount 100 ab alag call ka wait nahi karta.

1. Inputs likho: order id 12 aur amount 100. Node Before yahi sample hai.
2. Rule lagao: Ek query ka matlab hai round trip ek hai. Data wahi hai, sirf baar baar jaana band hua.
3. Sample ka result nikaalo: Queries 1, orders 3, sample 12. Amount 100 ab alag call ka wait nahi karta.
4. Uske baad boundary likho: Ek query tab jhoot hai jab uske baad phir bhi koi lazy field chhui jaaye.

**Edges:** Boundary: Ek query tab jhoot hai jab uske baad phir bhi koi lazy field chhui jaaye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

N+1 queries pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Myntra ka koi private number mat likhna.

## Q&A

:::qa
Lazy list kya hai, ek aisi definition mein jo fresher dohra sake?
---
Lazy list shuru mein khali proxy hoti hai. Use padhte hi database call hoti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 parent query mein aa chuka hota hai, lekin uske items alag query se aate hain. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Session band hone ke baad lazy touch karoge to error aayega, extra query bhi nahi. Myntra ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Myntra could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Har item ek call ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Har item ka alag call isliye hota hai kyunki association ne pehle se data nahi maanga. Is sawal ka sample order 12 aur amount 100 hai. Teen items mein se ek order 12 ka hai amount 100 ke saath, aur uske liye bhi ek call jaati hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Cache laga doge to pehli request phir bhi N plus 1 rahegi. Cache doosri request ko bachata hai, pehli ko nahi. Myntra ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Myntra could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team Join fetch ki boundary ignore kare to kaun sa bug ship hota hai?
---
Join fetch query mein hi child columns le aata hai, baad ke loop ko alag call ki zaroorat nahi rehti. Is sawal ka sample order 12 aur amount 100 hai. Teen orders aur sample 12 ab ek query mein aate hain, amount 100 usi result mein hota hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Bahut bade collection pe ek hi join bahut si rows bana sakta hai. Kabhi do queries, parents phir children by ids, behtar hoti hain. Myntra ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Myntra could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Ek query ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Ek query ka matlab hai round trip ek hai. Data wahi hai, sirf baar baar jaana band hua. Is sawal ka sample order 12 aur amount 100 hai. Queries 1, orders 3, sample 12. Amount 100 ab alag call ka wait nahi karta. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Ek query tab jhoot hai jab uske baad phir bhi koi lazy field chhui jaaye. Myntra ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Myntra could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
1 plus N samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
1 plus N ka formula hai: parent list ki ek query, aur har parent ki child query. Is sawal ka sample order 12 aur amount 100 hai. Teen orders ke liye queries 4 hoti hain, aur sample order 12 amount 100 dikhata hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. N ko page size samjho. Page bada karoge to extra queries bhi badhengi. Myntra ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Myntra could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Teen orders char queries ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Chhota count whiteboard pe likho. Teen parents, char round trips. Is sawal ka sample order 12 aur amount 100 hai. Order ids mein 12 hai, amount 100 usi sample pe hai, lekin query count 4 tab bhi hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Sirf ek order test karoge to 2 queries dikhengi aur bug chhota lagega. Teen se count karo. Myntra ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Myntra could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

