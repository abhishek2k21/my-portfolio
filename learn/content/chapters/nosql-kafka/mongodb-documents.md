---
title: "Document aur embed"
slug: mongodb-documents
section: nosql-kafka
description: "Ek restaurant document ke andar menu rakho, aur shared city ko reference se alag rakho. Server nahi chal raha."
tags: [mongodb, document, embed, reference]
---

## Introduction

Document database, MongoDB jaisi, collections rakhti hai. Collection kai documents ki list hai. Document ek JSON jaisa record hai jismein fields aur arrays ho sakte hain. Is chapter mein ek restaurant Annapurna hai, id r1, aur uske andar menu array hai: idli 40 aur dosa 70. Dosa ki price ek read mein 70 milti hai. Zomato ka menu database yeh nahi hai. Program concept-model hai. Koi Mongo server nahi chal raha.

Doosra faisla embed aur reference ka hai. Embed ka matlab hai chhoti cheez document ke andar rakhna, jaise menu. Reference ka matlab hai sirf id rakhna, jaise city id c9, aur naam doosri jagah se padhna. Pune kai restaurants ka shehar ho sakta hai. Use har menu mein copy karna update ko todta hai. Isliye city reference hai aur menu embed hai. Doosra program yahi do lines dikhata hai.

## 1. Collection aur document

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Collection aur document
subtitle: Jaise Zomato Annapurna ko ek id ke saath rakh kar dikhaye
nodes: Collection | Id | Name
captions: restaurants | r1 | Annapurna
pill: ok | focus
step: 1. Collection | Collection ka naam restaurants hai. | focus: 0
step: 2. Id | Id r1 us ek document ko dhoondhti hai. | focus: 1
step: 3. Name | Name Annapurna field hai, id nahi. | focus: 2
:::

### 1.1 Id aur fields

:::steps
title: Id aur fields
subtitle: Jaise Zomato aur Id aur fields
nodes: Collection | Id | Name
captions: restaurants | r1 | Annapurna
pill: ok | focus
step: 1. Collection | Collection ka naam restaurants hai. | focus: 0
step: 2. Id | Id r1 us ek document ko dhoondhti hai. | focus: 1
step: 3. Name | Name Annapurna field hai, id nahi. | focus: 2
:::

Collection ko folder samjho aur document ko us folder ki ek file. File ka naam id hai, r1. Andar name aur menu hain. Id ko name mat banao. Annapurna ka spelling badal sakta hai, id nahi. Do restaurants ka naam same ho sakta hai, id nahi. Yeh primary key jaisa hai, bina SQL ke shabd ke. Print collection restaurants aur doc id=r1 name=Annapurna yahi batata hai. Koi index file nahi bani. Hum sirf padh rahe hain ki id alag hai.

Document ka size ek limit ke andar rehna chahiye. Bahut bada menu, hazaar items, ek document ko bhaari bana deta hai. Har read poora document uthati hai is simple model mein. Isliye embed chhoti list ke liye hai. Badi list alag collection mein jaati hai aur reference se judti hai. Hamare paas do items hain, idli aur dosa. Embed sahi hai. Hazaar items par yeh faisla badal jaata hai. Number invent mat karo. Do chhota hai, hazaar bada hai, beech ka sawal team ka hai.

### 1.2 Array andar

:::steps
title: Array andar
subtitle: Jaise Zomato aur Array andar
nodes: Menu | Idli | Dosa
captions: embed | 40 | 70
pill: ok | focus
step: 1. Menu | Menu array document ke andar hai. | focus: 0
step: 2. Idli | Idli pehla item hai, price 40. | focus: 1
step: 3. Dosa | Dosa doosra hai, price 70. | focus: 2
:::

Embedded array ka matlab hai items restaurant ke bina is read mein nahi aate. Aap restaurant kholo, menu mil gaya. Doosri query nahi. Print embedded menu[0] idli 40 aur menu[1] dosa 70 yahi hai. Index 0 pehla hai. Price number hai, string nahi. Agar koi document price ko 40 string rakh de, sum tootega. Application check yahin aati hai. Database is model mein check nahi karti. Concept-model sirf print karta hai.

Array ke andar item ko bhi id do jab aap use baad mein update karna chahte ho, jaise dosa ki price. Index se update karna bhatakta hai agar order badle. Item id d1 rakho. Hamare print mein index hai, kyunki list do ki hai aur order fixed hai. Interview mein bolo: chhoti fixed list index se chal sakti hai, badalti list item id se. Dono ko ek rule mat banao.

## 2. Ek read

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Ek read
subtitle: Jaise Zomato dosa ki price document ke andar se nikal kar dikhaye
nodes: Open | Scan | Price
captions: doc | menu | 70
pill: ok | focus
step: 1. Open | Open restaurant r1 kholta hai. | focus: 0
step: 2. Scan | Scan menu array dosa dhoondhti hai. | focus: 1
step: 3. Price | Price 70 return hoti hai. | focus: 2
:::

### 2.1 70 seedha milta hai

:::steps
title: 70 seedha milta hai
subtitle: Jaise Zomato aur 70 seedha milta hai
nodes: Open | Scan | Price
captions: doc | menu | 70
pill: ok | focus
step: 1. Open | Open restaurant r1 kholta hai. | focus: 0
step: 2. Scan | Scan menu array dosa dhoondhti hai. | focus: 1
step: 3. Price | Price 70 return hoti hai. | focus: 2
:::

MenuDocumentDemo aakhri line read dosa price=70 print karta hai. Woh array ke doosre item se aati hai. Koi network round nahi. Ek object, ek loop. Asli Mongo mein yeh ek find hogi aur projection ho sakti hai. Yahan loop hi find hai. Point yeh hai ki price restaurant ke bahar kisi table mein nahi hai. Jo log har dish ko alag row rakhte hain, unhe do reads chahiye. Embed ek read kaafi karti hai jab list chhoti ho.

Ek read ka nuksan yeh hai ki aap sirf dosa chahte ho aur poora menu uth jaata hai. Do items par yeh sasta hai. Hazaar items par mehnga. Projection agle chapter mein fields kaategi. Abhi poora document hi read hai. Interview mein yeh cost bolo. Sirf fayda mat bolo. Embed ek screen ke liye hai, analytics ke liye nahi jahan aap saari dosas ka average chahte ho. Average ke liye items alag collection mein seedhe hain.

Restaurant r1 ke andar idli 40 aur dosa 70 hain. Dosa ki price 70 milti hai.

```java MenuDocumentDemo.java run
public class MenuDocumentDemo {
    public static void main(String[] args) {
        // concept-model: one restaurant document with an embedded menu. Not MongoDB.
        System.out.println("collection restaurants");
        System.out.println("doc id=r1 name=Annapurna");
        System.out.println("embedded menu[0] idli 40");
        System.out.println("embedded menu[1] dosa 70");
        System.out.println("read dosa price=70");
    }
}
```

**Expected output**

```output
collection restaurants
doc id=r1 name=Annapurna
embedded menu[0] idli 40
embedded menu[1] dosa 70
read dosa price=70
```

### 2.2 Update ek document par

:::steps
title: Update ek document par
subtitle: Jaise Zomato aur Update ek document par
nodes: Find | Set | Save
captions: r1 | price | one write
pill: ok | focus
step: 1. Find | Find id se document laata hai. | focus: 0
step: 2. Set | Set dosa ki price badalta hai. | focus: 1
step: 3. Save | Save wahi document wapas likhta hai. | focus: 2
:::

Is program mein update nahi hai, par rule yeh hai. Dosa ki price 80 karni ho to aap poora document padho, array mein dosa dhoondo, number badlo, document likho. Do log ek saath likhen to ek ki price mit sakti hai. Yeh lost update hai. Asli database version ya lock rakhti hai. Hamare paas woh nahi hai. Interview mein bolo: embed update poore document ka write hai, ek column ka nahi. Do writers hon to version rakho. Abhi ek writer hai.

Menu ko har restaurant mein copy karna tab theek hai jab menu us restaurant ka ho. Ek global dish catalog, jise sau restaurants share karen, embed mat karo. Price ek jagah badlegi aur sau copies purani reh jaayengi. Woh reference ya alag collection ka kaam hai. Annapurna ka menu uska apna hai, isliye embed. Catalog hota to id se reference. Sentence alag, shape alag.

## 3. Embed ya reference

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Embed ya reference
subtitle: Jaise Zomato menu andar aur city bahar rakh kar dikhaye
nodes: Embed | Ref | Read
captions: menu | c9 | Pune
pill: ok | focus
step: 1. Embed | Embed menu ko restaurant ke andar rakhta hai. | focus: 0
step: 2. Ref | Ref city id c9 rakhta hai, naam nahi. | focus: 1
step: 3. Read | Read doosri jagah se Pune laata hai. | focus: 2
:::

### 3.1 City shared hai

:::steps
title: City shared hai
subtitle: Jaise Zomato aur City shared hai
nodes: Embed | Ref | Read
captions: menu | c9 | Pune
pill: ok | focus
step: 1. Embed | Embed menu ko restaurant ke andar rakhta hai. | focus: 0
step: 2. Ref | Ref city id c9 rakhta hai, naam nahi. | focus: 1
step: 3. Read | Read doosri jagah se Pune laata hai. | focus: 2
:::

EmbedVsRefDemo chaar lines deta hai. Menu embed hai kyunki woh restaurant ke saath padha jaata hai. City id c9 reference hai kyunki kai restaurants Pune share karte hain. Ek read menu laati hai, idli 40 aur dosa 70. Doosri read city name Pune laati hai. Do reads ka cost tab theek hai jab city kam badalti hai aur kai log use karte hain. Ek read mein city copy karoge to Pune ka naam badalne par har restaurant likhna padega.

Reference tod sakta hai. c9 delete ho jaaye aur restaurant use pakde rahe. Yeh dangling id hai. Application ya to city ko delete na kare jab tak koi restaurant use kare, ya read par missing city handle kare. Foreign key SQL mein yeh rok sakti hai. Document model mein yeh aksar application ka kaam hai. Bolo yeh cost. Embed mein yeh cost nahi, kyunki menu restaurant ke andar hi marta hai. Composition jaisa hai. Reference association jaisi hai.

Menu embed hai. City c9 reference hai aur doosri read Pune deti hai.

```java EmbedVsRefDemo.java run
public class EmbedVsRefDemo {
    public static void main(String[] args) {
        // concept-model: embed a small menu, point at a shared city. Not a live server.
        System.out.println("embed menu inside restaurant");
        System.out.println("reference city id=c9");
        System.out.println("one read returns idli 40 and dosa 70");
        System.out.println("second read returns city name=Pune");
    }
}
```

**Expected output**

```output
embed menu inside restaurant
reference city id=c9
one read returns idli 40 and dosa 70
second read returns city name=Pune
```

### 3.2 Kab copy theek hai

:::steps
title: Kab copy theek hai
subtitle: Jaise Zomato aur Kab copy theek hai
nodes: Own | Share | Pick
captions: menu | city | rule
pill: ok | focus
step: 1. Own | Own data, jo sirf is document ka ho, embed karo. | focus: 0
step: 2. Share | Share data, jo kai documents ka ho, reference karo. | focus: 1
step: 3. Pick | Pick size bhi dekho: bahut badi list embed mat karo. | focus: 2
:::

Rule do sawal hai. Kya yeh cheez is document ki hai? Menu haan, embed. Kya yeh kai documents ki hai? City haan, reference. Teesra sawal size ka hai. Apna menu bhi hazaar lines ka ho to embed bhaari hai. Tab apna hone ke baad bhi alag collection. Rule ko ek line mein mat sameto. Do sawal hain: owner aur size. Interview mein dono bolo. Sirf owner bolo to bada menu phans jaayega.

Denormalize ka matlab jaan bujh kar copy rakhna hai, taaki read tez ho. City ka naam restaurant par copy kar sakte ho agar rename saal mein ek baar ho aur aap purani copy se guzara kar sako. Yeh reference nahi, copy hai. Cost yeh hai ki naam galat reh sakta hai. Agar menu screen purana naam dikha sakti hai, copy theek hai. Agar bill par sahi shehar zaroori hai, reference ya ek hi source rakho. Sahi data aur tez read ka yeh trade hai. Chhupao mat.

## 4. Jo server nahi karta

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Jo server nahi karta
subtitle: Jaise Zomato print ko query engine mat samajh kar dikhaye
nodes: Print | No | Next
captions: lines | port | filter
pill: ok | focus
step: 1. Print | Print shape dikhata hai. | focus: 0
step: 2. No | No ka matlab hai koi Mongo port nahi khula. | focus: 1
step: 3. Next | Next chapter filter aur projection hai. | focus: 2
:::

### 4.1 Concept model

:::steps
title: Concept model
subtitle: Jaise Zomato aur Concept model
nodes: Print | No | Next
captions: lines | port | filter
pill: ok | focus
step: 1. Print | Print shape dikhata hai. | focus: 0
step: 2. No | No ka matlab hai koi Mongo port nahi khula. | focus: 1
step: 3. Next | Next chapter filter aur projection hai. | focus: 2
:::

Dono programs comment mein concept-model likhte hain. Page isse jaan jaati hai ki yeh verified production driver nahi hai. Aap seekh rahe ho embed aur reference. Aap Mongo shell nahi chala rahe. Jab aap apni machine par Mongo lagao, tab yahi faisla documents par lagana. Tab tak print hi syllabus hai. Galat claim, jaise humne cluster join kiya, mat likhna.

Index, replica, aur shard is chapter mein nahi hain. Unke bina bhi embed ka faisla ho jaata hai. Unhe baad mein jodna, jab read slow ho. Pehle shape. Agla chapter queries hai: Asha ke orders ka filter aur sirf name aur price ki projection. Wahan bhi server nahi chalega. Loop hi query hai. Filter ka matlab hai kaun se documents, projection ka matlab hai kaun se fields.

### 4.2 Ek line ka faisla

:::steps
title: Ek line ka faisla
subtitle: Jaise Zomato aur Ek line ka faisla
nodes: Menu | City | Size
captions: embed | ref | watch
pill: ok | focus
step: 1. Menu | Menu chhota aur apna hai, embed. | focus: 0
step: 2. City | City shared hai, reference. | focus: 1
step: 3. Size | Size badi ho to apna hone par bhi alag rakho. | focus: 2
:::

Yaad rakho: r1 Annapurna, menu idli 40 dosa 70, dosa ki price ek read mein 70. City c9 doosri read mein Pune. Embed composition jaisa hai. Reference association jaisi hai aur toot sakti hai. Update poore document ka hai. Do writers par version ki baat karo, code abhi nahi. Zomato jaisa system aisa menu rakh sakta hai. Hum unka schema nahi likh rahe, sirf yeh do sawal likh rahe hain.

Interview mein pehle ek read ka fayda bolo, phir poora document uthne ki cost, phir shared city ki copy kyun galat ho sakti hai. Teen lines, poora jawab. Sirf embed achha hai mat bolo. Achha kis sawal par, yeh batao. Document chapter yahin band hota hai, aur agla chapter filter aur projection lega.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A collection holds documents. The id is r1, not the restaurant name. | Collection documents rakhti hai. Id r1 hai, restaurant ka naam nahi.
line: The menu is embedded, so dosa at 70 comes back in one read. | Menu embed hai, isliye dosa 70 ek read mein milta hai.
line: The city is a reference, because many restaurants share Pune. | City reference hai, kyunki kai restaurants Pune share karte hain.
line: An embed update writes the whole document. | Embed update poora document likhta hai.
line: A large menu should not stay embedded only because it is owned. | Bada menu sirf isliye embed na rahe kyunki woh apna hai.
line: This print is a concept model. No Mongo port is open. | Yeh print concept-model hai. Koi Mongo port nahi khula.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Collection aur document.** Collection ko folder samjho aur document ko us folder ki ek file. File ka naam id hai, r1. Andar name aur menu hain. Id ko name mat banao. Annapurna ka spelling badal sakta hai, id nahi. Do restaurants ka naam same ho sakta hai, id nahi. Yeh primary key jaisa hai, bina SQL ke shabd ke. Print collection restaurants aur doc id=r1 name=Annapurna yahi batata hai. Koi index file nahi bani. Hum sirf padh rahe hain ki id alag hai.
- **2. Ek read.** MenuDocumentDemo aakhri line read dosa price=70 print karta hai. Woh array ke doosre item se aati hai. Koi network round nahi. Ek object, ek loop. Asli Mongo mein yeh ek find hogi aur projection ho sakti hai. Yahan loop hi find hai. Point yeh hai ki price restaurant ke bahar kisi table mein nahi hai. Jo log har dish ko alag row rakhte hain, unhe do reads chahiye. Embed ek read kaafi karti hai jab list chhoti ho.
- **3. Embed ya reference.** EmbedVsRefDemo chaar lines deta hai. Menu embed hai kyunki woh restaurant ke saath padha jaata hai. City id c9 reference hai kyunki kai restaurants Pune share karte hain. Ek read menu laati hai, idli 40 aur dosa 70. Doosri read city name Pune laati hai. Do reads ka cost tab theek hai jab city kam badalti hai aur kai log use karte hain. Ek read mein city copy karoge to Pune ka naam badalne par har restaurant likhna padega.
- **4. Jo server nahi karta.** Dono programs comment mein concept-model likhte hain. Page isse jaan jaati hai ki yeh verified production driver nahi hai. Aap seekh rahe ho embed aur reference. Aap Mongo shell nahi chala rahe. Jab aap apni machine par Mongo lagao, tab yahi faisla documents par lagana. Tab tak print hi syllabus hai. Galat claim, jaise humne cluster join kiya, mat likhna.

## Practice Questions

1. Dosa ki price is document mein kya hai?

:::answer
**Jawab:** 70. Woh menu ke doosre item par hai.

1. Idli 40 pehli hai.
2. Ek read kaafi hai.
3. Id r1 hai, naam Annapurna hai.

**Edges:** Price ko id mat banao.
:::

2. Menu embed kyun hai aur city reference kyun?

:::answer
**Jawab:** Menu is restaurant ka hai aur chhota hai. City kai restaurants ki hai.

1. Copy of Pune har document mein rename todti hai.
2. Doosri read city name laati hai.
3. Dangling id ho sakti hai.

**Edges:** Bada menu hone par embed dubara socho.
:::

3. Embed update kya likhta hai?

:::answer
**Jawab:** Poora document. Ek column nahi.

1. Dosa dhoondo, price badlo, document likho.
2. Do writers par ek price mit sakti hai.
3. Version ya lock asli database rakhti hai.

**Edges:** Is program mein update code nahi hai.
:::

4. Index se item update kab bhatakta hai?

:::answer
**Jawab:** Jab array ka order badle. Tab item id rakho.

1. Do items ki fixed list index se chal sakti hai.
2. Badalti list id se.
3. Dono ko ek rule mat banao.

**Edges:** Price number rakho, string nahi.
:::

5. Denormalize aur reference mein farq kya hai?

:::answer
**Jawab:** Denormalize jaan bujh kar copy hai. Reference id hai aur naam ek jagah hai.

1. Copy tez read deti hai aur purana naam de sakti hai.
2. Bill par sahi shehar chahiye to ek source rakho.
3. Trade chhupao mat.

**Edges:** Menu screen purana naam dikha sakti hai to copy theek ho sakti hai.
:::

6. Yeh Mongo server kyun nahi hai?

:::answer
**Jawab:** Koi port nahi. Print concept-model hai. Embed ka faisla bina cluster ke ho jaata hai.

1. Index aur shard baad mein, jab read slow ho.
2. Agla chapter filter hai.
3. Schema invent mat karo.

**Edges:** r1 aur c9 padhai ki ids hain.
:::

## Assignment

Ek concept-model document likho: restaurant r1, naam Annapurna, menu mein idli 40 aur dosa 70. Dosa ki price print karo. City ko embed mat karo. City id c9 rakho aur alag map se Pune print karo. Comment mein likho ki hazaar items par aap embed kyun chhodoge. Koi socket mat kholo. Price ko string mat rakhna.

## Q&A

:::qa
Embed aur reference ka faisla kaise karo?
---
Do sawal. Kya data is document ka hai aur chhota hai? Menu haan, embed. Kya kai documents share karte hain? City haan, reference. Size bhi dekho. Hazaar lines ka apna menu bhi bhaari hai.

Embed ek read deta hai aur poora document update hota hai. Reference doosri read maangta hai aur dangling id ho sakti hai. Dono costs bolo. Sirf ek read mat bolo.
:::

:::qa
Document ki id naam kyun nahi hoti?
---
Annapurna ka spelling badal sakta hai. Id r1 nahi badalti. Do restaurants ka naam same ho sakta hai. Id same nahi ho sakti. Yeh primary key jaisa hai.

Price ko bhi id mat banao. Price badalti hai. Id stable rehti hai. Print mein id aur name alag hain.
:::

:::qa
Ek read ka nuksan kya hai?
---
Aap sirf dosa chahte ho aur poora menu uth jaata hai. Do items par sasta hai. Hazaar par mehnga. Analytics, jaise saari dosa ka average, alag collection mein seedha hai.

Projection agle chapter mein fields kaategi. Abhi poora document hi read hai. Fayda aur cost dono bolo.
:::

:::qa
Lost update embed par kaise hota hai?
---
Do log poora document padhte hain, alag price badalte hain, aur dono likhte hain. Jo baad mein likhe, uski price rehti hai. Doosri mit jaati hai.

Asli database version rakhti hai. Is model mein woh code nahi hai. Interview mein rule bolo: embed ka write poora document hai. Do writers hon to version.
:::

:::qa
Denormalize kab theek hai?
---
Jab copy jaan bujh kar ho, read tez chahiye, aur purana naam chal jaaye. Menu screen purana shehar dikha sakti hai to copy theek ho sakti hai.

Bill par sahi shehar zaroori ho to ek source rakho. Copy ko reference mat bolo. Trade chhupa hai to bug ban jaata hai.
:::

:::qa
Yeh chapter MongoDB ka driver kyun nahi hai?
---
Koi server nahi, koi port nahi. Java objects shape dikhate hain. Comment concept-model hai. Cluster join karne ka claim jhoot hoga.

Faisla phir bhi asli hai: chhota apna menu embed, shared city reference. Jab aap Mongo lagao, yahi sawal documents par lagana. Index baad mein.
:::

