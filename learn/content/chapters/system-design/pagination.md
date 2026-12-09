---
title: Pagination
slug: pagination
section: system-design
description: Offset 100000 aur page 20 milkar 100020 rows chhuate hain, aur cursor sirf 20 padhta hai.
tags: [pagination, offset, cursor]
template: concept
code: java
---

## Why it matters

Gehri page pe app dheemi lagti hai. Screen pe sirf 20 rows dikhti hain. Interviewer poochta hai database ne kitni rows chhui. Sirf itni nahi jitni user ne dekhin. Asli job mein chhoti admin list ka page 50 theek chalta hai. Page 5000 nahi chalta. Yeh lesson assumption hai. Skip 100000 hai. Page 20 hai. Offset un sabko padhta hai. Cursor agla key pakad kar sirf 20 padhta hai. Yeh kisi app ka naapa hua time nahi hai.

## Definition

Pagination ek lambi list ko chhote tukdon mein kaatna hai. Har screen pe sirf utni rows aati hain jitni user padh sake. Is lesson mein woh size 20 hai. Poori list ek saath mat bhejo.

Do tarike hain. Offset batata hai kitni rows chhodni hain. Cursor pichhli row ka key yaad rakhta hai. Agla tukda us key ke baad shuru hota hai.

Chhota hisaab yeh hai. Offset 100000 aur page 20 ka yog 100020 hai. User ne 20 dekhe. Offset wala database 100020 rows chhuta hai. Cursor sirf 20 padhta hai. Farq un rows ka hai jo screen pe nahi aatin. Yeh lesson assumption hai. Input badlo to yog badlega. 100020 ko yaad mat rakho.

## How it works

### Offset kyun dheema hai

Database `OFFSET 100000 LIMIT 20` ko aksar pehli 100020 rows tak jaana padta hai. Phir woh 20 rakhta hai. Jo chhodi gayi rows free nahi hotin. Index un tak pahuncha sakta hai. Kaam phir bhi un 100000 keys ka hai. `OffsetRows` yahi yog print karta hai. 100020. User ne 20 dekhe. Database ne 100020 chhue. Yahi farq interview mein bolna hai.

Page jitna aage, utna offset bada. Page 1 pe offset 0 hai. Sirf 20 rows. Page 5001 pe size 20 hai. Offset 100000 hai. Isliye aakhri pages dheeme hote hain. Pehla page tez rehta hai. Log kehte hain list kharab hai. List theek hai. Skip mehnga hai.

Agar size 20 ho aur aap page number P chahte ho, offset `(P - 1) * 20` hai. P 1 pe offset 0 hai. P 5001 pe offset 100000 hai. 5000 guna 20 hai 100000. Yahi 5001 is lesson ka deep page hai. Is hisaab ko user ki ginti mat kaho. Yeh sirf skip ka formula hai.

Stable order ke bina offset jhoot bhi bolta hai. Agar beech mein nayi row aa jaye, agla page ek row dohra sakta hai. Ya ek ko chhod sakta hai. Sort key unique hona chahiye. Jaise id. Time akela kaafi nahi jab do rows ek hi pal pe hon.

Index ho tab bhi offset ke keys ginne padte hain. Index sirf jump ko sasta karta hai. Skip ko mitaata nahi. Isliye index laga dena gehri page ka ilaj nahi hai. Ilaj cursor hai. Ya offset ko chhota rakhna hai.

### Cursor

Cursor pichhli id yaad rakhta hai. Agla query `id` us key se bada, aur `LIMIT 20`, is lesson ki tarah. Padhi hui rows 20 hain. Skip ki ginti nahi. `CursorRows` 20 print karta hai. Client ko agla cursor dena padta hai. Warna woh pehle page pe atka rehta hai.

Random page number, jaise seedha page 5000, cursor se mushkil hai. Beech ka key pata nahi. Offset woh jump de deta hai. Mehngi keemat pe. Cursor pe page number P nahi hota. Wahan agla token hota hai. Woh pichhli id hai. Dono ko UI pe page 2 likh sakte ho. Cursor wala page 2 seedha nahi khulta agar user ne page 1 na dekha ho.

:::diagram
title: Offset still walks the skipped rows
caption: The clerk counts one hundred thousand lines before the page of twenty. A cursor starts at the last slip number and reads only the next twenty.
lane: client | offset count | page of twenty
:::

Admin ko page number chahiye to offset chhota rakho. Page 10 se aage koi na jaaye to skip chhota rehta hai. 100020 wala dard nahi aata. Feed ko agla tukda do, cursor ke saath. Lambi public list pe offset chhod do.

Dobara yog. Offset 100000 hai. Size 20 hai. Jod 100020 hai. Cursor 20 hai. Farq un rows ka hai jo screen pe nahi aatin. Page number P se offset `(P - 1) * 20` hai. P 5001 pe wahi 100000 milta hai. Is formula ko logo ki ginti mat banao. Yeh skip hai.

| | offset | cursor |
| --- | --- | --- |
| Kya hai | Kitni rows chhodni hain | Pichhli row ka key |
| Syntax | OFFSET 100000 LIMIT 20 | id bada ho us key se, LIMIT 20 |
| Kab use karo | Chhoti list, admin jo page number chahe | Lambi feed, agla tukda |
| Speed ya memory | 100020 rows chhui, is lesson mein | 20 rows |
| Common pitfall | Gehri page dheemi, nayi row se duplicate | Seedha page 5000 nahi khulta |

Kaun sa chunoon? Feed aur search pe cursor. Chhoti admin list pe offset, jahan page 10 se aage koi nahi jaata. Page 50 us chhoti list pe theek ho sakta hai. Page 5000 nahi. 100020 ko production metric mat kaho. Inputs badlo to yog badlega.

## Example

Pehle offset. Phir cursor. Guess 100020 hai, phir 20.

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

100000 plus 20 hai 100020. Wahi rows database ko dekhni padti hain is lesson model mein. Cursor size print karta hai. 20. Skip ki ginti uske bill mein nahi hai. Dono numbers assumptions hain. Agar page 50 ho aur offset 0 ho, offset wala yog bhi 50 hai. Mehngai tab dikhti hai jab skip bada ho. Page 1 pe offset 0 hai. Sirf 20. Page 5001 pe skip 100000 hai. Yog 100020 hai.

Khud try karo. Offset 200000 aur size 20 ho to kitni rows chhuti hain?

:::answer
200020. 200000 plus 20. Cursor phir bhi 20 hi padhta, agar agla key ho. Gehrai badli. Page ka size nahi badla.
:::

## Common mistakes

- Sirf 20 bolna aur 100000 chhupi rows bhoolna. User 20 dekhta hai. Offset 100020 chhuta hai.
- 100020 ko kisi app ka measured time kehna. Woh lesson ka yog hai.
- Bina unique sort ke offset use karna, phir duplicate rows dekhna. Id unique honi chahiye.
- Feed pe offset rakhna jab log gehri page kholte hon. Page 5000 mehnga hai.
- Cursor ke bina agla page maangna. Client pehle page pe atak jaata hai.
- Page 5000 ko cursor se seedha jump samajhna. Beech ka key pata nahi hota.

## Summary

- Offset 100000 skip aur page 20 milkar 100020 rows chhuate hain. User sirf 20 dekhta hai.
- Cursor sirf 20 padhta hai, pichhli id ke baad se. Skip ki lambi ginti uske bill mein nahi hai.
- Sort key unique ho, jaise id, warna offset nayi row se ek line dohra sakta hai ya chhod sakta hai.
- Seedha page number offset deta hai. Page 5001 pe offset 100000 hai. Yeh jump mehnga hai.
- Skip badlo to 100020 badlega. 200000 plus 20 hai 200020. Use yaad mat rakho.

Agla chapter batayega ki kaun sa fact kis row pe rehta hai, aur click count redirect ki row pe kyun nahi hona chahiye.

## Practice

1. `OffsetRows` kya print karta hai?

:::answer
100020. Offset 100000 hai aur page 20 hai. Lesson model unka yog un rows ko kehta hai jo database chhuta hai. User sirf 20 dekhta hai.
:::

2. Feed pe cursor kyun sahi hai?

:::answer
Agla tukda pichhli id ke baad se 20 rows hai. Skip ki lambi ginti nahi hoti. Seedha page 5000 isse nahi milta. Wahan offset mehnga hai, kyunki 100000 keys chhup kar bhi ginni padti hain.
:::

## Interview Q&A

:::qa
OFFSET dheema kyun hota hai?
---
Database chhodi hui rows ko bhi dekhata hai. Is lesson mein OFFSET 100000 aur LIMIT 20 ka yog 100020 hai. User 20 dekhta hai. Cost un 100000 keys ki hai jo screen pe nahi aate. Page jitna aage, cost utni badi. Pehla page tez rehta hai, isliye bug gehri page pe dikhta hai. Page 1 pe offset 0 hai.
:::

:::qa
Cursor kya yaad rakhta hai?
---
Pichhli row ka unique key, jaise id. Agla query us key ke baad ki 20 rows hai. CursorRows 20 print karta hai, skip nahi. Client ko naya cursor wapas dena padta hai. Bina uske woh pehle page pe atka rehta hai. Random page number is tarike se seedha nahi khulta. Page 5000 ke liye beech ka key chahiye.
:::

:::qa
Offset duplicate kab dikhata hai?
---
Jab beech mein nayi row aa jaye aur sort sirf time pe ho jo ek jaisa ho sake. Do rows ek hi timestamp pe hon to agla page ek ko dohra sakta hai ya chhod sakta hai. Unique id ke saath order stable rehta hai. Cursor bhi usi unique key pe chalna chahiye. Bina uske agla tukda hilta hai.
:::

:::qa
Admin screen pe offset kab theek hai?
---
Jab list chhoti ho aur koi page 10 se aage na jaaye. Page 50 us chhoti list pe theek ho sakta hai. Tab skip chhota hai, 100020 wala dard nahi aata. Feed jahan log scroll karte hain, cursor rakho. Page 5000 public list pe offset se mat kholo. Gehri public list pe offset chhod do.
:::
