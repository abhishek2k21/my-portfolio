---
title: File storage
slug: file-storage
section: system-design
description: 10_000_000 bytes aur 4_000_000 ka chunk teen chunks maangta hai. Char hashes mein se ek upload hota hai.
tags: [chunks, blob, delta]
template: concept
code: java
---

## Why it matters

Chhota edit poori file dubara bhej de to shared drive dheemi ho jaati hai, jabki badla sirf ek tukda hota hai. Interviewer ek drive ka design poochta hai. Yeh lesson hamara apna model hai, kisi company ka andar ka flow nahi. Asli job mein naam wali row aur bade bytes alag jagah rehte hain, kyunki row baar baar badalti hai aur bytes bade hote hain. Is lesson mein file 10_000_000 bytes hai aur chunk 4_000_000 hai, isliye teen chunks chahiye. Do chunks sirf 8_000_000 rakhte hain. Yeh kisi product ka naapa hua upload time nahi hai.

## Definition

File storage ek shared drive hai jismein ek file chunks mein banti hai, taaki chhota edit poori file dubara upload na kare. Metadata row owner, naam, chunk ids, aur version rakhti hai, aur woh row database mein rehti hai. Bytes blob storage mein rehte hain. Delta sync local hashes aur remote hashes compare karta hai, aur sirf alag chunk bhejta hai. Conflict tab hota hai jab do clients offline edit karke dono nayi version le aayein. Ek version ko chupke mat girao.

Photo album socho. Ek photo badli to poora album dobara nahi jaata. Sirf woh photo jaati hai, aur album ki list mein us photo ka naya number likha jaata hai. List chhoti hai. Photo badi hai. Dono ek rakhne ki jagah nahi hain.

Chhota example: 10_000_000 bytes aur 4_000_000 ka chunk teen chunks maangta hai, kyunki do chunks sirf 8_000_000 rakhte hain. Hashes 1, 2, 3, 4 aur 1, 9, 3, 4 mein ek jagah farq hai, isliye ek chunk jaata hai.

## How it works

### Teen chunks kyun

`ChunkCount` bytes ko 10000000 rakhta hai aur chunk ko 4000000. Print 3 hai. Formula `(bytes + chunk - 1) / chunk` hai. Dono int hain, isliye bhaag ka remainder gir jaata hai. Seedha 10000000 / 4000000 integer mein 2 deta hai, aur woh ginti adhoori hai, kyunki bacha hua hissa phir bhi ek chunk maangta hai. Chunk se ek kam jodne se adhoora aakhri tukda agle poore number mein chadh jaata hai. 10000000 + 4000000 - 1 barabar 13999999 hai. Use 4000000 se bhaago to 3 aata hai.

Do poore chunks 8_000_000 bytes rakhte hain. File 10_000_000 hai. Beech ka farq 2_000_000 hai, isliye teesra chunk chahiye. Teesra chunk is lesson mein poora 4_000_000 nahi hota. Woh bacha hua hissa hai. Chunk ka size lesson assumption hai. Size badloge to print badlega. Kisi drive ne yeh size naapa ho, aisa mat kaho. Number ko akela yaad mat rakho. Input bolo, phir formula bolo, phir print.

### Metadata row aur delta

Metadata chhoti row hai. Usmein owner, naam, chunk ids, aur version rehte hain. Row database mein isliye rehti hai kyunki aap naam se dhoondhte ho aur version aksar badalta hai. Bytes blob storage mein rehte hain, kyunki woh bade hain aur unhe id se rakhte aur laate ho. Read pehle row padhti hai. Phir chunk ids ke order mein blobs laati hai. Phir unhe jod kar file banati hai. Chhota edit ek chunk id badalta hai. Baaki ids wahi rehti hain. Poori list dubara nahi likhti.

Delta sync hashes compare karta hai. Hash bytes ka fingerprint hai, chhota nishaan, bytes khud nahi. Is lesson mein hash chhote int hain, asli lambi digest string nahi. Local 1, 2, 3, 4 hai. Remote 1, 9, 3, 4 hai. Doosri jagah 2 aur 9 alag hain. Pehli, teesri, aur chauthi jagah barabar hain. `DeltaChunks` changed ko 0 se shuru karta hai aur har alag pair pe 1 jodta hai. Print 1 hai. Client sirf badla hua chunk bhejta hai. Do jagah alag hoti to print 2 hota. File ke arrays mein ek hi jagah alag hai, isliye upload ek hai. Yeh hashes product ke asli fingerprints nahi hain. Yeh ginti dikhane ke liye hain.

### Conflict, queue, aur publish ka order

Do clients offline edit karte hain, aur dono ke paas nayi version hoti hai. Baad wali likhai rakh kar pehli ko chupke gira doge to ek insaan ka kaam mit jaata hai. Dono versions rakho, ya user se poochho kaun si rahe. Row ki version yahi dikhati hai ki dono ne ek hi purani version se shuru kiya tha aur dono nayi lekar aaye. Sirf "aakhri likhai jeetegi" mat chalao jab dono offline the.

Jo client offline hai, woh network ka intezaar karke screen nahi rokta. Woh badle hue chunks ki queue banata hai. Network wapas aaye to queue se wahi chunks bhejta hai, poori file nahi. Delta us waqt bhi lagta hai. Queue mein woh chunks hote hain jin ka hash remote se alag tha. Jo hash milta hai, use dubara nahi bhejte.

Metadata ki likhai aur blob ki likhai alag-alag fail ho sakti hain. Chunk id tab tak publish mat karo jab tak blob put safal na ho chuka ho. Pehle id likh doge aur put fail ho jaye, to reader aisi id maangta hai jiske bytes store mein nahi hain. Pehle blob put karo. Put safal ho, tab id row mein likho. Put ke baad row ki likhai fail ho to blob anath reh jaata hai. Anath blob kachra hai, use baad mein saaf kar sakte ho. Gayab bytes tooti file hain, reader use khol nahi pata. Isliye put pehle hai, publish baad mein hai.

:::diagram
title: Ek badla chunk upar jaata hai
caption: Client sirf badla hua chunk bhejta hai. Metadata row chunk ids rakhti hai, aur blob store bytes tab rakhta hai jab put safal ho chuka ho.
lane: client | metadata row | blob store
:::

| | metadata row | blob chunk |
| --- | --- | --- |
| Kya hai | Owner, naam, chunk ids, aur version | File ke raw bytes ka ek tukda |
| Size | Chhoti database row | Is lesson mein 4_000_000 bytes tak |
| Kaise badalta hai | Ek chunk id aur version badalte hain | Sirf badla hua chunk dubara likhta hai |
| Kab padhte ho | Pehle, file ke naam se | Row ke baad, chunk id ke order mein |
| Common pitfall | Put se pehle id publish karna | Ek edit pe poori file bhej dena |

Kaun sa chunoon? Dono chahiye, ek doosre ki jagah nahi. Naam, owner, aur version metadata row se aate hain. Bytes blob chunk se aate hain. Id tab likho jab blob put ho chuka ho. Row mein 10_000_000 bytes rakhne ki koshish mat karo, aur blob se version mat poochho.

## Example

Pehle chunk count. Phir delta. Guess: 3, phir 1.

```java ChunkCount.java run
public class ChunkCount {
    public static void main(String[] args) {
        // 10_000_000 bytes, chunks of 4_000_000, rounded up
        int bytes = 10000000;
        int chunk = 4000000;
        int chunks = (bytes + chunk - 1) / chunk;
        System.out.println(chunks);
    }
}
```

**Expected output**

```output
3
```

```java DeltaChunks.java run
public class DeltaChunks {
    public static void main(String[] args) {
        // upload only the chunk whose hash differs
        int[] local = {1, 2, 3, 4};
        int[] remote = {1, 9, 3, 4};
        int changed = 0;
        for (int i = 0; i < local.length; i++) if (local[i] != remote[i]) changed += 1;
        System.out.println(changed);
    }
}
```

**Expected output**

```output
1
```

`ChunkCount` pehli line ke baad bytes ko 10000000 set karti hai aur chunk ko 4000000. Agli line `(bytes + chunk - 1) / chunk` karti hai. 10000000 + 4000000 - 1 barabar 13999999 hai. Integer bhaag 4000000 se 3 deta hai, remainder girta hai. Print 3 hai. Do se guna karo to 8000000 banta hai, jo 10000000 se chhota hai, isliye 2 chunks kaafi nahi. `DeltaChunks` local aur remote arrays set karti hai, changed 0 se shuru hota hai. Index 0 pe 1 aur 1 barabar hain. Index 1 pe 2 aur 9 alag hain, changed 1 ho jaata hai. Index 2 pe 3 aur 3 barabar hain. Index 3 pe 4 aur 4 barabar hain. Print 1 hai. Ek hash alag tha, ek chunk jaayega.

Khud try karo. Remote hashes 1, 9, 8, 4 hon, yaani do jagah alag hon, to print kya hoga? File ab 1 print karti hai.

:::answer
2. Do positions alag hain, isliye changed 2 hota. File ke remote array mein sirf ek jagah alag hai, 2 aur 9, isliye print 1 hai. Chunk count 3 apni jagah rehta hai. Woh doosra program hai.
:::

## Common mistakes

- Ek chunk badla ho aur poori file dubara bhej dena.
- Blob put se pehle chunk id metadata mein publish kar dena.
- Do offline versions mein se ek ko chupke hata dena.
- 2 chunks ko 10_000_000 bytes ke liye kaafi maan lena. Woh sirf 8_000_000 rakhte hain.
- 3 aur 1 ko kisi drive product ka naapa hua number keh dena.

## Summary

- **Chunks.** 10_000_000 bytes aur 4_000_000 ka chunk 3 maangta hai, kyunki 2 sirf 8_000_000 rakhte hain.
- **Delta.** Hashes 1, 2, 3, 4 aur 1, 9, 3, 4 mein ek farq hai, isliye ek chunk upload hota hai.
- **Do stores.** Metadata row database mein rehti hai. Bytes blob storage mein rehte hain.
- **Conflict.** Offline client badle chunks queue karta hai, aur do nayi versions mein se ek ko chupke nahi girata.
- **Publish.** Chunk id tab likho jab blob put safal ho chuka ho, pehle nahi.

Agle chapter mein video streaming hai. File ka chunk ek blob hota hai. Video usi timeline ki kai renditions hoti hain, jo player ke liye chhote segments mein kati jaati hain.

## Practice

1. `ChunkCount` 3 kyun print karta hai, 2 kyun nahi?

:::answer
10000000 aur 4000000 pe ceiling formula 3 deta hai. Do chunks sirf 8000000 bytes rakhte hain, jo file se kam hai. Bacha hua hissa teesre chunk mein jaata hai. Yeh lesson assumption hai. Chunk size badlo to print badlega.
:::

2. `DeltaChunks` 1 kyun hai jab arrays mein char hashes hain?

:::answer
Char pairs mein se sirf doosra alag hai, 2 aur 9. Baaki 1, 3, aur 4 dono taraf same hain. Changed 0 se ek baar badhta hai. Do jagah farq hota to print 2 hota. File ke arrays mein ek hi farq hai.
:::

## Interview Q&A

:::qa
Chunk ki ginti 3 kaise nikalti hai?
---
File 10_000_000 bytes hai aur chunk 4_000_000 hai, dono lesson assumptions hain. Integer bhaag seedha 2 deti hai aur aakhri tukda gira deti hai. `(bytes + chunk - 1) / chunk` use upar round karti hai. 13999999 ko 4000000 se bhaagane pe 3 aata hai. Do chunks sirf 8_000_000 rakhte hain, isliye teesra zaroori hai. Input badloge to yeh 3 badlega. Ise kisi drive ke chunk size ka claim mat banao.
:::

:::qa
Delta sync poori file kyun nahi bhejta?
---
Har chunk ka hash uske bytes ka fingerprint hota hai. Local 1, 2, 3, 4 hai aur remote 1, 9, 3, 4 hai. Ek position alag hai, isliye `DeltaChunks` 1 print karta hai. Client sirf badla hua chunk bhejta hai. Baaki teen hashes milte hain, unke bytes dubara nahi jaate. Yeh chhote int asli digest nahi hain. Do positions alag hon to ginti 2 ho jaati hai.
:::

:::qa
Do offline edits pe kya karte ho?
---
Dono clients ke paas nayi version hai, kyunki dono ne ek hi purani version se shuru karke alag badlaav kiya. Ek ko chupke hata doge to uska kaam mit jaata hai. Dono versions rakho, ya user se poochho kaun si rahe. Offline client badle hue chunks queue mein rakhta hai aur network aane pe unhe bhejta hai. Poori file us queue mein nahi hoti.
:::

:::qa
Blob put aur metadata likhai alag kyun hain?
---
Dono alag calls hain, isliye ek safal ho sakti hai aur doosri fail. Chunk id tab publish karo jab blob put safal ho chuka ho. Ulta order reader ko aisi id deta hai jiske bytes maujood nahi. Put ke baad row fail ho to blob anath reh jaata hai, jo kachra hai. Gayab bytes tooti file hain. Put pehle rakho. Reader pehle metadata row padhta hai, phir ids se blobs.
:::
