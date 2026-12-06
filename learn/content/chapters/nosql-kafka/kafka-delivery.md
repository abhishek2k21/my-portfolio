---
title: "Delivery teen tarah"
slug: kafka-delivery
section: nosql-kafka
description: "Commit pehle ho to message kho sakta hai. Process pehle ho to message dohra sakta hai. Exactly once ek boundary maangta hai."
tags: [kafka, delivery, idempotent, offset]
---

## Introduction

Delivery ka sawal yeh hai: crash ke baad message kitni baar process hua. At most once ka matlab hai ek se zyada nahi, par zero ho sakta hai. At least once ka matlab hai kam se kam ek, par do ho sakta hai. Exactly once ka matlab hai effect ek baar, ek boundary ke andar. Yeh network ka jadoo nahi hai. Paytm ka payment bus yeh file nahi hai. Program concept-model hai. Broker nahi chal raha.

Pehla program teen lines print karta hai. Commit ke baad crash, process se pehle, message lost. Process ke baad crash, commit se pehle, message repeated. Exactly once ek idempotent effect maangta hai boundary ke andar. Doosra program pay-9 ko do baar lagata hai. Pehli baar apply 100. Doosri baar duplicate ignored. Effect count 1. Set of ids yahi boundary hai. Bytes wire par do baar aa sakte hain. Effect ek hai.

## 1. Crash point

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Crash point
subtitle: Jaise Paytm commit aur process ke beech toot kar dikhaye
nodes: Read | Work | Commit
captions: offset | effect | save
pill: ok | focus
step: 1. Read | Read message log se aata hai. | focus: 0
step: 2. Work | Work effect karta hai, jaise paise likhna. | focus: 1
step: 3. Commit | Commit offset group mein save karta hai. | focus: 2
:::

### 1.1 Do kadam

:::steps
title: Do kadam
subtitle: Jaise Paytm aur Do kadam
nodes: Read | Work | Commit
captions: offset | effect | save
pill: ok | focus
step: 1. Read | Read message log se aata hai. | focus: 0
step: 2. Work | Work effect karta hai, jaise paise likhna. | focus: 1
step: 3. Commit | Commit offset group mein save karta hai. | focus: 2
:::

Teen cheezein alag hain. Log par message hai. Aapka effect hai, jaise balance. Group ka committed offset hai. Crash inke beech ho sakta hai. Aap teeno ko ek atomic box mein tab hi rakh sakte ho jab effect bhi usi system mein ho, jaise doosra Kafka topic. Bahar ka bank, email, ya SMS us box mein nahi aata. Isliye exactly once ka vakya adhoora hai jab tak aap boundary na bolo. Hamara pehla program sirf crash point bolta hai, balance nahi badalta.

Auto commit timer par offset badha deta hai, chahe aapka code message ke beech mein ho. Woh at most once ki taraf jhukta hai agar commit process se pehle ho jaaye. Manual commit aap process ke baad karte ho. Woh at least once ki taraf jhukta hai. Dono tools hain. Dono exactly once nahi hain. Naam tool ko result mat bana dena. Result crash point se aata hai.

### 1.2 Teen lines

:::steps
title: Teen lines
subtitle: Jaise Paytm aur Teen lines
nodes: Most | Least | Exact
captions: lost | repeat | boundary
pill: ok | focus
step: 1. Most | Most commit then crash, message lost. | focus: 0
step: 2. Least | Least process then crash before commit, message repeated. | focus: 1
step: 3. Exact | Exact ek idempotent effect maangta hai. | focus: 2
:::

DeliveryModesDemo teen sentences print karta hai, teen modes. At most once: commit then crash, message lost. Aapne offset badha diya, kaam nahi hua, restart us message ko skip karega. At least once: process then crash before commit, message repeated. Kaam ho gaya, offset purana hai, restart kaam dubara karega. Exactly once line yeh kehti hai ki idempotent effect chahiye boundary ke andar. Woh line magic nahi hai. Woh requirement hai.

Log retention message ko mita de to at least once bhi kho sakta hai. Replay tabhi hai jab message abhi log par ho. Pehle chapter ne retention ko forever nahi kaha. Yahan bhi nahi. At least once ka promise log ki umar tak hai. Uske baad message gaya to process hua ya nahi, offset ke hisaab se pata chalega, message khud nahi milega. Yeh duaa nahi, disk hai.

Teen lines: commit pehle to loss, process pehle to repeat, exactly once boundary maangta hai.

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

**Expected output**

```output
at-most-once commit then crash -> message lost
at-least-once process then crash before commit -> message repeated
exactly-once needs an idempotent effect inside a boundary
```

## 2. At most once

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: At most once
subtitle: Jaise Paytm offset pehle badha kar dikhaye
nodes: Commit | Crash | Skip
captions: saved | before work | gone
pill: ok | focus
step: 1. Commit | Commit offset aage kar deta hai. | focus: 0
step: 2. Crash | Crash process se pehle hota hai. | focus: 1
step: 3. Skip | Skip restart us message ko nahi dekhta. | focus: 2
:::

### 2.1 Loss allowed

:::steps
title: Loss allowed
subtitle: Jaise Paytm aur Loss allowed
nodes: Commit | Crash | Skip
captions: saved | before work | gone
pill: ok | focus
step: 1. Commit | Commit offset aage kar deta hai. | focus: 0
step: 2. Crash | Crash process se pehle hota hai. | focus: 1
step: 3. Skip | Skip restart us message ko nahi dekhta. | focus: 2
:::

At most once tab choose karo jab duplicate nuksan zyada ho aur loss bardasht ho. Jaise ek metric count jo thoda kam ho to chalega, do baar ho to graph jhoot bole. Payment par yeh mode aksar galat hai, kyunki paisa chhoot jaana bura hai. Mode ko use case se jodo. Har topic par at least once mat chipkao, aur har topic par at most once bhi nahi. Paytm jaisa system alag flows ke liye alag mode rakh sakta hai. Hum unka flow nahi likh rahe.

Is mode mein retry nahi hota, kyunki offset badal chuka hai. Producer ki retry alag hai. Producer dubara bhej sakta hai agar ack na mile. Consumer ka at most once producer ki retry ko nahi rokta. Dono ends alag hain. Consumer commit early kare aur producer retry kare to phir bhi do messages aa sakte hain, alag offsets par. Shabd at most once sirf consumer ke us loop ke liye hai jismein commit pehle hai. Poori journey ka promise nahi.

### 2.2 Kab chhota nuksan hai

:::steps
title: Kab chhota nuksan hai
subtitle: Jaise Paytm aur Kab chhota nuksan hai
nodes: Metric | Page | Not
captions: count | view | money
pill: ok | focus
step: 1. Metric | Metric thodi kam ho to aksar chal jaati hai. | focus: 0
step: 2. Page | Page view do baar ho to number badh jaata hai. | focus: 1
step: 3. Not | Not money, jahan loss aksar mana hai. | focus: 2
:::

Chhota nuksan wala data at most once seh leta hai. Ek page view kho jaaye, report thodi neeche. Ek page view do baar, report upar, jo kabhi zyada bura hota hai. Tab at most once behtar hai at least once se. Yeh judgement hai. Code mein hum metric nahi gin rahe. Sirf line print hai. Aap use case bolo, phir mode. Ulta mat karo.

Monitoring is mode ko alag se dekhe. Lost messages ka count chahiye hoga, warna aap jaanoge hi nahi ki at most once sach mein kho raha hai. Hamare print mein ek line hai, counter nahi. Production mein woh counter alag hota hai. Yahan shape hai. Alert ka number invent nahi karna.

## 3. At least once

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: At least once
subtitle: Jaise Paytm process ke baad commit bhool kar dikhaye
nodes: Work | Crash | Again
captions: done | no commit | replay
pill: ok | focus
step: 1. Work | Work effect ho chuka hai. | focus: 0
step: 2. Crash | Crash commit se pehle hai. | focus: 1
step: 3. Again | Again restart wahi message dubara dega. | focus: 2
:::

### 3.1 Duplicate allowed

:::steps
title: Duplicate allowed
subtitle: Jaise Paytm aur Duplicate allowed
nodes: Work | Crash | Again
captions: done | no commit | replay
pill: ok | focus
step: 1. Work | Work effect ho chuka hai. | focus: 0
step: 2. Crash | Crash commit se pehle hai. | focus: 1
step: 3. Again | Again restart wahi message dubara dega. | focus: 2
:::

At least once payment jaisa kaam tab seh leta hai jab doosri baar safe ho. Warna do baar charge. Safe banane ka tarika idempotent effect hai: same id doosri baar ignore. Doosra program yahi karta hai. Pehli apply pay-9 amount 100. Doosri duplicate pay-9 ignored. Count 1. Set ne id yaad rakhi. Bina set ke doosri apply balance ko 200 bana deti. Woh bug hai. At least once bina idempotency ke sirf duplicate hai, safety nahi.

Id user ka naam nahi hai. Id operation ki hai, pay-9. Do alag payments do id. Same payment ki retry same id. Agar aap har retry par naya id banao, set madad nahi karega aur do baar lagega. Idempotency key stable honi chahiye. Yeh producer aur consumer dono ko pata honi chahiye. Sirf consumer soch le, yeh kaafi nahi jab producer naya id bheje.

### 3.2 Set hi boundary hai

:::steps
title: Set hi boundary hai
subtitle: Jaise Paytm aur Set hi boundary hai
nodes: First | Second | Count
captions: apply | ignore | 1
pill: ok | focus
step: 1. First | First pay-9 set mein nahi tha, apply hota hai. | focus: 0
step: 2. Second | Second wahi id set mein hai, ignore. | focus: 1
step: 3. Count | Count 1 rehta hai, 2 nahi. | focus: 2
:::

DuplicateEffectDemo LinkedHashSet use karta hai. add true deta hai jab id nayi ho. false jab pehle se ho. Hum false par ignored print karte hain. Effect count set ki size hai. Yeh database ki unique key jaisa hai. Asli payment table mein unique constraint yahi kaam karti hai. Set process ki memory hai. Restart par set khali ho to duplicate phir se lag sakta hai. Isliye idempotency store mein honi chahiye, sirf RAM mein nahi, jab process mare. Yahan RAM hai. Bolo yeh seema.

Kafka transactions ek aur boundary hain. Consumer offset aur output topic ek transaction mein commit ho sakte hain. Us boundary ke andar effect ek baar hai. Bahar ka HTTP call us transaction mein nahi hai. Agar aap transaction ka naam lekar email ko bhi exactly once bol do, woh jhoot hai. Email do baar ja sakti hai. Bolo: Kafka ke andar, ya mere database ke unique key ke andar. Poori duniya nahi.

pay-9 pehli baar 100 lagta hai. Doosri baar ignore. Effect count 1.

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

**Expected output**

```output
apply pay-9 amount=100
duplicate pay-9 ignored
effect count=1
```

## 4. Exactly once honestly

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Exactly once honestly
subtitle: Jaise Paytm boundary ke bahar magic mat bol kar dikhaye
nodes: Inside | Key | Outside
captions: kafka txn | unique id | email
pill: ok | focus
step: 1. Inside | Inside Kafka transaction offset aur output topic ek saath ho sakte hain. | focus: 0
step: 2. Key | Key database mein same id doosri baar rok sakti hai. | focus: 1
step: 3. Outside | Outside email aur SMS is box mein nahi hain. | focus: 2
:::

### 4.1 Kahan sach hai

:::steps
title: Kahan sach hai
subtitle: Jaise Paytm aur Kahan sach hai
nodes: Inside | Key | Outside
captions: kafka txn | unique id | email
pill: ok | focus
step: 1. Inside | Inside Kafka transaction offset aur output topic ek saath ho sakte hain. | focus: 0
step: 2. Key | Key database mein same id doosri baar rok sakti hai. | focus: 1
step: 3. Outside | Outside email aur SMS is box mein nahi hain. | focus: 2
:::

Exactly once tab sach hai jab aap batao kis cheez ka ek baar. Kafka se padh kar Kafka mein likhna, transaction ke saath, us pipe ke andar ek baar ho sakta hai. Database mein unique payment id ek baar charge kar sakti hai, chahe message do baar aaye. Dono boundaries alag hain. Dono ko ek slide par exactly once likhna bina boundary ke interviewer ko yeh lagega ki aapne wire ko promise kar diya. Wire duplicate bhej sakti hai. Effect nahi badlega agar boundary sahi ho.

Hamare doosre program ki boundary RAM ka set hai. Woh process ki zindagi tak sach hai. Process mara, set gaya, doosri apply phir se 100 laga sakti hai. Isliye yeh demo exactly once of the effect inside one run hai. Production ka claim nahi. Interview mein yahi sentence bolo. Chhota sach bade jhoot se behtar hai.

### 4.2 Agla choice hai

:::steps
title: Agla choice hai
subtitle: Jaise Paytm aur Agla choice hai
nodes: Mode | Store | End
captions: crash | which db | log
pill: ok | focus
step: 1. Mode | Mode crash point se aata hai. | focus: 0
step: 2. Store | Store agle chapter mein SQL, document, Redis, ya log. | focus: 1
step: 3. End | End is delivery ka yahi hai ki magic nahi. | focus: 2
:::

Delivery chapter ka hisaab: commit pehle, loss. Process pehle, repeat. pay-9 do baar, effect ek, jab tak set zinda hai. Exactly once boundary ke bina slogan hai. Agla chapter store choose karega: balance ke liye table, menu ke liye document, session ke liye key, events ke liye log. Wahan bhi server nahi chalega. Yahan bhi nahi chala.

Interview mein teen modes ke crash point bolo, phir idempotency key, phir yeh ki email box ke bahar hai. Paytm jaisa system in modes ko alag flows par rakh sakta hai. Hum unka duplicate rate nahi likh rahe. 100 ek padhai ka amount hai. Effect count 1 usi run ka hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: At most once commits first. A crash can lose the message. | At most once pehle commit karta hai. Crash message kho sakta hai.
line: At least once processes first. A crash can repeat the message. | At least once pehle process karta hai. Crash message dohra sakta hai.
line: pay-9 applies once. The second time is ignored. | pay-9 ek baar lagta hai. Doosri baar ignore hota hai.
line: Exactly once needs a boundary. An email is outside that box. | Exactly once boundary maangta hai. Email us box ke bahar hai.
line: A new id on every retry will charge twice. | Har retry par nayi id do baar charge karegi.
line: This set lives in RAM. It is not a broker guarantee. | Yeh set RAM mein hai. Yeh broker ki guarantee nahi hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Crash point.** Teen cheezein alag hain. Log par message hai. Aapka effect hai, jaise balance. Group ka committed offset hai. Crash inke beech ho sakta hai. Aap teeno ko ek atomic box mein tab hi rakh sakte ho jab effect bhi usi system mein ho, jaise doosra Kafka topic. Bahar ka bank, email, ya SMS us box mein nahi aata. Isliye exactly once ka vakya adhoora hai jab tak aap boundary na bolo. Hamara pehla program sirf crash point bolta hai, balance nahi badalta.
- **2. At most once.** At most once tab choose karo jab duplicate nuksan zyada ho aur loss bardasht ho. Jaise ek metric count jo thoda kam ho to chalega, do baar ho to graph jhoot bole. Payment par yeh mode aksar galat hai, kyunki paisa chhoot jaana bura hai. Mode ko use case se jodo. Har topic par at least once mat chipkao, aur har topic par at most once bhi nahi. Paytm jaisa system alag flows ke liye alag mode rakh sakta hai. Hum unka flow nahi likh rahe.
- **3. At least once.** At least once payment jaisa kaam tab seh leta hai jab doosri baar safe ho. Warna do baar charge. Safe banane ka tarika idempotent effect hai: same id doosri baar ignore. Doosra program yahi karta hai. Pehli apply pay-9 amount 100. Doosri duplicate pay-9 ignored. Count 1. Set ne id yaad rakhi. Bina set ke doosri apply balance ko 200 bana deti. Woh bug hai. At least once bina idempotency ke sirf duplicate hai, safety nahi.
- **4. Exactly once honestly.** Exactly once tab sach hai jab aap batao kis cheez ka ek baar. Kafka se padh kar Kafka mein likhna, transaction ke saath, us pipe ke andar ek baar ho sakta hai. Database mein unique payment id ek baar charge kar sakti hai, chahe message do baar aaye. Dono boundaries alag hain. Dono ko ek slide par exactly once likhna bina boundary ke interviewer ko yeh lagega ki aapne wire ko promise kar diya. Wire duplicate bhej sakti hai. Effect nahi badlega agar boundary sahi ho.

## Practice Questions

1. Commit process se pehle ho aur crash ho to kya hota hai?

:::answer
**Jawab:** Message lost. Restart use skip karega. Yeh at most once hai.

1. Offset badal chuka hai.
2. Kaam nahi hua.
3. Retry us loop mein nahi hai.

**Edges:** Payment par yeh mode aksar galat hai.
:::

2. Process ke baad commit se pehle crash?

:::answer
**Jawab:** Message repeated. Kaam dubara hoga. Yeh at least once hai.

1. Offset purana hai.
2. Log par message abhi ho to replay hoga.
3. Retention mita de to yeh bhi kho sakta hai.

**Edges:** Bina idempotency ke do baar charge.
:::

3. pay-9 do baar par effect count kya hai?

:::answer
**Jawab:** 1. Doosri baar duplicate ignored.

1. Pehli apply amount 100.
2. Set id yaad rakhta hai.
3. RAM restart par khali ho sakta hai.

**Edges:** Har retry par naya id mat banao.
:::

4. Exactly once kahan sach hai?

:::answer
**Jawab:** Ek boundary mein: Kafka transaction ke andar, ya unique key ke andar.

1. Email us box mein nahi hai.
2. Wire duplicate bhej sakti hai.
3. Boundary bolo, slogan nahi.

**Edges:** Hamara set ek run tak sach hai.
:::

5. Auto commit kis mode ki taraf jhukta hai?

:::answer
**Jawab:** At most once, agar commit process se pehle ho jaaye.

1. Manual commit baad mein at least once ki taraf hai.
2. Tool ka naam result nahi hai.
3. Crash point dekho.

**Edges:** Producer retry alag end hai.
:::

6. Id operation ki kyun hai?

:::answer
**Jawab:** Same payment ki retry same id. Naya id do baar laga dega.

1. pay-9 ek operation hai.
2. Do payments do ids.
3. Producer aur consumer dono ko id pata honi chahiye.

**Edges:** User ka naam idempotency key nahi hai.
:::

## Assignment

Teen lines print karo: at most once par loss, at least once par repeat, exactly once par boundary. Phir pay-9 ko do baar apply karo, pehli baar 100, doosri ignore, count 1. Comment mein likho set RAM hai, restart par khali ho sakta hai, aur email is boundary mein nahi hai. Socket mat kholo.

## Q&A

:::qa
At most once aur at least once ka crash point kya hai?
---
At most once commit karta hai aur phir process se pehle gir sakta hai. Offset aage hai, kaam nahi hua, restart skip karega. Loss possible hai, duplicate us loop mein nahi.

At least once process karta hai aur commit se pehle gir sakta hai. Kaam ho chuka hai, offset purana hai, restart dubara karega. Duplicate possible hai. Retention message mita de to yeh bhi kho sakta hai.
:::

:::qa
Exactly once ko slogan kyun nahi banana?
---
Wire duplicate bhej sakti hai. Sach tab hai jab boundary ho. Kafka transaction ke andar read aur Kafka write ek baar ho sakte hain. Bahar ki email nahi.

Database ki unique payment id bhi ek boundary hai. Message do baar aaye, charge ek baar. Dono boundaries alag hain. Bina boundary ke exactly once jhoot hai.
:::

:::qa
pay-9 do baar kyun ek effect hai?
---
Set id ko pehli baar rakhta hai aur doosri baar add false hota hai. Print ignored. Count 1. Bina set ke balance 200 ho jaata.

Yeh RAM hai. Process mara to set gaya aur doosri apply phir lag sakti hai. Production mein unique key store mein honi chahiye. Demo ek run ka hai.
:::

:::qa
Id har retry par nayi kyun nahi?
---
Nayi id set ko lagti hai ki naya payment hai. Do baar charge ho jaayega. Same operation ki same id honi chahiye. Do alag payments do ids.

Producer aur consumer dono ko wahi id pata honi chahiye. Sirf consumer decide kare aur producer badle, to idempotency tut jaati hai.
:::

:::qa
Auto commit exactly once kyun nahi hai?
---
Timer offset badha sakta hai process ke beech mein. Crash uske baad message skip kar sakta hai. Yeh at most once ki taraf hai. Tool ka naam result nahi banata.

Manual commit process ke baad at least once ki taraf hai. Dono crash point se samjho. Dono ko exactly once mat likho.
:::

:::qa
Yeh delivery broker ka guarantee print kyun nahi hai?
---
Teen sentences aur ek set hain. Koi transaction API nahi chali. Comment concept-model hai. RAM ki boundary ek run ki hai.

Asli Kafka transaction aur database unique key alag boundaries hain. Email bahar hai. Company ka duplicate rate yahan nahi hai. 100 padhai ka amount hai.
:::

