---
title: "Filter aur projection"
slug: mongodb-queries
section: nosql-kafka
description: "Asha ke orders chuno, sum 250 nikalo, aur document se sirf name aur price rakho. Server nahi chal raha."
tags: [mongodb, filter, projection, query]
---

## Introduction

Query ke do hisse hain. Filter batata hai kaun se documents aayenge. Projection batati hai unme se kaun se fields aayenge. Is chapter mein teen orders hain: o1 Asha 180, o2 Kabir 40, o3 Asha 70. Filter user Asha par chalta hai. Match do hain, sum 250. Projection ek alag example mein chef aur spice hata kar sirf name aur price chhodti hai. Swiggy ka order store yeh nahi hai. Loop concept-model hai. Mongo server nahi chal raha.

Filter galat ho to aap Kabir ka 40 bhi jod loge aur sum 290 ho jaayega. Projection galat ho to aap chef ka naam client tak bhej doge, jo screen ko chahiye hi nahi. Dono bugs alag hain. Pehla data galat hai. Doosra data extra hai. Interview mein inhe ek shabd query mat bana dena. Do naam rakho. Index ka zikr yahan sirf itna hai ki bina index ke filter har document padhta hai. Hum index file nahi bana rahe.

## 1. Filter

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Filter
subtitle: Jaise Swiggy sirf Asha ki rows rakh kar dikhaye
nodes: All | Match | Skip
captions: three | Asha | Kabir
pill: ok | focus
step: 1. All | All teen orders hain. | focus: 0
step: 2. Match | Match Asha ki o1 aur o3 hain. | focus: 1
step: 3. Skip | Skip Kabir ki o2 hai. | focus: 2
:::

### 1.1 Kaun si row

:::steps
title: Kaun si row
subtitle: Jaise Swiggy aur Kaun si row
nodes: All | Match | Skip
captions: three | Asha | Kabir
pill: ok | focus
step: 1. All | All teen orders hain. | focus: 0
step: 2. Match | Match Asha ki o1 aur o3 hain. | focus: 1
step: 3. Skip | Skip Kabir ki o2 hai. | focus: 2
:::

Filter ek condition hai jo har document par lagti hai. Yahan condition user equals Asha hai. o1 pass, o2 fail, o3 pass. Fail wali row sum mein nahi jaati. Yeh SQL ke WHERE jaisa hai, table ke bina. Print match o1 amount=180 aur match o3 amount=70 isi condition ka natija hai. Kabir ki line print nahi hoti. Agar aap condition bhool jao, teenon ka sum 290 hai, jo galat sawal ka jawab hai. Sahi sawal Asha ka total hai.

Condition ko string compare par rakho jab tak type same ho. Asha aur asha alag ho sakte hain agar case alag ho. Is data mein spelling same hai. Interview mein bolo: equality tabhi sach hai jab type aur case match karein. Number 180 string 180 nahi hai. Hamare amounts strings hain file mein aur parse int se number bante hain. Woh jaan bujh kar hai taaki aap dekh sako ki document se aaya hua text number nahi hota jab tak aap use na badlo.

### 1.2 Count aur sum

:::steps
title: Count aur sum
subtitle: Jaise Swiggy aur Count aur sum
nodes: Count | Sum | Check
captions: 2 | 250 | both
pill: ok | focus
step: 1. Count | Count match hui rows 2 hai. | focus: 0
step: 2. Sum | Sum 180 plus 70 hai, 250. | focus: 1
step: 3. Check | Check dono ek saath dekho, sirf sum nahi. | focus: 2
:::

FindOrderDemo aakhri line count=2 sum=250 print karta hai. Count yeh pakadta hai ki do orders the, ek nahi. Sum yeh pakadta hai ki amounts sahi jude. Sirf sum 250 ho aur count 1 ho to shayad ek order 250 ka aa gaya, jo data nahi hai. Sirf count 2 ho aur sum 0 ho to amounts parse nahi hue. Dono asserts rakho. Yeh test ka shape hai. Aggregation ka naam yahin se aata hai: kai documents se ek number. Mongo mein yeh aggregate pipeline hoti. Yahan loop hai.

Group by user bhi isi loop ka agla kadam hai. Abhi hum ek user fix karke chale. Agar saare users ka sum chahiye, map mein user se total jodo. Kabir 40, Asha 250. Woh alag print hoga. Is program mein nahi hai. Bolo ki filter pehle ek group choos sakta hai, phir sum. Dono ko ek saath likhna padhta hai jab report ho. Screen ek user ki hai to filter kaafi hai. Report sab users ki hai to group chahiye.

Asha ki do rows ka count 2 hai aur sum 250. Kabir ki row sum mein nahi jaati.

```java FindOrderDemo.java run
public class FindOrderDemo {
    public static void main(String[] args) {
        // concept-model: filter orders in memory the way a document query filters.
        String[][] rows = {{"o1", "Asha", "180"}, {"o2", "Kabir", "40"}, {"o3", "Asha", "70"}};
        int sum = 0;
        int count = 0;
        for (String[] row : rows) {
            if ("Asha".equals(row[1])) {
                System.out.println("match " + row[0] + " amount=" + row[2]);
                sum += Integer.parseInt(row[2]);
                count += 1;
            }
        }
        System.out.println("count=" + count + " sum=" + sum);
    }
}
```

**Expected output**

```output
match o1 amount=180
match o3 amount=70
count=2 sum=250
```

## 2. Projection

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Projection
subtitle: Jaise Swiggy chef aur spice hata kar dikhaye
nodes: Full | Keep | Drop
captions: four | two | hidden
pill: ok | focus
step: 1. Full | Full document mein name, price, chef, aur spice hain. | focus: 0
step: 2. Keep | Keep sirf name aur price rakhta hai. | focus: 1
step: 3. Drop | Drop chef aur spice client tak nahi jaate. | focus: 2
:::

### 2.1 Kaun se fields

:::steps
title: Kaun se fields
subtitle: Jaise Swiggy aur Kaun se fields
nodes: Full | Keep | Drop
captions: four | two | hidden
pill: ok | focus
step: 1. Full | Full document mein name, price, chef, aur spice hain. | focus: 0
step: 2. Keep | Keep sirf name aur price rakhta hai. | focus: 1
step: 3. Drop | Drop chef aur spice client tak nahi jaate. | focus: 2
:::

Projection field list hai jo response mein rahegi. Full line name=idli price=40 chef=hidden spice=mild hai. Project line name=idli price=40 hai. Chef isliye hidden shabd hai kyunki hum use secret nahi bata rahe, sirf yeh ki client ko nahi chahiye. Spice mild screen par nahi hai. Bhejoge to extra bytes aur extra jaankari. Kabhi chef ka naam private hota hai. Projection use rok sakti hai. Yeh security ka poora tarika nahi, kyunki koi aur query chef maang sakti hai. Phir bhi default response chhota rakho.

Projection filter nahi hai. Woh rows nahi hataati. Woh columns hatati hai. Agar aap sirf name chahte ho aur price bhi chahiye total ke liye, price mat hatao. Galat projection sum ko tod deti hai kyunki amount gayab hai. Is example mein sum nahi hai, sirf do fields. Filter wale program mein projection nahi hai, saari fields sum ke liye hain. Dono programs jaan bujh kar alag hain. Ek sawal ek file.

Full line mein chef aur spice hain. Project line mein sirf name aur price rehte hain.

```java ProjectFieldsDemo.java run
public class ProjectFieldsDemo {
    public static void main(String[] args) {
        // concept-model: projection keeps name and price and drops the rest.
        System.out.println("full name=idli price=40 chef=hidden spice=mild");
        System.out.println("project name=idli price=40");
    }
}
```

**Expected output**

```output
full name=idli price=40 chef=hidden spice=mild
project name=idli price=40
```

### 2.2 Client ko kam bhejo

:::steps
title: Client ko kam bhejo
subtitle: Jaise Swiggy aur Client ko kam bhejo
nodes: Screen | Wire | Ask
captions: name price | small | need
pill: ok | focus
step: 1. Screen | Screen ko name aur price chahiye. | focus: 0
step: 2. Wire | Wire par wahi do fields jaayein. | focus: 1
step: 3. Ask | Ask extra field tab lo jab koi screen use dikhaye. | focus: 2
:::

Bade document ka projection isliye hai kyunki embed poora menu uthati hai. Aap dosa ka naam aur price chahte ho, chef nahi. Projection uthi hui cheez ko kaatati hai, disk se kam padhti hai yeh har engine par sach nahi. Kuch engines phir bhi poora document padhte hain aur baad mein fields hataate hain. Cost alag ho sakti hai. Interview mein mat kehna ki projection hamesha disk kam padhti hai. Kehna: response chhota hota hai. Disk wala hissa engine par depend karta hai.

Include aur exclude do styles hain. Include: sirf name aur price. Exclude: sab bhejo par chef hatao. Include safer hai jab document mein naye fields aate rahen. Naya secret field exclude list mein nahi hoga aur leak ho jaayega. Isliye default include rakho, jo chahiye wahi likho. Hamara print include hai. Exclude ka code nahi hai. Naam bolo taaki aap style choose kar sako.

## 3. Index ka zikr

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Index ka zikr
subtitle: Jaise Swiggy har document padhne ki cost bol kar dikhaye
nodes: Scan | Match | Grow
captions: all rows | Asha | slow later
pill: ok | focus
step: 1. Scan | Scan teen rows par chhota hai. | focus: 0
step: 2. Match | Match condition har row dekhti hai. | focus: 1
step: 3. Grow | Grow hazaar rows par yahi scan bhaari ho jaati hai. | focus: 2
:::

### 3.1 Bina index

:::steps
title: Bina index
subtitle: Jaise Swiggy aur Bina index
nodes: Scan | Match | Grow
captions: all rows | Asha | slow later
pill: ok | focus
step: 1. Scan | Scan teen rows par chhota hai. | focus: 0
step: 2. Match | Match condition har row dekhti hai. | focus: 1
step: 3. Grow | Grow hazaar rows par yahi scan bhaari ho jaati hai. | focus: 2
:::

Hamara loop teen documents padhta hai. Yeh theek hai. Wahi loop das lakh documents par har query mein das lakh padhega. Index ek alag structure hai jo user Asha se seedha o1 aur o3 tak pahunchata hai, baaki rows chhode bina. Hum index nahi bana rahe, kyunki server nahi hai aur teen rows par fayda dikhega nahi. Interview mein yeh farq bolo: correctness filter se aati hai, speed index se aa sakti hai. Index galat filter ko sahi nahi banata. Woh sirf tez karta hai.

Galat field par index bekaar hai. Agar aap name par index banao aur query user par ho, scan phir bhi poori hai. Index us field par hona chahiye jo filter use kare. Projection index ko replace nahi karti. Woh alag sawal hai. Teen shabd alag rakho: filter, projection, index. Ek slide par teeno ko query mat likho. Asha ka sum filter hai. Chef hatana projection hai. User se seedha pahunchna index hai.

### 3.2 Sort aur limit

:::steps
title: Sort aur limit
subtitle: Jaise Swiggy aur Sort aur limit
nodes: Sort | Limit | After
captions: amount | top | filter
pill: ok | focus
step: 1. Sort | Sort amount ke hisaab se order karta hai. | focus: 0
step: 2. Limit | Limit sirf pehli kai rows rakhta hai. | focus: 1
step: 3. After | After ka matlab hai pehle filter, phir sort. | focus: 2
:::

Is program mein sort nahi hai. Idea yeh hai. Asha ki rows 180 aur 70 hain. Sort descending 180 pehle dikhayega. Limit 1 sirf 180 rakhega. Limit filter se pehle lagaoge to Kabir ki row aa sakti hai, jo sawal nahi tha. Order: filter, phir sort, phir limit. SQL bhi yahi sochta hai, chahe likhne ka order alag dikhe. Mongo pipeline mein order wahi hai jo aap likhte ho. Galat order galat top hai. Numbers chhote hain, galti badi hai.

Skip aur limit paging ke liye hain. Page 2 ke liye skip 2 limit 2, agar page size 2 ho. Badi skip mehngi hoti hai kyunki engine phir bhi chhode hue documents ginta hai. Is chapter mein paging nahi hai. Naam itna hai ki aap filter ke baad socho. Pehle sahi rows, phir unka page. Page pehle aur filter baad mein ulta hai.

## 4. Loop hi query hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Loop hi query hai
subtitle: Jaise Swiggy server ke bina filter chala kar dikhaye
nodes: Data | Loop | Out
captions: three rows | if | 250
pill: ok | focus
step: 1. Data | Data teen string arrays hain. | focus: 0
step: 2. Loop | Loop if se Asha chunta hai. | focus: 1
step: 3. Out | Out count aur sum hai. | focus: 2
:::

### 4.1 Concept model phir se

:::steps
title: Concept model phir se
subtitle: Jaise Swiggy aur Concept model phir se
nodes: Data | Loop | Out
captions: three rows | if | 250
pill: ok | focus
step: 1. Data | Data teen string arrays hain. | focus: 0
step: 2. Loop | Loop if se Asha chunta hai. | focus: 1
step: 3. Out | Out count aur sum hai. | focus: 2
:::

FindOrderDemo Mongo driver nahi hai. Arrays hain. Comment concept-model hai. Aap condition aur jodna seekh rahe ho. Jab aap asli shell chalaoge, find ka filter wahi condition hogi aur project wahi field list. Syntax badlega, sawal nahi. Syntax ratne se pehle sawal bolo: kaun si rows, kaun se fields, kaun sa number. Phir syntax. Ulta order mein aap query likh doge jo compile ho aur Kabir ko jod le.

Injection jaisa bug tab aata hai jab aap user ki string ko query mein jod do bina alag kiye. Asha theek hai. Agar user aisa text bheje jo condition tod de, filter galat ho jaati hai. Is loop mein woh text sirf equals se compare hota hai, joda nahi jaata. Yeh safe chhota model hai. Asli driver mein bhi filter ko object rakho, string join mat karo. Itna bolna kaafi hai. Poora injection chapter nahi.

### 4.2 Agla Redis hai

:::steps
title: Agla Redis hai
subtitle: Jaise Swiggy aur Agla Redis hai
nodes: Done | Next | Keep
captions: 250 | types | two words
pill: ok | focus
step: 1. Done | Done Asha ka sum 250 hai aur idli ki projection name price hai. | focus: 0
step: 2. Next | Next Redis ke types hain. | focus: 1
step: 3. Keep | Keep filter aur projection alag shabd. | focus: 2
:::

Query chapter ka hisaab: teen orders, Asha ki do, sum 250, Kabir bahar. Projection idli se chef aur spice hatati hai. Index speed hai, correctness nahi. Sort filter ke baad. Yeh Mongo server nahi tha. Agla chapter Redis hai: string, list, hash, set, sorted set. Woh bhi concept-model hoga. Key-value wahan detail mein aayega. Yahan document ka filter tha.

Interview mein ek chhota table bolo. Filter rows. Projection fields. Index speed. Phir number 250 likho aur poochho count kya hona chahiye. Agar woh 1 bole to data dobara dikhao. Do asserts ki aadat yahin se aati hai. Swiggy jaisa system aise orders chhun sakta hai. Hum unki query copy nahi kar rahe.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A filter chooses rows. Asha's two orders sum to 250. | Filter rows choosta hai. Asha ke do orders ka sum 250 hai.
line: A projection chooses fields. The chef does not go to the client. | Projection fields choosti hai. Chef client tak nahi jaata.
line: An index makes a filter fast. It does not make a wrong filter right. | Index filter ko tez karta hai. Galat filter ko sahi nahi banata.
line: I filter first, then I sort, then I limit. | Pehle filter, phir sort, phir limit.
line: I assert both the count and the sum. | Main count aur sum dono assert karta hoon.
line: This loop is a concept model. It is not a Mongo server. | Yeh loop concept-model hai. Yeh Mongo server nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Filter.** Filter ek condition hai jo har document par lagti hai. Yahan condition user equals Asha hai. o1 pass, o2 fail, o3 pass. Fail wali row sum mein nahi jaati. Yeh SQL ke WHERE jaisa hai, table ke bina. Print match o1 amount=180 aur match o3 amount=70 isi condition ka natija hai. Kabir ki line print nahi hoti. Agar aap condition bhool jao, teenon ka sum 290 hai, jo galat sawal ka jawab hai. Sahi sawal Asha ka total hai.
- **2. Projection.** Projection field list hai jo response mein rahegi. Full line name=idli price=40 chef=hidden spice=mild hai. Project line name=idli price=40 hai. Chef isliye hidden shabd hai kyunki hum use secret nahi bata rahe, sirf yeh ki client ko nahi chahiye. Spice mild screen par nahi hai. Bhejoge to extra bytes aur extra jaankari. Kabhi chef ka naam private hota hai. Projection use rok sakti hai. Yeh security ka poora tarika nahi, kyunki koi aur query chef maang sakti hai. Phir bhi default response chhota rakho.
- **3. Index ka zikr.** Hamara loop teen documents padhta hai. Yeh theek hai. Wahi loop das lakh documents par har query mein das lakh padhega. Index ek alag structure hai jo user Asha se seedha o1 aur o3 tak pahunchata hai, baaki rows chhode bina. Hum index nahi bana rahe, kyunki server nahi hai aur teen rows par fayda dikhega nahi. Interview mein yeh farq bolo: correctness filter se aati hai, speed index se aa sakti hai. Index galat filter ko sahi nahi banata. Woh sirf tez karta hai.
- **4. Loop hi query hai.** FindOrderDemo Mongo driver nahi hai. Arrays hain. Comment concept-model hai. Aap condition aur jodna seekh rahe ho. Jab aap asli shell chalaoge, find ka filter wahi condition hogi aur project wahi field list. Syntax badlega, sawal nahi. Syntax ratne se pehle sawal bolo: kaun si rows, kaun se fields, kaun sa number. Phir syntax. Ulta order mein aap query likh doge jo compile ho aur Kabir ko jod le.

## Practice Questions

1. Asha ke orders ka count aur sum kya hai?

:::answer
**Jawab:** Count 2 aur sum 250. Kabir ka 40 bahar hai.

1. o1 180 aur o3 70 match hain.
2. o2 skip hota hai.
3. 180 plus 70 = 250.

**Edges:** Bina filter ke sum 290 hai, galat sawal.
:::

2. Projection is idli document par kya chhodti hai?

:::answer
**Jawab:** name aur price. chef aur spice hat jaate hain.

1. Full line mein chaar fields hain.
2. Project line mein do hain.
3. Yeh rows nahi hataati.

**Edges:** Include style safer hai jab naye fields aate hon.
:::

3. Index filter ko sahi kaise nahi banata?

:::answer
**Jawab:** Index tez karta hai. Galat condition phir bhi galat rows laati hai, jaldi.

1. User par index tab kaam aata hai jab filter user par ho.
2. Name par index user query ko nahi bachata.
3. Teen rows par hum index nahi bana rahe.

**Edges:** Correctness filter se aati hai.
:::

4. Sort aur limit ka order kya hai?

:::answer
**Jawab:** Pehle filter, phir sort, phir limit. Limit pehle Kabir ko la sakti hai.

1. 180 descending mein 70 se pehle hai.
2. Limit 1 sirf top rakhti hai.
3. Pipeline mein likha hua order hi chalta hai.

**Edges:** Paging skip badi hone par mehngi hai.
:::

5. Count aur sum dono kyun assert karte hain?

:::answer
**Jawab:** Sirf sum 250 ek galat order se bhi aa sakta hai. Count 2 do rows pakadta hai.

1. Count 1 aur sum 250 data nahi hai.
2. Count 2 aur sum 0 parse fail hai.
3. Dono milkar aggregation ka test hain.

**Edges:** Text ko int mein badlo, string jod mat karo.
:::

6. User string ko query mein join kyun nahi karte?

:::answer
**Jawab:** Equals se compare karo. String join condition tod sakti hai.

1. Asha is loop mein safe hai.
2. Asli driver mein filter object rakho.
3. Yeh poora injection chapter nahi hai.

**Edges:** Concept-model server nahi hai.
:::

## Assignment

Teen orders likho: o1 Asha 180, o2 Kabir 40, o3 Asha 70. Filter Asha par count aur sum print karo, 2 aur 250. Phir ek document idli ka full line aur project line print karo, chef aur spice bina. Comment mein likho ki limit filter se pehle kyun galat hai. Koi socket mat kholo. Amount ko string jodna mat, int banao.

## Q&A

:::qa
Filter aur projection alag kaise hain?
---
Filter rows choosta hai. Asha ki do rows aati hain, Kabir ki nahi. Projection fields choosti hai. Idli se name aur price rehte hain, chef aur spice nahi.

Galat filter sum 290 bana deta hai. Galat projection extra naam bhej deti hai ya amount hata kar sum tod deti hai. Dono bugs alag hain. Ek shabd query mein mat gholo.
:::

:::qa
250 ke saath count kyun chahiye?
---
Sirf 250 ek order se bhi aa sakta hai. Count 2 batata hai ki o1 aur o3 dono jude. Count 2 aur sum 0 ka matlab amounts number nahi bane.

Test mein dono assert karo. Aggregation kai documents se ek number hai. Yahan woh loop hai, Mongo pipeline nahi. Sawal same hai.
:::

:::qa
Index kya karta hai aur kya nahi?
---
Index user Asha se seedha uski rows tak jaa sakta hai, baaki scan chhode bina. Woh galat condition ko sahi nahi banata. Galat rows tez aa jaati hain.

Index usi field par hona chahiye jis par filter hai. Name ka index user ki query nahi bachata. Teen rows par hum index nahi bana rahe kyunki fayda dikhega nahi.
:::

:::qa
Limit ko filter se pehle kyun nahi lagate?
---
Limit pehli kai rows rakh leti hai, jo Kabir ki ho sakti hain. Pehle Asha ki rows chuno, phir sort karo, phir top rakho. 180 phir 70 descending hai.

Mongo pipeline mein jo order aap likhte ho wahi chalta hai. SQL andar se reorder kar sakti hai, soch phir bhi filter pehle hai. Galat order galat top hai.
:::

:::qa
Include projection exclude se safer kyun hai?
---
Include sirf likhe hue fields bhejta hai. Naya secret field apne aap nahi jaata. Exclude list purani hai to naya field leak ho sakta hai.

Projection security ka poora tarika nahi, kyunki doosri query chef maang sakti hai. Phir bhi default response chhota rakho. Hamara print include hai.
:::

:::qa
Yeh find asli Mongo query kyun nahi hai?
---
Arrays aur if hain. Port nahi khula. Comment concept-model hai. Syntax baad mein aayega. Pehle rows, fields, aur number 250.

Jab shell chalao, filter wahi condition hogi. String join mat karna user text ke saath. Equals ya filter object rakho. Company ki query copy nahi hai.
:::

