---
title: "Delivery teen tarah"
slug: kafka-delivery
section: nosql-kafka
description: "Commit pehle ho to message kho sakta hai. Kaam pehle ho to message dohra sakta hai. Doosri baar wahi payment id ignore hoti hai."
tags: ["kafka", "delivery", "commit", "idempotent"]
code: none
template: concept
---

## Why it matters

Consumer message padh kar payment likhta hai aur phir offset commit karta hai. Agar commit pehle ho jaaye aur process crash ho, to message kho jaata hai; aur agar kaam pehle ho aur commit se pehle crash aaye, to message dubara aa sakta hai—tab `pay-12` par paise dubara nahi katne chahiye. Interviews mein at-most-once, at-least-once, aur idempotent processing ke baare mein poocha jaata hai, aur asli kaam mein producer `acks=all` rakhta hai jabki consumer kaam poora hone ke baad hi `commitSync` call karta hai.

## Definition

Delivery ka matlab hai ki kisi message ka asar kitni baar hota hai. *At-most-once* mein commit pehle hota hai, isliye crash hone par message kho sakta hai par dubara nahi aata; *at-least-once* mein kaam pehle hota hai, isliye message khota nahi par repeat ho sakta hai; aur *idempotent* effect ka matlab hai ki doosri delivery par koi naya kaam nahi hota.

Chhote example se samjhein: pehli delivery `pay-12` ko likhti hai, jabki doosri delivery mein wahi ID pehle se milti hai aur ignore kar di jaati hai.

## How it works

### Commit ka order

`enable.auto.commit=true` rakhne par `poll` ke baad offset khud commit ho jaata hai, aksar kaam khatam hone se pehle—agar us beech crash ho to message kho jaata hai, jo at-most-once behavior hai. `enable.auto.commit=false` se auto-commit band ho jaata hai taaki aap pehle payment likhein aur phir `commitSync` chalayein. Agar `commitSync` se pehle crash hota hai, to broker restart par wahi offset dubara bhejta hai—yahi at-least-once hai, jahan message repeat ho sakta hai par khota nahi.

Producer side par `acks=all` tab tak wait karta hai jab tak leader aur replicas message likh na lein. Wahin `acks=0` producer ko turant chhod deta hai aur message broker tak pahunche bina kho sakta hai, isliye paise wale topic par hamesha `acks=all` rakhein.

### Doosri baar ignore

Kyunki at-least-once mein duplicates aa sakte hain, consumer `pay-12` jaisi IDs ko ek set ya database ki primary key mein yaad rakhta hai. Doosri delivery par jab wahi key milti hai to effect skip kar diya jaata hai—pehli baar payment charge hoti hai, aur doosri baar method bina kuch kiye return kar jaata hai. Yahi idempotency hai. Broker ka "exactly-once" wada bhi aapke database commit se juda hota hai; sirf Kafka ki setting database ko do baar likhne se nahi rok sakti.

Spring mein yeh dono flags `enable-auto-commit: false` aur `acks: all` hain, aur Java consumer database write safal hone ke baad `commitSync` call karta hai.

| | At most once | At least once | Idempotent effect |
| --- | --- | --- | --- |
| Kya hai | Commit pehle | Kaam pehle | Doosri baar koi naya kaam nahi |
| Syntax | auto commit true | `commitSync` kaam ke baad | payment id yaad rakho |
| Kab use karo | Loss theek ho | Loss theek na ho | Paise, stock |
| Speed ya memory | Kam wait | Duplicate ho sakta hai | Ek key ka store |
| Common pitfall | Payment kho dena | Do baar kaatna | Sirf Kafka setting par bharosa |

Kaun sa chunein? Payment par at-least-once rakhein aur payment ID se duplicate retries ko ignore karein.

Poore batch ke records likh jaane ke baad ek baar `commitSync` chalana theek rehta hai; har ek record par commit karne se broker par load badhta hai, halanki crash window chhota ho jaata hai. Yahan `poll` ka 200 ms timeout sirf sample ke liye hai—production mein yeh load ke hisaab se set hota hai. `seen` set ko database ki unique key jaise `payments(id primary key)` se badal dein, taaki doosri insert fail ho aur wahi duplicate ko rok de. Kafka aur database transaction ko ek saath jodna alag aur bhari design hai; is chapter ka niyam seedha hai: pehle ledger likhein, phir offset commit karein, aur key se duplicate rokein—ulta order message kho deta hai. Agar processing mein zyada time lage aur `max.poll.interval.ms` paar ho jaaye, to consumer group rebalance ho kar message doosre worker ko de sakta hai, isliye batches ko chhota rakhein.

## Example

Pehle socho: auto commit true ho aur process beech mein gire to message bachega ya nahi.

```yaml
spring:
  kafka:
    producer:
      acks: all
    consumer:
      enable-auto-commit: false
      group-id: billing
```

Consumer kaam ke baad commit karta hai.

```java
ConsumerRecords<String, String> records = consumer.poll(Duration.ofMillis(200));
for (ConsumerRecord<String, String> record : records) {
    String paymentId = record.key();
    if (seen.add(paymentId)) {
        ledger.charge(paymentId);
    }
}
consumer.commitSync();
```

Sample jab `pay-12` do baar aaye:

```output
charged pay-12
ignored pay-12
```

`seen.add` pehli baar true hai, isliye charge hota hai. Doosri baar false hai, isliye ignore hota hai. `commitSync` dono ke baad chalta hai. Crash charge ke baad aur commit se pehle ho to `pay-12` phir aayega aur `seen` use ignore karega, agar woh yaad database mein ho. Sirf process ki local set crash par mit jaati hai. Production mein id database ki primary key honi chahiye.

Khud try karo. `commitSync` ko `charge` se pehle rakh do aur process beech mein gire. Message ka kya hota hai?

:::answer
Offset commit ho chuka hai, kaam nahi hua. Broker woh message phir nahi bhejta. Payment kho jaata hai. Yahi at most once hai. Charge pehle karo, phir commitSync.
:::

## Common mistakes

- `enable.auto.commit=true` chhod dena jab payment likhna hai.
- `commitSync` ko kaam se pehle chala dena.
- Duplicate ko sirf memory ki set se rokna, jo crash par mit jaati hai.
- `acks=0` paise wale topic par rakhna.
- Kafka ki setting ko database ke do baar likhne ka ilaaj maan lena.

## Summary

- **At most once.** Commit pehle ho to crash message kho deta hai.
- **At least once.** `commitSync` kaam ke baad hai, isliye message dohra sakta hai.
- **acks.** `all` producer ko tab tak rokta hai jab tak replicas likh na lein.
- **Id.** `pay-12` doosri baar `seen` mein milta hai aur charge nahi hota.
- **Store.** Yaad database ki key honi chahiye, sirf process ki set nahi.

Agla chapter Store kaise chunen hai, jahan balance table mein jaata hai, menu document mein, session key mein, aur events log mein.

## Practice

1. `enable-auto-commit: false` aur `commitSync` loop ke baad hai. Crash charge ke baad ho. Message phir aata hai ya nahi?

:::answer
Aata hai. Offset abhi commit nahi hua, isliye broker wahi record phir bhejta hai. seen ya database ki key pay-12 ko pehchaan leti hai aur doosri charge nahi karti. Bina us key ke paise do baar katte.
:::

2. `acks=all` kya wait karta hai?

:::answer
Producer tab tak return nahi karta jab tak leader aur replicas message likh na lein. acks=0 producer ko turant chhod deta hai aur message broker tak pahunche bina kho sakta hai. Payment topic par all rakho.
:::

## Interview Q&A

:::qa
At most once aur at least once mein farak kya hai?
---
At most once commit pehle karta hai. Crash par message kho sakta hai aur dohra nahi. At least once kaam pehle karta hai aur commitSync baad mein. Crash par message phir aata hai. Kho nahi hota. Payment par doosra chuno, aur doosri delivery ko id se ignore karo.
:::

:::qa
enable.auto.commit false kyun hai?
---
True poll ke baad offset commit kar deta hai, charge se pehle. Crash us window mein payment kho deta hai. False aapko commitSync khud bulane deta hai, jab ledger likh chuka ho. Order yahi hai: charge, phir commit.
:::

:::qa
Idempotent effect kya hai?
---
Doosri delivery naya kaam nahi karti. pay-12 pehli baar charge hota hai. Doosri baar wahi key milti hai aur method return ho jaata hai. Yaad database ki primary key honi chahiye. Process ki local set crash par mit jaati hai aur doosri charge ko nahi rokti.
:::

:::qa
Kafka exactly once database ko kaise bachata hai?
---
Sirf acks aur commit se database do baar nahi bachte. Aap payment id ko ledger ki key banate ho. Doosri delivery us key par ruk jaati hai. Kafka ka transaction feature alag sawal hai. Effect ki key tab bhi aapke database mein honi chahiye.
:::
