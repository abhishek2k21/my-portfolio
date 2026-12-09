---
title: Search and web crawler
slug: search-crawler
section: system-design
description: Last fetch 10, delay 5, ab 12, isliye wait 3 seconds hai. Postings 2, 5, 5, 9 se unique docs 3 hain.
tags: [crawler, index, politeness]
template: concept
code: java
---

## Why it matters

Query ke waqt har page padhoge to jawab der se aayega, aur ek host ko bina ruke maaroge to woh tumhe rok dega. Interviewer ek web search ka design poochta hai. Yeh lesson hamara apna model hai, kisi search company ka andar nahi. Asli job mein crawler pages laata hai aur searcher query ka jawab deta hai, dono ek hi loop nahi hain. Is lesson mein last fetch second 10 pe hua, delay 5 hai, ab clock 12 hai, isliye abhi 3 second wait hai. Postings 2, 5, 5, 9 se unique docs 3 hain. Yeh kisi product ka naapa hua crawl delay nahi hai.

## Definition

Crawler pages fetch karta hai, aur searcher query ka jawab deta hai. URL frontier un addresses ki queue hai jinhe abhi fetch karna baaki hai. Politeness ka matlab hai ek host ko mat maaro: robots.txt batata hai kya fetch kar sakte ho, aur delay batata hai kitni der rukna hai. Dedup ka matlab hai jo URL pehle dekha ja chuka hai use dubara fetch mat karo. Inverted index ek word ko un documents se jodta hai jinmein woh word hai, taaki query pe har page scan na karna pade.

Kitaab ke aakhir ki shabd-suchi socho. Ek word dhundhne ke liye har page palatna nahi padta. Peeche ki list seedha page number bataati hai. Saamne ki to-do list woh addresses hain jahan abhi jaana baaki hai.

Chhota example: last fetch 10, delay 5, ab 12, wait 3. Postings 2, 5, 5, 9 chaar mentions hain aur 3 unique docs, kyunki 5 do baar aaya.

## How it works

### Frontier, politeness, aur dedup

Frontier queue hai. Fetcher usmein se ek address nikaalta hai aur page laata hai. Politeness ek host ko lagataar nahi maarti. robots.txt yeh kehta hai kaun sa path fetch ho sakta hai aur kaun sa nahi. Delay alag hai. Woh kehta hai agla fetch kitni der baad ho. `HostWait` last ko 10 rakhta hai, delay ko 5, aur now ko 12. Wait `last + delay - now` hai, yaani 10 + 5 - 12, jo 3 hai. Abhi 3 second rukna hai. Now 15 hota to wait 0 hota, fetch ab allowed hota. Now 16 pe yahi hisaab -1 deta hai. File negative ko guard nahi karti. Late clock negative print karegi. Asli crawler negative ko 0 maanta hai, matlab ab fetch kar sakte ho. Program woh guard nahi chalata. Print 3 hai kyunki now 12 hai.

Dedup frontier ko chhota rakhta hai. Jo URL pehle aa chuka hai, use queue mein dubara mat daalo. Warna wahi page do baar fetch hoga aur host ko do baar maara jaayega, politeness ke delay ke baad bhi. Dekha hua URL index mein pehle se hai ya frontier mein wait kar raha hai. Teesri copy kaam nahi aati.

### Inverted index

Query pe har page scan karna mehnga hai, kyunki pages ki ginti sawal se badi hoti hai. Inverted index word se documents tak jaata hai. Postings us word ki list hai. Is lesson mein postings 2, 5, 5, 9 hain. Chaar mentions hain. 5 do baar aaya, isliye unique docs 3 hain: 2, 5, aur 9. `DocHits` seen array banata hai jiski lambai 10 hai, docs 0 se shuru hota hai. Doc 2 pe seen khali hai, use bharo, docs 1. Doc 5 pe khali hai, docs 2. Doc 5 dubara aaya, seen bhara hai, skip. Doc 9 pe khali hai, docs 3. Print 3 hai. Array ki lambai 10 is lesson ki had hai. Id 10 ya usse badi is toy mein fit nahi hoti. Asli index aisi chhoti array nahi rakhta. Yahan ids 2, 5, aur 9 hain, sab 10 se neeche.

Scan aur index ka farq yahi hai. Scan har document kholta hai. Index seedha un documents pe jaata hai jinke ids postings mein hain. Query ka samay pages ki poori ginti se nahi, us word ki list se judta hai.

### Rank, jo production ranker nahi hai

Is lesson mein ranking unique-doc count hai. `DocHits` 3 print karta hai. Yeh poora score nahi hai. Asli rank baad mein term frequency aur doosre signals jodti hai. Yeh baat seedhi rakho. Is count ko production ranker mat kaho. Term frequency dekhti hai ki doc 5 mein word do baar aaya. Yeh program use ek hi doc maanta hai aur doosri mention chhod deta hai. Isliye 5 ki doosri posting ginti nahi badalti. Jo baad mein score banega, woh is 3 se aage jaayega. Abhi interview mein bolo: unique docs 3, mentions 4, score baaki hai.

Frontier fetch ke dauran chhuta hai. Inverted index query ke waqt chhuta hai. Dono ko ek list mat banao. Query ko frontier mein daalna page laane ka kaam hai, jawab dene ka nahi. Aur fetch ke dauran poora index dubara banana har page pe mehnga hai. Page aane pe uske words ki postings update hoti hain. Yeh update is chapter ke program mein nahi hai. Program ek word ki list ginata hai.

:::diagram
title: Frontier se index tak ka rasta
caption: Frontier addresses rakhta hai. Fetcher ek page laata hai. Robots check delay aur permission lagata hai, aur inverted index word ko documents se jodta hai.
lane: frontier | fetcher | robots check | inverted index
:::

| | frontier | inverted index |
| --- | --- | --- |
| Kya hai | Abhi fetch hone wali addresses ki queue | Word se documents tak ki map |
| Kya store karta hai | URLs jo dekhe nahi gaye | Postings, jaise 2, 5, 5, 9 |
| Kab chhute ho | Jab crawler agla page maange | Jab koi query poochhe |
| Cost | Host pe delay, yahan 3 second | Query pe poora scan nahi |
| Common pitfall | Ek host ko bina ruke maarna | Unique count ko poora rank kehna |

Kaun sa chunoon? Jab addresses abhi baaki hon, frontier. Jab koi insaan query likhe, inverted index. Query pe frontier mat gino, aur sawal ko frontier mein mat daalo. Unique-doc count is lesson ka rank hai, production score nahi.

## Example

Pehle wait. Phir unique docs. Guess: 3, phir 3.

```java HostWait.java run
public class HostWait {
    public static void main(String[] args) {
        // last fetch at 10, delay 5, clock is 12
        int last = 10;
        int delay = 5;
        int now = 12;
        int wait = last + delay - now;
        System.out.println(wait);
    }
}
```

**Expected output**

```output
3
```

```java DocHits.java run
public class DocHits {
    public static void main(String[] args) {
        // postings for one word, count unique document ids
        int[] postings = {2, 5, 5, 9};
        int[] seen = new int[10];
        int docs = 0;
        for (int doc : postings) {
            if (seen[doc] == 0) {
                seen[doc] = 1;
                docs += 1;
            }
        }
        System.out.println(docs);
    }
}
```

**Expected output**

```output
3
```

`HostWait` last 10, delay 5, aur now 12 set karti hai. Wait 10 + 5 - 12 hai, yaani 3. Print 3 hai. Negative ki guard is line mein nahi hai. `DocHits` postings 2, 5, 5, 9 rakhti hai aur seen ko 10 zeros se banati hai. Doc 2 pe seen khali hai, docs 1 ho jaata hai. Doc 5 pe khali hai, docs 2. Wahi 5 dubara aata hai, seen bhara hai, skip. Doc 9 pe khali hai, docs 3. Print 3 hai. Chaar mentions the, unique docs teen, kyunki 5 do baar aaya. Yeh 3 production rank nahi hai.

Khud try karo. now 16 ho to wait kya hoga, agar negative ko guard bhi karo? File 3 print karti hai, kyunki now 12 hai.

:::answer
Guard lagao to now 16 pe wait 0 hai, kyunki 10 + 5 - 16 barabar -1 hai aur negative ko 0 maan lete ho. File guard nahi karti. Late clock negative print karegi, now 16 pe -1. Asli crawler negative ko 0 maanta hai, matlab ab fetch ho sakta hai. File now 12 rakhti hai, isliye print 3 hai.
:::

## Common mistakes

- Ek host ko bina delay ke baar baar fetch karna.
- Dekha hua URL frontier mein dubara daal dena.
- Query pe har page scan karna, inverted index ki jagah.
- Unique-doc count ko production ranker keh dena. Yeh sirf 3 docs hain.
- Negative wait ko file ka theek print maan lena. File guard nahi karti.

## Summary

- **Wait.** Last fetch 10, delay 5, ab 12, isliye `HostWait` 3 print karta hai.
- **Politeness.** robots.txt permission kehta hai, aur delay agle fetch tak ka waqt kehta hai.
- **Dedup.** Jo URL pehle dekha ja chuka hai, use frontier mein dubara nahi daalte.
- **Index.** Postings 2, 5, 5, 9 chaar mentions hain aur 3 unique docs, print 3.
- **Rank.** Yeh unique-doc count hai. Term frequency aur baaki signals baad mein aate hain.

Agle chapter mein payment system hai. Search ek result ko do baar rank kar sakti hai aur user sirf duplicate dekhta hai. Payment do baar chale to user se do baar paise katte hain, isliye agla chapter ledger aur ek idempotency key rakhta hai.

## Practice

1. `HostWait` 3 kyun print karta hai?

:::answer
Last fetch second 10 pe hua, delay 5 hai, aur now 12 hai. 10 + 5 - 12 barabar 3 hai. Abhi 3 second rukna hai. Now 15 hota to 0 hota. File negative guard nahi karti, isliye late clock negative print karti hai. Asli crawler use 0 maanta hai.
:::

2. Postings chaar hain aur `DocHits` 3 kyun hai?

:::answer
2, 5, 5, aur 9 mein 5 do baar aaya. Unique docs 2, 5, aur 9 hain, ginti 3. Doosri 5 term frequency hai, aur yeh program use rank mein nahi jodta. Yeh production score nahi hai. Asli rank baad mein aur signals jodti hai.
:::

## Interview Q&A

:::qa
Politeness ka wait 3 second kyun hai?
---
Last fetch second 10 pe hua, delay 5 hai, aur clock 12 hai. `HostWait` 10 + 5 - 12 karta hai aur 3 print karta hai. Abhi us host ko nahi maarte. robots.txt alag se yeh kehta hai kaun sa path fetch ho sakta hai. Delay sirf allowed fetches ke beech ka waqt hai. Now 16 pe file -1 print karegi, kyunki guard nahi hai. Asli crawler negative ko 0 maanta hai. Yeh 5 lesson assumption hai.
:::

:::qa
Inverted index scan se alag kaise hai?
---
Scan har page kholta hai, query ke waqt. Inverted index word ko un documents se jodta hai jinmein word hai. Postings 2, 5, 5, 9 seedha un ids pe le jaati hain. Samay poori library se nahi, us list se judta hai. Frontier is kaam mein nahi aata. Frontier woh queue hai jisse crawler agla page laata hai. Query ko us queue mein mat daalo.
:::

:::qa
Mentions 4 hain aur unique docs 3 kyun?
---
Postings 2, 5, 5, 9 hain. Chaar numbers hain, aur 5 do baar aaya. `DocHits` pehli baar id ko seen mein likhta hai aur dubara skip karta hai. Print 3 hai: docs 2, 5, aur 9. Doosri 5 term frequency hai. Yeh lesson us frequency ko score mein nahi jodta. Isliye count 4 nahi, 3 hai. Array ki lambai 10 is toy ki had hai.
:::

:::qa
Yeh count production ranker kyun nahi hai?
---
Is lesson ka rank unique documents ki ginti hai, poora score nahi. Asli rank term frequency jodti hai, jaise doc 5 mein word do baar aaya, aur baad mein aur signals jodti hai. `DocHits` doosri mention ko nahi ginata. Interview mein seedha bolo: mentions 4, unique docs 3, score abhi nahi bana. Is 3 ko kisi search product ka ranker mat kaho. Yeh hamara model hai.
:::
