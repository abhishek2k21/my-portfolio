---
title: Notice feed
slug: notice-feed
section: sde-projects
description: Chhote hostel mein notice har member ki list mein copy hota hai, aur bade hostel mein notice ek baar save hota hai.
tags: [project, notice-feed]
template: guide
code: none
---

## Why it matters

Notice board pe ek post ko har member ki list mein copy karna tab theek hai jab group chhota ho. Hostel bada ho to wahi copy mehngi ho jaati hai. Ek notice bahut si rows ban jaati hai, aur ek likhai ruk jaati hai.

Chhote group ka tarika fanout hai. Fanout ka matlab hai notice ki ek copy har member ki inbox row mein likhna. Member apni list padhta hai. Use poore hostel ki notices mein se apni nahi chhantni padti.

Bade group ka tarika pull hai. Notice ek baar save hota hai. Har member agla page khud maangta hai. Page ka cursor last notice id hai jo member ne dekhi. Cursor ka matlab hai yahin tak main padh chuka hoon. Agla page us id ke baad ki notices hai.

Offset se gehra page mat lo. Offset ka matlab hai itni rows chhod kar aage padho. Beech mein nayi notice aa jaaye to page ki shuruaat hil jaati hai, aur gehra number dheere padhta hai.

Read cursor alag column hai. Use notice ki row mein mat gholo. Har member ka padha hua hissa alag hota hai.

MVP chhota group hai. Stretch bada group ka pull hai. Yeh aapke hostel ka board hai. Kisi company ke feed ke andar ka design yahan claim mat karo.

## Features

Is section mein pehle chhota group banta hai. Bada group tab aata hai jab fanout ka test pass ho.

| | MVP | stretch |
| --- | --- | --- |
| Kya | Chhota group fanout | Bada group pull |
| API | post notice, get feed | cursor page |
| Data | inbox rows | one notice plus cursor |
| Done | Har member ko ek row | Bada group ek write |

MVP tab khatam hai jab har member ki ek inbox row ban jaaye. Stretch tab khatam hai jab bada group ek notice likhe, har member ki copy nahi.

## Chapters

In links se feed ka hissa lo, company ki kahani nahi.

- [News feed](../../system-design/news-feed/)
- [Pagination](../../system-design/pagination/)
- [Indexes](../../sql/indexes/)
- [REST](../../spring/rest-controller/)
- [Queues](../../dsa/queue-deque/)

News feed se fanout aur pull ka farq lo. Chhote group mein copy. Bade group mein ek row aur padhne wala khud aata hai. Wahan jo company example ho, use apne hostel ka fact mat bana dena.

Pagination se cursor lo. Last id ke baad ki rows agla page hain. Offset ka gehra page yahan mat laao.

Indexes se woh column lo jis par feed query chalti hai. Inbox ke liye member id aur notice id. Pull ke liye group id aur notice id. Bina index ke har page poori table ghumegi.

REST se post aur get alag rakho. Page ka cursor query string mein aata hai, body mein nahi.

Queues se order yaad karo. Nayi notice purani ke peeche nahi aani chahiye. Order created time ya id ka hai, memory ki list ka nahi.

## Architecture

Diagram mein author notice likhta hai. Chhote hostel mein store har inbox mein copy karta hai. Bade hostel mein ek notice rehti hai, aur member agla page khinchta hai.

:::diagram
title: Copy or pull
caption: A small hostel copies the notice into each inbox. A large hostel stores one notice and each member pulls the next page.
lane: author | notice store | member inbox
:::

Author text aur group id bhejta hai. Store group ka size dekhta hai. Size aapke code ki constant se chhota ho to har member ki inbox row likhti hai. Constant se bada ho to sirf notice ki ek row likhti hai. Yeh constant aap choose karte ho aur comment mein likhte ho. Koi fixed universal number nahi hai.

Member feed maangta hai. Chhote group mein jawab uski inbox rows hain. Bade group mein jawab us group ki notices hain jo uske cursor ke baad aati hain. Dono shapes ek hi get se aa sakti hain, lekin andar ka query alag hai. Client ko page ka next cursor milta hai.

Read cursor member ki apni row pe hai. Notice ki row pe nahi. Do members ek hi notice ko alag time pe padh sakte hain.

## Data and API

`POST /notices` text aur group id leta hai. Author id notice pe likha jaata hai, body se aane wale kisi bhi naam pe bharosa mat karo jab aapke paas login ka user ho. MVP mein author id seedha bhej sakte ho, lekin column notice pe hi hai.

`GET /feed?cursor=` agla page deta hai. Cursor khali ho to pehla page. Cursor ho to us id ke baad ki notices. Page ka size chhota rakho aur use constant banao. Jawab mein notices aur agla cursor hota hai. Agla page na ho to cursor khali hota hai.

Chhote group ki tables yeh hain. Notice mein id, author id, group id, text, created time. Inbox mein member id aur notice id. Bade group mein inbox rows nahi banti. Read cursor alag table mein member id aur last notice id hai.

Cutoff code mein ek named constant hai. Comment mein likho ki is se chhota group fanout hai aur is se bada pull hai. Resume pe woh number tab aayega jab aapne use choose kiya ho. Yahan koi company ka number mat likho.

Ek chhota case chalao. Group mein Meera aur Arun hain. Aap notice post karte ho. Inbox mein do rows hoti hain. Meera feed bina cursor ke pehla page leti hai. Woh last id ko cursor bana kar dubara feed maangti hai. Doosra page pehli notice ko top pe nahi laata. Read cursor save ho to wahi notice dubara top pe nahi aati.

## Milestones

Har line tab sach hai jab aapne rows gin li hon.

1. Chhote group mein fanout. Ho gaya jab: har member ki ek inbox row ho.
2. Feed ka page. Ho gaya jab: cursor ke baad agla page aaye.
3. Read cursor. Ho gaya jab: wahi notice dubara top pe na aaye.

Pehle check mein do members pe ek post ke baad inbox rows do hon. Doosre check mein pehle page ka last id cursor ban kar doosra page de, aur pehli notice doosre page mein na ho. Teesre check mein read cursor save karo aur feed dubara lo. Padhi hui notice top pe na ho.

## Hints

Cursor ko last id banao. `offset` mein bada number mat chhodo. Nayi row beech mein aaye to offset wala page do notice chhod sakta hai ya ek notice do baar dikha sakta hai. Id ke baad wali query stable rehti hai jab id badhti ho.

Group size ka cutoff ek constant rakho. Har request pe magic number mat likho. Comment mein likho ki number aapne practice ke liye choose kiya hai. Baad mein badalna ho to ek jagah badlega.

Fanout ko ek transaction mein likho. Notice row aur saari inbox rows ek saath commit hon. Aadha fanout yeh dikhata hai ki kuch members ko notice mili aur kuch ko nahi.

Read cursor ko notice update mat banao. `last_read_id` member ki row pe ho. Notice ki row sab members mein same rehti hai.

Bade group ko MVP ke bina mat shuru karo. Pehle do members ki inbox sahi ho. Phir cutoff ke upar ek notice aur zero inbox rows check karo.

Index member id pe aur group id plus notice id pe rakho. Bina index ke feed theek dikhegi aur dheere hogi, lekin dheere hone ka number aap tab likhoge jab aapne khud naapa ho.

## Testing and deployment

Do members pe post ke baad do inbox rows. Cursor ke bina pehla page, usi order mein jis order mein notices bani. Cursor ke saath doosra page, bina pehli notice ke.

Ek member ka read doosre member ka page na badle. Read cursor alag hai.

Cutoff se bade group pe post ke baad notice rows ek hon aur inbox rows zero hon. Yeh stretch ka test hai. MVP pass hone se pehle ise fail mat maano.

Local pe ek database file rakho. Docker tab jab stretch mein padhne wale aur likhne wale alag process hon. Health check tab pass hai jab restart ke baad wahi notices aur wahi inbox rows dikhein. Memory ki feed restart pe khali ho jaati hai.

## Resume

Bracket tab bharo jab aapne apne run se gin liya ho. Cutoff woh number hai jo aapne constant mein choose kiya, koi bahar ka claim nahi.

- Hostel notice feed banaya. Chhote group mein fanout. `[your measured notices]` notices gaye.
- Feed cursor pagination use karta hai. Typical page `[your measured page size]` tha.
- Bade group ka stretch ek copy rakhta hai. Cutoff `[your chosen member cutoff]` members tha.

Pehli ginati post hui notices ki hai. Doosri us page size ki hai jo aapne constant mein rakha aur test mein dekha. Teesri woh cutoff hai jo aapne code mein likha. Inhe andaza mat banao.

## Interview Q&A

:::qa
Fanout kab use karte ho?
---
Fanout tab use hota hai jab group chhota ho. Har member ki ek inbox row likhi jaati hai, isliye member apni list seedha padh leta hai. Group bada ho to yeh copy har post pe bahut si rows banati hai. Cutoff aapke code ki constant hai, jise aapne khud choose kiya hai. Kisi company ka andar ka number yahan mat batao.
:::

:::qa
Pull kab use karte ho?
---
Pull tab use hota hai jab group cutoff se bada ho. Notice ek baar likhi jaati hai. Har member feed maangta hai aur cursor ke baad ka page leta hai. Inbox ki copy nahi banti. Isse ek post ek write rehti hai. Member ka padha hua hissa alag read cursor mein hai, notice ki row mein nahi.
:::

:::qa
Cursor kya hai, aur offset kyun nahi?
---
Cursor aakhri notice ki id hai jo is page pe gayi. Agla page us id ke baad ki rows hai. Offset itni rows chhod kar padhta hai. Beech mein nayi notice aa jaaye to offset wala page hil jaata hai, aur bahut bada offset dheere chalta hai. Id badhti rahe to cursor wali query wahi notices dobara top pe nahi laati.
:::

:::qa
Yeh kisi company ka feed kyun nahi hai?
---
Yeh aapke hostel ka notice board hai. Fanout aur pull do tarike hain jo aapne chhote aur bade group ke liye choose kiye. Inse yeh nahi pata chalta ki koi company apna feed andar se kaise rakhti hai. Interview mein apna cutoff, apna cursor, aur apni inbox row batao. Unka internal design mat bolo.
:::

## Pitfalls

- Har group pe fanout kar dena. Bada group ek post ko bahut si rows bana deta hai.
- Offset se gehra page nikalna. Nayi notice aate hi page hil jaata hai.
- Read cursor ko notice ki row mein ghol dena. Har member ka padha hua hissa alag hota hai.
- Kisi company ke feed ka internal design fact ki tarah bol dena. Yeh aapka hostel board hai.
- Aadha fanout commit kar dena. Kuch members ko notice milti hai aur kuch ko nahi.
