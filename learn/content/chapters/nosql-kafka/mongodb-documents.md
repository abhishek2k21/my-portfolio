---
title: "Document aur embed"
slug: mongodb-documents
section: nosql-kafka
description: "Chhota menu restaurant document ke andar rakho. Shared city ko sirf id se point karo. Koi Mongo process nahi chal raha."
tags: ["mongodb", "document", "embed", "reference"]
code: java
template: concept
---

## Why it matters

Ek restaurant screen naam, menu, aur shehar ek saath dikhana chahti hai. Menu us restaurant ka hai aur chhota hai, isliye woh document ke andar reh sakta hai. Shehar kai restaurants ka hai, isliye copy har document mein rename tod deti hai. Galat jagah par ek read sasti dikhti hai aur update mehnga ho jaata hai. Interviewer embed, reference, aur lost update maangta hai. Asli job mein menu screen yeh do sawal pehle poochti hai: yeh data kiska hai, aur yeh kitna bada hai.

## Definition

Document database, MongoDB jaisi, collections rakhti hai. Collection kai documents ki list hai. Document ek JSON jaisa record hai, aur English mein ise document kehte hain. Embed ka matlab hai chhoti apni cheez usi record ke andar rakhna. Reference ka matlab hai sirf id rakhna, aur naam doosri jagah se padhna.

Chhota example: restaurant `r1` Annapurna ke andar menu hai, idli 40 aur dosa 70. City id `c9` reference hai, aur doosri read Pune deti hai.

## How it works

### Id stable rehti hai, menu andar rehta hai

Collection ko folder samjho aur document ko us folder ki ek file. File ka naam id hai, `r1`. Andar name aur menu hain. Id ko naam mat banao. Annapurna ka spelling badal sakta hai. Id nahi badalti. Do restaurants ka naam same ho sakta hai. Id same nahi ho sakti. Yeh primary key jaisa hai, bina SQL ke shabd ke. Price ko bhi id mat banao. Price badalti hai. Id stable rehti hai.

Embedded array ka matlab hai items is read mein restaurant ke bina nahi aate. Aap restaurant kholo, menu mil gaya. Doosri query nahi. Index 0 pehla item hai. Price number hai, string nahi. Agar koi document price ko `"40"` string rakh de, sum toot jaata hai. Application check yahin aati hai. Is model ki database woh check nahi karti. Item ko apni id do jab aap use baad mein update karna chahte ho, jaise dosa. Index se update bhatakta hai agar array ka order badle. Do items ki fixed list index se chal sakti hai. Badalti list item id se chalti hai. Dono ko ek rule mat banao.

Document ka size ek limit ke andar rehna chahiye. Bahut bada menu, hazaar items, ek document ko bhaari bana deta hai. Is simple model mein har read poora document uthati hai. Isliye embed chhoti list ke liye hai. Badi list alag collection mein jaati hai aur reference se judti hai. Do items chhote hain. Hazaar bada hai. Beech ka number team ka sawal hai. Number invent mat karo.

### Ek read ka fayda aur poore write ka cost

Dosa ki price restaurant ke bahar kisi table mein nahi hai. Jo log har dish ko alag row rakhte hain, unhe do reads chahiye. Embed ek read kaafi karti hai jab list chhoti ho. Nuksan yeh hai ki aap sirf dosa chahte ho aur poora menu uth jaata hai. Do items par yeh sasta hai. Hazaar items par mehnga. Embed ek screen ke liye hai, analytics ke liye nahi jahan aap saari dosa ka average chahte ho. Average ke liye items alag collection mein seedhe hain. Projection agle chapter mein fields kaategi. Yahan poora document hi read hai.

Update ka rule yeh hai, chahe is program mein update code na ho. Dosa ki price 80 karni ho to poora document padho, array mein dosa dhoondo, number badlo, aur document likho. Do log ek saath likhen to ek ki price mit sakti hai. Yeh lost update hai. Asli database version ya lock rakhti hai. Hamare paas woh code nahi hai. Embed update poore document ka write hai, ek column ka nahi. Do writers hon to version ki baat karo.

Menu ko har restaurant mein copy karna tab theek hai jab menu us restaurant ka ho. Annapurna ka menu uska apna hai, isliye embed. Ek global dish catalog, jise sau restaurants share karen, embed mat karo. Price ek jagah badlegi aur sau copies purani reh jaayengi. Woh reference ya alag collection ka kaam hai.

### Owner, size, aur copy

Reference tab hai jab kai documents ek cheez share karen. City id `c9` kai restaurants ki Pune hai. Ek read menu laati hai. Doosri read city name laati hai. Do reads ka cost tab theek hai jab city kam badalti hai. City ko har document mein copy karoge to Pune ka naam badalne par har restaurant likhna padega.

Reference tod sakta hai. `c9` delete ho jaaye aur restaurant use pakde rahe. Yeh dangling id hai. Application ya to city ko tab tak delete na kare jab tak koi restaurant use kare, ya read par missing city handle kare. Foreign key SQL mein yeh rok sakti hai. Document model mein yeh aksar application ka kaam hai. Embed mein yeh cost nahi, kyunki menu restaurant ke andar hi marta hai. Embed composition jaisa hai. Reference association jaisi hai.

| | Embed | Reference |
| --- | --- | --- |
| Kya hai | Chhoti apni cheez document ke andar | Sirf id, naam doosri jagah |
| Syntax | `menu[1]` dosa 70 | `city id=c9`, doosri read |
| Kab use karo | Owner yahi document ho aur list chhoti ho | Kai documents ek cheez share karen |
| Speed ya memory | Ek read, poora document uth-ta hai | Do reads, shared row ek jagah rehti hai |
| Common pitfall | Hazaar items, ya do writers ka lost update | Dangling id, ya rename ki purani copy |

Kaun sa chunoon? Menu is restaurant ka hai aur do items hain, isliye embed. City kai restaurants ki hai, isliye reference.

Denormalize ka matlab jaan bujh kar copy rakhna hai, taaki read tez ho. City ka naam restaurant par copy ho sakta hai agar rename saal mein ek baar ho aur purani copy chal jaaye. Woh reference nahi. Woh copy hai. Menu screen purana naam dikha sakti hai to copy theek ho sakti hai. Bill par sahi shehar zaroori ho to ek source rakho. Trade chhupao mat.

Dono programs comment mein `concept-model` likhte hain. Koi Mongo port nahi khula. Index, replica, aur shard is chapter mein nahi hain. Pehle shape. Jab aap apni machine par Mongo lagao, yahi owner aur size ka sawal documents par lagana.

## Example

Restaurant `r1` ke andar do prices hain. Dosa ki price 40 hai ya 70, guess karo.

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

Aakhri line 40 print karegi ya 70? Guess karo.
**Expected output**

```output
collection restaurants
doc id=r1 name=Annapurna
embedded menu[0] idli 40
embedded menu[1] dosa 70
read dosa price=70
```

Collection ka naam restaurants hai. Id `r1` hai aur naam Annapurna hai. Index 0 par idli 40 hai. Index 1 par dosa 70 hai. Aakhri line usi array se 70 padhti hai. Koi network round nahi hai. Price restaurant ke bahar nahi hai.

Menu andar hai aur city bahar hai. Doosri read ka naam Pune hai ya Mumbai, guess karo.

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

City ki line Pune hai ya sirf id? Guess karo.
**Expected output**

```output
embed menu inside restaurant
reference city id=c9
one read returns idli 40 and dosa 70
second read returns city name=Pune
```

Pehli line embed hai. Doosri line sirf id `c9` hai. Teesri line ek read mein dono dishes hai. Chauthi line doosri read ka naam hai. Menu restaurant ke saath aaya. City alag se aayi, kyunki kai restaurants Pune share karte hain.

Khud try karo. `raw` document mein dosa 70 hai aur aap `dosa = 80` sirf ek local number par likh dete ho, document ko wapas na likho. Agli read kya dikhayegi?

:::answer
Agli read ab bhi 70 dikhayegi. Embed ka naya price tab tak document par nahi hai jab tak poora document likha na jaaye. Local number document ko khud edit nahi karta. Do writers hon to woh poora write ek dusre ki price mita sakta hai. Is program mein woh update code nahi hai.
:::

## Common mistakes

- Id ko restaurant ka naam ya price bana dena. Dono badalte hain, id nahi badalti.
- Hazaar items ka menu sirf isliye embed karna kyunki woh is restaurant ka hai. Size alag sawal hai.
- Shared city ko har document mein copy karna, phir Pune ka rename adhura reh jaata hai.
- Price ko string rakhna. Sum toot jaata hai. Application ko number check chahiye.
- Do writers ka poora document write bina version ke chhod dena. Ek price mit sakti hai.

## Summary

- **Id.** `r1` stable hai. Annapurna ka spelling badal sakta hai, aur price id nahi ban sakti.
- **Embed.** Idli 40 aur dosa 70 ek read mein aate hain, kyunki menu chhota hai aur is restaurant ka hai.
- **Reference.** City `c9` kai restaurants ki hai, isliye naam doosri read se aata hai.
- **Write.** Embed update poora document likhta hai, aur do writers par ek price mit sakti hai.
- **Size.** Hazaar items par apna menu bhi bhaari hai. Do items par embed sahi hai.

Agla chapter Filter aur projection hai, jahan Asha ke orders ka sum 250 banega aur chef client tak nahi jaayega.

## Practice

1. Is document mein dosa ki price kya hai, aur id kya hai?

:::answer
Dosa ki price 70 hai, menu ke doosre item par. Idli 40 pehli hai. Id `r1` hai aur naam Annapurna hai. Price ko id mat banao. Ek read kaafi hai kyunki list do items ki hai.
:::

2. Menu embed kyun hai aur city reference kyun hai?

:::answer
Menu is restaurant ka hai aur chhota hai, isliye embed ek read deta hai. City kai restaurants ki hai, isliye `c9` reference hai aur doosri read Pune deti hai. Har document mein Pune ki copy rename tod deti hai. `c9` delete ho to dangling id ho sakti hai.
:::

## Interview Q&A

:::qa
Embed aur reference ka faisla kaise karte ho?
---
Do sawal hain. Kya data is document ka hai aur chhota hai? Menu haan, isliye embed. Kya kai documents share karte hain? City haan, isliye reference. Size alag se dekho. Hazaar lines ka apna menu bhi bhaari hai. Embed ek read deta hai aur update poora document likhta hai. Reference doosri read maangta hai aur id latak sakti hai.
:::

:::qa
Document ki id naam kyun nahi hoti?
---
Annapurna ka spelling badal sakta hai. Id `r1` nahi badalti. Do restaurants ka naam same ho sakta hai, id same nahi ho sakti. Yeh primary key jaisa hai. Price ko bhi id mat banao, kyunki price badalti hai. Print mein id aur name alag hain.
:::

:::qa
Lost update embed par kaise hota hai?
---
Do log poora document padhte hain, alag price badalte hain, aur dono likhte hain. Jo baad mein likhe, uski price rehti hai. Doosri mit jaati hai. Asli database version rakhti hai. Is model mein woh code nahi hai. Rule yeh hai ki embed ka write poora document hai, ek column nahi.
:::

:::qa
Denormalize aur reference mein farak kya hai?
---
Denormalize jaan bujh kar copy hai, taaki read tez ho. Reference id hai aur naam ek jagah rehta hai. Copy purana naam dikha sakti hai. Menu screen purana shehar dikha sakti hai to copy theek ho sakti hai. Bill par sahi shehar zaroori ho to ek source rakho. Copy ko reference mat kaho.
:::
