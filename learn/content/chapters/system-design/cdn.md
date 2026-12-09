---
title: "Content delivery network"
slug: cdn
section: system-design
description: "Paanch lookups mein se do phir bhi origin tak jaati hain. 200 KB file ke chhe edge hits 1200 KB bachat hain."
tags: ["cdn","edge","origin"]
code: java
---

## Why it matters

Badi file tab slow hoti hai jab har byte ek door machine se aata hai. CDN ka matlab yeh hai ki files ki copies user ke paas rakhi jaati hain, taaki bytes ko chhota raasta mile. Us nazdeek ki copy ko edge kehte hain. Jis machine pe asli file rehti hai usko origin kehte hain. Hit ka matlab yeh hai ki edge pe file pehle se hai, isliye origin request nahi dekhta. Miss ka matlab yeh hai ki edge pe file nahi hai, isliye request origin tak jaati hai, aur edge agle user ke liye response store karta hai. Asli job mein public image edge se aa sakti hai, aur jis page pe ek user ka naam ho woh shared copy pe nahi jaana chahiye.

## Definition

CDN copies of files hain jo user ke paas rakhi jaati hain, taaki bytes ko chhota raasta mile. Yahi poora idea hai. English naam content delivery network hai, aur log ise CDN kehte hain. Edge un nazdeek ki copies mein se ek hai. Origin source hai. Database ke paas wala cache wahi hit aur miss idea hai. Copy ki jagah alag hai.

Is lesson mein misses paanch flags se ginti jaati hain. Flags yeh hain: true, true, false, true, false. Unmein se do false hain, isliye origin count 2 hai. Baaki teen edge hits hain, aur origin un teen ke liye kuch nahi dekhta. `CdnOrigin` wahi 2 print karta hai.

Bachi hui bytes doosri joori se aati hain. Ek file 200 KB hai. Edge uski 8 requests mein se 6 serve karta hai. `CdnSaved` 200 ko 6 se guna karta hai aur 1200 print karta hai. Woh 1200 is lesson mein woh kilobytes hain jo origin ne nahi bheje. Yeh un do inputs ka product hai. File size badlo to 1200 bhi badlega.

Edge key tab badalni chahiye jab bytes badlein. Jo cookie HTML badle, uska matlab hai ek shared object ek viewer ka page doosre viewer ko dikha dega. Public image ek key share kar sakti hai. Jo page har logged-in user ke liye alag ho, woh shared key chhod de. Invalidation ka matlab yeh hai ki edges ko purani copy drop karne ko kaha jaaye. Kai edges file rakhti hain, isliye delete us delete se dheema hota hai jo app ke paas ek cache mein hota hai.

Yahan dubara nikalne wale prints 2 aur 1200 hain. Yaad kiya hua 7, ya 75, ya 140, kisi aur input ka hai. Jo loop paanch writes mana kare woh chhota check hai. Woh poore cluster ki picture ke liye kamzor hai.

## Example

Brute ka matlab pehli seedhi koshish hai: ek bada origin, aur ummeed ki woh har user ko sambhal lega. Better ka matlab yeh hai ki user ke paas copy rakho, aur ek kami phir bhi reh jaati hai, jaise personal page ke liye ek shared key, ya aisa delete jo har sheher tak nahi pahuncha. Optimal ka matlab diagram aur dono programs hain, aur ek aisa number jo aap lesson inputs se dubara nikaal sako.

:::diagram
title: The edge answers a hit
caption: If the edge has a copy, the origin sees no request. A miss goes to the origin, and then the edge stores the response.
lane: browser | edge cache | origin
:::

Paanch edge flags. False flag phir bhi origin tak jaata hai. Print batata hai kitne jaate hain.

```java CdnOrigin.java run
public class CdnOrigin {
    public static void main(String[] args) {
        // a false edge flag means the request still goes to the origin
        boolean[] edgeHasFile = {true, true, false, true, false};
        int origin = 0;
        for (boolean hit : edgeHasFile) if (!hit) origin++;
        System.out.println(origin);
    }
}
```

**Expected output**

```output
2
```

Lesson file 200 KB hai. Edge unmein se 6 of 8 serve karta hai. Print woh kilobytes hain jo origin ne nahi bheje.

```java CdnSaved.java run
public class CdnSaved {
    public static void main(String[] args) {
        // lesson assumption: one image is 200 KB and the edge serves 6 of 8
        int fileKb = 200;
        int edgeHits = 6;
        System.out.println(fileKb * edgeHits);
    }
}
```

**Expected output**

```output
1200
```

Design us order mein bolo jise sunne wala check kar sake. Requirement pehle aati hai. Jo user origin se door hai usko public file bina har baar origin ka wait kiye milni chahiye. Jo page user ke saath badle woh wait kar sakta hai, kyunki shared edge key do viewers ko mila degi. Estimate uske baad aata hai, unit ke saath. Paanch lookups. Do misses. 200 KB ki file. 8 mein se 6 edge hits. Requests ki ginti aur kilobytes ka size alag units hain, isliye dono factors ka naam lene ke baad hi guna karo.

Diagram high-level shape hai. Browser poochta hai. Edge hit ka jawab deta hai. Miss origin tak jaati hai, aur edge phir response store karta hai. Edge box pe ungli rakho aur bolo yeh copy rakhta hai. Origin wali arrow pe ungli rakho aur bolo yeh sirf miss le jaati hai.

Deep dive woh program hai jo build chalati hai. `CdnOrigin` paanch flags pe chalta hai aur 2 print karta hai. `CdnSaved` 1200 print karta hai, kyunki 200 guna 6 se 1200 banta hai. Agar sunne wala file ka size badle, purane 1200 ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samajh liya.

Trade-off woh nuksan hai jo fayde ke saath aata hai. Edge shared public bytes ke liye tez hai. Wahi edge us page ke liye aukha hai jo har logged-in user ke liye alag ho. Invalidation kai copies tak jaati hai, isliye kuch users purane bytes tab tak paate rehte hain jab tak har edge unhe drop na kare. Yahin ruko. Vendor ka naam 2 ya 1200 ko zyada asal nahi banata.

## Dry run

Flags ko order mein padho: true, true, false, true, false. Pehla true edge hit hai. Doosra true edge hit hai. Pehla false miss hai, isliye origin count 1 ho jaata hai. Agla true edge hit hai. Aakhri false miss hai, isliye origin count 2 ho jaata hai. 2 print karo. Phir lesson file ko lesson hits se guna karo. 200 guna 6 se 1200 banta hai. 1200 print karo. 200 kilobytes hain. 6 edge hits ki ginti hai, aur file ke comment mein yeh 6 of 8 likha hai. Dono prints ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Personalized page ko ek shared edge object se bhejna.
- Edge hit ko origin traffic ginnna. Origin ne sirf do misses dekhe.
- 1200 ko naapa hua bill kehna. Yeh is lesson mein 200 guna 6 hai.
- Yeh expect karna ki edge delete har sheher se usi pal gayab ho jaaye.
- 7, ya 75, ya 140, yaad karke un flags pe wahi print bol dena.

## Summary

- CDN files ki copies user ke paas rakhta hai, taaki bytes ko chhota raasta mile. Origin source rehta hai.
- Paanch lesson lookups mein se do miss hoti hain aur origin tak jaati hain. Print 2 hai.
- 200 KB file ke chhe hits 1200 KB print karte hain jo origin ne nahi bheje. File comment mein yeh 6 of 8 hain.
- Shared public bytes edge pe fit hain. Jo page har user pe badle usko apni key chahiye, warna shared edge chhod do.
- Edge invalidation kai copies tak jaati hai, isliye woh ek local delete se dheemi hoti hai.

Agla chapter cache patterns hai: copy kaun bharta hai, aur kya hota hai jab kai callers ek hi key pe saath miss karen.

## Practice

1. CdnOrigin kya print karta hai?

:::answer
2. Paanch edge flags mein se do false hain, isliye woh do requests origin tak jaati hain. Teen true flags edge pe serve hote hain.
:::

2. CdnSaved kya print karta hai?

:::answer
1200. Lesson file 200 KB hai aur edge use 6 baar serve karta hai. 200 guna 6 se 1200 banta hai. File comment kehta hai ki yeh 6 of 8 hain.
:::

3. Ek edge key kya share nahi karni chahiye?

:::answer
Woh response jo user ke saath badle, jaise woh page jisme us user ka naam ho. Ek key ek viewer ke bytes doosre viewer ko dikha degi.
:::

4. Agar lesson ki file 100 KB ho jaaye aur edge phir bhi 6 hits serve kare, to product kya bolo?

:::answer
600. 100 guna 6 se 600 banta hai. Disk pe program phir bhi 1200 print karta hai, kyunki file ab bhi 200 set karti hai. Input badle to dubara hisaab karo.
:::

## Interview Q&A

:::qa
CDN app cache se kaise alag hai?
---
Dono copies hain. CDN ki copy user ke paas baithti hai, isliye bytes ko chhota raasta milta hai. App cache database ke paas baithta hai. Kisi bhi copy pe miss source tak jaata hai. Is lesson mein CDN ka source origin hai, aur paanch flags mein se do wahi miss hain. Un misses ka print 2 hai.
:::

:::qa
Origin count 2 kyun hai?
---
Boolean list true, true, false, true, false hai. Do values false hain. Har false ek miss hai, isliye request origin tak jaati hai. Teen true values edge pe serve hoti hain, aur origin unke liye kuch nahi dekhta. `CdnOrigin` falses ginta hai aur 2 print karta hai.
:::

:::qa
200 aur 6 kahan se aate hain?
---
Yeh lesson assumptions hain. Ek image 200 KB hai, aur edge uski 8 requests mein se 6 serve karta hai. Program sirf un do inputs ko guna karta hai aur 1200 print karta hai. Alag file size 1200 ko badal deti hai. 1200 un kilobytes ko ginta hai jo origin ne is lesson mein nahi bheje.
:::

:::qa
Personalized HTML kharab edge object kyun hai?
---
Ek shared key ek user ka page doosre user ko dikha degi. Key ko un bytes ke saath badalna chahiye jo badalte hain. Jo cookie HTML badle woh aisa hi change hai. Public image ek key rakh sakti hai, kyunki bytes har viewer ke liye same hain. Agar page bytes share nahi kar sakta, to shared edge chhod do.
:::

:::qa
Edge invalidation dheemi kyun hai?
---
Kai edges file rakhti hain. Delete ko un tak pahunchna hota hai. Jab tak woh na ho, kuch users purane bytes paate rehte hain. App ke paas ek cache ka delete usi ek jagah khatam hota hai. Edge invalidation isliye dheemi hai kyunki copy kai sheheron mein hai. 200 KB ki file size is wajah se nahi badli.
:::

:::qa
Agar koi is lesson ke liye 7, ya 75, ya 140, bole to kya kaho?
---
Inputs poochho. Yeh lesson origin misses ke liye 2 print karta hai aur 200 guna 6 ke liye 1200. Yaad kiya hua 7, ya 75, ya 140, kisi aur assumption ka hai. Jo loop paanch writes mana kare woh chhota check hai, aur yeh edge aur origin ki kamzor picture hai. Flags se aur 200 aur 6 se dubara hisaab karo.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
