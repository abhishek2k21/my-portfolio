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

Consumer message padh kar payment likhta hai, phir offset commit karta hai. Commit pehle ho aur process crash ho jaye to message kho jaata hai. Process pehle ho aur crash commit se pehle ho to message dohra sakta hai. Doosri baar wahi `pay-12` paise dubara nahi kaatne chahiye. Interviewer at most once, at least once, aur idempotent effect maangta hai. Asli job mein producer `acks=all` rakhta hai aur consumer `commitSync` kaam ke baad karta hai.

## Definition

Delivery ka matlab hai message ka effect kitni baar hota hai. At most once ka matlab hai commit pehle, isliye crash par message kho sakta hai aur dohra nahi. At least once ka matlab hai kaam pehle, isliye dohra sakta hai aur kho nahi. Idempotent effect ka matlab hai doosri delivery naya kaam nahi karti. English mein in teen ko at most once, at least once, aur idempotent kehte hain.

Chhota example: pehli delivery `pay-12` likhti hai. Doosri wahi id set mein milti hai aur ignore hoti hai.

## How it works

### Commit ka order

`enable.auto.commit=true` poll ke baad offset khud commit kar deta hai, kaam khatam hone se pehle. Crash us window mein message kho deta hai. Yeh at most once ki tarah behave karta hai. `enable.auto.commit=false` auto commit band karta hai. Aap payment likhte ho, phir `commitSync` chalate ho. Crash commit se pehle ho to broker wahi offset phir bhejta hai. Message dohra sakta hai. Kho nahi hota. Yeh at least once hai.

`acks=all` producer ko tab tak rokta hai jab tak replicas message likh na lein. `acks=0` producer ko jaldi chhod deta hai aur message broker tak pahunche bina kho sakta hai. Paise wale topic par `all` rakho.

### Doosri baar ignore

At least once duplicate laata hai. Consumer `pay-12` ko ek set mein ya table ki primary key mein yaad rakhta hai. Doosri delivery par key mil jaye to effect nahi hota. Pehli baar paise kat-te hain. Doosri baar method return kar jaata hai. Yahi idempotent effect hai. Broker exactly once ka wada tab bhi aapke database ke commit se juda hota hai. Sirf Kafka ke setting se database do baar nahi bachega.

Spring ki properties yahi do flags hain. `enable-auto-commit: false` aur `acks: all`. Java consumer `commitSync` tab call karta hai jab database likh chuka ho.

| | At most once | At least once | Idempotent effect |
| --- | --- | --- | --- |
| Kya hai | Commit pehle | Kaam pehle | Doosri baar koi naya kaam nahi |
| Syntax | auto commit true | `commitSync` kaam ke baad | payment id yaad rakho |
| Kab use karo | Loss theek ho | Loss theek na ho | Paise, stock |
| Speed ya memory | Kam wait | Duplicate ho sakta hai | Ek key ka store |
| Common pitfall | Payment kho dena | Do baar kaatna | Sirf Kafka setting par bharosa |

Kaun sa chunoon? Payment par at least once rakho aur id se doosri baar ignore karo.

`commitSync` ek batch ke baad theek hai jab saare records us batch ke likh chuke hon. Beech mein har record par commit karoge to broker par extra likhai hogi, lekin crash ka window chhota hoga. Shuruat mein batch ka ek commit kaafi hai. `poll` ka timeout 200 millisecond is sample mein hai. Production mein yeh number load se aata hai, yahan se copy mat karna jaise woh niyam ho. `seen` ko database ki unique key se badlo. Table `payments(id primary key)` par doosri insert fail hoti hai, aur wahi ignore hai. Kafka transaction aur database transaction ko ek saath jodna alag design hai. Is chapter ka wada itna hai: kaam pehle, commit baad mein, key se doosri baar rukna. Offset aur payment ek hi database transaction mein hon to crash ke baad dono saath laut-te hain. Woh design bada hai. Yahan order yaad rakho. Pehle ledger, phir offset. Ulta mat karo. Ulta order message kho deta hai.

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
