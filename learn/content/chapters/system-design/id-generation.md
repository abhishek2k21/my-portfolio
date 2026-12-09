---
title: ID generation
slug: id-generation
section: system-design
description: Fixed time 1000, node 3, aur sequence 7 se yeh Snowflake-style id 1024055 banti hai, bina clock call ke.
tags: [snowflake, uuid, ids]
template: concept
code: java
---

## Why it matters

Ek database ka auto-increment doosre writer pe nahi tikta. Dono apna 1 de dete hain. Random UUID takrata nahi, lekin time se sort nahi hota. Interviewer teeno maangta hai, aur yeh bhi ki id mein time upar kyun baithta hai. Asli job mein do boxes ek saath ids dete hain, aur aap clock ko har run pe nahi puchhte is lesson mein. Fixed time 1000, node 3, sequence 7, shift ke baad program 1024055 print karta hai. Baad wala fixed time pehle wale se bada hai, print 1. Yeh kisi company ka naapa hua id nahi hai.

## Definition

ID generator woh value deta hai jo takraye nahi. Auto-increment ek counter se number maangta hai. UUID random value kheenchta hai. Is Snowflake-style id mein fixed time, node, aur sequence ko shift karke ek long banaya jaata hai.

Ticket ki khidki socho. Ek roll auto-increment hai. Random coat-check UUID hai. Minute, khidki ka number, aur us minute ki ginti milakar jo stamp banta hai, woh yeh lesson ki id hai.

Chhota example: time 1000, node 3, sequence 7, print 1024055.

## How it works

### Lesson ka layout

`SnowflakeId` time 1000, node 3, sequence 7 rakhta hai. Id `(time << 10) | (node << 4) | seq` hai. 1000 ko 10 se left shift karo to 1000 * 1024 = 1024000. Node 3 ko 4 se shift karo to 3 * 16 = 48. Sequence 7 neeche baithta hai. 1024000, 48, aur 7 ke bits is chhote input pe ek doosre pe nahi chadhte, isliye OR wahi hai jo jod hai: 1024000 + 48 + 7 = 1024055. Program wahi print karta hai.

Yeh kisi public generator ki bit width ka claim nahi hai. Twitter jaisa 41, 10, 12 yahan nahi likha. Yahan time 10 bits se shift hai, node 4 se, sequence neeche. Itna isliye taaki number haath se jaata hai aur print stable rehta hai. Aap in widths ko product ka format mat kehna.

Clock call nahi hai. `currentTimeMillis` is file mein nahi hai. Time fixed 1000 hai. Agar aap wall clock puchte to id har millisecond badalti aur chapter ek output nahi dikha pata. Comment yahi kehta hai: fixed time, node, and sequence, no clock call. Interview mein bhi yahi bolo. Fixed inputs, phir shift.

### Time order

`TimeOrder` pehle wala id `(1000 << 10) | 7` banata hai, yaani 1024000 + 7 = 1024007. Baad wala `(1001 << 10) | 1` hai, yaani 1001 * 1024 = 1025024, usme 1, kul 1025025. 1024007 < 1025025, isliye program 1 print karta hai. 0 hota agar pehla bada hota.

Dekho sequence: pehle wale ke paas 7 hai, baad wale ke paas 1. Phir bhi baad wala bada hai, kyunki time high bits mein hai. Shift 10 itna chauda hai ki sequence ka 7 time ke 1 ko nahi hara pata. Yahi wajah hai time ko upar rakhne ki. Neeche rakhoge to sequence order ko ulta kar dega. Is lesson ne yahi sabit kiya, ek chhote compare se, print 1.

Node 3 ka matlab hai yeh generator node 3 hai. Doosra node doosra number le, warna same time aur same sequence pe dono ek hi id bana denge. Sequence ek node ke ek time tick ke andar badhti hai. Yeh program sequence 7 ek baar use karta hai. Agla id isi tick pe 8 hota, bits neeche, time same. Tick badle, time badle, high bits badlen.

### Teeno ka faisla

Auto-increment ordered hota hai aur ek writer maangta hai. Do databases apna counter alag chalayein to dono 1 de dete hain. Gap theek hain, lekin merge nahi. UUID coordinator nahi maangta, takrata kam hai, time order nahi deta. Index mein random key idhar udhar likhti hai. Snowflake-style is lesson mein time se sort hota hai, node se alag rehta hai, aur clock ko call nahi karta.

Kaun sa chunoon? Ek database, ek writer, chhoti list, to auto-increment kaafi hai. Koi order nahi chahiye, sirf unique, to UUID. Kai nodes, aur baad ki id pehle se badi dikhni chahiye, to yeh shift wala id, fixed time se samajh kar, clock ko chapter ke bahar rakh kar. 1024055 ko yaad mat rakho. Time 1001 hota to high bits badal jaate. Lesson ka result is input ka hai.


| | auto-increment | UUID | Snowflake-style |
| --- | --- | --- | --- |
| Order | Ek counter ke hisaab se | Random, time order nahi | Time high bits mein, baad wala bada |
| Writer | Ek jagah ka counter | Coordinator nahi | Node 3 apna hissa likhta hai |
| Is lesson mein | Yahan print nahi | Yahan print nahi | 1024055, order check 1 |
| Clock | Database ki ginti | Clock ki zaroorat nahi | currentTimeMillis call nahi, time 1000 |
| Galati | Do databases dono 1 de dete hain | Index random bikhar jaata hai | Do nodes ek hi node number le lein |

1024055 aur 1 ko company ka id sample mat kehna. Dono is file ke fixed inputs ka hisaab hain. Node badlo, sequence badlo, time badlo, print badlega. Clock call mat jodna, warna output is chapter se alag ho jaayega.


## Example

Pehle id. Phir order. Guess: 1024055, phir 1.

```java SnowflakeId.java run
public class SnowflakeId {
    public static void main(String[] args) {
        // fixed time, node, and sequence. no clock call
        long time = 1000L;
        long node = 3L;
        long seq = 7L;
        long id = (time << 10) | (node << 4) | seq;
        System.out.println(id);
    }
}
```

**Expected output**

```output
1024055
```

```java TimeOrder.java run
public class TimeOrder {
    public static void main(String[] args) {
        // a later fixed time sorts after an earlier one
        long earlier = (1000L << 10) | 7L;
        long later = (1001L << 10) | 1L;
        System.out.println(earlier < later ? 1 : 0);
    }
}
```

**Expected output**

```output
1
```

`SnowflakeId` 1000 ko 10 shift karke 1024000 banata hai, node 3 ko 4 shift karke 48, sequence 7 jodta hai. 1024000 + 48 + 7 = 1024055. OR yahan jod jaisa hai kyunki bits alag hain. `TimeOrder` time 1000 aur time 1001 ko compare karta hai. Baad wale ka sequence sirf 1 hai, pehle ka 7 hai, phir bhi baad wala bada hai. Print 1 hai, matlab earlier < later sach hai. Dono programs clock nahi puchte. Time likha hua number hai.

Aap 1024055 ko formula ki jagah yaad rakhoge to agla input galat ho jaayega. Formula yaad rakho: time upar, node beech, sequence neeche, clock call nahi.


## Common mistakes

- `currentTimeMillis` call kar dena, taaki print har run badal jaaye.
- 1024055 ko kisi company ka real snowflake sample keh dena.
- In shift widths ko kisi public format ki bit width keh dena.
- UUID se time order maang lena.
- Do nodes ko ek hi node number de dena, taaki id takraye.
- Sequence ko time se upar rakh dena, taaki baad ki id chhoti padhe.

## Summary

- **Layout.** Time 10 se shift, node 4 se, sequence neeche. Print 1024055 hai.
- **Inputs.** Fixed time 1000, node 3, sequence 7. Clock call nahi hai.
- **Order.** Baad wala time 1001, sequence 1 ke saath bhi, pehle se bada hai. Print 1.
- **UUID.** Unique ho sakta hai, time se sort nahi hota. Auto-increment ek writer maangta hai.
- **Assumption.** 1024055 is input ka hisaab hai. Time badlo to id badlegi.

## Practice

1. `SnowflakeId` kya print karta hai, aur number kaise banta hai?

:::answer
1024055. Time 1000 shift 10 se 1024000 hai, node 3 shift 4 se 48 hai, sequence 7 hai. 1024000 + 48 + 7 = 1024055. Clock call nahi hai. Yeh kisi product ka sample id nahi hai.
:::

2. Baad wala time chhote sequence ke saath bhi pehle se bada kyun hai?

:::answer
Kyunki time high bits mein hai. `TimeOrder` earlier ko 1000 se aur later ko 1001 se banata hai. Later ka sequence 1 hai, earlier ka 7, phir bhi earlier < later sach hai, print 1. Sequence time ke shift ko nahi hara pata.
:::

## Interview Q&A

:::qa
Auto-increment, UUID, aur is Snowflake-style id mein farq kya hai?
---
Auto-increment ek counter se ordered number deta hai. Do databases alag chalein to dono 1 de dete hain. UUID bina coordinator ke unique ho sakta hai, lekin random hone se time order nahi milta aur index bikhar sakta hai. Is lesson ki id time ko high bits mein rakhti hai, node 3 aur sequence 7 ko neeche, aur 1024055 print karti hai. Baad wala fixed time pehle se bada sort hota hai. Clock call nahi hai.
:::

:::qa
1024055 banta kaise hai?
---
Time 1000 ko 10 se left shift karo, 1024000. Node 3 ko 4 se shift karo, 48. Sequence 7 neeche hai. In bits mein overlap nahi hai, isliye OR jod jaisa hai: 1024000 + 48 + 7 = 1024055. `SnowflakeId` yahi print karta hai. Widths is chapter ke hain, kisi public format ke claim nahi. Time 1001 karoge to high bits badal jayenge aur purana 1024055 galat ho jaayega.
:::

:::qa
currentTimeMillis kyun nahi?
---
Isliye ki output stable rahe. Wall clock har millisecond badalti hai, to id badalti hai aur chapter ek print nahi dikha sakta. File time ko 1000 aur order wale program mein 1000 aur 1001 likhti hai. Comment kehta hai no clock call. Asli generator clock padhega, lekin uski bit width aur uska epoch yahan claim nahi hai. Lesson fixed numbers se shift aur order dikhata hai.
:::

:::qa
Baad ki id pehle se chhoti kab padhegi?
---
Jab time high bits mein na ho, ya do nodes ek hi node number le lein aur sequence ulat jaaye. `TimeOrder` dikhata hai ki time 1001, sequence 1 ke saath, time 1000 sequence 7 se bada hai, print 1. Sequence ka 7 time ke ek step ko nahi haraata, kyunki shift 10 chauda hai. Node same ho aur time aur sequence same hon to id takrati hai. Node alag rakho.
:::
