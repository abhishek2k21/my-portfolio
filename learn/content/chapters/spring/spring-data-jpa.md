---
title: "Spring Data JPA"
slug: spring-data-jpa
section: spring
description: "Spring Data JPA ko order 12 aur amount 100 se samjho, kyunki repository method row dhoondhti aur save karti hai."
tags: [jpa, repository, entity]
---

## Introduction

Spring Data JPA woh rule hai jo backend interview mein zor se bolna chahiye. JPA ka matlab hai Java object aur database row ke beech map. Spring Data repository woh interface hai jiski method se query banti hai. Ek tasveer jo madad karti hai: ek slip id 12 likh kar file se nikalti hai, aur amount 100 usi slip pe likha milta hai. Padhte waqt order 12 aur amount 100 kagaz pe rakho, kyunki chhote number rule ko dikha dete hain. Aakhir mein yeh do number bina guess ke trace hone chahiye.

Is chapter mein char stops hain: Entity aur repository, Find aur save, Derived queries, Paging. Har stop order 12 aur amount 100 use karta hai, isliye kahani concrete rehti hai. Jo edge notes mein rehni chahiye woh yeh hai: Optional empty ko null jaisa ignore karoge to missing order 12 success dikhega. Sahi jawab happy path aur us edge dono ko naam deta hai. Edge chhodo ge to jawab yaad kiya hua lagega, samjha hua nahi.

## 1. Entity aur repository

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could load and save an order row through a repository. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Data JPA sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could load and save an order row through a repository. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: Entity aur repository
subtitle: Jaise Zerodha order 12 ki row object bane dikhaye
nodes: Table | Class | Field
captions: orders | Order | amount
pill: ok | focus
step: 1. Table | Order 12 aur amount 100 is node Table pe rakho. Entity ka matlab hai ek class jiska object ek row hai. Field column se match karti hai. | focus: 0
step: 2. Class | Ab Class pe jao aur sample chalao. Order 12 ki row amount 100 ko entity field amount mein bhar deti hai. | focus: 1
step: 3. Field | Akhiri node Field pe boundary check karo. Field ka naam column se alag ho aur annotation na ho to galat column ya error aayega. | focus: 2
:::

Rule ko ek baar chala kar seekho. Entity class table ka map hai. Repository interface find aur save ke methods rakhti hai. Execution chhoti hai: order 12, amount 100. Order 12 ki entity pe id 12 aur amount 100 dono fields hoti hain. Uske baad Entity aur repository woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Entity ko controller tak bhejoge to table ka shape API ban jayega aur baad mein todna mushkil hoga. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Entity aur repository kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

### 1.1 Entity row map

:::steps
title: Entity row map
subtitle: Jaise Zerodha aur Entity row map
nodes: Table | Class | Field
captions: orders | Order | amount
pill: ok | focus
step: 1. Table | Order 12 aur amount 100 is node Table pe rakho. Entity ka matlab hai ek class jiska object ek row hai. Field column se match karti hai. | focus: 0
step: 2. Class | Ab Class pe jao aur sample chalao. Order 12 ki row amount 100 ko entity field amount mein bhar deti hai. | focus: 1
step: 3. Field | Akhiri node Field pe boundary check karo. Field ka naam column se alag ho aur annotation na ho to galat column ya error aayega. | focus: 2
:::

Entity row map ka matlab yeh hai. Entity ka matlab hai ek class jiska object ek row hai. Field column se match karti hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ki row amount 100 ko entity field amount mein bhar deti hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.

Boundary alag se bolo, kyunki happy path aadha jawab hota hai. Field ka naam column se alag ho aur annotation na ho to galat column ya error aayega. Order 12 amount 100 wala success case aur yeh fail case ek hi saans mein chahiye. Sirf green path se Entity row map poora nahi hota.

### 1.2 Repository method

:::steps
title: Repository method
subtitle: Jaise Zerodha aur Repository method
nodes: Name | Query | Result
captions: findById | select | one row
pill: ok | focus
step: 1. Name | Order 12 aur amount 100 is node Name pe rakho. Method ka naam query ka irada batata hai. findById id se ek row maangta hai. | focus: 0
step: 2. Query | Ab Query pe jao aur sample chalao. findById(12) order 12 ki amount 100 laata hai jab row maujood ho. | focus: 1
step: 3. Result | Akhiri node Result pe boundary check karo. Naam galat ho, jaise findByAmount vs findByTotal, to startup pe query fail honi chahiye. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. findById(12) order 12 ki amount 100 laata hai jab row maujood ho. Is walk ka naam Repository method hai. Method ka naam query ka irada batata hai. findById id se ek row maangta hai. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Naam galat ho, jaise findByAmount vs findByTotal, to startup pe query fail honi chahiye. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Repository method ko edge ke bina chhodna nahi chahiye.

## 2. Find aur save

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could load and save an order row through a repository. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Data JPA sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could load and save an order row through a repository. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: Find aur save
subtitle: Jaise Zerodha order 12 dhoondo aur save karo dikhaye
nodes: Ids | Scan | Hit
captions: 3 12 40 | match 12 | 100
pill: ok | focus
step: 1. Ids | Order 12 aur amount 100 is node Ids pe rakho. Find by id ek row dhoondhta hai. List scan se bhi wahi idea dikhta hai: jahan id 12 ho wahan ruk jao. | focus: 0
step: 2. Scan | Ab Scan pe jao aur sample chalao. Ids 3, 12, 40 aur amounts 20, 100, 15 mein order 12 ki amount 100 hai. | focus: 1
step: 3. Hit | Akhiri node Hit pe boundary check karo. Id na mile to -1 ya empty aana chahiye, pehli row ka amount nahi. | focus: 2
:::

Ek hi order ki kahani rakho. Find padhta hai, save likhta hai. Nayi entity ki id 0 ho to save use naya id de sakti hai. Hisaab ya status check zor se bolo. Ids 3, 12, aur 40 mein se 12 ki amount 100 milti hai. Amount 100 wala yeh concrete line hi Find aur save padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Save ko find samajh kar call karoge to bekaar write hoga aur updated time badal jayega. Phir success sample dobara bolo: order 12, amount 100, naam Find aur save. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

### 2.1 Id se find

:::steps
title: Id se find
subtitle: Jaise Zerodha aur Id se find
nodes: Ids | Scan | Hit
captions: 3 12 40 | match 12 | 100
pill: ok | focus
step: 1. Ids | Order 12 aur amount 100 is node Ids pe rakho. Find by id ek row dhoondhta hai. List scan se bhi wahi idea dikhta hai: jahan id 12 ho wahan ruk jao. | focus: 0
step: 2. Scan | Ab Scan pe jao aur sample chalao. Ids 3, 12, 40 aur amounts 20, 100, 15 mein order 12 ki amount 100 hai. | focus: 1
step: 3. Hit | Akhiri node Hit pe boundary check karo. Id na mile to -1 ya empty aana chahiye, pehli row ka amount nahi. | focus: 2
:::

Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Find by id ek row dhoondhta hai. List scan se bhi wahi idea dikhta hai: jahan id 12 ho wahan ruk jao. Safe walk mein order 12 aur amount 100 hai. Ids 3, 12, 40 aur amounts 20, 100, 15 mein order 12 ki amount 100 hai. Yahi Id se find hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.

Interview definition pe nahi, edge pe atakta hai. Id na mile to -1 ya empty aana chahiye, pehli row ka amount nahi. Amount 100 ko Id se find ka good input rakho, phir woh input dikhao jo same branch pe nahi jaana chahiye. Yahi pair asli jawab hai. Naam Id se find ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

Yeh program Id se find ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java RepoFindOrder.java run
public class RepoFindOrder {
    public static void main(String[] args) {
        // concept-model of a repository scan that finds amount 100 for id 12
        int[] ids = {3, 12, 40};
        int[] amounts = {20, 100, 15};
        int found = -1;
        for (int i = 0; i < ids.length; i++) {
            if (ids[i] == 12) found = amounts[i];
        }
        System.out.println("order 12 amount " + found);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

### 2.2 Save id deta hai

:::steps
title: Save id deta hai
subtitle: Jaise Zerodha aur Save id deta hai
nodes: Zero | Save | Id
captions: new row | insert | 12
pill: ok | focus
step: 1. Zero | Order 12 aur amount 100 is node Zero pe rakho. Nayi row ki id 0 ka matlab hai abhi database ne id nahi di. Save ke baad id set hoti hai. | focus: 0
step: 2. Save | Ab Save pe jao aur sample chalao. Id 0 aur amount 100 save hone pe id 12 ban jati hai aur amount 100 rehta hai. | focus: 1
step: 3. Id | Akhiri node Id pe boundary check karo. Agar client khud id 12 bhej de jo pehle se hai, to save update ban sakta hai, naya insert nahi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Id 0 aur amount 100 save hone pe id 12 ban jati hai aur amount 100 rehta hai. Right side pe naam Save id deta hai likho. Nayi row ki id 0 ka matlab hai abhi database ne id nahi di. Save ke baad id set hoti hai. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Agar client khud id 12 bhej de jo pehle se hai, to save update ban sakta hai, naya insert nahi. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Save id deta hai samjha rahe ho.

Yeh program Save id deta hai ko JDK se dikhata hai. Yeh concept-model hai, kyunki framework ka jar classpath pe nahi hai. Print ek fixed line hai, isliye order 12 aur amount 100 ko haath se match kar sakte ho.

```java RepoSaveId.java run
public class RepoSaveId {
    public static void main(String[] args) {
        // concept-model of save assigning id 12 when the incoming id is 0
        int id = 0;
        int amount = 100;
        if (id == 0) id = 12;
        System.out.println("saved id " + id + " amount " + amount);
    }
}
```

**Expected output**

```output
saved id 12 amount 100
```

## 3. Derived queries

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could load and save an order row through a repository. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Data JPA sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could load and save an order row through a repository. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: Derived queries
subtitle: Jaise Zerodha order 12 status se filter ho dikhaye
nodes: Status | Method | List
captions: PAID | name builds sql | rows
pill: ok | focus
step: 1. Status | Order 12 aur amount 100 is node Status pe rakho. findByStatus woh method hai jiska naam status column pe filter bolta hai. | focus: 0
step: 2. Method | Ab Method pe jao aur sample chalao. Order 12 amount 100 tab list mein aata hai jab status usi value se match kare jo aapne pass ki. | focus: 1
step: 3. List | Akhiri node List pe boundary check karo. Null status pass karoge to query ajeeb result de sakti hai, isliye null ko alag se roko. | focus: 2
:::

Pehle sample chalao, phir naam yaad karo. Order 12 hai aur amount 100 hai. Status PAID wali list mein order 12 tab aata hai jab uski amount 100 paid ho. Is walk ka naam Derived queries hai. Derived query method ke naam se condition banati hai, jaise findByStatus. Dono line interview mein seedha bolni chahiye, kyunki slogan akela kaafi nahi hota.

Ab sample ko jaan boojh kar todo. Optional khali ho to get call karna exception hai. Pehle empty check karo. Notes mein order 12 aur amount 100 success row reh sakti hai, lekin boundary batati hai code ko kya rokna hai ya kya dobara karna hai. Derived queries ko edge ke bina chhodna nahi chahiye.

### 3.1 findByStatus

:::steps
title: findByStatus
subtitle: Jaise Zerodha aur findByStatus
nodes: Status | Method | List
captions: PAID | name builds sql | rows
pill: ok | focus
step: 1. Status | Order 12 aur amount 100 is node Status pe rakho. findByStatus woh method hai jiska naam status column pe filter bolta hai. | focus: 0
step: 2. Method | Ab Method pe jao aur sample chalao. Order 12 amount 100 tab list mein aata hai jab status usi value se match kare jo aapne pass ki. | focus: 1
step: 3. List | Akhiri node List pe boundary check karo. Null status pass karoge to query ajeeb result de sakti hai, isliye null ko alag se roko. | focus: 2
:::

Reviewer poochta hai ki findByStatus ek request pe kya badalta hai. findByStatus woh method hai jiska naam status column pe filter bolta hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 tab list mein aata hai jab status usi value se match kare jo aapne pass ki. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.

Rule ko do baar check karo. Pehle amount 100 order 12 pe, yeh findByStatus ka happy path hai. Phir yeh break lagao: Null status pass karoge to query ajeeb result de sakti hai, isliye null ko alag se roko. Dono check boli hui answer mein hone chahiye. Naam findByStatus ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 3.2 Optional empty

:::steps
title: Optional empty
subtitle: Jaise Zerodha aur Optional empty
nodes: Query | Empty | Caller
captions: no row | optional | do not get
pill: ok | focus
step: 1. Query | Order 12 aur amount 100 is node Query pe rakho. Optional ek box hai jo value ho bhi sakta hai aur khali bhi. Khali ka matlab row nahi mili. | focus: 0
step: 2. Empty | Ab Empty pe jao aur sample chalao. Order 12 amount 100 tabhi box ke andar hai jab row mili. Nahi mili to box khali hai. | focus: 1
step: 3. Caller | Akhiri node Caller pe boundary check karo. Empty pe get karoge to exception aayegi. 404 tab banao jab empty ho, crash se nahi. | focus: 2
:::

Rule ko ek baar chala kar seekho. Optional ek box hai jo value ho bhi sakta hai aur khali bhi. Khali ka matlab row nahi mili. Execution chhoti hai: order 12, amount 100. Order 12 amount 100 tabhi box ke andar hai jab row mili. Nahi mili to box khali hai. Uske baad Optional empty woh cheez hai jo aapne ki, sirf yaad ki hui heading nahi.

Failure mode feature ka hissa hai. Empty pe get karoge to exception aayegi. 404 tab banao jab empty ho, crash se nahi. Agar sirf green case bolo ge to reviewer poochega ki missing, empty, zero, late, ya repeat pe Optional empty kya karta hai. Wahi break bolo jo abhi padha, vague promise nahi.

## 4. Paging

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could load and save an order row through a repository. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Data JPA sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could load and save an order row through a repository. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: Paging
subtitle: Jaise Zerodha order 12 page ke andar aaye dikhaye
nodes: Size | Page | Rows
captions: 2 | first | not all
pill: ok | focus
step: 1. Size | Order 12 aur amount 100 is node Size pe rakho. Page size ek baar mein kitni rows hain. Size 0 ya bahut bada dono galat hain. | focus: 0
step: 2. Page | Ab Page pe jao aur sample chalao. Size 2 ke pehle page mein order 12 aa sakta hai aur uski amount 100 usi slice mein hai. | focus: 1
step: 3. Rows | Akhiri node Rows pe boundary check karo. Client size 1000000 maange to server ko cap lagani chahiye, warna memory khatam ho jayegi. | focus: 2
:::

Whiteboard pe left side order 12 aur amount 100 likho. Size 2 ho to pehle page pe id 3 aur 12 aa sakte hain, aur 12 ki amount 100 usi page pe hai. Right side pe naam Paging likho. Paging poori table ek saath nahi laati. Page number aur size batate hain kitni rows is baar aayengi. Dono side saath mein chahiye, nahi to jawab sirf ek heading hai.

Jo service sirf success path rehearse karti hai, woh bug ship karti hai. Bina sort ke page ka order badal sakta hai, isliye same row do page pe ya kisi page pe nahi dikh sakti. Good input ke neeche bad input likho. Good input order 12 aur amount 100 hi hai jab aap Paging samjha rahe ho.

### 4.1 Page size

:::steps
title: Page size
subtitle: Jaise Zerodha aur Page size
nodes: Size | Page | Rows
captions: 2 | first | not all
pill: ok | focus
step: 1. Size | Order 12 aur amount 100 is node Size pe rakho. Page size ek baar mein kitni rows hain. Size 0 ya bahut bada dono galat hain. | focus: 0
step: 2. Page | Ab Page pe jao aur sample chalao. Size 2 ke pehle page mein order 12 aa sakta hai aur uski amount 100 usi slice mein hai. | focus: 1
step: 3. Rows | Akhiri node Rows pe boundary check karo. Client size 1000000 maange to server ko cap lagani chahiye, warna memory khatam ho jayegi. | focus: 2
:::

Shabd aur asar alag karo. Shabd Page size hai. Page size ek baar mein kitni rows hain. Size 0 ya bahut bada dono galat hain. Size 2 ke pehle page mein order 12 aa sakta hai aur uski amount 100 usi slice mein hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

Result ke bagal mein boundary rakho. Client size 1000000 maange to server ko cap lagani chahiye, warna memory khatam ho jayegi. Company ka private number mat ghado. Jo numbers chahiye woh order 12 aur amount 100 hain, aur woh break jo Page size ko handle karna hai. Naam Page size ko order 12 aur amount 100 se baandh kar rakho, kyunki revision concrete honi chahiye.

### 4.2 Sort ke saath

:::steps
title: Sort ke saath
subtitle: Jaise Zerodha aur Sort ke saath
nodes: Sort | Stable | Page
captions: by id | same order | no duplicates
pill: ok | focus
step: 1. Sort | Order 12 aur amount 100 is node Sort pe rakho. Sort page ko stable banata hai. Bina sort ke database koi bhi order de sakta hai. | focus: 0
step: 2. Stable | Ab Stable pe jao aur sample chalao. Id se sort karo to order 12 amount 100 wali row hamesha usi relative jagah pe aati hai. | focus: 1
step: 3. Page | Akhiri node Page pe boundary check karo. Sort column unique na ho to same amount 100 wali kai rows page boundary pe dohrayengi ya gin nahi hongi. | focus: 2
:::

Ek hi order ki kahani rakho. Sort page ko stable banata hai. Bina sort ke database koi bhi order de sakta hai. Hisaab ya status check zor se bolo. Id se sort karo to order 12 amount 100 wali row hamesha usi relative jagah pe aati hai. Amount 100 wala yeh concrete line hi Sort ke saath padhne ka matlab hai.

Page band karne se pehle break bina dekhe bolo. Sort column unique na ho to same amount 100 wali kai rows page boundary pe dohrayengi ya gin nahi hongi. Phir success sample dobara bolo: order 12, amount 100, naam Sort ke saath. Agar koi ek line gayab hai to revision adhoori hai, kyunki interview mein dono chahiye.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An entity means a class whose object is one row A field. | Entity ka matlab hai ek class jiska object ek row hai. Field column se match karti hai.
line: The method name states the intent of the query findById asks for. | Method ka naam query ka irada batata hai. findById id se ek row maangta hai.
line: Find by id looks for one row A list scan shows the. | Find by id ek row dhoondhta hai. List scan se bhi wahi idea dikhta hai: jahan id 12 ho wahan ruk jao.
line: An id of 0 on a new row means the database has. | Nayi row ki id 0 ka matlab hai abhi database ne id nahi di. Save ke baad id set hoti hai.
line: findByStatus is a method whose name says to filter on the status. | findByStatus woh method hai jiska naam status column pe filter bolta hai.
line: Optional is a box that might hold a value or be empty. | Optional ek box hai jo value ho bhi sakta hai aur khali bhi. Khali ka matlab row nahi mili.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Entity aur repository.** Entity row map ka matlab yeh hai. Entity ka matlab hai ek class jiska object ek row hai. Field column se match karti hai. Numbers chhote rakho, kyunki bade number dimagh mein ghum jaate hain. Order id 12 hai aur amount 100 hai. Order 12 ki row amount 100 ko entity field amount mein bhar deti hai. Is dry run ko ek baar likhna chahiye, phir definition dobara bolni chahiye.
- **2. Find aur save.** Is rule ko ek bug ki tarah padho jo aap rokna chahte ho. Find by id ek row dhoondhta hai. List scan se bhi wahi idea dikhta hai: jahan id 12 ho wahan ruk jao. Safe walk mein order 12 aur amount 100 hai. Ids 3, 12, 40 aur amounts 20, 100, 15 mein order 12 ki amount 100 hai. Yahi Id se find hai, numbers ke saath, kyunki definition akeli adhoori rehti hai.
- **3. Derived queries.** Reviewer poochta hai ki findByStatus ek request pe kya badalta hai. findByStatus woh method hai jiska naam status column pe filter bolta hai. Jawab sample se do, arrow wale diagram se nahi. Order 12 amount 100 tab list mein aata hai jab status usi value se match kare jo aapne pass ki. Jab tak result saaf na ho, order 12 aur amount 100 page pe rehne chahiye.
- **4. Paging.** Shabd aur asar alag karo. Shabd Page size hai. Page size ek baar mein kitni rows hain. Size 0 ya bahut bada dono galat hain. Size 2 ke pehle page mein order 12 aa sakta hai aur uski amount 100 usi slice mein hai. Jo insaan sirf shabd bolta hai aur order 12 amount 100 nahi dikha pata, woh interview ke liye taiyaar nahi hota.

## Practice Questions

1. Entity row map ko order 12 aur amount 100 se samjhao. Seedha result kya hai, aur boundary pe kya toot ta hai?

:::answer
**Jawab:** Seedha jawab: Entity ka matlab hai ek class jiska object ek row hai. Field column se match karti hai. Sample: Order 12 ki row amount 100 ko entity field amount mein bhar deti hai.

1. Inputs likho: order id 12 aur amount 100. Node Table yahi sample hai.
2. Rule lagao: Entity ka matlab hai ek class jiska object ek row hai. Field column se match karti hai.
3. Sample ka result nikaalo: Order 12 ki row amount 100 ko entity field amount mein bhar deti hai.
4. Uske baad boundary likho: Field ka naam column se alag ho aur annotation na ho to galat column ya error aayega.

**Edges:** Boundary: Field ka naam column se alag ho aur annotation na ho to galat column ya error aayega. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

2. Reviewer Repository method ka dry run maangta hai. Order 12 amount 100 se shuru karo. Page pe kya likhoge?

:::answer
**Jawab:** Seedha jawab: Method ka naam query ka irada batata hai. findById id se ek row maangta hai. Sample: findById(12) order 12 ki amount 100 laata hai jab row maujood ho.

1. Inputs likho: order id 12 aur amount 100. Node Name yahi sample hai.
2. Rule lagao: Method ka naam query ka irada batata hai. findById id se ek row maangta hai.
3. Sample ka result nikaalo: findById(12) order 12 ki amount 100 laata hai jab row maujood ho.
4. Uske baad boundary likho: Naam galat ho, jaise findByAmount vs findByTotal, to startup pe query fail honi chahiye.

**Edges:** Boundary: Naam galat ho, jaise findByAmount vs findByTotal, to startup pe query fail honi chahiye. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

3. Id se find amount 100 wali order 12 ka result kyun badalta hai, aur kaun sa input alag treat hona chahiye?

:::answer
**Jawab:** Seedha jawab: Find by id ek row dhoondhta hai. List scan se bhi wahi idea dikhta hai: jahan id 12 ho wahan ruk jao. Sample: Ids 3, 12, 40 aur amounts 20, 100, 15 mein order 12 ki amount 100 hai.

1. Inputs likho: order id 12 aur amount 100. Node Ids yahi sample hai.
2. Rule lagao: Find by id ek row dhoondhta hai. List scan se bhi wahi idea dikhta hai: jahan id 12 ho wahan ruk jao.
3. Sample ka result nikaalo: Ids 3, 12, 40 aur amounts 20, 100, 15 mein order 12 ki amount 100 hai.
4. Uske baad boundary likho: Id na mile to -1 ya empty aana chahiye, pehli row ka amount nahi.

**Edges:** Boundary: Id na mile to -1 ya empty aana chahiye, pehli row ka amount nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

4. Save id deta hai ko haath se chalao. Id 12 hai aur amount 100 hai. Yeh phir bhi kahan fail ho sakta hai?

:::answer
**Jawab:** Seedha jawab: Nayi row ki id 0 ka matlab hai abhi database ne id nahi di. Save ke baad id set hoti hai. Sample: Id 0 aur amount 100 save hone pe id 12 ban jati hai aur amount 100 rehta hai.

1. Inputs likho: order id 12 aur amount 100. Node Zero yahi sample hai.
2. Rule lagao: Nayi row ki id 0 ka matlab hai abhi database ne id nahi di. Save ke baad id set hoti hai.
3. Sample ka result nikaalo: Id 0 aur amount 100 save hone pe id 12 ban jati hai aur amount 100 rehta hai.
4. Uske baad boundary likho: Agar client khud id 12 bhej de jo pehle se hai, to save update ban sakta hai, naya insert nahi.

**Edges:** Boundary: Agar client khud id 12 bhej de jo pehle se hai, to save update ban sakta hai, naya insert nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

5. findByStatus ka code padhte waqt order 12 ka kya hota hai, aur bad input pe kya bolte ho?

:::answer
**Jawab:** Seedha jawab: findByStatus woh method hai jiska naam status column pe filter bolta hai. Sample: Order 12 amount 100 tab list mein aata hai jab status usi value se match kare jo aapne pass ki.

1. Inputs likho: order id 12 aur amount 100. Node Status yahi sample hai.
2. Rule lagao: findByStatus woh method hai jiska naam status column pe filter bolta hai.
3. Sample ka result nikaalo: Order 12 amount 100 tab list mein aata hai jab status usi value se match kare jo aapne pass ki.
4. Uske baad boundary likho: Null status pass karoge to query ajeeb result de sakti hai, isliye null ko alag se roko.

**Edges:** Boundary: Null status pass karoge to query ajeeb result de sakti hai, isliye null ko alag se roko. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

6. Ek fresher ko Optional empty sikhao: ek success order 12 amount 100, aur ek failure. Dono bolo.

:::answer
**Jawab:** Seedha jawab: Optional ek box hai jo value ho bhi sakta hai aur khali bhi. Khali ka matlab row nahi mili. Sample: Order 12 amount 100 tabhi box ke andar hai jab row mili. Nahi mili to box khali hai.

1. Inputs likho: order id 12 aur amount 100. Node Query yahi sample hai.
2. Rule lagao: Optional ek box hai jo value ho bhi sakta hai aur khali bhi. Khali ka matlab row nahi mili.
3. Sample ka result nikaalo: Order 12 amount 100 tabhi box ke andar hai jab row mili. Nahi mili to box khali hai.
4. Uske baad boundary likho: Empty pe get karoge to exception aayegi. 404 tab banao jab empty ho, crash se nahi.

**Edges:** Boundary: Empty pe get karoge to exception aayegi. 404 tab banao jab empty ho, crash se nahi. Zero, missing, empty, ya repeat input ko success mat maan lena. Order 12 amount 100 sirf happy path hai.
:::

## Assignment

Spring Data JPA pe ek chhota note likho. Order 12 aur amount 100 ka dry run likho, phir ek boundary likho jahan input missing, zero, late, ya repeat ho. Kam se kam char line hon, aur Zerodha ka koi private number mat likhna.

## Q&A

:::qa
Id se find kya hai, ek aisi definition mein jo fresher dohra sake?
---
Find by id ek row dhoondhta hai. List scan se bhi wahi idea dikhta hai: jahan id 12 ho wahan ruk jao. Is sawal ka sample order 12 aur amount 100 hai. Ids 3, 12, 40 aur amounts 20, 100, 15 mein order 12 ki amount 100 hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Id na mile to -1 ya empty aana chahiye, pehli row ka amount nahi. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Save id deta hai ko order 12 aur amount 100 pe kaise dry-run karoge?
---
Nayi row ki id 0 ka matlab hai abhi database ne id nahi di. Save ke baad id set hoti hai. Is sawal ka sample order 12 aur amount 100 hai. Id 0 aur amount 100 save hone pe id 12 ban jati hai aur amount 100 rehta hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Agar client khud id 12 bhej de jo pehle se hai, to save update ban sakta hai, naya insert nahi. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Agar team findByStatus ki boundary ignore kare to kaun sa bug ship hota hai?
---
findByStatus woh method hai jiska naam status column pe filter bolta hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 tab list mein aata hai jab status usi value se match kare jo aapne pass ki. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Null status pass karoge to query ajeeb result de sakti hai, isliye null ko alag se roko. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Optional empty ke liye sirf happy path interview mein kamzor jawab kyun hai?
---
Optional ek box hai jo value ho bhi sakta hai aur khali bhi. Khali ka matlab row nahi mili. Is sawal ka sample order 12 aur amount 100 hai. Order 12 amount 100 tabhi box ke andar hai jab row mili. Nahi mili to box khali hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Empty pe get karoge to exception aayegi. 404 tab banao jab empty ho, crash se nahi. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Entity row map samjhate waqt asli company ke baare mein kya gadhna nahi chahiye?
---
Entity ka matlab hai ek class jiska object ek row hai. Field column se match karti hai. Is sawal ka sample order 12 aur amount 100 hai. Order 12 ki row amount 100 ko entity field amount mein bhar deti hai. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Field ka naam column se alag ho aur annotation na ho to galat column ya error aayega. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

:::qa
Repository method ke liye kaun se chhote number likhte ho, aur wohi kyun?
---
Method ka naam query ka irada batata hai. findById id se ek row maangta hai. Is sawal ka sample order 12 aur amount 100 hai. findById(12) order 12 ki amount 100 laata hai jab row maujood ho. Yahi woh chhota dry run hai jo interview mein pehle bolna chahiye, kyunki bade architecture ke shabd se pehle rule dikhna chahiye.

Boundary alag se bolo. Naam galat ho, jaise findByAmount vs findByTotal, to startup pe query fail honi chahiye. Zerodha ka koi private number ya andar ka design mat ghado, kyunki woh data humein pata nahi. Sirf itna bolo ki a system like Zerodha could is rule ko roz ke order pe use kare. Happy path aur break dono chahiye.
:::

