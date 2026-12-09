---
title: News feed
slug: news-feed
section: system-design
description: 200 followers pe 200 timeline rows likhti hain, aur cutoff ke baad post ek baar store hokar pull hoti hai.
tags: [fanout, timeline, pull]
template: concept
code: java
---

## Why it matters

Nayi post followers tak pahunche, yeh feed ka kaam hai. Har follower ki timeline mein row likh doge to likhai followers ke barabar hoti hai. Cutoff se bade author pe wahi tarika bahut mahanga ho jaata hai. Asli job mein chhota author aur bada author ek jaise store nahi hote. Interviewer fanout-on-write aur fanout-on-read maangta hai. Yeh lesson mein 200 followers ka matlab 200 rows hai, aur cutoff ke baad store 1 hai.

## Definition

Fanout on write ka matlab hai post ke waqt har follower ki timeline mein ek row likhna. Fanout on read ka matlab hai post ko ek baar rakhna, aur reader ke aane pe use kheenchna. Yahi do raste news feed ke hain.

Chhota author write path pe rehta hai. Cutoff se aage wala author pull path pe jaata hai. Ek post pe dono raste mat chalao. Timeline mein copy do bar aa jaayegi.

Chhota example yeh hai. `SmallFanout` 200 print karta hai. `CelebrityPull` 1 print karta hai. 200 rows hain. 1 store hai. Yeh kisi asli feed ka andar nahi hai.

## How it works

### Chhota author, write pe fanout

`SmallFanout` followers ko 200 rakhta hai aur 200 print karta hai. Is lesson mein har follower ki timeline ko ek row milti hai. Isliye likhai bhi 200 hai. Read sasti padti hai. Timeline pehle se ek list hai. Reader aata hai. Apni list padhta hai. Kaam khatam. Mehnat post ke waqt ho chuki hoti hai.

Likhai followers ke saath badhti hai. 200 abhi chhota input hai. Aap ise company ki follower ginti mat samajhna. Followers 50 hote to rows 50 hotin. Program wahi number chhapta hai jo variable mein hai. Baat yeh hai ki write path pe cost followers ke barabar hai. Is assumption mein ek row prati follower hai.

Duplicate ka darr yeh hai. Ek hi post write pe bhi jaaye aur read pe bhi khinchi jaaye to timeline mein do baar dikhegi. Chhote author pe aap pull wala rasta band rakhte ho. Sirf rows rehti hain.

### Cutoff ke baad pull

Koi author cutoff se aage hai to har follower ki row likhna mehnga ho jaata hai. `CelebrityPull` writes ko 1 rakhta hai aur 1 print karta hai. Post ek baar store hoti hai. Reader apni timeline padhta hai. Cutoff se bade authors ki taazi posts alag se kheench kar milata hai. Write 1 rehti hai. Read zyada kaam karti hai.

Cutoff ek lesson choice hai. Kisi product ki naapi hui follower limit nahi. Is chapter mein 200 wala author ab bhi write path pe hai. Celebrity wala program alag se 1 chhapta hai. Aap 200 ko cutoff mat bana lena jab tak lesson yeh na kahe. Dono program do alag cases hain. Ek chhote fanout ka hai. Ek pull ka hai.

Merge time se hota hai. Apni timeline ki rows aur kheenchi hui celebrity posts ko ek page mein lagao. Sort key unique ho, warna ek post do jagah se aa kar dohrayegi. Isliye cutoff ke baad us author ki post ko fanout mat karo. Sirf pull. Warna 1 write ke saath saath 200 rows bhi ban jayengi. Design dono ke nuksan le lega.

### Kya claim nahi

Yeh kisi chal rahi feed ka andar nahi hai. Na koi product ka cutoff. Na uski cache. Na uska fanout worker. Interview mein bolo: chhota author write pe fanout, bada author read pe pull, cutoff ek assumption. Andar ka nakshe mat banao. Jo program chhapta hai, wahi number hai. 200 rows, ya 1 store.

Read mahangi tab hoti hai jab bahut saare celebrity har page pe khinchne padenge. Write mahangi tab hoti hai jab fanout bahut saare followers pe chalega. Hybrid isi liye hai. Ek hi tarika dono authors pe nahi baithta. 200 aur 1 ko yaad isliye rakho kyunki woh is lesson ke do cases hain. Kisi dashboard ke points nahi. Followers 40 hote to rows 40 hotin. Rule wahi rehta hai.

:::diagram
title: Chhota fanout rows likhta hai
caption: Do sau followers ki timeline mein ek ek row likhti hai. Cutoff ke baad celebrity post ek baar store hoti hai aur reader use pull karta hai.
lane: author | fanout writer | reader timeline
:::

| | fanout on write | pull on read |
| --- | --- | --- |
| Kab | 200 followers, cutoff se neeche | Cutoff ke baad celebrity |
| Writes | 200 timeline rows | 1, post ek baar store |
| Read | Timeline pehle se bhari hai | Reader kheench kar milata hai |
| Cost | Write followers ke saath badhti hai | Read har open pe kaam karti hai |
| Galati | Bade author pe bhi yahi fanout | Write aur pull dono ek post pe |

Kaun sa rasta? Followers cutoff se neeche hon to write pe fanout. Read sasti rehti hai. Cutoff se aage ho to ek store, read pe pull. Dono ek post pe mat chalao. 200 aur 1 lesson inputs hain. Badloge to print badlega.

## Example

Pehle chhota fanout. Phir celebrity pull. Guess yeh hai. Pehle 200, phir 1.

```java SmallFanout.java run
public class SmallFanout {
    public static void main(String[] args) {
        // 200 followers, one timeline row each
        int followers = 200;
        System.out.println(followers);
    }
}
```

**Expected output**

```output
200
```

```java CelebrityPull.java run
public class CelebrityPull {
    public static void main(String[] args) {
        // past the cutoff the post is stored once and pulled
        int writes = 1;
        System.out.println(writes);
    }
}
```

**Expected output**

```output
1
```

`SmallFanout` followers 200 hai aur wahi print karta hai. Is lesson ki kahani mein har follower ko ek timeline row milti hai. Isliye 200 ka matlab 200 likhai hai. Program rows ka alag variable nahi rakhta. Comment kehta hai: 200 followers, one timeline row each.

`CelebrityPull` writes 1 rakhta hai. Cutoff ke baad post ek baar store hoti hai. Har timeline mein copy nahi banti. Print 1 hai. Reader baad mein use kheenchta hai. Woh kheenchna is print mein nahi hai. Print sirf store ki ginti hai.

200 ko 1 se compare karo. Write path pe cost followers hai. Pull path pe cost 1 store hai, aur read merge karti hai. Kisi asli feed ne yeh number naapa ho, yeh claim nahi hai. 50 followers hote to print 50 hota. 40 hote to print 40 hota.

## Common mistakes

- 200 rows ko kisi asli feed ka measured fanout keh dena.
- Celebrity pe bhi har follower ki row likh dena.
- Cutoff ke baad write fanout aur pull dono chala dena, post dohrana.
- 200 ko hi cutoff maan lena, jabki woh chhote author ka input hai.
- Kisi product ka andar ka fanout bata dena, jaise woh yahan likha ho.
- Pull ko "read muft hai" keh dena. Read ko merge karna padta hai.

## Summary

- **Write fanout.** 200 followers ka matlab 200 timeline rows hai. `SmallFanout` 200 print karta hai.
- **Pull.** Cutoff ke baad post ek baar store hoti hai. `CelebrityPull` 1 print karta hai.
- **Read.** Chhoti timeline pehle se bhari hai. Badi post reader kheench kar milata hai.
- **Ek rasta.** Ek post pe write aur pull dono mat chalao, warna row dohrati hai.
- **Assumption.** 200, 50, 40, aur 1 lesson inputs hain. Kisi asli feed ka andar nahi.

## Practice

1. 200 followers pe fanout on write kitni timeline rows likhta hai?

:::answer
200. `SmallFanout` followers print karta hai, aur is lesson mein har follower ki ek row hai. Yeh kisi product ki naapi hui ginti nahi. Followers 40 hote to rows 40 hotin. Followers 50 hote to rows 50 hotin. Cost write pe followers ke barabar rehti hai.
:::

2. Cutoff ke baad celebrity post kitni baar store hoti hai?

:::answer
1. `CelebrityPull` writes 1 print karta hai. Post ek baar rehti hai, reader use pull karta hai. Har timeline ki copy nahi banti. Write fanout usi post pe mat jodo, warna 200 rows phir se aa jayengi.
:::

## Interview Q&A

:::qa
Fanout on write aur fanout on read mein farq kya hai?
---
Write pe fanout, post ke waqt har follower ki timeline mein ek row daalta hai. Is lesson mein 200 followers ka matlab 200 rows hai, aur `SmallFanout` 200 print karta hai. Read sasti hai kyunki list pehle se bani hai. Read pe fanout post ko ek baar rakhta hai. `CelebrityPull` 1 print karta hai. Reader aane pe use kheench kar apni list se milata hai. Write sasti rehti hai. Read zyada kaam karti hai.
:::

:::qa
Cutoff kyun hota hai?
---
Jab followers bahut hon, har timeline ki row likhna mehnga ho jaata hai. Cutoff ke baad aap pull chunte ho: ek store, kai reads. Yeh cutoff kisi product ki naapi hui limit nahi hai. Is chapter mein 200 ab bhi chhote write path ka input hai. Celebrity alag program mein 1 hai. Followers 50 ya 40 hon to rows wahi ginti hoti hai. Aap apna cutoff lesson ke bahar chunoge to rows ka number badlega. Andar ka rule yahi hai: ek author pe ek rasta.
:::

:::qa
Ek post pe dono raste kyun nahi?
---
Write pe row ban gayi aur read pe wahi post phir khinch aayi, to timeline mein do copies hain. Sort se bhi woh dohr saaf nahi hota jab tak aap id se hatao nahi. Isliye cutoff ke baad fanout band karo aur sirf pull chhodo. Chhote author pe pull band rakho aur sirf rows chhodo. Hybrid ka matlab har post pe dono nahi. Matlab author ke size pe ek rasta. 1 store aur 200 rows ek saath mat banao.
:::

:::qa
Kya yeh kisi asli feed ka design hai?
---
Nahi. Yahan koi product ka worker, cache, ya cutoff claim nahi hai. Lesson do number chhapta hai: 200 timeline rows chhote fanout pe, aur 1 store jab post pull hoti hai. 50 aur 40 sirf yeh dikhane ke liye hain ki rows followers ke barabar hoti hain. Interview mein yahi bolo, aur andar ka nakshe mat banao. Number badloge to print badlega. Baat nahi badlegi: chhota author write pe, bada author read pe.
:::
