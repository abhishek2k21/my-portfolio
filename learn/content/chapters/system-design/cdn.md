---
title: "Content delivery network"
slug: cdn
section: system-design
description: "Paanch lookups mein se do phir bhi origin tak jaati hain. 200 KB file ke chhe edge hits 1200 KB bachat hain."
tags: ["cdn","edge","origin"]
code: java
---

## Why it matters

Jo user origin se door hai woh badi file ke har byte ka wait karta hai. CDN us user ke paas edge pe copy rakhta hai. Hit wahi se serve hota hai. Miss phir bhi origin tak jaata hai, aur edge agle user ke liye response store karta hai. Yeh wahi hit aur miss idea hai jo cache ka hai, copy database ke paas ki jagah network edge pe. Personalized HTML ek shared edge key ke liye kharab fit hai. Public image achha fit hai.

## Definition

CdnOrigin paanch booleans pe chalta hai. Do false hain, isliye origin count 2 hai. Baaki teen edge hits hain aur origin kuch nahi dekhta. CdnSaved 200 KB ke lesson size ko 6 edge hits se guna karta hai aur 1200 print karta hai. Woh 1200 is lesson mein woh kilobytes hain jo origin ne nahi bheje, kisi vendor ka bill nahi. Edge key tab badalni chahiye jab bytes badlein. Jo cookie HTML badle uska matlab hai edge ko har viewer ke liye ek object reuse nahi karna chahiye. Edge pe invalidation app ke paas ek cache ke delete se dheemi hoti hai, kyunki kai edges copy rakhti hain.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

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

Lesson file 200 KB hai. Edge unmein se 6 serve karta hai. Print woh kilobytes hain jo origin ne nahi bheje.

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

Requirements: door user ko public file bina har baar origin ka wait kiye milni chahiye. Estimate: paanch lookups, do misses, 200 KB file, chhe hits. High-level design: browser, edge, origin. Deep dive: origin 2 print karta hai. Bachi kilobytes 1200 print hoti hain. Trade-off: edge shared bytes ke liye tez hai aur us page ke liye aukha hai jo har logged-in user ke liye alag ho.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

Flags true, true, false, true, false. Falses gino: 2. 2 print karo. Phir 200 guna 6 hai 1200. 1200 print karo. 200 aur 6 lesson assumptions hain. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Personalized page ko ek shared edge object se bhejna.
- Edge hit ko origin traffic ginnna. Origin ne sirf misses dekhe.
- 1200 ko naapa hua bill kehna. Yeh is lesson mein 200 guna 6 hai.
- Yeh expect karna ki edge delete har sheher se usi pal gayab ho jaaye.

## Summary

- CDN edge pe cache hai. Origin source hai.
- Paanch lesson lookups mein se do miss hoti hain aur origin tak jaati hain. Print 2 hai.
- 200 KB file ke chhe hits 1200 KB print karte hain jo origin ne nahi bheje.
- Shared public bytes edge pe fit hain. Jo page har user pe badle woh nahi.
- Edge invalidation kai copies tak jaati hai, isliye woh ek local delete nahi hai.

## Practice

1. CdnOrigin kya print karta hai?

:::answer
2. Paanch edge flags mein se do false hain, isliye woh requests origin tak jaati hain.
:::

2. CdnSaved kya print karta hai?

:::answer
1200. Lesson file 200 KB hai aur edge use 6 baar serve karta hai.
:::

3. Ek edge key kya share nahi karni chahiye?

:::answer
Woh response jo user ke saath badle, jaise woh page jisme us user ka naam ho.
:::

## Interview Q&A

:::qa
CDN app cache se kaise alag hai?
---
Dono copies hain. CDN ki copy user ke paas baithti hai. App cache database ke paas baithta hai. Kisi bhi pe miss source tak jaata hai.
:::

:::qa
Origin count 2 kyun hai?
---
Boolean list mein do false hain. Har false ek miss hai. Trues edge pe serve hote hain.
:::

:::qa
200 aur 6 kahan se aate hain?
---
Woh lesson assumptions hain. Program sirf unhe guna karta hai. Alag file size 1200 ko badal deta hai.
:::

:::qa
Personalized HTML kharab edge object kyun hai?
---
Ek key ek user ka page doosre user ko dikha degi. Key ko un bytes ke saath badalna chahiye jo badalte hain, ya page shared edge ko chhod de.
:::

:::qa
Edge invalidation dheemi kyun hai?
---
Kai edges file rakhti hain. Delete ko un tak pahunchna hota hai. Jab tak woh na ho, kuch users purane bytes paate rehte hain.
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
