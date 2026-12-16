---
title: "Filter aur projection"
slug: mongodb-queries
section: nosql-kafka
description: "Filter Asha ki rows choosta hai aur sum 250 banata hai. Projection sirf name aur price rakhti hai. Koi Mongo process nahi chal raha."
tags: ["mongodb", "filter", "projection", "query"]
code: java
template: concept
---

## Why it matters

Teen orders mein Kabir ka 40 bhi jud jaaye to sum 290 ban jaata hai, aur woh Asha ka total nahi hai. Chef ka naam client tak chala jaaye to screen ko extra data milta hai. Dono bugs alag hain. Pehla galat rows hai. Doosra extra fields hai. Interviewer filter, projection, aur index ko alag naam se maangta hai. Asli job mein order screen pehle yeh poochti hai kaun si rows aayengi, phir yeh kaun se fields response mein rahenge.

## Definition

Query ke do hisse hain. Filter batata hai kaun se documents aayenge. Projection batati hai un documents mein se kaun se fields aayenge. English mein inhe filter aur projection kehte hain. Filter SQL ke `WHERE` jaisa hai, table ke bina. Projection column list jaisi hai.

Chhota example: `o1` Asha 180 aur `o3` Asha 70 match hain. `o2` Kabir 40 bahar hai. Count 2 hai aur sum 250 hai. Idli ki project line sirf `name` aur `price` rakhti hai.

## How it works

### Filter rows choosta hai

Filter ek condition hai jo har document par lagti hai. Yahan condition user equals Asha hai. `o1` pass hota hai, `o2` fail hota hai, `o3` pass hota hai. Fail wali row sum mein nahi jaati. Match lines `o1` amount 180 aur `o3` amount 70 hain. Kabir ki line print nahi hoti. Condition bhool jao to teenon ka sum 290 hai. Woh galat sawal ka jawab hai. Sahi sawal Asha ka total hai.

Equality tabhi sach hai jab type aur case match karein. `Asha` aur `asha` alag ho sakte hain. Is data mein spelling same hai. Number 180 string `"180"` nahi hai. Hamare amounts file mein strings hain aur `parseInt` se number bante hain. Yeh jaan bujh kar hai. Document se aaya hua text number nahi hota jab tak aap use badlo nahi.

Count aur sum dono chahiye. Sirf sum 250 aur count 1 ho to shayad ek order 250 ka aa gaya, jo is data mein nahi hai. Count 2 aur sum 0 ho to amounts number nahi bane. Dono checks rakho. Kai documents se ek number ko aggregation kehte hain. Mongo mein yeh aggregate pipeline hoti. Yahan loop hai. Group by user isi loop ka agla kadam hai, aur is program mein nahi hai. Ek user ki screen ko filter kaafi hai. Sab users ki report ko group chahiye. Asha 250 hogi aur Kabir 40.

### Projection fields kaat-ti hai

Projection woh field list hai jo response mein rehti hai. Full line `name=idli price=40 chef=hidden spice=mild` hai. Project line `name=idli price=40` hai. `hidden` isliye hai kyunki client ko chef nahi chahiye. Yeh koi secret password nahi hai. Spice screen par nahi hai. Bhejoge to extra bytes jaayenge. Kabhi chef ka naam private hota hai. Projection use response se hata sakti hai. Yeh security ka poora tarika nahi, kyunki koi aur query chef maang sakti hai. Phir bhi default response chhota rakho.

Projection filter nahi hai. Woh rows nahi hataati. Woh fields hatati hai. Agar total ke liye price chahiye aur aap price hata do, sum toot jaata hai. Is example mein sum nahi hai. Filter wale program mein projection nahi hai, kyunki amount sum ke liye chahiye. Dono programs jaan bujh kar alag hain.

Bade document par projection isliye hai kyunki embed poora menu uthati hai. Aap dosa ka naam aur price chahte ho, chef nahi. Projection uthi hui cheez ko response se kaatati hai. Har engine par yeh sach nahi ki disk se kam padha jaata hai. Kuch engines poora document padhte hain aur baad mein fields hataate hain. Interview mein mat kehna ki projection hamesha disk kam padhti hai. Kehna: response chhota hota hai. Disk wala hissa engine par depend karta hai.

Include aur exclude do styles hain. Include sirf name aur price bhejta hai. Exclude sab bhejta hai par chef hataata hai. Include safer hai jab document mein naye fields aate rahen. Naya secret field exclude list mein nahi hoga aur leak ho jaayega. Default include rakho. Hamara print include hai. Exclude ka code nahi hai.

### Index speed hai, correctness nahi

Hamara loop teen documents padhta hai. Yeh theek hai. Wahi loop das lakh documents par har query mein das lakh padhega. Index ek alag structure hai jo user Asha se seedha `o1` aur `o3` tak pahunchata hai. Hum index nahi bana rahe, kyunki teen rows par fayda dikhega nahi aur koi server nahi hai. Correctness filter se aati hai. Speed index se aa sakti hai. Index galat filter ko sahi nahi banata. Woh galat rows tez laata hai. Index usi field par hona chahiye jis par filter hai. Name par index user ki query ko nahi bachata. Projection index ko replace nahi karti. Teen shabd alag rakho: filter rows hai, projection fields hai, index speed hai.

Sort is program mein nahi hai. Idea yeh hai. Asha ki rows 180 aur 70 hain. Descending sort 180 pehle dikhata hai. Limit 1 sirf 180 rakhti hai. Limit filter se pehle lagaoge to Kabir ki row aa sakti hai. Order yeh hai: filter, phir sort, phir limit. SQL bhi yahi sochti hai, chahe likhne ka order alag dikhe. Mongo pipeline mein jo order aap likhte ho wahi chalta hai. Galat order galat top hai.

Skip aur limit paging ke liye hain. Page size 2 ho to page 2 ke liye skip 2 aur limit 2. Badi skip mehngi hoti hai kyunki engine chhode hue documents ginta hai. Is chapter mein paging ka code nahi hai. Pehle sahi rows, phir unka page.

| | Filter | Projection | Index |
| --- | --- | --- | --- |
| Kya hai | Kaun si rows aayengi | Kaun se fields rahenge | Kis field se seedha pahunch |
| Syntax | user equals Asha | include name aur price | user field par index |
| Kab use karo | Asha ka sum 250 | Chef client tak na jaaye | Bahut rows, sahi field |
| Speed ya memory | Bina index har document | Response chhota, disk engine par | Galat field par scan poori rehti hai |
| Common pitfall | Bhoolne par sum 290 | Price hataoge to sum tootega | Galat rows tez aa jaati hain |

Kaun sa chunoon? Rows ka sawal filter hai. Fields ka sawal projection hai, include style se. Speed ka sawal index hai, usi field par jo filter use kare.

User ki string ko query mein join mat karo. Is loop mein text sirf `equals` se compare hota hai. Asli driver mein filter ko object rakho. Yeh poora injection chapter nahi hai. Find wala program Mongo driver nahi hai. Arrays hain. Comment `concept-model` hai. Koi port nahi khula.

## Example

Teen orders mein Asha ki do rows hain. Sum 250 hai ya 290, guess karo.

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

Count 2 hoga ya 3, aur sum 250 hoga ya 290? Guess karo.
**Expected output**

```output
match o1 amount=180
match o3 amount=70
count=2 sum=250
```

`o1` pass hota hai, 180 judta hai. `o2` fail hota hai, 40 bahar rehta hai. `o3` pass hota hai, 70 judta hai. 180 plus 70 = 250 hai. Count 2 isliye hai ki do rows judin. Text `parseInt` se number bana. String jodne par `"180" + "70"` galat hota.

Full line mein chef hai. Project line use rakhegi ya hata degi, guess karo.

```java ProjectFieldsDemo.java run
public class ProjectFieldsDemo {
    public static void main(String[] args) {
        // concept-model: projection keeps name and price and drops the rest.
        System.out.println("full name=idli price=40 chef=hidden spice=mild");
        System.out.println("project name=idli price=40");
    }
}
```

Doosri line mein chef bachega ya nahi? Guess karo.
**Expected output**

```output
full name=idli price=40 chef=hidden spice=mild
project name=idli price=40
```

Full line chaar fields hai. Project line do fields hai. Chef aur spice response se gaye. Rows nahi hati. Yeh include hai. Naya field apne aap nahi jaayega jab tak aap use list mein na likho.

Khud try karo. Limit 1 filter se pehle lagao, aur pehli row Kabir ki ho. Top par kaun aayega?

:::answer
Kabir aa sakta hai, kyunki limit ne pehli row rakh li, filter se pehle. Sahi order filter, phir sort, phir limit hai. Asha ki rows 180 aur 70 hain. Descending mein top 180 hai. Limit 1 uske baad sirf 180 rakhti hai.
:::

## Common mistakes

- Filter bhool kar teenon ka sum 290 nikalna, aur use Asha ka total keh dena.
- Sirf sum assert karna. Count 1 aur sum 250 is data ka nahi hai.
- Projection ko filter samajhna. Woh rows nahi hataati, fields hatati hai.
- Exclude list purani rakhna, taaki naya secret field leak ho jaaye.
- Limit ko filter se pehle lagana, phir Kabir ko top samajh lena.

## Summary

- **Filter.** Asha ki do rows aati hain, Kabir bahar rehta hai, aur sum 250 hota hai.
- **Count.** Count 2 aur sum 250 dono chahiye, kyunki akela 250 ek galat order se bhi aa sakta hai.
- **Projection.** Idli se name aur price rehte hain. Chef aur spice client tak nahi jaate.
- **Index.** Index tez karta hai. Galat condition ko sahi nahi banata.
- **Order.** Pehle filter, phir sort, phir limit. Limit pehle galat top de sakti hai.

Agla chapter Redis ke types hai, jahan string, list, hash, set, aur sorted set alag sawal ke liye hain.

## Practice

1. Asha ke orders ka count aur sum kya hai, aur bina filter ke sum kya hota?

:::answer
Count 2 hai aur sum 250 hai. `o1` 180 aur `o3` 70 hain. Kabir ka 40 bahar hai. Bina filter ke teenon ka sum 290 hai, jo galat sawal hai. Amount string se int banta hai, string jod nahi.
:::

2. Is idli document par projection kya chhodti hai?

:::answer
Name aur price rehte hain. Chef aur spice hat jaate hain. Full line mein chaar fields hain aur project line mein do. Yeh rows nahi hataati. Include style safer hai, kyunki naya field tabhi jaata hai jab aap use likho.
:::

## Interview Q&A

:::qa
Filter aur projection alag kaise hain?
---
Filter rows choosta hai. Asha ki do rows aati hain aur Kabir ki nahi. Projection fields choosti hai. Idli se name aur price rehte hain, chef aur spice nahi. Galat filter sum 290 bana deta hai. Galat projection extra naam bhej deti hai ya amount hata kar sum tod deti hai. Dono bugs alag hain.
:::

:::qa
250 ke saath count kyun chahiye?
---
Sirf 250 ek order se bhi aa sakta hai. Count 2 batata hai ki `o1` aur `o3` dono jude. Count 2 aur sum 0 ka matlab amounts number nahi bane. Test mein dono assert karo. Aggregation kai documents se ek number hai. Yahan woh loop hai, Mongo pipeline nahi.
:::

:::qa
Index kya karta hai aur kya nahi?
---
Index user Asha se seedha uski rows tak jaa sakta hai, baaki scan chhode bina. Woh galat condition ko sahi nahi banata. Galat rows tez aa jaati hain. Index usi field par hona chahiye jis par filter hai. Name ka index user ki query nahi bachata. Teen rows par hum index nahi bana rahe, kyunki fayda dikhega nahi.
:::

:::qa
Limit ko filter se pehle kyun nahi lagate?
---
Limit pehli kai rows rakh leti hai, jo Kabir ki ho sakti hain. Pehle Asha ki rows chuno, phir sort karo, phir top rakho. Descending mein 180 phir 70 hai. Mongo pipeline mein jo order aap likhte ho wahi chalta hai. Galat order galat top hai. Badi skip paging ko mehnga karti hai, kyunki engine chhode hue documents ginta hai.
:::
