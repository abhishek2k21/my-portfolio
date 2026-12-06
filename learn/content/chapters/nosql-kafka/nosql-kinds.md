---
title: "NoSQL ke chaar roop"
slug: nosql-kinds
section: nosql-kafka
description: "Document, key-value, column, aur graph ko chhote prints se alag pehchaano. Koi server nahi chal raha."
tags: [nosql, document, key-value, graph]
---

## Introduction

NoSQL ka matlab hai har data ko tables aur joins ki ek hi shakal mein na daalna. Chaar common shapes hain. Document ek JSON jaisa record hai, jaise menu ka naam aur price ek saath. Key-value ek chabi se ek value, jaise session id se user id. Column store ek row ko kai alag columns mein rakhta hai, jinme se kai khali ho sakti hain. Graph nodes aur edges hai, jaise Asha ne thali order ki. Amazon ka andar ka database yeh file nahi hai. Program concept-model hai, kyunki yahan koi database server nahi chal raha.

Pehla program chaar lines print karta hai, har shape ki ek. Doosra program do edges chalata hai aur Asha se thali tak lookup dikhata hai. Dono Java collections hain, MongoDB ya Neo4j nahi. Jab aap interview mein shape bolo, to ek sentence ka sawal jodo: kya aap poora document ek saath padhte ho, ek key se, kai columns se, ya rishte se? Galat shape par query mushkil ho jaati hai. Sahi shape par woh sawal seedha hai.

## 1. Document

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Document
subtitle: Jaise Amazon menu ko ek record mein rakh kar dikhaye
nodes: Doc | Field | Shape
captions: menu | price | flexible
pill: ok | focus
step: 1. Doc | Doc menu ka poora tukda hai. | focus: 0
step: 2. Field | Field name aur price usi tukde mein hain. | focus: 1
step: 3. Shape | Shape agle document mein alag ho sakti hai. | focus: 2
:::

### 1.1 Ek record, kai fields

:::steps
title: Ek record, kai fields
subtitle: Jaise Amazon aur Ek record, kai fields
nodes: Doc | Field | Shape
captions: menu | price | flexible
pill: ok | focus
step: 1. Doc | Doc menu ka poora tukda hai. | focus: 0
step: 2. Field | Field name aur price usi tukde mein hain. | focus: 1
step: 3. Shape | Shape agle document mein alag ho sakti hai. | focus: 2
:::

Document store mein collection kai documents ki list hoti hai. Har document apne fields khud rakhta hai. Ek menu mein spice ho sakta hai, doosre mein nahi. Table ki tarah har row ko wahi columns bharne ki zarurat nahi. Isi ko flexible schema kehte hain. Fayda yeh hai ki naya field purani rows ko migrate kiye bina aa sakta hai. Nuksan yeh hai ki aap assume nahi kar sakte ki price har document mein hai. Code ko missing field sambhalna padta hai. SQL ki NOT NULL yahan automatic nahi hai.

Document tab sahi hai jab aap ek screen ka data ek read mein chahte ho. Menu ka naam, price, aur items ek saath. Join ki zarurat kam padti hai. Document tab galat hai jab kai documents ek balance share karen aur aap har baar use update karo. Woh kaam tables aur transactions mein seedha hai. Is chapter ka print sirf shape dikhata hai: document menu name=thali price=180. Koi query engine nahi chala. Agla chapter documents ko aur kholega.

### 1.2 Collection table nahi hai

:::steps
title: Collection table nahi hai
subtitle: Jaise Amazon aur Collection table nahi hai
nodes: List | Id | Miss
captions: docs | r1 | field
pill: ok | focus
step: 1. List | List kai documents ek naam ke neeche hain. | focus: 0
step: 2. Id | Id se ek document milta hai. | focus: 1
step: 3. Miss | Miss field ho to code ko default sochna padta hai. | focus: 2
:::

Log collection ko table bol dete hain. Nazdeek hai, par same nahi. Table column list pehle se likhti hai. Collection nahi. Id phir bhi honi chahiye, warna aap document ko dobara nahi dhoondh paoge. Id ko business price mat banao. Price badalti hai, id nahi. Yeh wahi owner sawal hai jo LLD mein tha, ab storage par. Print mein id nahi hai pehle program mein, sirf shape. Doosre chapters mein id aayegi.

Flexible ka matlab yeh nahi ki koi rule nahi. Aap application mein check rakhte ho: price number ho aur 0 se bada ho. Database woh check har baar nahi karegi. Team ko yeh baat likhni padti hai. Warna ek document price ko string rakh dega aur doosra number, aur sum toot jaayega. Schema less ka matlab schema application mein hai. Interview mein yeh line bolo. Warna flexible sun kar log validation hata dete hain.

## 2. Key-value aur column

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Key-value aur column
subtitle: Jaise Amazon session key aur alag columns dikha kar dikhaye
nodes: Key | Value | Fast
captions: session | user42 | lookup
pill: ok | focus
step: 1. Key | Key session:s1 hai. | focus: 0
step: 2. Value | Value user42 hai. | focus: 1
step: 3. Fast | Fast isliye hai kyunki beech mein search nahi, seedha key. | focus: 2
:::

### 2.1 Ek chabi, ek value

:::steps
title: Ek chabi, ek value
subtitle: Jaise Amazon aur Ek chabi, ek value
nodes: Key | Value | Fast
captions: session | user42 | lookup
pill: ok | focus
step: 1. Key | Key session:s1 hai. | focus: 0
step: 2. Value | Value user42 hai. | focus: 1
step: 3. Fast | Fast isliye hai kyunki beech mein search nahi, seedha key. | focus: 2
:::

Key-value store sawal ek hai: is chabi ki value kya hai? Session, cache, aur cart id yahan fit hote hain. Aap price ki range nahi maang sakte, kyunki value andar band hai. Agar aap andar ka field query karna chahte ho, yeh shape galat hai. Document ya table lo. Key ko aisa banao ki woh poora sawal ho, jaise session:s1. Value chhoti rakho. Badi value har get par copy hoti hai. Print key-value session:s1 -> user42 yahi idea hai.

Key-value mein secondary index aksar nahi hota. Matlab aap value se key nahi dhoondh sakte bina saari keys padhe. Isliye user id se session dhoondhna mushkil hai agar key session id hai. Ulti lookup chahiye to doosri key rakho, user42:sessions. Do keys ko update dono jagah karna padta hai. Yeh cost bolo. Shape sasti nahi hoti. Woh ek sawal ko sasta karti hai aur doosre ko mehnga.

### 2.2 Column alag se

:::steps
title: Column alag se
subtitle: Jaise Amazon aur Column alag se
nodes: Row | Col | Sparse
captions: user42 | city | empty ok
pill: ok | focus
step: 1. Row | Row user42 hai. | focus: 0
step: 2. Col | Col name aur city alag se likhe jaate hain. | focus: 1
step: 3. Sparse | Sparse ka matlab hai kai columns khali reh sakti hain. | focus: 2
:::

Column store, jaise Cassandra jaisi soch, data ko row key ke neeche columns mein rakhta hai. Aap ek column padh sakte ho bina poori row uthaye, wide rows mein. Kai columns khali hon to unhe store nahi karna padta. Isi ko sparse kehte hain. Time series aur bahut se events yahan baithte hain. Join kamzor hota hai. Agar aapka sawal kai tables ko jodna hai, yeh shape pehle se mushkil hai. Print column user42 name=Asha city=Pune ek chhoti row hai, engine nahi.

Column aur document ko mix mat karo. Document poora tukda ek saath laata hai. Column ek naam wala hissa laata hai. Dono flexible ho sakte hain. Sawal alag hai: kya aap screen ka poora JSON chahte ho, ya ek user ki sirf city? Screen ho to document. Sirf city, aur rows bahut hon, to column socho. Interview mein ek example se choose karo, definition se nahi. Hamare paas bahut rows nahi hain. Sirf idea hai.

## 3. Graph

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Graph
subtitle: Jaise Amazon Asha se thali tak edge chala kar dikhaye
nodes: Asha | Ordered | Thali
captions: person | verb | item
pill: ok | focus
step: 1. Asha | Asha ek node hai. | focus: 0
step: 2. Ordered | Ordered beech ki edge ka naam hai. | focus: 1
step: 3. Thali | Thali doosra node hai. | focus: 2
:::

### 3.1 Node aur edge

:::steps
title: Node aur edge
subtitle: Jaise Amazon aur Node aur edge
nodes: Asha | Ordered | Thali
captions: person | verb | item
pill: ok | focus
step: 1. Asha | Asha ek node hai. | focus: 0
step: 2. Ordered | Ordered beech ki edge ka naam hai. | focus: 1
step: 3. Thali | Thali doosra node hai. | focus: 2
:::

Graph store nodes aur edges rakhta hai. Edge ka direction hota hai: Asha se thali ki taraf, ordered naam se. Doosri edge Kabir se idli. Lookup Asha se chalte hue thali milti hai. Yeh tab sahi hai jab sawal rishte ka ho: is insaan ne kya khaya, is item ko kin logon ne khaya, do logon ke beech kitni door ka raasta hai. Table mein yeh kai joins hain. Graph mein yeh walk hai. Print do edges aur ek lookup dikhata hai. Koi graph server nahi hai. Arrays hain.

Graph tab mehnga hai jab aapka sawal sirf ek id se ek document hai. Wahan edge bekaar hai. Asha ka menu seedha document se aayega. Graph tab lao jab aap doosre aur teesre rishte par jaate ho, jaise Asha ke doston ne kya order kiya. Ek hop ke liye foreign key kaafi hai. Do ya teen hop par graph ya careful SQL, dono socho. Ek hop ko graph mat bolo sirf isliye ki arrow dikhta hai. Arrow to UML mein bhi tha.

Do edges print hoti hain aur Asha se thali ka lookup milta hai. Yeh concept-model hai.

```java GraphLookupDemo.java run
public class GraphLookupDemo {
    public static void main(String[] args) {
        // concept-model: a tiny graph of who ordered what. Not a graph database.
        String[][] edges = {{"Asha", "ordered", "thali"}, {"Kabir", "ordered", "idli"}};
        for (String[] edge : edges) {
            System.out.println(edge[0] + " -[" + edge[1] + "]-> " + edge[2]);
        }
        System.out.println("lookup Asha -> thali");
    }
}
```

**Expected output**

```output
Asha -[ordered]-> thali
Kabir -[ordered]-> idli
lookup Asha -> thali
```

### 3.2 Chaar shapes ek saath

:::steps
title: Chaar shapes ek saath
subtitle: Jaise Amazon aur Chaar shapes ek saath
nodes: Ask | Pick | Stop
captions: question | shape | no server
pill: ok | focus
step: 1. Ask | Ask poora record, ek key, ek column, ya rista. | focus: 0
step: 2. Pick | Pick us sawal ki shape. | focus: 1
step: 3. Stop | Stop yahin, server start nahi hota. | focus: 2
:::

StoreKindsDemo chaar lines deta hai aur khatam ho jaata hai. Koi port nahi khulta. Concept-model comment isi liye hai taaki page yeh na kahe ki Mongo ya Neo4j chala. Aap shape pehchan rahe ho. Implementation baad ka chapter hai, aur wahan bhi hum server start nahi karenge. Interview mein pehle shape, phir product ka naam. Product ke naam se shuru karoge to aap Cassandra bol doge jab sawal document ka ho.

Ek system chaaron ko alag alag data ke liye rakh sakta hai. Session key-value, menu document, events column, aur friend graph. Ek hi store mein sab thoonspna aksar galat hota hai. Phir bhi naye project mein char databases mat khol dena. Pehle ek, jo sabse bade sawal ko seedha kare. Baaki tab jodo jab woh sawal dukhne lage. Yeh choosing chapter mein phir aayega. Abhi sirf naam aur ek line ka print.

Chaar lines: document, key-value, column, aur graph. Koi server nahi.

```java StoreKindsDemo.java run
public class StoreKindsDemo {
    public static void main(String[] args) {
        // concept-model: four store shapes in memory. No database server is running.
        System.out.println("document menu name=thali price=180");
        System.out.println("key-value session:s1 -> user42");
        System.out.println("column user42 name=Asha city=Pune");
        System.out.println("graph Asha -[ordered]-> thali");
    }
}
```

**Expected output**

```output
document menu name=thali price=180
key-value session:s1 -> user42
column user42 name=Asha city=Pune
graph Asha -[ordered]-> thali
```

## 4. Galat shape

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Galat shape
subtitle: Jaise Amazon range query ko key-value par na rakh kar dikhaye
nodes: Range | Key | Doc
captions: prices | no | yes
pill: ok | focus
step: 1. Range | Range price 100 se 200 dhoondhti hai. | focus: 0
step: 2. Key | Key us range ko seedha nahi kholti. | focus: 1
step: 3. Doc | Doc ya table us field par filter kar sakte hain. | focus: 2
:::

### 4.1 Sawaal pehle

:::steps
title: Sawaal pehle
subtitle: Jaise Amazon aur Sawaal pehle
nodes: Range | Key | Doc
captions: prices | no | yes
pill: ok | focus
step: 1. Range | Range price 100 se 200 dhoondhti hai. | focus: 0
step: 2. Key | Key us range ko seedha nahi kholti. | focus: 1
step: 3. Doc | Doc ya table us field par filter kar sakte hain. | focus: 2
:::

Agar aap session store se poochho ki price 100 se 200 kaun si hai, aap har value padoge. Woh key-value ka kaam nahi. Document ya SQL filter ka kaam hai. Ulta, agar aap SQL se har request par session dhoondo, woh chalega, par key-value us ek sawal ko chhota rakhta hai. Shape ko sawal se match karo. Product ko resume se match mat karo. Yeh line interview mein strong hai kyunki aap mana karte ho.

Graph par sum of prices mushkil ho sakta hai. Edge walk sum ke liye bani nahi. Woh aggregation table ya document par seedha hai. Har shape ka ek bura sawal hota hai. Use yaad rakho, taaki aap sirf achha sawal na bolo. Document ka bura sawal shared balance hai. Key-value ka bura sawal andar ki query hai. Column ka bura sawal bahut saare joins hain. Graph ka bura sawal simple total hai. Chaar bure sawal, chaar shapes.

### 4.2 Agla chapter document hai

:::steps
title: Agla chapter document hai
subtitle: Jaise Amazon aur Agla chapter document hai
nodes: Menu | Embed | Ref
captions: one read | inside | city
pill: ok | focus
step: 1. Menu | Menu ek document ke andar items rakhega. | focus: 0
step: 2. Embed | Embed chhote array ke liye hai. | focus: 1
step: 3. Ref | Ref shared city ke liye hai. | focus: 2
:::

Is chapter ne chaar naam diye aur do chhote prints. Koi port, koi password, koi cluster nahi. Agla chapter Mongo jaisa document dikhayega: collection, ek restaurant, embedded menu. Woh bhi concept-model hoga. Server start nahi hoga. Aap embed aur reference ka farq dekhenge. Yahan sirf itna hai ki document poora tukda hai. Andar kya rakhna hai, agla faisla hai.

Yaad rakho: flexible schema validation khatam nahi karti. Key-value andar ki query nahi karti. Column sparse ho sakta hai aur join kamzor. Graph rishte chalata hai, sum nahi. In char lines ko ratta mat maro. Ek menu, ek session, ek city column, ek ordered edge. Char examples, char shapes. Company ka private store count yahan nahi hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A document is one record with its own fields, like a menu. | Document ek record hai apne fields ke saath, jaise menu.
line: Key-value answers one key. It does not search inside the value. | Key-value ek key ka jawab hai. Woh value ke andar search nahi karta.
line: A column store can skip empty columns. Joins are the weak part. | Column store khali columns chhod sakta hai. Join kamzor hissa hai.
line: A graph walks edges. Asha ordered thali is one edge. | Graph edges chalata hai. Asha ne thali order ki, yeh ek edge hai.
line: I match the shape to the question, not the product to a resume. | Main shape ko sawal se milata hoon, product ko resume se nahi.
line: Flexible does not mean I skip the price check. | Flexible ka matlab yeh nahi ki main price check chhod doon.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Document.** Document store mein collection kai documents ki list hoti hai. Har document apne fields khud rakhta hai. Ek menu mein spice ho sakta hai, doosre mein nahi. Table ki tarah har row ko wahi columns bharne ki zarurat nahi. Isi ko flexible schema kehte hain. Fayda yeh hai ki naya field purani rows ko migrate kiye bina aa sakta hai. Nuksan yeh hai ki aap assume nahi kar sakte ki price har document mein hai. Code ko missing field sambhalna padta hai. SQL ki NOT NULL yahan automatic nahi hai.
- **2. Key-value aur column.** Key-value store sawal ek hai: is chabi ki value kya hai? Session, cache, aur cart id yahan fit hote hain. Aap price ki range nahi maang sakte, kyunki value andar band hai. Agar aap andar ka field query karna chahte ho, yeh shape galat hai. Document ya table lo. Key ko aisa banao ki woh poora sawal ho, jaise session:s1. Value chhoti rakho. Badi value har get par copy hoti hai. Print key-value session:s1 -> user42 yahi idea hai.
- **3. Graph.** Graph store nodes aur edges rakhta hai. Edge ka direction hota hai: Asha se thali ki taraf, ordered naam se. Doosri edge Kabir se idli. Lookup Asha se chalte hue thali milti hai. Yeh tab sahi hai jab sawal rishte ka ho: is insaan ne kya khaya, is item ko kin logon ne khaya, do logon ke beech kitni door ka raasta hai. Table mein yeh kai joins hain. Graph mein yeh walk hai. Print do edges aur ek lookup dikhata hai. Koi graph server nahi hai. Arrays hain.
- **4. Galat shape.** Agar aap session store se poochho ki price 100 se 200 kaun si hai, aap har value padoge. Woh key-value ka kaam nahi. Document ya SQL filter ka kaam hai. Ulta, agar aap SQL se har request par session dhoondo, woh chalega, par key-value us ek sawal ko chhota rakhta hai. Shape ko sawal se match karo. Product ko resume se match mat karo. Yeh line interview mein strong hai kyunki aap mana karte ho.

## Practice Questions

1. Chaar NoSQL shapes ke ek ek sawal kya hain?

:::answer
**Jawab:** Document poora record. Key ek chabi. Column ek hissa. Graph ek rista.

1. Menu document hai.
2. Session key-value hai.
3. Asha ordered thali ek edge hai.

**Edges:** Range price key-value par seedha nahi hai.
:::

2. Flexible schema ka matlab kya hai?

:::answer
**Jawab:** Har document ke fields same honi zaroori nahi. Validation application mein rehti hai.

1. Ek menu mein spice ho, doosre mein nahi.
2. Price missing ho sakti hai.
3. String aur number mix sum todte hain.

**Edges:** Schema-less ka matlab rules khatam nahi.
:::

3. Graph kab overkill hai?

:::answer
**Jawab:** Jab sawal ek id se ek document ho. Ek hop foreign key se chal jaata hai.

1. Do ya teen hop par graph socho.
2. Sum of prices graph ka bura sawal hai.
3. Arrow dikhna graph ka proof nahi.

**Edges:** Lookup Asha se thali ek chhota walk hai.
:::

4. Column store sparse kyun kehlata hai?

:::answer
**Jawab:** Khali columns store nahi karni padti. Sirf likhi hui city ya name rakhi jaati hai.

1. Ek column bina poori wide row ke padha ja sakta hai.
2. Join kamzor hota hai.
3. Yeh document nahi, jo poora tukda laata hai.

**Edges:** Time series yahan baith sakta hai. Chhota menu nahi.
:::

5. Doosri key kab chahiye key-value mein?

:::answer
**Jawab:** Jab ulti lookup ho, user se session. Value se key seedha nahi milti.

1. session:s1 user42 hai.
2. user42:sessions doosri key hai.
3. Dono ko update karna padta hai.

**Edges:** Ek sawal sasta hota hai, doosra mehnga.
:::

6. Program server kyun nahi hai?

:::answer
**Jawab:** Koi port nahi khulta. Java arrays shape dikhate hain. Comment concept-model hai.

1. Mongo ya Neo4j yahan nahi chalte.
2. Print chaar lines ya do edges hai.
3. Product ka naam shape ke baad bolo.

**Edges:** Cluster count invent mat karo.
:::

## Assignment

Ek chhota concept-model likho jo chaar lines print kare: ek document menu, ek key session, ek column city, aur ek edge ordered. Phir ek method likho jo Asha se item dhoondhe aur thali print kare. Koi socket mat kholo. Comment mein likho kaun sa sawal key-value par galat hai, jaise price ki range. Flexible field ke liye missing price ko zero mat maan lena chup chap, ek line missing price print karo.

## Q&A

:::qa
NoSQL ka matlab SQL khatam ho gaya?
---
Nahi. Matlab yeh hai ki har sawal table join nahi maangta. Session ek key se aata hai. Menu ek document se. Rista graph se. Balance abhi bhi table mein surakshit rehta hai.

Galat shape sawal ko mehnga kar deti hai. Range query key-value par saari values padhti hai. Shared balance document par baar baar update hota hai. Shape sawal se choose karo.
:::

:::qa
Document aur key-value mein farq kya hai?
---
Document ke andar fields hain jinhe aap filter kar sakte ho, jaise price. Key-value ki value band hoti hai. Aap key dete ho, value milti hai, andar ka field query nahi hota.

Session key-value hai. Menu document hai. Dono ko ek shape mein thoonspna ya to query mehngi karega ya update mehnga. Ek sawal, ek shape.
:::

:::qa
Column store ko table kyun nahi keh dete?
---
Table poori row ek saath sochti hai aur joins strong hote hain. Column store ek column alag se padh sakta hai aur khali columns chhod sakta hai. Wide events yahan baithte hain.

Join kamzor hai. Agar aapka mukhya sawal kai tables jodna hai, pehle se SQL socho. Print sirf ek chhoti row hai, engine nahi.
:::

:::qa
Graph kab lena chahiye?
---
Jab aap do ya teen rishte chal kar jawab chahte ho, jaise doston ke orders. Ek hop foreign key se ho jaata hai. Sirf ek menu id se graph bekaar hai.

Sum of prices graph ka accha sawal nahi. Woh table ya document par rakho. Arrow dikhna kaafi nahi. UML arrow bhi arrow tha.
:::

:::qa
Flexible schema se validation kyun nahi hat-ti?
---
Database har document par price number hai yeh promise nahi karti. Application ko check likhna padta hai. Warna ek price string hogi aur doosri number, sum tootega.

Missing field ko chup chap zero mat banao jab tak rule yeh na ho. Missing alag hai, zero alag hai. Interview mein yeh farq bolo.
:::

:::qa
Ye programs asli database kyun nahi hain?
---
Koi server, port, ya cluster nahi hai. Java arrays shape print karte hain. Comment concept-model hai taaki page jhoot na bole ki Mongo chala.

Asli product ka naam shape ke baad aata hai. Pehle sawal: poora record, ek key, ek column, ya rista. Phir naam. Company ka store count yahan nahi hai.
:::

