---
title: "Delivery teen tarah"
slug: kafka-delivery
section: nosql-kafka
description: "Commit pehle ho to message kho sakta hai. Process pehle ho to message dohra sakta hai. Exactly once ek boundary maangta hai. Koi broker process nahi chal raha."
tags: ["kafka", "delivery", "idempotent", "offset"]
code: java
template: concept
---

## Why it matters

Crash message aur offset ke beech aa sakta hai. Offset pehle badal jaaye to kaam chhoot jaata hai. Kaam pehle ho jaaye to wahi payment do baar lag sakta hai. Exactly once ka shabd wire ko promise nahi karta. Interviewer teen crash points aur idempotency key maangta hai. Asli job mein `pay-9` do baar aata hai aur effect ek baar rehta hai, jab tak wahi id store mein yaad rahe.

## Definition

Delivery ka sawal yeh hai: crash ke baad message kitni baar process hua. At most once ka matlab hai ek se zyada nahi, par zero ho sakta hai. At least once ka matlab hai kam se kam ek, par do ho sakta hai. Exactly once ka matlab hai effect ek baar, ek boundary ke andar. English mein inhe at most once, at least once, aur exactly once kehte hain. Yeh network ka jadoo nahi hai.

Chhota example: commit phir crash, message lost. Process phir crash commit se pehle, message repeated. `pay-9` do baar aaye to effect count 1 hai.

## How it works

### Teen cheezein alag hain

Log par message hai. Aapka effect alag hai, jaise balance. Group ka committed offset alag hai. Crash inke beech ho sakta hai. Aap teeno ko ek atomic box mein tab hi rakh sakte ho jab effect bhi usi system mein ho, jaise doosra Kafka topic. Bahar ka bank, email, ya SMS us box mein nahi aata. Isliye exactly once ka vakya adhoora hai jab tak aap boundary na bolo. Pehla program sirf crash point bolta hai. Balance nahi badalta.

Auto commit timer par offset badha deta hai, chahe aapka code message ke beech mein ho. Woh at most once ki taraf jhukta hai agar commit process se pehle ho jaaye. Manual commit aap process ke baad karte ho. Woh at least once ki taraf jhukta hai. Dono tools hain. Dono exactly once nahi hain. Tool ka naam result nahi hai. Result crash point se aata hai.

At most once: commit then crash, message lost. Aapne offset badha diya, kaam nahi hua, restart us message ko skip karega. At least once: process then crash before commit, message repeated. Kaam ho gaya, offset purana hai, restart kaam dubara karega. Exactly once line yeh kehti hai ki idempotent effect boundary ke andar chahiye. Woh line magic nahi hai. Woh requirement hai.

Log retention message ko mita de to at least once bhi kho sakta hai. Replay tabhi hai jab message abhi log par ho. At least once ka promise log ki umar tak hai. Uske baad process hua ya nahi, offset se pata chalega, message khud nahi milega.

### Loss aur duplicate alag use cases hain

At most once tab choose karo jab duplicate nuksan zyada ho aur loss bardasht ho. Jaise ek metric count jo thoda kam ho to chalega, do baar ho to graph jhoot bole. Payment par yeh mode aksar galat hai, kyunki paisa chhoot jaana bura hai. Mode ko use case se jodo. Har topic par ek hi mode mat chipkao.

Is mode mein us consumer loop ki retry nahi hoti, kyunki offset badal chuka hai. Producer ki retry alag hai. Producer dubara bhej sakta hai agar ack na mile. Consumer ka at most once producer ki retry ko nahi rokta. Dono ends alag hain. Consumer commit early kare aur producer retry kare to phir bhi do messages aa sakte hain, alag offsets par. Shabd at most once sirf us loop ke liye hai jismein commit pehle hai. Poori journey ka promise nahi.

Ek page view kho jaaye to report thodi neeche. Ek page view do baar ho to report upar, jo kabhi zyada bura hota hai. Tab at most once us metric ke liye sahi hai. Code mein hum metric nahi gin rahe. Sirf line print hai. Pehle use case bolo, phir mode. Lost messages ka count alag se chahiye, warna pata nahi chalega ki mode sach mein kho raha hai. Yahan counter nahi hai. Alert ka number invent mat karna.

### Same id, ek effect

At least once payment jaisa kaam tab seh leta hai jab doosri baar safe ho. Warna do baar charge. Safe banane ka tarika idempotent effect hai: same id doosri baar ignore. Pehli apply `pay-9` amount 100. Doosri `duplicate pay-9 ignored`. Count 1. Set ne id yaad rakhi. Bina set ke doosri apply balance ko 200 bana deti. At least once bina idempotency ke sirf duplicate hai, safety nahi.

Id user ka naam nahi hai. Id operation ki hai, `pay-9`. Do alag payments do id. Same payment ki retry same id. Har retry par naya id banaoge to set madad nahi karega aur do baar lagega. Idempotency key stable honi chahiye. Producer aur consumer dono ko pata honi chahiye.

`LinkedHashSet` ka `add` true deta hai jab id nayi ho, false jab pehle se ho. Effect count set ki size hai. Yeh database ki unique key jaisa hai. Set process ki memory hai. Restart par set khali ho to duplicate phir se lag sakta hai. Isliye idempotency store mein honi chahiye, sirf RAM mein nahi, jab process mare. Yahan RAM hai.

Kafka transactions ek aur boundary hain. Consumer offset aur output topic ek transaction mein commit ho sakte hain. Us boundary ke andar effect ek baar hai. Bahar ka HTTP call us transaction mein nahi hai. Email do baar ja sakti hai. Bolo: Kafka ke andar, ya database ki unique key ke andar. Poori duniya nahi.

Exactly once tab sach hai jab aap batao kis cheez ka ek baar. Kafka se padh kar Kafka mein likhna, transaction ke saath, us pipe ke andar ek baar ho sakta hai. Unique payment id ek baar charge kar sakti hai, chahe message do baar aaye. Wire duplicate bhej sakti hai. Effect nahi badlega agar boundary sahi ho. Hamari boundary RAM ka set hai. Process mara, set gaya, doosri apply phir se 100 laga sakti hai. Yeh demo ek run ka hai. Production ka claim nahi. 100 padhai ka amount hai.

| | At most once | At least once | Exactly once |
| --- | --- | --- | --- |
| Kya hai | Ek se zyada nahi, zero ho sakta hai | Kam se kam ek, do ho sakta hai | Effect ek baar, boundary ke andar |
| Syntax | commit then crash, message lost | process then crash, message repeated | same id, doosri baar ignore |
| Kab use karo | Metric jahan duplicate bura ho | Payment jab doosri baar safe ho | Kafka ke andar, ya unique key |
| Speed ya memory | Retry us loop mein nahi | Dobara kaam, set ya key chahiye | Transaction ya store ki key |
| Common pitfall | Paisa chhoot jaana | Bina id ke balance 200 | Email ko bhi ek baar keh dena |

Kaun sa chunoon? Duplicate graph ko jhoot banaye to at most once. Payment doosri baar safe ho to at least once, stable id ke saath. Effect ek baar tab bolo jab boundary ka naam ho, RAM ka set ek run tak.

Comment `concept-model` hai. Teen sentences aur ek set hain. Koi transaction API nahi chali. Koi broker process nahi chal raha.

## Example

Teen lines teen crash points hain. Commit pehle ho to lost hai ya repeated, guess karo.

```java DeliveryModesDemo.java run
public class DeliveryModesDemo {
    public static void main(String[] args) {
        // concept-model: the crash point changes what the consumer observes. No broker.
        System.out.println("at-most-once commit then crash -> message lost");
        System.out.println("at-least-once process then crash before commit -> message repeated");
        System.out.println("exactly-once needs an idempotent effect inside a boundary");
    }
}
```

Pehli line lost hai ya repeated? Guess karo.
**Expected output**

```output
at-most-once commit then crash -> message lost
at-least-once process then crash before commit -> message repeated
exactly-once needs an idempotent effect inside a boundary
```

Pehli line offset aage hai aur kaam nahi hua. Restart skip karega. Doosri line kaam ho chuka hai aur offset purana hai. Restart dubara karega. Teesri line requirement hai, magic nahi. Balance is program mein nahi badla.

`pay-9` do baar aata hai. Effect count 2 hoga ya 1, guess karo.

```java DuplicateEffectDemo.java run
public class DuplicateEffectDemo {
    public static void main(String[] args) {
        // concept-model: the same payment id twice. A set keeps one effect.
        java.util.LinkedHashSet<String> done = new java.util.LinkedHashSet<>();
        System.out.println(apply(done, "pay-9", 100));
        System.out.println(apply(done, "pay-9", 100));
        System.out.println("effect count=" + done.size());
    }

    static String apply(java.util.Set<String> done, String id, int amount) {
        if (!done.add(id)) return "duplicate " + id + " ignored";
        return "apply " + id + " amount=" + amount;
    }
}
```

Doosri line apply hogi ya ignored? Guess karo.
**Expected output**

```output
apply pay-9 amount=100
duplicate pay-9 ignored
effect count=1
```

Pehli `add` true hai, amount 100 lagta hai. Doosri `add` false hai, ignored. Size 1 hai. Bina set ke balance 200 ho jaata. Yeh RAM hai. Process mara to set gaya. Koi broker guarantee nahi chali.

Khud try karo. Doosri call `pay-10` ho, `pay-9` nahi. Effect count kya hoga?

:::answer
Count 2 hoga. `pay-10` alag operation hai, duplicate nahi. Do payments do ids. Same payment ki retry same id honi chahiye. Nayi id har retry par do baar charge kar deti hai.
:::

## Common mistakes

- Commit ko process se pehle kar dena aur use exactly once keh dena. Message lost ho sakta hai.
- At least once bina stable id ke chalana. Doosri apply balance 200 bana deti hai.
- Har retry par naya id banana. Set use naya payment samajh leta hai.
- Email ko Kafka transaction ke andar maan lena. HTTP call us box ke bahar hai.
- RAM ke set ko production ki guarantee keh dena. Restart par set khali ho jaata hai.

## Summary

- **At most once.** Commit phir crash, message lost. Restart us offset ko skip karta hai.
- **At least once.** Process phir crash commit se pehle, message repeated. Retention mita de to yeh bhi kho sakta hai.
- **Id.** `pay-9` do baar aaye to doosri baar ignore. Effect count 1 hai.
- **Boundary.** Exactly once tab sach hai jab aap Kafka ke andar ya unique key ka naam bolo.
- **RAM.** Yeh set ek run tak hai. Process mara to doosri apply phir lag sakti hai.

Agla chapter Store kaise chunen hai, jahan balance table mein jaata hai, menu document mein, session key mein, aur events log mein.

## Practice

1. Commit process se pehle ho aur crash ho to kya hota hai?

:::answer
Message lost. Restart use skip karega. Yeh at most once hai. Offset badal chuka hai aur kaam nahi hua. Payment par yeh mode aksar galat hai. Producer ki retry alag end hai.
:::

2. `pay-9` do baar par effect count kya hai?

:::answer
1. Pehli line `apply pay-9 amount=100` hai. Doosri `duplicate pay-9 ignored` hai. Set id yaad rakhta hai. RAM restart par khali ho sakta hai. Har retry par naya id mat banao.
:::

## Interview Q&A

:::qa
At most once aur at least once ka crash point kya hai?
---
At most once commit karta hai aur process se pehle gir sakta hai. Offset aage hai, kaam nahi hua, restart skip karega. Loss possible hai. At least once process karta hai aur commit se pehle gir sakta hai. Kaam ho chuka hai, offset purana hai, restart dubara karega. Duplicate possible hai. Retention message mita de to yeh bhi kho sakta hai.
:::

:::qa
Exactly once ko slogan kyun nahi banana?
---
Wire duplicate bhej sakti hai. Sach tab hai jab boundary ho. Kafka transaction ke andar read aur Kafka write ek baar ho sakte hain. Bahar ki email nahi. Database ki unique payment id bhi ek boundary hai. Message do baar aaye, charge ek baar. Bina boundary ke exactly once jhoot hai.
:::

:::qa
pay-9 do baar kyun ek effect hai?
---
Set id ko pehli baar rakhta hai aur doosri baar add false hota hai. Print ignored. Count 1. Bina set ke balance 200 ho jaata. Yeh RAM hai. Process mara to set gaya aur doosri apply phir lag sakti hai. Production mein unique key store mein honi chahiye. Demo ek run ka hai. Amount 100 padhai ka hai.
:::

:::qa
Id har retry par nayi kyun nahi?
---
Nayi id set ko lagti hai ki naya payment hai. Do baar charge ho jaayega. Same operation ki same id honi chahiye. Do alag payments do ids. Producer aur consumer dono ko wahi id pata honi chahiye. Sirf consumer decide kare aur producer badle, to idempotency tut jaati hai. User ka naam idempotency key nahi hai.
:::
