---
title: "Object and blob storage"
slug: object-storage
section: system-design
description: "25_000_000 bytes aur 8_000_000 ka part 4 parts maangta hai, aur second 150 pe presign ke 10 second bachte hain."
tags: ["object","blob","presign"]
template: concept
code: java
---

## Why it matters

Fresher fee ki receipt photo upload karta hai. File badi hai, aur account key browser mein nahi rakhni. Object store poori file ek object ki tarah rakhta hai. Beech ka ek byte khol kar badalna is design mein hota hi nahi. Presigned URL, jise presign bhi kehte hain, thodi der ki permission hai, taaki browser key ke bina upload ya download kar sake. Is lesson mein presign second 100 pe mili, TTL 60 hai, aur second 150 pe 10 second bache hain. Multipart badi file ko tukdon mein kaatta hai. 25_000_000 bytes aur 8_000_000 ka part 4 parts maangta hai, kyunki 3 parts sirf 24_000_000 rakhte hain. Interviewer poochta hai ki photo disk ki tarah edit kyun nahi hoti. Asli job mein receipt, notes ki PDF, aur profile photo isi store mein jaate hain. Yeh kisi app ka naapa hua bill nahi hai.

## Definition

Object ek blob aur uski metadata hai. Blob bytes ko kehte hain. Metadata key, size, content type, aur etag hai. Key woh naam hai jisse object dhundhte ho. Content type batata hai bytes kis tarah ki hain. Etag bytes ki pehchaan hai, taaki pata chale woh badli hain ya nahi. Beech ka byte nahi badalta. Poora naya object put hota hai. Presign ek temporary permission hai. Multipart badi file ko parts mein todta hai.

Lifaafe ko socho. Ek shabd badalna ho to poora lifafa badalte ho. Beech se kagaz ka ek akshar nahi mitate. Visitor slip shaam ko khatam ho jaati hai. Account ki chaabi visitor ke haath mein nahi dete.

Chhota example: 25_000_000 bytes, part 8_000_000. `PartCount` 4 print karta hai.

## How it works

### Poora object kyun, ek byte kyun nahi

Block disk sector deta hai. Aap byte 40 ko usi jagah badal sakte ho. File share path deta hai aur byte range bhi. Object store key deta hai. Get poora blob laata hai. Put poora naya blob rakhta hai. Beech ka edit is API ka kaam nahi, kyunki store ko blob phir bhi poora likhna padta. API woh bhram deti hi nahi. Same key pe naya put purane bytes ko poora replace karta hai. Etag badalta hai, kyunki bytes ki pehchaan badal gayi. Size bhi naye blob ka hai. Content type alag se metadata hai, jaise image/jpeg. Key wahi reh sakti hai. User ko naya naam yaad nahi karna padta.

Receipt ki photo pe ek kona kaatna ho to aap ek byte nahi bhejte. Aap nayi photo poori put karte ho. Purani photo us key pe nahi rehti. Yeh lossy edit nahi hai. Yeh replace hai. Version chahiye ho to nayi key rakho, jaise receipt-v2. Is lesson ka code version nahi ginta. Woh parts ginta hai.

### Presign second 160 pe kyun marti hai

Account key browser mein aa gayi to us key se koi bhi object padh ya likh sakta hai, jab tak aap key na badlo. Presign woh URL hai jisme store ne key, action, aur expiry sign kar diya. Browser us URL pe upload ya download karta hai. Account key uske paas nahi hoti. Is lesson mein URL second 100 pe mili. TTL, matlab time to live, 60 second hai. Marne ka second 100 + 60 = 160 hai. Second 150 pe `issued + ttl - now` 10 hai. `PresignLeft` 10 print karta hai. Second 160 pe left 0 hai, URL khatam. Second 161 pe left negative hai, store use reject karta hai. File 150 check karti hai, 161 nahi.

Chhota TTL isliye hai kyunki URL leak ho to woh jaldi band ho. Account key leak ho to band nahi hoti, jab tak aap use rotate na karo. Presign permission hai, chaabi nahi. Upload adhoora chhoot jaye aur 160 nikal jaye, to naya presign chahiye. Purana URL phir kaam nahi karta.

### Char parts kyun, teen kyun nahi

Multipart upload badi file ko parts mein kaatta hai. Har part alag se jaata hai. Ek part fail ho to poori file dubara nahi bhejni. Jo parts pahunch chuke, woh rehte hain. Saare parts aa jayein tab store unhe ek object banaata hai. Usse pehle user ko poori photo nahi milti.

Is lesson mein bytes 25_000_000 hain aur part 8_000_000 hai. Seedhi integer division 25_000_000 / 8_000_000 = 3 hai. Teen parts 24_000_000 rakhte hain. Bacha hua 1_000_000 abhi bhi ek part maangta hai. 3 galat hai. Code pehle `part - 1` jodta hai, phir divide karta hai: `(25000000 + 8000000 - 1) / 8000000`. Woh 32_999_999 / 8_000_000 hai, integer mein 4. `PartCount` 4 print karta hai. Yahi ceiling hai jo waves wale hisaab mein thi. Remainder ko giraane se chautha tukda gayab ho jaata.

16_000_000 bytes isi part size pe theek 2 parts hain, kyunki 2 * 8_000_000 = 16_000_000. File ke andar 25_000_000 likha hai, isliye file 4 hi print karti hai. Part size badlo to ginti badlegi. 4 ko kisi product ki upload setting mat kaho.

### Lifecycle, aur CDN blob cache karta hai

Purani receipt kam khulti hai. Lifecycle ek rule hai jo purane object ko colder tier pe le jaata hai. Tier storage ki class hai. Colder ka matlab sasta aur padhne mein dheema. Aap haath se copy nahi karte. Key rehti hai. Tier badalta hai. Padhne wala thodi der aur intezar karta hai, bill ghatta hai. Is lesson ne us bill ka number nahi diya. Rule yeh hai, rupaya nahi.

CDN blob ki copy user ke paas rakh sakta hai. Kai students ek hi receipt image maangte hain to origin tak har byte nahi jaata. Metadata object store mein rehti hai. Key, size, content type, aur etag ka source CDN nahi hai. CDN hit ka matlab yeh nahi ki store object bhool gaya. Etag badle to purani copy galat ho sakti hai. Cache key ko etag ya version se jodna padta hai, warna purani photo naya put ke baad bhi dikhti rahegi.

Jo cheez aap query karna chahte ho, jaise roll number 17 ki saari receipts, woh object store ka kaam nahi. Store key se get karta hai. List bhi mil sakti hai, lekin "jin receipts ka amount 500 se bada ho" wala sawal database ka hai. Blob yahin rehta hai. Metadata ki query agle chapter ka kaam hai.

:::diagram
title: Browser presign se blob rakhta hai
caption: Browser ko presigned URL milti hai, aur woh account key ke bina blob object store mein put karta hai.
lane: browser | presign | object store | blob
:::

| | block disk | file share | object store |
| --- | --- | --- | --- |
| Kya hai | Sectors, byte offset se | Path aur byte range | Key se poora blob, metadata ke saath |
| Bytes kaise badalte hain | Beech ka byte usi jagah badal sakta hai | Range likh sakte ho | Poora naya object put hota hai |
| Metadata | Kam, filesystem alag se rakhta hai | Naam aur size path pe | Key, size, content type, etag |
| Kab use karo | Database ka apna disk | Office ki shared folder | Receipt photo, PDF, badi file |
| Common pitfall | Ek sector ko object samajhna | Account key ko folder pe chhod dena | Beech ka byte edit karna, ya presign ko chaabi samajhna |

Kaun sa chunoon? Receipt photo aur PDF ke liye object store. Beech ka byte badalna ho to block disk ya file share. Presign browser ko do, account key mat do.


## Example

Pehle parts. Phir bacha hua time. Guess: 4, phir 10.

```java PartCount.java run
public class PartCount {
    public static void main(String[] args) {
        // 25_000_000 bytes, parts of 8_000_000, rounded up
        int bytes = 25000000;
        int part = 8000000;
        int parts = (bytes + part - 1) / part;
        System.out.println(parts);
    }
}
```

**Expected output**

```output
4
```

`bytes` 25000000 hai aur `part` 8000000 hai. Seedha `25000000 / 8000000` integer mein 3 hai, jo kam padta hai. Code `(25000000 + 8000000 - 1) / 8000000` karta hai. 32999999 / 8000000 integer mein 4 hai. `println` 4 likhta hai. Teen parts 24000000 rakhte hain. Bacha 1000000 chauthe part mein jaata hai.

```java PresignLeft.java run
public class PresignLeft {
    public static void main(String[] args) {
        // issued at second 100, TTL 60, checked at second 150
        int issued = 100;
        int ttl = 60;
        int now = 150;
        int left = issued + ttl - now;
        System.out.println(left);
    }
}
```

**Expected output**

```output
10
```

`issued` 100 hai, `ttl` 60 hai, `now` 150 hai. `100 + 60 - 150` 10 hai. URL second 160 pe khatam hoti hai. Check 150 pe hai, isliye 10 second bache hain. `println` 10 likhta hai. Code 160 ya 161 check nahi karta.

Khud try karo. 16_000_000 byte ki file isi part size pe kitne parts maangti hai?

:::answer
2. 16000000 / 8000000 theek 2 hai, remainder nahi bachta. File mein 25000000 likha hai, isliye `PartCount` 4 hi print karta hai. Bytes badlo tab print badlega.
:::


## Common mistakes

- Blob ke beech ka ek byte edit karna. Poora naya object put hota hai.
- Account key browser ko de dena. Presign temporary permission hai, chaabi nahi.
- Second 150 pe URL ko dead kehna. 10 second bache hain. Dead second 160 pe hoti hai.
- 3 parts bolna. Teen parts sirf 24_000_000 rakhte hain, chautha 1_000_000 leta hai.
- CDN ko metadata ka source maan lena. Blob cache ho sakta hai. Key, size, aur etag store mein rehte hain.

## Summary

- **Object.** Blob bytes hain, aur metadata key, size, content type, aur etag hai.
- **Replace.** Beech ka byte nahi badalta. Same key pe naya put poora object badalta hai.
- **Presign.** Second 100 pe mili, TTL 60, second 150 pe 10 second bache hain.
- **Parts.** 25_000_000 bytes aur 8_000_000 ka part 4 maangta hai, ceiling se.
- **Jagah.** CDN blob cache kar sakta hai. Query wali metadata database ka kaam hai.

Agla chapter SQL and NoSQL hai. Jo metadata aapko query karni hai woh database mein rehti hai. Blob object store mein rehta hai.

## Practice

1. `PartCount` 4 kyun print karta hai, 3 kyun nahi?

:::answer
25000000 / 8000000 integer mein 3 hai, lekin 3 parts sirf 24000000 rakhte hain. Bacha 1000000 chautha part maangta hai. Code `(bytes + part - 1) / part` se 4 nikalta hai. 16000000 isi part pe 2 hota, file phir bhi 4 print karti hai.
:::


2. Second 150 pe presign ke kitne second bache hain?

:::answer
10. Issued 100 hai, TTL 60 hai, khatam 160 pe hoti hai. 160 minus 150 = 10. `PresignLeft` yahi print karta hai. Second 161 pe left negative hota, aur URL reject hoti hai. File woh check nahi karti.
:::


## Interview Q&A

:::qa
Object ke beech ka ek byte kyun nahi badalta?
---
Object store key se poora blob rakhta hai. Put poori nayi bytes likhta hai. Beech ka edit store ko phir bhi poora blob likhata, isliye API woh rasta deti hi nahi. Same key pe naya put purane bytes ko replace karta hai aur etag badalta hai. Block disk sector badal sakta hai. Receipt photo ke liye object store hai, disk wala edit nahi.
:::


:::qa
Presign second 150 pe kitni der jeeti rehti hai?
---
URL second 100 pe mili aur TTL 60 hai, isliye woh second 160 pe marti hai. 160 minus 150 = 10. `PresignLeft` 10 print karta hai. Browser ke paas account key nahi hoti. Leak hui URL jaldi band ho, yahi chhote TTL ki wajah hai. Second 161 pe left negative hai aur store URL reject karta hai.
:::


:::qa
25_000_000 bytes 4 parts kyun maangte hain?
---
Part 8_000_000 bytes ka hai. Teen parts 24_000_000 rakhte hain, jo 25_000_000 se ek million kam hai. Seedhi integer division 3 deti hai aur bacha tukda gira deti hai. `(25000000 + 8000000 - 1) / 8000000` 4 deta hai. `PartCount` wahi print karta hai. Fail hua part dubara ja sakta hai, poori file nahi.
:::


:::qa
CDN pe blob rakhne ke baad metadata kahan rehti hai?
---
CDN blob ki copy user ke paas rakh sakta hai, taaki har download origin tak na jaye. Key, size, content type, aur etag object store mein rehte hain. CDN hit ka matlab yeh nahi ki store object bhool gaya. Etag badle to cache key bhi badalni chahiye. Roll number se saari receipts nikalna database ka sawal hai. Blob store mein rehta hai.
:::
