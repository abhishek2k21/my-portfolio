---
title: Pagination
slug: pagination
section: system-design
description: Offset 100000 aur page 20 milkar 100020 rows chhuate hain. Cursor sirf 20 padhta hai.
tags: [pagination, offset, cursor]
template: concept
code: java
---

## Why it matters

Gehri page pe app dheemi lagti hai, jabki screen pe sirf 20 rows dikhti hain. Interviewer poochta hai ki database ne kitni rows chhui, sirf itni nahi jitni user ne dekhin. Asli job mein fee list ka page 50 theek chalta hai, page 5000 nahi. Yeh lesson assumption hai: skip 100000, page 20. Offset un sabko padhta hai. Cursor agla key pakad kar sirf 20 padhta hai. Yeh kisi app ka naapa hua time nahi hai.

## Definition

Pagination ek badi list ko chhote tukdon mein kaatna hai. Offset kehta hai kitni rows chhodni hain. Cursor kehta hai pichhli row ka key kya tha, agla tukda wahin se shuru karo.

Library ki daftar socho. Offset bolta hai pehli ek lakh lines chhod kar padho. Clerk phir bhi un lines ko ungli se ginta hai. Cursor slip ka aakhri number likh leta hai aur seedha agle number se padhta hai.

Chhota example: offset 100000 aur size 20 ka yog 100020 hai. Cursor sirf 20 print karta hai.

## How it works

### Offset kyun dheema hai

Database `OFFSET 100000 LIMIT 20` ko aksar pehli 100020 rows tak jaana padta hai, phir 20 rakhni hoti hain. Jo chhodi gayi rows free nahi hotin. Index un tak pahuncha sakta hai, lekin kaam phir bhi un 100000 keys ka hai. `OffsetRows` yahi yog print karta hai: 100020. User ne 20 dekhe. Database ne 100020 chhue. Yahi farq interview mein bolna hai.

Page jitna aage, utna offset bada. Page 1 pe offset 0 hai, sirf 20. Page 5001 pe, size 20, offset 100000 hai. Isliye aakhri pages dheeme hote hain jabki pehla page tez rehta hai. Log isko "list kharab hai" kehte hain. List theek hai. Skip mehnga hai.

Stable order ke bina offset jhoot bhi bolta hai. Agar beech mein nayi row aa jaye, agla page ek row dohra sakta hai ya ek ko chhod sakta hai. Sort key unique hona chahiye, jaise id.

### Cursor

Cursor pichhli id yaad rakhta hai. Agla query `id > 100000` aur `LIMIT 20` hai, is lesson ki tarah. Padhi hui rows 20 hain, skip ki ginti nahi. `CursorRows` 20 print karta hai. Client ko agla cursor dena padta hai, warna woh pehle page pe atka rehta hai. Random page number, jaise seedha page 5000, cursor se mushkil hai kyunki beech ka key pata nahi. Offset woh jump de deta hai, mehnge daam pe.

:::diagram
title: Offset still walks the skipped rows
caption: The clerk counts one hundred thousand lines before the page of twenty. A cursor starts at the last slip number and reads only the next twenty.
lane: client | offset count | page of twenty
:::


Agar size 20 ho aur aap page number P chahte ho, offset `(P - 1) * 20` hai. P 1 pe offset 0 hai. P 5001 pe offset 100000 hai. Yahi 5001 is lesson ka deep page hai. Is hisaab ko user ki ginti mat kaho. Yeh sirf skip ka formula hai. Cursor pe P nahi hota. Wahan agla token hota hai, jo pichhli id hai. Dono ko UI pe "page 2" likh sakte ho, lekin cursor wala page 2 seedha nahi khulta agar user ne page 1 na dekha ho. Admin ko page number chahiye to offset chhota rakho. Feed ko infinite scroll do, cursor ke saath.

Dobara yog. Offset 100000 hai. Size 20 hai. Jod 100020 hai. Cursor 20 hai. Farq un rows ka hai jo screen pe nahi aatin. Page number P se offset `(P - 1) * 20` hai. P 5001 pe wahi 100000 milta hai. Is formula ko logo ki ginti mat banao. Yeh skip hai. Cursor pe page number nahi, pichhli id hai.

| | offset | cursor |
| --- | --- | --- |
| Kya hai | Kitni rows chhodni hain | Pichhli row ka key |
| Syntax | OFFSET 100000 LIMIT 20 | id bada ho us key se, LIMIT 20 |
| Kab use karo | Chhoti list, admin jo page number chahe | Lambi feed, agla tukda |
| Speed ya memory | 100020 rows chhui, is lesson mein | 20 rows |
| Common pitfall | Gehri page dheemi, nayi row se duplicate | Seedha page 5000 nahi khulta |

Index ho tab bhi offset ke keys ginne padte hain. Index sirf jump ko sasta karta hai, skip ko mitaata nahi. Isliye "index laga do" gehri page ka ilaj nahi hai. Ilaj cursor hai, ya offset ko chhota rakhna hai.

Kaun sa chunoon? Feed aur search pe cursor. Chhoti admin list pe offset, jahan page 10 se aage koi nahi jaata. 100020 ko production metric mat kaho. Inputs badlo to yog badlega.


## Example

Pehle offset. Phir cursor. Guess: 100020, phir 20.

```java OffsetRows.java run
public class OffsetRows {
    public static void main(String[] args) {
        // lesson assumption: skip 100000 rows, then return a page of 20
        int offset = 100000;
        int size = 20;
        System.out.println(offset + size);
    }
}
```

**Expected output**

```output
100020
```

```java CursorRows.java run
public class CursorRows {
    public static void main(String[] args) {
        // a cursor page reads only the page, not the skipped rows
        int size = 20;
        System.out.println(size);
    }
}
```

**Expected output**

```output
20
```


100000 plus 20 is 100020. Wahi rows database ko dekhni padti hain is lesson model mein. Cursor size print karta hai, 20, kyunki skip ki ginti uske bill mein nahi hai. Dono numbers assumptions hain. Agar page 50 ho aur offset 0 ho, offset bhi 50 hai. Mehngai tab dikhti hai jab skip bada ho.

Khud try karo. Offset 200000 aur size 20 ho to kitni rows chhuti hain?

:::answer
200020. 200000 plus 20. Cursor phir bhi 20 hi padhta, agar agla key ho. Gehrai badli, page ka size nahi.
:::


## Common mistakes

- Sirf 20 bolna aur 100000 chhupi rows bhoolna.
- 100020 ko kisi app ka measured time kehna.
- Bina unique sort ke offset use karna, phir duplicate rows dekhna.
- Feed pe offset rakhna jab log gehri page kholte hon.
- Cursor ke bina agla page maangna.
- Page 5000 ko cursor se seedha jump samajhna.

## Summary

- **Offset.** 100000 skip aur 20 page milkar 100020 rows chhuate hain.
- **Cursor.** Sirf 20 padhta hai, pichhli id ke baad se.
- **Order.** Sort key unique ho, warna offset row dohra sakta hai.
- **Jump.** Seedha page number offset deta hai, mehnge daam pe.
- **Assumption.** Skip badlo to 100020 badlega. Use yaad mat rakho.

## Practice

1. `OffsetRows` kya print karta hai?

:::answer
100020. Offset 100000 hai aur page 20 hai. Lesson model unka yog un rows ko kehta hai jo database chhuta hai. User sirf 20 dekhta hai.
:::


2. Feed pe cursor kyun behtar hai?

:::answer
Agla tukda pichhli id ke baad se 20 rows hai. Skip ki lambi ginti nahi hoti. Seedha page 5000 isse nahi milta. Wahan offset mehnga hai.
:::


## Interview Q&A

:::qa
OFFSET dheema kyun hota hai?
---
Database chhodi hui rows ko bhi dekhata hai. Is lesson mein OFFSET 100000 aur LIMIT 20 ka yog 100020 hai. User 20 dekhta hai. Cost un 100000 keys ki hai jo screen pe nahi aate. Page jitna aage, cost utni badi. Pehla page tez rehta hai, isliye bug gehri page pe dikhta hai.
:::


:::qa
Cursor kya yaad rakhta hai?
---
Pichhli row ka unique key, jaise id. Agla query us key ke baad ki 20 rows hai. CursorRows 20 print karta hai, skip nahi. Client ko naya cursor wapas dena padta hai. Bina uske woh pehle page pe atka rehta hai. Random page number is tarike se seedha nahi khulta.
:::


:::qa
Offset duplicate kab dikhata hai?
---
Jab beech mein nayi row aa jaye aur sort sirf time pe ho jo ek jaisa ho sake. Do rows ek hi timestamp pe hon to agla page ek ko dohra sakta hai ya chhod sakta hai. Unique id ke saath order stable rehta hai. Cursor bhi usi unique key pe chalna chahiye.
:::


:::qa
Admin screen pe offset kab theek hai?
---
Jab list chhoti ho aur koi page 10 se aage na jaaye. Tab skip chhota hai, 100020 wala dard nahi aata. Feed jahan log scroll karte hain, cursor rakho. Dono ko ek hi list pe milaane ki zaroorat nahi, lekin gehri public list pe offset chhod do.
:::

