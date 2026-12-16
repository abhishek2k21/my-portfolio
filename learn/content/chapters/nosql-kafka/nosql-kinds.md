---
title: "NoSQL ke chaar roop"
slug: nosql-kinds
section: nosql-kafka
description: "Document, key-value, column, aur graph alag sawal ke liye hain. Shape sawal se chuno, product ke naam se nahi."
tags: ["nosql", "document", "key-value", "graph"]
code: java
template: concept
---

## Why it matters

Har data tables aur joins ki ek hi shakal mein nahi baithta. Session ek key se aata hai. Menu ek record mein aata hai. Rista edges se chalta hai. Galat shape par range query har value padhti hai, aur sahi shape par wahi sawal seedha hota hai. Interviewer chaar naam aur ek bura sawal maangta hai. Asli job mein ek naya screen pehle shape choose karta hai, aur product ka naam uske baad aata hai.

## Definition

NoSQL ka matlab yeh hai ki har sawal table join nahi maangta. Chaar common shapes hain, aur English mein inhe document, key-value, column, aur graph kehte hain. Document ek JSON jaisa record hai, jaise menu ka naam aur price ek saath. Key-value ek key se ek value hai, jaise session id se user id. Column store row key ke neeche alag columns rakhta hai. Graph nodes aur edges hai.

Chhota example: menu `name=thali price=180` ek document hai. `session:s1` se `user42` ek key-value hai. Dono ek shape nahi hain.

## How it works

### Document apne fields khud rakhta hai

Document store mein collection kai documents ki list hoti hai. Har document apne fields khud rakhta hai. Ek menu mein spice ho sakta hai, doosre mein nahi. Table column list pehle se likhti hai. Collection nahi likhti. Isi ko flexible schema kehte hain. Naya field purani rows ko migrate kiye bina aa sakta hai. Nuksan yeh hai ki aap assume nahi kar sakte ki price har document mein hai. Code ko missing field sambhalna padta hai. SQL ki `NOT NULL` yahan automatic nahi hai.

Flexible ka matlab yeh nahi ki koi rule nahi. Price number honi chahiye aur 0 se badi honi chahiye. Woh check application mein rehta hai. Database har document par woh check nahi karti. Ek document price ko string rakh dega aur doosra number, aur sum toot jaayega. Schema-less ka matlab schema application mein hai. Missing ko chup chap zero mat banao. Missing alag hai, zero alag hai.

Id phir bhi honi chahiye, warna document dobara nahi milta. Id ko price mat banao. Price badalti hai, id nahi. Document tab sahi hai jab ek screen ek read mein aaye. Document tab galat hai jab kai documents ek balance share karen. Shared balance is shape ka bura sawal hai. Woh kaam table aur transaction mein seedha hai.

### Key band hoti hai, column sparse hota hai

Key-value store ka sawal ek hai: is key ki value kya hai? Session, cache, aur cart id yahan fit hote hain. Aap price ki range nahi maang sakte, kyunki value andar band hai. Range poochoge to har value padhni padegi. Key ko aisa banao ki woh poora sawal ho, jaise `session:s1`. Value chhoti rakho. Badi value har get par copy hoti hai. Secondary index aksar nahi hota. Value se key nahi milti bina saari keys padhe. User id se session dhoondhna mushkil hai jab key session id ho. Ulti lookup chahiye to doosri key rakho, `user42:sessions`. Dono keys ko update karna padta hai. Ek sawal sasta hota hai. Doosra mehnga ho jaata hai.

Column store data ko row key ke neeche columns mein rakhta hai. Aap ek column padh sakte ho bina poori wide row uthaye. Kai columns khali hon to unhe store nahi karna padta. Isi ko sparse kehte hain. Time series aur bahut se events yahan baithte hain. Join kamzor hota hai. Kai tables jodna is shape ka bura sawal hai. Document poora tukda ek saath laata hai. Column ek naam wala hissa laata hai. Screen ka poora JSON chahiye to document lo. Sirf city chahiye, aur rows bahut hon, to column store lo. Cassandra isi column shape ka product hai. Partition key baad ke chapter mein aayegi. Yahan print itna hai: `user42` par name Asha aur city Pune.

### Graph walk hai, total nahi

Graph store nodes aur edges rakhta hai. Edge ka direction hota hai. Asha se thali ki taraf, naam `ordered` hai. Doosri edge Kabir se idli hai. Lookup Asha se thali milti hai. Yeh tab sahi hai jab sawal rishte ka ho: kisne kya khaya, aur do logon ke beech kitni door hai. Table mein yeh kai joins hain. Graph mein yeh walk hai. Ek hop ke liye foreign key kaafi hai. Do ya teen hop par graph ya careful SQL aata hai. Ek hop ko graph mat kaho sirf isliye ki arrow dikhta hai. Sum of prices graph ka bura sawal hai. Edge walk sum ke liye nahi bani. Woh total table ya document par seedha hai.

| | Document | Key-value | Column | Graph |
| --- | --- | --- | --- | --- |
| Kya hai | Apne fields wala record | Ek key, ek band value | Row key ke neeche columns | Nodes aur directed edges |
| Syntax | Collection aur document | `session:s1` se get | Ek column ka naam | `Asha -[ordered]-> thali` |
| Kab use karo | Ek screen, ek read | Session, cache, cart id | Time series, ek hissa | Do ya teen hop ka rista |
| Speed ya memory | Poora document uth-ta hai | Badi value har get par copy | Khali column store nahi hota | Walk hops ke saath badhta hai |
| Common pitfall | Shared balance baar baar update | Andar ki range har value padhti hai | Bahut saare joins | Simple total |

Kaun sa chunoon? Poora screen ek read mein chahiye to document. Sirf ek key ki latest value chahiye to key-value. Ek naam wala hissa aur bahut rows hon to column. Do ya teen rishte chalane hon to graph.

Ek system chaaron shapes ko alag data ke liye rakh sakta hai. Naye project mein chaar databases mat kholna. Pehle woh ek lo jo sabse bade sawal ko seedha kare. Baaki tab jodo jab woh sawal dukhne lage. Shape ko sawal se match karo, product ko resume se nahi. Pehle shape bolo, phir naam. Dono programs Java arrays hain. Koi port nahi khulta. Comment `concept-model` hai. Koi database process yahan nahi chal raha.

## Example

Chaar lines ek hi list mein aati hain. Pehli line document hai ya key-value, guess karo.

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

Pehli line menu ka document hai ya session ki key? Guess karo.
**Expected output**

```output
document menu name=thali price=180
key-value session:s1 -> user42
column user42 name=Asha city=Pune
graph Asha -[ordered]-> thali
```

Pehli line poora menu hai, naam aur price ek saath. Doosri line ek key se ek user id hai. Value ke andar koi field query nahi hai. Teesri line ek row key par do columns hai. Chauthi line ek directed edge hai. Koi server in lines ke peeche nahi hai.

Do edges print hoti hain. Asha se lookup thali dega ya idli, guess karo.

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

Asha wali edge thali par khatam hoti hai ya idli par? Guess karo.
**Expected output**

```output
Asha -[ordered]-> thali
Kabir -[ordered]-> idli
lookup Asha -> thali
```

Pehli edge Asha se thali tak hai. Doosri Kabir se idli tak hai. Lookup Asha se start hota hai, isliye thali milti hai. Idli us walk par nahi hai. Yeh arrays hain, graph server nahi.

Khud try karo. `session:s1` ki value `user42` hai. Price 100 se 200 wale menu is key se seedha kyun nahi nikalta?

:::answer
Value andar band hai. Range ke liye har value padhni padti hai. Woh key-value ka bura sawal hai. Menu ka price filter document ya table par seedha hai. Key ko poora sawal banao, jaise session id, aur andar ka field mat maango.
:::

## Common mistakes

- Flexible sun kar price check hata dena, phir string aur number ka sum toot jaata hai.
- Missing price ko chup chap zero maan lena. Missing alag hai, zero alag hai.
- Key-value se price ki range maangna, aur har value padh kar use index samajhna.
- Ek hop wale foreign key ko graph keh dena, sirf isliye ki arrow dikhta hai.
- Naye project par chaar databases khol dena, jab ek shape sabse bade sawal ko seedha kar deti hai.

## Summary

- **Document.** Har document apne fields rakhta hai, aur price missing ho sakti hai, isliye check application mein rehta hai.
- **Key-value.** Ek key ek band value deti hai, aur andar ki range har value padhti hai.
- **Column.** Khali columns store nahi hoti, aur kai joins is shape ko kamzor karte hain.
- **Graph.** Do ya teen hop walk hai, aur simple total is shape ka bura sawal hai.
- **Ek pehle.** Sabse bada sawal ek shape choosta hai. Doosra store tab aata hai jab woh sawal dukhe.

Agla chapter Document aur embed hai, jahan chhota menu document ke andar rahega aur shared city id se judi hogi.

## Practice

1. Chaar shapes ka ek ek bura sawal kya hai?

:::answer
Document ka bura sawal shared balance hai. Key-value ka bura sawal andar ki range hai. Column ka bura sawal bahut saare joins hain. Graph ka bura sawal simple total hai. Sahi sawal alag hai: ek screen, ek key, ek column, ya do teen hop.
:::

2. `user42:sessions` doosri key kab chahiye, aur cost kya hai?

:::answer
Jab key `session:s1` ho aur aap user se session dhoondhna chahte ho. Value se key seedha nahi milti. Doosri key ulti lookup rakhti hai. Dono keys ko har update par likhna padta hai. Ek sawal sasta hota hai, doosra mehnga.
:::

## Interview Q&A

:::qa
NoSQL ka matlab SQL khatam ho gaya?
---
Nahi. Matlab yeh hai ki har sawal table join nahi maangta. Session ek key se aata hai, menu ek document se, aur rista graph se. Balance abhi bhi table mein seedha rehta hai. Galat shape sawal ko mehnga kar deti hai, jaise range key-value par saari values padhti hai.
:::

:::qa
Document aur key-value mein farak kya hai?
---
Document ke andar fields hain, jaise price, jinhe aap filter kar sakte ho. Key-value ki value band hoti hai. Aap key dete ho aur value milti hai. Andar ka field query nahi hota. Session key-value hai. Menu document hai. Dono ko ek shape mein thoonspne se ya query mehngi hoti hai ya update.
:::

:::qa
Column store ko table kyun nahi keh dete?
---
Table poori row ek saath sochti hai aur joins strong hote hain. Column store ek column alag se padh sakta hai aur khali columns chhod sakta hai. Wide events yahan baithte hain. Join kamzor hai. Agar mukhya sawal kai tables jodna hai, pehle se table lo. Print ek chhoti row hai, engine nahi.
:::

:::qa
Graph kab lena chahiye?
---
Jab aap do ya teen rishte chal kar jawab chahte ho, jaise doston ke orders. Ek hop foreign key se ho jaata hai. Sirf ek menu id se graph bekaar hai. Sum of prices graph ka accha sawal nahi. Woh table ya document par rakho. Arrow dikhna kaafi nahi.
:::
